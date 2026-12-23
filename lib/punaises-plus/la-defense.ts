import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92-LA-DEFENSE',
  source: { tete: 'Ce que l’on compte', label: 'Wikipédia, « La Défense » : présentation, chiffres, offre hôtelière, lieu de vie', url: 'https://fr.wikipedia.org/wiki/La_D%C3%A9fense' },
  signes: {
    titre: 'Punaises de lit à La Défense : six indices à chercher dans une tour, un studio ou une chambre d’hôtel',
    intro: 'Mobilier vissé, moquette tendue, éclairage encastré : le quartier offre peu de désordre, mais des joints partout. C’est là que la lampe du téléphone doit passer.',
    items: [
      'Un corps plat et brun, de 5 à 7 mm, que l’on prend de loin pour un éclat de bois. Glissez une carte de visite derrière le **panneau de tête de lit** : l’adulte dérangé sort par le côté.',
      'De 1,5 à 4,5 mm, presque transparentes à jeun, rouges après un repas. Sur la housse blanche d’un hôtel, on les repère mieux que sur un matelas à motifs.',
      'Un millimètre, couleur de lait, fixés par une colle. Cherchez-les sous le plateau du **bureau intégré** au lit, dans l’angle que personne n’essuie.',
      'Un semis de points d’encre près de la fermeture du matelas. Humidifiez un coton : la tache brunit et s’étale, ce qu’une poussière ne fait pas.',
      'Plusieurs boutons sur une épaule ou un poignet, au lendemain d’une nuit. Notez **où vous avez dormi** cette semaine, pas seulement où vous avez travaillé.',
      'Mues, taches et insectes tassés dans une même rainure. Ne démontez rien vous-même, surtout près d’une prise : une photo nette suffit pour établir le devis.',
    ],
  },
  chiffres: {
    titre: 'La Défense en neuf chiffres : où l’on dort, donc où les punaises de lit peuvent s’établir',
    intro: 'Un quartier d’affaires n’a pas de fiche communale. Ces repères viennent de sa page Wikipédia, et nous les avons retenus pour une seule raison : ils disent combien de personnes y passent la nuit, et dans quel type de lit.',
    lignes: [
      { i: 'Surface du quartier', v: '160 hectares', x: 'Partagés entre quatre communes. Donnez votre rue et votre code postal en appelant, le mot « Défense » ne suffit pas pour trouver l’entrée.' },
      { i: 'Immeubles de grande hauteur', v: '61', x: 'Accueil, badge, monte-charge : la visite se prépare avec le poste de sécurité avant de se préparer dans la chambre.' },
      { i: 'Surface de logements', v: '600 000 m²', x: 'Des appartements entiers vivent au-dessus et autour des bureaux. Eux seuls offrent un dormeur chaque nuit.' },
      { i: 'Logements de la résidence étudiante neuve, côté Puteaux', v: '644', x: 'Un seul bâtiment, des chambres jumelles. Le numéro de porte et l’étage deviennent aussi utiles que la photo.' },
      { i: 'Hôtels recensés', v: '22', x: 'Du deux-étoiles au cinq-étoiles, l’insecte ne regarde pas la catégorie. Il suit une valise.' },
      { i: 'Chambres du plus grand hôtel', v: '507', x: 'À cette échelle, un registre des signalements par chambre vaut mieux que la mémoire d’une équipe.' },
      { i: 'Établissements qui louent chambres ou appartements', v: '6', x: 'On y pose ses affaires pour des semaines. Le canapé-lit et la penderie se contrôlent autant que le matelas.' },
      { i: 'Salariés venant en transports en commun', v: '85 %', x: 'Ils repartent dormir ailleurs. La chambre à inspecter se trouve chez eux, à l’autre bout de la ligne.' },
      { i: 'Retraités parmi les résidents, étude de 2006', v: '28 %', x: 'Une donnée ancienne, à lire comme telle. Elle rappelle que l’on vieillit aussi dans une tour, avec un lit que l’on ne soulève plus seul.' },
    ],
    note: 'Aucun de ces nombres ne compte des infestations : ils décrivent des lits, des étages et des trajets. Les chiffres nationaux sur l’insecte se trouvent dans notre [baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Tour, studio ou suite à La Défense : quel traitement contre les punaises de lit selon l’endroit où vous dormez',
    intro: 'Six façons de passer la nuit dans le quartier, et pour chacune un point faible particulier. Trouvez la vôtre, puis lisez la ligne jusqu’au bout.',
    lignes: [
      { l: 'Deux-pièces en étage élevé', risque: 'Coffrage sous la baie vitrée, tringle de rideau, plinthe technique', methode: '**Cryogénie** du couchage, vapeur le long de la façade', preparer: 'Réserver l’ascenseur de service, dégager un mètre devant la fenêtre' },
      { l: 'Studio meublé loué à l’année', risque: 'Convertible fatigué, étagère vissée au-dessus du lit', methode: 'Froid sur toutes les faces du convertible, déplié puis replié', preparer: 'Prévenir le bailleur par écrit, vider le coffre du canapé' },
      { l: 'Chambre en résidence étudiante', risque: 'Lit surélevé, bureau attenant, rideau occultant', methode: 'Neige carbonique, sans produit au-dessus du bureau', preparer: 'Ranger les cours dans une caisse fermée, laver la couette' },
      { l: 'Chambre d’hôtel', risque: 'Panneau mural, porte-bagages à sangles, fauteuil d’appoint', methode: 'Froid et **vapeur sèche**, panneau démonté si son fixateur le permet', preparer: 'Bloquer la réservation, laisser le linge du lit en place pour l’inspection' },
      { l: 'Appartement de séjour long', risque: 'Penderie pleine, valise à demeure, canapé-lit de réserve', methode: 'Protocole **mixte** si la colonie est installée depuis des mois', preparer: 'Sortir les valises des placards, lister les couchages utilisés' },
      { l: 'Salle de repos d’une entreprise', risque: 'Banquette, coussins, casier où dort un sac de sport', methode: 'Inspection d’abord, froid sur les seuls sièges concernés', preparer: 'Fermer la salle, afficher une consigne neutre, garder l’insecte capturé' },
    ],
    fin: 'Le studio et le T1 se traitent dès 290 € TTC, avec deux passages compris. Pour une série de chambres ou un grand appartement, le devis détaille chaque porte : voyez [comment se construit le prix](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Vivre, réviser ou dormir en mission à La Défense : sept situations où les punaises de lit compliquent tout',
    intro: 'Le quartier change de visage à dix-neuf heures. Ces conseils s’adressent à ceux qui y restent : habitants, étudiants, voyageurs, veilleurs et gestionnaires.',
    blocs: [
      {
        t: 'Faire entrer un technicien au vingtième étage sans alerter tout l’immeuble',
        paras: [
          'Dans une maison, on ouvre la porte. Dans une tour, il faut un nom sur une liste, un badge, un ascenseur assez grand pour le matériel et parfois un créneau. Une intervention contre les punaises de lit se joue donc en partie à l’accueil. Appelez la conciergerie deux jours avant. Demandez comment se déroule la visite d’un artisan, où se gare un véhicule, et si le monte-charge doit être réservé.',
          'Inutile d’annoncer le motif au comptoir. « Une entreprise vient travailler dans l’appartement » est une phrase exacte. Le véhicule peut rester **discret** si vous le demandez à la prise de rendez-vous. En revanche, le gestionnaire doit connaître la vraie raison, car lui seul peut faire vérifier les logements voisins et rassembler les signalements d’une même colonne.',
          'Notre conseil, pour finir : descendez accueillir le technicien. Les niveaux de la dalle, de la rue et du parking portent des noms qui se ressemblent, et deux entrées d’une même tour peuvent se trouver sur deux hauteurs différentes. Un rendez-vous qui commence à l’heure laisse plus de temps pour ce qui compte, l’inspection du lit et de ce qui l’entoure.',
        ],
      },
      {
        t: 'Baies vitrées, rideaux techniques et moquette : lire une chambre moderne',
        paras: [
          'On associe l’insecte aux vieux parquets, et c’est une erreur. La punaise de lit ne cherche pas l’ancien, elle cherche l’étroit. Une chambre récente lui propose un joint entre deux panneaux, l’envers d’une plinthe clipsée, le rail d’un store, l’ourlet lesté d’un rideau. Tout est lisse au regard, et plein de rainures au millimètre.',
          'Commencez votre inspection par le lit, toujours. Puis avancez en cercles : le chevet, la lampe, la prise, le mur derrière, le rideau s’il touche le matelas. La fenêtre vient après, sauf quand le lit y est collé faute de place. Dans ce cas, le **coffrage bas** qui court sous la vitre devient un prolongement du sommier, et il mérite la même attention.',
          'La moquette, elle, sert de chemin plus que d’abri. L’insecte marche à sa surface et s’arrête à la bordure, là où elle plonge sous la plinthe. Aspirez cette ligne lentement, avec l’embout fin, puis sortez le sac de l’appartement dans un emballage fermé. Notre article sur [la vapeur sèche](/blog/vapeur-seche-punaises-de-lit) explique ce qu’elle atteint au bord d’une moquette, et à quelle vitesse il faut l’appliquer. Pour les recoins auxquels on ne pense pas, consultez aussi la liste des [cachettes de l’insecte](/blog/ou-se-cachent-les-punaises-de-lit).',
        ],
      },
      {
        t: 'Arriver pour trois mois avec deux valises',
        paras: [
          'Une mission commence le lundi, l’appartement se visite le dimanche soir. On pose tout, on sort dîner, on dormira mieux demain. C’est précisément l’heure où dix minutes d’attention ont le plus de valeur. Gardez les bagages dans l’entrée. Retirez le drap aux quatre angles, soulevez le matelas, éclairez les lattes, puis inspectez le canapé-lit, même si personne ne doit l’ouvrir.',
          'Rien à signaler ? Installez-vous en laissant les valises vides **debout et fermées**, loin de la chambre. Une trace suspecte ? Photographiez-la avant de toucher au reste et écrivez à l’exploitant sans attendre le lendemain. La date de votre message compte : elle établit que le problème existait avant vos nuits dans les lieux.',
          'Pensez aussi au retour. Plus que le séjour lui-même, c’est la dernière matinée qui décide de la suite, quand on remplit sa valise en vrac sur le lit défait. Pliez sur la table, secouez les vêtements portés, gardez le linge sale dans un sac noué. À la maison, tout passera à **60 °C** ou trente minutes au sèche-linge chaud avant de rejoindre l’armoire.',
        ],
      },
      {
        t: 'Étudiant, premier logement, premier doute',
        paras: [
          'Dix-huit ans, une chambre à soi, des partiels en janvier. Puis des boutons au réveil. Le premier réflexe est de chercher seul, tard, sur un forum. Le deuxième est de se taire, par crainte d’être montré du doigt dans le couloir. Aucun des deux n’aide. La punaise de lit ne dit rien de votre ménage : l’Anses cite parmi les facteurs de risque les voyages, les meubles d’occasion et le logement partagé, soit à peu près la vie d’un étudiant.',
          'Écrivez à la résidence le jour où vous trouvez une trace. Trois lignes suffisent : le numéro de chambre, la date, la photo. Ajoutez une question précise, « quand passe le technicien ? », qui appelle une réponse précise. En l’attendant, continuez à dormir dans votre lit. Partir chez un camarade avec son oreiller sous le bras, c’est offrir une seconde chambre à l’insecte. Prévenez vos parents avant le week-end : ils prépareront la machine, et votre sac n’ira pas plus loin que la buanderie.',
          'Et les cours ? Un ordinateur, un classeur, un manuel sont rarement le problème, sauf s’ils passent la nuit sous l’oreiller. Rangez dans une boîte fermée ce qui traîne sous le lit. Pour les vêtements, la laverie de la résidence convient très bien : arrivez avec un sac noué, videz-le directement dans la machine, jetez-le, repartez avec un sac neuf.',
        ],
      },
      {
        t: 'Tenir un étage d’hôtel quand une chambre est signalée',
        paras: [
          'Un client descend à sept heures avec une photo sur son téléphone. La réponse des dix minutes suivantes fixe le reste. Proposez une autre chambre qui ne touche pas la première, ni par le mur ni par le plancher. Mettez ses affaires dans des sacs fermés avant qu’il ne les transporte. Notez l’heure, le numéro, les mots exacts. Puis condamnez la porte **sans refaire le lit** : un drap changé fait disparaître les traces dont le technicien a besoin.',
          'Formez ensuite une seule personne par étage à reconnaître les taches. Une gouvernante qui sait où regarder vaut un appareil coûteux, car elle entre partout, chaque matin. Donnez-lui une lampe, une fiche avec trois images, et le droit de bloquer une chambre sans demander l’avis de personne. Une alerte pour rien coûte une nuitée. Un silence coûte un couloir.',
          'Le traitement des punaises de lit par le froid convient au rythme d’un établissement, puisqu’il ne mouille pas les tissus. Pour une recherche sur plusieurs dizaines de portes, la détection canine peut être proposée sur devis. Nous détaillons la méthode employée [dans un hôtel où l’insecte restait introuvable](/blog/punaises-de-lit-introuvables-goulotte-hotel), jusque dans une goulotte électrique.',
        ],
      },
      {
        t: 'Travailler ici, être piqué ailleurs : remonter sa semaine',
        paras: [
          'Vous comptez vos boutons un jeudi, entre deux réunions, et vous regardez votre fauteuil d’un drôle d’air. Prenez plutôt une feuille. Écrivez vos sept dernières nuits, l’une sous l’autre, avec le lit correspondant : chez vous, à l’hôtel, chez un ami, dans un train de nuit. Les piqûres peuvent mettre plusieurs jours à se montrer chez certaines personnes. La réponse se cache dans cette liste, rarement dans l’open space.',
          'Si vous voyagez pour votre entreprise, conservez une habitude simple : une photo du matelas nu à chaque arrivée. Elle prend cinq secondes et vous évite d’hésiter plus tard entre trois villes. Elle sert aussi à prévenir l’hôtel concerné, qui pourra vérifier la chambre avant le client suivant.',
          'Faut-il en parler au bureau ? Oui, si vous avez trouvé un insecte dans votre sac ou sur votre siège, et uniquement à la personne chargée des locaux. Restez sur les faits. Un message envoyé à tout un service crée davantage de démangeaisons que l’insecte lui-même. Ce que risque réellement un poste de travail est expliqué dans [punaises de lit au travail](/blog/punaises-de-lit-au-travail).',
        ],
      },
      {
        t: 'Gérer une tour d’habitation : la colonne avant le couloir',
        paras: [
          'Un gestionnaire pense par palier, parce que les plans sont dessinés ainsi. Une infestation, elle, suit les conduits. Quand un logement est touché, regardez d’abord au-dessus et au-dessous, là où passent les mêmes gaines, puis de part et d’autre. Un croquis de cinq cases, colorié au fil des visites, montre en une minute si l’on a affaire à un cas isolé ou à une colonne.',
          'Le message aux habitants gagne à être court et daté. « Un traitement est prévu dans l’immeuble. Signalez toute piqûre répétée avant vendredi, votre réponse reste confidentielle. » N’indiquez ni étage ni nom. Prévoyez deux moyens de répondre, un courriel et un numéro, sinon les plus âgés resteront hors de la liste.',
          'Classez enfin ce qui a été fait : logements visités, logements traités, dates des deux passages, attestations. Un nouveau gestionnaire, un acheteur ou un locataire inquiet posera la question dans deux ans. Pour préparer un marché ou un planning sur plusieurs logements, notre page destinée aux [professionnels](/professionnels) décrit les documents remis après chaque intervention.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à La Défense : l’exemple d’un appartement au quatorzième étage',
    intro: 'Situation type : une consultante, son compagnon, un deux-pièces côté Courbevoie. Elle rentre de trois semaines à l’étranger, il est piqué le premier.',
    etapes: [
      { t: 'La découverte', x: 'Il trouve une tache sur l’ourlet du drap, puis un insecte dans le rail du store. Deux photos partent par WhatsApp, avec le nom de la tour.' },
      { t: 'L’accord', x: 'Nous identifions la punaise et envoyons un prix écrit. Le propriétaire reçoit la même page, puisqu’il s’agit d’une location.' },
      { t: 'L’accès', x: 'Le couple prévient l’accueil, réserve le grand ascenseur et fait tourner deux machines à 60 °C. Les valises quittent le placard, fermées.' },
      { t: 'Le premier passage', x: 'Neige carbonique sur le matelas et le canapé, vapeur sur la plinthe de façade et le rail. Le technicien note les deux logements à faire contrôler.' },
      { t: 'Le retour', x: 'Entre dix et quinze jours après, les œufs restants ont donné des larves. Elles sont traitées à leur tour, et l’attestation est signée.' },
      { t: 'Les douze mois', x: 'La garantie d’un an court. À chaque mission, la valise s’ouvre dans la salle de bains. Une trace dans une pièce traitée, et nous revenons.' },
    ],
  },
  choisir: {
    titre: 'Quelle entreprise appeler à La Défense contre les punaises de lit ? Six questions à poser au téléphone',
    intro: 'Un appel de cinq minutes en apprend plus qu’une page d’accueil. Une société de désinsectisation habituée aux immeubles de grande hauteur répond à ces questions sans chercher ses mots.',
    criteres: [
      { t: '« Que vous faut-il pour monter ? »', x: 'Badge, ascenseur, stationnement, durée : un professionnel pose ces questions avant vous. Sinon, il découvrira la tour en arrivant.' },
      { t: '« Le prix peut-il changer sur place ? »', x: 'La réponse attendue est non, et elle doit figurer sur le devis. Le nôtre est établi sur photos, avant le déplacement.' },
      { t: '« Combien de fois venez-vous ? »', x: 'Deux passages au moins, puisque les œufs éclosent en sept à quinze jours. Demandez si le second est déjà compté.' },
      { t: '« Qui applique l’insecticide ? »', x: 'Un technicien titulaire du **Certibiocide**, et seulement si le froid et la vapeur ne suffisent pas. Le certificat se montre sur demande.' },
      { t: '« Que dois-je dire à mes voisins ? »', x: 'Une bonne réponse parle de la colonne, du palier et du gestionnaire. Une réponse vague laisse le problème derrière la cloison.' },
      { t: '« Que me restera-t-il à la fin ? »', x: 'Une attestation datée et une garantie écrite. Chez nous, elle dure un an et porte sur les pièces traitées.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit montent-elles jusqu’aux derniers étages d’une tour de La Défense ?', a: 'Oui, mais pas en grimpant depuis la rue. Elles arrivent dans un bagage, un meuble ou un vêtement, donc par l’ascenseur, avec leur propriétaire. Une fois dans un appartement, elles peuvent gagner le logement voisin par une gaine ou une fissure. Un vingtième étage n’est donc ni plus exposé ni mieux protégé qu’un premier.' },
    { q: 'Puis-je faire traiter un appartement que je loue à distance dans le quartier ?', a: 'Oui. Envoyez-nous les photos prises par votre locataire, et nous vous adressons le devis par courriel. Il faut ensuite une personne sur place aux deux passages, le locataire ou un proche avec les clés. L’attestation vous parvient en copie. La loi du 6 juillet 1989 vous demande de fournir un logement exempt de nuisibles : gardez ce document avec le bail.' },
    { q: 'Le froid à −78 °C peut-il abîmer un store, une télévision ou un tableau électrique ?', a: 'Le technicien adapte la distance et l’angle au matériau, et il laisse de côté ce qui ne doit pas être refroidi. Une dalle d’écran n’est pas traitée directement ; son support et le mur, si. La neige carbonique passe de l’état solide au gaz, sans eau, ce qui est précieux près des prises. Signalez les objets fragiles avant le début.' },
    { q: 'Je pars en mission demain et je viens de trouver une punaise : dois-je annuler ?', a: 'Non, mais ne partez pas avec le contenu de votre penderie. Passez trente minutes au sèche-linge chaud les vêtements que vous emportez et fermez-les dans un sac neuf. Choisissez une valise qui n’a pas dormi dans la chambre. Quelqu’un peut nous ouvrir ? L’urgence se traite sans vous : la photo, le devis et l’accord se font à distance.' },
    { q: 'La climatisation de ma chambre empêche-t-elle les punaises de se reproduire ?', a: 'Non. Entre 21 et 27 °C, il faut environ un mois pour passer de l’œuf à l’adulte. Une pièce un peu plus fraîche ralentit ce cycle, elle ne l’arrête pas. Il faut le froid d’un congélateur, −20 °C pendant 72 heures au moins, pour venir à bout de l’insecte sur un objet. Aucun climatiseur ne descend là.' },
    { q: 'Comment joindre un exterminateur de punaises de lit depuis La Défense un dimanche soir ?', a: 'Envoyez une photo par WhatsApp ou appelez le 07 68 07 72 19. Nous travaillons sept jours sur sept, soirs et week-ends sans majoration. Indiquez la commune inscrite sur votre courrier, l’étage et le mode d’accès. Vous recevez un prix avant toute visite. D’ici là, gardez votre lit et n’achetez pas de bombe.' },
  ],
}
export default plus
