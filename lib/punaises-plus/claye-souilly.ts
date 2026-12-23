import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77118',
  signes: {
    titre: 'Reconnaître une punaise de lit à Claye-Souilly : la tournée des chambres en six indices',
    intro: 'Dans une ville où plus d’un logement sur trois compte cinq pièces ou davantage, la recherche ressemble à une ronde : on ferme une porte, on ouvre la suivante, on note. Voici ce qui doit vous arrêter, et le meuble à interroger en premier.',
    items: [
      'Six pattes, un corps aplati, une couleur de caramel brûlé. Dans la chambre parentale d’un pavillon de **Mauperthuis**, elle se cache derrière le panneau du lit, là où l’aspirateur ne passe pas.',
      'Imaginez un point de couture qui avance. Voilà une jeune larve : claire, minuscule, visible surtout quand elle vient de se nourrir et que son ventre rougit.',
      'Collés un par un, à l’abri de la lumière. Tournez le sommier sur la tranche et suivez le bois avec une lampe tenue presque à plat ; leur ombre les trahit.',
      'Vous frottez, cela bave en brun : ce n’est ni de la poussière ni de la rouille. Vérifiez les chevilles du lit d’enfant et le pourtour de la tête de lit.',
      'Une file de trois boutons au réveil n’est pas une signature. Demandez aux autres dormeurs, étage compris, et retenez surtout la date de la première nuit suspecte.',
      'Peaux vides, œufs, traces et insectes vivants serrés dans un angle. Dans une maison ancienne de **Voisins**, cet angle peut être une fente entre plinthe et plancher.',
    ],
  },
  chiffres: {
    titre: 'Claye-Souilly et les punaises de lit : dix données pour situer votre maison',
    intro: 'Claye-Souilly a grandi vite : 4 744 logements en 2012, 5 995 en 2023. Les pavillons dominent encore, les appartements progressent. Pour la punaise de lit, que l’Insee ne compte pas, cela dessine deux terrains bien distincts.',
    lignes: [
      { i: 'Maisons', v: '3 201, soit 53,4 %', x: 'Plus de couloirs que de cloisons mitoyennes : l’insecte y circule d’une chambre à l’autre avec ceux qui dorment.' },
      { i: 'Appartements', v: '2 730, contre 1 853 en 2012', x: 'Un parc qui s’étoffe, avec des paliers et des gaines : les logements contigus entrent alors dans l’enquête.' },
      { i: 'Cinq pièces ou plus', v: '2 016, soit 35,9 %', x: 'Le chiffrage dépend des pièces touchées, pas du nombre de portes. D’où l’utilité d’un relevé précis.' },
      { i: 'Logements achevés de 1971 à 1990', v: '2 320, soit 44,5 %', x: 'La génération des lotissements : placards intégrés, moquettes d’époque parfois, sous-sols aménagés.' },
      { i: 'Propriétaires', v: '3 423, soit 60,9 %', x: 'Pas de bailleur à prévenir, donc pas de délai de réponse : la décision se prend à la table de la cuisine.' },
      { i: 'Couples sans enfant', v: '1 480, soit 26,3 % des ménages', x: 'Deux dormeurs, trois chambres. Les pièces de réserve sont celles que l’on contrôle le moins.' },
      { i: 'Habitants de 65 à 79 ans', v: '1 748, contre 967 en 2012', x: 'Des retraités qui voyagent et qui gardent les petits : deux raisons de surveiller les lits d’appoint.' },
      { i: 'Familles monoparentales', v: '629, contre 380 en 2012', x: 'Un seul adulte pour préparer la maison : mieux vaut un plan sur deux soirées qu’un marathon.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '626, soit 11,1 %', x: 'La visite avant emménagement reste l’assurance la moins coûteuse contre une mauvaise surprise.' },
      { i: 'Hôtellerie au 1er janvier 2026', v: '1 hôtel, 60 chambres', x: 'Une chambre signalée se traite à part, celles qui la touchent sont contrôlées avant d’être relouées.' },
    ],
    note: 'Toutes ces valeurs sortent du recensement de 2023 et du relevé hôtelier du 1er janvier 2026 de l’Insee. Elles renseignent sur les bâtiments et leurs habitants, pas sur les insectes. Pour ceux-ci, reportez-vous au [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Claye-Souilly : à chaque maison son plan',
    intro: 'Six habitations que l’on rencontre entre la Beuvronne et le canal. La troisième colonne indique la méthode que nous envisageons d’abord ; l’inspection peut la modifier.',
    lignes: [
      { l: 'Pavillon des années 1970 à Mauperthuis', risque: 'Placard intégré, moquette sous le lit, chambre d’ado', methode: '**Vapeur** au ras des murs, froid sur la literie', preparer: 'Dégager le tour des lits, laver les draps à 60 °C' },
      { l: 'Maison à cour de Voisins', risque: 'Plancher disjoint, mur commun, escalier de bois', methode: 'Vapeur sèche dans les lames, contrôle du mur mitoyen', preparer: 'Nous indiquer l’accès et une place où s’arrêter' },
      { l: 'Appartement récent d’un salarié de l’aéroport', risque: 'Valise permanente, tête de lit, dressing', methode: '**Cryogénie** sur le lit, les bagages et les tissus suspendus', preparer: 'Laisser la valise ouverte et vide, linge à 60 °C' },
      { l: 'Logement social près du collège des Tilleuls', risque: 'Chambres d’enfants, gaine, canapé du séjour', methode: 'Protocole **mixte** et visite des appartements qui le touchent', preparer: 'Prévenir le bailleur avec photos et numéro d’étage' },
      { l: 'Maison de Bois-Fleuri partagée par trois générations', risque: 'Lits d’appoint, chambre du rez-de-chaussée', methode: 'Inspection de tous les couchages, traitement des pièces atteintes', preparer: 'Écrire qui dort où, et depuis quand' },
      { l: 'Chambre d’enfant repeinte de neuf', risque: 'Lit évolutif, cadres au mur, coffre à jouets', methode: 'Froid seul, aucun insecticide dans la pièce', preparer: 'Congeler les peluches à −20 °C, 72 h au minimum' },
    ],
    fin: 'Le T1 au-dessus d’un commerce ou la grande maison divisée en deux logements ne figurent pas ici, mais nous les chiffrons de la même façon : photo, nombre de couchages, durée supposée. Les ordres de grandeur sont expliqués sur la [page tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Claye-Souilly : sept leçons tirées de la vie en pavillon, en appartement et en vol',
    intro: 'Une ville entre champs et aéroport ne court pas les mêmes risques qu’un quartier de studios. Voici ceux de la vie d’ici, présentés sous forme de situations types.',
    blocs: [
      {
        t: 'Roissy à dix minutes : quand la valise n’a jamais le temps de refroidir',
        paras: [
          'La départementale 212 relie la zone commerciale à l’aéroport en une dizaine de minutes. Imaginons un Clayois qui y travaille et dort ailleurs plusieurs nuits par mois. Chez lui, le bagage ne retourne jamais au grenier : il reste ouvert au bout du lit, à moitié plein, prêt pour la prochaine rotation. Or **c’est le meilleur poste d’observation qu’une punaise puisse rêver**, à un mètre d’un dormeur.',
          'Donnez à la valise un emplacement à elle, hors de la chambre : buanderie, cellier, bas d’escalier carrelé. Le retour de mission suit alors un circuit. Chaussures à l’entrée, linge dans le tambour à 60 °C, trousse de toilette essuyée, coque inspectée le long de la fermeture. La tenue de travail qui ne supporte pas l’eau chaude attend en housse zippée, à part des autres vêtements.',
          'Qui dort ailleurs dix nuits par mois a aussi intérêt à tenir un petit journal, trois mots par escale : ville, date, chambre. En cas de piqûres, vous saurez plus vite si le problème vient d’une étape ou de la maison. Cette information nous fait gagner du temps, et peut-être une pièce sur le devis. Pensez aussi au conjoint resté à Claye : s’il est piqué pendant votre absence, la piste de l’hôtel s’affaiblit et celle de la chambre se confirme. Pour le trajet lui-même, notre article [punaises de lit et voiture](/blog/punaises-de-lit-voiture) complète la liste.',
        ],
      },
      {
        t: 'Dessinez votre maison : le croquis qui remplace dix explications',
        paras: [
          'Plus d’un tiers des résidences principales de la commune ont au moins cinq pièces. Dans une maison de cette taille, « on a été piqués en haut » ne suffit pas. Prenez une feuille, tracez les chambres comme des rectangles, placez les lits. Inscrivez ensuite une date près de chaque couchage : celle où quelqu’un s’est gratté pour la première fois. **La plus ancienne désigne le point de départ probable.**',
          'Ajoutez une flèche pour chaque changement de lit. Papa descendu sur le canapé, la petite venue dormir avec sa sœur, le cousin resté trois jours. Ces déplacements expliquent pourquoi une chambre sans histoire se trouve soudain concernée. Le croquis se photographie et part avec le reste ; vous venez de faire la moitié de l’enquête. Indiquez enfin les meubles arrivés dans l’année, avec leur provenance : un chevet chiné ou un sommier prêté mérite sa propre croix.',
          'Le jour de la visite, le technicien confronte votre feuille à ce qu’il observe. Le traitement des punaises de lit commence par cette lecture à deux, debout dans le couloir, avant que le matériel ne soit déballé. Un bon plan évite de traiter large par prudence. Il sert encore au second passage, quand il faut se rappeler quelle latte portait des œufs, et plus tard si une piqûre relance le doute. Rangez-le avec l’attestation. Pour savoir où placer vos croix, suivez [la liste des cachettes](/blog/ou-se-cachent-les-punaises-de-lit).',
        ],
      },
      {
        t: 'Le matelas neuf acheté trop tôt : une dépense qui nourrit le problème',
        paras: [
          'Une grande zone commerciale dans la commune, un samedi libre, une nuit de trop : la solution semble évidente. On commande un lit, on se fait livrer, on respire. Quinze jours plus tard, les boutons reviennent. Le matelas partait avec une réputation de coupable, mais le reste de la troupe attendait dans le sommier, derrière la plinthe, sous le chevet.',
          'L’ordre fait toute la différence. **D’abord traiter, ensuite acheter, si l’achat reste nécessaire.** Un couchage en bon état se conserve : la neige carbonique, à environ −78 °C, agit au contact des coutures et du sommier sans mouiller ni tacher. L’argent économisé couvre peut-être une autre envie, et vous évitez de porter un objet infesté à travers toute la maison. Le même raisonnement vaut pour le canapé du salon, que l’on condamne sur un soupçon alors qu’il n’a peut-être jamais été atteint.',
          'S’il faut vraiment remplacer la literie, demandez au livreur de reprendre l’ancienne seulement si elle est filmée dès la chambre, et signalez pourquoi. Laissez la nouvelle dans son emballage jusqu’à notre second passage. Une housse intégrale claire, posée le premier soir, facilitera la surveillance pendant des mois ; notre article sur la [housse anti-punaises](/blog/housse-anti-punaises-de-lit) précise ce qu’elle fait, et ce qu’elle ne fait pas.',
        ],
      },
      {
        t: 'Mauperthuis, cinquante ans plus tard : les chambres vides du lotissement',
        paras: [
          'Les premières familles s’y sont installées en 1974. Les enfants ont grandi, sont partis, reviennent à Noël avec un sac et parfois un bébé. Leur chambre a gardé le lit d’une place, les posters, la moquette. On y entre pour aérer. Un insecte arrivé avec un duvet d’étudiant peut s’y tenir discrètement, sans réveiller personne, **jusqu’à la prochaine fête de famille**.',
          'Profitez d’un dimanche calme pour remettre ces pièces dans la ronde. Tirez le lit, soulevez la moquette si elle n’est plus collée le long du mur, videz le tiroir qui coulisse sous le sommier. Les couvertures rangées depuis l’hiver passent à la machine. Notez la date du contrôle sur un papier glissé derrière la porte, comme on le fait pour un ramonage.',
          'Envisagez-vous des travaux, un bureau à la place de la chambre du fils ? Inspectez avant d’arracher la plinthe. Un artisan qui découvre des punaises en cours de chantier emporte ses outils, sa bâche et éventuellement un problème. Dans l’autre sens, le traitement des punaises de lit est plus simple dans une pièce vidée : prévenez-nous au moment où elle est nue, pas une fois la bibliothèque remontée.',
        ],
      },
      {
        t: 'Voisins, le quartier au nom prédestiné : partager un mur sans partager l’insecte',
        paras: [
          'Rue Fleury, rue de Voisins, des maisons serrées, des cours intérieures, des trottoirs étroits. Le charme du vieux Claye tient à ces murs accolés. Pour une punaise de lit, un mur mitoyen n’est pas toujours une frontière : une poutre qui traverse, un ancien passage de câble, un plancher commun suffisent. Quand le foyer se trouve du côté de la maison d’à côté, il faut oser sonner.',
          'Allez-y le jour, sans prospectus ni reproche. « Nous avons des punaises, nous faisons traiter, avez-vous remarqué quelque chose ? » La phrase **met la personne à l’aise parce que vous vous déclarez en premier**. Si elle hésite, proposez-lui de regarder simplement son matelas. En cas de traces des deux côtés, deux interventions rapprochées valent mieux que deux colères successives.',
          'Un mot de logistique, car il compte ici. Dites-nous si la rue est à sens unique, si la cour a un portail, s’il existe une place à proximité. Vous préférez que le voisinage ne remarque rien ? Un véhicule discret peut être demandé au moment de la réservation. Le matériel de vapeur et de froid se transporte à la main ; la largeur du trottoir ne nous arrête pas. Signalez aussi un escalier raide ou une porte basse, pour que nous arrivions avec le bon équipement.',
        ],
      },
      {
        t: 'Mercredi chez papi et mamie : les lits que l’on déplie sans réfléchir',
        paras: [
          'La commune compte 1 748 habitants de 65 à 79 ans, contre 967 en 2012. Cela fait bien des maisons où l’on garde des petits-enfants, où un lit parapluie dort derrière une porte et où l’on revient d’un voyage organisé avec des souvenirs. Les générations s’y croisent, les affaires aussi : pyjama de rechange, doudou en double, sac d’école pour le lendemain.',
          'Le mercredi soir, on remplit la voiture en cinq minutes et l’on oublie une veste, retrouvée sur le lit la semaine suivante. Simplifiez les échanges. Laissez sur place un pyjama et une peluche qui ne voyagent pas. Pliez le lit parapluie dans sa housse, **après avoir éclairé la toile, les coins et la charnière**, puis rangez-le ailleurs que dans une chambre. Au retour d’un séjour en groupe, appliquez à vos valises ce que vous exigeriez de celles de vos invités.',
          'Si vous trouvez quelque chose, téléphonez aux parents avant le mercredi suivant. Ce coup de fil est désagréable pendant une minute et utile pendant des mois. L’enfant, lui, n’a rien fait de mal et ne tombera pas malade : la punaise de lit ne transmet pas de maladie connue. Pour sa chambre comme pour la vôtre, le traitement peut se passer d’insecticide, comme le montre notre page consacrée aux [bébés et punaises de lit](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Premier appartement près du centre : organiser sa défense à petit budget',
        paras: [
          'Entre 2012 et 2023, le nombre d’appartements est passé de 1 853 à 2 730. Derrière ces portes, des jeunes couples, des salariés de passage, des parents séparés qui repartent de zéro avec un matelas prêté et une table de seconde main. Quand on équipe un logement en trois semaines, on accepte ce qui se présente. **La gratuité mérite pourtant cinq minutes de lampe torche.**',
          'Triez par matière. Le métal et le plastique se contrôlent d’un regard. Le bois se démonte. Le rembourré se palpe, s’ouvre, s’éclaire, et se refuse au premier doute. Demandez à celui qui donne pourquoi il s’en sépare et dans quelle pièce l’objet se trouvait. Un fauteuil d’entrée et un lit de chambre n’ont pas eu la même vie. Et si le lot comprend des coussins, prenez le meuble sans eux, ou lavez leurs housses à 60 °C avant de les poser.',
          'Si malgré tout l’insecte s’invite, agissez pendant que l’appartement est encore peu meublé. Prévenez votre bailleur par écrit, puisqu’il doit un logement exempt de nuisibles, et faites chiffrer. Un traitement des punaises de lit pour un studio ou un T1 commence à 290 € TTC, avec deux passages compris. Renoncez aux flacons empilés sous l’évier : nous expliquons dans [insecticide et punaises de lit](/blog/insecticide-punaises-de-lit) pourquoi ils déçoivent.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'De la première piqûre au dernier contrôle : les punaises de lit dans un pavillon de Claye-Souilly',
    intro: 'Exemple type : une maison de quatre chambres à Mauperthuis, une mère qui voyage pour son métier, un père, deux enfants. La chambre parentale a parlé la première.',
    etapes: [
      { t: 'Le tour de maison', x: 'Avec une lampe et un croquis, la famille passe les quatre chambres en revue. Résultat : des taches derrière la tête de lit des parents, une peau vide dans la chambre voisine.' },
      { t: 'L’échange avec nous', x: 'Le plan et trois photos partent par WhatsApp. Nous posons nos questions, puis envoyons un devis gratuit qui précise les deux pièces à traiter et les deux à contrôler.' },
      { t: 'L’organisation de la semaine', x: 'La valise reste au garage, vide. Les draps passent à 60 °C. Les enfants gardent leur lit et leur chambre, on ne permute personne.' },
      { t: 'Le premier traitement', x: 'Vapeur au pied des murs et sur la moquette bordant les lits, neige carbonique sur les matelas, le sommier et le bagage. Chaque fente traitée est montrée aux parents.' },
      { t: 'Le rendez-vous des œufs', x: 'Dix à quinze jours s’écoulent. Le technicien revient chercher ce qui aurait éclos, refait les deux chambres et inspecte de nouveau les deux autres.' },
      { t: 'L’année de tranquillité surveillée', x: 'Un contrôle après chaque longue mission, une housse blanche, l’attestation dans le tiroir du bureau. La garantie d’un an couvre les pièces qui ont été traitées.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Claye-Souilly : comment juger une entreprise avant de lui ouvrir la porte',
    intro: 'Vous n’avez pas à devenir spécialiste. Six vérifications simples suffisent pour comparer des propositions, y compris la nôtre.',
    criteres: [
      { t: 'Elle demande avant de chiffrer', x: 'Combien de couchages, quels étages, depuis quand ? Un prix lancé sans une seule question ne repose sur rien. Le nôtre part de **290 € TTC** pour un studio ou un T1 et vient par devis gratuit au-delà.' },
      { t: 'Elle distingue traiter et contrôler', x: 'Dans une grande maison, toutes les pièces n’ont pas besoin du même travail. Le document doit dire lesquelles reçoivent un traitement, lesquelles une simple inspection.' },
      { t: 'Elle programme deux passages', x: 'Le deuxième, dix à quinze jours après, n’est pas une option commerciale : il répond au rythme d’éclosion. Il doit figurer dans le prix de départ.' },
      { t: 'Elle présente son Certibiocide', x: 'Toute société de désinsectisation qui applique des produits professionnels emploie des techniciens certifiés. La carte se montre sans discussion.' },
      { t: 'Elle propose autre chose qu’un spray', x: 'Froid, vapeur sèche, insecticide ciblé : un exterminateur équipé peut choisir. Celui qui n’a qu’un outil vous expliquera que votre cas lui correspond.' },
      { t: 'Elle s’engage noir sur blanc', x: 'Garantie d’un an, pièces concernées, attestation datée. En urgence aussi, prenez les deux minutes nécessaires pour lire ces lignes.' },
    ],
  },
  faq: [
    { q: 'Je travaille à Roissy : dois-je traiter ma valise si je n’ai pas de piqûre ?', a: 'Non, un contrôle régulier suffit. Éclairez les coutures, la doublure et les roulettes après chaque nuit passée ailleurs, et rangez le bagage hors de la chambre. Lavez à 60 °C ce qui a voyagé. Si vous trouvez un insecte ou des points noirs, isolez la valise dans un grand sac fermé et envoyez-nous une photo avant de la rouvrir.' },
    { q: 'Faut-il enlever la moquette d’une chambre infestée à Claye-Souilly ?', a: 'Pas systématiquement. La punaise se tient surtout au bord, entre moquette et plinthe, près du lit. La vapeur sèche peut traiter cette bande sans tout arracher. Si vous prévoyez de changer le revêtement, faites d’abord traiter la pièce : rouler une moquette infestée jusqu’au camion répandrait des insectes dans le couloir et l’escalier.' },
    { q: 'Puis-je faire livrer un lit neuf avant la fin du traitement ?', a: 'Mieux vaut attendre le second passage. Si la livraison est déjà fixée, gardez le lit emballé dans une pièce où personne ne dort. L’installer dans une chambre encore active offrirait aux survivantes de nouvelles cachettes. Demandez aussi au technicien si l’ancien couchage peut être conservé : le froid permet d’en sauver plus d’un.' },
    { q: 'Mes petits-enfants ont dormi chez moi avant la découverte : que faire ?', a: 'Prévenez leurs parents tout de suite. Ils laveront à 60 °C les vêtements et le doudou du séjour, puis inspecteront le lit de chaque enfant pendant quelques semaines. Rien n’indique qu’un insecte soit parti avec eux, mais il est bien plus simple de le chercher maintenant. Suspendez les nuits chez vous jusqu’au second passage.' },
    { q: 'Une maison de Claye-Souilly peut-elle être traitée sans prévenir toute la rue ?', a: 'Oui. Un véhicule discret est possible sur demande, et rien ne vous oblige à en parler si votre maison n’est accolée à aucune autre. En revanche, quand un mur ou un plancher est partagé, prévenir la maison voisine vous protège autant qu’elle. Un mot suffit, sans donner de détails sur l’étendue.' },
    { q: 'Le sous-sol aménagé doit-il être inspecté lui aussi ?', a: 'Oui, dès que quelqu’un y dort, même deux nuits par an. Une salle de jeux avec banquette ou un coin d’ado équipé d’un matelas compte comme une chambre. Un sous-sol de rangement, sans dormeur, passe en second. Signalez-nous simplement ce que vous y avez descendu depuis les premières piqûres, surtout la literie et les valises.' },
  ],
}
export default plus
