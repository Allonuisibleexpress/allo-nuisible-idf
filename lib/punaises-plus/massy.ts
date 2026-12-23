import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '91377',
  signes: {
    titre: 'Massy : à quoi ressemblent les punaises de lit, et sur quel meuble les surprendre',
    intro: 'Le meilleur moment pour regarder n’est pas la nuit, quand on est fatigué et que tout paraît suspect, mais un matin de repos, rideaux grands ouverts. Suivez l’ordre ci-dessous, du plus visible au plus discret.',
    items: [
      'Ni ailes ni saut : elle marche, assez vite, dès que la lumière la touche. Dans un appartement de **Massy-Opéra**, cherchez-la derrière la tête de lit posée contre la cloison du palier.',
      'De 1,5 à 4,5 mm, translucides à jeun. Posez un ruban adhésif sur la couture du matelas, décollez-le, regardez-le sur une feuille sombre : elles y restent prises.',
      'Imaginez un grain de semoule allongé. Les femelles les glissent dans une fente étroite, par exemple sous le plateau d’un lit coffre livré dans une résidence d’**Atlantis**.',
      'Le sang digéré noircit et marque le tissu en profondeur. Une tache qui traverse la taie jusqu’à l’oreiller raconte plusieurs nuits, pas une seule.',
      'Elles apparaissent parfois le lendemain, parfois une semaine plus tard, et certaines peaux ne marquent jamais. Fiez-vous au lit avant de vous fier au bras.',
      'Le foyer se reconnaît à la diversité des tailles : grandes, petites, peaux abandonnées, œufs. Une seule taille d’insecte évoque plutôt une arrivée récente.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Massy : neuf données sur une ville que l’on traverse autant qu’on l’habite',
    intro: 'Quatre gares, des hôtels, des résidences de séjour, et à côté des familles présentes depuis l’école primaire de leurs enfants. Les chiffres de l’Insee montrent ces deux Massy, et l’on ne protège pas l’un comme l’autre.',
    lignes: [
      { i: 'Places en résidences de tourisme', v: '858, dans 3 établissements', x: 'L’occupant de ces lits change au gré des missions. Le contrôle doit entrer dans la routine du ménage.' },
      { i: 'Chambres d’hôtel', v: '575, dans 5 hôtels', x: 'Des établissements de trois et quatre étoiles : la gamme ne protège pas, la valise d’un client suffit.' },
      { i: 'Ancienneté moyenne des locataires HLM', v: '16,4 ans', x: 'Plus de seize ans de meubles, de cartons et de souvenirs : le repérage commence par faire de la place autour du lit.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '3 300, soit 14,0 %', x: 'À l’opposé du chiffre précédent, un ménage sur sept découvre à peine ses voisins de palier.' },
      { i: 'Logements bâtis de 1946 à 1970', v: '7 114, soit 30,8 %', x: 'Barres et tours aux plans répétés : on cherche le même angle de chambre d’un étage à l’autre.' },
      { i: 'Logements bâtis de 2006 à 2020', v: '6 833, soit 29,6 %', x: 'Des immeubles récents presque aussi présents que les grands ensembles, avec d’autres cachettes, plus lisses et plus étroites.' },
      { i: 'Studios et logements d’une pièce', v: '2 760, contre 1 246 en 2012', x: 'Leur nombre a plus que doublé. Le lit y touche tout : le canapé, le bureau, le manteau.' },
      { i: 'Habitants de 25 à 39 ans', v: '14 327, soit 27,7 %', x: 'L’âge des premiers achats, des déplacements professionnels et des berceaux prêtés entre amis.' },
      { i: 'Maisons', v: '2 423, soit 9,6 %', x: 'Un logement sur dix environ. On y dort mieux isolé des voisins, mais les chambres peu utilisées échappent au regard.' },
    ],
    note: 'Lecture : recensement Insee de 2023, comparé à 2012 quand c’est précisé, et hébergements au 1er janvier 2026. Le recensement interroge sur le logement, jamais sur les insectes : ces nombres décrivent des conditions de vie.',
  },
  logements: {
    titre: 'Quel traitement des punaises de lit à Massy, entre la tour, la résidence de séjour et la maison ?',
    intro: 'Le choix de la méthode dépend du support avant de dépendre de l’insecte. Tissu, bois ancien, panneau plaqué, béton : chaque ligne part de ce que l’on trouve autour du lit.',
    lignes: [
      { l: 'Appartement d’une barre de Massy-Opéra', risque: 'Gaines, plinthes béton, meubles anciens lourds', methode: 'Protocole **mixte** et contrôle des logements du dessus et du dessous', preparer: 'Dégager un passage d’une largeur d’épaule autour du lit' },
      { l: 'T2 récent près de la gare de Massy-Palaiseau', risque: 'Lit coffre, dressing, canapé d’angle', methode: '**Neige carbonique** dans les mécanismes et les coutures', preparer: 'Laisser le coffre ouvert et vide, repousser la table basse' },
      { l: 'Maison de village à Villaine', risque: 'Poutres, lambris, plancher irrégulier', methode: '**Vapeur sèche** à faible vitesse le long des bois', preparer: 'Décrocher tableaux et miroirs, les laisser dans la pièce' },
      { l: 'Maison du quartier de la Paix', risque: 'Chambres de l’étage, lit parapluie, couffin', methode: 'Froid seul dans la chambre du bébé, vapeur ailleurs', preparer: 'Laver les tours de lit, ranger les vêtements trop petits à part' },
      { l: 'Studio loué à la semaine', risque: 'Banquette-lit, porte-valise, plaid décoratif', methode: 'Cryogénie logement vide, contrôle avant la location suivante', preparer: 'Geler les réservations, ne pas emporter le plaid à la laverie sans sac' },
      { l: 'Chambre d’étudiant vers Vilgénis', risque: 'Lit étroit, étagère murale, sac de sport', methode: 'Froid sur le couchage et la chaise, vapeur sous la plinthe', preparer: 'Vider le sac de sport, laver son contenu à 60 °C' },
    ],
    fin: 'Vous hésitez entre deux lignes ? Choisissez celle qui décrit votre lit, pas votre immeuble. Une photo prise depuis la porte de la chambre nous en dira davantage, et le devis ne coûte rien. Les repères de prix se trouvent sur la page [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Partir, revenir, s’installer : le carnet anti-punaises de lit des Massicois',
    intro: 'On passe ici d’un quai à un palier, d’un bureau à une chambre d’enfant. Huit pages de carnet, écrites pour ces allers et retours.',
    blocs: [
      {
        t: 'La valise du mardi : quand on dort ailleurs chaque semaine',
        paras: [
          'Pour qui prend le train deux fois par semaine, les grands rituels de retour de vacances ne tiennent pas. Il faut une routine de trois minutes. Choisissez d’abord **un bagage rigide à fermeture étanche**, clair à l’intérieur. Les mallettes en toile matelassée ont des dizaines de replis ; une coque lisse n’en a presque aucun, et un coup d’œil suffit.',
          'À l’hôtel, la valise reste debout, fermée, dans la salle de bains ou sur le porte-bagages éloigné du lit. Vous n’en sortez que le nécessaire. La chemise portée rejoint un sac à fermeture, pas le fauteuil. Avant d’éteindre, soulevez le drap à l’un des coins supérieurs : c’est le geste le plus rentable de la soirée, et il prend le temps d’un message.',
          'Chez vous, décidez d’un parking définitif pour ce bagage. Un placard d’entrée, une étagère de cellier, le dessus d’une armoire hors de la chambre. Jamais au pied du lit « puisque je repars jeudi ». Une fois par mois, videz-le entièrement et passez l’embout fin de l’aspirateur dans les rails. Pour les trajets en train et en RER, notre article sur [les transports en commun](/blog/punaises-de-lit-transports-en-commun) remet le risque à sa juste place. Et si une nuit d’hôtel vous laisse un doute sérieux, dites-le avant de rentrer : la valise ira directement dans la baignoire, et personne à la maison ne découvrira l’histoire dix jours plus tard.',
        ],
      },
      {
        t: 'Sur le lieu de travail : la chaise, la veste et le collègue embarrassé',
        paras: [
          'Une punaise vue au bureau ne signifie pas que l’étage est infesté. Personne n’y dort, l’insecte n’y trouve pas ses conditions habituelles. Il a pu tomber d’un sac et attend une occasion de repartir. Ce premier constat devrait calmer les conversations de couloir, qui vont plus vite que lui.',
          'Capturez-la avec un gobelet et une feuille, ou collez-la sous un adhésif. Notez l’endroit exact : fauteuil de la salle de réunion, vestiaire, canapé de la salle de pause. Le service qui gère les locaux doit recevoir **un lieu, une date et une photo**, et rien sur l’identité de quiconque. Chercher un coupable garantit que le prochain témoin se taira.',
          'De votre côté, suspendez votre manteau à un crochet individuel, évitez d’empiler les vestes sur une même chaise et videz votre sac à dos une fois par semaine. Si un collègue vous confie qu’il a des punaises de lit chez lui, remerciez-le. Il peut continuer à travailler ; il lui suffit d’arriver avec des vêtements lavés et un sac contrôlé. S’il télétravaille quelques jours pendant la préparation de son logement, c’est une commodité, pas une quarantaine. Les étapes à suivre côté employeur figurent dans [punaises de lit au travail](/blog/punaises-de-lit-au-travail).',
        ],
      },
      {
        t: 'Massy-Opéra : vingt ans de voisinage valent mieux qu’une affiche anonyme',
        paras: [
          'Dans les immeubles où l’on se connaît de longue date, l’information circule par les personnes, pas par le panneau du hall. La voisine qui garde les clés de tout l’étage, le retraité qui descend chaque matin à la même heure : ce sont eux qui savent qui dort mal. Commencez par eux.',
          'Formulez une demande précise. « Pouvez-vous regarder le dessous de votre matelas ce week-end ? » obtient une réponse ; « Avez-vous des punaises ? » obtient un non. Proposez votre lampe, votre aide pour soulever le lit, et montrez votre propre photo. Celui qui parle le premier libère les autres.',
          'Transmettez ensuite au bailleur **une liste établie avec l’accord de chacun** : étage, porte, date des premiers signes. Précisez les contraintes utiles, comme une personne alitée ou un travail de nuit. Les logements qui se superposent passent en premier, puisque les gaines suivent la même ligne du sous-sol au toit. Le traitement des punaises de lit gagne alors en ordre : on resserre autour du foyer, au lieu de courir après. Nous détaillons ces démarches dans [punaises de lit en logement social](/blog/punaises-de-lit-hlm-logement-social).',
        ],
      },
      {
        t: 'Un bébé arrive : prêts, dons et petits meubles de seconde main',
        paras: [
          'Le berceau vient d’une cousine, la commode d’une annonce, le tapis d’éveil d’une collègue. Avant même la naissance, la chambre réunit les objets de cinq maisons. Rien d’alarmant, à condition de les accueillir l’un après l’autre et non dans le désordre du huitième mois.',
          'Pour chaque objet, posez-vous une seule question : **peut-il passer à 60 °C ou au congélateur ?** Bodys, draps-housses, gigoteuse, oui pour la machine selon l’étiquette. Hochets en tissu et petites peluches, oui pour le froid à −20 °C, 72 heures au moins. Le reste se contrôle à la main : barreaux, vis, roulettes, dessous du matelas à langer.',
          'Méfiez-vous du couffin tressé. L’osier offre des centaines d’interstices et ne supporte ni lavage ni examen sérieux ; mieux vaut le décliner gentiment si vous ignorez son parcours. Quant aux parents déjà piqués, qu’ils ne vaporisent aucun produit dans la future chambre. Appelez, dites la date prévue de l’accouchement, et nous organisons les deux passages autour d’elle, par le froid et la vapeur. D’autres repères vous attendent dans [bébé et punaises de lit](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Le chat n’y est pour rien, son coussin peut-être',
        paras: [
          'Dès les premières piqûres, l’animal est accusé. Or la punaise de lit préfère l’être humain et ne vit pas dans un pelage : elle n’a pas les pattes pour s’y accrocher. Si vous trouvez un insecte **sur** le chat, regardez plutôt du côté des puces, qui sautent et courent entre les poils.',
          'Le couchage, en revanche, se trouve dans la chambre ou sur le canapé, à portée des mêmes insectes. Un panier en mousse posé contre la tête de lit peut servir d’étape. Ouvrez sa housse, retournez la mousse, lavez ce qui peut l’être. Une corbeille en plastique garnie d’une serviette, changée chaque semaine, simplifie la vie le temps du traitement.',
          'Avant notre visite, dites-nous quels animaux vivent là. Chat, chien, oiseau ou aquarium n’appellent pas les mêmes précautions, et nous vous expliquerons où les installer pendant que nous travaillons. N’appliquez pas d’antiparasitaire supplémentaire dans l’espoir de protéger l’appartement : il ne changera rien aux punaises et l’animal n’en a pas besoin. Laissez aussi le panier à sa place habituelle : comme le lit, il fait partie des indices, et le déplacer dans la cuisine étendrait la recherche à une pièce de plus. Pour les puces, nous avons une page dédiée aux [Massicois](/puces/massy).',
        ],
      },
      {
        t: 'Villaine, l’ancien : poutres, lambris et meubles faits sur mesure',
        paras: [
          'Dans une maison de village, aucun mur n’est droit et chaque menuisier a laissé sa trace. L’étagère épouse la pente, le lambris masque une bosse, le placard occupe le creux d’une cheminée. Tout ce charme repose sur des vides. L’insecte ne recherche pas le bois en lui-même ; il recherche une fente sèche et tranquille, à quelques pas d’un dormeur.',
          'Travaillez du lit vers l’extérieur, comme on lit une carte. Le cadre, puis la table de nuit, puis le lambris derrière la tête, enfin la poutre s’il y en a une au-dessus. Une lame de couteau à beurre glissée entre deux planches ramène poussières et mues. Si elle ressort propre sur un mètre de chaque côté du lit, **inutile de démonter la pièce entière**.',
          'La chaleur sèche convient à ces matériaux quand elle est maîtrisée : débit faible, passage lent, bois jamais détrempé. C’est un geste de patience, à confier à quelqu’un qui a l’habitude, car une vapeur domestique trop humide fait gonfler le lambris et chasse l’insecte plus loin sans le tuer. L’article sur [la vapeur sèche](/blog/vapeur-seche-punaises-de-lit) explique cette différence.',
        ],
      },
      {
        t: 'Louer près des gares : préparer son logement pour des inconnus',
        paras: [
          'Un studio loué quelques nuits par-ci, une semaine par-là, voit défiler des bagages dont personne ne connaît la provenance. Le propriétaire avisé pense l’ameublement en conséquence. Un lit sur pieds, visible dessous ; deux housses de matelas pour en changer sans attendre la lessive ; pas de coussins décoratifs, qui prennent la poussière et les insectes sans rendre service. Choisissez une tête de lit que l’on décroche d’un geste, car celle que l’on visse au mur ne sera jamais contrôlée entre deux arrivées.',
          'Ajoutez un porte-valise en métal et une étiquette discrète qui invite à s’en servir. Le voyageur y pose son sac plutôt que sur la couette. Dans le livret d’accueil, une phrase suffit : « Signalez-nous toute piqûre, nous intervenons sans discussion. » Elle rassure les honnêtes gens et vous fait gagner **plusieurs séjours d’avance** sur le problème.',
          'Quand un message arrive, ne répondez pas par un remboursement et une nouvelle réservation le soir. Bloquez le calendrier, laissez le linge sur le lit, demandez une photo : le traitement des punaises de lit commence par là. Un passage par le froid ne laisse pas d’odeur, et l’attestation datée répond aux questions de la plateforme. Vous trouverez la conduite complète dans [location courte durée et punaises](/blog/punaises-de-lit-airbnb-location-courte-duree).',
        ],
      },
      {
        t: 'Une soirée au spectacle, un manteau sur le siège : faut-il s’inquiéter ?',
        paras: [
          'Fauteuils de velours, manteaux serrés, noir complet : la salle de spectacle coche toutes les cases dans l’imagination. Dans les faits, l’insecte y manque de l’essentiel, un corps immobile pendant toute une nuit. Le risque existe, il est faible, et il ne justifie pas de renoncer à sortir.',
          'Gardez votre manteau sur les genoux plutôt que roulé au sol, et votre sac fermé. En rentrant, suspendez le tout dans l’entrée. Cela ne coûte rien et fonctionne aussi après une salle d’attente, un long trajet ou un dîner chez des amis. Ce qui compte n’est pas de fuir les lieux publics ; c’est de **ne pas déposer ses vêtements d’extérieur sur le lit**.',
          'Si des boutons apparaissent le lendemain d’une sortie, ne condamnez pas trop vite le fauteuil. Les réactions tardent parfois, et la piqûre peut dater d’une nuit plus ancienne. Un contrôle de votre propre matelas vous en apprendra davantage qu’une enquête sur la salle. S’il ne montre rien, recommencez une semaine plus tard, puis tournez la page. Notre article sur [les salles de cinéma](/blog/punaises-de-lit-cinema) reprend la question en détail, avec les précautions qui ont un effet et celles qui ne servent qu’à se rassurer.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un traitement des punaises de lit à Massy, date par date : exemple type d’un couple sans enfant',
    intro: 'Situation type : un deux-pièces dans une résidence récente, lui voyage chaque semaine, elle travaille à domicile. Un lit coffre, un canapé d’angle, une valise suspecte.',
    etapes: [
      { t: 'Jeudi soir, le coffre s’ouvre', x: 'En rangeant une couverture, elle remarque cinq points noirs sur le panneau du fond. La photo part au 07 68 07 72 19, et notre réponse demande celle du canapé.' },
      { t: 'Le lendemain, tout est écrit', x: 'Pièces concernées, méthode, montant, deux passages compris. Ils sont propriétaires : une signature suffit, et le syndic est informé par courtoisie.' },
      { t: 'Le week-end, la préparation', x: 'Linge à 60 °C, coffre vidé dans des sacs, valise enfermée à part. Le bureau n’est pas démonté, on garde l’ordinateur à sa place.' },
      { t: 'Premier rendez-vous', x: 'La neige carbonique, autour de −78 °C, traite les coutures et le mécanisme du coffre. La vapeur suit les plinthes. La valise est inspectée à son tour.' },
      { t: 'Entre les deux visites', x: 'Il repart en déplacement avec un autre bagage. Elle dort dans la chambre, comme d’ordinaire, et photographie toute trace nouvelle. De 10 à 15 jours s’écoulent.' },
      { t: 'Second rendez-vous et douze mois devant soi', x: 'Dernier contrôle, attestation, conseils pour les prochains voyages. Si l’insecte se montre de nouveau dans ces pièces, la garantie d’un an prend le relais.' },
    ],
  },
  choisir: {
    titre: 'Massy : comment départager deux devis contre les punaises de lit',
    intro: 'Vous avez deux propositions sur la table et des nuits trop courtes. Comparez-les ligne à ligne sur ces six points, dans cet ordre.',
    criteres: [
      { t: 'Le périmètre', x: 'Même nombre de pièces, mêmes couchages, même canapé ? Un montant plus bas cache parfois une pièce oubliée. Entourez ce qui manque.' },
      { t: 'Le retour', x: 'Un passage ou deux ? Les œufs éclosent après la première visite. Notre prix, **dès 290 € TTC** pour un T1, contient déjà la seconde.' },
      { t: 'La technique', x: 'Le document doit nommer la cryogénie, la vapeur sèche ou l’insecticide. « Traitement complet » n’est pas une méthode.' },
      { t: 'L’habilitation', x: 'Le **Certibiocide** du technicien se vérifie avant la visite, en demandant une copie du certificat. Une société de désinsectisation en règle l’envoie sans délai.' },
      { t: 'Le moment', x: 'Si vous voyagez en semaine, demandez un samedi ou une soirée. Nous venons sept jours sur sept, au même tarif, et nous vous écoutons quand il y a urgence.' },
      { t: 'L’après', x: 'Durée de la garantie, conditions, attestation : tout doit tenir dans un paragraphe clair. Un bon exterminateur accepte que vous le relisiez devant lui.' },
    ],
  },
  faq: [
    { q: 'Peut-on attraper des punaises de lit dans un train au départ de Massy ?', a: 'C’est possible, mais rare : un train n’offre pas un dormeur immobile chaque nuit au même endroit. Le bagage qui a passé la nuit dans une chambre présente un risque plus sérieux que le siège. Gardez votre valise fermée, posez-la au sol ou sur le porte-bagages, puis videz-la hors de la chambre en rentrant.' },
    { q: 'Mon chat ou mon chien peut-il transporter des punaises de lit ?', a: 'Pas dans son pelage, où elles ne s’installent pas. Son panier, sa couverture ou sa caisse de transport peuvent en revanche en abriter, comme n’importe quel textile proche d’un lit. Lavez-les à 60 °C si la matière le permet et inspectez les coutures. Des insectes qui sautent sur l’animal sont des puces.' },
    { q: 'Faut-il déclarer une punaise de lit trouvée au bureau ?', a: 'Oui, prévenez le service chargé des locaux avec une photo, le lieu et la date. Aucun détail personnel n’est nécessaire. L’employeur pourra faire inspecter les fauteuils et les vestiaires, puis traiter si le doute se confirme. De votre côté, contrôlez votre sac et votre lit, sans supposer que l’insecte vient de chez vous.' },
    { q: 'Un berceau d’occasion peut-il contenir des punaises de lit ?', a: 'Oui, dans les perçages, sous les lattes et dans les roulettes. Démontez-le avant de le faire entrer dans la chambre, essuyez chaque pièce avec un linge blanc et regardez les vis à la lampe. Remplacez le matelas plutôt que de le récupérer. Un modèle en bois lisse se vérifie bien mieux qu’un couffin tressé.' },
    { q: 'Les punaises de lit vivent-elles dans les lits coffres ?', a: 'Oui, elles apprécient ce volume sombre, fermé, à quelques centimètres du dormeur. Ouvrez le coffre en grand et éclairez les angles, les vérins, l’agrafage du tissu et le panneau du fond. Avant une intervention, videz-le dans des sacs que vous fermez sur place. Son contenu ne doit pas traverser l’appartement à découvert.' },
    { q: 'Combien de temps surveiller son lit après un déplacement professionnel ?', a: 'Un mois environ. Un œuf éclot en 7 à 15 jours, et la jeune larve laisse des traces si petites qu’elles passent inaperçues la première semaine. Regardez les coutures une fois par semaine, le matin, pendant quatre semaines. Si vous repartez avant la fin du mois, reprenez le compte à zéro au retour.' },
  ],
}
export default plus
