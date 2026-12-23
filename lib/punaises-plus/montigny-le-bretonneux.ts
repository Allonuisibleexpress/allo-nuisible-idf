import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78423',
  signes: {
    titre: 'Punaises de lit à Montigny-le-Bretonneux : inspecter une chambre de la ville nouvelle',
    intro: 'Cloisons droites, placards à portes coulissantes, sols refaits : dans ces logements, les cachettes sont moins visibles que dans l’ancien. Voici où elles se trouvent.',
    items: [
      'Un confetti brun doté de pattes. Dans une résidence de la **Sourderie**, éclairez le rail bas du placard coulissant, surtout si le lit se trouve à moins d’un mètre.',
      'Elles ont la couleur d’un grain de sésame et la même discrétion. Retournez le matelas d’un canapé-lit étudiant : le revers sans motif les trahit.',
      'Minuscules perles mates, groupées, impossibles à épousseter. Un panneau d’aggloméré non plaqué, sous une étagère de chevet, leur offre une surface rugueuse.',
      'Une constellation de points noirs sur la toile du sommier. Dans un pavillon du **Manet**, suivez-la jusqu’au carton replié qui cale un pied de lit.',
      'Le premier jour, un bouton ; le quatrième, une série. Tenez le compte sur votre téléphone, avec le côté du lit où vous dormez.',
      'Tout l’inventaire réuni dans la feuillure d’une tête de lit. Le secouer au balcon ferait tomber des œufs en route : photographiez, refermez, appelez.',
    ],
  },
  chiffres: {
    titre: 'Montigny-le-Bretonneux, ville nouvelle : dix données du logement utiles face aux punaises de lit',
    intro: 'Deux logements sur trois sont nés en vingt ans, entre 1971 et 1990. Peu de villes ont un bâti aussi homogène. L’Insee le montre très bien, sans rien dire de l’insecte, que personne ne recense.',
    lignes: [
      { i: 'Construits de 1971 à 1990', v: '9 755, soit 67,0 %', x: 'Des plans répétés d’un étage à l’autre : qui connaît une chambre connaît celle du dessus.' },
      { i: 'Construits avant 1919', v: '183, soit 1,3 %', x: 'Quelques maisons du Village, avec leurs planchers. Une exception qui demande un autre outil : la vapeur sèche.' },
      { i: 'Hôtels au 1er janvier 2026', v: '7 hôtels, 565 chambres', x: 'Séminaires, salons, compétitions sportives : des lits qui changent de dormeur plusieurs fois par semaine.' },
      { i: 'Logements d’une pièce', v: '1 545, soit 10,5 %', x: 'Contre 841 en 2012. Étudiants et jeunes salariés y vivent la valise à portée de main.' },
      { i: 'Personnes vivant seules', v: '5 730 ménages, soit 39,1 %', x: 'Elles étaient 3 688 en 2012. L’avis d’un tiers, même par photo, leur fait gagner des semaines.' },
      { i: 'Habitants de 65 à 79 ans', v: '4 026, soit 12,4 %', x: 'Plus du double de 2012, où l’on en comptait 1 949. L’âge où l’on a du temps pour voyager, et où la valise ressort du placard.' },
      { i: 'Locataires', v: '6 320 ménages, soit 43,0 %', x: 'Installés depuis 8,9 ans en moyenne. L’état des lieux est le bon jour pour regarder les plinthes.' },
      { i: 'Propriétaires', v: '8 165 ménages, soit 55,6 %', x: 'En copropriété, chacun décide pour son lot, mais l’insecte ignore les millièmes.' },
      { i: 'Appartements', v: '10 990, soit 70,1 %', x: 'Un contrôle sérieux inclut l’autre face de la cloison, au moins par une question au voisin.' },
      { i: 'Résidences secondaires et occasionnelles', v: '373', x: 'Leur nombre était de 199 en 2012. Un pied-à-terre de semaine mérite le même contrôle qu’une chambre d’hôtel.' },
    ],
    note: 'Chiffres publiés par l’Insee : recensement 2023, hébergements au 1er janvier 2026. Ils renseignent sur les murs et les habitants, jamais sur le nombre de cas. Pour ce dernier sujet, à l’échelle du pays, voyez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Sourderie, Prés, Manet, Village : à chaque habitat de Montigny-le-Bretonneux sa réponse aux punaises de lit',
    intro: 'Six logements types, choisis parce qu’ils ne s’inspectent pas dans le même ordre.',
    lignes: [
      { l: 'Studio meublé près de la gare', risque: 'Canapé-lit, rail de placard, sac à dos', methode: '**Cryogénie** sur le couchage et les textiles', preparer: 'Prévenir le propriétaire, vider le bas du placard' },
      { l: 'Quatre-pièces en copropriété à la Sourderie', risque: 'Cloisons dos à dos, dressing, gaine technique', methode: 'Froid sur les lits, vapeur au pied des cloisons', preparer: 'Demander au voisin où est placé son lit' },
      { l: 'Appartement social aux Prés', risque: 'Chambres partagées, coffrage, canapé du séjour', methode: 'Protocole **mixte** selon l’étendue', preparer: 'Écrire au bailleur, conserver une copie datée' },
      { l: 'Pavillon du Plan de l’Église', risque: 'Chambres d’étage, trappe de combles, lit de camp', methode: 'Contrôle de chaque niveau, zones atteintes traitées', preparer: 'Sortir du placard les couchages d’appoint' },
      { l: 'Maison ancienne du Village', risque: 'Plancher, murs de pierre, volets intérieurs', methode: '**Vapeur sèche** dans les bois, froid sur la literie', preparer: 'Dégager les volets et les angles de mur' },
      { l: 'Chambre d’hôtel ou de résidence', risque: 'Panneau de tête, porte-bagages, fauteuil', methode: 'Froid, puis inspection des chambres mitoyennes', preparer: 'Fermer la chambre et noter les derniers séjours' },
    ],
    fin: 'Le traitement des punaises de lit dans un studio ou un T1 démarre à 290 € TTC, les deux passages étant compris. Pour les autres surfaces, un devis gratuit suffit à savoir où vous allez ; la page [prix contre les punaises de lit](/tarifs/punaises-de-lit) explique ce qui le fait varier.',
  },
  guide: {
    titre: 'Vivre à Montigny-le-Bretonneux sans punaises de lit : le guide d’une ville qui étudie, travaille et voyage',
    intro: 'Un campus, des sièges d’entreprises, des pavillons et des retraités qui ont enfin le temps : ici, on dort ailleurs plus régulièrement qu’on ne le croit. Huit chapitres pour rentrer tranquille.',
    blocs: [
      {
        t: 'Plans jumeaux : quand votre tête de lit touche celle du voisin',
        paras: [
          'Dans les résidences de la ville nouvelle, un même plan se répète, à l’endroit puis en miroir. Votre chambre touche une chambre, votre salle de bains touche une salle de bains. Deux familles qui ne se sont jamais parlé dorment donc à vingt centimètres l’une de l’autre, séparées par une cloison et deux prises électriques.',
          'Cette symétrie est une aide pour qui cherche. Si vous trouvez une trace derrière votre tête de lit, vous savez déjà où regarder chez l’autre. Sonnez, présentez-vous, montrez la photo. Proposez un geste sans engagement : écarter son lit de quelques centimètres et regarder la plinthe. L’essentiel de l’enquête tient dans ces trois minutes.',
          'Pour le syndic, le miroir fait gagner du temps. Un plan d’étage colorié indique les chambres dos à dos, et l’on contrôle celles-là avant les autres. Le reste de l’immeuble n’a pas à être inquiété. Chaque copropriétaire concerné reçoit son devis, son constat et son attestation. Pour savoir ce qui revient au lot, au bailleur ou au syndicat, l’article [qui paie en copropriété](/blog/nuisibles-location-copropriete-qui-paie) fait le tour de la question.',
        ],
      },
      {
        t: 'Étudier en alternance : deux villes, deux lits, une seule valise',
        paras: [
          'Une semaine en cours à Saint-Quentin, trois semaines en entreprise à l’autre bout du pays : l’alternant ne défait jamais tout à fait ses affaires. Son studio reste vide, puis se rallume pour quelques nuits. Il partage parfois une chambre avec un camarade, sous-loue la sienne avec accord, dort sur un canapé quand l’horaire l’exige.',
          'Simplifiez au lieu de surveiller tout. Un nécessaire complet dans chaque lieu, pour ne transporter que des vêtements. Un bagage lisse, essuyé d’un coup de chiffon, préféré au sac à poches. Un drap clair à demeure sur le lit du studio, et une photo à chaque arrivée : dix images dans l’année suffisent à dater une apparition.',
          'Si vous êtes piqué dans l’un des deux logements, prévenez l’autre avant de reprendre la route, et lavez votre linge à 60 °C **avant** le trajet plutôt qu’à l’arrivée. Votre propriétaire doit vous fournir un logement exempt de nuisibles ; un message écrit, une photo et la date suffisent pour commencer. Nous établissons un devis que vous lui transmettez. Et si les partiels approchent, dites-le : les soirées et les week-ends sont possibles au même tarif.',
        ],
      },
      {
        t: 'Retraités en voyage : douze nuits, six hôtels, une soute d’autocar',
        paras: [
          'Entre 2012 et 2023, le nombre d’Ignymontains de 65 à 79 ans est passé de 1 949 à 4 026. Une génération qui marche, visite, prend le car avec un club. Un circuit de douze jours fait dormir dans une demi-douzaine de chambres, et la valise y passe chaque nuit ouverte sur un fauteuil. Le risque vient de cette addition, pas d’un hôtel en particulier.',
          'Adoptez le rituel de l’étape. En entrant, on pose le bagage dans la salle d’eau, on soulève le drap côté tête, on éclaire la couture. À deux, c’est l’affaire d’une minute. Le linge porté va dans une pochette à part, que l’on ne rouvre qu’à la maison. Un carnet de voyage peut accueillir une ligne de plus : numéro de chambre, rien vu, ou tache suspecte.',
          'Au retour, ne laissez pas la fatigue décider. La valise reste dans l’entrée, le linge passe en machine à 60 °C le lendemain, le vêtement délicat attend trois jours au congélateur. Prévenez aussi vos compagnons de route si vous trouvez quelque chose : ils dormaient à côté. Pour les étapes suivantes, relisez [une cachette d’hôtel à laquelle on ne pense pas](/blog/punaises-de-lit-introuvables-goulotte-hotel).',
        ],
      },
      {
        t: 'Investir dans un studio et le louer de loin',
        paras: [
          'La ville comptait 841 logements d’une pièce en 2012, elle en compte 1 545. Une partie appartient à des particuliers qui habitent ailleurs et ne voient leur bien qu’entre deux baux. Le locataire part un samedi, le suivant arrive le lundi, une agence remet les clés. Personne n’a regardé sous le matelas, chacun pensait que l’autre l’avait fait.',
          'Écrivez la tâche noir sur blanc dans la procédure de sortie : matelas retourné, sommier photographié, rail de placard aspiré, tête de lit décrochée. Quatre images datées, envoyées à votre adresse. Ce dossier coûte vingt minutes et rend service à tous. Il rassure aussi le nouvel arrivant, qui sait à qui écrire si un doute survient. Demandez à la personne sur place d’ouvrir le canapé-lit et le placard : fermés, ils ont toujours bonne mine sur une photo.',
          'Côté équipement, visez le démontable : cadre à lattes, housse claire à fermeture, chevet sans fond collé. Si un signalement arrive, répondez dans la semaine, même par un simple accord de principe. Le coût d’un traitement en début d’infestation, **290 € TTC** pour ce format chez nous, reste sans commune mesure avec un studio que l’on ne peut plus louer. Demandez l’attestation finale : elle rejoint le dossier du bien, à côté des diagnostics.',
        ],
      },
      {
        t: 'Colis de vêtements et friperies : un tri textile au bon endroit',
        paras: [
          'Une veste à moitié prix, un lot de pyjamas, des rideaux presque neufs : les achats de seconde main arrivent par la poste, et le paquet s’ouvre là où l’on est assis, donc sur le lit ou le canapé. Le vêtement lui-même n’est pas un logis pour l’insecte. Mais il a pu séjourner dans une chambre, plié près d’un sommier, puis voyager dans un carton.',
          'Déplacez simplement l’ouverture. Sur la table de la cuisine ou le carrelage de l’entrée, avec un sac à côté. L’emballage part tout de suite dehors, le textile file en machine à 60 °C. Pour la laine ou la soie, trois jours à −20 °C dans une pochette font le même office. Un sac à main ou une paire de bottes se regardent à la lampe, doublure comprise.',
          'Gardez une petite zone de transit, un panier ou une étagère de l’entrée, pour ce qui n’est pas encore lavé. Dans un studio, un simple sac noué suspendu à la poignée de la porte remplit ce rôle. L’essentiel est que le nouveau venu ne passe pas sa première nuit au pied du lit.',
          'Cette règle ne condamne pas la seconde main, elle la rend tranquille. Expliquez-la aux adolescents, qui reçoivent des colis plus vite qu’ils ne les rangent. Et appliquez-la dans l’autre sens : si vous vendez vos vêtements alors qu’un traitement est en cours chez vous, attendez la fin du second passage avant de poster quoi que ce soit. Les matières et leurs limites sont détaillées dans [traiter les vêtements](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
      {
        t: 'Dans les coulisses d’un hôtel : l’œil de l’équipe d’étage',
        paras: [
          'Sept établissements, 565 chambres, des clients qui viennent pour un séminaire ou une compétition au vélodrome. La personne la mieux placée pour découvrir une punaise n’est ni le directeur ni le client, c’est celle qui refait le lit. Encore faut-il qu’elle ait le temps, une lampe et le droit de le dire sans craindre un reproche.',
          'Donnez à l’équipe un code simple. Une pastille sur la fiche d’étage signifie : chambre à revoir. La gouvernante passe, regarde la tête de lit, le porte-bagages, l’envers du fauteuil. En cas de confirmation, la chambre est retirée de la vente, **les deux voisines sont inspectées**, et le linge descend dans un sac fermé qui ne traverse pas la lingerie ouvert.',
          'Le traitement au froid convient à ce rythme, car il ne mouille ni la moquette ni les fauteuils. Le second passage se cale sur le planning d’occupation, dix à quinze jours après. Au client qui signale, on répond par une excuse courte, une autre chambre, éloignée de la première, et un conseil pour ses bagages. L’attestation documente ensuite ce qui a été fait. Nos formules sont décrites sur la page [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Vous avez déjà tout essayé : repartir d’une page blanche',
        paras: [
          'Une bombe, puis une poudre, puis un spray aux plantes, puis une nuit passée à démonter le lit. Quand on nous appelle après tout cela, la première phrase est une excuse. Elle n’a pas lieu d’être : l’urgence de dormir pousse à agir. Dites-nous seulement ce qui a été employé, où, et quand. Ces informations comptent pour la suite.',
          'Arrêtez ensuite les produits, tous. N’en ajoutez pas « un dernier » la veille de la visite. Aérez, rangez les emballages dans un sac pour nous les montrer, laissez les traces en place. Un produit répulsif peut avoir déplacé des insectes vers une prise ou un placard ; un technicien prévenu ira y regarder. Sans cette précision, il chercherait au mauvais endroit.',
          'Reprenez enfin la chronologie. Quelle pièce au début, laquelle aujourd’hui, qui a changé de lit entre-temps ? Notre inspection part de ce récit. Selon l’étendue, nous choisissons le froid, la vapeur sèche, un insecticide professionnel ou un protocole mixte. Deux articles vous éviteront de nouvelles dépenses : l’un sur [les répulsifs](/blog/repulsif-punaises-de-lit), l’autre sur [la terre de diatomée](/blog/terre-de-diatomee-punaises-de-lit).',
        ],
      },
      {
        t: 'Au Manet et au Plan de l’Église : la vie de lotissement, prêts et coups de main',
        paras: [
          'Dans les rues pavillonnaires du sud, tout se prête : la tente, le lit parapluie, le matelas gonflable pour les cousins. Un même objet fait trois maisons dans l’été. C’est une belle habitude, qui n’a besoin que d’un petit protocole de retour, au même titre que l’on rend une perceuse avec ses mèches.',
          'Convenez que chaque couchage prêté revient housse lavée, plié sur un sol propre, avec un mot qui dit où il a servi. Celui qui récupère passe la lampe aux coutures avant de le ranger. Si une maison découvre des punaises, elle prévient les emprunteurs récents, un par un, sans annonce générale. Trois messages discrets valent mieux qu’une rumeur dans le lotissement.',
          'À l’intérieur, la maison demande une lecture par étage. Les chambres d’abord, puis le palier, puis le canapé où l’on s’endort devant un match. Le traitement des punaises de lit ne vise que les endroits touchés, mais le contrôle, lui, n’en saute aucun. Vous pouvez aider en dessinant les niveaux sur une feuille, un rectangle par lit, un point par trace. C’est le document le plus utile que l’on puisse remettre à un technicien.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Le calendrier d’un traitement contre les punaises de lit à Montigny-le-Bretonneux',
    intro: 'Exemple type : un studio loué près de la gare de Saint-Quentin, un étudiant, un propriétaire en province, une première trace un mardi.',
    etapes: [
      { t: 'Mardi, la trace', x: 'Une photo de la tache et une autre du lit sont envoyées au 07 68 07 72 19 par WhatsApp. Nous confirmons qu’il s’agit bien d’une punaise.' },
      { t: 'Le devis voyage', x: 'Gratuit et écrit, il part chez l’étudiant puis chez son propriétaire. Pour ce studio, le départ est à 290 € TTC, deux passages compris.' },
      { t: 'Une soirée de rangement', x: 'Linge à 60 °C, affaires de cours suspendues, placard bas vidé dans des sacs fermés. Le canapé-lit reste déplié.' },
      { t: 'La visite', x: 'Inspection à la lampe, froid sur la literie et les tissus, vapeur sur les plinthes et le rail de placard. Un constat est remis.' },
      { t: 'Dix à quinze jours de patience', x: 'L’étudiant dort chez lui, garde un drap clair, évite d’inviter pour la nuit. Le technicien revient quand les derniers œufs ont éclos.' },
      { t: 'Le dossier se referme', x: 'L’attestation part au propriétaire, la garantie d’un an démarre. Au prochain état des lieux, chacun aura la même pièce sous les yeux.' },
    ],
  },
  choisir: {
    titre: 'Entreprise anti-punaises de lit à Montigny-le-Bretonneux : comment comparer deux propositions',
    intro: 'Pour un même traitement des punaises de lit, posez les deux devis côte à côte et surlignez ces six éléments. Celui auquel il manque une ligne a une question à vous répondre.',
    criteres: [
      { t: 'La méthode, pièce par pièce', x: 'Froid, vapeur, insecticide : le document doit dire quoi, où et pourquoi, et non se contenter du mot « traitement ».' },
      { t: 'Le nombre de passages', x: 'Deux chez nous, à dix ou quinze jours d’écart, sous un seul prix. Vérifiez que l’autre devis compte de la même façon.' },
      { t: 'La certification', x: 'Le **Certibiocide** du technicien doit pouvoir être présenté. Toute société de désinsectisation en règle y est habituée.' },
      { t: 'Le moment où le prix est fixé', x: 'Avant la visite, jamais pendant. Un studio ou un T1 débute à **290 € TTC**, une surface supérieure fait l’objet d’un devis gratuit.' },
      { t: 'Les horaires', x: 'Soirs et week-ends sans majoration : utile quand on étudie, que l’on se déplace ou que l’on partage ses clés avec une agence.' },
      { t: 'La sortie', x: 'Garantie d’un an et attestation. Un exterminateur qui s’engage après son départ accepte d’être jugé sur le résultat.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit passent-elles par les prises électriques entre deux appartements ?', a: 'Elles le peuvent, lorsque deux boîtiers se font face dans une même cloison et que le vide n’est pas comblé. Une prise proche du lit se regarde donc à la lampe, sans la démonter soi-même. Signalez au technicien toute tache autour du cache. Il vous dira si le logement voisin mérite un contrôle et si un rebouchage est utile.' },
    { q: 'Peut-on contrôler un studio étudiant avant la rentrée ?', a: 'Oui, c’est même le meilleur moment, puisque la pièce est vide ou presque. Regardez le revers du matelas, les lattes, le rail du placard et les plinthes. Photographiez tout, date comprise. Si une trace apparaît, prévenez le propriétaire avant d’installer vos affaires. Une détection canine peut également être demandée sur devis pour lever un doute.' },
    { q: 'Mon sac d’ordinateur peut-il ramener des punaises du bureau ?', a: 'C’est peu probable, car personne ne dort dans un bureau, mais un insecte isolé peut s’y glisser. Suspendez le sac au lieu de le poser contre un fauteuil en tissu, et ne le laissez pas sur votre lit. Si plusieurs collègues signalent des piqûres, prévenez l’employeur, qui pourra faire contrôler les assises.' },
    { q: 'Les punaises de lit résistent-elles au sèche-linge ?', a: 'Ne comptez pas sur le séchage seul : la règle sûre est le lavage à 60 °C, que le sèche-linge vient compléter. Ne surchargez pas le tambour, sinon la chaleur atteint mal le centre. Un textile fragile passe plutôt trois jours à −20 °C. Sortez ensuite le linge directement dans un sac neuf et gardez-le fermé jusqu’au contrôle de la chambre.' },
    { q: 'Quel délai prévoir avant de relouer un logement traité ?', a: 'Attendez le second passage, dix à quinze jours après le premier, et la remise de l’attestation. Posez ensuite une housse claire et faites reboucher les fentes que le technicien a signalées. Le nouveau locataire entre ainsi dans un logement vérifié, et la garantie d’un an couvre les pièces traitées pendant les premiers mois du bail.' },
    { q: 'Faut-il annuler un séjour si l’on a des punaises de lit chez soi ?', a: 'Non, mais préparez un bagage propre. Lavez à 60 °C ce que vous emportez, faites votre valise hors de la chambre et gardez-la dans l’entrée. Évitez de dormir chez des proches pendant la période de traitement. Si l’absence tombe entre les deux visites, prévenez-nous : la date du second passage se choisit avec vous.' },
  ],
}
export default plus
