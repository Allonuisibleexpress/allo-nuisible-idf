import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94077',
  signes: {
    titre: 'Punaises de lit à Villeneuve-le-Roi : les traces à repérer dans une maison',
    intro: 'Dans un pavillon, on ne fouille pas au hasard. On commence par la chambre où quelqu’un s’est plaint en premier, on finit par le grenier, et l’on compare ce que l’on voit avec ces six images.',
    items: [
      'Adulte, elle est plate comme une lentille à jeun, puis gonflée et plus sombre après son repas. Soulevez la première marche moquettée de l’escalier : elle aime ce pli.',
      'Une larve de 1,5 mm traverse la trame d’un tissu sans se faire remarquer. Dans une chambre d’enfant, examinez le tour de lit et l’envers du coussin de lecture.',
      'Regardez sous les lattes d’un parquet qui grince ou dans un nœud du bois de lit. Les œufs y sont serrés, luisants, impossibles à secouer.',
      'Une rangée de points bruns sur le bois brut du sommier, côté mur. Dans une maison du **Haut-Pays**, éclairez aussi la poutre qui surplombe l’oreiller.',
      'Une ligne de boutons sur l’avant-bras ou la nuque attire l’attention, sans suffire. Notez la pièce où la personne a dormi, y compris le canapé de la véranda.',
      'Un amas de mues, d’insectes et de taches dans la charnière d’un clic-clac : ce couchage sert peu, on ne l’ouvre pas, et la colonie a prospéré.',
    ],
  },
  chiffres: {
    titre: 'Ce que les chiffres du logement disent des punaises de lit à Villeneuve-le-Roi',
    intro: 'Une ville où l’on achète, où l’on reste, où les pièces s’ajoutent au fil des naissances : ce profil ressort nettement du recensement. Il explique pourquoi nos visites y ressemblent rarement à celles d’un studio parisien.',
    lignes: [
      { i: 'Maisons', v: '4 722, soit 53,6 % des logements', x: 'Plus d’un logement sur deux. L’inspection monte, descend, passe par l’escalier et se termine sous le toit.' },
      { i: 'Propriétaires', v: '4 836 ménages, soit 58,0 %', x: 'Ils décident seuls et peuvent réagir dès les premières traces, sans attendre l’accord de quiconque.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '20,5 ans', x: 'Vingt ans de meubles, de souvenirs et de literies successives : le grenier fait partie de l’enquête.' },
      { i: 'Logements de cinq pièces ou plus', v: '2 249, soit 26,9 %', x: 'Trois chambres, parfois quatre ou cinq : dans un logement sur quatre, il y a toujours un couchage que l’on oublie de citer.' },
      { i: 'Appartements', v: '3 963, soit 45,0 %', x: 'Au centre et dans le bas de la ville, la question des murs partagés revient. Le syndic ou le bailleur entre alors en scène.' },
      { i: 'Logements bâtis de 1919 à 1945', v: '1 567, soit 18,8 %', x: 'Planchers bois, doubles cloisons, placards d’angle : la vapeur y progresse au pas.' },
      { i: 'Logements bâtis de 2006 à 2020', v: '1 302, soit 15,7 %', x: 'Des murs droits et des plinthes bien jointes simplifient la recherche. L’insecte se concentre alors dans le mobilier.' },
      { i: 'Habitants de 65 à 79 ans', v: '2 403, contre 1 876 en 2012', x: 'Des maisons devenues grandes pour deux, avec des chambres fermées où personne ne regarde plus les matelas.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'Aucun', x: 'La famille de passage dort chez vous. Le canapé-lit et le matelas gonflable remplacent la chambre d’hôtel.' },
    ],
    note: 'Source des valeurs : recensement de 2023 et parc hôtelier au 1er janvier 2026. Elles dressent le portrait des logements, pas celui des infestations, que personne ne compte à l’échelle d’une commune.',
  },
  logements: {
    titre: 'Pavillon, copropriété, combles : la méthode contre les punaises de lit à Villeneuve-le-Roi',
    intro: 'Cherchez la ligne la plus proche de chez vous. La dernière colonne liste ce qui peut être fait sans attendre, avec des sacs, une machine et une heure devant soi.',
    lignes: [
      { l: 'Pavillon de la Faisanderie, chambres à l’étage', risque: 'Lits, marches moquettées, banquette du palier', methode: '**Froid** sur les couchages, **vapeur** dans l’escalier', preparer: 'Dégager le palier, laisser chaque lit dans sa chambre' },
      { l: 'Combles aménagés pour un adolescent', risque: 'Lit bas, lambris en pente, tas de vêtements', methode: 'Vapeur sèche entre les lames, neige carbonique sur le lit', preparer: 'Trier le linge au sol, vider le dessous du lit' },
      { l: 'Maison ancienne du Haut-Pays', risque: 'Poutres, planchers, fissures des murs épais', methode: 'Traitement lent à la vapeur, insecticide en fente si la colonie est ancienne', preparer: 'Décrocher cadres et tentures' },
      { l: 'Copropriété récente du bas de la ville', risque: 'Tête de lit, canapé, cloison du voisin', methode: 'Travail centré sur les meubles, contrôle des prises', preparer: 'Avertir le syndic, garder une copie du message' },
      { l: 'Appartement de la cité Paul-Bert', risque: 'Chambres, gaine, palier', methode: 'Protocole mixte et liste des portes à vérifier', preparer: 'Signaler par écrit au bailleur, photos jointes' },
      { l: 'Logement au-dessus d’une boutique du centre', risque: 'Plafond de la réserve, plancher, vieux placards', methode: 'Vapeur au sol et dans les placards, froid sur les textiles', preparer: 'Prévenir le commerçant de la date de visite' },
    ],
    fin: 'Pour une maison, envoyez une photo par chambre plutôt qu’une seule image du salon. Le devis sera plus juste. Le prix de départ et les facteurs qui le font évoluer sont détaillés dans nos [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Une maison sans punaises de lit à Villeneuve-le-Roi : le carnet du propriétaire et du locataire',
    intro: 'Succession, travaux, petits-enfants, bagages : dans une ville pavillonnaire, l’insecte profite des événements de la vie de famille. Sept d’entre eux, avec la conduite à tenir.',
    blocs: [
      {
        t: 'Vider la maison d’un parent sans rapporter ses habitants',
        paras: [
          'Quand une maison occupée depuis des décennies change de mains, chacun repart avec quelque chose : la commode pour l’aînée, le fauteuil pour le fils, les couvertures pour la maison de campagne. Or une chambre inutilisée depuis peu peut encore abriter des punaises, puisque les adultes supportent plusieurs mois sans repas. En une après-midi, un foyer unique peut en ensemencer trois.',
          'Commencez donc par la literie, avant de distribuer quoi que ce soit. Matelas retourné, sommier dressé contre le mur, tiroirs du chevet posés à l’envers sur un drap blanc. Si rien n’apparaît dans la chambre, les meubles des autres pièces présentent peu de risques. Si vous trouvez des points noirs, **suspendez le partage** et faites passer un technicien : traiter une maison à moitié vide va vite, courir après trois déménagements prend des semaines.',
          'Les objets auxquels on tient se sauvent presque tous. Les photos encadrées se nettoient, le linge supporte la machine à 60 °C, les livres peuvent passer 72 heures au congélateur, à −20 °C, dans un sac étanche. Pour les tissus délicats, la page [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit) donne la marche à suivre. Le grand lit en bois sculpté, enfin, se traite très bien au froid, sans que l’on ait à le poncer ni à le revernir.',
        ],
      },
      {
        t: 'Refaire les combles ou l’étage : le traitement passe avant les travaux',
        paras: [
          'Arracher une moquette infestée paraît logique. C’est pourtant la meilleure façon de promener la colonie jusqu’au rez-de-chaussée, accrochée aux lés que l’on descend sur l’épaule. Même prudence avec un lambris : derrière chaque lame se trouve un vide chaud, et le déposer un samedi matin disperse en une heure ce qui tenait dans un seul mur.',
          'L’ordre qui fonctionne est simple. On traite d’abord, on attend la fin du second passage, puis l’on démonte. Vos artisans travaillent ainsi dans une pièce assainie et ne repartent pas avec un insecte dans la caisse à outils. Quand vous demandez un traitement des punaises de lit, dites-nous que des travaux sont prévus : le technicien insistera sur les zones qui vont être ouvertes et vous indiquera celles qu’il aurait aimé atteindre.',
          'Profitez ensuite du chantier pour supprimer des abris. Une plinthe collée en continu, un joint au pied des murs, un coffrage refermé autour des tuyaux : ces détails coûtent peu quand l’artisan est déjà là. Côté mobilier, la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) travaille mieux sur du bois simple que sur du capiton, et un sommier à lattes sur pieds se surveille mieux qu’un coffre tapissé. Votre prochain contrôle, lampe en main, prendra **trois minutes par chambre** au lieu de vingt.',
        ],
      },
      {
        t: 'Dormir à l’autre bout du monde, travailler à deux pas de chez soi',
        paras: [
          'Voisine des pistes d’Orly, la ville voit partir des vacanciers et rentrer des salariés qui passent des nuits en escale. Leur valise n’a rien d’exceptionnel, sauf qu’elle ressort chaque semaine. À ce rythme, les bonnes intentions s’usent. Il faut une routine si facile qu’on la suit même épuisé, à une heure du matin.',
          'La voici. La valise a **sa place fixe**, hors des chambres : une étagère du garage, un crochet dans la buanderie. Un sac en tissu lavable contient le linge porté et passe entier dans la machine. La trousse de toilette, dure et lisse, s’essuie. Les chaussures restent en bas. Rien ne monte à l’étage avant d’avoir été lavé ou regardé, pas même le pull roulé en oreiller pendant le vol.',
          'Sur place, demandez une chambre dont le lit n’est pas encastré et posez vos affaires sur le meuble le plus éloigné de l’oreiller. Une tache suspecte sur la housse du matelas justifie de changer de chambre avant d’avoir ouvert ses bagages. Que faire si vous la découvrez au matin ? Notre fiche [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) répond étape par étape, preuves comprises.',
        ],
      },
      {
        t: 'Pas d’hôtel en ville : le clic-clac travaille pour toute la famille',
        paras: [
          'L’Insee ne recense aucun hôtel à Villeneuve-le-Roi. Les cousins, les beaux-parents, l’ami en transit dorment au salon ou dans la pièce du fond. Le couchage d’appoint reçoit alors plusieurs bagages différents en quelques mois, puis se referme sur ce qu’ils ont laissé. Quand on l’ouvre à nouveau à Noël, personne ne se rappelle qui y a dormi en mai.',
          'Adoptez un rituel à chaque départ. Ouvrez le mécanisme en entier, passez l’aspirateur le long des soudures, videz le sac dehors. Lavez draps et housse de couette avant de les ranger, jamais après. Une alèse blanche laissée en place sert de témoin : la moindre tache s’y voit. Si votre canapé a une housse déhoussable, retirez-la une fois par saison et regardez la toile agrafée en dessous.',
          'Un mot aux invités n’a rien de vexant quand on le présente bien. Offrez un tabouret pour poser la valise, une patère pour les manteaux, un panier pour le linge. L’accueil y gagne et la chambre aussi. Si quelqu’un vous appelle après son séjour parce qu’il a trouvé des punaises chez lui, remerciez-le : il vous donne plusieurs semaines d’avance. Un traitement des punaises de lit limité au salon n’a rien à voir avec celui d’une maison entière.',
        ],
      },
      {
        t: 'Grands-parents et petits-enfants : le mercredi, le pyjama et le lit pliant',
        paras: [
          'La ville compte 2 403 habitants de 65 à 79 ans, et leurs maisons redeviennent des garderies le mercredi ou pendant les vacances. Le lit pliant ressort du placard, le doudou arrive dans le sac à dos, le cadet s’endort devant un dessin animé. Chaque lien entre les deux foyers fonctionne dans les deux sens : l’insecte peut venir de chez les parents comme de chez vous.',
          'Le plus sûr consiste à **ne pas faire voyager le couchage**. Gardez sur place un pyjama, une turbulette ou une petite couette, lavés après chaque visite. Suspendez le sac à dos à la rampe, jamais au bord du lit. Et si l’enfant se gratte, comparez vos observations avec ses parents avant d’accuser l’un ou l’autre toit ; une série de boutons aux chevilles évoque plutôt une puce.',
          'Un mot pour les plus âgés, qui réagissent parfois peu aux piqûres. Quand vos enfants proposent de regarder votre lit, laissez-les faire. Si quelque chose est découvert, le technicien déplace lui-même les meubles lourds de la chambre et travaille au froid près de l’oreiller. Vous n’avez ni à grimper sur un escabeau, ni à tout ranger dans l’heure.',
        ],
      },
      {
        t: 'Petite copropriété, commerce en bas : qui prévenir, et dans quel ordre',
        paras: [
          'Autour de la place Amédée-Soupault comme dans les résidences du bas de la ville, quelques appartements partagent une entrée, un escalier, parfois une cave. On se connaît, et c’est justement ce qui retient de parler. Choisissez une phrase neutre : « nous faisons traiter, pouvez-vous regarder vos matelas cette semaine ? ». Elle annonce une solution au lieu de chercher un coupable.',
          'Le syndic vient ensuite, par message écrit, avec l’étage et les murs concernés. Il a besoin de savoir si les parties communes sont en cause, car leur traitement relève de la copropriété. Votre appartement, lui, reste votre affaire ou celle de votre bailleur si vous êtes locataire. La répartition complète est expliquée dans [location et copropriété : qui paie](/blog/nuisibles-location-copropriete-qui-paie).',
          'Au-dessus d’un commerce, pensez au plancher. Une réserve où sèchent des cartons ne nourrit pas une punaise, mais un convertible installé dans l’arrière-boutique pour la pause, si. Interrogez le commerçant sans détour. S’il emploie du personnel ou reçoit du public, il a tout intérêt à obtenir une attestation à son nom : nos interventions pour les entreprises sont décrites côté [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Vendre ou acheter un pavillon : une ligne de plus dans la conversation',
        paras: [
          'Lors de la visite d’une maison, on parle toiture, chaudière, isolation. Personne n’évoque la literie. Posez pourtant la question : y a-t-il eu un traitement des punaises de lit, et quand ? Un vendeur qui répond oui et sort une attestation rassure davantage qu’un vendeur surpris. Vous saurez quelles pièces surveiller les premières semaines.',
          'Si vous êtes de l’autre côté, traitez **avant** les visites plutôt qu’entre le compromis et la remise des clés. Rangez l’attestation avec les factures d’entretien. Le jour du départ, ne laissez aucun lit ni canapé « pour rendre service », même en bon état. L’acheteur découvrira une maison nette, et vous éviterez une discussion pénible sur l’origine d’une colonie apparue après votre déménagement.',
          'Entre les deux, il y a ces semaines où la maison est vide et le chauffage baissé. Beaux murs, belles pièces, plus personne : on croit l’insecte parti avec les meubles. Un nouvel arrivant qui pose son matelas au sol le premier soir peut réveiller ce qui patientait derrière une plinthe. Passez donc la lampe dans les chambres le jour des clés, et rappelez-vous que le [cycle de vie de la punaise](/blog/cycle-de-vie-punaise-de-lit) se compte en semaines, pas en jours.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Villeneuve-le-Roi : le traitement d’un pavillon, semaine après semaine',
    intro: 'Imaginons une maison de la Faisanderie sur trois niveaux. Un couple au premier, une fille sous les toits, un clic-clac au rez-de-chaussée. Les piqûres ont commencé en haut.',
    etapes: [
      { t: 'Jour de la découverte', x: 'On ne touche à rien, on photographie. Trois images partent sur WhatsApp : l’insecte, le lit, la pièce vue de la porte.' },
      { t: 'Le chiffrage', x: 'Nous demandons la liste de tous les endroits où l’on dort, étage par étage. Le prix est écrit et vous est remis avant que le véhicule ne démarre.' },
      { t: 'Avant la visite', x: 'Le linge de la chambre du haut est ensaché sur place. L’escalier est vidé de ses bibelots, les autres chambres restent telles quelles.' },
      { t: 'Première visite', x: 'Le technicien commence sous le toit, là où tout semble avoir débuté, puis suit la piste vers le bas. Il consigne pièce par pièce ce qu’il trouve.' },
      { t: 'Deuxième visite', x: 'Elle a lieu 10 à 15 jours après. Les œufs épargnés ont éclos, les jeunes larves sont accessibles. Les pièces saines sont recontrôlées.' },
      { t: 'La suite', x: 'Vous retrouvez vos habitudes. L’attestation rejoint les papiers de la maison, et la garantie d’un an couvre les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'À qui confier un problème de punaises de lit à Villeneuve-le-Roi ? Le test en six points',
    intro: 'Une maison demande de l’organisation autant que du matériel. Voici de quoi juger une société de désinsectisation avant de signer, y compris la nôtre.',
    criteres: [
      { t: 'Elle parle de toute la maison', x: 'Combles, sous-sol, véranda : l’interlocuteur doit s’y intéresser avant d’annoncer un tarif. Sinon, le devis changera en route.' },
      { t: 'Elle s’engage sur un montant', x: 'Un studio ou un T1 se traite **dès 290 € TTC**. Pour un pavillon, vous recevez un devis gratuit fondé sur les couchages, avant toute visite.' },
      { t: 'Elle compte deux rendez-vous', x: 'Le cycle de l’œuf l’impose. Vérifiez que la seconde date figure bien sur la même ligne et dans le même prix que la première.' },
      { t: 'Elle travaille sous Certibiocide', x: 'Le certificat du technicien conditionne l’emploi de l’insecticide professionnel. Un exterminateur qualifié le montre sans se faire prier.' },
      { t: 'Elle sait se passer de produit', x: 'Lit de bébé, chambre d’un aîné : le froid et la vapeur doivent faire partie de ses outils, avec une explication pour chaque pièce.' },
      { t: 'Elle vous remet un vrai dossier', x: 'Compte rendu, attestation, durée de garantie. Pour un propriétaire, ce sont des pièces à verser au dossier de la maison.' },
    ],
  },
  faq: [
    { q: 'Peut-on revendre des meubles après un traitement des punaises de lit ?', a: 'Oui, une fois le second passage effectué et quelques semaines écoulées sans aucune trace. Gardez l’attestation et montrez-la à l’acheteur, c’est plus correct et plus simple. Un meuble rigide en bois se contrôle facilement. Pour un matelas ou un canapé qui a hébergé une colonie, mieux vaut le conserver sous housse que le céder.' },
    { q: 'Les punaises de lit peuvent-elles vivre dans un garage à Villeneuve-le-Roi ?', a: 'Elles peuvent y survivre quelque temps, cachées dans un meuble rembourré, mais elles ne s’y installent pas sans dormeur à proximité. Le vrai danger est leur retour dans la maison avec l’objet. Emballez tout matelas suspect dans une housse fermée, inscrivez la date dessus et demandez-nous s’il peut être traité avant de le déplacer.' },
    { q: 'Quelle pièce faut-il inspecter en premier dans une maison à étages ?', a: 'Celle où les premières piqûres sont apparues, même si elle n’est plus occupée. Continuez par la chambre voisine, l’escalier et les canapés. Finissez par les pièces où l’on ne dort jamais. Cette progression suit la façon dont la colonie s’étend, de proche en proche ou portée par du linge, et évite de négliger la chambre d’origine.' },
    { q: 'Faut-il annuler la venue de la famille si l’on a des punaises ?', a: 'Reportez les nuits sur place, pas forcément le repas. Recevoir quelques heures présente peu de risques si les manteaux et les sacs restent loin des chambres et des canapés touchés. Dormir, c’est autre chose : attendez le second passage et quelques semaines calmes. Prévenez aussi ceux qui ont passé une nuit chez vous depuis un mois.' },
    { q: 'Un matelas neuf suffit-il à régler le problème ?', a: 'Non. Les punaises occupent aussi le sommier, la tête de lit, les plinthes et les meubles voisins. Un matelas neuf posé dans une chambre infestée devient infesté à son tour. Faites traiter la pièce, attendez la seconde visite, puis décidez. Dans bien des cas, l’ancien matelas traité au froid et couvert d’une housse intégrale reprend du service.' },
    { q: 'Que faire en urgence un dimanche soir à Villeneuve-le-Roi ?', a: 'Prenez des photos, écartez le lit du mur et lavez la literie à 60 °C, puis écrivez-nous. Nous répondons aussi le week-end, sans majoration, et vous proposons une date. N’achetez pas de bombe en catastrophe : elle disperserait les insectes dans la maison. Restez dans votre chambre, car changer de pièce déplacerait seulement le problème.' },
  ],
}
export default plus
