import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93033',
  signes: {
    titre: 'À Gournay-sur-Marne, reconnaître les punaises de lit dans une maison de bord de rivière',
    intro: 'Les maisons gournaysiennes ont de la place, et la place retarde les découvertes. Une chambre peu occupée garde ses secrets jusqu’au prochain invité. Ces six indices vous éviteront d’apprendre la nouvelle par lui.',
    items: [
      'Ni aile, ni saut : elle marche, et préfère le bord des choses. Sur un lit double composé de deux matelas, séparez-les et éclairez la bande de tissu qui les réunit.',
      'Les jeunes ont besoin d’un repas pour changer de taille, cinq fois de suite. Cherchez-les tout près de l’oreiller, dans le bouton capitonné ou la surpiqûre du chevet tapissé.',
      'Un grain de semoule fixé au bois, plus petit qu’une tête d’épingle. Le dessous d’une table de nuit, avec son fond agrafé, mérite que l’on se mette à genoux.',
      'Une série de points serrés, comme un ourlet raté au fil noir. Regardez le bas des voilages et le galon d’abat-jour quand la lampe touche presque le lit.',
      'Les bords de **Marne** ont leurs moustiques, qui piquent aussi en soirée sur la terrasse. Des marques qui n’apparaissent qu’après une nuit dans une chambre donnée désignent plutôt ce lit.',
      'Une chambre d’enfant parti, un matelas jamais retourné : le foyer s’y agrandit en silence. Les taches, les mues et les insectes y forment un croissant au pied du mur.',
    ],
  },
  chiffres: {
    titre: 'Gournay-sur-Marne par les chiffres : grandes chambres, nouveaux locataires et punaises de lit',
    intro: 'Une ville de maisons où les appartements progressent, une ancienne villégiature devenue résidence de toute l’année. Le dossier de l’Insee raconte ce glissement, et il change la façon de surveiller ses lits.',
    lignes: [
      { i: 'Résidences secondaires', v: '30 en 2023, contre 265 en 1968', x: 'La maison des dimanches est devenue l’adresse principale. Les meubles d’été, eux, sont parfois restés à l’étage.' },
      { i: 'Maisons', v: '1 966, soit 58,9 % des logements', x: 'Une cloison mitoyenne de moins, un escalier de plus. L’insecte ne vient pas du voisin mais circule entre les chambres.' },
      { i: 'Résidences principales de cinq pièces ou plus', v: '1 169, soit 37,4 %', x: 'La catégorie la plus fournie. On y trouve des lits que personne n’a défaits depuis des mois.' },
      { i: 'Surface des ménages installés depuis dix ans ou plus', v: '4,6 pièces en moyenne', x: 'Deux pièces par personne. Chacun peut avoir son refuge, et chaque refuge son matelas.' },
      { i: 'Locataires', v: '938, contre 668 en 2017', x: 'Ils représentent maintenant 30,0 % des ménages, avec 5,4 ans d’ancienneté en moyenne. Les entrées et sorties se multiplient.' },
      { i: 'Deux-pièces', v: '604, contre 374 en 2012', x: 'De petites copropriétés sont apparues. La règle du voisin de palier y retrouve tout son sens.' },
      { i: 'Familles monoparentales', v: '463, contre 250 en 2017', x: 'Une séparation, c’est un canapé qui part, un lit racheté, un enfant qui dort à deux endroits.' },
      { i: 'Propriétaires : ancienneté moyenne', v: '18,2 ans', x: 'Assez pour accumuler. Avant une vente, prévoyez un tour complet des chambres, comble compris.' },
      { i: 'Habitants de 55 à 79 ans', v: '849 de 55 à 64 ans et 958 de 65 à 79 ans', x: 'L’âge où les enfants partent, où la chambre d’amis se libère et où l’on reçoit davantage.' },
    ],
    note: 'Lecture tirée des tableaux de l’Insee, recensement 2023 et séries longues depuis 1968. Il s’agit de portraits de logements. Aucune colonne n’indique combien d’entre eux ont connu l’insecte ; sur ce sujet, notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) réunit les études disponibles.',
  },
  logements: {
    titre: 'Traiter les punaises de lit à Gournay-sur-Marne : de la villa au petit collectif',
    intro: 'Pour chaque type de logement, une question vient en premier. Combien de lits servent vraiment ? Où passent les tuyaux ? Qui possède la clé du voisin ? Le tableau résume nos réponses.',
    lignes: [
      { l: 'Ancienne maison de week-end', risque: 'Chambres d’été, lits de fer, matelas de laine', methode: '**Vapeur sèche** sur les sommiers, froid sur les matelas gardés', preparer: 'Ouvrir et éclairer les pièces habituellement fermées' },
      { l: 'Maison de cinq pièces, deux occupants', risque: 'Chambres séparées, dressing, bureau avec divan', methode: 'Inspection de tous les couchages, traitement des pièces atteintes', preparer: 'Dire qui dort où, et depuis quand' },
      { l: 'Deux-pièces d’une copropriété récente', risque: 'Lit coffre, placard, cloison du palier', methode: '**Cryogénie**, avec visite des mitoyens', preparer: 'Joindre le conseil syndical avant la visite' },
      { l: 'Chambre d’enfant en résidence alternée', risque: 'Lit à tiroir, peluches, sac du vendredi', methode: 'Froid et vapeur, sans insecticide près du lit', preparer: 'Informer l’autre parent et fixer deux dates communes' },
      { l: 'Rez-de-chaussée vidé par crainte d’une crue', risque: 'Meubles empilés, textiles humides, matelas debout', methode: 'Tri sur place, puis traitement des seules pièces occupées', preparer: 'Ne pas remonter de textile sans l’avoir regardé' },
      { l: 'Maison mise en vente', risque: 'Chambres dégarnies, meubles prêtés, cartons', methode: 'Protocole **mixte** si nécessaire, attestation pour le dossier', preparer: 'Prévoir les deux passages avant la première visite d’acquéreur' },
    ],
    fin: 'Une grande maison n’est pas forcément un grand traitement. Quand une seule chambre est touchée, le devis se limite à elle et au contrôle des autres. Les tarifs, à partir de 290 € TTC pour un studio ou un T1, sont présentés sur notre page [prix](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Vivre au bord de la Marne sans punaises de lit : le guide des maisons gournaysiennes',
    intro: 'Lits d’été, chambres à part, colis de vêtements, séparation, vente : sept sujets que l’on aborde rarement avec ses voisins et qui méritent quelques lignes franches.',
    blocs: [
      {
        t: 'La maison des dimanches : réveiller les chambres d’un autre temps',
        paras: [
          'En 1968, Gournay comptait 265 résidences secondaires et logements occasionnels. On venait de Paris pour la rivière, on dormait sur place le samedi soir. Il en reste 30. Les maisons ont été isolées, agrandies, habitées à l’année, mais du mobilier de cette époque est resté là-haut : un lit de fer sous une bâche, un matelas de laine plié en deux, des oreillers à rayures.',
          'Ces pièces dorment, ce qui ne les rend ni coupables ni innocentes. Le risque naît le jour où l’on y remet quelqu’un. Avant la première nuit, ouvrez grand, laissez entrer la lumière et démontez ce qui se démonte. Un sommier métallique ancien se contrôle bien : chaque ressort se voit. **Un matelas dont l’étiquette a disparu et dont personne ne connaît l’histoire se remplace**, tout simplement, après avoir été emballé.',
          'Pour les couvertures et les édredons, un lavage à 60 °C règle la question quand la matière le permet. Le reste passe sous la lampe, couture après couture. Si vous louez ou prêtez cette chambre l’été, refaites le contrôle à chaque départ. Et si vous trouvez des traces, ne redescendez rien au salon. Pour un traitement des punaises de lit, une chambre isolée, à l’étage, avec sa porte fermée, constitue un cas favorable, à condition que l’on n’y touche pas. La cryogénie des sommiers est décrite, images à l’appui, dans [cet article](/blog/cryogenie-punaises-de-lit-sommier).',
        ],
      },
      {
        t: 'Chambre à part : le ronflement, l’insomnie et une piste en or pour le technicien',
        paras: [
          'Les couples qui ont de la place finissent quelquefois par dormir séparément. L’un ronfle, l’autre lit jusqu’à deux heures du matin, et cette organisation leur va très bien. Dans une maison où l’on compte deux pièces par personne, elle passe inaperçue. Sauf quand arrive la question : « dans quelle chambre dormez-vous ? », et qu’un silence s’installe.',
          'Répondez franchement, nous n’y voyons qu’une information précieuse. Deux dormeurs, deux lits, deux séries de piqûres ou une seule : cela dessine immédiatement un foyer principal. Si l’un des deux est épargné, **ne tentez pas de vous regrouper dans la chambre saine**. Vous y conduiriez l’insecte, guidé par la respiration, et la seule pièce tranquille de la maison ne le serait plus.',
          'Vérifiez aussi les lieux intermédiaires. Le canapé où l’on commence sa nuit, le fauteuil où l’on attend que l’autre s’endorme, le lit du fils que l’on occupe en cas de rhume. Notez les cinq dernières nuits, dans l’ordre, pour chacun. Ce petit relevé fait sourire, mais il permet de cibler le traitement des punaises de lit avec une précision que n’offre aucune photo. Le jour de la visite, chaque chambre reçoit la même inspection ; seules celles où l’on découvre l’insecte sont traitées. Ensuite, reprenez votre organisation. Personne ne vous demandera d’en changer.',
        ],
      },
      {
        t: 'Colis, sacs et cintres : les vêtements d’occasion passent-ils par le lit ?',
        paras: [
          'Une robe commandée le lundi, un manteau reçu le jeudi, un lot de bodies pour la petite-nièce. La seconde main a changé les armoires. En général, le colis est ouvert là où l’on a de la place pour l’essayer, c’est-à-dire sur la couette. C’est précisément la seule surface de la maison où il ne faudrait pas le poser.',
          'Le vêtement n’est pas suspect par nature. Il a simplement séjourné dans la chambre d’un inconnu, peut-être au pied d’un lit. Ouvrez l’enveloppe dans la cuisine ou la buanderie, retournez les poches, regardez les ourlets et la doublure. **Lavez avant d’essayer** quand la matière accepte 60 °C. Pour une pièce délicate, le congélateur à −20 °C prend le relais, 72 heures au moins, dans un sac bien fermé.',
          'Le carton et le papier bulle partent directement au recyclage, sans dormir une nuit dans le couloir. Si vous vendez à votre tour, soyez aussi rigoureux : un vêtement issu d’une chambre infestée ne se met pas en ligne. Attendez la fin du traitement, lavez, puis photographiez. Les acheteurs réguliers peuvent installer une caisse à couvercle près de l’entrée, vidée une fois par semaine ; l’habitude prend vite. Pour savoir quelle matière supporte quoi, consultez notre guide [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit). Vous garderez le plaisir de la trouvaille sans offrir l’hébergement au passager.',
        ],
      },
      {
        t: 'On se sépare : qui garde le canapé, et dans quel état ?',
        paras: [
          'Le nombre de familles monoparentales est passé de 250 à 463 entre 2017 et 2023. Derrière ce chiffre, il y a des cartons à moitié remplis, un camion loué pour la journée, un enfant qui choisit la couleur de sa nouvelle chambre. Au milieu de tout cela, parler d’insectes semble presque déplacé. Il faut pourtant le faire avant que les meubles ne se séparent aussi.',
          'Si la maison a connu un doute récent, inspectez ensemble ou faites inspecter. Un canapé emporté sans contrôle transporte le problème vers le nouvel appartement, et le conflit avec lui. **Partagez l’information par écrit, sur un ton neutre** : ce qui a été vu, où, à quelle date, ce qui a été traité. Gardez chacun une copie de l’attestation. Elle évitera, six mois plus tard, une discussion inutile sur l’origine d’un bouton.',
          'Pour l’enfant, dédoublez ce qui peut l’être. Un pyjama, une brosse à dents, un oreiller à chaque adresse. Il ne transporte alors que son cartable et ce qu’il aime trop pour s’en séparer. Si des punaises apparaissent chez l’un, l’autre vérifie sa chambre dans les vingt-quatre heures et l’on fixe des dates de traitement compatibles avec les semaines de garde. Nous intervenons aux deux adresses quand elles se trouvent en Île-de-France, avec un devis distinct pour chacune. Les adultes n’ont pas besoin d’être d’accord sur tout, seulement sur le calendrier.',
        ],
      },
      {
        t: 'Quand la Marne monte, les meubles aussi : ranger sans mélanger',
        paras: [
          'Prenons une maison proche de la rivière et une semaine de fortes pluies : par prudence, on met à l’abri ce qui craint l’eau. En une soirée, le rez-de-chaussée grimpe à l’étage. Le matelas du bureau se retrouve contre le lit parental, les coussins du canapé dans la baignoire, le tapis dans la chambre du petit. C’est la bonne décision face à la rivière. C’est aussi un sacré mélange.',
          'L’eau n’amène pas la punaise et n’en débarrasse pas. Ce qui compte, c’est le voisinage soudain de textiles qui n’avaient jamais été en contact. Si vous aviez un doute sur l’un d’eux, **enfermez-le dans une grande housse avant de le monter** et écrivez-le dessus. Quand le temps manque, prenez au moins une photo de la pièce encombrée ; elle dira plus tard quel objet touchait quel lit.',
          'Au retour au calme, redescendez les affaires dans l’ordre inverse et profitez-en pour regarder les faces cachées. Un meuble humide se sèche avant d’être rangé, sans être appuyé contre un couchage. Dans les semaines suivantes, surveillez les lits de l’étage, surtout celui qui a servi de dépôt. Une piqûre à ce moment-là n’a peut-être rien à voir avec la crue, mais vous aurez la liste, la date et l’image pour vérifier. Et si la maison doit être refaite, pensez à fermer les fentes des plinthes du haut comme celles du bas.',
        ],
      },
      {
        t: 'Dix lots, un conseil syndical, une grande table : la petite copropriété à l’épreuve',
        paras: [
          'Les deux-pièces ont fleuri : 374 en 2012, 604 en 2023. Ils se trouvent dans des immeubles bas où l’on se salue par son prénom. Une copropriété de dix lots a l’avantage de tenir autour d’une table, et l’inconvénient de tout savoir. Quand l’un des habitants trouve une punaise, il se demande s’il faut prévenir l’assemblée ou se taire jusqu’à lundi.',
          'Prévenez le conseil syndical, qui préviendra le syndic. Indiquez les faits et votre intention de faire traiter votre lot. Trois autres appartements suffisent en général au premier contrôle, ceux qui partagent une paroi avec le vôtre. **Un copropriétaire bailleur doit joindre son locataire lui-même**, sans quoi la porte restera close le jour venu. Le procès-verbal n’a pas besoin de détails ; une ligne sur l’intervention et sa date convient très bien.',
          'Discutez aussi de la suite, et de [qui paie quoi](/blog/nuisibles-location-copropriete-qui-paie). Où déposera-t-on les encombrants, qui vérifie le local à vélos quand un vieux sommier y apparaît, quel numéro appeler ? Ces réponses tiennent sur une feuille collée dans le hall. En cas de deuxième alerte, on ne repart pas de zéro. Une société de désinsectisation préférera toujours une copropriété organisée à une copropriété inquiète. Et l’exterminateur qui connaît déjà les lieux, les gaines et les accès gagne un temps que tout le monde retrouve sur le calendrier, à défaut de le retrouver sur la boîte aux lettres.',
        ],
      },
      {
        t: 'Vendre la maison : l’attestation dans le dossier plutôt qu’un aveu sur le perron',
        paras: [
          'Après dix-huit ans en moyenne, un propriétaire gournaysien passe la main. On repeint l’entrée, on allège les chambres, on fait des photos avec du soleil. Si des punaises ont été traitées un jour, faut-il en parler ? La question se pose toujours trop tard, quand un visiteur soulève un coin de couette ou remarque une housse intégrale.',
          'Préparez votre réponse à froid. Rassemblez le devis, les dates des deux passages et l’attestation dans une chemise, avec les entretiens de chaudière et les factures de toiture. **Un problème réglé et documenté inspire plus de confiance qu’une hésitation.** Pour la forme exacte de ce que vous devez déclarer, votre notaire est l’interlocuteur compétent. Nous fournissons, de notre côté, un document daté et précis.',
          'Si l’insecte est encore là, menez le traitement des punaises de lit à son terme avant d’ouvrir la porte aux visites. Des inconnus qui s’assoient sur les lits, des enfants qui courent d’une chambre à l’autre, un meuble de décoration prêté par un ami : tout concourt à disperser. Comptez l’écart de dix à quinze jours entre les deux interventions dans votre planning. Le jour du départ, contrôlez les matelas que vous emportez et ceux que vous laissez. Vos acheteurs vérifieront eux aussi leurs meubles avant d’entrer, s’ils ont lu [comment l’insecte arrive](/blog/comment-attrape-t-on-des-punaises-de-lit). Chacun repart ainsi avec ses propres souvenirs, et rien de plus.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Gournay-sur-Marne : un traitement des punaises de lit pièce après pièce',
    intro: 'Exemple type : une maison de cinq pièces en bord de Marne, deux adultes qui dorment séparément, une chambre d’été rouverte en juin et des boutons en juillet.',
    etapes: [
      { t: 'Une trace, une liste', x: 'Le couple note ses cinq dernières nuits et photographie le sommier de fer. Le tout nous parvient par WhatsApp un dimanche.' },
      { t: 'Un chiffre, une méthode', x: 'La chambre d’été sera traitée, les quatre autres pièces contrôlées. Le devis gratuit l’écrit noir sur blanc avant notre venue.' },
      { t: 'Des gestes simples', x: 'Le lit de fer reste monté, les draps vont à 60 °C, la porte demeure fermée. Personne n’emprunte la couverture rayée pour la terrasse.' },
      { t: 'La visite', x: 'Froid sur le matelas, vapeur entre les ressorts et le long du parquet. Le technicien passe ensuite d’une chambre à l’autre, sans oublier le divan du bureau.' },
      { t: 'La vérification', x: 'Il revient entre dix et quinze jours après. Un œuf qui aurait tenu a éclos ; la larve est recherchée au même endroit.' },
      { t: 'La fin de l’été', x: 'La chambre rouvre avec une literie saine. L’attestation est classée, la garantie d’un an couvre la pièce traitée.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Gournay-sur-Marne : comment départager deux devis ?',
    intro: 'Deux propositions sur la table, deux montants différents. Ne regardez pas que la dernière ligne ; vérifiez d’abord ces six éléments, puis comparez.',
    criteres: [
      { t: 'Le périmètre', x: 'L’un parle de « la maison », l’autre de quatre pièces nommées. Le second engage davantage. Exigez la liste des lits inspectés et des pièces traitées.' },
      { t: 'Les visites', x: 'Une ou deux ? Chez nous, deux passages compris, séparés de dix à quinze jours. Un devis qui n’en prévoit qu’un ne compare pas la même chose.' },
      { t: 'Le mode opératoire', x: 'Froid, vapeur, insecticide ou association des trois : la méthode doit figurer en toutes lettres, avec les raisons du choix pour votre logement.' },
      { t: 'Le prix et ses limites', x: 'Repère utile : **290 € TTC** au départ pour un studio ou un T1. Pour une maison, le prix dépend des photos et vous est donné avant la visite.' },
      { t: 'La personne', x: 'Le **Certibiocide** doit appartenir à celui qui intervient. Demandez aussi s’il assurera lui-même le retour, pour ne pas tout réexpliquer.' },
      { t: 'La garantie', x: 'Un an, sur quelles pièces, à quelles conditions ? Le papier remis à la fin doit le dire clairement, tout comme l’attestation datée.' },
    ],
  },
  faq: [
    { q: 'Peut-on attraper des punaises de lit avec des vêtements achetés en ligne ?', a: 'Oui, c’est possible si le vêtement a été gardé dans une chambre infestée. Ouvrez les colis loin du lit, examinez les coutures et les poches, puis lavez à 60 °C lorsque l’étiquette l’autorise. Une pièce fragile peut passer 72 heures au moins dans un congélateur à −20 °C. Jetez l’emballage sans le garder dans la chambre.' },
    { q: 'Une inondation élimine-t-elle les punaises de lit d’une maison ?', a: 'Non, il ne faut pas compter dessus. L’eau n’atteint pas toutes les cachettes et les meubles mis à l’abri peuvent transporter l’insecte vers les chambres du haut. Emballez les textiles douteux avant de les déplacer, notez leur emplacement provisoire et surveillez les lits voisins pendant les semaines qui suivent la remise en ordre.' },
    { q: 'Faut-il signaler un ancien traitement en vendant sa maison ?', a: 'La transparence évite les malentendus : gardez le devis et l’attestation, puis demandez à votre notaire comment en faire état. Un traitement terminé, daté et documenté se comprend facilement. Si vous avez encore un doute, faites inspecter les chambres avant les visites. Nous remettons un document précisant les pièces concernées et les dates des deux passages.' },
    { q: 'Mon mari et moi dormons dans deux chambres : faut-il traiter les deux ?', a: 'Les deux sont inspectées, mais seule une pièce où l’on trouve l’insecte ou ses traces est traitée. Gardez chacun votre lit jusqu’au second passage. Vous réunir dans la chambre qui paraît saine attirerait les punaises vers elle. Indiquez au technicien les autres endroits où vous vous endormez, comme un canapé ou un divan.' },
    { q: 'Un vieux matelas de laine peut-il être conservé après des punaises ?', a: 'Cela dépend de son état et de sa valeur pour vous. Le froid traite la surface et les coutures, mais un rembourrage ancien demande un examen attentif. Le technicien vous donnera un avis sur place, sans vous pousser à le remplacer. Si vous décidez de le jeter, il quitte la chambre dans une housse fermée.' },
    { q: 'Proposez-vous des interventions en urgence à Gournay-sur-Marne le soir ?', a: 'Oui, nous travaillons sept jours sur sept, en soirée et le week-end, sans majoration. Envoyez une photo du lit et le nombre de chambres : le devis gratuit pourra partir avant notre passage. D’ici là, restez dans votre chambre, évitez les bombes insecticides et laissez les meubles à leur place, même ceux qui vous semblent sains.' },
  ],
}
export default plus
