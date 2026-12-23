import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75102',
  signes: {
    titre: 'Punaises de lit à Paris 2e : les reconnaître quand le lit occupe la moitié de la pièce',
    intro: 'Dans un petit logement, tout se touche : l’oreiller, la bibliothèque, la veste sur sa patère. L’avantage, c’est qu’une inspection sérieuse tient en un quart d’heure. Voici quoi chercher, et où poser les yeux.',
    items: [
      'Elle marche, ne saute pas, ne vole pas. Si l’insecte trouvé au pied d’une échelle de **mezzanine** a bondi hors de vue, ce n’était pas elle.',
      'Un grain de sésame clair qui avance lentement : voilà une larve. Regardez dans les trous de réglage de l’étagère vissée au-dessus du lit.',
      'Collés par une sorte de vernis, ils résistent au souffle et à l’aspirateur. Le dessous des lattes, côté mur, est leur adresse préférée dans un studio de la **rue Montorgueil**.',
      'Elles dessinent une ligne le long de la couture, comme des points de couture ratés. Sur un mur blanc, elles suivent la fissure au ras de la cloison.',
      'Un bras, une épaule, la nuque : la peau restée hors de la couette. Celui qui dort en pyjama long remarque ses piqûres plus tard que les autres.',
      'Voyez la densité : à cet endroit, rien ne sert d’écraser. Photographiez, reposez l’oreiller et laissez l’échelle ou le tabouret là où ils sont.',
    ],
  },
  chiffres: {
    titre: 'Le plus petit arrondissement en dix chiffres : ce qui favorise les punaises de lit à Paris 2e',
    intro: 'On déménage vite dans le 2e, et l’on y vit à l’étroit. Ces données de l’Insee éclairent deux questions pratiques : qui est arrivé récemment dans l’immeuble, et combien de mètres séparent deux oreillers.',
    lignes: [
      { i: 'Ménages arrivés depuis moins de deux ans', v: '2 318, soit 19,6 %', x: 'Un ménage sur cinq, ou presque, a emménagé il y a peu. Dans une cage de dix logements, on ne connaît jamais tout le monde.' },
      { i: 'Ancienneté moyenne des locataires', v: '7,4 ans', x: 'Contre 16,1 ans chez les propriétaires. Le locataire part avec ses meubles, le propriétaire reste avec les murs : deux façons différentes d’hériter d’un insecte.' },
      { i: 'Logements d’une pièce', v: '3 301, soit 27,9 %', x: 'Cuisiner, travailler et dormir au même endroit laisse peu de zones neutres où isoler un sac.' },
      { i: 'Logements de deux pièces', v: '4 049, soit 34,2 %', x: 'La forme la plus répandue ici. Le canapé du séjour y sert de chambre d’amis, donc de second couchage à inspecter.' },
      { i: 'Cinq pièces ou plus', v: '767, soit 6,5 %', x: 'Les grandes surfaces sont rares : la distance entre deux dormeurs l’est aussi.' },
      { i: 'Logements achevés avant 1919', v: '7 970, soit 67,3 %', x: 'Escaliers étroits, planchers sonores, conduits abandonnés. Le bois et le plâtre dictent le choix des outils.' },
      { i: 'Ménages d’une personne', v: '7 193, soit 60,0 %', x: 'Trois ménages sur cinq. Sans témoin, prenez vos photos datées : elles remplaceront la mémoire.' },
      { i: 'Habitants de 25 à 39 ans', v: '6 725, soit 33,9 %', x: 'Un habitant sur trois est à l’âge des voyages, des premiers achats de meubles et des installations à deux.' },
      { i: 'Hôtels au 1er janvier 2026', v: '51 hôtels, 2 373 chambres', x: 'Parfois au-dessus d’une boutique, parfois mur contre mur avec un appartement : la cloison compte plus que l’enseigne.' },
      { i: 'Logements vacants', v: '2 414 en 2023, contre 2 001 en 2012', x: 'Leur nombre a grandi. Avant de signer pour l’un d’eux, demandez depuis quand il est vide et regardez ses plinthes.' },
    ],
    note: 'Données Insee : recensement de la population 2023, hébergements touristiques au 1er janvier 2026. Elles décrivent l’habitat du 2e et ne comptent aucun insecte. Pour les chiffres propres aux infestations, avec leurs sources, consultez le [Baromètre 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Votre logement du 2e, sa cachette probable, son traitement contre les punaises de lit',
    intro: 'Peu de mètres carrés, mais des volumes tordus : soupentes, niches, planchers rapportés. Repérez votre configuration avant de téléphoner.',
    lignes: [
      { l: 'Studio au dernier étage, rue Montorgueil', risque: 'Lit coincé sous la pente, étagères murales, valise sur l’armoire', methode: '**Cryogénie** du couchage, vapeur dans l’angle de la soupente', preparer: 'Dégager le dessus de l’armoire et le sol' },
      { l: 'Loft du Sentier avec mezzanine', risque: 'Solives, garde-corps, dessous du plancher suspendu', methode: '**Vapeur sèche** sur le bois brut, froid sur le matelas', preparer: 'Vider l’étage, laisser l’échelle accessible' },
      { l: 'Deux-pièces sur cour vers Bonne-Nouvelle', risque: 'Canapé-lit du séjour, porte condamnée, placard mural', methode: 'Protocole **mixte** si la cloison laisse passer', preparer: 'Regrouper les textiles des deux pièces par sacs numérotés' },
      { l: 'Appartement familial près de la galerie Vivienne', risque: 'Lits d’enfants, moulures basses, tapis', methode: 'Froid et vapeur, chambre après chambre', preparer: 'Rassembler les peluches, relever l’ordre des piqûres' },
      { l: 'Petit hôtel des Grands Boulevards', risque: 'Porte-bagages, applique de chevet, moquette en bordure', methode: 'Neige carbonique, chambres contiguës examinées', preparer: 'Bloquer les chambres du dessus et du dessous' },
      { l: 'Colocation dans un ancien atelier', risque: 'Chaque chambre, puis le canapé commun', methode: 'Toutes les pièces à la même date', preparer: 'Un sac de linge par personne, un seul interlocuteur' },
    ],
    fin: 'Prix d’entrée du traitement des punaises de lit : 290 € TTC pour un studio ou un T1, second rendez-vous compris. Pour une mezzanine ou un duplex, ajoutez une vue d’ensemble à vos photos, car la hauteur compte dans la préparation. Tout est expliqué sur la page [prix d’un traitement de punaises](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Vivre serré sans vivre avec les punaises de lit : le guide pratique du 2e arrondissement',
    intro: 'Escaliers en colimaçon, voisins à une cloison, salon qui devient chambre à vingt-trois heures : sept situations où la petite taille des lieux change les bons gestes.',
    blocs: [
      {
        t: 'Cinq étages, pas d’ascenseur : faire monter un matelas, en faire descendre un autre',
        paras: [
          'Le livreur souffle au troisième palier et pose le matelas contre le mur, le temps de reprendre haleine. L’ancien attend plus haut, plié en deux, prêt à croiser le nouveau dans le tournant. C’est à ce moment précis que l’échange peut mal tourner : si le vieux couchage abrite des insectes, l’escalier entier en profite, et le neuf avec.',
          'Organisez deux trajets séparés. Le matin, le matelas usé descend dans une housse scotchée, sans pause sur les paliers. L’après-midi, le neuf arrive dans son emballage d’usine, que l’on **ouvre seulement une fois dans la chambre**. Entre les deux, passez l’aspirateur sur le sommier, videz le bac dehors et regardez les lattes : c’est la seule fois de l’année où elles sont nues.',
          'Un mot sur la dépense, car remplacer la literie passe pour une solution. Ce n’en est pas une. Les insectes logent aussi dans le cadre, la plinthe et la prise ; ils adopteront le matelas neuf en quelques nuits. Traitez d’abord, achetez ensuite si l’envie demeure. Une [housse intégrale](/blog/housse-anti-punaises-de-lit) protège alors l’investissement et rend le moindre point noir visible.',
        ],
      },
      {
        t: 'Le palier d’en face change de visage chaque semaine',
        paras: [
          'Lundi, deux Espagnoles et leurs valises à roulettes. Vendredi, une famille norvégienne. Vivre en face d’un meublé de tourisme apprend la géographie, et un peu la prudence. Le voyageur n’est pour rien dans l’état du lit qu’on lui loue ; le voisin permanent, lui, partage avec ce lit une cloison de plâtre et un conduit.',
          'Cherchez d’abord un interlocuteur. L’affichage du syndic, la boîte aux lettres ou la gardienne livrent généralement un nom. Présentez-vous avant tout problème, et demandez au loueur **un numéro à appeler en cas de punaises**. La démarche paraît excessive un jour calme ; elle fera gagner une semaine le jour où il y aura quelque chose à dire.',
          'Si des piqûres apparaissent chez vous, évitez de sonner chez les vacanciers : ils repartent demain et n’ont aucun pouvoir. Envoyez vos photos au propriétaire et au syndic le même matin, dans un seul message. Proposez une date commune d’inspection. Le loueur y a un intérêt évident, une chambre signalée publiquement se loue mal. Quant à vous, faites examiner la cloison mitoyenne en premier, prises comprises. Une précision enfin : ne refusez pas de parler aux voyageurs qui vous interrogent dans l’escalier. L’un d’eux a peut-être vu l’insecte avant tout le monde, et son témoignage, avec la date et la chambre, vaut une inspection à lui seul.',
        ],
      },
      {
        t: 'Deux studios, un seul lit : emménager ensemble',
        paras: [
          'L’un arrive de Bastille avec un canapé, l’autre de Pantin avec un sommier et six cartons de livres. On garde le meilleur de chaque vie, on descend le reste. Personne ne pense à demander : « Au fait, tu as déjà eu des punaises ? » La question manque de romantisme. Posée avant le camion, elle évite pourtant la première dispute sérieuse.',
          'Procédez comme pour un inventaire. Chaque meuble conservé reçoit une étiquette et un examen : dessous, dos, trous de vis. Le couchage retenu est celui dont on connaît l’histoire complète, pas forcément le plus beau. Le linge des deux logements passe à 60 °C **avant de se mélanger dans l’armoire commune**.',
          'Et si l’un des deux studios a été touché l’an dernier ? Ce n’est pas rédhibitoire. Demandez la date du second passage, relisez l’attestation, vérifiez que rien n’est réapparu depuis. Sans document, faites inspecter les meubles avant leur départ. Le traitement des punaises de lit d’un studio est une affaire modeste ; celui d’un appartement rempli de deux déménagements l’est moins.',
        ],
      },
      {
        t: 'La mezzanine : un lit en hauteur, des cachettes en dessous',
        paras: [
          'Dans les volumes hauts du Sentier, on a gagné des mètres carrés en ajoutant un plancher. Le lit repose à un mètre cinquante du plafond, sur des planches posées ou vissées. Pour l’insecte, cette plateforme est un sommier géant : chaque joint, chaque équerre, chaque tête de boulon offre un abri à portée du dormeur.',
          'On croit parfois que la hauteur protège. Une punaise grimpe sans peine sur le bois et sur un mur rugueux ; l’échelle ne l’arrête pas. En revanche, elle peine sur une surface très lisse. **Inspectez donc par le dessous**, une lampe en main, depuis la pièce : les points noirs tombent dans les interstices et se voient mieux d’en bas. Pensez au dos des spots encastrés et aux chemins de câble.',
          'Le jour de la visite, retirez les objets rangés autour du matelas : piles de livres, réveil, boîtes. Ne démontez pas le garde-corps, vous disperseriez ce qui s’y trouve. Si le bois est brut, dites-le, car la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) s’y prête bien. Et prévenez si la structure grince : on n’y monte pas à deux. Dernier point, la chaleur s’accumule sous le plafond et l’insecte se développe plus vite entre 21 et 27 °C. Une mezzanine tiède en plein hiver n’offre donc aucun répit : contrôlez-la en janvier comme en juillet.',
        ],
      },
      {
        t: 'Colocataires : une règle écrite avant la première piqûre',
        paras: [
          'Trois chambres, un frigo, un canapé où tout le monde finit la soirée. Les colocations s’organisent pour le ménage et les courses, jamais pour les punaises. Résultat, celui qui les découvre hésite : va-t-on lui demander de payer ? L’accuser d’avoir rapporté ça de vacances ? Trois semaines plus tard, il n’est plus le seul concerné.',
          'Ajoutez deux lignes au tableau de la cuisine. Un, celui qui trouve un insecte prévient les autres dans l’heure, sans excuses à présenter. Deux, **les dépenses se partagent, quelle que soit la chambre d’origine**, en attendant la réponse du bailleur. Cette règle froide protège l’ambiance bien mieux qu’une enquête sur les vacances de chacun.',
          'Pour l’intervention, nous avons besoin d’entrer partout le même matin, y compris chez celui qui « n’a rien ». Nommez une seule personne pour nous répondre au téléphone. Le canapé commun est traité comme un quatrième lit. Ensuite, chacun reste dans sa chambre pendant la période entre les deux rendez-vous : la solidarité ne va pas jusqu’à partager son matelas.',
        ],
      },
      {
        t: 'Quand le salon redevient chambre tous les soirs',
        paras: [
          'Un parent seul, un enfant, un deux-pièces : l’adulte laisse la chambre au petit et déplie le canapé-lit. Le 2e compte 669 familles monoparentales, et cette organisation-là, on la devine derrière bien des fenêtres. Le convertible travaille deux fois plus qu’un lit classique : ouvert, fermé, ouvert, avec des miettes, des plis et un mécanisme qui ne voit jamais la lumière.',
          'Changez une seule habitude. Une fois par semaine, dépliez-le **en plein jour** et laissez-le ouvert le temps d’un café. Passez un doigt dans la gouttière où l’assise rencontre le dossier. Éclairez les articulations. Gardez la literie de nuit dans un sac fermé plutôt que dans le coffre du meuble, sombre et tiède.',
          'Si vous trouvez des traces, ne prenez pas le lit de l’enfant pour lui laisser le salon : l’échange de places étend la zone atteinte aux deux pièces. Vous louez ? La loi du 6 juillet 1989 met le logement exempt de nuisibles à la charge du propriétaire, et le 0806 706 806 renseigne les familles. Notre article sur le [canapé infesté](/blog/punaises-de-lit-canape) détaille les zones à examiner.',
        ],
      },
      {
        t: 'Trois semaines d’absence : ce que vous retrouvez au retour',
        paras: [
          'On ferme les volets fin juillet avec un léger doute, deux boutons, un point sombre sur la taie. On se dit que l’absence arrangera les choses. Au retour, on découvre qu’elle n’a fait que les cacher. Les œufs pondus la veille du départ ont éclos en sept à quinze jours, les larves patientent, et le premier dormeur rentré est attendu.',
          'Avant de partir, accordez dix minutes à la question. Défaites le lit, photographiez les coutures, lavez les draps et **laissez le matelas nu** sous un drap clair. Ce drap devient votre témoin : tout ce qui y apparaît est récent. Ne laissez pas l’appartement à un ami pour l’arrosage des plantes, pas cette fois.',
          'Deux boutons la veille de l’avion ne font pas une urgence ; un insecte vivant dans le lit, si. Dans ce cas, mieux vaut faire venir une société de désinsectisation avant les congés, ou confier les clés à quelqu’un de disponible. Le premier passage peut avoir lieu juste avant votre départ, à condition de dormir de nouveau chez vous avant le second. Expliquez vos dates à l’appel, nous calerons l’intervalle de dix à quinze jours en fonction du retour. Quant à la valise, elle mérite le même soin dans les deux sens. Une fois rentré, videz-la dans la salle d’eau, lavez son contenu et rangez-la vide, fermée, loin du couchage. Dans un studio, le dessus d’un placard de cuisine fait très bien l’affaire.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'De la première photo à la garantie : un traitement des punaises de lit type dans un studio du 2e',
    intro: 'Situation type : un studio avec mezzanine, un jeune locataire arrivé depuis quatre mois, des points noirs sous le plancher du lit.',
    etapes: [
      { t: 'La photo vue d’en bas', x: 'Il éclaire le dessous des planches et envoie trois images par WhatsApp. La forme des taches et une peau vide confirment l’espèce.' },
      { t: 'Le propriétaire dans la boucle', x: 'Le devis gratuit part au bailleur avec les photos. Un studio est facturé dès 290 € TTC, somme connue de tous avant le rendez-vous.' },
      { t: 'Un samedi de rangement', x: 'Vêtements lavés à 60 °C et enfermés, livres descendus du chevet, sol libre sous la mezzanine. L’échelle reste fixée au mur.' },
      { t: 'La première visite', x: 'Le matelas est traité au froid, le plancher suspendu à la vapeur joint après joint. Le voisin de palier a été averti la veille.' },
      { t: 'L’attente active', x: 'Pendant dix à quinze jours, le locataire dort en haut comme d’habitude et note ce qu’il voit. Aucune bombe, aucune poudre.' },
      { t: 'La seconde visite et la suite', x: 'Les éclosions tardives sont traitées, l’attestation est remise. La garantie court alors un an, même si le locataire change de draps ou de décor.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit à Paris 2e : six questions à poser au téléphone',
    intro: 'Dans un quartier où l’on reçoit chaque semaine un prospectus de dépannage, le téléphone reste le meilleur filtre. Notez les réponses, puis comparez.',
    criteres: [
      { t: '« Combien, pour mon studio ? »', x: 'La réponse doit être un nombre, pas une fourchette floue. La nôtre : dès **290 € TTC** pour une pièce ou un T1, le reste sur devis gratuit.' },
      { t: '« Viendrez-vous deux fois ? »', x: 'Dans un traitement des punaises de lit, les œufs échappent en partie à la première visite. Exigez les deux passages compris, écrits noir sur blanc.' },
      { t: '« Qui sera devant ma porte ? »', x: 'Un technicien titulaire du **Certibiocide** si un insecticide professionnel est prévu. Demandez à voir le certificat sur le seuil.' },
      { t: '« Que ferez-vous de ma mezzanine ? »', x: 'Un exterminateur qui connaît son métier parle de joints, de vapeur et de hauteur sous plafond, pas seulement du matelas.' },
      { t: '« Et si mon voisin en a aussi ? »', x: 'Écoutez si l’on vous parle d’inspection, de syndic, de dates rapprochées. Un immeuble serré ne se traite pas en regardant ses pieds.' },
      { t: '« Que me restera-t-il ? »', x: 'Trois choses : une facture détaillée, une attestation, une garantie écrite d’un an. Rangez-les avec votre bail.' },
    ],
  },
  faq: [
    { q: 'Une mezzanine doit-elle être démontée pour traiter les punaises de lit ?', a: 'Non, dans une situation courante elle reste en place. Démonter disperserait les insectes logés dans les joints. Nous travaillons par le dessus et par le dessous, à la vapeur pour les planches et au froid pour le matelas. Libérez simplement l’accès à l’échelle, retirez les objets stockés autour du couchage et signalez toute planche fragile.' },
    { q: 'Je m’installe en couple : comment vérifier les meubles de l’autre ?', a: 'Examinez ensemble chaque meuble rembourré avant le déménagement, chez celui qui le possède. Retournez les assises, éclairez les coutures, ouvrez les tiroirs. Lavez le linge des deux logements à 60 °C avant de le ranger ensemble. S’il y a déjà eu un traitement, demandez l’attestation et la date du second passage pour partir sur de bonnes bases.' },
    { q: 'Des talons en verre ou en plastique sous les pieds du lit servent-ils à quelque chose ?', a: 'Ils aident à surveiller, pas à traiter. Une paroi très lisse gêne la montée des insectes et permet d’en retrouver au fond. Encore faut-il que le lit ne touche ni mur ni rideau et que la couette ne traîne pas au sol. Les punaises déjà installées dans le sommier, elles, ne descendent pas pour autant.' },
    { q: 'Mon livreur a repris l’ancien matelas : ai-je pu contaminer sa camionnette ?', a: 'C’est possible si le matelas était infesté et voyageait nu. Prévenez l’entreprise de livraison sans attendre, elle pourra contrôler le véhicule et les literies transportées ensemble. La prochaine fois, fermez le matelas dans une housse scotchée avant de le sortir de la chambre. Et faites inspecter votre sommier : le neuf vient peut-être d’être posé dessus.' },
    { q: 'Vivre au-dessus d’un restaurant augmente-t-il le risque de punaises ?', a: 'Non, pas pour les punaises de lit. Elles ne mangent ni miettes ni déchets : seul le sang d’un dormeur les nourrit. Une cuisine professionnelle attire plutôt d’autres visiteurs, comme les [cafards](/cafards/paris-2). Si vous voyez un insecte brun près de l’évier, photographiez-le avant de conclure, car le traitement n’est pas du tout le même.' },
    { q: 'Puis-je faire traiter mon studio pendant que je suis au bureau ?', a: 'Oui, dès lors que quelqu’un nous ouvre et que la préparation est terminée. Votre présence reste utile les dix premières minutes, pour montrer où vous avez vu les insectes et de quel côté vous dormez. Si c’est impossible, laissez un plan avec des croix. Nous intervenons également le soir et le week-end, au même tarif.' },
  ],
}
export default plus
