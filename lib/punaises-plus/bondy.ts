import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93010',
  signes: {
    titre: 'Six traces de punaises de lit à Bondy, du pavillon de meulière à l’appartement du nord',
    intro: 'Un même insecte ne se cache pas pareil sous un toit de tuiles et au quatrième d’une barre. Pour chaque photo, voici l’endroit bondynois où nous vous conseillons de poser les yeux en premier.',
    items: [
      'Son corps brun et aplati tiendrait sur un petit ongle : 5 à 7 mm. Dans une **chambre sous les combles**, regardez la jonction entre le lambris et le mur, à hauteur d’oreiller.',
      'De la couleur d’une croûte de pain clair, puis rouges après un repas. Une larve sort peu : guettez-la dans les plis du matelas, du côté où dort la personne piquée.',
      'On dirait des grains de semoule vernis. Ils tiennent au bois brut, sous le sommier ou dans la feuillure d’une vieille porte de placard.',
      'Une ligne de points sombres le long d’une couture vaut signature. En appartement, contrôlez aussi le haut des plinthes et le cadre accroché au-dessus du lit.',
      'Alignés sur l’avant-bras ou serrés autour de la cheville, ces boutons grattent surtout au réveil. Comparez avec les autres dormeurs : il arrive qu’un seul réagisse.',
      'Voici ce qu’on découvre en soulevant un lit resté longtemps immobile. Refermez, photographiez, appelez : l’aspirateur, à ce stade, disperserait les survivantes.',
    ],
  },
  chiffres: {
    titre: 'Habiter Bondy : neuf données de l’Insee utiles contre les punaises de lit',
    intro: 'Bondy mélange propriétaires de longue date et locataires récents, cinq-pièces et studios. Le recensement permet de mesurer ce mélange, et chaque ligne a une conséquence pratique le jour où quelqu’un se gratte.',
    lignes: [
      { i: 'Ménages installés depuis 10 ans ou plus', v: '10 136, soit 51,9 %', x: 'Un foyer sur deux vit au milieu d’affaires accumulées. Les meubles qu’on ne déplace jamais sont les premiers à éclairer.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '18,8 ans', x: 'Presque deux décennies dans les mêmes murs : la literie d’appoint, elle aussi, a parfois cet âge.' },
      { i: 'Maisons', v: '5 986, soit 26,9 % des logements', x: 'Un escalier, un palier, un sous-sol : la recherche se fait par niveau et non par pièce.' },
      { i: 'Appartements', v: '15 818, soit 71,2 %', x: 'Ici, la question à poser est celle du mur mitoyen : qui dort de l’autre côté ?' },
      { i: 'Logements de 5 pièces ou plus', v: '3 136, soit 16,1 %', x: 'De la place, donc des chambres peu occupées où une valise peut rester ouverte des mois.' },
      { i: 'Bâti de 1919 à 1945', v: '2 014 résidences principales', x: 'L’époque des pavillons : parquets cloués, plinthes hautes, cheminées bouchées. La vapeur y trouve son emploi.' },
      { i: 'Bâti de 1946 à 1970', v: '7 412, soit 39,0 %', x: 'La période la mieux représentée de la ville. Les cages d’escalier se ressemblent, ce qui aide à repérer le trajet d’une colonie.' },
      { i: 'Familles monoparentales', v: '3 258, contre 2 733 en 2012', x: 'Un adulte seul pour laver, ensacher, déplacer : dites-le-nous, la préparation se répartit alors sur plusieurs soirées.' },
      { i: 'Habitants de 65 à 79 ans', v: '5 377, soit 10,6 %', x: 'Une peau qui réagit peu retarde l’alerte. Mieux vaut vérifier le lit que d’attendre une plainte.' },
    ],
    note: 'Lecture : recensement de la population 2023, Insee, tableaux de la commune. Un pourcentage élevé n’annonce pas une infestation. Il indique seulement par où commencer quand un signe apparaît. Pour savoir combien de foyers sont touchés en France, consultez le [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Bondy : à chaque logement son traitement',
    intro: 'Le canal sépare deux façons d’habiter. Au nord, les immeubles ; au sud, les jardins et les étages. Cherchez votre ligne.',
    lignes: [
      { l: 'Pavillon de brique ou de meulière', risque: 'Chambres du haut, marches creuses, placards sous pente', methode: '**Vapeur sèche** sur les bois, froid sur les lits', preparer: 'Fermer les portes entre les niveaux, ne rien descendre à la cave' },
      { l: 'Appartement des quartiers nord', risque: 'Chambres adossées, passages de tuyaux', methode: 'Protocole **mixte**, voisins immédiats contrôlés', preparer: 'Écrire au bailleur, dégager les murs des chambres' },
      { l: 'Deux-pièces proche de la gare', risque: 'Lit coffre, sac de voyage, penderie ouverte', methode: '**Neige carbonique** sur le lit et les bagages', preparer: 'Vider le coffre sans secouer, garder le sac dans la chambre' },
      { l: 'Maison familiale à vendre ou à partager', risque: 'Matelas anciens, armoires, tapis roulés', methode: 'Inspection avant tout départ de meuble', preparer: 'Suspendre les dons et les trajets en voiture' },
      { l: 'Chambre d’adolescent', risque: 'Lit mezzanine, fauteuil de jeu, tas de vêtements', methode: 'Froid sur la structure, sans produit sur les appareils', preparer: 'Trier le linge au sol, débrancher les multiprises' },
      { l: 'Maison découpée en deux appartements', risque: 'Plafond commun, cage d’escalier en bois', methode: 'Les deux niveaux vus au même rendez-vous', preparer: 'Mettre d’accord les occupants sur une date' },
    ],
    fin: 'Un logement d’une pièce se traite à partir de **290 € TTC**. Pour une maison, comptez les niveaux et les lits, prenez une photo de chacun : le devis gratuit part de là. Le traitement des punaises de lit d’un pavillon n’a pas de forfait, puisque deux maisons de même surface n’ont ni le même nombre de chambres ni la même étendue atteinte. Tous les éléments qui le composent sont listés sur la page [prix d’un traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Le guide bondynois contre les punaises de lit : maison de famille, voiture, chambre d’ado',
    intro: 'Nous avons retenu des moments ordinaires, ceux où personne ne pense à un insecte. C’est justement là qu’il change d’adresse.',
    blocs: [
      {
        t: 'Vider la maison d’un parent : l’inventaire commence par les lits',
        paras: [
          'Une maison de famille se vide en quelques week-ends, à plusieurs, dans l’émotion. Chacun repart avec quelque chose : la commode pour la fille, le lit de coin pour le neveu, trois cartons de linge pour une association. Si une colonie dort dans la chambre du fond, elle part en même temps, vers trois adresses. **Avant de distribuer, contrôlez.** Une matinée suffit pour un pavillon de taille courante.',
          'Procédez dans l’ordre des nuits, pas dans celui des pièces. Quel lit a servi en dernier ? Où dormait l’aide de passage, le petit-fils en vacances ? Commencez là. Les autres chambres viennent ensuite, puis les tapis roulés et les fauteuils profonds. Une bibliothèque n’est concernée que si elle touche un couchage.',
          'Deux cas de figure. Rien n’apparaît : partagez, en gardant tout de même la literie pour la fin. Un doute surgit : arrêtez les départs, fermez la porte, envoyez-nous une image. Le bois massif se traite très bien, et une armoire de famille mérite mieux que la déchetterie. Méfiez-vous seulement d’une idée tenace : une maison inoccupée depuis l’enterrement n’est pas pour cela libérée, car un adulte peut jeûner plusieurs mois. Nos conseils sur [le matelas, à garder ou à jeter](/blog/punaises-de-lit-faut-il-jeter-son-matelas) éviteront une dépense inutile.',
        ],
      },
      {
        t: 'Écrire à son bailleur : le message qui fait avancer les choses',
        paras: [
          'Dans les immeubles du nord, un coup de fil se perd ; un courrier reste. Encore faut-il qu’il soit exploitable. Oubliez les longues plaintes et donnez cinq informations : votre bâtiment et votre étage, la date des premières piqûres, les pièces où vous dormez, ce que vous avez trouvé, et vos disponibilités. Joignez deux photos nettes. **Un gestionnaire peut alors commander un contrôle sans vous rappeler.**',
          'Ajoutez une phrase que l’on oublie presque chaque fois : « Je n’ai employé aucun produit », ou l’inverse, avec le nom de la bombe. Ce détail compte. Un spray acheté au bazar repousse les insectes dans des endroits inattendus, et le technicien doit le savoir pour élargir sa recherche.',
          'Conservez une copie et notez les réponses. Un appartement où l’on vit à cinq passe avant un doute isolé : précisez donc combien de personnes dorment sur place, et s’il y a un nourrisson. Si le silence s’installe, un second envoi, en recommandé, rappelle que la loi du 6 juillet 1989 impose un logement exempt de nuisibles. Le 0806 706 806 informe aussi les locataires. Pendant ce temps, continuez à surveiller : une nouvelle image chaque semaine montre si la situation empire. Le partage des rôles en habitat social est expliqué [dans ce dossier](/blog/punaises-de-lit-hlm-logement-social).',
        ],
      },
      {
        t: 'La voiture, cette pièce de la maison qu’on n’inspecte jamais',
        paras: [
          'L’A3 longe Bondy, l’A86 n’est pas loin, et le coffre sert à tout : courses, sacs de sport, matelas de camping, valises de la grand-mère. La punaise de lit ne choisit pas une voiture pour s’y installer durablement, car personne n’y passe ses nuits. Elle peut en revanche **y faire étape** dans un objet qui a séjourné près d’un lit.',
          'Quels gestes adopter ? Après avoir transporté un meuble ou une literie, videz le coffre, retirez le tapis, passez l’aspirateur dans les rainures des sièges et jetez le sac aussitôt, bien fermé. Lavez à 60 °C le plaid de la banquette. Un siège enfant se démonte : la housse part en machine si son étiquette le permet, la coque s’essuie.',
          'Quand vous conduisez un proche dont le logement est infesté, inutile de refuser. Proposez-lui de porter des vêtements sortis du sèche-linge et posez son sac dans le bac du coffre, pas sur la banquette. Notre métier, c’est le logement ; un véhicule relève donc de ces précautions, que nous détaillons [dans un article](/blog/punaises-de-lit-voiture). Si les piqûres continuent malgré une voiture impeccable, la source se trouve à la maison, et c’est là qu’il faut chercher.',
        ],
      },
      {
        t: 'Porte fermée, volets baissés : la chambre de l’adolescent',
        paras: [
          'Un parent n’y entre plus sans frapper, et le désordre décourage l’examen. Or un lit d’adolescent a tout pour retenir une punaise : on y dort tard, on y mange, on y travaille, on y passe la moitié du week-end. L’enfant, lui, ne dit rien. Il croit à des boutons d’acné, ou craint qu’on lui reproche l’état de la pièce.',
          'Présentez la recherche comme une enquête, et confiez-lui la lampe. Une mezzanine se vérifie par les écrous, un fauteuil rembourré par ses coutures, une affiche en la décollant d’un angle. Les consoles et les ordinateurs dégagent de la chaleur, mais l’insecte cherche surtout à rester **à portée du dormeur** : contrôlez ce qui se trouve à moins de deux mètres de l’oreiller.',
          'Côté linge, réglez le problème du tas au pied du lit. Un panier à couvercle, vidé deux fois par semaine, supprime une cachette et des disputes. Interrogez-le aussi sur ses soirées : a-t-il dormi chez un camarade, prêté son duvet, rapporté un pouf ? Une réponse franche raccourcit l’inspection et désigne parfois une seconde famille à prévenir. Et rappelez-lui que cela n’a rien à voir avec la propreté ; une chambre rangée au cordeau n’est pas mieux protégée.',
        ],
      },
      {
        t: 'Revenir de la maternité ou d’une hospitalisation : le sac d’abord',
        paras: [
          'Le centre hospitalier de Bondy accueille des familles venues de tout le secteur. On y arrive avec une valise faite à la hâte, on en repart avec trois sacs de plus. Il n’y a pas lieu de s’alarmer : un séjour ne signifie pas qu’on rapporte un insecte. Le bon usage consiste simplement à traiter ce bagage comme celui d’un voyage.',
          'Avant même la naissance, préparez un coin d’arrivée : la salle de bains, sol clair, porte fermée. Au retour, la valise s’y ouvre, et le linge passe directement dans la machine. Les affaires neuves du bébé, encore dans leur emballage, peuvent rejoindre sa chambre. **Le berceau reste à l’écart du mur**, sans tour de lit rembourré ni couverture qui pend.',
          'Pour un proche âgé qui rentre après plusieurs semaines, profitez de son absence. Le lit est vide, la chambre calme, la lumière possible toute la journée. Aérez, retournez le matelas, vérifiez le sommier, remplacez une vieille couverture. S’il faut intervenir, dites-nous la date de retour prévue ; nous tenons compte de la fatigue de la personne et de ses appareils. L’article consacré [aux nourrissons](/blog/punaises-de-lit-bebe) répond aux questions des jeunes parents.',
        ],
      },
      {
        t: 'Pavillon à étages : remonter la piste marche après marche',
        paras: [
          'Dans une maison de meulière, on fouille d’instinct la chambre où l’on a été piqué, puis on s’arrête là. Résultat, l’étage voisin est oublié. Nous préférons une logique d’escalier. La chambre la plus touchée sert de point zéro. On inspecte ensuite le palier, la pièce qui lui fait face, enfin les niveaux du dessus et du dessous.',
          'Les marches méritent un vrai regard. Une contremarche fendue, une moquette d’escalier usée au nez, une plinthe rampante qui bâille : voilà des haltes possibles entre deux chambres. **La vapeur sèche atteint ces fentes** sans détremper le bois. Pour une cheminée condamnée, vérifiez que la plaque ferme bien et que rien n’est stocké derrière.',
          'Et la cave ? Elle n’intéresse guère l’insecte tant que personne n’y couche. Elle devient un problème le jour où l’on y descend un matelas « pour voir ». Laissez-le dans sa chambre, même s’il vous répugne, et couvrez-le d’un drap propre pour la nuit. Le traitement des punaises de lit porte sur l’endroit où vit la colonie ; plus celle-ci reste groupée, moins il y a de pièces au devis. La liste des [cachettes les plus courantes](/blog/ou-se-cachent-les-punaises-de-lit) vous servira de fil conducteur.',
        ],
      },
      {
        t: 'Seul face au lit : se faire aider sans s’exposer aux commentaires',
        paras: [
          'Plus d’un ménage bondynois sur trois se compose d’une seule personne : 6 858 foyers. Soulever un sommier de deux places, tenir une lampe et photographier en même temps relève alors de l’acrobatie. Glissez une chaise sous le cadre pour le maintenir incliné, calez-la bien, et travaillez un angle après l’autre. Ne forcez pas : une vue floue mais large nous renseigne déjà. Si le dos proteste, contentez-vous des quatre angles du matelas et de la tête de lit ; ce sont les zones les plus parlantes.',
          'Demander de l’aide gêne, on le comprend. Dites seulement à l’ami qui passe : « J’ai besoin de bras dix minutes pour retourner mon lit. » Qu’il laisse son manteau dans l’entrée et ne s’assoie pas sur la couette. **Il ne risque pas de repartir infesté** pour avoir tenu un matelas quelques instants, à condition de ne rien emporter.',
          'Vous préférez que personne ne sache ? Notre véhicule peut venir sans marquage, sur simple demande. Le technicien porte ce qu’il faut porter et vous explique chaque geste. Une société de désinsectisation intervient dans des logements de toutes sortes ; aucun désordre ne la surprend, et aucun jugement n’accompagne le devis. Le traitement des punaises de lit d’un logement d’une personne porte d’ailleurs sur un seul couchage habituel, ce qui simplifie la préparation : une lessive, deux sacs, un tour de lit dégagé.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Bondy : six étapes pour une maison de deux niveaux',
    intro: 'Exemple type : un pavillon du sud, un couple et deux adolescents, des piqûres d’abord à l’étage. Suivons le dossier du premier message au dernier contrôle.',
    etapes: [
      { t: 'Premier échange', x: 'Le couple envoie trois clichés sur WhatsApp. Nous reconnaissons l’insecte et demandons qui s’est gratté le premier, et dans quelle chambre.' },
      { t: 'Accord écrit', x: 'Surface, niveaux, lits : tout est noté sur un devis gratuit. Le montant est connu avant que la camionnette ne prenne la route.' },
      { t: 'Préparation en deux soirs', x: 'Un soir pour le linge, un soir pour dégager le pourtour des lits. Les portes entre les étages restent fermées et le garage ne reçoit rien.' },
      { t: 'Le jour de l’intervention', x: 'Le technicien part de la chambre la plus atteinte et élargit. Neige carbonique sur les matelas, vapeur sur l’escalier et les plinthes ; insecticide ciblé si l’ampleur le justifie.' },
      { t: 'Seconde visite', x: 'Elle a lieu dix à quinze jours plus tard, une fois les derniers œufs éclos. Chaque couchage est revu, y compris ceux où rien n’avait été trouvé.' },
      { t: 'L’année qui suit', x: 'Les parents gardent une housse claire sur chaque matelas et y jettent un œil au changement de draps. La garantie écrite d’un an couvre les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Quel exterminateur de punaises de lit appeler à Bondy ? Les bonnes questions',
    intro: 'Notez les réponses sur un papier pendant l’appel. En comparant deux feuilles, on repère vite qui répond et qui esquive.',
    criteres: [
      { t: '« Que voyez-vous sur ma photo ? »', x: 'Un professionnel nomme l’insecte ou avoue qu’il lui faut un autre cliché. Un devis sans identification n’a pas de base.' },
      { t: '« Ce montant peut-il bouger ? »', x: 'La somme annoncée au téléphone doit se retrouver sur le document. Pour un T1, notre tarif part de **290 €** et contient déjà les deux passages.' },
      { t: '« À quelle date, le second passage ? »', x: 'La bonne réponse se situe entre dix et quinze jours. Trop tôt, des œufs restent à éclore ; trop tard, les larves ont grandi.' },
      { t: '« Votre technicien est-il certifié ? »', x: 'Attendez un oui, suivi du mot **Certibiocide**. La personne doit pouvoir montrer son certificat et expliquer pourquoi elle choisit le froid, la vapeur ou un produit.' },
      { t: '« Et mes meubles anciens ? »', x: 'Demandez la méthode prévue pour le bois ciré, les papiers peints, les livres. L’entreprise doit pouvoir adapter son matériel.' },
      { t: '« Que me restera-t-il en main ? »', x: 'Une attestation datée et une garantie écrite. Ces deux feuilles servent au bailleur, à un acheteur ou à un héritier.' },
    ],
  },
  faq: [
    { q: 'Comment contrôler les meubles d’une succession avant de les partager à Bondy ?', a: 'Inspectez d’abord les lits, puis tout ce qui se trouvait dans les chambres. Retirez les tiroirs, éclairez les angles, passez la main sous les assises des fauteuils. Tant qu’un doute subsiste, aucun meuble ne quitte la maison. Une photo envoyée sur WhatsApp permet de savoir si l’on peut partager, ou s’il faut d’abord traiter la chambre concernée.' },
    { q: 'Une punaise de lit peut-elle vivre dans une voiture ?', a: 'Elle peut y passer, rarement y rester, car elle a besoin d’un dormeur régulier. Le danger vient du trajet : un sac, un duvet ou un fauteuil transporté dans le coffre. Aspirez les sièges, jetez le sac de l’aspirateur et lavez les plaids à 60 °C. Si vous êtes piqué au réveil, cherchez du côté du lit, pas du parking.' },
    { q: 'Une personne âgée peut-elle avoir des punaises sans se plaindre ?', a: 'Oui, une peau âgée réagit parfois très peu, et la vue ne permet pas de distinguer une tache de 1 mm. Regardez les draps et les coutures lors de vos visites, sans attendre des démangeaisons. Des points noirs près de l’oreiller justifient une photo. L’intervention s’organise ensuite à une heure qui respecte ses repas et ses soins.' },
    { q: 'Peut-on inviter des amis avant la fin du traitement ?', a: 'Pour un café, oui ; pour une nuit, attendez le second passage. Les manteaux restent dans l’entrée et les sacs loin des chambres. Un invité qui dort sur votre canapé crée un nouveau couchage, donc une nouvelle zone à contrôler. Une fois les dix à quinze jours passés et le contrôle effectué, la vie reprend son cours.' },
    { q: 'Que faire si un seul membre de la famille est piqué ?', a: 'Contrôler tous les lits malgré tout. Deux personnes piquées la même nuit ne réagissent pas de la même façon : l’une se couvre de boutons, l’autre ne voit rien. Le premier lit à examiner reste celui de la personne qui se gratte, suivi du plus proche. Notez les dates dans un carnet, elles orienteront le technicien.' },
    { q: 'Faut-il attendre d’être certain avant d’appeler en urgence ?', a: 'Non, une photo nette d’un insecte ou d’une tache suffit pour en parler. Nous vous disons gratuitement s’il s’agit d’une punaise de lit, d’une puce ou d’un simple coléoptère des tapis. Attendre la preuve parfaite laisse à une femelle le temps de pondre, et ses œufs éclosent en 7 à 15 jours.' },
  ],
}
export default plus
