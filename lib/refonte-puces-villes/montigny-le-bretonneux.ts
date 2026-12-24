// Puces à Montigny-le-Bretonneux : refonte des pages puces par ville (24/12/2026). Angle : maison ou bureau, origine des piqûres à comparer sur deux adresses.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/montigny-le-bretonneux.txt, infos.py et Insee RP 2023 ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('78423', 'Montigny-le-Bretonneux')
const WIKI_M = wiki('Montigny-le-Bretonneux', 'emplois, quartiers, Pas du Lac, Sourderie, Village, gare et communes limitrophes')
const INSEE = { label: 'Insee, dossier complet, Montigny-le-Bretonneux (78423) : logements, ménages et hôtels, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78423' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Des boutons aux chevilles le mardi soir, rien le dimanche. Vous retournez l’appartement, vous examinez le chat, et si l’explication se trouvait sous votre bureau ? À Montigny-le-Bretonneux, ville où l’on habite et où l’on travaille, il faut parfois comparer deux adresses avant d’en traiter une.',
  societe: {
    titre: 'Société de désinsectisation à Montigny-le-Bretonneux (78180) : puces au domicile, puces au travail, une seule méthode de recherche',
    paras: [
      'Le nord de la commune rassemble environ **40 000 emplois**, d’après Wikipédia, à quelques stations de bus ou quelques rues de quartiers d’habitation. Bien des personnes y partagent leur semaine entre une moquette de bureau et un tapis de salon. Quand des piqûres apparaissent, chacune des deux surfaces devient suspecte, et l’on traite parfois la mauvaise.',
      'Notre **société de désinsectisation** intervient dans les logements comme dans les bureaux. Cette double pratique a un avantage : nous ne partons pas du principe que le problème vient de chez vous. Nous demandons les jours, les heures, les pièces, les collègues ou les proches touchés. Une fois l’adresse établie, le raisonnement est identique partout : retrouver le sol où grandissent les larves, puis le traiter.',
      'Les techniciens, tous détenteurs du **Certibiocide**, arrivent de Saint-Maurice par l’A86 et la N12. Ils se déplacent chaque jour de la semaine, tard le soir si nécessaire, ce qui convient aux locaux occupés en journée. D’autres insectes piquent la nuit : si vos marques se trouvent sur les bras et le dos au réveil, lisez plutôt la page [punaises de lit à Montigny-le-Bretonneux](/punaises-de-lit/montigny-le-bretonneux).',
    ],
  },
  chiffres: [
    { valeur: '40 000', texte: 'emplois environ se concentrent au nord de la ville. Ce chiffre mesure l’activité, non les insectes ; il explique que la question « maison ou travail ? » revienne si vite dans la conversation.', source: WIKI_M },
    { valeur: '67 %', texte: 'des résidences principales datent de 1971 à 1990, l’époque de la ville nouvelle. Demandez-vous ce qui recouvre leurs sols aujourd’hui : une moquette collée se traite autrement qu’un carrelage.', source: INSEE },
    { valeur: '50 %', texte: 'd’une population de puces se présente sous forme d’œufs, 35 % de larves, 10 % de cocons. Autrement dit, neuf occupants sur dix, et même davantage, ne piquent personne pour l’instant.', source: WIKI_FLEA },
    { valeur: '12 à 174 jours', texte: 'pour boucler un cycle, selon la chaleur et l’humidité du lieu. Un local tempéré toute l’année et une entrée froide ne suivent donc pas le même calendrier.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Montigny-le-Bretonneux : les quartiers où l’on travaille, ceux où l’on rentre dormir',
    intro: 'Neuf quartiers composent la commune, et leurs journées ne se ressemblent pas. Certains se remplissent à neuf heures, d’autres à dix-neuf. Nous les abordons par cette horloge, car une puce pique qui se trouve là.',
    zones: [
      {
        nom: 'Le Pas du Lac et les immeubles de bureaux proches des voies',
        texte: 'C’est le quartier le plus étendu et la principale zone d’entreprises de la commune (Wikipédia). Un plateau de bureaux offre peu de cachettes en apparence : des tables, des cloisons, un sol continu. Mais **une moquette, un faux plancher ou un fauteuil en tissu** retiennent la poussière. Demandez si un chien vient au bureau certains jours, si une réserve au rez-de-chaussée abrite des rongeurs, si les locaux ont changé d’occupant. Trois réponses, et le tri est déjà avancé.',
        photo: photoVille('montigny-le-bretonneux', 'gare.jpg', 'Les quais et les voies de la gare de Saint-Quentin-en-Yvelines, avec de grands immeubles de bureaux clairs en arrière-plan', '**Bureaux au bord des voies** : quand les piqûres suivent les jours ouvrés, on compare le poste de travail et le salon avant de conclure.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Saint-Quentin-en-Yvelines_2013_-_08.jpg'),
      },
      {
        nom: 'Le quartier Saint-Quentin, commerces, études et logements mêlés',
        texte: 'Autour du canal et de la gare, on fait ses courses, on étudie, on travaille et l’on habite dans un même périmètre. L’emploi du temps devient alors le meilleur indice. Listez les **assises** de votre semaine : siège de train, fauteuil de salle d’attente, chaise de cantine, canapé d’un ami. Une seule revient-elle avant chaque série de boutons ? C’est par elle qu’il faut commencer, sans conclure tout de suite, car une réaction de la peau peut arriver avec retard.',
        photo: photoVille('montigny-le-bretonneux', 'canal.jpg', 'Le bassin du quartier Saint-Quentin à Montigny-le-Bretonneux, deux grands anneaux de métal sur des gradins et des immeubles modernes', 'Le **canal et ses immeubles** : ici, la journée se passe à cinq adresses différentes, et chacune se vérifie calmement.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bassin_Montigny-le-Bretonneux.jpg'),
      },
      {
        nom: 'Les Prés et le Plan de Troux, au milieu de la ville',
        texte: 'Entre le centre dense et le sud pavillonnaire, ces deux quartiers sont d’abord des lieux où l’on habite. On peut aussi y travailler, à domicile : **une journée à la maison** signifie huit heures de plus près du même tapis. Si vos piqûres suivent vos jours de télétravail, ne cherchez pas du côté de l’entreprise. Regardez sous la table qui vous sert de bureau, là où vos pieds restent posés et où le chat vient dormir.',
        photo: photoVille('montigny-le-bretonneux', 'allee-boite-livres.jpg', 'Boîte à livres blanche en forme de maison devant une clôture de ganivelles, quartier des Prés à Montigny-le-Bretonneux', 'Une **boîte à livres aux Prés** : les objets partagés ne sont pas des suspects, les tapis et les fauteuils récupérés méritent, eux, un coup d’œil.', 'Petit Chat', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Montigny-le-Bretonneux_-_Les_pr%C3%A8s_-_bo%C3%AEte_%C3%A0_livres.jpg'),
      },
      {
        nom: 'La Sourderie et ses immeubles au bord du bassin',
        texte: 'Quartier résidentiel le plus peuplé, la Sourderie accueille aussi l’hôtel de ville et les Arcades du Lac, dont les façades descendent jusqu’à l’eau. L’eau ne fait pas les puces, les étages ne les empêchent pas. **Un appartement au quatrième** reçoit un chien en visite aussi facilement qu’une maison. Nous y contrôlons l’entrée, le couchage de l’animal, le salon, puis les chambres. Si deux logements d’un même escalier sont piqués, le gestionnaire doit être averti.',
        photo: photoVille('montigny-le-bretonneux', 'arcades-lac.jpg', 'Les immeubles ocre à colonnes des Arcades du Lac, dont le pied plonge dans le bassin de la Sourderie, à Montigny-le-Bretonneux', 'Les **Arcades du Lac**, à la Sourderie : une adresse connue pour son architecture, où la recherche se fait pièce par pièce comme ailleurs.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Arcades_du_Lac_05.jpg'),
      },
      {
        nom: 'Le Village, le Plan de l’Église et le Manet : le soir au jardin',
        texte: 'Au plus vieux quartier de la ville, près de l’église Saint-Martin, succèdent vers le sud des rues de pavillons. On y rentre après le travail, on ouvre au chien, on s’assoit sur la terrasse. Des marques découvertes à 21 heures ont donc pu être faites **à deux endroits dans la même journée**. Inspectez l’ombre du cabanon, le panier du garage et le bas de l’escalier avant de téléphoner au service des locaux de votre employeur.',
        photo: photoVille('montigny-le-bretonneux', 'saint-martin-porche.jpg', 'L’église Saint-Martin de Montigny-le-Bretonneux, clocher de pierre à horloge et porche couvert d’un auvent en bois', 'L’**église Saint-Martin**, repère du Village : autour d’elle, les soirées se passent dehors et le chien participe à l’enquête.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Montigny-le-Bretonneux_2012_080.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Ce que l’on voit au bureau, ce que l’on voit à la maison : les signes de puces à Montigny-le-Bretonneux',
    intro: 'Un même insecte, deux décors. Sur une moquette grise éclairée au plafonnier, rien ne se remarque ; sur un drap clair, tout. Voici comment chercher chaque stade là où vous vous trouvez.',
    items: [
      {
        nom: 'La puce adulte : le seul témoin recevable',
        texte: 'Trois millimètres au plus, le dos sombre, le corps mince comme une graine posée sur la tranche. Au bureau, elle se repère sur une chaussette claire ; à la maison, dans le pelage ou sur le carrelage de la salle de bains. **Capturez-la** dans un tube ou sous un adhésif, et écrivez dessus le lieu et l’heure. Sans insecte, l’expression « il y a des puces » reste une hypothèse, chez vous comme dans l’open space.',
        photo: { ...PH_PUCE, legende: 'Une **puce adulte** : notez où elle a été prise, c’est l’étiquette qui départage les deux adresses.' },
      },
      {
        nom: 'La larve : la preuve que le lieu est habité',
        texte: 'Un adulte peut arriver par hasard dans un ourlet. Une larve, non : elle naît, mange et se cache au même endroit. Sa découverte sous une plinthe de bureau ou dans la descente de lit **désigne le foyer** bien mieux qu’une piqûre. Elle est claire, fine, sans pattes, et fuit la lumière. Regardez avec une lampe rasante, en écartant les fibres, le long des murs plutôt qu’au milieu du passage.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : où elle vit, l’infestation existe ; où elle manque, on cherche encore.' },
      },
      {
        nom: 'Le cocon : l’occupant des locaux fermés',
        texte: 'Bureaux clos en août, appartement quitté trois semaines, salle de réunion oubliée : au retour, les pas réveillent des puces restées à l’abri dans leur enveloppe. Le cocon s’attache aux fibres et aux recoins, il prend la couleur de la poussière. Une puce peut y patienter **une année entière** si le lieu reste frais. Une vague de piqûres le jour de la rentrée ne signifie donc pas que l’insecte est arrivé ce matin-là.',
        photo: { ...PH_COCONS, legende: 'Des **cocons contre une plinthe** : dans un local resté vide, ce sont eux qui expliquent un retour mouvementé.' },
      },
      {
        nom: 'Les piqûres : une date, pas une adresse',
        texte: 'Groupées et rouges, elles se placent en bas de la jambe, que l’on soit assis devant un écran ou debout dans sa cuisine. Leur forme ne dit pas où vous les avez reçues, et certaines personnes ne réagissent pas du tout. Relevez plutôt **les horaires et les lieux** sur dix jours. Une réaction qui s’étend, une surinfection ou une gêne inhabituelle se montrent à un médecin ou à un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : datez-les, puis placez-les sur votre emploi du temps de la semaine.' },
      },
    ],
  },
  local: {
    titre: 'Piqué chez soi ou au travail à Montigny-le-Bretonneux ? Comparer les deux adresses en dix jours',
    paras: [
      'Prenez une feuille et tracez deux colonnes, **« domicile » et « bureau »**. Chaque soir, inscrivez les heures passées dans chacune, les pièces, le siège, et le nombre de marques nouvelles. Ajoutez une ligne pour les autres lieux : trajet, sport, famille. Un week-end sans bouton suivi d’un lundi avec trois ne prouve rien à lui seul. Deux semaines qui se répètent, en revanche, commencent à dessiner une direction.',
      'Testez ensuite **ce qui se voit**. Enfilez des chaussettes blanches au bureau, un jour, et marchez lentement dans la zone suspecte ; faites de même chez vous un autre jour. Posez la main sous le plateau, soulevez le bord du tapis, vérifiez le panier de l’animal. N’oubliez pas la voiture : elle relie les deux adresses, et la couverture du chien y reste parfois toute l’année.',
      'Si les indices mènent aux locaux professionnels, **parlez-en sobrement**. Un message au responsable des locaux ou aux ressources humaines, avec la date, le bureau concerné et la photo de l’insecte, vaut mieux qu’une annonce à la machine à café. Proposez de demander aux collègues voisins s’ils ont remarqué la même chose. L’employeur ou le gestionnaire du bâtiment décide ensuite de l’inspection ; un salarié n’a pas à pulvériser quoi que ce soit sous son poste.',
      'Et si les deux colonnes se remplissent ? C’est possible : un propriétaire de chien qui l’emmène au travail relie deux tapis chaque semaine. Il faut alors traiter les lieux réellement touchés, faire voir l’animal au vétérinaire et suspendre ses déplacements quelques jours. L’issue peut aussi être bien plus simple : **une seule adresse**, un seul couchage, une surface bien délimitée. Pour les personnes sans animal, l’article [d’où viennent les puces quand on n’a ni chien ni chat](/blog/puces-maison-sans-animal) ajoute d’autres pistes.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Montigny-le-Bretonneux (78180) : logement ou plateau de bureaux, comment nous procédons',
    etapes: [
      { t: 'Situer le problème avant le déplacement', x: 'Votre relevé de piqûres, une photo de l’insecte et deux ou trois vues des pièces suffisent pour discuter. Pour un appartement, le traitement est proposé **dès 120 € TTC**. Une maison, un bureau ou un commerce reçoivent un devis gratuit adapté à leur surface.' },
      { t: 'Chercher le foyer, pas le coupable', x: 'Au domicile, nous examinons les lieux de repos de l’animal, les tapis, les plinthes, les fentes du sol. Au travail, les zones de moquette, les assises, les recoins peu nettoyés et les réserves. Nous cherchons des larves, des déjections sombres et des adultes, et nous le disons quand rien ne confirme la présence de puces.' },
      { t: 'Appliquer, puis laisser le lieu se reposer', x: 'Le produit réservé aux professionnels associe un effet sur les insectes présents et un **régulateur de croissance** contre les jeunes stades. Il est déposé là où les puces se développent. La vapeur sèche traite les tissus délicats. Chacun revient dans les pièces au moment indiqué par le technicien, pas avant.' },
      { t: 'Accompagner la reprise', x: 'La vie recommence, et avec elle les vibrations qui font sortir les dernières puces de leur cocon, durant deux semaines environ. L’aspirateur passe tous les jours ou un jour sur deux. Un second passage peut être prévu si besoin, chez vous comme dans des locaux occupés.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Montigny-le-Bretonneux (78180) : cinq cas types entre la maison et le bureau',
    cas: [
      { t: 'Trois collègues piqués, un seul a un chat', x: 'Situation type : l’équipe désigne aussitôt le propriétaire du chat. Pourtant son animal ne vient jamais dans les locaux, et chez lui personne ne se gratte. L’inspection doit porter sur la moquette commune et sur une réserve voisine. Accuser quelqu’un à partir de son animal fait perdre du temps, et pas seulement du temps.' },
      { t: 'Le chien du vendredi', x: 'Imaginons un bureau qui accueille un chien une fois par semaine, toujours sur le même plaid. Les piqûres commencent le lundi. L’animal voit son vétérinaire, le plaid part à la machine, et la zone où il dort est inspectée. Il ne revient qu’une fois le traitement terminé et son maître rassuré.' },
      { t: 'Le télétravailleur qui accuse l’open space', x: 'Deux jours sur site, trois jours à la maison, des boutons du mercredi au vendredi : le relevé renverse l’idée de départ. Dans ce cas type, les larves se trouvent sous la table de la chambre, au bord d’un tapis épais où dort la chatte. Le logement se traite, l’entreprise n’a rien à fermer.' },
      { t: 'Le nouveau bureau, l’ancienne moquette', x: 'Une petite société emménage dans des locaux restés inoccupés. La première semaine, les chevilles rougissent. Des cocons laissés par une période précédente sont une explication possible. Le locataire professionnel relit son bail, prévient son bailleur par écrit et nous demande un devis avant de remplir la pièce de cartons.' },
      { t: 'Le couple qui travaille au même endroit', x: 'Tous deux sont piqués, partagent la voiture, le canapé et l’employeur : la comparaison semble impossible. Ils regardent alors ce qui les sépare, l’étage au travail et le côté du lit à la maison. Un seul détail différent suffit parfois à faire avancer cette situation type.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à la maison ou au bureau à Montigny-le-Bretonneux : à qui s’adresser et qui commande le traitement ?',
    paras: [
      '**Au travail**, le salarié signale et l’entreprise organise. Celle-ci s’accorde ensuite avec son propriétaire selon le bail commercial ou professionnel, dont les règles diffèrent de celles d’un logement. Nous établissons le devis au nom de la structure qui passe commande. Nous ne tranchons pas la répartition entre un locataire professionnel et son bailleur, qui se lit dans leur contrat.',
      '**À la maison**, 55,6 % des ménages sont propriétaires et prennent donc la décision eux-mêmes. Les 43 % de locataires écrivent au bailleur dès les premiers signes. L’article 6 de la loi du 6 juillet 1989 demande que le logement soit remis exempt d’espèces nuisibles et de parasites. Si l’infestation se rattache à un animal arrivé plus tard, la charge revient plutôt à l’occupant. L’ADIL aide à démêler les situations ambiguës.',
      '**Dans les parties communes**, un hall de résidence ou un sous-sol se signale au syndic. Leur désinsectisation peut faire partie des charges que le bailleur récupère. Et si vous exercez votre activité chez vous ? Le logement reste un logement : votre bail d’habitation, le règlement de copropriété et l’origine des puces comptent plus que votre métier. Voyez aussi [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment savoir si les puces viennent de mon bureau ou de mon appartement ?', a: 'En comparant les jours, puis en cherchant un insecte dans les deux lieux. Notez les nouvelles marques pendant une dizaine de jours avec l’endroit où vous étiez assis. Le tableau oriente, il ne prouve pas ; la découverte d’une puce ou d’une larve, elle, permet de conclure.' },
    { q: 'Puis-je rapporter des puces du travail à Montigny-le-Bretonneux ?', a: 'Oui, un adulte peut voyager dans un ourlet ou un sac posé au sol. Sans animal chez vous pour la nourrir, une puce isolée a moins de chances de fonder une colonie. Secouez vos vêtements dehors, lavez-les, et surveillez le couchage de votre chat si vous en avez un.' },
    { q: 'Et l’inverse : est-ce que je risque de contaminer mes collègues ?', a: 'Vous n’êtes pas un hôte durable pour la puce du chat, qui saute, pique et redescend. Le risque vient surtout d’un objet ou d’un animal que vous emmenez. Laissez à la maison le plaid et le chien, portez des affaires propres, et vous pouvez aller travailler normalement.' },
    { q: 'Mon employeur doit-il fermer le bureau à cause de puces ?', a: 'Cela dépend de l’étendue et de l’organisation des locaux ; aucune règle unique ne s’applique à chaque cas. Il est possible d’isoler une salle, de déplacer quelques postes et de traiter en dehors des heures de travail. Le technicien indique ensuite quand la zone peut être réoccupée.' },
    { q: 'Que dois-je écrire à mon responsable ?', a: 'Quatre éléments : la date, l’emplacement exact, le nombre de personnes piquées qui acceptent d’être citées et la photo de l’insecte. Demandez une inspection des lieux plutôt qu’un traitement immédiat. Gardez un ton neutre et ne mentionnez pas l’animal d’un collègue comme une cause établie.' },
    { q: 'Faut-il traiter mon logement par précaution si le bureau est infesté ?', a: 'Non. Un traitement se justifie quand des puces sont présentes, pas quand elles pourraient l’être. Contrôlez l’entrée, la chambre et le panier de l’animal pendant quelques semaines. En cas de découverte, vous agirez tôt, sur une surface réduite, avec une raison précise.' },
    { q: 'Une moquette de bureau est-elle plus exposée qu’un sol dur ?', a: 'Elle offre plus de cachettes aux jeunes stades, puisque les fibres retiennent les œufs et la poussière. L’aspirateur en retire environ 90 % des œufs, mais laisse la plus grande part des larves. Un sol dur n’est pas exempt pour autant : ses joints, ses bords et le dessous des meubles se regardent aussi.' },
    { q: 'Mon travail m’amène chez des particuliers toute la journée : comment me protéger ?', a: 'Gardez un sac fermé, évitez de le poser sur un tapis, regardez le bas de votre pantalon avant de remonter en voiture. Rentré chez vous, changez de tenue dans l’entrée si une visite vous a paru douteuse. Un chat qui vient vous accueillir mérite ses soins habituels chez le vétérinaire.' },
    { q: 'Les transports, bus ou RER, peuvent-ils être en cause ?', a: 'C’est une hypothèse faible tant qu’aucun insecte n’a été vu. Les trajets durent peu et la puce du chat s’installe près d’un animal. Avant de soupçonner un siège de train, examinez les lieux où vous restez plusieurs heures par jour, assis, les pieds au même endroit.' },
    { q: 'J’habite un pavillon au Manet et je travaille au Pas du Lac : par où commencer ?', a: 'Par la maison si vous avez un animal, un jardin où un chat s’abrite ou des bruits de rongeurs. Par le bureau si plusieurs collègues sont touchés et que personne ne l’est chez vous. Dans le doute, faites les deux inspections à la lampe avant de demander un devis.' },
    { q: 'La base de loisirs et l’étang de Saint-Quentin apportent-ils des puces en ville ?', a: 'Un chien en promenade peut croiser un animal sauvage ou un congénère porteur ; ce n’est pas une raison de fuir la promenade. L’étang, lui, ne produit pas de puces. Séchez et peignez l’animal au retour, puis respectez les dates données par le vétérinaire.' },
    { q: 'Pouvez-vous traiter un bureau le soir ou le samedi ?', a: 'Oui, nous travaillons tous les jours, soirées et week-ends compris. Préparez un plan simple, indiquez les accès, prévoyez une personne pour ouvrir. Les sols doivent être dégagés, câbles et cartons compris. En cas d’**urgence**, dites combien de personnes occupent la zone et quand elles reviennent.' },
    { q: 'Quel est le prix d’un traitement anti-puces à Montigny-le-Bretonneux ?', a: 'Pour un appartement, à partir de **120 € TTC**. Pour une maison, un bureau, un commerce ou un hôtel, le montant est fixé par un devis gratuit, d’après la surface et les textiles. Le détail des critères se trouve sur la page [tarif puces](/tarifs/puces).' },
    { q: 'Vos techniciens restent-ils discrets dans une entreprise ?', a: 'Oui. Un véhicule banalisé peut être demandé, et l’horaire choisi pour éviter la pause déjeuner ou l’accueil des clients. Désignez un interlocuteur unique : il reçoit les consignes, les transmet à l’équipe et récupère l’attestation après l’intervention.' },
    { q: 'Pourquoi suis-je le seul piqué de l’étage ?', a: 'Les peaux ne réagissent pas toutes, les chevilles ne sont pas toutes découvertes, et un poste près d’un recoin n’équivaut pas à un poste près d’une fenêtre. Être seul n’écarte donc pas la puce. Cela ouvre aussi d’autres explications : allergie, autre insecte, foyer à la maison. Cherchez un spécimen.' },
    { q: 'Et si ce sont des aoûtats ou des moustiques ?', a: 'La confusion est banale après une soirée sur l’herbe ou près d’un point d’eau. La puce se voit à l’œil nu et bondit, le moustique vole, l’aoûtat est minuscule. Le guide [piqûre de punaise, de puce ou de moustique](/blog/piqures-punaise-puce-ou-moustique-difference) aide à comparer sans remplacer l’avis d’un médecin.' },
    { q: 'Mon entreprise a des souris : peut-il y avoir des puces avec ?', a: 'Oui, des rongeurs peuvent en porter. Retirer un nid sans se préoccuper des insectes qui l’occupent laisse un problème derrière soi. Nous traitons les deux nuisibles, en ville comme chez vous ; la page [souris à Montigny-le-Bretonneux](/souris/montigny-le-bretonneux) décrit cette partie du travail.' },
    { q: 'Combien de temps faut-il encore aspirer après le traitement ?', a: 'Au moins durant les deux premières semaines, tous les jours ou un jour sur deux. Dans un bureau, prévenez la société ou la personne qui fait le ménage, pour qu’elle ne lessive pas les bords et vide l’aspirateur dehors. Des puces encore vues après quatre semaines justifient un appel.' },
    { q: 'Un enfant peut-il tomber malade à cause des puces de la maison ?', a: 'Les démangeaisons sont l’ennui principal. Il existe aussi un ténia que transmet, rarement, l’ingestion accidentelle d’une puce. Lavez les mains, coupez les ongles courts, évitez les jeux sur le tapis infesté. Le médecin est le bon interlocuteur si l’enfant se plaint d’autre chose.' },
    { q: 'Quelles villes proches couvrez-vous, à domicile et au bureau ?', a: 'La commune touche Trappes à l’ouest, où nous luttons contre les [puces à Trappes](/puces/trappes), mais aussi Guyancourt, Voisins-le-Bretonneux, Bois-d’Arcy, Saint-Cyr-l’École et Magny-les-Hameaux. Toute la zone est présentée sur la page [puces dans le département des Yvelines](/puces/yvelines).' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_M, INSEE, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Montigny-le-Bretonneux : trancher entre maison et travail, puis traiter',
      points: [
        '**Un relevé sur dix jours** : lieu, heure, siège, nouvelles marques.',
        '**Un insecte capturé** pèse plus que dix piqûres racontées.',
        '**Une larve** indique le vrai foyer ; un adulte seul a pu voyager.',
        '**Au bureau**, on signale, on ne pulvérise pas ; l’entreprise passe commande.',
        '**À la maison**, l’animal va chez le vétérinaire et nous traitons le logement.',
        '**Les prix** : appartement dès 120 € TTC, maison et locaux professionnels sur devis.',
        '**Une année de garantie** et une attestation, quel que soit le lieu traité.',
      ],
    },
    barometre: 'Logements, hôtels et emplois : ces chiffres décrivent la ville sans rien dire de ses puces. Les données sur l’insecte proviennent des publications citées en fin de page.',
    interventionNote: 'Vous savez déjà que le foyer est chez vous ? Passez directement à notre page [traitement des puces à domicile](/services/puces). Vous doutez encore de l’insecte ? L’outil [reconnaître le nuisible](/identifier-nuisible) vous évite de comparer des boutons.',
    methodes: {
      titre: 'Élimination des puces à Montigny-le-Bretonneux : adapter chaque moyen au logement et au bureau',
      intro: 'Un salon habité jour et nuit et un plateau vide le week-end n’offrent pas les mêmes possibilités. Le principe reste commun : agir sur l’animal quand il y en a un, sur le sol dans tous les cas.',
      items: [
        { t: 'Aspirer selon l’usage du lieu', x: 'À domicile, vous choisissez l’heure et la lenteur. Au bureau, il faut demander un passage appuyé sous les tables et derrière les caissons, là où le ménage courant ne va pas. Partout, le contenu de l’appareil quitte le bâtiment dans un sac fermé.' },
        { t: 'Laver ce qui passe d’une adresse à l’autre', x: 'Le plaid du chien, la housse du siège auto, le coussin que l’on emporte : voilà les vrais traits d’union. Un lavage à 60 °C règle leur cas quand le tissu le permet. Les dossiers et les ordinateurs n’en ont pas besoin.' },
        { t: 'Chauffer les tissus fixes', x: 'La vapeur sèche convient à un canapé comme à une assise de bureau en tissu. Le technicien l’emploie sur des zones choisies. Son effet s’arrête avec le passage de l’appareil, elle complète donc le traitement du sol.' },
        { t: 'Protéger l’animal', x: 'Le chien qui accompagne son maître au travail reçoit des soins chez le vétérinaire, comme les autres animaux du foyer. Nous n’appliquons rien sur lui, et nous vous indiquons quand il peut retrouver les pièces.' },
        { t: 'Laisser agir le produit professionnel', x: 'Il est posé une fois les lieux vides, sur les surfaces utiles. Le régulateur de croissance interrompt le développement des plus jeunes. Le nettoyage à l’eau des bords attend le feu vert du technicien, même si une réunion importante est prévue.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos deux adresses à la même société de désinsectisation à Montigny-le-Bretonneux',
      items: [
        { t: 'Un regard neutre', x: 'Nous n’avons aucune raison de préférer que le foyer soit chez vous ou chez votre employeur. Nous cherchons la larve, et nous vous montrons où elle se trouve.' },
        { t: 'Des horaires décalés', x: 'Un logement se traite le soir après le travail, un bureau le soir après les salariés. Les deux sont possibles, dimanche compris.' },
        { t: 'Un langage compréhensible', x: 'Une famille et un responsable de site reçoivent les mêmes explications, sans jargon : ce qui est touché, ce qui est fait, ce qu’il reste à faire.' },
        { t: 'Une lutte qui dépasse la puce', x: 'Rongeurs dans une réserve, autre insecte piqueur, simple moucheron : si la puce n’est pas en cause, nous vous le disons avant d’ouvrir le pulvérisateur.' },
        { t: 'Un certificat professionnel', x: 'Le Certibiocide de nos techniciens atteste leur formation à l’usage des produits. Il compte pour un particulier, et davantage encore pour un établissement qui reçoit du public.' },
        { t: 'Un papier pour chaque interlocuteur', x: 'L’attestation d’intervention se transmet au bailleur, au syndic, au service des locaux ou au client qui la demande.' },
      ],
    },
    attente: {
      titre: 'Avant l’intervention à Montigny-le-Bretonneux : préparer son salon, préparer son plateau',
      faire: [
        'Apporter **le relevé** des piqûres et l’insecte conservé, s’il y en a un.',
        '**Au logement** : lever les tapis, vider le bas des placards, dégager le tour du canapé.',
        '**Au bureau** : soulever câbles, corbeilles, cartons et repose-pieds.',
        'Prévenir **la personne chargée du ménage**, pour qu’elle passe avant nous et non juste après.',
        'Prévoir une **autre pièce** pour l’animal, ou une autre journée pour le chien de l’équipe.',
      ],
      eviter: [
        'Lancer un **sondage général** avant d’avoir trouvé un seul insecte.',
        'Déplacer un **fauteuil suspect** dans la salle voisine ou jusqu’à votre salon.',
        'Placer un **insecticide de placard** sous un poste de travail.',
        'Désigner **un collègue** parce qu’il a des animaux.',
        'Annuler le rendez-vous après **deux jours tranquilles**, à la maison comme au bureau.',
      ],
      note: 'Vous rentrez de congés et les piqûres commencent le premier jour ? Lisez [les puces d’un logement resté vide](/blog/puces-retour-de-vacances-logement-vide) : le mécanisme décrit vaut aussi pour une salle fermée pendant l’été.',
    },
    tarifsIntro: 'Un appartement est proposé dès 120 € TTC. Pour le reste, nous ne donnons pas de chiffre au hasard : une maison à étage, trois bureaux cloisonnés et un plateau moquetté demandent des temps différents. Le devis précise l’adresse, les surfaces retenues et ce que comprend le traitement.',
    garantie: {
      titre: 'Un an de garantie à Montigny-le-Bretonneux : suivre l’évolution sans confondre les deux lieux',
      paras: [
        'La garantie porte sur l’adresse que nous avons traitée. Gardez donc votre tableau à deux colonnes un mois de plus. S’il se remplit encore du côté traité au-delà de la quatrième semaine, appelez-nous : nous revenons sur les cachettes, sur l’animal, sur d’éventuels rongeurs, et un nouveau traitement peut être décidé.',
        'S’il se remplit de l’autre côté, il s’agit peut-être d’un second foyer, jamais examiné. C’est une bonne nouvelle à sa manière, car vous saurez où regarder. Dans l’intervalle, quelques puces isolées pendant une quinzaine de jours restent compatibles avec un traitement réussi : elles étaient enfermées dans leur cocon le jour de notre venue.',
      ],
    },
    pros: {
      titre: 'Bureaux, hôtels et commerces de Montigny-le-Bretonneux : répondre à un signalement de puces sans affoler les équipes',
      intro: 'L’Insee recense **7 hôtels et 565 chambres** dans la commune, à côté d’un vaste parc de bureaux. Un signalement s’y gère en trois temps : vérifier, isoler, traiter. Chaque site reçoit un devis gratuit.',
      items: [
        { t: 'Responsables de bureaux', x: 'Rassemblez les signalements sur un plan au lieu de compter les plaintes. S’ils se groupent près d’une salle, commençons là. Le traitement a lieu portes closes, et l’équipe revient au moment indiqué.' },
        { t: 'Hôtels', x: 'Les occupants d’une chambre changent vite, les cocons restent. Fermez la chambre concernée, conservez l’insecte, ne transférez pas la literie. La moquette du couloir et les chambres proches se regardent aussi, avec l’accord de la direction.' },
        { t: 'Commerces et restaurants', x: 'Entre une galerie marchande et une réserve, les puces accompagnent plutôt un rongeur ou un animal qu’un client. Nous cherchons cette origine et planifions l’intervention hors ouverture.' },
        { t: 'Copropriétés, foyers et Ehpad', x: 'Le gestionnaire indique les accès, les personnes fragiles et les horaires à éviter. Le hall ou la salle commune se traite avec son accord, les logements avec celui de leurs occupants.' },
      ],
    },
    prevention: {
      titre: 'Éviter que les puces voyagent entre maison et bureau : cinq règles faciles à tenir à Montigny-le-Bretonneux',
      items: [
        { t: 'Une couverture par lieu', x: 'Le chien admis au travail y garde son propre plaid, lavé sur place ou en fin de semaine. Celui de la maison reste à la maison.' },
        { t: 'Un sac qui ne touche pas le tapis', x: 'Un crochet sous la table, une chaise, une étagère : trois solutions gratuites pour un sac qui voyage tous les jours.' },
        { t: 'Un soin vétérinaire à jour', x: 'Avant d’emmener un animal chez des collègues, vérifiez la date du dernier traitement, et repoussez la venue s’il se gratte.' },
        { t: 'Une reprise bien préparée', x: 'Après une fermeture, aérez, aspirez les bords de la moquette et regardez vos chevilles la première semaine, chez vous et au travail.' },
        { t: 'Un signalement sans gêne', x: 'Une équipe où l’on peut dire « j’ai trouvé une puce » sans être montré du doigt règle l’affaire plus tôt.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Montigny-le-Bretonneux (78180) : une équipe piquée ce matin, une famille piquée ce soir',
      paras: [
        '**Au bureau** : évacuez la zone sans évacuer l’immeuble, gardez l’insecte, fermez la porte, interdisez les aérosols improvisés. **À la maison** : isolez l’animal sur un sol facile à nettoyer, ensachez son couchage, aspirez la chambre. Dans les deux lieux, une personne qui gonfle du visage ou respire mal relève du 15, sans attendre notre avis.',
        'Appelez le **07 68 07 72 19** ou envoyez vos photos par WhatsApp. Précisez l’adresse à traiter, la surface et l’heure à laquelle les lieux se vident. Dites-nous si l’urgence concerne le logement ou l’entreprise. Notre exterminateur vous propose un créneau selon les disponibilités de l’équipe et vous indique la préparation minimale, celle qui permet vraiment de se débarrasser des puces.',
      ],
    },
    mairieNote: 'La mairie de Montigny-le-Bretonneux n’intervient ni dans un appartement privé ni dans les locaux d’une entreprise. Prévenez-la pour un animal errant ou des rongeurs vus sur la voie publique. Dans un immeuble, le bon contact reste le syndic ou le bailleur ; au travail, le responsable des locaux.',
  },
}

export default fiche
