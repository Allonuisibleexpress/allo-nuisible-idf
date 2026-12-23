import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94069',
  signes: {
    titre: 'À Saint-Maurice, où repérer des punaises de lit dans un studio, une résidence ou une maison du plateau',
    intro: 'Commencez par le lit que vous avez quitté ce matin, avant de le refaire. Une lampe, une feuille blanche glissée sous le bord du sommier, et votre regard à hauteur du matelas.',
    items: [
      'Six pattes, un corps rayé en travers, pas d’ailes. Dans un appartement mauritien **bâti entre 1971 et 1990**, soulevez la moquette le long du mur, juste sous la tête de lit.',
      'Quelques millimètres, presque incolores, puis ambrées à chaque mue. Regardez les œillets d’aération du matelas : leur filet métallique est une porte grande ouverte.',
      'De petites virgules pâles, solidement collées. Sur une **table de massage** pliante, elles se glissent entre la mousse et le contreplaqué, sous le rabat agrafé.',
      'Des taches rondes, brun-noir, groupées comme des points de couture. Sur une moquette sombre, cherchez-les plutôt sur la plinthe claire ou le bas du mur.',
      'Elles démangent plus ou moins selon les gens, et certaines personnes n’ont aucune marque. Dans un couple, le mieux portant n’est donc pas forcément épargné.',
      'Le refuge principal, avec ses occupants de tous âges et leurs mues. Il est en général à moins de deux mètres de l’oreiller. **Ne l’aspirez pas avant de l’avoir photographié.**',
    ],
  },
  chiffres: {
    titre: 'Saint-Maurice en neuf mesures : à quoi ressemble la commune où nous cherchons les punaises de lit',
    intro: 'Nous vivons et travaillons dans cette ville, ses chiffres nous parlent. Ils décrivent un habitat récent, compact, avec des arrivées régulières et quelques particularités bien locales.',
    lignes: [
      { i: 'Logements bâtis de 1971 à 1990', v: '2 680, soit 40,5 %', x: 'La signature de Saint-Maurice. Moquette, placards intégrés, doublages en plaques : une inspection de matériaux plus que de vieilles boiseries.' },
      { i: 'Studios et logements d’une pièce', v: '1 093, soit 16,5 %', x: 'Un seul volume à traiter, mais tout s’y touche : manteau, oreiller, bureau, sac de cours.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '915, soit 13,8 %', x: 'Un déménagement récent se lit encore dans les cartons fermés. Ouvrez-les un par un, loin du lit.' },
      { i: 'Ménages logés gratuitement', v: '384, soit 5,8 %', x: 'Chez un parent, un ami ou un employeur : précisez dès l’appel au nom de qui établir le devis.' },
      { i: 'Enfants de moins de 15 ans', v: '2 746, soit 18,9 %', x: 'Lit parapluie, sieste à la crèche, sac de doudous : les petits voyagent avec leur literie.' },
      { i: 'Familles monoparentales', v: '784, soit 11,9 %', x: 'Un adulte pour tout préparer. Nous désignons ce qui est indispensable et ce qui peut attendre.' },
      { i: 'Locataires', v: '3 639, soit 54,9 %', x: 'Leur propriétaire doit agir. Le constat que nous rédigeons sert de pièce jointe à leur courrier.' },
      { i: 'Chambres d’hôtel', v: '195, dans 2 établissements', x: 'Une offre utile aux visiteurs de passage : le lit de l’hôtel se contrôle à l’arrivée, celui de la maison au retour.' },
      { i: 'Maisons', v: '332, soit 4,4 %', x: 'Elles sont rares, et leur sous-sol sert de chambre, d’atelier ou de vestiaire. Nous le visitons aussi.' },
    ],
    note: 'Ces mesures sont celles de l’Insee, recensement de 2023 ; les hôtels sont comptés au 1er janvier 2026. Elles servent à organiser une intervention, pas à évaluer une infestation dans la ville. Pour connaître les ordres de grandeur nationaux, parcourez notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Saint-Maurice : la réponse adaptée à votre porte',
    intro: 'Nos techniciens partent d’ici, ils connaissent les cages d’escalier et les parkings. Reste à connaître votre chambre : trouvez le cas le plus proche du vôtre.',
    lignes: [
      { l: 'Appartement de 1971 à 1990 dans le Centre', risque: 'Moquette tendue, placard encastré, doublage du mur', methode: '**Vapeur sèche** en bordure de sol, froid sur le lit', preparer: 'Libérer un bandeau de trente centimètres le long des murs' },
      { l: 'Studio d’étudiant en santé', risque: 'Table pliante, tapis de sol, sac de stage', methode: 'Cryogénie sur le lit et sur les mousses de travail', preparer: 'Sortir le matériel de ses housses et le poser à plat' },
      { l: 'Chambre louée chez l’habitant', risque: 'Lit de l’hôte, couloir commun, linge mêlé', methode: 'Contrôle des deux chambres, traitement le même matin', preparer: 'Séparer les paniers à linge dès le premier doute' },
      { l: 'Immeuble neuf au Panoramis', risque: 'Mobilier venu de l’ancien logement, gaine de palier', methode: 'Froid sur les meubles rembourrés, vérification des gaines', preparer: 'Indiquer quels meubles sont neufs et lesquels ont voyagé' },
      { l: 'Maison du Plateau avec sous-sol', risque: 'Lit d’adolescent en bas, cartons, coin lecture', methode: 'Protocole **mixte** si deux niveaux sont touchés', preparer: 'Éclairer le sous-sol et dégager l’accès au couchage' },
      { l: 'Chambre équipée d’un lit médicalisé', risque: 'Moteur, barrières, matelas à air, fauteuil', methode: 'Froid et vapeur, sans insecticide sur le couchage', preparer: 'Appeler le loueur du matériel et prévoir un lit de repli' },
    ],
    fin: 'Pour un studio ou un T1, tout commence à 290 € TTC avec deux passages compris. Pour le reste, écrivez-nous sur WhatsApp, photos à l’appui : le devis est gratuit et le montant fixé avant que nous sonnions. [Voir les éléments du tarif](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Chez nous, à Saint-Maurice : sept conseils de voisins contre les punaises de lit',
    intro: 'Notre dépôt se trouve dans la commune, et les questions que l’on nous pose en bas de chez nous ne sont pas celles d’ailleurs. Du matériel de stage au coffre de la voiture, voici nos réponses.',
    blocs: [
      {
        t: 'L’appartement bâti entre 1971 et 1990 : beau volume, cachettes discrètes',
        paras: [
          'Quatre logements mauritiens sur dix datent de cette période. Les pièces sont claires, les placards généreux, le chauffage agréable. L’envers du décor : une moquette posée d’un mur à l’autre, une plinthe creuse où courent les fils, un doublage en plaques qui sonne vide quand on le tapote. La punaise n’y trouve pas de vieux parquet, elle y trouve **des bords**.',
          'Faites donc le tour des bords. Une carte de visite passée entre moquette et plinthe ramène ce qui s’y cache. Les portes coulissantes se soulèvent pour vérifier le rail du bas. Le papier peint décollé dans un angle se regarde à la lampe, sans tirer dessus. Dix minutes suffisent pour une chambre, un quart d’heure pour le séjour si quelqu’un y dort.',
          'Vous pensez changer le sol ? Attendez la fin du traitement des punaises de lit, puis choisissez un revêtement lisse, joint soigneusement en périphérie. Arracher une moquette infestée et la descendre par l’escalier sèmerait des insectes à chaque marche. Le technicien peut d’abord assainir la bordure à la vapeur ; l’artisan prendra la suite sur un support contrôlé. Entre les deux, comptez au moins le délai du second passage. Pensez aussi au dessous des seuils de porte, ces barrettes métalliques vissées entre deux pièces : elles se retirent en une minute et cachent un joint complet.',
        ],
      },
      {
        t: 'Futurs kinés, futurs infirmiers : le matériel qui passe de main en main',
        paras: [
          'Tapis de sol, coussins de positionnement, table pliante prêtée entre camarades, tenue roulée au fond du sac : les étudiants en santé transportent des mousses et des tissus toute la semaine. Une école n’est pas un dortoir, et le risque y reste modeste. Il augmente le soir, quand le même matériel sert de **lit d’appoint** ou s’appuie contre le matelas dans douze mètres carrés.',
          'Adoptez une règle de métier : un objet qui a touché plusieurs corps ne touche pas l’oreiller. Accrochez la tenue à la porte, posez le tapis debout dans l’entrée, essuyez la table et regardez ses charnières en rentrant. La tenue se lave à 60 °C si son étiquette l’autorise. La housse de transport, elle, s’inspecte à l’intérieur, où la doublure se décolle.',
          'En stage chez des patients, gardez votre sac sur une chaise et non sur le lit. Si vous remarquez des traces, parlez-en à votre référent plutôt qu’à la cantonade. Et si votre propre chambre est touchée par des punaises, dites-le sans tarder aux personnes à qui vous avez prêté un tapis. Un message clair évite trois infestations et ne dérange personne. À plusieurs dans un logement, relisez aussi notre page sur les [piqûres](/blog/piqures-de-punaises-de-lit), pour parler tous de la même chose.',
        ],
      },
      {
        t: 'Louer une chambre chez soi : deux foyers, un seul couloir',
        paras: [
          'Vous hébergez une étudiante, un interne, un salarié en semaine. Cette personne arrive avec sa valise et repart le vendredi vers un autre lit. Vous partagez la salle de bains, la machine, parfois le salon. Aucune raison de se méfier d’elle plus que de vous-même : **vos propres vacances comptent autant**. L’important est de convenir d’une manière de faire avant le premier jour.',
          'Glissez trois lignes dans l’accord de départ. Le matelas est fourni sous housse intégrale. Chacun lave son linge séparément. Celui qui voit un insecte ou un bouton suspect le dit dans la journée, et personne ne cherche un coupable. Montrez à votre locataire où se trouve la lampe et comment soulever le coin du matelas. C’est aussi simple que d’expliquer la chaudière, et cela installe d’emblée une relation franche.',
          'En cas de doute, ne déplacez pas votre hôte sur le canapé pour « protéger » sa chambre. Faites contrôler les deux couchages le même matin, le sien et le vôtre, ainsi que le couloir. Comme bailleur, la commande du traitement vous revient. L’attestation pourra rassurer l’occupant suivant, et notre article [comment savoir si on a des punaises](/blog/comment-savoir-si-on-a-des-punaises-de-lit) vous aidera à trancher.',
        ],
      },
      {
        t: 'Le coffre, la banquette et le siège auto : la voiture au retour des vacances',
        paras: [
          'L’autoroute est au pied de la ville, et l’on rentre ici directement du gîte à la résidence. Pendant huit heures, valises, couettes et oreillers ont cohabité avec les passagers. Une punaise peut se réfugier dans une voiture, sous une housse ou dans une glissière. Elle n’y prospère pas, faute de dormeur chaque nuit, mais elle peut **remonter avec le prochain sac**.',
          'Videz donc le véhicule en entier, pas seulement le coffre. Aspirez la fente entre assise et dossier, les rails, le bac à jouets. Le siège auto se démonte : housse en machine, coque essuyée, sangles étirées et regardées à la lumière. Le plaid qui vit sur la banquette toute l’année passe à 60 °C avec les draps des vacances. Le coffre de toit et sa sangle ferment la marche.',
          'Compter sur la canicule ou sur le gel est un pari. L’habitacle chauffe ou refroidit de façon inégale, et les mousses protègent ce qui s’y trouve. Si vous avez vu un insecte, prenez-le dans un bocal et montrez-le-nous avant d’acheter une bombe : son usage dans un espace clos expose surtout les passagers. Nous avons consacré un article entier aux [punaises de lit en voiture](/blog/punaises-de-lit-voiture).',
        ],
      },
      {
        t: 'Un lit médicalisé arrive à la maison',
        paras: [
          'Retour d’opération, perte d’autonomie, convalescence : un loueur livre un lit à moteur, un matelas à air, un fauteuil. Ce matériel a servi chez quelqu’un d’autre et doit être nettoyé entre deux locations. Demandez à voir le bon de désinfection, puis regardez vous-même les **poignées de matelas, le boîtier du moteur et les embouts des barrières**. Le livreur patientera bien deux minutes.',
          'Placez le lit à distance du mur et gardez la chambre peu encombrée. L’infirmière tournera autour plus facilement, et vous aussi. Évitez l’ancien fauteuil collé au chevet, dont personne n’a retourné l’assise depuis dix ans. Pour les changes, une corbeille rigide à couvercle remplace avantageusement le sac en tissu posé par terre.',
          'Si des punaises sont repérées, appelez-nous en expliquant la situation : oxygène, matelas à air, personne alitée. Nous préparons l’intervention avec la famille, travaillons au froid et à la vapeur autour du couchage et fixons un moment où le malade peut s’installer ailleurs, le temps nécessaire. Le loueur est prévenu lui aussi, car son matériel repartira un jour chez un autre patient.',
        ],
      },
      {
        t: 'Lit parapluie et doudou : les nuits hors de la maison',
        paras: [
          'Avant trois ans, un enfant dort chez la nounou, chez ses grands-parents, en vacances et parfois dans la voiture. Son lit de voyage se plie, se glisse dans une housse et n’en ressort qu’au moment du coucher, quand la lumière est déjà basse. Résultat : personne ne regarde jamais **le dessous du petit matelas** ni les angles du filet.',
          'Ouvrez-le le lendemain du retour, en plein jour. Le matelas plié en trois présente des charnières de tissu où se logent miettes et insectes. Les montants se palpent de haut en bas. Le drap-housse part en machine avec la gigoteuse. Achetez un second doudou identique, et tenez-le en réserve : l’un voyage, l’autre dort à la maison, et le lavage ne provoque plus de drame.',
          'Des boutons chez un bébé ont bien des causes, et c’est au médecin de les examiner. De votre côté, cherchez l’insecte, pas le coupable. Si vous trouvez un indice, prévenez les personnes qui le gardent en leur donnant un fait et une date. Aucun produit ne doit être pulvérisé dans la pièce avant notre avis. Voir aussi [bébé et punaises de lit](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Un mois après votre arrivée : la visite que l’on se fait à soi-même',
        paras: [
          'Vous avez posé vos cartons cet automne et tout va bien. Tant mieux, et c’est le moment idéal pour vérifier. Un œuf transporté dans un pli éclot en sept à quinze jours, et il faut environ un mois pour qu’il donne un adulte dans une chambre tempérée. Au trentième jour, une éventuelle passagère a donc eu le temps de **laisser une trace visible**.',
          'Choisissez un dimanche matin. Retirez les draps, dressez le matelas contre le mur, regardez les deux faces et le sommier. Ouvrez les derniers cartons, ceux dont personne ne se souvient, et jetez-les pliés. Passez la lampe derrière les meubles achetés d’occasion. Vingt minutes, une boisson chaude, et l’affaire est classée jusqu’aux prochaines vacances. Notez la date au dos du bail, avec la mention « rien vu » : en cas de désaccord futur, ce petit constat aura sa valeur.',
          'Vous trouvez quelque chose ? L’avantage d’un mois, c’est que la colonie reste petite et que vos murs sont encore dégagés. Un traitement des punaises de lit à ce stade porte sur un lit et ses abords. Et puisque notre base se trouve dans votre commune, dites-nous simplement votre rue et votre étage : le reste de l’explication tient en deux photos du lit et de ses abords.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Des punaises de lit dans une chambre louée à Saint-Maurice : l’exemple d’un traitement de proximité',
    intro: 'Situation type : un retraité loue une chambre à une élève infirmière dans son appartement. Elle a trouvé un insecte sur son oreiller, lui ne ressent rien.',
    etapes: [
      { t: 'Premier contact', x: 'Elle photographie l’insecte, il nous téléphone. Nous confirmons l’espèce et demandons à voir une image des deux lits.' },
      { t: 'Proposition', x: 'Le devis gratuit est établi au nom du propriétaire. Il prévoit le contrôle des deux chambres et du couloir, avec un horaire compatible avec les cours.' },
      { t: 'Mise en ordre', x: 'Deux circuits de linge, deux couleurs de sacs. La table pliante est sortie de sa housse, la moquette dégagée en bordure.' },
      { t: 'Séance numéro un', x: 'Un foyer apparaît dans les œillets du matelas de l’étudiante. Le lit et les mousses passent au froid, la bordure de moquette à la vapeur.' },
      { t: 'Séance numéro deux', x: 'De dix à quinze jours après, contrôle des mêmes points et de la chambre du propriétaire, où rien n’a été trouvé la première fois.' },
      { t: 'Et ensuite', x: 'L’attestation est rangée dans le classeur du logement. La garantie d’un an court, et le dépôt est à quelques rues en cas de question.' },
    ],
  },
  choisir: {
    titre: 'Faut-il une entreprise de Saint-Maurice contre les punaises de lit ? La distance, et cinq autres critères',
    intro: 'Être du coin est un avantage, pas une preuve de compétence. Nous sommes mauritiens et nous vous invitons tout de même à vérifier le reste.',
    criteres: [
      { t: 'L’adresse', x: 'Une société de désinsectisation installée ici peut repasser sans organiser un déplacement. Demandez-lui d’où part réellement son équipe, et si la même personne assurera les deux visites.' },
      { t: 'La compétence', x: 'Le Certibiocide se présente à la première demande. Un exterminateur qui change de sujet à ce moment-là vous a répondu.' },
      { t: 'Le prix de base', x: 'Un traitement des punaises de lit en studio ou en T1 part de **290 € TTC** chez nous, avec la visite et son contrôle. Au-dessus, un devis écrit, jamais une fourchette lancée au téléphone.' },
      { t: 'Le choix sans insecticide', x: 'Pour un malade, un bébé, une table de soins, demandez ce qui peut être fait au froid et à la vapeur. La réponse doit être détaillée.' },
      { t: 'Le contrôle', x: 'Deux passages espacés de dix à quinze jours, au même tarif le soir et le week-end. Notez la seconde date dès la commande.' },
      { t: 'La suite', x: 'Garantie d’un an, attestation, numéro joignable : trois points à trouver sur le papier avant de donner votre accord.' },
    ],
  },
  faq: [
    { q: 'Une table de massage peut-elle abriter des punaises de lit ?', a: 'Oui, comme tout objet rembourré placé près d’un dormeur. Les zones à vérifier sont le bord agrafé, les charnières, le trou de têtière et l’intérieur de la housse. Le froid convient bien à ce type de mousse. Entre deux usages, rangez-la debout dans l’entrée et évitez de la transformer en lit d’invité.' },
    { q: 'La moquette favorise-t-elle les punaises de lit ?', a: 'Elle ne les attire pas, mais ses bords leur offrent un abri continu le long du mur. Aspirez régulièrement la bordure sous la tête de lit et recollez les parties qui se soulèvent. Si vous souhaitez la remplacer, faites-le après le traitement et le second passage, afin de ne pas disperser d’insectes dans l’escalier.' },
    { q: 'Je loue une chambre dans mon appartement à Saint-Maurice : qui paie le traitement ?', a: 'Vous, en tant que bailleur, puisque la loi vous demande de fournir un logement exempt de nuisibles. Faites contrôler votre propre chambre à la même occasion, cela évite un second déplacement. Demandez un devis unique qui sépare les deux pièces, et remettez une copie de l’attestation à la personne que vous logez.' },
    { q: 'Comment vérifier un lit parapluie prêté ?', a: 'Dépliez-le en plein jour, avant le soir où il servira. Examinez le dessous du petit matelas, ses pliures, les angles du filet et la housse de transport. Lavez le drap et la housse amovible à 60 °C. Si vous voyez des points noirs, refermez-le dans un sac et prévenez la personne qui vous l’a prêté.' },
    { q: 'Votre dépôt est à Saint-Maurice : peut-on vous apporter un insecte à identifier ?', a: 'Une photo nette suffit, inutile de vous déplacer ni de transporter l’insecte. Envoyez-la au 07 68 07 72 19 par WhatsApp, avec une pièce de monnaie à côté pour l’échelle. Conservez le spécimen dans un petit bocal fermé ou sous un ruban adhésif : le technicien pourra l’examiner s’il passe chez vous.' },
    { q: 'Un lit médicalisé infesté : est-ce une urgence ?', a: 'Oui, nous la traitons comme telle, car la personne ne peut pas toujours se lever ni signaler les piqûres. Appelez-nous en précisant le matériel présent. En attendant, éloignez le lit du mur, changez les draps à 60 °C et prévenez l’infirmier ainsi que le loueur. N’utilisez aucun aérosol dans la chambre d’un malade.' },
  ],
}
export default plus
