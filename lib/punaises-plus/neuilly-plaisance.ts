import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93049',
  signes: {
    titre: 'Punaises de lit à Neuilly-Plaisance : ce que montre une chambre, du sous-sol aux combles',
    intro: 'Une maison bâtie dans la pente a deux rez-de-chaussée, un appartement des années 1960 n’a qu’un couloir : on n’y cherche pas l’insecte aux mêmes endroits. Voici six images à garder en tête pendant votre inspection.',
    items: [
      'Brune, plate, longue de 5 à 7 mm, elle se tient de préférence du côté du mur. Sous un toit du **plateau d’Avron**, éclairez la rainure entre le lambris et la tête du lit.',
      'Les plus jeunes mesurent à peine 1,5 mm et rougissent après avoir mangé. Dans un canapé-lit, on les surprend dans le repli de toile qui recouvre les ressorts.',
      'Un millimètre, une teinte de lait, une colle tenace. La femelle les dépose dans le bois brut : retournez les lattes et éclairez cette face que personne ne regarde jamais.',
      'Le drap-housse en porte trois ou quatre, la couture du matelas une dizaine : suivez la ligne, elle mène au refuge. Dans une chambre de sous-sol, ne les confondez pas avec des points de moisissure.',
      'Bras, nuque, épaules : la peau découverte est visée en premier. Dans un même lit, l’un peut se couvrir de boutons et l’autre n’avoir aucune marque.',
      'Des adultes, des jeunes, des œufs et des taches réunis dans un angle : la colonie s’est installée. Aux **Renouillères**, contrôlez alors la plinthe de la cloison partagée avec le palier.',
    ],
  },
  chiffres: {
    titre: 'Neuilly-Plaisance en neuf chiffres : ce que le logement change face aux punaises de lit',
    intro: 'La commune passe pour une ville de propriétaires en pavillon. Le dernier recensement raconte une histoire plus nuancée : les studios et les locataires progressent, tandis que la moitié des ménages n’a pas bougé depuis dix ans.',
    lignes: [
      { i: 'Logements occupés d’une pièce', v: '1 344 en 2023, contre 766 en 2012', x: 'Le lit y voisine avec la cuisine et la penderie. Un sac posé en rentrant touche presque l’oreiller.' },
      { i: 'Ménages locataires', v: '4 113, soit 42,6 %', x: 'Ils étaient 37,0 % en 2012. Pour eux, tout commence par un courrier au bailleur, avec des photos.' },
      { i: 'Ménages installés depuis dix ans ou plus', v: '4 729, soit 49,0 %', x: 'Dix ans de placards, de couettes en réserve et de lits d’appoint : de quoi offrir des refuges loin de la chambre principale.' },
      { i: 'Maisons', v: '4 038, soit 38,1 % des logements', x: 'L’escalier relie les couchages entre eux. On inspecte les niveaux un par un, y compris celui que l’on appelle encore la cave.' },
      { i: 'Logements achevés de 1971 à 1990', v: '2 560, soit 27,2 %', x: 'La première période de construction de la ville. Coffrages, moquettes d’origine et placards intégrés forment des cachettes discrètes.' },
      { i: 'Ancienneté moyenne en HLM', v: '15,9 ans', x: 'Les voisins se connaissent de longue date : une information donnée tôt circule bien dans la cage d’escalier.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '302, contre 157 en 2012', x: 'Des lits qui servent par intermittence, face à un insecte adulte capable de rester plusieurs mois sans repas.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 156 places de lit', x: 'La ville ne compte aucun hôtel classé ou non, mais elle accueille des séjours temporaires, donc des valises.' },
      { i: 'Familles monoparentales', v: '1 166, soit 12,1 % des ménages', x: 'Des enfants qui dorment en alternance à deux adresses : le contrôle d’une chambre n’a de sens que si l’autre est vérifiée aussi.' },
    ],
    note: 'Origine des données : Insee, recensement de 2023 pour les logements et les ménages, situation au 1er janvier 2026 pour l’hébergement. Aucune de ces lignes ne compte des infestations. Les études qui le font sont réunies dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Pavillon, studio, cité : quel traitement des punaises de lit choisir à Neuilly-Plaisance ?',
    intro: 'Une méthode se décide d’après les matières et le nombre de lits. Voici comment nous raisonnons devant six logements que l’on rencontre entre la Marne et le plateau.',
    lignes: [
      { l: 'Maison à flanc de coteau', risque: 'Chambre basse, escalier de bois, palier', methode: '**Vapeur sèche** sur les marches et les plinthes, froid sur chaque literie', preparer: 'Dessiner les niveaux et y marquer les lits occupés' },
      { l: 'Studio dans une maison divisée', risque: 'Banquette, rideau, cloison légère du voisin', methode: '**Cryogénie** sur les tissus, contrôle du logement mitoyen', preparer: 'Demander au propriétaire l’accès aux autres lots' },
      { l: 'T4 des Renouillères', risque: 'Lits d’enfants, gaine, mur commun', methode: 'Protocole **mixte**, insecticide dans les fentes seulement', preparer: 'Transmettre au bailleur la liste des pièces atteintes' },
      { l: 'Appartement près de l’avenue Victor-Hugo', risque: 'Placard mural, coffrage, moquette collée', methode: 'Vapeur en bordure de moquette, froid sur le sommier', preparer: 'Libérer le bas des placards, sans vider les étagères hautes' },
      { l: 'Maison de la Maltournée', risque: 'Plancher ancien, lit de famille en bois', methode: 'Chaleur sèche lame après lame, puis second contrôle', preparer: 'Enlever les tapis après les avoir ensachés dans la pièce' },
      { l: 'Logement occupé quelques semaines par an', risque: 'Matelas roulé, couvertures en réserve', methode: 'Inspection complète, froid sur les couchages gardés', preparer: 'Prévoir une présence pour les deux dates' },
    ],
    fin: 'Le nombre de niveaux, les travaux récents, un lit coffre : trois détails qui peuvent modifier ce tableau. Donnez-les dès le premier message. Pour comprendre ce que la chaleur atteint et ce qu’elle ne fait pas, lisez notre page sur la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit).',
  },
  guide: {
    titre: 'Habiter Neuilly-Plaisance et tenir les punaises de lit à distance : notre guide',
    intro: 'Une maison en pente, un premier studio, un appartement gardé seize ans, une adresse de vacances : sept situations nocéennes et les réflexes qui leur conviennent.',
    blocs: [
      {
        t: 'Dans la pente d’Avron, commencer par compter les lits et non les chambres',
        paras: [
          'Entre le plateau et la Marne, le terrain descend, et les maisons en ont pris leur parti. On entre par le jardin, on dort au-dessus, on a gagné une pièce au-dessous. Demandez à une famille combien elle a de chambres : elle répondra trois. Demandez-lui combien de couchages : elle en trouvera six, en comptant la banquette du bureau, le matelas gonflable et le lit d’enfant rangé debout derrière la chaudière.',
          'C’est ce second chiffre qui compte. Une punaise s’installe là où quelqu’un respire, puis elle attend. Un couchage oublié devient la réserve d’où tout repart après un travail pourtant bien fait à l’étage. Faites donc **l’inventaire sur papier** : une case par niveau, un trait par lit, la date de la dernière nuit passée dedans. Dix minutes suffisent, et cette feuille nous sert à préparer le devis.',
          'Pour l’inspection, partez de la chambre où les piqûres ont commencé et suivez les personnes, pas les murs. Qui fait la sieste sur le canapé ? Où l’adolescent s’est-il installé cet été ? Le trajet des dormeurs explique mieux la carte des taches que le plan de l’architecte. Lors de la visite, le technicien reprendra ce chemin dans le même ordre, marche après marche. Un traitement des punaises de lit dans une maison à trois niveaux se gagne là : ne laisser aucun couchage en dehors du compte.',
        ],
      },
      {
        t: 'Premier studio : la ville en compte 1 344, et l’on y vit à un mètre de son lit',
        paras: [
          'En onze ans, le nombre de logements d’une pièce est passé de 766 à 1 344. Certains se trouvent dans des immeubles, d’autres dans d’anciennes maisons découpées. On y arrive avec deux sacs, un matelas acheté en ligne et une étagère cédée par le locataire d’avant. Cette étagère mérite plus d’attention que l’état de la peinture.',
          'Avant de garder un meuble laissé sur place, retournez-le sous une lumière franche. Regardez les trous de vis, le dos en carton, les patins. Si le lit fait partie de la location, démontez deux lattes et passez un mouchoir blanc dans leurs encoches. **Un studio propre à l’œil n’est pas forcément un studio vérifié** : les taches noires se nichent dans des endroits que le ménage n’atteint pas.',
          'Ensuite, organisez la pièce. Les chaussures et le sac à dos restent près de la porte, sur une patère ou un tabouret métallique. Le lit s’écarte du mur d’une main, la couette ne traîne pas sur le sol. Si l’insecte se présente malgré tout, la petite surface joue pour vous : tout se trouve au même endroit, l’intervention se fait en une fois sur l’ensemble de la pièce, puis se répète dix à quinze jours après. Un studio ou un T1 se traite dès 290 € TTC, les deux visites comprises. Il faut seulement que le logement voisin, de l’autre côté de la cloison, soit examiné aussi. Dans une maison divisée, un seul message au propriétaire peut ouvrir toutes les portes.',
        ],
      },
      {
        t: 'Seize ans dans le même appartement : trier sans tout jeter',
        paras: [
          'Aux Renouillères comme dans le reste du parc social nocéen, on reste longtemps : 15,9 ans en moyenne. Un appartement gardé si longtemps se remplit par couches. Sous le lit dorment des valises, dans les valises dorment des manteaux, et personne ne sait plus ce que contient le carton du fond. Quand une punaise apparaît, l’idée de devoir tout sortir décourage plus que l’insecte lui-même.',
          'Rassurez-vous, il n’est pas question de vider l’appartement. Procédez par cercles autour du lit. Dans le premier, à portée de bras, tout se contrôle : table de nuit, prise, lampe, boîte à bijoux. Dans le deuxième, on dégage le sol et l’on ferme les textiles dans des sacs. Au-delà, on laisse en place jusqu’à l’avis du technicien. **Chaque objet déplacé dans une autre pièce est un risque de plus**, alors que chaque objet immobile reste facile à inspecter.',
          'Le tri viendra ensuite, à tête reposée. Pour l’heure, écrivez à votre bailleur dès que vous trouvez un indice, gardez une copie et indiquez si une cloison donne sur le palier ou sur un voisin. Les habitants installés de longue date ont un avantage : ils savent à quelle porte frapper et comment annoncer la nouvelle sans vexer. Notre article sur les punaises [en logement social](/blog/punaises-de-lit-hlm-logement-social) rappelle qui fait quoi quand plusieurs appartements d’une même cage sont concernés.',
        ],
      },
      {
        t: 'L’un est piqué, l’autre non : quand le couple ne voit pas la même chose',
        paras: [
          'Il se gratte, elle dort. Il accuse le lit, elle accuse la lessive. Cette scène fait perdre des semaines, car chacun a une bonne raison de croire ce qu’il croit. Les réactions de la peau varient d’une personne à l’autre ; deux dormeurs exposés aux mêmes insectes peuvent se réveiller l’un marqué, l’autre indemne. L’absence de bouton ne signifie donc pas que la personne est épargnée.',
          'Sortez du débat avec des preuves. Notre guide [comment savoir si l’on a des punaises](/blog/comment-savoir-si-on-a-des-punaises-de-lit) décrit la marche à suivre. Posez un drap blanc uni, lavé de la veille. Photographiez-le chaque matin à la même place, avec une pièce de monnaie pour l’échelle. Contrôlez le dessous du matelas des deux côtés, le sien et le vôtre, sans oublier la jonction de deux sommiers rapprochés. **Au bout de quelques nuits, on parle de taches et non plus d’impressions.** Si rien n’apparaît alors que les démangeaisons durent, un médecin est mieux placé que nous pour chercher une autre cause.',
          'Évitez surtout la solution diplomatique, celle où le dormeur piqué migre sur le canapé. L’insecte suit la chaleur et la respiration, et le salon devient un second foyer. Restez tous les deux dans la chambre, faites la paix avec le détergent et envoyez-nous une image. Les ressemblances avec d’autres boutons sont décrites dans notre comparatif [puce, punaise ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference).',
        ],
      },
      {
        t: 'Vider la maison d’un parent : des souvenirs, des matelas et des neveux avec une camionnette',
        paras: [
          'Près de la moitié des ménages de la commune vivent au même endroit depuis dix ans ou plus. Un jour, la maison se vend ou se transmet. En un week-end, la famille se partage l’armoire, la commode, les édredons. Six meubles partent dans quatre directions, et si la chambre du fond abritait des punaises, quatre foyers en héritent sans le savoir.',
          'Prenez une demi-journée avant le partage. Le lit de la personne se contrôle en premier, puis le fauteuil où elle s’assoupissait, puis la chambre où dormait l’aide ou la famille de passage. Une personne âgée réagit parfois peu aux piqûres : elle a pu n’en rien dire. **Aucun meuble ne quitte la maison avant ce tour de lampe.** Les objets en bois plein, sans tissu, sont les plus simples à vérifier ; les matelas anciens n’ont guère de raison de voyager.',
          'S’il y a des traces, renoncez à la camionnette pour cette fois. Un traitement des punaises de lit mené dans la maison, sur des meubles encore en place, vaut mieux que de courir après l’insecte dans quatre logements. Nous intervenons même si personne n’y dort plus, à condition que l’électricité fonctionne et qu’un proche ouvre pour les deux passages. L’attestation remise ensuite rassure tout le monde, y compris le cousin qui voulait absolument le buffet. Pour savoir où regarder, voyez [où se cachent les punaises](/blog/ou-se-cachent-les-punaises-de-lit).',
        ],
      },
      {
        t: 'Deux adresses pour une seule valise : la maison d’ailleurs et celle d’ici',
        paras: [
          'L’Insee dénombre 302 résidences secondaires et logements occasionnels à Neuilly-Plaisance, près du double de 2012. Dans l’autre sens, des Nocéens ferment leur porte en juillet pour rejoindre une maison de famille. Chaque aller-retour emporte les mêmes affaires : la trousse, le pull, l’oreiller que l’on préfère à tous les autres.',
          'L’oreiller, justement, est le meilleur passager clandestin. Laissez-en un dans chaque logement et ne transportez que des vêtements pliés dans un sac lavable. Le retour se règle à l’entrée : la valise reste sur le carrelage, le linge va dans le tambour à 60 °C si l’étiquette le permet, et la coque se vérifie sur ses coutures et ses roulettes. **Une housse claire sur le matelas de la maison fermée** servira de témoin à la réouverture.',
          'Et si vous trouvez l’insecte à l’une des deux adresses ? Ne partez pas vous réfugier dans l’autre. C’est le moment où la tentation est la plus forte et où l’erreur coûte le plus cher. Contrôlez le second lit, faites traiter celui qui est touché et attendez la seconde visite avant de reprendre vos trajets. Si nous intervenons ici alors que la valise vient d’une autre région, dites-le : la date du dernier séjour aide à estimer depuis quand la colonie est là, et si une génération a déjà eu le temps de grandir.',
        ],
      },
      {
        t: 'Un séjour temporaire, un chantier, une formation : dormir ici sans y prendre racine',
        paras: [
          'La ville n’a pas d’hôtel recensé, mais une résidence de tourisme de 156 places de lit. On y loge le temps d’une mission, d’un stage ou de travaux chez soi. Ces séjours durent plus qu’une nuit et moins qu’un bail : assez pour déballer, pas assez pour s’approprier la chambre. C’est là que le contrôle est négligé.',
          'À l’arrivée, gardez la valise dans la salle d’eau et accordez cinq minutes au lit. Le coin du matelas, le tissu du sommier, le dos du panneau, puis le fauteuil. Une fois rassuré, défaites vos affaires dans l’armoire plutôt que sur la moquette. En cas de doute, **prévenez l’accueil avant de changer de chambre** et demandez-en une qui ne touche pas la première. Photographiez aussi ce que vous avez vu.',
          'Pour l’exploitant, la priorité est de bloquer la pièce, puis de regarder celles de gauche, de droite, du dessus et du dessous. Une société de désinsectisation peut travailler par le froid, sans odeur dans les couloirs, et remettre une attestation datée pour chaque chambre. Le voyageur de retour chez lui a aussi sa part : linge chaud, bagage inspecté, et un œil sur son propre lit pendant quelques semaines. Les bons réflexes en cours de séjour sont détaillés dans [punaises à l’hôtel, que faire ?](/blog/punaises-de-lit-hotel-que-faire)',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Votre traitement des punaises de lit à Neuilly-Plaisance, étape par étape',
    intro: 'Exemple type : une maison sur les pentes d’Avron, trois niveaux, cinq couchages, un adolescent installé au sous-sol et piqué depuis la rentrée.',
    etapes: [
      { t: 'Vous écrivez', x: 'Deux photos suffisent : le matelas de l’adolescent et le mur voisin. Ajoutez le nombre de niveaux et de lits. Nous vous répondons aussi le soir et le dimanche.' },
      { t: 'Nous chiffrons', x: 'Le devis, gratuit, distingue les pièces à traiter de celles à contrôler, en urgence comme en semaine ordinaire. Le montant est connu avant que nous quittions Saint-Maurice.' },
      { t: 'La maison se prépare', x: 'Chacun s’occupe de son lit : draps au chaud, linge ensaché, sol dégagé. Le matelas gonflable est sorti de son carton pour être montré.' },
      { t: 'Le technicien arrive', x: 'Il part du sous-sol et remonte. Froid sur les tissus, vapeur dans l’escalier et les plinthes, insecticide seulement si une fente l’exige.' },
      { t: 'Il revient', x: 'Entre dix et quinze jours ont passé, les derniers œufs ont éclos. Les cinq couchages sont revus, même ceux qui étaient sains la première fois.' },
      { t: 'L’année qui suit', x: 'L’adolescent garde sa chambre basse et une housse blanche. Une piqûre suspecte dans une pièce traitée ? Appelez, la garantie d’un an sert à cela.' },
    ],
  },
  choisir: {
    titre: 'Choisir une entreprise contre les punaises de lit à Neuilly-Plaisance : six preuves à demander',
    intro: 'Un devis se lit comme un contrat de confiance. Voici les lignes qui doivent y figurer et les réponses que vous êtes en droit d’attendre au téléphone.',
    criteres: [
      { t: 'La liste des pièces', x: 'Dans une maison à plusieurs étages, un prix sans périmètre ne veut rien dire. Le devis nomme les chambres traitées et celles qui seront inspectées.' },
      { t: 'La somme complète', x: 'Un studio ou un T1 démarre à **290 € TTC**. Pour une maison, nous annonçons le prix après avoir vu vos photos, et toujours avant de nous déplacer.' },
      { t: 'Deux dates plutôt qu’une', x: 'L’exterminateur doit prévoir son retour dès la première prise de rendez-vous. Chez nous, les deux passages sont compris, à dix ou quinze jours d’écart.' },
      { t: 'La qualification', x: 'Le **Certibiocide** autorise l’emploi de produits professionnels. Demandez à voir le certificat de la personne qui entre chez vous, pas celui d’un collègue.' },
      { t: 'Les consignes écrites', x: 'Que laver, que déplacer, que laisser en place ? Une préparation claire évite de vider une maison entière pour rien.' },
      { t: 'La preuve après le départ', x: 'Une attestation et une garantie d’un an, avec les pièces nommées. Rangez-les avec les factures de la maison ou le bail.' },
    ],
  },
  faq: [
    { q: 'Mon conjoint n’a aucune piqûre : peut-il quand même y avoir des punaises dans notre lit ?', a: 'Oui. Certaines personnes ne réagissent pas, même quand elles sont piquées chaque nuit. Contrôlez les deux côtés du matelas, le sommier et la tête de lit avant de conclure. Un drap blanc photographié plusieurs matins de suite donne une réponse plus fiable que la peau. Dès qu’une tache noire ou une mue apparaît, envoyez-nous l’image.' },
    { q: 'Faut-il traiter toute une maison à étages ou seulement la chambre touchée ?', a: 'Seules les pièces où des traces sont trouvées reçoivent le traitement, mais tous les couchages sont inspectés. Une banquette au sous-sol ou un lit d’appoint sous les combles peut relancer l’infestation. Faites la liste des endroits où quelqu’un a dormi ces derniers mois : elle permet de fixer un périmètre juste, donc un prix juste.' },
    { q: 'Un matelas gonflable peut-il cacher des punaises de lit ?', a: 'Oui, dans ses plis, ses coutures et surtout son sac de rangement. Gonflez-le en pleine lumière, essuyez-le, puis examinez le tour et la valve. Lavez le sac et le drap associé à 60 °C si leur tissu le supporte. Rangez l’ensemble dans une boîte fermée, loin des lits, pour éviter qu’il ne serve de relais.' },
    { q: 'Peut-on faire traiter une maison où plus personne n’habite ?', a: 'Oui, et c’est préférable avant de répartir les meubles entre proches. Les punaises adultes peuvent patienter plusieurs mois sans se nourrir : le vide ne règle rien. Il nous faut le courant électrique et une personne présente pour ouvrir lors des deux passages. Une attestation datée vous est remise à la fin du traitement.' },
    { q: 'Je loue un studio aménagé dans un pavillon : qui dois-je prévenir ?', a: 'Votre propriétaire, par écrit et sans attendre, avec des photos. Il doit vous fournir un logement exempt de nuisibles. Comme les autres parties de la maison partagent les cloisons et l’escalier, elles doivent aussi être contrôlées. En cas de silence, le 0806 706 806 vous renseigne sur la marche à suivre.' },
    { q: 'Combien de temps surveiller son lit après un séjour hors de chez soi ?', a: 'Comptez au moins un mois. C’est à peu près la durée nécessaire pour qu’un œuf donne un adulte entre 21 et 27 °C. Regardez les coutures du matelas une fois par semaine, sous une lumière forte, et notez la date. Si vous repérez un point noir ou une mue, ne changez pas de chambre et écrivez-nous.' },
  ],
}
export default plus
