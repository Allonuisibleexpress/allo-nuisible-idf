import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93032',
  signes: {
    titre: 'Gagny : la maison parle, six traces laissées par les punaises de lit',
    intro: 'Un pavillon compte plus de cachettes qu’un studio, mais les indices restent les mêmes. Faites votre ronde avec ces photos sur l’écran, de la chambre du bas jusqu’à celle des combles.',
    items: [
      'Sa silhouette évoque une petite blatte sans tête apparente ; la comparaison s’arrête là. Elle n’a rien à faire dans une cuisine. Vérifiez la **traverse du lit**, côté pieds, dans la chambre parentale.',
      'Chaque mue réclame un repas. Une larve se tient donc à quelques pas d’un dormeur, jamais au fond du grenier vide. Regardez les pieds creux d’un lit métallique.',
      'Semés dans un creux, ils ne roulent pas quand on incline la latte. Sur un vieux **sommier à ressorts**, l’envers de la toile, près des agrafes, est le premier endroit à ouvrir.',
      'Une goutte d’eau suffit pour tester : la tache s’auréole de brun. Un point d’encre ou un trou de ver dans le bois ne réagit pas.',
      'Elles se ressemblent toutes et ne disent pas leur nom. L’heure à laquelle vous les découvrez, la pièce où vous avez dormi : voilà ce qu’il faut noter.',
      'À ce niveau, plusieurs générations cohabitent. Fermez la porte de la pièce sans la calfeutrer, et prévenez la maisonnée : personne n’emprunte de couverture ici jusqu’à la visite.',
    ],
  },
  chiffres: {
    titre: 'Une ville de grandes maisons : neuf chiffres sur Gagny, utiles face aux punaises de lit',
    intro: 'Quatre personnes ne remplissent pas toujours une maison gagnéenne. L’espace a ses avantages, et un défaut : on peut ignorer longtemps ce qui se passe au bout du couloir.',
    lignes: [
      { i: 'Maisons', v: '7 720, soit 43,9 % des logements', x: 'La propagation suit les habitants, pas les gaines : l’enfant qui change de lit, la couette qui descend au salon.' },
      { i: 'Logements de 5 pièces ou plus', v: '4 336, soit 26,2 %', x: 'Un sur quatre. Dans ces volumes, savoir où l’on a dormi depuis deux mois fait gagner la moitié du travail.' },
      { i: 'Ménages présents depuis 10 ans ou plus', v: '8 282, soit 50,0 %', x: 'Exactement la moitié des foyers. Des chambres d’enfants devenues débarras, avec le lit encore fait.' },
      { i: 'Pièces par personne dans ces foyers', v: '1,7 en moyenne', x: 'Plus de pièces que d’habitants. Un lit sans dormeur attitré échappe aux regards.' },
      { i: 'Propriétaires', v: '56,6 % des ménages', x: 'Ils paient et décident. Un devis clair, zone par zone, leur sert davantage qu’un forfait.' },
      { i: 'Appartements', v: '9 738, contre 8 396 en 2012', x: 'La part du collectif grandit. Le syndic devient un interlocuteur courant, y compris dans de petites résidences.' },
      { i: 'Couples avec enfants', v: '5 664 ménages, soit 34,1 %', x: 'Un tiers des foyers, avec des chambres séparées et des allées et venues le week-end.' },
      { i: 'Jeunes de 15 à 24 ans', v: '5 576, soit 13,2 %', x: 'Ils partent, reviennent, repartent. Leur literie fait le trajet dans un coffre de voiture.' },
      { i: 'Bâti de 1946 à 1970', v: '5 730 résidences principales, soit 36,4 %', x: 'Pavillons de l’après-guerre et premières résidences : parquets mosaïques, plinthes minces, placards sous l’escalier.' },
    ],
    note: 'Insee, recensement de la population 2023. Aucun hôtel recensé dans la commune au 1er janvier 2026. La taille d’une maison ne protège pas et ne condamne pas ; elle change la durée de la recherche. Les études sur l’insecte sont résumées dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Gagny : quelle intervention pour quel type d’habitation ?',
    intro: 'De la villa à moulures au trois-pièces proche des voies, chaque logement a son point faible. Nous l’avons mis en face de la réponse.',
    lignes: [
      { l: 'Pavillon à deux niveaux et combles', risque: 'Chambres mansardées, coffres sous pente', methode: 'Froid sur les lits, vapeur sur les lambris', preparer: 'Dire quelles chambres ont servi ces deux derniers mois' },
      { l: 'Sous-sol aménagé en chambre', risque: 'Canapé-lit, tapis, cloison légère', methode: '**Neige carbonique**, sèche, adaptée aux pièces basses', preparer: 'Écarter les cartons empilés contre les murs' },
      { l: 'Grande maison de Maison-Blanche', risque: 'Moulures, parquet, lits anciens', methode: '**Vapeur sèche** à buse fine, literie au froid', preparer: 'Décrocher tentures et tableaux proches des lits' },
      { l: 'Appartement en résidence avec syndic', risque: 'Chambres mitoyennes, colonne de chauffage', methode: 'Protocole **mixte**, voisins vérifiés avec leur accord', preparer: 'Avertir le syndic, laisser un numéro joignable' },
      { l: 'Chambre d’un jeune revenu chez ses parents', risque: 'Literie rapportée, sacs, ordinateur portable', methode: 'Traitement de la pièce avant de déballer', preparer: 'Laisser les affaires dans cette seule chambre' },
      { l: 'Maison de ville du centre, occupée par un aîné', risque: 'Lit haut, matelas de laine, fauteuil de repos', methode: 'Neige carbonique sur le fauteuil, inspection sans déménager', preparer: 'Prévenir un proche, préparer la liste des soins' },
    ],
    fin: 'À partir de **290 € TTC** pour un T1 ou un studio. Pour une maison, la somme dépend du nombre de chambres réellement concernées, d’où l’intérêt d’une bonne inspection. Consultez [nos explications sur les prix](/tarifs/punaises-de-lit) ou envoyez vos photos pour un devis gratuit.',
  },
  guide: {
    titre: 'Punaises de lit en pavillon : le guide des familles de Gagny',
    intro: 'Une grande maison vit au rythme de ceux qui la quittent et y reviennent. Sept situations, avec ce que l’on peut faire soi-même et ce qu’il vaut mieux nous confier.',
    blocs: [
      {
        t: 'Dessiner la carte des couchages avant de chercher',
        paras: [
          'Prenez une feuille et tracez trois rectangles : sous-sol, rez-de-chaussée, étage. Placez-y tous les endroits où un corps s’est allongé depuis deux mois. Le lit conjugal, bien sûr, mais aussi le canapé de la sieste, le transat remonté de la terrasse, le matelas de gymnastique, le lit du bébé qui vient le mercredi. On arrive facilement à dix.',
          'À côté de chaque point, inscrivez un prénom et une date. **Cette carte montre le trajet probable** mieux qu’une heure de recherche au hasard. Si Paul se gratte depuis la semaine où il a dormi au sous-sol, commencez par le sous-sol, même si personne n’y couche aujourd’hui. Les insectes repus peuvent attendre longtemps le dormeur suivant.',
          'Donnez ce plan au technicien. Il s’en servira pour classer les pièces en trois groupes : à traiter, à inspecter, à laisser tranquilles. C’est ce classement qui évite de payer pour toute la maison quand deux chambres suffisent. Gardez une copie après le traitement des punaises de lit et reportez-y vos vérifications mensuelles. Elle deviendra utile le jour où un nouveau bouton fera douter tout le monde. Une page entière est consacrée [aux signes à rechercher](/blog/comment-savoir-si-on-a-des-punaises-de-lit).',
        ],
      },
      {
        t: 'Le retour de l’enfant prodigue, avec son matelas',
        paras: [
          'Il avait vingt-deux ans, un studio, une couette à lui. Le bail s’arrête, il revient pour « quelques mois ». La famille se réjouit, le coffre de la voiture se remplit, et le matelas du studio se retrouve contre le mur de la chambre d’enfance. Voilà comment deux logements échangent leurs habitants les plus discrets.',
          'Convenez du tri avant le chargement. La chambre d’enfance possède déjà un lit ; **un second matelas n’a donc rien à y faire**. Les vêtements passent par la machine, les livres par un examen rapide, l’ordinateur par un coup de chiffon. Demandez aussi, sans détour, si l’immeuble avait des problèmes. Un jeune adulte n’y pense pas toujours, ou n’ose pas en parler.',
          'S’il reconnaît avoir été piqué, remerciez-le de le dire et bloquez tout dans une seule pièce. Pas de carton au garage, pas de linge dans le panier familial. Nous pouvons intervenir sur cette chambre avant qu’il ne déballe, un soir ou un samedi, et la maison reste en dehors de l’affaire. Le même raisonnement vaut au départ suivant : on ne lui prête un lit pour son prochain logement qu’après l’avoir retourné ensemble, dans la lumière du jour. Quant aux textiles qu’il rapporte en vrac, notre page [laver et traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit) donne la marche à suivre matière par matière.',
        ],
      },
      {
        t: 'Chambre à part : quand le sommeil déplace le problème',
        paras: [
          'L’un ronfle, l’autre travaille tôt. Dans une maison où les pièces ne manquent pas, le couple finit par occuper deux chambres, quelques nuits puis toutes. C’est une excellente idée pour le repos, et une mauvaise quand la raison du départ est une démangeaison. Celui qui fuit les piqûres emporte l’insecte dans sa taie ou son pyjama.',
          'Interrogez-vous honnêtement. Depuis quand dormez-vous séparés, et pourquoi ? Si des boutons figurent dans la réponse, **les deux chambres sont à examiner**, ainsi que le couloir entre elles. Commencez par la première, celle que l’on a quittée. Les insectes privés de dormeur s’y montrent parfois plus actifs dès que quelqu’un s’y rallonge.',
          'En attendant la visite, choisissez une chambre chacun et n’en changez plus. N’échangez ni oreiller ni couverture. Un bracelet de montre laissé sur la table de nuit, un livre, un verre : ces petits objets n’ont pas à circuler non plus. Une fois les deux passages réalisés, libre à vous de reprendre votre organisation. Dormir séparés n’a rien d’inquiétant, et cela ne regarde personne, à commencer par nous. Le technicien vous posera la question une seule fois, pour savoir où orienter sa lampe.',
        ],
      },
      {
        t: 'Grands-parents de garde : deux maisons, un même doudou',
        paras: [
          'Le mercredi et les vacances, les petits-enfants arrivent avec leur sac, et repartent avec un pull tricoté. Le lit parapluie, sorti dix fois par an, vit le reste du temps dans sa housse. Il voyage aussi, d’un frère à une cousine. Dépliez-le sur la terrasse, secouez la housse à l’extérieur, éclairez les coins du fond rigide.',
          'Dans la chambre réservée aux petits, faites simple. Un matelas protégé, un drap clair, une veilleuse. **Pas de réserve de couvertures sous le lit.** Un panier en plastique accueille les peluches qui restent sur place ; le doudou voyageur, lui, dort avec l’enfant et se lave avant le retour. Ce minimum tient en un quart d’heure, même avec un dos capricieux.',
          'Si les parents vous annoncent des punaises chez eux, ne supprimez pas les mercredis. Accueillez les enfants en journée, lavez les vêtements portés, reportez les nuits. Si c’est chez vous que l’on trouve une trace, dites-le de la même manière. Trop de grands-parents se taisent de peur d’être privés de visites, alors que quinze jours de patience suffisent entre deux passages. Une infestation cachée durera plus longtemps, et tout le monde en souffrira davantage. Et pour comparer les boutons du matin, commencez par [reconnaître les piqûres](/blog/piqures-de-punaises-de-lit).',
        ],
      },
      {
        t: 'Le lit de famille en noyer et son matelas de laine',
        paras: [
          'Certaines chambres gagnéennes ont gardé leur mobilier d’origine : bois tourné, sommier à ressorts, matelas de laine refait par un artisan. On y tient, et l’on a raison. Ces lits solides se traitent bien, à condition d’accepter une inspection plus longue. Le sommier tapissier est leur point sensible, avec sa toile, ses sangles et son crin.',
          'Pour voir l’intérieur sans l’abîmer, décousez dix centimètres de toile dans un angle, du côté du mur, et glissez l’objectif du téléphone. S’il y a des taches à cet endroit, ne poursuivez pas : refermez avec une épingle et appelez. **Le froid pénètre là où l’eau ferait des dégâts**, puisque la neige carbonique passe directement de l’état solide au gaz sans mouiller la garniture.',
          'Le noyer ciré supporte mal la chaleur appuyée. Le technicien éloigne donc la buse de vapeur du vernis et privilégie le froid sur les sculptures. Quant au matelas, un modèle en laine ne passe pas en machine ; une housse intégrale l’isole pendant et après le traitement. Et si le sommier est en fin de vie, remplacez-le après la seconde visite, pas avant. Vous éviterez de faire entrer du neuf dans une chambre encore occupée. Une intervention sur un sommier est montrée [dans cet article](/blog/cryogenie-punaises-de-lit-sommier).',
        ],
      },
      {
        t: 'L’aspirateur : un bon outil, si l’on pense au sac',
        paras: [
          'Dans une maison sur trois niveaux, il vit au placard de l’entrée et monte chaque semaine. Contre les punaises, il retire des adultes, des larves et des mues d’une couture. C’est utile avant l’arrivée du technicien, dans une seule pièce. C’est contre-productif quand on enchaîne ensuite les autres chambres avec le même embout.',
          'Procédez ainsi. Suceur plat, puissance réelle, passage lent le long des coutures et du pied de plinthe. À la fin, retirez le sac **dehors**, scotchez l’ouverture, enfermez-le dans un second sac et jetez-le. Avec un appareil sans sac, videz le bac dans un sachet noué, lavez-le à l’eau chaude, laissez le filtre au congélateur s’il y entre. Terminez en essuyant la brosse.',
          'N’attendez pas de l’aspirateur ce qu’il ne sait pas faire. Les œufs collés résistent, les insectes logés au fond d’une rainure aussi. Et si une personne vient faire le ménage chez vous, informez-la : elle a le droit de savoir, et son matériel ne doit pas partir vers un autre domicile. Le traitement des punaises de lit repose sur des gestes précis, pas sur un grand ménage. Le robot, lui, reste sur sa base jusqu’au second passage. Il visite toutes les pièces sans discernement, ce qui est exactement ce que l’on cherche à éviter.',
        ],
      },
      {
        t: 'Payer de sa poche : ce qui allège vraiment un devis',
        paras: [
          'Un propriétaire occupant n’a pas de bailleur vers qui se tourner. La tentation est grande d’essayer d’abord trois produits du commerce. Faites plutôt le calcul en nombre de pièces. Le traitement des punaises de lit se paie à la zone. Une chambre atteinte aujourd’hui peut en faire deux dans quelques semaines, car une femelle pond 200 à 500 œufs au cours de sa vie. **Le temps est la dépense cachée.**',
          'Trois choses réduisent la note sans rogner sur la qualité. D’abord, une identification sûre : traiter une chambre pour des anthrènes ne sert personne. Ensuite, un périmètre exact, fourni par votre carte des couchages. Enfin, une préparation bien faite, qui permet au technicien de consacrer sa visite à la recherche et non au rangement.',
          'À l’inverse, jeter la literie coûte cher et ne règle rien, puisque l’insecte occupe aussi le cadre et les plinthes. Racheter un lit avant la fin du traitement revient à l’offrir à la colonie. Demandez le détail du devis, posez vos questions, dormez dessus une nuit si vous le souhaitez. Il est gratuit et ne vous engage à rien. Le prix annoncé contient les deux passages et la garantie d’un an ; aucun supplément n’apparaît parce que vous habitez une maison plutôt qu’un appartement.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Gagny : traiter les punaises de lit d’une maison, étape par étape',
    intro: 'Situation type : un pavillon des coteaux, deux parents, une fille de vingt ans revenue en septembre, un lit parapluie pour le petit dernier de la famille élargie.',
    etapes: [
      { t: 'Une photo, une carte', x: 'La mère envoie l’image d’une tache et le plan des couchages. Dix points y figurent, quatre portent un prénom entouré.' },
      { t: 'Un échange de dix minutes', x: 'Au 07 68 07 72 19, nous reprenons l’ordre des piqûres. Tout converge vers la chambre de la fille ; le devis gratuit cible cette pièce et prévoit de contrôler les autres.' },
      { t: 'Un week-end tranquille', x: 'La couette et le linge partent à 60 °C, les romans restent sur l’étagère. L’aspirateur ne sort pas de la chambre concernée.' },
      { t: 'La visite', x: 'Le technicien confirme la zone, traite le lit et le bureau par le froid, passe la vapeur sur le lambris, puis inspecte les chambres voisines, qu’il laisse intactes si elles sont saines.' },
      { t: 'La contre-visite', x: 'Dix à quinze jours après. Le traitement des punaises de lit s’achève sur les larves écloses entre-temps, et la carte est mise à jour.' },
      { t: 'Une année couverte', x: 'Le plan rejoint l’attestation dans le classeur de la maison. En cas de reprise dans la pièce traitée, la garantie écrite s’applique.' },
    ],
  },
  choisir: {
    titre: 'Six critères pour confier sa maison à une société de désinsectisation à Gagny',
    intro: 'Chez soi, on ouvre toutes les portes, y compris celles des chambres. Autant savoir à qui.',
    criteres: [
      { t: 'La mesure', x: 'On ne vend pas un étage quand une pièce suffit. Demandez pourquoi chaque chambre figure au devis, et ce qui se passera dans celles qui n’y figurent pas.' },
      { t: 'La clarté', x: 'Un prix de départ public (**290 € TTC** pour un studio ou un T1), un devis pour le reste, deux passages compris. Rien à deviner entre les lignes.' },
      { t: 'La compétence', x: 'Un technicien muni du **Certibiocide** connaît les produits et surtout les cas où l’on s’en passe. Faites-le parler de vos parquets.' },
      { t: 'Le soin', x: 'Moulures, bois cirés, tissus anciens : un exterminateur consciencieux essaie d’abord sur une partie cachée et protège les sols où il passe.' },
      { t: 'La souplesse', x: 'Sept jours sur sept, en soirée si besoin, au même prix. En cas d’urgence, un message le dimanche trouve une réponse.' },
      { t: 'La mémoire', x: 'Après la visite, il doit rester des traces écrites : zones traitées, dates, garantie d’un an, attestation. Un dossier sérieux se relit des mois plus tard.' },
    ],
  },
  faq: [
    { q: 'Faut-il traiter toute la maison si une seule chambre a des punaises de lit ?', a: 'Non, si l’inspection montre que les autres pièces sont saines. Le technicien vérifie tous les couchages, puis limite le traitement à la zone atteinte et à ses abords. Pour l’aider, notez qui a dormi où depuis deux mois. Chez un propriétaire de Gagny, cette précision pèse directement sur le devis.' },
    { q: 'L’aspirateur peut-il éliminer les punaises de lit ?', a: 'Il en retire une partie, mais pas les œufs, collés à leur support, ni les insectes cachés en profondeur. Servez-vous-en dans la seule pièce concernée, puis jetez le sac fermé à l’extérieur. Il prépare le travail du technicien sans le remplacer. Évitez surtout de passer ensuite dans les autres chambres avec le même appareil.' },
    { q: 'Mon fils revient vivre à la maison avec ses meubles : que vérifier ?', a: 'Son matelas, son sommier et tout siège rembourré, avant qu’ils ne quittent l’ancien logement. Lavez son linge à 60 °C et laissez ses cartons dans une seule pièce pendant quelques semaines. S’il a eu des boutons ou si son immeuble a été traité, envoyez-nous des photos avant le déchargement plutôt qu’après.' },
    { q: 'Un matelas de laine ou un sommier à ressorts peut-il être sauvé ?', a: 'Oui, dans bien des cas. La neige carbonique traite la surface et les coutures sans humidité, et une housse intégrale enferme ce qui pourrait rester au cœur. Le sommier à ressorts demande plus de temps à cause de sa garniture. Le technicien vous dit franchement si l’état du meuble justifie de le conserver.' },
    { q: 'Les punaises de lit peuvent-elles vivre au sous-sol ou au grenier ?', a: 'Elles y vivent si quelqu’un y dort. Un sous-sol transformé en chambre ou des combles aménagés s’inspectent comme n’importe quelle pièce de nuit. Un grenier de rangement les intéresse peu, à l’exception d’un matelas ou d’un lit pliant qu’on y aurait monté récemment. Signalez ces objets lors de la demande de devis.' },
    { q: 'Mon assurance habitation prend-elle en charge les punaises de lit à Gagny ?', a: 'Tout dépend de votre contrat ; lisez la rubrique assistance ou interrogez votre assureur avant de commander. Certaines garanties existent, avec leurs propres conditions. Nous vous remettons un devis détaillé, puis une attestation datée, que vous pourrez joindre à votre demande. N’attendez pas la réponse pour laver la literie et photographier les traces.' },
  ],
}
export default plus
