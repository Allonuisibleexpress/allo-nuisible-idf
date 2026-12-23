import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93031',
  signes: {
    titre: 'Punaises de lit à Épinay-sur-Seine : six preuves, de la plus nette à la plus trompeuse',
    intro: 'Toutes les traces ne se valent pas. Un insecte se montre et règle la question ; un bouton seul la pose. Classez vos indices avant de tirer une conclusion.',
    items: [
      'La preuve qui met tout le monde d’accord. Enfermez-la dans un petit pot de confiture. Dans une tour d’**Orgemont**, regardez aussi la fente de la porte du placard intégré.',
      'Moins connues, elles trompent l’œil : on croit voir un pou ou une poussière. Une vidéo suffit, car une poussière ne se déplace pas toute seule vers le pli du drap.',
      'Difficiles à détacher, faciles à manquer. Dans une maison de la cité-jardin **Blumenthal**, inspectez les tasseaux de l’ancien placard et le dessous des tablettes de fenêtre.',
      'Un nuage de points sur le bois du sommier, plus dense vers la tête. Dans les immeubles du **centre-ville**, vérifiez le conduit de ventilation si le lit est posé juste en dessous.',
      'L’indice le moins fiable. Demandez à chaque membre de la famille où il a dormi cette semaine, puis reportez les réponses sur un plan : la pièce suspecte apparaît seule.',
      'Quand on le découvre, on a envie de tout sortir. Refermez, au contraire. Le foyer indique au technicien l’ancienneté de la colonie et le chemin qu’elle emprunte la nuit.',
    ],
  },
  chiffres: {
    titre: 'Épinay-sur-Seine, neuf statistiques du logement utiles face aux punaises de lit',
    intro: 'Moins d’habitants qu’en 2012, davantage de personnes seules, des locataires fidèles : la ville change lentement. Ce rythme a des conséquences sur la manière de repérer un insecte. L’Insee fournit les nombres, nous ajoutons ce qu’ils évoquent sur le terrain.',
    lignes: [
      { i: 'Trois-pièces', v: '7 278, soit 35,9 %', x: 'Le logement spinassien type. Deux chambres dos à dos, une cloison mince : on inspecte toujours les deux faces.' },
      { i: 'Quatre-pièces', v: '5 202, soit 25,7 %', x: 'Un logement sur quatre. Le couloir dessert tout, il se traite comme une pièce à part entière.' },
      { i: 'Logements achevés de 1946 à 1970', v: '7 778, soit 38,6 %', x: 'L’essor des grands ensembles. Façades refaites ou non, les conduits d’origine courent encore derrière les cloisons.' },
      { i: 'Logements HLM loués vides', v: '7 539, soit 37,2 %', x: 'Plus d’un tiers du parc. Un gestionnaire unique peut programmer plusieurs portes sur la même matinée, à condition de savoir lesquelles.' },
      { i: 'Ancienneté moyenne en HLM', v: '16,5 ans', x: 'Les enfants sont partis, leurs lits sont restés. Une chambre vide mérite la même lampe que les autres.' },
      { i: 'Familles monoparentales', v: '3 568, soit 17,5 % des ménages', x: 'Elles étaient 3 110 en 2012. Un planning allégé et un rendez-vous le samedi évitent de poser une journée de congé.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '1 799, soit 8,9 %', x: 'Peu de mouvements. L’insecte entre donc plutôt avec un objet ou une visite qu’avec un déménagement.' },
      { i: 'Logements d’une pièce', v: '2 142, soit 10,6 %', x: 'Ils étaient 1 471 en 2012. Le studio gagne du terrain, avec ses canapés qui ne se referment jamais.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 hôtels, 108 chambres', x: 'Deux établissements trois étoiles. À cette taille, l’équipe peut connaître chaque sommier par son numéro.' },
    ],
    note: 'Toutes les valeurs proviennent de l’Insee : recensement 2023 et, pour les hôtels, parc au 1er janvier 2026. Pour comparer avec la situation nationale de la punaise de lit, ouvrez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Orgemont, Blumenthal, centre : la réponse aux punaises de lit logement par logement',
    intro: 'Le même quartier peut réunir une tour et une rangée de meulières : le **traitement des punaises de lit** n’y suit pas le même chemin. Ce tableau vous évite de préparer votre logement comme s’il s’agissait de celui d’à côté.',
    lignes: [
      { l: 'Appartement en tour à Orgemont ou à la Source', risque: 'Chambres jumelles, placard intégré, ventilation', methode: 'Protocole **mixte**, étages voisins vérifiés avec le gardien', preparer: 'Décrocher les vêtements longs et les mettre en sacs' },
      { l: 'Maison de la cité-jardin Blumenthal', risque: 'Agrandissement, ancien mur extérieur, mansarde', methode: '**Vapeur sèche** aux jonctions entre l’ancien et le neuf', preparer: 'Indiquer la date et l’emplacement des travaux' },
      { l: 'Trois-pièces en rénovation au centre-ville', risque: 'Gaine ouverte, poussière, meubles regroupés', methode: 'Intervention calée entre deux corps de métier', preparer: 'Demander le planning du chantier au bailleur' },
      { l: 'Maison au Cygne d’Enghien', risque: 'Chambre d’amis, bibliothèque, tapis épais', methode: 'Froid sur la literie, chaleur le long des boiseries', preparer: 'Dégager le tour du lit sans vider les rayons' },
      { l: 'Studio proche d’une gare', risque: 'Convertible ouvert en permanence, valise au sol', methode: '**Cryogénie** de toute la pièce, prises comprises', preparer: 'Replier la couette dans un sac chaque matin' },
      { l: 'Chambre avec lit médicalisé', risque: 'Vérins, barrières, matelas à air', methode: 'Méthode choisie avec la famille, froid après contrôle', preparer: 'Prévenir le fournisseur du lit et l’aide à domicile' },
    ],
    fin: 'Un studio ou un T1 se traite à partir de **290 € TTC**, avec la seconde visite dans le prix. Un trois-pièces ou une maison demande un devis, toujours gratuit ; [les tarifs expliqués](/tarifs/punaises-de-lit) vous aident à le lire.',
  },
  guide: {
    titre: 'Habiter Épinay sans céder un mètre aux punaises de lit : le guide pratique',
    intro: 'De la première nuit blanche au dernier contrôle, sept situations types dans une ville de tours, de meulières et de berges.',
    blocs: [
      {
        t: 'Il est deux heures du matin et vous venez d’en voir une',
        paras: [
          'D’abord, respirez. Cet insecte ne transmet pas de maladie connue, selon l’Anses, et la nuit ne va pas décider de la suite. Attrapez-le avec un morceau d’adhésif transparent, collez-le sur une feuille, notez l’heure et l’endroit. Une photo, puis la feuille dans un tiroir. Vous venez de réunir **la seule preuve dont nous ayons besoin** pour l’identifier.',
          'Ensuite, évitez trois gestes que la fatigue rend tentants. Ne changez pas de chambre : l’insecte suivrait. Ne pulvérisez rien : les autres se disperseraient. Ne descendez pas le matelas : l’ascenseur et le hall n’en ont pas besoin. Retirez plutôt le drap en le roulant, glissez-le dans un sac noué, remettez un drap clair et écartez le lit du mur de la largeur d’une main.',
          'Recouchez-vous dans ce lit, même si l’idée vous déplaît. Une lampe à portée, pas de téléphone ni de forums. Au réveil, lancez la machine à 60 °C, prenez un café, puis envoyez-nous la photo. Il n’y a pas d’heure pour écrire sur WhatsApp ; nous répondons ensuite avec un avis et un devis. L’article [combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser) vous donnera une idée réaliste du chemin. Il se compte en semaines, pas en mois de panique.',
        ],
      },
      {
        t: 'Entre maman et papa : le sac du vendredi soir',
        paras: [
          'Épinay compte 3 568 familles monoparentales. Pour une partie des enfants, le week-end a deux adresses, parfois de part et d’autre de la Seine. Quand une punaise apparaît dans l’un des logements, le premier réflexe est d’accuser l’autre. Rangez cette question. Ce qui compte, c’est de **couper le trajet des textiles** sans couper celui de l’enfant.',
          'Prévoyez une tenue complète dans chaque maison. L’enfant arrive, se change dans la salle de bains, et les vêtements du voyage partent dans un sac jusqu’à la prochaine machine. Le carnet de correspondance et la trousse voyagent dans une pochette plastique. La console, le livre du soir et la gourde se passent d’un simple coup de lampe.',
          'Entre adultes, écrivez court : « nous avons trouvé un insecte mardi, technicien prévu samedi, peux-tu regarder son lit ? » Ce message informe, propose et n’accuse pas. Joignez une photo, et au besoin nos repères sur les [piqûres](/blog/piqures-de-punaises-de-lit). Proposez aussi un petit rituel commun aux deux maisons : le dimanche soir, chacun regarde les coutures du lit de l’enfant et envoie « rien à signaler ». Si des traces apparaissent aussi de l’autre côté, faites coïncider les deux traitements autant que possible, chacun avec son devis. Et dites à l’enfant qu’il n’a rien rapporté de mal. Il a transporté un pyjama, comme chaque semaine.',
        ],
      },
      {
        t: 'Orgemont, la Source, les Presles : préparer quatre étages sans affoler la cage',
        paras: [
          'Seize ans et demi de présence moyenne dans le parc social, cela crée des habitudes d’entraide. Cela crée aussi des susceptibilités. L’affiche rouge « INVASION » collée dans l’ascenseur produit l’inverse de l’effet attendu : on nie, on achète une bombe, on se tait. Préférez un mot blanc, posé, qui annonce **une visite de contrôle** et non une catastrophe.',
          'Écrivez-le en phrases très simples, avec un pictogramme de machine à laver et la mention 60 °C. Si plusieurs langues se parlent dans la cage, demandez à un voisin de relire. Le gardien peut noter les absences, le bailleur fixer l’horaire. De notre côté, nous partons du logement signalé, nous vérifions ses voisins directs et nous ne montons plus haut que si les traces l’exigent.',
          'Reste la question de l’ascenseur et des encombrants. Ce matin-là, demandez que rien ne descende. Un sommier appuyé dans le couloir peut perdre des insectes devant trois paillassons ([faut-il jeter son matelas ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas)). Si un meuble doit réellement partir, il sera traité, emballé et étiqueté avant de quitter l’appartement. Notre société de désinsectisation remet ensuite un document par logement visité, que chacun peut montrer sans exposer sa vie à toute la tour.',
        ],
      },
      {
        t: 'Cité-jardin Blumenthal : une meulière agrandie quatre fois',
        paras: [
          'Construites pour les ouvriers d’une tannerie dans les années 1910 et 1920, ces maisons ont ensuite été vendues à leurs occupants, qui les ont transformées. Une véranda ici, une chambre au-dessus du garage là, une salle de bains gagnée sur le jardin. Chaque agrandissement a laissé une **couture entre deux époques** : un ancien mur extérieur devenu cloison, une plinthe qui s’arrête net, une marche entre deux planchers.',
          'C’est dans ces raccords que nous regardons d’abord. Si vous avez des photos de travaux, sortez l’album. Elles montrent ce que l’enduit cache désormais, où passe la gaine, quelle porte a été murée. Un simple « ici, avant, c’était la fenêtre » peut faire gagner une demi-heure.',
          'Le traitement s’adapte au matériau. La pierre et la brique supportent bien la vapeur sèche ; un isolant moderne demande de travailler à sa surface, sans le percer. Quant à la chambre sous le toit, elle se contrôle à genoux, du côté où la pente rejoint le sol. Terminez en refermant ce qui bâille. Un artisan passera un joint, vous passerez un coup de peinture, et la maison aura une couture de moins. Notre page sur la [cryogénie](/services/cryogenie-punaises-de-lit) complète le tableau pour la literie.',
        ],
      },
      {
        t: 'Un chantier dans l’immeuble : quand la poussière et les punaises arrivent ensemble',
        paras: [
          'Le centre-ville vit au rythme de sa rénovation. Percer, ouvrir une gaine, changer une colonne : ces travaux améliorent l’immeuble et dérangent ceux qui l’habitent. Ils dérangent aussi l’insecte, s’il est présent. Un trou rebouché le mois prochain est un passage ouvert ce soir. Avant que les ouvriers entrent, faites un **tour de lampe autour des tuyaux** et signalez au bailleur toute trace suspecte.',
          'Demandez aussi où seront entreposés les meubles des logements vidés : une pièce commune où s’empilent dix matelas mérite un contrôle avant et après. Pendant les travaux, vos propres affaires se retrouvent au centre de la pièce, sous une bâche. Ne mélangez pas la literie de deux chambres dans le même tas. Glissez les couvertures dans des sacs, fermez-les, écrivez dessus. La bâche elle-même, si elle vient d’un autre logement, se secoue dehors et se regarde à l’envers.',
          'Si un traitement des punaises de lit devient nécessaire, coordonnez les deux calendriers. Traiter avant que les cloisons soient refermées donne accès à des cavités inaccessibles ensuite. Traiter après que tout est propre évite de recommencer dans une pièce encombrée. Nous choisissons avec vous, le chef de chantier et le bailleur. Le second passage ne doit pas tomber le jour où l’on pose le parquet neuf. Donnez-nous le planning, même provisoire ; nous travaillerons autour.',
        ],
      },
      {
        t: 'Auprès d’un parent malade : le lit réglable, l’infirmière et la nuit au fauteuil',
        paras: [
          'Quand on veille quelqu’un, on dort où l’on peut. Un fauteuil déplié, un matelas de camping, trois nuits par semaine loin de chez soi. L’aidant devient alors le lien entre deux logements. Prenez pour vous les précautions que vous prenez pour lui : un sac fermé, un pyjama qui reste sur place, un retour direct à la machine. **Vous protégez deux chambres en même temps.**',
          'Le lit médicalisé a des recoins particuliers : articulations, vérins, supports de barrière, boîtier de commande. On les inspecte sans rien démonter, moteur à l’arrêt, avec l’accord du fournisseur. Un matelas à air se vérifie sur ses soudures. Si des traces y sont visibles, prévenez l’infirmière et l’aide à domicile, qui se rendent ensuite chez d’autres personnes et apprécieront d’être informées.',
          'La question du produit se pose avec sérieux chez une personne fragile. Dites-nous quels appareils respiratoires sont utilisés, combien de temps elle peut quitter la pièce, si elle se lève. Nous privilégions alors le froid ou la vapeur, et nous proposons un horaire compatible avec les soins. En cas de doute médical, demandez l’avis du médecin avant la visite. Personne ne devrait avoir à choisir entre bien soigner et bien dormir.',
        ],
      },
      {
        t: 'Lettre à celui qui garde tout : trier sans jeter, garder sans nourrir l’insecte',
        paras: [
          'Vous conservez les cartons d’appareils, les vestes de vos trente ans, les jouets de vos enfants devenus grands. Personne ne vous demande de renoncer à cette mémoire. On vous demande seulement de la déplacer d’un mètre. Sous un lit, un carton de souvenirs sert de marche à la punaise ; sur une étagère, dans une boîte fermée, **il redevient un souvenir**.',
          'Commencez petit. Une boîte transparente, une demi-heure, une émission à la radio. Tout ce qui est en tissu passe à la machine à 60 °C ou au congélateur, trois jours à −20 °C au moins. Les papiers se regardent page par page. Ce que vous donnez doit d’abord avoir été vérifié : offrir une couverture douteuse à une association n’est pas un cadeau.',
          'Lorsque l’accumulation rend une pièce inaccessible, dites-le sans détour. Le technicien a besoin d’un passage jusqu’au lit et le long des murs, pas d’un appartement vide. Nous pouvons échelonner la préparation, pièce après pièce, et vous indiquer l’ordre le plus utile. Un traitement des punaises de lit réussi ne se mesure pas au nombre de sacs partis à la déchèterie. Il se mesure aux nuits que vous passez de nouveau sans lampe allumée.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traiter un trois-pièces contre les punaises de lit à Épinay : le rythme d’une intervention',
    intro: 'Exemple type : onzième étage, une mère, deux garçons qui partent chez leur père un week-end sur deux, un premier insecte trouvé un mardi soir.',
    etapes: [
      { t: 'Mardi', x: 'L’insecte est collé sur une feuille. La photo part avec le nombre de pièces et le nom du bailleur. L’avis revient avec un devis gratuit.' },
      { t: 'Mercredi', x: 'La mère prévient le bailleur, puis le père. Les garçons gardent leur chambre ; leurs sacs de sport restent dans l’entrée.' },
      { t: 'Avant le rendez-vous', x: 'Une machine à 60 °C par soir. Le placard intégré est vidé à mi-hauteur, les lits superposés restent montés.' },
      { t: 'Le jour du premier passage', x: 'Les deux chambres, le couloir, la banquette. Le technicien commence par le froid et réserve la vapeur au bas des cloisons.' },
      { t: 'La quinzaine suivante', x: 'On dort, on observe, on note. Entre dix et quinze jours plus tard, le second passage recherche les larves issues des derniers œufs.' },
      { t: 'Ensuite', x: 'L’attestation part chez le bailleur. Pendant un an, une trace dans une pièce traitée suffit pour nous faire revenir.' },
    ],
  },
  choisir: {
    titre: 'Six critères pour choisir qui viendra traiter vos punaises de lit à Épinay-sur-Seine',
    intro: 'Vous allez ouvrir votre chambre à quelqu’un. Un traitement des punaises de lit est une bonne raison de vérifier avec qui vous parlez, même en urgence.',
    criteres: [
      { t: 'La manière de parler', x: 'Un exterminateur qui dramatise cherche peut-être à vendre plus vite. Le nôtre pose des questions, montre, puis propose.' },
      { t: 'Le devis en toutes lettres', x: 'Pièces, méthode, dates et total. Studio ou T1 : à partir de **290 € TTC**. Un logement familial est chiffré sans frais.' },
      { t: 'La seconde visite', x: 'Elle ne doit pas être une option à cocher en bas de page. Dix à quinze jours après la première, elle est comprise dans notre prix.' },
      { t: 'La capacité à travailler à plusieurs', x: 'Bailleur, gardien, voisins, aide à domicile : demandez qui les prévient et comment les rendez-vous s’organisent.' },
      { t: 'Le droit d’utiliser un biocide', x: 'Seul un titulaire du **Certibiocide** peut appliquer un insecticide professionnel. Son nom doit être celui du technicien présent.' },
      { t: 'La preuve après coup', x: 'Une attestation datée et une garantie d’un an, dans un langage que vous comprenez. Faites-vous expliquer chaque ligne avant de signer.' },
    ],
  },
  faq: [
    { q: 'Que faire si je trouve une punaise de lit en pleine nuit ?', a: 'Capturez-la avec un adhésif transparent, photographiez-la et recouchez-vous dans le même lit. Changer de pièce ou vaporiser un produit étendrait le problème. Mettez les draps dans un sac fermé et posez un drap clair. Le matin, lancez une machine à 60 °C et envoyez-nous la photo pour obtenir un avis et un devis gratuit.' },
    { q: 'Les travaux de rénovation peuvent-ils faire sortir des punaises de lit ?', a: 'Oui, si l’insecte est déjà présent dans l’immeuble. Les vibrations, l’ouverture d’une gaine ou le déplacement des meubles peuvent le pousser vers un autre logement. Signalez toute trace avant le début du chantier. Demandez que les passages autour des tuyaux soient refermés, et prévoyez un contrôle de votre chambre une fois les travaux terminés.' },
    { q: 'Peut-on traiter un lit médicalisé contre les punaises de lit ?', a: 'Oui, après inspection et avec l’accord du fournisseur. Les articulations, les barrières et le matelas demandent une méthode précise, choisie selon l’état de la personne. Le moteur doit être hors tension. Prévenez l’équipe de soins et indiquez les appareils présents dans la chambre. Un horaire est fixé pour ne pas gêner les visites.' },
    { q: 'Le père de mes enfants doit-il aussi faire traiter son logement ?', a: 'Seulement si l’insecte y est retrouvé. Demandez-lui d’inspecter les lits, le canapé et les sacs. En attendant, réservez une tenue à chaque maison et lavez les vêtements du trajet à 60 °C. Si les deux logements sont atteints, traiter à des dates proches évite que l’un réinfeste l’autre au week-end suivant.' },
    { q: 'Que faire des cartons rangés sous le lit ?', a: 'Ne les transportez pas ailleurs avant un tri. Ouvrez-les sur place, un par un, au-dessus d’un drap clair. Lavez les textiles, inspectez les papiers et transférez ce que vous gardez dans des boîtes plastiques fermées. Les cartons vides partent pliés dans un sac noué. Signalez au technicien ceux qui n’ont pas pu être ouverts.' },
    { q: 'Comment dire à ses voisins de tour qu’un contrôle est prévu ?', a: 'Restez factuel : une date, un horaire, ce que le technicien va regarder et ce qu’il faut préparer. N’indiquez ni nom ni numéro d’appartement. Précisez que l’insecte n’a aucun lien avec la propreté. Passez de préférence par le gardien ou le bailleur, qui peut recueillir les disponibilités et répondre aux inquiétudes.' },
  ],
}
export default plus
