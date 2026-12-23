import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75105',
  signes: {
    titre: 'Quartier latin : six photos pour reconnaître les punaises de lit avant la prochaine nuit blanche',
    intro: 'Un écran d’ordinateur éclaire mal un sommier. Prenez la lampe de bureau, posez-la au sol, à plat, faisceau vers le lit : les reliefs apparaissent. Puis comparez avec ce qui suit.',
    items: [
      'Un ovale brun de 5 à 7 mm, avec six pattes et deux antennes courtes. Dans une chambre proche de la **Sorbonne**, commencez par l’angle où le lit rejoint le bureau.',
      'De 1,5 à 4,5 mm selon l’âge. La plus jeune passe pour une poussière, jusqu’au moment où elle change de direction.',
      'Ils tiennent dans la spirale d’un cahier ou le pas d’une vis. Autour de la **rue Mouffetard**, regardez le chant des lattes et le bas des portes de placard.',
      'On les prend pour des bavures de stylo. Frottées avec un mouchoir humide, elles virent au brun, alors qu’une encre sèche ne bouge guère.',
      'Trois boutons sur une ligne ne signent rien : la peau a son propre dessin. Une série qui grandit chaque matin mérite, elle, une vraie recherche.',
      'Le dessous d’un clic-clac étudiant, ouvert après des mois. Mues, taches et insectes sont restés dans la charnière, là où la housse ne descend pas.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Paris 5e : un arrondissement étudiant raconté par dix lignes de l’Insee',
    intro: 'Ce territoire renouvelle une partie de ses dormeurs à chaque rentrée. Les chiffres du recensement permettent de le mesurer sans caricature, car le 5e est aussi un quartier de très longs séjours.',
    lignes: [
      { i: 'Habitants de 15 à 24 ans', v: '11 739, soit 21,2 %', x: 'Plus d’un habitant sur cinq. Premier logement, premier contrat, et personne pour dire à quoi ressemble une punaise.' },
      { i: 'Logements d’une pièce', v: '9 130, soit 29,1 %', x: 'La part la plus grande revient presque au studio. On y dort à portée de main de tout ce que l’on possède.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '5 639, soit 18,0 %', x: 'Des emménagements groupés vers la fin de l’été : un contrôle avant la rentrée vaut mieux qu’une découverte en novembre.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '12 456, soit 39,7 %', x: 'L’autre visage du quartier. Ces habitants gardent des meubles de plusieurs époques, à examiner sans les malmener.' },
      { i: 'Personnes vivant seules', v: '18 960, soit 59,9 % des ménages', x: 'Six ménages sur dix. Le doute se partage mal quand on est seul : une photo envoyée rompt le tête-à-tête.' },
      { i: 'Ménages sans lien de famille', v: '1 186, soit 3,7 %', x: 'Colocations et amis sous le même toit, avec un canapé commun qui voit passer plus de monde que les lits.' },
      { i: 'Logements achevés avant 1919', v: '18 101, soit 57,8 %', x: 'Moins qu’on ne l’imagine en regardant les façades. Un peu plus de quatre logements sur dix sont donc plus récents.' },
      { i: 'Logements achevés de 1946 à 1990', v: '4 011, puis 3 510', x: 'Béton, gaines droites, dalles minces : l’insecte y voyage à la verticale plutôt que dans le plancher.' },
      { i: 'Résidences secondaires et occasionnelles', v: '5 808, contre 4 277 en 2012', x: 'Une progression nette en onze ans. Une chambre louée à l’année universitaire y figure à côté d’un pied-à-terre.' },
      { i: 'Hôtels au 1er janvier 2026', v: '83 hôtels, 3 091 chambres', x: 'Moins de quarante chambres par établissement en moyenne : une taille où l’on peut suivre l’histoire de chaque matelas.' },
    ],
    note: 'Ces lignes sont tirées du recensement 2023 et du fichier des hébergements touristiques au 1er janvier 2026, tous deux publiés par l’Insee. Elles ne contiennent aucun décompte de punaises. Vous cherchez des données d’infestation ? Elles sont dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026), avec leurs sources.',
  },
  logements: {
    titre: 'Du neuf mètres carrés au grand appartement : quel traitement des punaises de lit dans le 5e',
    intro: 'Un même palier peut réunir une chambre d’étudiante et un cinq-pièces rempli de livres. La méthode s’ajuste, la rigueur reste la même.',
    lignes: [
      { l: 'Chambre sans douche, dernier étage', risque: 'Lit d’une place, lavabo encastré, cloison du couloir', methode: '**Neige carbonique** sur le lit, vapeur au pied des murs', preparer: 'Sortir seulement les livres du chevet, garder le reste' },
      { l: 'Studio meublé près de Jussieu', risque: 'Clic-clac, étagère métallique, sac à dos', methode: 'Cryogénie du mécanisme ouvert et des coussins', preparer: 'Prévenir le bailleur, laver la housse à 60 °C' },
      { l: 'Appartement tapissé de livres, Saint-Victor', risque: 'Lit adossé aux rayonnages, fauteuil de lecture', methode: 'Froid sur les tissus, inspection des montants', preparer: 'Ne pas vider toute la bibliothèque avant notre avis' },
      { l: 'Colocation dans un immeuble d’après 1946', risque: 'Chambres identiques, gaine commune, salon', methode: 'Protocole **mixte**, chambres traitées à la suite', preparer: 'Afficher la date sur le frigo, un sac par colocataire' },
      { l: 'Logement d’un chercheur de passage', risque: 'Valises, tente, sac de couchage, canapé', methode: 'Froid sur le couchage et le matériel fragile', preparer: 'Regrouper le matériel de terrain dans une seule pièce' },
      { l: 'Appartement traversant sur les quais', risque: 'Chambre des parents, lit d’appoint, rideaux longs', methode: '**Vapeur sèche** pour le bois, froid pour les étoffes', preparer: 'Relever les rideaux, dégager les têtes de lit' },
    ],
    fin: 'Chambre, studio, T1 : le traitement des punaises de lit y commence à 290 € TTC, avec deux passages compris. Si l’étudiant loue, transmettez le devis gratuit au propriétaire, c’est lui que la loi désigne. Les surfaces plus grandes sont chiffrées sur photos ; voyez la page [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Étudier, enseigner, habiter : le guide du 5e quand les punaises de lit s’invitent',
    intro: 'Le Quartier latin a ses saisons : l’installation de septembre, les partiels de janvier, le grand départ de juin. L’insecte profite des trois. Voici comment lui compliquer l’année.',
    blocs: [
      {
        t: 'Votre fille étudie à Paris, vous êtes à Clermont, elle appelle un dimanche soir',
        paras: [
          'Elle a des boutons sur le bras et vient de lire vingt forums. Vous entendez la panique avant les mots. À quatre cents kilomètres, vous ne pouvez pas soulever le matelas, mais vous pouvez ralentir le film. Demandez-lui d’abord trois choses : une photo des boutons, une des coutures, une de la chambre entière. **Pas de diagnostic au téléphone, des images.**',
          'Dites-lui ensuite ce qu’il ne faut pas faire ce soir. Ne pas acheter de [fumigène](/blog/fumigene-punaises-de-lit), ne pas dormir chez une amie, ne pas jeter la couette. Elle peut laver ses draps, tirer le lit de dix centimètres et reprendre une nuit presque correcte. Aucune maladie transmise par la punaise de lit n’est connue, l’Anses le rappelle : cette information, dite calmement, vaut un somnifère.',
          'Le lundi, partagez-vous les tâches. Elle écrit au propriétaire, vous relisez le courrier. Elle nous envoie les photos, vous recevez le devis en copie. L’envie de la rapatrier est grande : si elle rentre, son sac passe directement à la machine, à 60 °C, et elle repart avant le premier rendez-vous. Une chambre d’enfance à trois heures de train ne doit pas devenir un second chantier.',
        ],
      },
      {
        t: 'Neuf mètres carrés, un lavabo : tenir entre les deux passages',
        paras: [
          'Les conseils habituels supposent un appartement. « Isolez le linge dans une autre pièce. » Laquelle ? Dans une chambre sous les toits, la chaise sert de table de nuit et le rebord de fenêtre de garde-manger. Il faut donc penser en **hauteur et en contenants**, puisque la surface manque.',
          'Prenez trois grands sacs à fermeture. Le premier contient les vêtements propres et reste accroché au mur, loin du lit. Le deuxième reçoit chaque soir ce que vous venez de porter. Le troisième attend la laverie. Fermez-les vraiment, même pour dix minutes. Vos chaussures dorment sur le rebord extérieur ou dans le lavabo, et le sac de cours pend à la poignée.',
          'Restez dans votre lit pendant les dix à quinze jours d’intervalle. C’est désagréable à lire, et indispensable : un dormeur en place attire les larves sorties des [derniers œufs](/blog/oeufs-punaises-de-lit-reconnaitre-eliminer) vers la zone déjà traitée. Aller camper chez un voisin de couloir les pousserait à sa porte. Avertissez-le simplement, et demandez-lui de regarder ses plinthes du côté commun. Les toilettes et la douche du palier, elles, ne posent pas de problème : personne n’y dort.',
        ],
      },
      {
        t: 'Une bibliothèque au-dessus de l’oreiller : que faire des livres ?',
        paras: [
          'Dans le 5e, certains appartements tiennent debout grâce aux livres. On en trouve autour du lit, sous le lit, parfois à la place de la table de nuit. La crainte arrive vite : faut-il tout emballer, tout congeler, tout jeter ? Non. La punaise ne mange ni papier ni colle. Elle s’intéresse aux rayonnages **quand ils touchent l’endroit où l’on dort**.',
          'Partez du chevet et avancez par cercles. Les dix volumes les plus proches se feuillettent au-dessus d’une feuille blanche, dos écarté, tranche vers le bas. Regardez ensuite l’étagère elle-même : trous de taquets, fond agrafé, espace entre le meuble et le mur. Si ce premier cercle est propre, le reste de la bibliothèque a toutes les chances de l’être. Inutile de déménager mille volumes.',
          'Pour un livre douteux, le congélateur à −20 °C, pendant 72 heures au moins, dans un sac fermé, fait l’affaire. Laissez-le revenir à température avant d’ouvrir, à cause de la condensation. Un ouvrage ancien se signale au technicien plutôt que de finir entre deux paquets de petits pois. La vapeur est exclue sur le papier, et nous n’y pulvérisons aucun insecticide.',
        ],
      },
      {
        t: 'Rentrer du terrain avec un sac de couchage et des échantillons',
        paras: [
          'Fouille, mission, colloque, semaine de botanique : enseignants et chercheurs reviennent avec un matériel qui a dormi partout. Un sac de couchage passé par trois refuges, une tente pliée humide, une sacoche posée au pied de lits inconnus. On range tout sous le sommier, « pour la prochaine fois ». C’est exactement la distance que l’insecte apprécie.',
          'Créez un **sas de retour**. Une bâche dans l’entrée, une bassine, une lampe frontale. Les textiles vont au lavage selon l’étiquette, le duvet au congélateur s’il y tient ou au sèche-linge s’il le supporte. Les coutures du sac à dos, les passants et le compartiment du bas se brossent au-dessus de la bâche. Rangez ensuite l’ensemble dans une caisse à couvercle, ailleurs que dans la chambre.',
          'Notez dans votre carnet de mission les nuits où vous avez été piqué. Si des taches apparaissent chez vous un mois plus tard, cette page dira si l’origine est plausible. Et prévenez vos compagnons de voyage, ils ont partagé les mêmes chambres. Notre article sur les [vêtements à traiter](/blog/traiter-vetements-punaises-de-lit) indique que faire des matières techniques qui craignent la chaleur. Dernière précaution : ne prêtez pas ce duvet à un étudiant qui part à son tour, tant qu’il n’a pas été traité. Le matériel collectif d’un laboratoire mérite d’ailleurs la même règle, écrite sur la porte de l’armoire où on le range.',
        ],
      },
      {
        t: 'Partiels dans huit jours, plus moyen de fermer l’œil',
        paras: [
          'Le manque de sommeil ne vient pas toujours des piqûres. Il vient de la lampe rallumée toutes les heures, du drap inspecté à trois heures du matin, de l’impression que quelque chose marche sur la jambe. À l’approche d’un examen, cette vigilance épuise plus sûrement que l’insecte. Fixez-lui des horaires : **une inspection le soir, une le matin, rien entre les deux**.',
          'Pour la soirée, un protocole court. Douche, pyjama propre sorti du sac fermé, draps clairs tendus, lit qui ne touche ni mur ni bureau. Cinq minutes de lampe sur les coutures. Ce que vous trouvez est photographié, puis vous éteignez. Révisez ailleurs que sur le lit, où miettes et surligneurs brouillent les [traces sur le drap](/blog/taches-noires-draps-punaises-de-lit).',
          'Prévenez aussi votre entourage universitaire si la fatigue devient lourde, le service de santé étudiante peut entendre cette raison. De notre côté, une demande d’urgence à la veille d’épreuves se comprend très bien : dites votre calendrier dès l’appel. Le traitement des punaises de lit d’une petite chambre laisse la soirée libre, et vous pourrez dormir sur place après une cryogénie.',
        ],
      },
      {
        t: 'Juin, la remise des clés : ne léguez rien au suivant',
        paras: [
          'Le bail s’achève, l’état des lieux est à neuf heures, et vous avez vu un insecte la semaine dernière. La tentation du silence est forte. Elle coûte cher : le locataire suivant découvrira le problème en quelques nuits, le bailleur consultera les dates, et votre dépôt de garantie deviendra un sujet de conversation. Déclarer tôt, par écrit, vous protège mieux que se taire.',
          'Ne laissez pas non plus vos meubles « pour rendre service ». Un matelas, un pouf, une étagère en aggloméré abandonnés dans la chambre transmettent tout ce qu’ils contiennent. Emportez ce qui est sain, faites enlever le reste sous emballage, et **photographiez la pièce vide, plinthes comprises**. Ces images datées sont votre reçu.',
          'Côté propriétaire, l’été offre une fenêtre idéale. Entre deux locataires, la chambre est vide et l’on accède à tout. Mais un logement sans dormeur cache aussi mieux les insectes, qui attendent. Faites inspecter avant de repeindre, pas après : une couche de peinture fraîche bouche la vue sans boucher la fissure. L’attestation, remise au nouvel arrivant, ouvre le bail sur une note de confiance.',
        ],
      },
      {
        t: 'Tout le 5e n’a pas des poutres : les immeubles d’après 1946',
        paras: [
          'On parle toujours des vieux murs. Pourtant 4 011 résidences principales de l’arrondissement datent des années 1946 à 1970, et 3 510 de la période suivante. Ici, pas de lambris ni de parquet cloué : une dalle, des cloisons légères, une gaine qui dessert six étages au même endroit. L’insecte trouve moins de fentes, mais de **vraies lignes droites**.',
          'Regardez donc à d’autres hauteurs. Le passage des tuyaux sous l’évier, la trappe de visite, le pied du radiateur, la jonction entre le lino et le mur. Si deux logements superposés signalent des piqûres, la colonne qui les relie est à examiner en premier. Notez les étages plutôt que les noms et transmettez cette liste au gestionnaire.',
          'L’avantage de ce bâti, c’est qu’il se traite avec méthode. Les surfaces sont lisses, les plinthes accessibles, les appartements se ressemblent d’un niveau à l’autre. Un exterminateur habitué repère vite les points communs. Pour savoir ce qu’il cherche, parcourez [où se cachent les punaises de lit](/blog/ou-se-cachent-les-punaises-de-lit), puis refaites le tour de votre propre chambre avec ces repères en tête. Un détail aide encore : dans une pièce rectangulaire, la tête de lit finit en général contre la même cloison d’un étage à l’autre. Si votre voisin du dessous dort au même endroit que vous, vos deux enquêtes gagnent à être menées ensemble.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans une chambre du 5e : le déroulement type, semaine après semaine',
    intro: 'Situation type : une étudiante en droit, une chambre au sixième, un propriétaire qui habite en province. Premier indice un jeudi, partiel le mercredi suivant.',
    etapes: [
      { t: 'Jeudi, l’indice', x: 'Une peau vide au bord de la latte. Photo, message WhatsApp, réponse sur l’espèce. Elle garde l’échantillon sous un ruban adhésif.' },
      { t: 'Vendredi, le courrier', x: 'Lettre au propriétaire avec images et devis gratuit joint : 290 € TTC, le tarif de départ pour une chambre. Copie aux parents.' },
      { t: 'Le week-end, la préparation', x: 'Un aller à la laverie pour le linge à 60 °C, trois sacs fermés, le bureau dégagé. Les livres restent où ils sont.' },
      { t: 'Premier passage', x: 'Le lit est démonté, traité au froid, puis la cloison du couloir passe à la vapeur. Le voisin accepte que l’on regarde chez lui.' },
      { t: 'Second passage', x: 'Dix à quinze jours après. Les épreuves sont finies, les œufs restants ont éclos, les jeunes larves sont traitées à leur tour.' },
      { t: 'Jusqu’à la fin du bail', x: 'L’attestation est envoyée au propriétaire. La garantie d’un an dépasse la durée d’une année universitaire : elle porte sur la chambre traitée.' },
    ],
  },
  choisir: {
    titre: 'Paris 5e : choisir une société de désinsectisation contre les punaises de lit avec un budget serré',
    intro: 'Quand on compte ses dépenses, le devis le plus court est tentant. Lisez-le jusqu’en bas avant de décider, et cherchez ces six éléments.',
    criteres: [
      { t: 'Le total, toutes taxes', x: 'Un montant hors taxes surprend au paiement. Le nôtre est annoncé TTC : dès **290 €** pour une chambre, un studio ou un T1.' },
      { t: 'Le contenu du total', x: 'Déplacement, second passage, attestation : demandez ce qui n’y est pas. Chez nous, soirs et week-ends n’ajoutent aucune majoration.' },
      { t: 'Une pièce adressée au bailleur', x: 'Le devis doit pouvoir être établi à son nom ou lui être transmis tel quel, avec une description claire des constats.' },
      { t: 'La qualification', x: 'L’usage professionnel d’insecticides exige un **Certibiocide**. Ce contrôle vous prend une minute et élimine bien des improvisations.' },
      { t: 'Des consignes adaptées au lieu', x: 'Une liste qui demande de vider « la pièce voisine » dans une chambre unique n’a pas été écrite pour vous. Réclamez mieux.' },
      { t: 'Un engagement après la dernière visite', x: 'Garantie écrite d’un an sur les pièces traitées. Demandez à l’avance ce qui se passe si l’occupant change en cours d’année.' },
    ],
  },
  faq: [
    { q: 'Puis-je rentrer chez mes parents le week-end pendant le traitement ?', a: 'Mieux vaut éviter avant le second passage. Si le déplacement est nécessaire, partez avec des vêtements lavés à 60 °C, sortis d’un sac fermé, et laissez votre sac habituel dans la chambre. À l’arrivée, tout passe de nouveau en machine. N’emportez ni oreiller ni couette, et prévenez vos parents pour qu’ils gardent l’œil ouvert.' },
    { q: 'Faut-il emballer tous mes livres avant l’intervention ?', a: 'Non. Contrôlez les ouvrages posés près du lit et laissez les autres en place, sauf indication contraire. Sortir toute une bibliothèque crée des piles au sol, qui gênent l’accès aux plinthes. Le technicien regarde surtout l’étagère, ses trous et son dos. Un volume suspect passe au congélateur à −20 °C, pendant 72 heures au moins.' },
    { q: 'La laverie automatique peut-elle me rapporter des punaises de lit ?', a: 'Le risque est faible si vous gardez deux sacs distincts. Le linge sale voyage dans un sac fermé, que vous videz directement dans le tambour. Le linge propre repart dans un autre sac, neuf ou lavé avec le reste. Évitez de poser vos affaires pliées sur un banc commun. Un cycle à 60 °C traite œufs et insectes.' },
    { q: 'Mon propriétaire vit à l’étranger et ne répond pas : que faire ?', a: 'Doublez vos messages d’une lettre recommandée, avec des photos datées et le devis. Écrivez aussi à l’agence qui gère le bien, si elle existe. Sans réponse, le 0806 706 806 vous indique les recours possibles. Gardez une copie de chaque envoi. N’engagez pas de retenue sur le loyer sans conseil, cela pourrait se retourner contre vous.' },
    { q: 'Une chambre louée chez l’habitant est-elle traitée séparément ?', a: 'Elle est traitée en priorité, mais les autres couchages du logement doivent être inspectés aussi. Vous partagez un couloir, un canapé, parfois une machine à laver. Parlez-en à la personne qui vous loge dès le premier indice, même mince. Une visite commune coûte moins de temps et d’argent que deux traitements décalés de quelques semaines.' },
    { q: 'Le service de santé étudiante peut-il traiter mon logement ?', a: 'Non, il s’occupe de vous, pas de la chambre. Il peut soigner une réaction aux piqûres, écouter une fatigue et vous orienter vers une aide sociale. Le traitement des punaises de lit relève d’un professionnel, à la demande du propriétaire du logement. Menez les deux démarches de front : l’une soulage, l’autre supprime la cause.' },
  ],
}
export default plus
