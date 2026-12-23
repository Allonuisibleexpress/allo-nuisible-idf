import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92035',
  signes: {
    titre: 'La Garenne-Colombes : les punaises de lit trahies par six détails, du lit-coffre au lit cabane',
    intro: 'Dans une ville de jeunes ménages, la literie est récente et les murs parfois centenaires. L’œil doit donc passer du neuf à l’ancien. Voici ce que montre chaque photo, transposé chez vous.',
    items: [
      'Sa silhouette rappelle une tique non gorgée, en plus plate. Dans un **lit-coffre**, elle se loge sur le vérin ou dans l’angle du caisson que l’on ouvre une fois l’an.',
      'Elles sortent de l’œuf affamées et presque sans couleur. Sur les barreaux peints d’un lit d’enfant, éclairez de côté : leur ombre se voit avant leur corps.',
      'Minuscules cylindres arrondis, collés sous une étiquette de meuble en kit ou dans un trou de cheville. Le carton d’emballage en garde aussi.',
      'De la taille d’une pointe de stylo, rondes sur le bois, étalées sur le coton. Dans un immeuble de la rue **Médéric**, suivez la moulure au-dessus de la plinthe.',
      'Elles arrivent parfois plusieurs jours après la piqûre. Le lit où vous vous êtes réveillé ce matin n’est donc pas forcément le coupable.',
      'Taches, coquilles et adultes sur la même planche de sommier : inutile de chercher ailleurs avant d’avoir appelé. **Refermez le coffre et laissez les couvertures dedans.**',
    ],
  },
  chiffres: {
    titre: 'Jeunes, mobiles et serrés : La Garenne-Colombes en chiffres, côté punaises de lit',
    intro: 'Un ménage sur six ou presque habite ici depuis moins de deux ans. Aucune donnée ne résume mieux la commune : on y arrive, on s’y installe à deux, on y agrandit la famille, et chaque étape se fait en camionnette.',
    lignes: [
      { i: 'Ménages arrivés depuis moins de deux ans', v: '2 200, soit 15,3 %', x: 'Ils ont porté leur lit dans l’escalier il y a peu. Une inspection tardive vaut mieux que pas d’inspection.' },
      { i: 'Habitants de 25 à 39 ans', v: '7 511, soit 24,9 %', x: 'L’âge des premiers achats de literie et des dernières récupérations. Le tri entre les deux se fait dans le couloir.' },
      { i: 'Ancienneté moyenne d’emménagement', v: '11,7 ans', x: 'Pour les locataires seuls, elle tombe à 8,7 ans : un logement loué change de lits plusieurs fois par génération.' },
      { i: 'Deux-pièces', v: '4 085, soit 28,4 %', x: 'La chambre et le salon ne sont séparés que d’une porte. On inspecte les deux, même si un seul paraît touché.' },
      { i: 'Appartements', v: '14 443, soit 89,5 %', x: 'Presque neuf logements sur dix. Un foyer pris à temps reste chez vous ; un foyer oublié finit par longer les tuyaux.' },
      { i: 'Résidences de 1919 à 1945', v: '2 993, soit 21,4 %', x: 'Brique, bois et plâtre d’entre-deux-guerres : la tranche la plus représentée du parc garennois.' },
      { i: 'Résidences de 2006 à 2020', v: '1 842, soit 13,2 %', x: 'Des chambres aux parois lisses. Le mobilier en kit y concentre les cachettes, vis comprises.' },
      { i: 'Enfants de moins de 15 ans', v: '5 093, soit 16,9 %', x: 'Lits évolutifs, tentes d’intérieur, coussins de lecture : la chambre d’enfant est un petit village de tissu.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 17 chambres', x: 'Une capacité très faible, si bien que famille et amis logent dans le séjour. Le canapé-lit travaille.' },
    ],
    note: 'Sources : recensement de 2023 et parc hôtelier au 1er janvier 2026, Insee. La jeunesse ou la mobilité d’une population ne la rendent pas infestée ; elles multiplient les occasions de déplacer un lit. À lire en complément : [comment on attrape des punaises](/blog/comment-attrape-t-on-des-punaises-de-lit).',
  },
  logements: {
    titre: 'Premier appartement, chambre d’enfant, brique ancienne : traiter les punaises de lit à La Garenne-Colombes',
    intro: 'Six tranches de vie garennoises. Le traitement tient compte des murs, mais aussi de ce que vous venez d’y faire entrer.',
    lignes: [
      { l: 'Deux-pièces d’un jeune couple', risque: 'Lit-coffre, deux literies réunies, canapé donné', methode: '**Neige carbonique** dans le caisson et sur les assises', preparer: 'Dire d’où vient chaque meuble, laisser le coffre plein' },
      { l: 'Appartement d’immeuble en brique', risque: 'Moulures, parquet, placard de l’entrée', methode: '**Vapeur sèche** dans les bois, froid sur le matelas', preparer: 'Dégager la plinthe derrière la tête de lit' },
      { l: 'Résidence des Champs-Philippe', risque: 'Meubles en kit, faux plafond, prises', methode: 'Cryogénie ciblée si le foyer est récent', preparer: 'Retrouver les notices de montage' },
      { l: 'Chambre d’enfant avec lit cabane', risque: 'Toile, guirlande, tapis, coussins au sol', methode: 'Vapeur sur la structure, froid sur les textiles épais', preparer: 'Laver toile et coussins à 60 °C' },
      { l: 'Deux logements réunis en un seul', risque: 'Ancienne cloison, double réseau de gaines', methode: 'Inspection des deux moitiés, protocole **mixte** si besoin', preparer: 'Indiquer où passait l’ancienne porte palière' },
      { l: 'Maison de ville sur trois étages', risque: 'Palier, canapé du salon, chambre sous le toit', methode: 'Contrôle de tous les lits, traitement des pièces atteintes', preparer: 'Noter qui dort à quel étage' },
    ],
    fin: 'Un lit, une photo, un message : le chiffrage est gratuit et vous connaissez le prix avant la visite. Les questions que vous vous posez sur le matelas trouvent réponse dans [faut-il le jeter ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas)',
  },
  guide: {
    titre: 'S’installer, s’aimer, s’agrandir à La Garenne-Colombes sans héberger de punaises de lit',
    intro: 'De la camionnette de location à la première chambre d’enfant, ce guide suit l’ordre dans lequel les choses arrivent.',
    blocs: [
      {
        t: 'Six amis, une camionnette, vingt couvertures : le déménagement à la bonne franquette',
        paras: [
          'Le samedi, neuf heures, tout le monde est là. Le véhicule loué contient des sangles, un diable et une pile de couvertures grises. Personne ne sait ce qu’elles ont enveloppé la semaine précédente. C’est pourtant sur elles que vous allez poser le matelas et le canapé.',
          'Apportez vos propres protections. Une housse à matelas en plastique par lit, du film étirable, deux rouleaux d’adhésif. Regardez le plancher de la caisse avant de charger et passez un coup de balai. Les couvertures du loueur serviront au réfrigérateur et à la table, pas à la literie. Chargez les lits en dernier : ils sortiront les premiers et ne toucheront rien. Si vous faites deux voyages, réservez le second à la literie et refermez les portes entre les deux.',
          'À l’arrivée, désignez un chef de porte. Son rôle consiste à regarder chaque objet avant qu’il ne franchisse le seuil. Il a une lampe, il connaît les endroits sensibles, il a le droit d’arrêter le défilé. S’il repère des points noirs sur le vieux fauteuil offert par un copain, le fauteuil redescend. Vos amis se moqueront un peu, puis demanderont la méthode pour leur prochain déménagement. Pensez enfin à eux : si l’ancien logement était touché, ils doivent le savoir avant de venir, pas après avoir porté le sommier contre leur chemise.',
        ],
      },
      {
        t: 'Deux lits pour un seul appartement : lequel garder ?',
        paras: [
          'On s’installe à deux et l’on se retrouve avec deux matelas, deux couettes, quatre tables de chevet. Le choix se fait d’ordinaire sur le confort. Ajoutez un second critère : la facilité de surveillance. Un cadre simple en métal ou en bois lisse, posé sur des pieds visibles, se contrôle en deux minutes.',
          'Le sommier tapissier, avec sa toile agrafée et ses volants, réclame davantage de patience. Le lit-coffre aussi, car son caisson accumule les couvertures d’hiver au-dessous du dormeur. Rien n’interdit de l’aimer ; il faut seulement l’ouvrir entièrement chaque trimestre, le vider et éclairer les angles.',
          'Quant au matelas que vous ne gardez pas, décidez vite. Entreposé dans le couloir, il finit à la cave, puis chez une cousine, avec son histoire. Vérifiez-le comme si vous l’achetiez. Renseignez-vous sur son âge, ses adresses successives, ses étés en colocation. S’il est sain, donnez-le en l’indiquant ; s’il ne l’est pas, il sort filmé et annoté, et vous faites contrôler celui que vous conservez, puisqu’ils ont dormi côte à côte. Une housse claire sur le matelas retenu rendra vos futures inspections plus rapides. Notre page sur les [housses](/blog/housse-anti-punaises-de-lit) précise ce qu’on peut en attendre.',
        ],
      },
      {
        t: 'Choisir un lit d’enfant quand on pense à la lampe de poche',
        paras: [
          'Le lit cabane fait rêver, le lit mi-hauteur gagne de la place, le lit évolutif grandit avec son occupant. En magasin, retournez le modèle d’exposition. Combien de vis ? Des trous qui traversent ? Une toile tendue qu’on ne peut pas retirer ? Chaque réponse compte le jour où il faudra inspecter.',
          'Préférez les surfaces pleines, les assemblages accessibles, les textiles amovibles. Peignez ou bouchez les perçages inutiles avec une pâte à bois. Placez le lit à quelques centimètres du mur, et évitez la montagne de coussins au sol, délicieuse pour lire, commode pour l’insecte.',
          'Un lit prêté par des amis entre dans la même catégorie qu’un lit acheté. Montez-le dans l’entrée, regardez-le vis après vis, puis portez-le dans la chambre. L’enfant peut participer : une lampe, une loupe, et le voilà enquêteur. Si vous découvrez quelque chose, pas de panique devant lui. L’insecte ne transmet pas de maladie connue, l’Anses le rappelle, et une chambre d’enfant se traite sans déménager la famille. Un exemple de [traitement par le froid](/services/cryogenie-punaises-de-lit) vous montrera comment l’on s’y prend autour d’un petit lit.',
        ],
      },
      {
        t: 'La crémaillère, le bar du coin, le cinéma : sortir sans se méfier de tout',
        paras: [
          'À trop lire sur le sujet, on finit par rester debout dans les transports et par refuser un canapé chez des amis. Ce serait dommage. Une soirée assise ne présente pas le même enjeu qu’une nuit entière. L’insecte vit là où l’on dort, régulièrement, longtemps.',
          'Gardez donc votre attention pour les moments utiles. Le retour d’un voyage, l’arrivée d’un meuble rembourré, une nuit chez quelqu’un qui se plaint de boutons : trois situations, une vérification à chaque fois. Le reste du temps, contentez-vous d’un manteau suspendu et d’un sac qui ne couche pas sur la couette. Sur les fauteuils des salles obscures, les faits sont résumés dans [punaises de lit au cinéma](/blog/punaises-de-lit-cinema).',
          'Votre crémaillère, justement. Vous ouvrez la porte à la moitié de votre carnet d’adresses, et c’est tout l’intérêt. Trente personnes, un lit couvert de vestes, deux copains qui restent dormir au salon. Prévoyez une tringle à roulettes dans la chambre, deux jeux de draps propres pour le canapé, et le lendemain une machine à 60 °C. Voilà toute la prévention nécessaire à une bonne fête. Et si l’un des dormeurs vous appelle dix jours plus tard, l’air embarrassé, remerciez-le : il vous a offert de l’avance.',
        ],
      },
      {
        t: 'Deux petits logements devenus un grand : la cloison qui a disparu',
        paras: [
          'Dans l’ancien, on réunit des appartements. Un studio et un deux-pièces deviennent un quatre-pièces familial, on abat le mur, on condamne une porte. Il reste des traces de l’ancienne limite : une différence de niveau au sol, une saignée rebouchée, une gaine que plus rien ne justifie.',
          'Ces cicatrices intéressent le technicien. L’ancienne cuisine du studio, devenue chambre, garde ses arrivées d’eau derrière le placard. Le bâti de la porte supprimée sonne creux. Un faux plafond recouvre l’endroit où passait la poutre provisoire. Ses deux réseaux relient aussi le logement à davantage de voisins qu’un appartement ordinaire, à gauche, à droite, au-dessus de chaque moitié.',
          'Montrez les plans d’avant et d’après, si vous les avez. À défaut, racontez les travaux. Une infestation qui semble sauter d’un bout à l’autre du logement s’explique parfois par une plinthe continue derrière laquelle passe l’ancien câblage. Un exterminateur qui connaît cette histoire gagne une heure de recherche. Si vous projetez vous-même une telle réunion, faites contrôler les deux lots avant la démolition : dans la poussière d’un chantier, plus personne ne remarque un insecte de six millimètres.',
        ],
      },
      {
        t: 'Un bébé arrive : la chambre à préparer en dernier, et bien',
        paras: [
          'Les listes de naissance ne parlent jamais de punaises. Le sujet surgit pourtant quand s’accumulent le berceau d’une cousine, la chaise d’allaitement trouvée d’occasion, le tapis reçu d’un collègue. Fixez une date limite, un mois avant le terme, après laquelle plus aucun objet rembourré n’entre sans avoir été lavé ou examiné.',
          'Si l’insecte est déjà là, n’attendez pas la maternité pour appeler. Signalez la grossesse dès le premier échange : cela compte comme une **urgence**, et le technicien privilégiera le froid et la vapeur. Avec un traitement des punaises de lit mené en deux passages, à dix ou quinze jours d’écart, mieux vaut commencer assez tôt pour que tout soit terminé au retour à la maison.',
          'Demandez à votre médecin ou à votre sage-femme ce qui vous inquiète pour votre santé. Pour le logement, déléguez : ce n’est pas le moment de soulever un sommier. Un proche prépare les sacs, l’autre parent accueille le technicien, et vous choisissez les rideaux. Les précautions autour du berceau sont développées dans [punaises de lit et bébé](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Quitter la ville au bout de trois ans : rendre les clés l’esprit clair',
        paras: [
          'Avant l’état des lieux de sortie, inspectez votre chambre comme vous l’aviez fait à l’arrivée. Photographiez les plinthes nues, une fois les meubles partis. Si vous avez fait traiter le logement, remettez une copie de l’attestation au propriétaire ; elle protège tout le monde, vous le premier.',
          'Et si vous trouvez une trace la veille du départ, dites-le. Un silence vous suivra plus sûrement qu’un aveu, d’abord sous la forme d’un courrier, ensuite dans vos cartons. Deux coups de fil, l’un au propriétaire, l’autre à nous, et l’on examine ce qui peut partir, ce qui doit attendre et ce qu’il vaut mieux traiter sur place. Le [coût d’un traitement](/tarifs/punaises-de-lit) se connaît avant d’engager quoi que ce soit.',
          'Profitez du départ pour alléger. Le canapé fatigué, la tête de lit bancale, les coussins qui ne plaisent plus à personne n’ont pas besoin d’un quatrième étage de plus. Ce que vous vendez part avec une description honnête et une photo de l’envers. Ce que vous jetez est rendu inutilisable, afin qu’un passant n’hérite pas d’un problème en croyant faire une bonne affaire.',
          'Dans le nouveau logement, reprenez au début : la lampe, les plinthes, les lits montés avant le reste. Trois ans ont passé depuis votre première inspection, et vous connaissez désormais les gestes. Transmettez-les à ceux qui prennent votre suite, avec le code de la porte et l’adresse de la boulangerie. C’est un cadeau de départ que l’on n’oublie pas.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un jeune couple, un lit-coffre : le traitement des punaises de lit étape par étape à La Garenne-Colombes',
    intro: 'Imaginons deux trentenaires installés depuis quatre mois dans un deux-pièces en brique. Elle est piquée, lui non. Le lit vient de chez lui, le canapé de chez une amie.',
    etapes: [
      { t: 'Le petit déjeuner', x: 'Ils comparent leurs bras, soulèvent le matelas, trouvent des points noirs sur le caisson. Trois photos partent avant de prendre le train.' },
      { t: 'La réponse et le devis', x: 'Nous confirmons, posons quelques questions sur l’origine des meubles et envoyons un prix écrit, gratuit, pour les deux pièces.' },
      { t: 'Deux soirées à quatre mains', x: 'L’un lave à 60 °C, l’autre ferme les sacs. Le coffre reste tel quel, avec ses couvertures, pour ne rien déplacer.' },
      { t: 'La séance', x: 'Caisson, lattes, matelas, canapé : le froid d’abord. La vapeur prend ensuite le parquet et les moulures : un traitement des punaises de lit complet, literie et murs. Ils voient les œufs à la loupe.' },
      { t: 'Le retour du technicien', x: 'Dix à quinze jours ont passé. Même parcours, même rigueur, et une attention particulière aux larves tout juste sorties.' },
      { t: 'La suite à deux', x: 'Une attestation sur le réfrigérateur, un an de garantie sur les pièces traitées, et l’amie du canapé qui fait vérifier le sien.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à La Garenne-Colombes : comparer deux entreprises en six lignes',
    intro: 'Vous avez deux numéros et une pause déjeuner. Tracez deux colonnes, cochez, puis décidez sans vous laisser presser.',
    criteres: [
      { t: 'Le premier contact', x: 'Accepte-t-on vos photos ? Vous demande-t-on l’âge des enfants, la présence d’une grossesse, l’origine des meubles ? Une société de désinsectisation utile commence par là.' },
      { t: 'La ligne du prix', x: 'Un chiffre écrit avant la visite. Studio ou T1 : dès **290 € TTC** chez nous. Au-delà : devis gratuit, calculé sur les pièces.' },
      { t: 'La ligne du calendrier', x: 'Deux passages, dix à quinze jours entre les deux, et la confirmation que le second ne coûte rien de plus.' },
      { t: 'La ligne de la méthode', x: 'Froid, vapeur, insecticide ou mélange des trois : on doit vous dire quoi, où et pour quelle raison.' },
      { t: 'La ligne du certificat', x: '**Certibiocide** du technicien, à demander par téléphone et à vérifier à la porte. La question ne vexe que ceux qui ne l’ont pas.' },
      { t: 'La ligne du suivi', x: 'Garantie écrite d’un an, attestation, numéro qui répond après le passage. Notez aussi le soir et le week-end, sans majoration.' },
    ],
  },
  faq: [
    { q: 'Les couvertures d’un camion de location peuvent-elles porter des punaises de lit ?', a: 'C’est possible, car elles ont enveloppé des meubles inconnus. Réservez-les à l’électroménager et aux tables. Pour les matelas et le canapé, prenez des housses neuves et fermées. Balayez la caisse avant de charger, puis inspectez la literie à l’arrivée. Un contrôle sur le pas de la porte prend moins de temps qu’un traitement des punaises de lit.' },
    { q: 'Nous emménageons ensemble : comment savoir si le lit de l’un est sain ?', a: 'Inspectez-le avant le déménagement, chez celui qui le possède. Regardez les coutures, le sommier par-dessous, la tête de lit, puis le mur. Demandez si des piqûres sont apparues ces derniers mois. En l’absence de trace, transportez-le sous housse et recommencez le contrôle une fois monté, puis chaque semaine pendant un mois.' },
    { q: 'Un lit-coffre favorise-t-il les punaises de lit ?', a: 'Il ne les attire pas, mais il leur offre un volume sombre et calme juste sous le dormeur. Videz-le quelques fois par an, éclairez les angles et les vérins, rangez les textiles en sacs fermés. En cas d’infestation, ne le videz pas avant le passage du technicien : son contenu aide à repérer l’étendue du foyer.' },
    { q: 'Peut-on traiter une chambre avant la naissance d’un enfant ?', a: 'Oui, et il vaut mieux s’y prendre tôt, puisque deux passages espacés de dix à quinze jours sont nécessaires. Signalez la grossesse lors de l’appel. Le froid et la vapeur sont alors étudiés en priorité. La future mère n’a pas à préparer le logement ni à rester dans la pièce traitée ; un proche peut accueillir le technicien.' },
    { q: 'Les punaises de lit s’accrochent-elles aux vêtements en soirée ?', a: 'Rarement. Elles ne vivent pas sur les personnes, contrairement aux poux, et fuient le mouvement. Elles voyagent plutôt dans un sac ou un vêtement laissé longtemps près d’un lit touché. Après une soirée, suspendez votre manteau et n’y pensez plus. Après une nuit passée dans un logement infesté, lavez vos affaires à 60 °C dès le retour.' },
    { q: 'Que faire si je découvre des punaises juste avant l’état des lieux de sortie ?', a: 'Prévenez le propriétaire sans attendre, par écrit, avec une photo. Ne chargez pas les meubles avant d’avoir demandé conseil : ils emporteraient le problème. Un devis gratuit permet de savoir quelles pièces sont concernées. Traiter le logement vide ou presque reste possible, et l’attestation protège les deux parties.' },
  ],
}
export default plus
