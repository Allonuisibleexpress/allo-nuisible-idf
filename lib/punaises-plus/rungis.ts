import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94065',
  signes: {
    titre: 'Rungis : six signes de punaises de lit à vérifier, chez soi comme à l’hôtel',
    intro: 'Ici, on dort parfois en plein jour, dans une chambre louée pour deux nuits ou dans une maison occupée depuis vingt ans. L’inspection reste la même : une lampe, du calme, et le lit en premier.',
    items: [
      'De profil, elle a l’épaisseur d’une feuille cartonnée ; gorgée de sang, elle se gonfle. À l’hôtel, soulevez le **panneau de tête de lit** du bout des doigts et regardez l’accroche.',
      'Si petites qu’on les prend pour une poussière qui avance. Sur un rideau occultant, cherchez-les dans l’ourlet lesté, près du sol.',
      'Déposés un par un ou par petits paquets, ils restent soudés au support. Un **porte-bagages à sangles** en garde parfois dans ses coutures.',
      'Des points bruns à noirs, mats, qui traversent le tissu fin. Retournez l’oreiller, puis inspectez le dessous du plateau de la table de chevet.',
      'Des boutons au bras ou au cou après une sieste. Un travailleur de nuit les constate en fin d’après-midi : l’heure du réveil compte, pas celle de la montre.',
      'Un groupe serré, des peaux et des taches mêlées dans le coin d’un sommier. Fermez la pièce et évitez de rouler le matelas jusqu’au couloir.',
    ],
  },
  chiffres: {
    titre: 'Mille deux cents chambres pour une petite ville : Rungis et les punaises de lit en chiffres',
    intro: 'Combien de villes de cette taille alignent onze hôtels et une résidence de tourisme ? Rungis marche sur deux jambes : une ville calme et une ville de passage.',
    lignes: [
      { i: 'Hôtels au 1er janvier 2026', v: '11 établissements, 1 249 chambres', x: 'Une chambre d’hôtel pour deux logements, à peu près. Le contrôle entre deux clients devient un geste de métier.' },
      { i: 'Dont hôtels quatre étoiles', v: '4 établissements, 646 chambres', x: 'Le confort ajoute des têtes de lit capitonnées et des banquettes, donc des coutures. Le nombre d’étoiles n’écarte aucun insecte.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 292 places de lit', x: 'On y reste plus longtemps qu’à l’hôtel, avec son linge et ses courses. Les affaires personnelles s’y installent aussi.' },
      { i: 'Appartements', v: '1 726, soit 62,6 % des logements', x: 'Ils étaient 1 369 en 2012. La ville s’est épaissie, et avec elle le nombre de cloisons partagées.' },
      { i: 'Installés depuis moins de deux ans', v: '360 ménages, soit 14,4 %', x: 'Un foyer sur sept environ vient d’arriver. C’est la période où un doute se lève le plus vite, avant que les meubles prennent racine.' },
      { i: 'Installés depuis dix ans ou plus', v: '1 362 ménages, soit 54,5 %', x: 'L’autre visage de la commune : des maisons stables, où l’on se souvient de chaque meuble et de sa provenance.' },
      { i: 'Logements vacants', v: '188, contre 80 en 2012', x: 'Des pièces vides à inspecter avant de signer, sans se fier au silence du précédent occupant.' },
      { i: 'Ménages d’une personne', v: '892, soit 35,5 %', x: 'Un seul lit à surveiller, un seul témoin pour raconter. Les photos datées font alors office de mémoire.' },
      { i: 'Habitants de 65 à 79 ans', v: '781, contre 379 en 2012', x: 'Une génération active, qui voyage hors saison et reçoit ses petits-enfants. Deux raisons de garder une lampe près de l’armoire.' },
    ],
    note: 'Le parc hôtelier est celui du 1er janvier 2026 ; les logements et les habitants viennent du recensement de 2023. Ces nombres parlent de lits et de murs, jamais de chambres infestées.',
  },
  logements: {
    titre: 'Hôtel, pavillon ou deux-pièces : le traitement des punaises de lit à Rungis',
    intro: 'Un exploitant pense à sa prochaine arrivée, une famille à la prochaine nuit. Le tableau répond aux deux, avec les mêmes outils utilisés autrement.',
    lignes: [
      { l: 'Chambre d’hôtel capitonnée', risque: 'Panneau mural, banquette, porte-bagages', methode: '**Cryogénie** sur la literie et les assises, contrôle de part et d’autre', preparer: 'Bloquer la chambre et garder le linge sur place, en sac' },
      { l: 'Studio de résidence de tourisme', risque: 'Canapé convertible, kitchenette, placard', methode: 'Froid, puis **vapeur sèche** le long des meubles fixes', preparer: 'Demander à l’occupant de fermer ses bagages' },
      { l: 'Deux-pièces pris par un jeune actif', risque: 'Lit, valise toujours ouverte, dos du canapé', methode: 'Neige carbonique, vérification des plinthes', preparer: 'Regrouper les sacs de voyage dans la salle d’eau' },
      { l: 'Appartement en étage d’une résidence des années 1970', risque: 'Gaine, chambres superposées, coffre de volet', methode: 'Protocole **mixte**, fentes traitées une à une', preparer: 'Demander au syndic l’accès au logement du dessous' },
      { l: 'Pavillon des années 1990', risque: 'Chambres d’étage, bureau à canapé-lit', methode: 'Froid sur les lits, vapeur dans l’escalier et les angles', preparer: 'Lister les séjours hors de la maison depuis trois mois' },
      { l: 'Logement vacant avant relocation', risque: 'Prises, plinthes, placards intégrés', methode: 'Contrôle à la lampe, traitement ciblé en cas de trace', preparer: 'Prévoir l’accès et l’éclairage de chaque pièce' },
    ],
    fin: 'Gérant ou particulier, vous obtenez un prix écrit avant toute visite. Pour un établissement, voyez la page [professionnels](/professionnels) ; pour un logement, la page des [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Rungis, ville qui dort à toute heure : le guide pour garder les punaises de lit à distance',
    intro: 'Des équipes de nuit, des valises prêtes dans l’entrée, des chambres qui changent d’occupant tous les matins. Peu d’endroits réunissent des rythmes aussi différents, et chacun a ses précautions.',
    blocs: [
      {
        t: 'Travailler la nuit, dormir le jour : un dormeur comme les autres',
        paras: [
          'Autour d’un marché de gros, le réveil sonne quand la ville se couche. On rentre au matin, on tire les rideaux occultants, on dort jusqu’au milieu de l’après-midi. Certains s’imaginent à l’abri, puisque la punaise est réputée nocturne. Or une chambre aux volets fermés ressemble à la nuit, et c’est **la présence d’un dormeur immobile** qui l’intéresse, plus que l’horloge.',
          'Le vrai problème est ailleurs : on se couche épuisé et l’on ne regarde rien. Fixez votre contrôle au jour de repos. Une fois par semaine, ouvrez le rideau en grand, soulevez l’angle du matelas, éclairez la latte. La lumière de quatorze heures vaut toutes les lampes. Si vous partagez le lit avec quelqu’un qui dort la nuit, comparez vos observations : à vous deux, le lit est occupé presque sans pause.',
          'Côté vêtements, les tenues de travail posées sur une chaise à côté du lit créent un pont inutile. Donnez-leur une patère dans l’entrée. Pour le rendez-vous, dites-nous vos horaires : nous travaillons sept jours sur sept, y compris le soir, et un premier passage en fin d’après-midi respecte votre sommeil. Personne ne devrait devoir choisir entre une nuit de paie et un traitement des punaises de lit.',
        ],
      },
      {
        t: 'Dans les coulisses d’un hôtel : le chariot, la lingerie, le trousseau',
        paras: [
          'Onze hôtels, 1 249 chambres : à cette échelle, tout repose sur des gestes répétés. L’étage est fait en série, avec un même chariot qui s’arrête devant chaque porte. Si un drap porteur de traces y est jeté en vrac, il voyage avec les draps propres de l’étage du dessus. Prévoyez **des sacs d’une couleur réservée au doute**. Le linge concerné y est enfermé dans la chambre même, puis lavé à part à 60 °C.',
          'Donnez aux équipes un vocabulaire simple. « Trace noire sur couture, côté fenêtre » suffit pour déclencher une vérification. « Il y a un problème au deuxième étage » ne dit rien. Un carnet, une date, une photo prise avec le téléphone de service : la direction sait alors si elle fait face à un cas isolé ou à une série de chambres alignées sur le même mur.',
          'La décision de bloquer une chambre coûte une nuit, celle de la louer malgré le doute peut coûter un étage. Le froid est notre premier choix en hôtellerie, faute de résidu sur les draps et les tissus. Nous vérifions les chambres mitoyennes, celle du dessus et celle du dessous. Signalez-nous l’urgence si l’établissement affiche complet : l’ordre des chambres s’organise alors autour des arrivées. Pour un cas où l’insecte restait invisible, notre récit d’une [goulotte d’hôtel](/blog/punaises-de-lit-introuvables-goulotte-hotel) montre jusqu’où il faut chercher.',
        ],
      },
      {
        t: 'La valise qui ne quitte jamais l’entrée',
        paras: [
          'Quand on voyage pour son métier, le bagage cabine devient un meuble. Il reste ouvert près de la porte, à demi rempli, prêt pour le départ suivant. Cette habitude vaut mieux que de le poser sur la couette, à condition de lui réserver un vrai emplacement : un coin carrelé, une étagère dégagée, un grand bac plastique. Loin des manteaux de la famille, et jamais sous le lit, où la distance entre la doublure et votre matelas se compte en centimètres.',
          'À chaque retour, deux minutes suffisent. Videz la **pochette intérieure**, celle où l’on glisse les chargeurs, puis éclairez les coutures et la base de la poignée télescopique. Le pyjama porté là-bas part en machine, même propre d’apparence. Si l’hôtel vous a laissé un doute, passez le bagage à l’aspirateur sur le palier ou dans la baignoire et laissez-le fermé jusqu’au prochain départ.',
          'Pensez aussi à celles et ceux qui restent à la maison. Ils découvrent parfois des piqûres pendant votre absence et n’osent pas faire le lien. Une liste de vos nuits, avec la ville et la date, permet de remonter jusqu’au bon séjour. Elle nous sera utile, et elle vous permettra de prévenir l’établissement concerné. Notre dossier [que faire après une nuit d’hôtel](/blog/punaises-de-lit-hotel-que-faire) donne la marche à suivre.',
        ],
      },
      {
        t: 'Plusieurs semaines en résidence de tourisme : ni touriste ni locataire',
        paras: [
          'La commune compte une résidence de 292 places de lit. On y vient pour une mission, une formation, un entre-deux familial. Au bout de dix jours, on a étalé ses affaires et rempli le placard. On ne regarde plus la chambre comme un voyageur, et l’on ne se sent pas encore chez soi. C’est dans cet entre-deux que les signes passent inaperçus.',
          'Le premier soir, faites ce que vous feriez à l’hôtel : drap relevé, sommier éclairé, canapé ouvert. Le dixième, recommencez. **Laissez vos vêtements d’appoint dans un sac fermé** plutôt que dans le tiroir du bas. Si vous trouvez quelque chose, prévenez l’accueil le soir venu et demandez une trace écrite du signalement. Changer de studio sans contrôler vos bagages reviendrait à emménager à deux.',
          'La fin du séjour est le moment délicat. Vous allez rapporter chez vous des textiles qui ont passé un mois ailleurs. Lavez sur place ce qui peut l’être, à 60 °C, et transportez-le directement du sèche-linge au sac propre. Le reste s’ouvrira hors de la chambre. Un ami qui prête son canapé à l’arrivée mérite la même franchise que votre propre famille.',
        ],
      },
      {
        t: 'Cagettes, palettes et caisses en bois : la déco qu’il faut brosser',
        paras: [
          'Près d’un marché de produits frais, les cagettes ne manquent pas. On en fait des étagères, une table de nuit, un jardin de balcon. L’objet n’a jamais vu de lit et n’a aucune raison de transporter des punaises. En revanche, une fois posé contre votre sommier, il leur offre une architecture de rêve : bois brut, agrafes, lattes superposées, interstices par dizaines.',
          'Si vous tenez à ce chevet improvisé, poncez-le, rebouchez les trous et peignez-le en clair. Une surface lisse se nettoie et laisse voir les taches. Les **palettes transformées en base de lit** posent davantage de difficultés. Elles touchent le sol sur toute leur longueur et cachent la plinthe. Un sommier sur quatre pieds, dégagé, se contrôle en se baissant une fois.',
          'En cas d’infestation, ces meubles de récupération sont parfois les plus colonisés de la pièce. Ne les démontez pas à la hâte dans le salon. Le technicien décidera s’ils se traitent ou s’ils partent, emballés sous film et signalés par une étiquette bien visible. Mieux vaut sacrifier trois planches qu’un matelas presque neuf. Pour repérer les autres cachettes du même ordre, lisez [où se cachent les punaises](/blog/ou-se-cachent-les-punaises-de-lit).',
        ],
      },
      {
        t: 'Reprendre un appartement vide : l’inspection avant la signature',
        paras: [
          'Le nombre de logements vacants est passé de 80 à 188 en onze ans. Certains attendent des travaux, d’autres un acheteur, d’autres encore un nouveau bail. Une pièce nue rassure l’œil, avec sa peinture fraîche et son écho. Elle ne raconte pas ce qui s’y est passé. Un adulte à jeun peut patienter plusieurs mois dans une fissure, le temps qu’un dormeur se présente.',
          'Demandez à visiter de jour et sans meubles témoins. Ouvrez chaque placard, tirez la glissière du coffre de volet, regardez les prises du mur où l’on mettra le lit. **Un cordon de peinture trop épais** au bas d’un mur peut cacher d’anciennes traces : passez l’ongle, regardez. Posez ensuite la question au bailleur ou à l’agence et faites inscrire la réponse dans l’état des lieux.',
          'Une fois les clés en main, réservez la première soirée à une dernière tournée de lampe, puis installez le lit au milieu de la chambre pour quelques nuits. Si une piqûre survient, vous saurez qu’il faut chercher là, et non dans vos cartons encore fermés. En location, un signalement écrit dans les premiers jours pèse lourd. Il évite les discussions sur l’origine et accélère la prise en charge du traitement des punaises de lit.',
        ],
      },
      {
        t: 'Jeunes retraités : la vie plus légère, les bagages plus lourds',
        paras: [
          'Les Rungissois de 65 à 79 ans sont 781, deux fois plus qu’en 2012. Ils ont du temps, des amis, une voiture. Ils partent en mars, reviennent en juin, prêtent la maison à un neveu entre les deux. Rien n’oblige à s’en priver. Un petit calendrier accroché dans la buanderie suffit : qui a dormi ici, quand, dans quel lit.',
          'Au retour, prenez **la chambre prêtée avant la vôtre**. Défaites le lit, lavez, regardez les coutures, notez la date. Si un détail vous arrête, ne tentez pas de régler l’affaire à coups de bombe parce que « ce n’est que la chambre du neveu ». Écrivez-nous. La pièce peut être traitée seule si l’insecte n’en est pas sorti, et votre propre lit restera étranger à cette histoire.',
          'Le voyage lui-même se prépare en pensant au retour. Un sac plié au fond de la valise recevra le linge porté, un autre les chaussures. À l’étape, soulevez le drap avant de vous asseoir sur le lit, puis oubliez le sujet jusqu’au départ. Et si vous louez votre maison pendant l’absence, traitez-la comme un petit hébergement : photos des lits avant l’arrivée, photos après le départ, housse intégrale sur chaque matelas. Ces images règlent un désaccord en trente secondes, et elles vous diront si une tache est récente. Nos conseils aux [loueurs de courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree) complètent cette routine.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Rungis : le déroulé quand on travaille de nuit',
    intro: 'Exemple type : un deux-pièces au premier étage, un homme qui rentre à sept heures du matin, une compagne aux horaires de bureau.',
    etapes: [
      { t: 'Le constat à deux voix', x: 'Elle voit des taches le matin, il a des boutons l’après-midi. Leurs photos arrivent dans la même conversation WhatsApp.' },
      { t: 'Un devis qui tient compte du sommeil', x: 'Prix écrit, gratuit, et deux créneaux en fin de journée. Aucune majoration pour le soir ni pour le dimanche.' },
      { t: 'La préparation partagée', x: 'Lui s’occupe des tenues de travail, elle du linge de maison. Les sacs passent directement à la machine, réglée sur 60 °C.' },
      { t: 'La première visite', x: 'Le lit, le canapé, la valise de l’entrée sont examinés. Froid sur les textiles, vapeur sur les plinthes, et le mur voisin contrôlé.' },
      { t: 'L’entre-deux', x: 'Les volets s’ouvrent une heure par jour pour regarder le drap. On ne change ni de lit ni de côté.' },
      { t: 'La clôture', x: 'Dix à quinze jours plus tard, le second passage confirme ou corrige. L’attestation suit, puis un an de garantie sur les deux pièces.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit à Rungis : six exigences de professionnel',
    intro: 'Dans une ville où l’on négocie tous les jours, appliquez la même rigueur à votre société de désinsectisation. Voici le cahier des charges.',
    criteres: [
      { t: 'Une méthode adaptée à l’occupation', x: 'Chambre à relouer ou chambre d’enfant, le choix entre froid, vapeur et insecticide doit être argumenté.' },
      { t: 'Des horaires réalistes', x: 'Tôt, tard, le week-end : vérifiez que le prix reste identique. Il l’est chez nous, sept jours sur sept.' },
      { t: 'Un tarif de départ clair', x: '**290 € TTC** pour un studio ou un T1, avec deux passages compris. Au-delà, un devis nominatif, sans frais.' },
      { t: 'Un intervenant diplômé', x: 'Le **Certibiocide** se présente à la réception comme au domicile. Un exterminateur qui l’oublie peut en envoyer une copie.' },
      { t: 'De la discrétion', x: 'Un véhicule sans marquage voyant est possible sur demande. Utile devant un hall d’accueil ou dans une rue tranquille.' },
      { t: 'Un dossier complet', x: 'Constat, dates, pièces traitées, attestation, garantie d’un an. Un hôtel le classe, un locataire le transmet, un propriétaire le garde.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit piquent-elles si l’on dort le jour ?', a: 'Oui, c’est possible. Elles préfèrent l’obscurité, mais une chambre aux volets fermés leur convient, et elles sont attirées par un dormeur immobile. Si vous travaillez la nuit, inspectez votre lit au réveil, rideaux ouverts. Signalez vos horaires au moment du devis : nous pouvons venir en fin de journée ou le week-end, au même prix.' },
    { q: 'Combien de chambres faut-il contrôler autour d’une chambre d’hôtel infestée ?', a: 'Au minimum celles qui la touchent : à gauche, à droite, au-dessus et au-dessous. Les cloisons, les goulottes et les têtes de lit fixées dos à dos servent de passage. Si l’une d’elles présente des traces, le contrôle s’élargit autour de celle-ci. Bloquez aussi le chariot et le linge concernés jusqu’à la fin de la vérification.' },
    { q: 'Une cagette ou une palette peut-elle apporter des punaises de lit ?', a: 'C’est peu probable si elle vient directement d’un commerce, car l’insecte vit près des dormeurs. Le risque augmente si l’objet a déjà servi de meuble dans une chambre. Brossez-le dehors, éclairez les interstices et les agrafes. Près d’un lit, préférez un meuble lisse, plus facile à nettoyer et à surveiller.' },
    { q: 'Que vérifier avant de louer un appartement resté vide à Rungis ?', a: 'Les plinthes, les prises, les coffres de volets et les fonds de placard, avec une lampe tenue de biais. Demandez au bailleur si le logement a été traité et conservez sa réponse écrite. Installez ensuite votre lit à l’écart des murs les premières nuits. Tout signe suspect se signale dans les jours qui suivent l’entrée.' },
    { q: 'Peut-on faire traiter une valise sans traiter toute la chambre ?', a: 'Oui, si elle seule est suspecte et que le lit ne montre aucune trace. Videz-la hors de la chambre, lavez son contenu à 60 °C et envoyez-nous des photos des coutures. Pour un petit bagage souple, le congélateur à −20 °C pendant 72 heures au moins peut convenir. Contrôlez malgré tout votre matelas pendant un mois.' },
    { q: 'Qui prévenir si des punaises apparaissent dans une résidence de tourisme ?', a: 'L’accueil de l’établissement, sans attendre la fin du séjour, avec une photo et le numéro du logement. Demandez une confirmation écrite. C’est l’exploitant qui organise l’inspection et le traitement. De votre côté, fermez vos bagages, isolez le linge porté et ne changez pas de logement avant d’avoir vérifié ce que vous emportez.' },
  ],
}
export default plus
