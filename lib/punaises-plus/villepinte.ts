import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93078',
  signes: {
    titre: 'Punaises de lit à Villepinte : six preuves à chercher, du pavillon à la chambre d’hôtel',
    intro: 'Certains lecteurs vivent ici, d’autres n’y passent que deux nuits pour un salon. Ces repères servent aux uns et aux autres, avec une simple lampe de téléphone.',
    items: [
      'Rapide quand on la dérange, immobile le reste du temps. Son corps de 5 à 7 mm est assez mince pour passer dans la fente d’une **tête de lit murale** d’hôtel.',
      'Trop petites pour être vues debout : agenouillez-vous. Sur une moquette claire, elles se devinent le long de la baguette, à l’aplomb du matelas.',
      'Une pastille blanche fixée au tissu, puis une autre, toujours dans l’ombre. Dépliez l’ourlet des doubles rideaux, surtout s’ils effleurent la literie.',
      'Dans une chambre des **années 1980**, elles cernent la goulotte électrique ou la trappe de volet. Une chambre d’hôtel les montre plutôt derrière le panneau de bois.',
      'Deux voyageurs, un même lit, un seul marqué : c’est banal. Ne concluez pas que l’autre a été épargné, concluez qu’il ne réagit pas.',
      'Si vous découvrez cela dans une chambre louée, sortez sans rien emporter du lit, gardez vos vêtements dans la valise close et descendez prévenir la réception avec une photo.',
    ],
  },
  chiffres: {
    titre: 'Des chambres partout : Villepinte et les punaises de lit en dix données',
    intro: 'La ville additionne deux mondes : des foyers familiaux installés de longue date et un parc hôtelier tourné vers les salons et l’aéroport. Les deux colonnes se lisent ensemble, car les habitants de l’un travaillent parfois dans l’autre.',
    lignes: [
      { i: 'Hôtels au 1er janvier 2026', v: '8 hôtels, 696 chambres', x: 'Des centaines de lits qui changent de dormeur en quelques heures. Le contrôle visuel se glisse entre deux séjours.' },
      { i: 'Hôtels classés 3 étoiles', v: '4 établissements, 299 chambres', x: 'La catégorie la mieux représentée ici. Le niveau de confort ne filtre pas les bagages des clients.' },
      { i: 'Couples avec enfants', v: '5 600 ménages, soit 40,9 %', x: 'Quatre foyers sur dix. La chambre des petits et celle des parents se visitent dans la même heure.' },
      { i: 'Moins de 15 ans', v: '9 995, soit 24,1 % des habitants', x: 'Près d’un habitant sur quatre. Leurs lits bas et leurs tapis de jeu font partie de l’inspection.' },
      { i: 'Maisons', v: '6 071, soit 42,3 % des logements', x: 'Pavillons d’avant-guerre et lotissements récents : deux générations de cloisons, deux façons de chercher.' },
      { i: 'Appartements', v: '8 085, contre 6 290 en 2017', x: 'Une hausse nette en six ans. De nouveaux voisins, de nouveaux paliers, et des syndics à prévenir.' },
      { i: 'Logements achevés de 1971 à 1990', v: '5 324, soit 40,8 %', x: 'Le cœur du parc : moquettes, cloisons creuses, placards coulissants, coffres de volets.' },
      { i: 'Propriétaires', v: '50,4 % des ménages, installés depuis 18,7 ans en moyenne', x: 'Ils connaissent chaque bruit de la maison, moins l’envers de leurs sommiers.' },
      { i: 'Locataires', v: '48,4 % des ménages, installés depuis 8,9 ans en moyenne', x: 'Une moitié de la ville, ou presque, partage la décision avec un bailleur.' },
      { i: 'Studios', v: '846, contre 409 en 2012', x: 'Leur nombre a doublé. Le mobilier y est fourni ou acheté vite : regardez-le deux fois.' },
    ],
    note: 'Données Insee : recensement de 2023 pour les foyers, capacité hôtelière du 1er janvier 2026. Une ville d’hôtels n’est pas une ville infestée, elle a simplement plus de couchages à surveiller. Pour les études françaises sur le sujet, ouvrez le [Baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Hôtel, pavillon, résidence : nos traitements des punaises de lit à Villepinte',
    intro: 'Le voyageur pressé et la famille de cinq n’attendent pas la même chose. Voici, cas par cas, ce que nous proposons.',
    lignes: [
      { l: 'Maison de lotissement des années 1980', risque: 'Moquette, baguettes, dressing d’angle', methode: '**Neige carbonique** sur lits et moquette, vapeur sur les seuils', preparer: 'Relever les jouets, dégager le tour des pièces' },
      { l: 'Pavillon à étage du Vert-Galant', risque: 'Escalier de bois, chambre sous le toit', methode: 'Vapeur sèche marche après marche, literie au froid', preparer: 'Retirer le tapis d’escalier s’il n’est pas collé' },
      { l: 'Appartement au Parc de la Noue', risque: 'Chambres adossées, prises, tuyaux de chauffage', methode: 'Protocole **mixte**, contact pris avec les voisins', preparer: 'Donner au bailleur ou au syndic la date retenue' },
      { l: 'Chambre d’hôtel près du parc des expositions', risque: 'Tête de lit, porte-bagages, banquette', methode: '**Cryogénie** sans odeur, chambres voisines contrôlées', preparer: 'Bloquer la chambre à la réservation, laisser le linge dedans' },
      { l: 'Maison où vivent deux générations', risque: 'Lit médicalisé, fauteuil, chambre d’enfant', methode: 'Froid et vapeur, sans produit près des plus fragiles', preparer: 'Prévoir une pièce calme pour la durée de la visite' },
      { l: 'Studio meublé de courte durée', risque: 'Clic-clac, placard unique, rideaux', methode: 'Traitement complet de la pièce en une visite', preparer: 'Retirer l’annonce jusqu’au second passage' },
    ],
    fin: 'Le studio et le T1 commencent à **290 € TTC**. Un pavillon, un étage d’hôtel ou un appartement familial reçoivent un devis gratuit, établi sur photos. Les hébergeurs trouveront nos contrats sur la page [professionnels](/professionnels), et tous les autres le détail des [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Salons, escales et vie de famille : le guide de Villepinte contre les punaises de lit',
    intro: 'Le parc des expositions et l’aéroport voisin amènent des voyageurs, les lotissements retiennent des familles. Ce guide parle aux exposants, aux navigants, aux employés d’hôtel, et surtout aux familles qui les ont pour voisins ou pour parents.',
    blocs: [
      {
        t: 'Exposer à un salon : trois nuits d’hôtel, dix caisses de matériel',
        paras: [
          'Un exposant arrive la veille, monte son stand, dort quatre heures par nuit et repart en hâte. Le risque ne se trouve ni dans les allées ni sous les spots, où personne ne dort. Il se situe dans la chambre et, par ricochet, dans les housses de portant et les sacs restés au pied du lit.',
          'Séparez les deux circuits dès le premier soir. Les caisses du stand demeurent dans le véhicule ou sur place ; seule une petite valise monte. En entrant, tirez le drap, regardez les coutures du matelas, éclairez la tête de lit. **Deux minutes, avant de défaire quoi que ce soit.** Une chambre douteuse se change immédiatement, tant que vos affaires sont encore closes.',
          'De retour à l’entreprise, ne rangez pas les nappes, kakémonos en tissu et tenues dans la réserve commune sans un passage en machine ou un contrôle. Notez l’hôtel, le numéro de chambre et les dates dans le dossier du salon ; un tableur partagé entre collègues fait très bien l’affaire. Si un collègue se plaint de piqûres une semaine plus tard, cette ligne évitera de suspecter le bureau entier. Et si vous logez l’équipe dans un appartement loué, la même vérification s’impose pour chaque lit, canapé compris.',
        ],
      },
      {
        t: 'Équipages et grands voyageurs : la maison comme escale propre',
        paras: [
          'Habiter à deux pas de Roissy, c’est parfois exercer un métier où l’on dort cent nuits par an ailleurs. À ce rythme, il ne s’agit plus de précautions de vacances mais d’une organisation. Les professionnels du voyage aiment les listes ; en voici une courte, qui tient sur l’étiquette du bagage.',
          'Une valise rigide, à coque lisse, plutôt qu’un sac souple à poches. Des pochettes en tissu clair, lavables, qui rassemblent chemises et sous-vêtements. **Une place fixe pour la valise à la maison**, dans l’entrée ou la buanderie, jamais dans la chambre. Le contenu se vide là, la coque s’essuie, puis elle attend le prochain départ, ouverte, à la lumière. Les vêtements qui n’ont pas servi se lavent comme les autres : ils ont dormi dans la même chambre.',
          'Ajoutez un rituel mensuel. Le premier jour de repos, soulevez le matelas du lit conjugal et photographiez deux coins, toujours les mêmes. En six mois, vous disposez d’une série qui vaut toutes les impressions. Le conjoint sédentaire peut d’ailleurs se gratter avant le voyageur, la sensibilité variant d’une personne à l’autre. Écoutez-le. Au premier doute, un message avec la photo suffit, et le rendez-vous se place entre deux rotations, soir et week-end compris.',
        ],
      },
      {
        t: 'Travailler en hôtel : rentrer chez soi sans passager',
        paras: [
          'Celles et ceux qui refont vingt lits par jour connaissent l’insecte mieux que personne. Ils savent aussi qu’on ne les interroge pas toujours. Si vous nettoyez des chambres, signalez chaque trace par écrit, avec le numéro et l’heure. Vous protégez les clients, vos collègues, et votre propre maison.',
          'La question du vêtement compte. Une tenue laissée au vestiaire et lavée par l’employeur règle presque tout. Si vous l’emportez, glissez-la dans un sac fermé et videz-le dans la machine dès l’arrivée, à 60 °C. **Les chaussures restent sur le palier**, semelles essuyées. Votre sac à main, lui, passe la journée dans un casier et non sur un chariot de linge sale.',
          'Côté direction, ouvrez la porte aux signalements. Une prime au nombre de chambres décourage de soulever un matelas ; une minute accordée par lit l’encourage. Montrez aux équipes à quoi ressemblent une mue et une tache, affichez les photos dans l’office, remerciez à voix haute. Le traitement des punaises de lit d’une seule chambre, repérée tôt, dérange peu l’exploitation. Nos conseils aux clients concernés figurent [ici](/blog/punaises-de-lit-hotel-que-faire) : vous saurez ainsi ce qu’ils ont lu avant de vous parler.',
        ],
      },
      {
        t: 'Moquette, cloisons creuses, dressing : la maison des années 1980',
        paras: [
          'Prenons un pavillon de la Haie-Bertrand. Pas de parquet à rainures ni de poutres, et l’on en déduit que l’insecte n’a nulle part où aller. Il lui reste la baguette qui pince la moquette au bas du mur, l’arrière du dressing monté en kit et le jour laissé par une prise dans une cloison de plâtre.',
          'Soulevez un angle de moquette derrière le lit, sur vingt centimètres, sans tirer. Éclairez la sous-couche. Passez ensuite au dressing : les trous d’étagères inutilisés, alignés par dizaines sur les montants, forment une rangée d’alvéoles. **Un ruban adhésif collé dessus, une fois le contrôle fait, condamne ces cavités** et rend toute nouvelle tache visible.',
          'Faut-il arracher la moquette ? Non, pas pour cette raison, et surtout pas avant l’intervention. Le rouleau traverserait la maison en semant ce qu’il contient. Le traitement des punaises de lit se fait moquette en place, meubles à leur position habituelle. La neige carbonique agit à sa surface et le long des bords sans la détremper, contrairement à une shampouineuse, qui laisse une humidité inutile. Si vous rêviez d’un sol neuf, planifiez-le après la seconde visite. Un sol clair, continu, avec des plinthes bien jointes, sera votre meilleur allié pour les vingt prochaines années.',
        ],
      },
      {
        t: 'Attendre un bébé et préparer sa chambre avec du mobilier prêté',
        paras: [
          'Le berceau a servi à trois cousins, la commode à langer vient d’une collègue, le fauteuil d’allaitement d’une petite annonce. Une naissance mobilise toute une tribu, et c’est heureux. Inspectez ces dons à votre rythme pendant la grossesse, pas la dernière semaine. Une pièce encore vide est le lieu rêvé pour cela.',
          'Le lit à barreaux se démonte : comptez les vis, regardez dans les logements des chevilles, essuyez chaque barreau. Le matelas s’achète neuf, à la bonne dimension. Le fauteuil rembourré pose le plus de questions ; retournez-le, éclairez la toile, puis laissez-le deux semaines dans une pièce sans lit avant de l’adopter. **Ce qui ne se démonte pas et ne se lave pas mérite un refus poli.**',
          'Lavez le trousseau à 60 °C quand l’étiquette l’autorise, puis rangez-le dans un tiroir propre, sans attendre. Évitez le tour de lit, qui n’apporte rien au sommeil et cache les coutures. Enceinte, vous ne devez pas vaporiser vous-même un insecticide ; dites-nous votre situation dès l’appel, et nous travaillerons au froid et à la vapeur. La page [punaises de lit et nourrisson](/blog/punaises-de-lit-bebe) détaille les gestes des premières semaines. Une urgence survenue juste avant le terme trouve aussi une solution : la chambre se traite, et le bébé dort près de vous le temps qu’il faut.',
        ],
      },
      {
        t: 'Trois générations sous un même toit',
        paras: [
          'Un étage pour les parents, une chambre au rez-de-chaussée pour la grand-mère, deux pour les enfants. Le modèle revient, porté par le prix des logements et par l’envie de s’entraider. Du point de vue de la punaise, une telle maison présente un avantage : quelqu’un y dort à toute heure. Du vôtre, elle offre plusieurs témoins.',
          'Nommez un référent, une seule personne qui recueille les plaintes. Sans lui, l’adolescent en parle à sa sœur, la grand-mère à son médecin, et personne ne relie les deux récits. Un tableau dans la cuisine suffit : prénom, date, partie du corps. **Trois lignes la même semaine appellent une inspection**, une ligne isolée appelle un peu de patience.',
          'Le jour de l’intervention, commencez par la chambre la moins mobile, celle de la personne âgée, à l’heure qui lui convient. Un fauteuil roulant ou un lit médicalisé ne bloque rien si nous le savons d’avance. Les plus jeunes vident leurs coffres à jouets, les adultes s’occupent du linge. À la fin, réunissez tout le monde cinq minutes avec le technicien. Chacun entendra les mêmes consignes, de la même voix, et personne ne pourra dire qu’on ne l’avait pas prévenu.',
        ],
      },
      {
        t: 'Des coupelles sous les pieds du lit : installer un guetteur',
        paras: [
          'Une fois rassuré, on aimerait savoir plutôt qu’espérer. Il existe un dispositif modeste : des coupelles à double paroi, rugueuses dehors et lisses dedans, que l’on glisse sous chaque pied du lit. L’insecte qui grimpe tombe dans la rigole et n’en ressort pas. On relève le piège une fois par semaine, comme une boîte aux lettres.',
          'Pour qu’elles servent à quelque chose, isolez le lit. Aucun drap ne touche terre, la tête de lit ne frôle pas le mur, les chargeurs ne pendent pas du matelas. Le sommier devient une île, et **tout passage par les pieds laisse une preuve**. Sur une moquette épaisse, posez d’abord une plaque rigide pour que la coupelle reste droite.',
          'Ne leur demandez pas davantage. Elles surveillent, elles ne soignent pas : une colonie installée dans la tête de lit n’a aucune raison de descendre. Une coupelle vide n’est donc pas une garantie, une coupelle occupée est une certitude. Dans ce cas, fermez la prise dans un sachet et envoyez-nous la photo. L’outil a surtout sa place dans une chambre d’amis, une location ou une maison où l’on voyage. Pour une lecture plus large des indices, voyez [où se cachent les punaises](/blog/ou-se-cachent-les-punaises-de-lit).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Villepinte : le traitement des punaises de lit vu de l’intérieur, en six temps',
    intro: 'Exemple type : un steward, sa compagne et leurs deux enfants, un pavillon de lotissement, une valise vidée trop vite un soir de décembre.',
    etapes: [
      { t: 'La comparaison', x: 'La photo mensuelle du matelas montre deux points de plus que la précédente. La compagne, piquée à l’épaule, écrit au 07 68 07 72 19.' },
      { t: 'La décision', x: 'Trois chambres, une moquette, un dressing : le devis gratuit précise ce qui sera traité et ce qui sera inspecté. Le créneau tombe un soir de repos.' },
      { t: 'La mise au clair', x: 'Le linge de la chambre parentale passe à 60 °C, la valise reste fermée dans l’entrée. Les enfants gardent leurs lits.' },
      { t: 'L’action', x: 'Le froid parcourt le matelas, le bagage et le bord de moquette. Le dressing est ouvert, étagère par étagère. Les chambres des enfants, trouvées saines, ne reçoivent aucun produit.' },
      { t: 'La vérification', x: 'Un second passage intervient dix à quinze jours plus tard, entre deux vols. Il complète le traitement des punaises de lit en visant les éclosions tardives.' },
      { t: 'Le retour à la routine', x: 'Les photos mensuelles reprennent, avec une place attitrée pour la valise. La garantie écrite accompagne la famille pendant douze mois.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit à Villepinte : la liste à cocher avant de signer',
    intro: 'Hôtelier, bailleur ou parent, vous attendez la même chose : un résultat et des écrits. Cochez au fur et à mesure.',
    criteres: [
      { t: 'Expérience des chambres occupées', x: 'Demandez comment se déroule une visite quand les pièces voisines restent habitées. La réponse doit décrire un ordre, des portes fermées, une durée.' },
      { t: 'Montant connu d’avance', x: '**290 € TTC** au départ pour une pièce à vivre, un devis pour le reste. Le total ne bouge pas parce qu’il est vingt heures ou que nous sommes dimanche.' },
      { t: 'Deux rendez-vous, un seul prix', x: 'Le deuxième passage s’inscrit à l’agenda dès le premier. Notez l’intervalle : dix à quinze jours, ni plus ni moins.' },
      { t: 'Produits sous contrôle', x: 'Si un biocide est nécessaire, seul un exterminateur certifié **Certibiocide** l’applique, avec l’indication des surfaces concernées et du délai avant de réoccuper la pièce.' },
      { t: 'Preuves pour des tiers', x: 'Une plateforme, un client, un assureur peuvent réclamer un justificatif. L’attestation datée répond à tous, la garantie d’un an aussi.' },
      { t: 'Un interlocuteur, pas un standard', x: 'La société de désinsectisation que vous retenez doit se souvenir de votre dossier. Envoyez une question simple avant de signer et jugez la réponse.' },
    ],
  },
  faq: [
    { q: 'Comment vérifier une chambre d’hôtel avant un salon à Villepinte ?', a: 'Posez votre valise dans la salle d’eau, puis tirez le drap à la tête du lit. Éclairez les coutures du matelas, le dessus du sommier et l’espace derrière la tête de lit. Cherchez des points noirs ou de fines peaux. Deux minutes suffisent. En cas de doute, demandez à la réception une chambre située à un autre étage, avant de déballer.' },
    { q: 'Les coupelles sous les pieds de lit sont-elles efficaces contre les punaises ?', a: 'Elles servent à détecter, pas à éliminer. Une punaise qui monte ou descend par un pied de lit y reste prisonnière, à condition que rien d’autre ne relie le lit au sol ou au mur. Relevez-les chaque semaine. Si l’une contient un insecte, photographiez-le et demandez un avis avant toute pulvérisation.' },
    { q: 'Faut-il enlever la moquette quand on a des punaises de lit ?', a: 'Non, l’arracher disperserait les insectes dans la maison. La moquette se traite en surface et le long des baguettes, là où l’insecte se réfugie, par le froid ou avec un produit appliqué par un professionnel. Aspirez la zone du lit la veille et jetez le sac dehors. Un changement de sol s’envisage après le second passage.' },
    { q: 'Je suis femme de chambre : puis-je rapporter des punaises de lit chez moi ?', a: 'Le risque existe mais se maîtrise. Changez de tenue avant de partir, transportez-la dans un sac fermé et lavez-la à 60 °C. Gardez vos affaires personnelles loin du linge sale pendant le service. Signalez toute trace à votre responsable par écrit. À la maison, un contrôle mensuel des coutures de votre matelas suffit à vous rassurer.' },
    { q: 'Un lit de bébé d’occasion peut-il contenir des punaises de lit ?', a: 'Oui, surtout dans les trous de vis et sous les barreaux. Démontez-le entièrement, nettoyez chaque pièce, éclairez les perçages, et achetez un matelas neuf. Si vous trouvez un point noir ou une peau vide, laissez le lit hors de la chambre et envoyez-nous une image. Le traitement par le froid permet de le conserver dans bien des cas.' },
    { q: 'Que doit faire un hôtelier quand un client signale des piqûres ?', a: 'Le reloger à un autre étage, bloquer la chambre et la laisser telle quelle jusqu’au contrôle. Les pièces mitoyennes, au-dessus et au-dessous, s’inspectent aussi. Proposez au client de laver ses vêtements et notez les dates de son séjour. L’attestation remise après intervention vous permet de répondre par un document plutôt que par une promesse.' },
  ],
}
export default plus
