import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75108',
  signes: {
    titre: 'Paris 8e, de l’Europe au parc Monceau : repérer les punaises de lit avant que la chambre soit relouée',
    intro: 'Le personnel d’étage connaît ce coup d’œil : il part du coin gauche de la tête de lit et tourne dans le sens d’une montre. Empruntez-lui sa méthode, et confrontez chaque trouvaille à ces images.',
    items: [
      'Elle se déplace vite pour sa taille, mais jamais en ligne droite. Dans un hôtel du quartier de l’**Europe**, inspectez l’espace entre la moquette et le socle du lit.',
      'Un insecte pâle qui rougit en quelques minutes vient de se nourrir. Si vous le voyez au petit matin, le repas date de cette nuit.',
      'On dirait du sucre glace collé dans une encoche. Regardez sous les patins du lit, là où le bois brut n’a jamais été verni.',
      'Un liseré noir au dos d’une tête de lit fixée par des tasseaux. Près du **parc Monceau**, vérifiez aussi le revers des embrasses de rideaux.',
      'La réaction varie d’un voyageur à l’autre : deux personnes ayant partagé le même lit peuvent repartir l’une marquée, l’autre non.',
      'Un foyer dans l’angle d’un sommier à deux coffres. La jonction entre les coffres est restée plaquée depuis la livraison, personne ne l’avait écartée.',
    ],
  },
  chiffres: {
    titre: 'Neuf chiffres pour situer les punaises de lit dans le 8e, capitale parisienne de la chambre d’hôtel',
    intro: 'Le soir, les bureaux se vident et les hôtels se remplissent. Les données de l’Insee permettent de comparer ces deux mondes à celui, plus discret, des habitants.',
    lignes: [
      { i: 'Chambres d’hôtel au 1er janvier 2026', v: '9 281 chambres, dans 155 hôtels', x: 'Plus d’une chambre d’hôtel pour deux résidences principales. Une valise ouverte sur un lit y est une scène quotidienne.' },
      { i: 'Dont quatre et cinq étoiles', v: '3 607 et 3 853 chambres', x: 'Des chambres épaisses, tapissées, capitonnées. Le contrôle visuel y demande plus de minutes que dans une chambre nue.' },
      { i: 'Résidences principales', v: '17 358, contre 28 581 en 1968', x: 'Plus de onze mille foyers permanents ont disparu du décompte. Un immeuble entier peut ne compter que deux dormeurs.' },
      { i: 'Logements de cinq pièces ou plus', v: '4 340, soit 25,0 %', x: 'Une résidence principale sur quatre. Là, on ne demande pas « faut-il tout traiter », mais « par où commencer ».' },
      { i: 'Couples avec enfants', v: '3 691, soit 21,3 % des ménages', x: 'Plus d’un ménage sur cinq : anniversaires, vacances, gardes, chaque événement fait changer quelqu’un de lit.' },
      { i: 'Ménages logés gratuitement', v: '1 643, soit 9,5 %', x: 'Presque un sur dix. Quand il n’y a pas de bail, un accord écrit sur la dépense évite les malentendus.' },
      { i: 'Ancienneté moyenne des locataires', v: '7,9 ans', x: 'Contre 18,3 ans pour les propriétaires. L’occupant d’en face a sans doute changé deux fois depuis votre arrivée.' },
      { i: 'Logements vacants', v: '3 722, contre 2 874 en 2012', x: 'La hausse est régulière. Des étages sans lumière séparent parfois un signalement de son origine.' },
      { i: 'Logements achevés avant 1919', v: '11 364, soit 65,7 %', x: 'Escalier noble, escalier de service, couloirs doubles : la circulation des objets compte plus que l’épaisseur des murs.' },
    ],
    note: 'Insee, recensement de la population 2023, et parc des hébergements au 1er janvier 2026. Une capacité hôtelière n’indique ni défaut d’entretien ni présence d’insectes. La fréquence réelle des infestations en France est présentée, avec ses limites, dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Hôtel, studio de semaine, sept-pièces : le traitement des punaises de lit par type de séjour dans le 8e',
    intro: 'Ici, la durée du séjour en dit plus que l’adresse. Du lit d’une nuit au lit de toute une vie, voici où l’insecte se place et comment nous répondons.',
    lignes: [
      { l: 'Chambre d’hôtel près de Saint-Lazare', risque: 'Sommier à coffres jumelés, socle, patins', methode: '**Neige carbonique**, puis visite des chambres qui l’encadrent', preparer: 'Laisser les deux coffres côte à côte, sans les séparer' },
      { l: 'Studio occupé du mardi au jeudi', risque: 'Lit bas, valise cabine, housses de costume', methode: '**Cryogénie** du couchage, vapeur au pied de la penderie', preparer: 'Prévoir votre présence les nuits qui suivent la visite' },
      { l: 'Grand appartement au parc Monceau', risque: 'Chambre d’enfant, lit de nuit du personnel', methode: 'Froid sur les lits atteints, inspection de tous les autres', preparer: 'Réunir ceux qui y dorment ou y travaillent' },
      { l: 'Chambres de service réunies en un logement', risque: 'Anciennes cloisons, seuils, double plinthe', methode: '**Vapeur sèche** dans les raccords, froid sur la literie', preparer: 'Indiquer où se trouvaient les portes d’origine' },
      { l: 'Local de repos dans des bureaux', risque: 'Lit pliant, canapé, vestiaire', methode: 'Protocole **mixte**, en dehors des heures de travail', preparer: 'Lister les agents qui utilisent la pièce' },
      { l: 'Résidence hôtelière à la semaine', risque: 'Convertible, chaise rembourrée, réserve de linge', methode: 'Froid sur les assises et la literie', preparer: 'Donner les dates d’entrée des trois derniers clients' },
    ],
    fin: 'Pour un studio de semaine ou un T1, nous proposons le traitement des punaises de lit dès 290 € TTC, deux passages compris. Un hôtel ou un grand appartement reçoit un devis gratuit, bâti sur un plan et des photos. Nos repères de calcul figurent sur la page [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Paris 8e, guide contre les punaises de lit pour ceux qui dorment une nuit, trois nuits ou toute l’année',
    intro: 'Un veilleur, une navetteuse, une famille en attente de travaux, un directeur d’hôtel : ils partagent un code postal et pas grand-chose d’autre. Chacun trouvera ici sa page.',
    blocs: [
      {
        t: 'Du mardi au jeudi : le petit logement de ceux qui travaillent à Paris',
        paras: [
          'Le train de Caen arrive à Saint-Lazare à 8 h 12. Trois jours de réunions, deux nuits dans un studio du quartier de l’Europe, puis retour en famille. Ce logement-là est peu meublé, peu regardé, toujours en ordre. On y dort comme à l’hôtel, sans personne pour changer les draps à notre place. Au bout de six mois, on ne sait plus quand le matelas a été vu nu.',
          'Fixez un rendez-vous avec votre lit : **le premier mardi du mois**, avant de poser la valise. Soulevez un angle, regardez le mur, repartez. Le vendredi, le sac de linge sale rentre fermé dans la maison familiale et se vide dans la machine. Votre conjoint et vos enfants n’ont pas à payer le prix d’un studio mal surveillé.',
          'Une particularité joue contre vous. Les punaises se nourrissent quand vous êtes là et patientent quand vous partez. Trois nuits de piqûres, quatre de répit : on accuse le stress du travail. Tenez le compte sur deux semaines. Si le traitement est décidé, organisez vos absences autour des deux dates et essayez de dormir sur place entre elles. Un logement laissé vide pendant l’intervalle retarde le retour des larves vers la zone traitée.',
        ],
      },
      {
        t: 'Vivre à l’hôtel pendant six semaines de travaux ou de sinistre',
        paras: [
          'Un dégât des eaux, un appartement à refaire, et l’assurance vous loge dans une résidence. La chambre devient un domicile : vêtements dans les tiroirs, jouets sous le lit, provisions sur le bureau. On n’a plus les réflexes du voyageur et pas encore ceux de l’habitant. C’est l’entre-deux dont profite un insecte.',
          'Le premier soir, faites l’inspection complète, avant de défaire les bagages. Ensuite, réservez un tiroir fermé au linge propre et gardez les valises debout dans la salle d’eau. **Une fois par semaine, videz le dessous du lit**, où tout finit par glisser. Si la direction change votre chambre, traitez ce déménagement de vingt mètres comme un vrai : contrôle de la nouvelle pièce, linge lavé.',
          'Le moment délicat est le retour. L’appartement sent la peinture, les matelas sont neufs, chacun est pressé. Gardez trois jours de discipline supplémentaire : on lave tout à 60 °C, on aspire les valises, on les range loin des chambres. Si vous avez vu un insecte pendant le séjour, dites-le à l’assureur et à l’hôtelier par écrit. Notre article [punaises à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) détaille les pièces à conserver.',
        ],
      },
      {
        t: 'Cent vingt chambres, un signalement : lesquelles ouvrir en premier ?',
        paras: [
          'Tout contrôler le jour d’une plainte est impossible, ne rien contrôler est imprudent. Entre les deux, il existe un ordre logique. Dessinez une croix sur le plan : la chambre signalée au centre, celles de gauche et de droite, celle du dessus, celle du dessous. **Ces cinq chambres passent avant toutes les autres.** Ajoutez celle qui se trouve de l’autre côté du couloir si une gaine traverse.',
          'Élargissez ensuite par les habitudes. Dans quelle chambre le client a-t-il été relogé ? Où a circulé le lit bébé ? Quel chariot dessert cette aile ? Une chambre éloignée mais reliée par un objet mérite l’inspection davantage qu’une voisine sans contact. La [détection canine](/blog/detection-canine-punaises-de-lit), sur devis, prend le relais quand le doute porte sur un étage complet.',
          'Consignez tout sur une feuille unique : date, numéro, constat, initiales. Au troisième incident, cette feuille parle. Elle montre une aile, une saison, un fournisseur de literie, ou au contraire l’absence de lien. Le traitement des punaises de lit devient alors une dépense ciblée. Les établissements qui veulent installer ce suivi dans la durée peuvent consulter [nos contrats](/professionnels).',
        ],
      },
      {
        t: 'Le lit de repos dans un immeuble où personne n’habite',
        paras: [
          'À minuit, un immeuble de bureaux du 8e contient encore deux vigiles, un technicien d’astreinte et un canapé. On s’allonge une heure entre deux rondes, sur un lit pliant qui appartient à l’entreprise, à personne et à tous. On répète qu’une punaise ne s’installe pas dans un bureau, faute de dormeur. Ici, le dormeur existe. Il a simplement un badge.',
          'Cette pièce doit être traitée comme une chambre. Un matelas sous housse intégrale, **un drap individuel que chacun remporte**, un casier par agent. Pas de couverture commune roulée au fond du placard. Le responsable du site inspecte le couchage une fois par mois et affiche la date sur la porte, comme pour un extincteur.',
          'Si un agent signale un insecte, évitez la rumeur qui remonte les étages avant l’ascenseur. Informez l’équipe concernée, isolez la pièce, faites intervenir un soir ou un week-end : il n’y a pas de majoration chez nous à ces horaires. Un même vigile travaille parfois sur plusieurs sites. Demandez-lui, sans insister, s’il a remarqué quelque chose ailleurs. Son employeur doit être prévenu en même temps que l’occupant des lieux. Quant au canapé du hall, celui des visiteurs, il ne sert pas à dormir : un regard sous les coussins suffit, sans le retirer.',
        ],
      },
      {
        t: 'Trois chambres de service réunies : un studio aux coutures invisibles',
        paras: [
          'Au septième, on a acheté une chambre, puis sa voisine, puis la suivante. Un architecte a ouvert les murs, une cuisine est apparue, et l’ensemble forme un joli logement mansardé. Sous l’enduit, les anciennes limites demeurent. Le plancher change de niveau de deux centimètres, une plinthe en cache une autre, un seuil de porte dort sous le parquet flottant.',
          'Quand des punaises apparaissent, ces raccords deviennent des avenues. L’insecte circule sous le sol flottant et ressort à trois mètres de l’endroit traité. **Retrouvez les photos du chantier**, ou l’ancien plan de l’étage. Marquez d’un ruban l’emplacement des cloisons supprimées. Cette demi-heure de mémoire vaut une journée de recherche.',
          'Pensez également aux chambres restées indépendantes de l’autre côté du couloir. Elles appartiennent à d’autres propriétaires et vivent à un autre rythme. Un mot sous la porte, avec vos coordonnées et la date de l’intervention, suffit à ouvrir la discussion. À l’inspection, nous demandons à voir les seuils et les niches. La vapeur sèche y trouve son usage, l’insecticide restant réservé aux fentes que rien d’autre n’atteint.',
        ],
      },
      {
        t: 'Un box, un garde-meuble, un canapé qui attend depuis deux ans',
        paras: [
          'Entre un appartement trop petit et un héritage trop grand, le garde-meuble rend service. On y empile un canapé, trois matelas, des tapis, puis l’on ferme le volet métallique. Une punaise enfermée là sans repas ne vivra pas indéfiniment. Mais elle peut tenir des mois, et rien ne vous assure que le box voisin n’a pas reçu un sommier la semaine dernière.',
          'À l’entrée, chaque pièce textile part sous une housse épaisse, fermée au ruban, avec sa date. À la sortie, ne la livrez pas directement dans la chambre. Ouvrez-la dans une entrée vide, à la lumière du jour. **Des mues sèches et des taches anciennes** ne prouvent pas une infestation active ; elles justifient un examen avant l’installation.',
          'La question se pose surtout au moment de meubler une location. Le canapé stocké semble gratuit. S’il apporte des insectes, il devient le plus cher de Paris. Comparez honnêtement son état, le coût du transport et celui d’un traitement. Un meuble en bois sorti du même box pose moins de problèmes : tiroirs ouverts, lampe rasante, un coup d’aspirateur dans les rails, et il peut entrer. Si vous videz le box pour de bon, faites-le un jour sec, camion fermé, sans mélanger vos affaires avec celles d’un autre chargement. Et gardez une photo de chaque pièce à la sortie : elle montrera, au besoin, dans quel état le meuble est arrivé chez vous.',
        ],
      },
      {
        t: 'Nounou de nuit, professeur, grands-parents : le carnet de la maison',
        paras: [
          'Dans un grand appartement familial du Faubourg-du-Roule, huit ou neuf personnes peuvent passer en une semaine. L’une garde les enfants jusqu’au matin, l’autre donne une leçon assise sur le lit de l’aîné, une troisième repasse dans la lingerie où se trouve un divan. Les parents connaissent chacun d’eux. Ils ne connaissent pas l’ensemble des couchages utilisés.',
          'Un carnet dans la cuisine règle la question. On y inscrit les absences, les fièvres, les livraisons, et une ligne pour les lits : **qui a dormi, dans quelle pièce**. Personne ne se sent surveillé, puisque la page sert à tout. Le jour où la petite dernière montre son coude, on lit la semaine passée au lieu d’interroger la nourrice à la porte.',
          'S’il faut traiter, réunissez tout le monde cinq minutes. Expliquez que la propreté n’est pas en cause, que l’insecte est venu avec un bagage ou un meuble, et que chacun peut vérifier son propre lit. Proposez votre aide à ceux qui en ont besoin. Un employeur qui traite son appartement et laisse la nounou découvrir seule des punaises chez elle prépare la prochaine visite de la société de désinsectisation.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Paris 8e : la chronologie type d’un hôtel qui ne ferme pas',
    intro: 'Exemple type : un établissement du quartier de l’Europe, soixante chambres. Une femme de chambre remarque un liseré noir derrière une tête de lit, sans qu’aucun client se soit plaint.',
    etapes: [
      { t: 'L’alerte interne', x: 'Elle photographie, ferme la porte et prévient la gouvernante. La chambre sort de la vente avant midi, draps laissés dans un sac noué.' },
      { t: 'L’échange avec nous', x: 'Photo sur WhatsApp, plan de l’étage, nombre de chambres mitoyennes. Le devis gratuit suit, le prix est validé avant tout déplacement.' },
      { t: 'Le périmètre', x: 'La direction bloque les chambres voisines quelques heures. L’équipe reçoit une consigne d’une phrase, sans détail inutile.' },
      { t: 'La première intervention', x: 'Tête de lit, sommier, socle : froid sur tout ce qui est textile, vapeur au bord de la moquette. Quatre chambres sont vérifiées.' },
      { t: 'Le contrôle programmé', x: 'Dix à quinze jours plus tard, mêmes gestes, mêmes numéros. Les larves écloses dans l’intervalle sont éliminées.' },
      { t: 'Le dossier de l’année', x: 'Attestation, plan annoté, garantie d’un an. La femme de chambre qui a vu le liseré montre l’endroit à ses collègues.' },
    ],
  },
  choisir: {
    titre: 'Entreprise anti-punaises de lit dans le 8e : la grille d’évaluation en six points',
    intro: 'Un acheteur d’hôtel note ses fournisseurs. Un particulier peut faire de même. Attribuez un point par réponse satisfaisante, et ne descendez pas sous cinq.',
    criteres: [
      { t: 'Clarté du tarif', x: 'Un point si le prix est connu avant la visite. Référence : **290 € TTC** chez nous pour un studio ou un T1, devis gratuit au-delà.' },
      { t: 'Qualification des personnes', x: 'Un point si le **Certibiocide** est présenté spontanément. Un exterminateur de métier l’a dans sa sacoche.' },
      { t: 'Souplesse des horaires', x: 'Un point pour une intervention possible le soir, le samedi ou le dimanche, sans hausse de prix.' },
      { t: 'Logique du périmètre', x: 'Un point si l’on vous explique quelles chambres seront ouvertes et pourquoi. Tout traiter sans raison n’est pas de la prudence.' },
      { t: 'Continuité', x: 'Un point si le second rendez-vous est compris et daté. Demandez que les notes du premier soient relues avant le retour.' },
      { t: 'Preuves remises', x: 'Un point pour l’attestation et la garantie d’un an, écrites. Elles vous serviront face à un client, un assureur ou un locataire.' },
    ],
  },
  faq: [
    { q: 'Mon studio n’est occupé que trois nuits par semaine : le traitement marche-t-il ?', a: 'Oui, à condition d’en tenir compte. Les punaises sortent en présence d’un dormeur, et l’idéal est donc de passer quelques nuits sur place entre les deux visites. Donnez-nous votre calendrier dès l’appel. Nous choisirons des dates qui encadrent vos séjours. Pensez aussi à contrôler le lit de votre résidence principale, relié au studio par votre valise.' },
    { q: 'L’assurance habitation prend-elle en charge les punaises de lit ?', a: 'Cela dépend du contrat, et rien n’est automatique. Relisez les garanties d’assistance et posez la question par écrit, avec le devis. En location, le propriétaire reste tenu de fournir un logement exempt de nuisibles. Un traitement des punaises de lit laisse trois documents à conserver, le devis, la facture et l’attestation : on vous les demandera pour tout remboursement éventuel.' },
    { q: 'Combien de chambres contrôler autour d’une chambre d’hôtel infestée ?', a: 'Commencez par quatre : celles de gauche et de droite, celle du dessus, celle du dessous. Ajoutez toute chambre où le client a été relogé et celles qui ont reçu le même lit d’appoint. Si une deuxième chambre se révèle atteinte, le périmètre recommence autour d’elle. Au-delà, une détection canine sur devis peut faire gagner du temps.' },
    { q: 'Un meuble resté deux ans au garde-meuble est-il forcément sain ?', a: 'Un adulte ne tient que quelques mois sans se nourrir, un si long séjour joue donc en votre faveur. Le doute vient des box voisins et des transports récents. Examinez les coutures et le dessous avant de l’installer dans une chambre. En présence d’insectes vivants, laissez-le emballé et envoyez-nous une photo avant de le déplacer.' },
    { q: 'Faut-il prévenir les entreprises qui partagent nos bureaux ?', a: 'Prévenez le gestionnaire de l’immeuble et les équipes qui utilisent la pièce concernée. Les autres occupants n’ont pas à recevoir une alerte générale tant que l’inspection n’a rien montré. Un message factuel, avec la date de passage, coupe court aux rumeurs. Notre guide sur les [punaises au travail](/blog/punaises-de-lit-au-travail) propose un déroulé pour l’employeur.' },
    { q: 'Que faire si je trouve une punaise dans ma chambre avant un rendez-vous important ?', a: 'Isolez la tenue dont vous avez besoin, passez-la au sèche-linge chaud ou au pressing, et rangez-la dans une housse propre hors de la chambre. Photographiez l’insecte, puis partez à votre rendez-vous. Rien ne se joue en une heure. Traitez ensuite l’appel comme une urgence : au 07 68 07 72 19, le diagnostic sur photo se fait à distance.' },
  ],
}
export default plus
