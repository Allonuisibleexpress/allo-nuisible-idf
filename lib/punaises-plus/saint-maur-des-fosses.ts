import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94068',
  signes: {
    titre: 'Dans les chambres de Saint-Maur-des-Fossés : où se lisent les traces de punaises de lit',
    intro: 'Une maison offre plus de recoins qu’un appartement, mais l’insecte ne s’éloigne guère d’un dormeur. Faites le tour des lits, y compris de ceux qui ne servent que le week-end.',
    items: [
      'Un corps ovale, couleur acajou, visible à l’œil nu. Dans une chambre mansardée du **Parc**, éclairez l’angle entre la soupente et le sommier : la lumière n’y arrive jamais.',
      'La plus jeune mesure à peine 1,5 mm. Sur un drap bleu ou gris, elle passe pour une peluche ; un drap blanc posé pour la nuit la trahit.',
      'Collés un par un ou en petits groupes dans les mortaises d’un **lit de famille**. Une loupe d’écolier permet de distinguer l’œuf intact de la coquille déjà ouverte.',
      'De l’encre séchée sur un montant, derrière une médaille, au revers d’un dosseret. À Saint-Maur, le lit ancien se retourne, il ne se regarde pas seulement de face.',
      'Des boutons qui grattent au petit matin, sur le côté du corps découvert. Notez la chambre et la date : dans une maison, cela dit où commencer.',
      'Un amas au creux d’un assemblage, entouré de peaux vides et de taches qui se chevauchent. Prenez-le en photo et refermez la porte, sans rien déplacer vers le jardin.',
    ],
  },
  chiffres: {
    titre: 'Saint-Maur-des-Fossés en chiffres : pourquoi les punaises de lit s’y cherchent pièce par pièce',
    intro: 'De grands logements, des propriétaires installés de longue date, des enfants qui partent et reviennent : la presqu’île ne ressemble pas à ses voisines. Le tableau traduit ces données en consignes pratiques.',
    lignes: [
      { i: 'Maisons', v: '12 859, soit 33,0 % des logements', x: 'Un logement sur trois a son propre escalier : l’insecte circule entre vos chambres avant d’aller chez quiconque.' },
      { i: 'Logements de cinq pièces ou plus', v: '9 075, soit 25,6 %', x: 'La catégorie des maisons familiales. Un plan des couchages, dessiné sur une feuille, fait gagner une heure le jour de la visite.' },
      { i: 'Propriétaires occupants', v: '21 913, soit 61,7 %', x: 'Vous choisissez l’entreprise et vous gardez les documents : rangez l’attestation avec les diagnostics de la maison.' },
      { i: 'Ancienneté des propriétaires', v: '18,8 ans en moyenne', x: 'Le grenier et les chambres vides se remplissent avec les années, et personne n’y dort plus depuis longtemps.' },
      { i: 'Résidences principales de 1946 à 1970', v: '12 344, soit 35,4 %', x: 'Le premier groupe d’âge du bâti local : planchers en bois à l’étage, placards sous pente, plinthes clouées.' },
      { i: 'Personnes de 65 à 79 ans', v: '10 704, soit 14,0 % des habitants', x: 'Des grands-parents qui voyagent, reçoivent et gardent les petits : trois raisons de vérifier la literie d’appoint.' },
      { i: 'Couples avec enfants', v: '9 271 ménages, soit 26,0 %', x: 'Plusieurs lits, plusieurs cartables tous à contrôler le même soir. Un tableau à cocher évite les oublis.' },
      { i: 'Logements vacants', v: '2 685', x: 'Une maison en succession ou en attente de vente garde ses lits et ses fauteuils. On les inspecte avant de les distribuer.' },
      { i: 'Hôtels', v: '3 établissements, 104 chambres', x: 'Une offre réduite : les visiteurs de passage dorment aussi chez l’habitant, d’où l’importance de la chambre d’amis.' },
    ],
    note: 'Valeurs de l’Insee : recensement de 2023, sauf les hôtels, comptés au 1er janvier 2026. Elles parlent des murs et des habitants, pas des insectes. L’enquête nationale de l’Anses, qui porte sur les foyers infestés, est résumée dans notre [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Maison, étage loué ou résidence : votre traitement des punaises de lit à Saint-Maur-des-Fossés',
    intro: 'Deux maisons de la même rue peuvent demander deux plans d’action différents. Ce tableau part du lieu, puis va vers la méthode.',
    lignes: [
      { l: 'Grande maison de La Varenne', risque: 'Suite parentale, chambres des enfants, bureau avec canapé', methode: 'Inspection de tous les couchages, **cryogénie** et vapeur là où c’est nécessaire', preparer: 'Fermer les pièces saines, limiter les allées et venues' },
      { l: 'Maison ancienne du Vieux Saint-Maur', risque: 'Lit en noyer, parquet à larges lames, alcôve', methode: '**Vapeur sèche** dosée sur le bois, froid sur les tissus', preparer: 'Retirer les bibelots, laisser les meubles lourds en place' },
      { l: 'Appartement à Adamville', risque: 'Chambre donnant sur la cage d’escalier, canapé d’angle', methode: 'Protocole **mixte**, avec vérification des murs communs', preparer: 'Avertir le syndic si le palier est concerné' },
      { l: 'Studio indépendant dans un pavillon', risque: 'Clic-clac, placard mitoyen avec la maison', methode: 'Traitement du studio et contrôle de la pièce contiguë', preparer: 'Laisser l’occupant laver son linge à part' },
      { l: 'Résidence côté Saint-Maur-Créteil', risque: 'Chambres superposées, gaine près de la penderie', methode: 'Insecticide dans les fentes, vapeur sur la literie', preparer: 'Écrire au bailleur, joindre les photos' },
      { l: 'Maison en succession, meublée', risque: 'Matelas anciens, fauteuils à crin, armoires pleines', methode: 'Inspection avant tri, puis traitement des pièces retenues', preparer: 'Suspendre le partage des meubles entre héritiers' },
    ],
    fin: 'Pour une maison, le devis dépend du nombre de chambres touchées et du mobilier ; il est gratuit et s’établit sur photos. Un studio ou un T1 se traite dès 290 € TTC. Voir le détail sur la page [tarifs des punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'La maison saint-maurienne face aux punaises de lit : guide de l’entrée au grenier',
    intro: 'Sur la presqu’île, l’insecte arrive dans un bagage ou un meuble plus sûrement que par un mur. Ce guide suit donc les objets et les personnes qui passent la porte.',
    blocs: [
      {
        t: 'La chambre d’amis, cette pièce que l’on ferme et que l’on oublie',
        paras: [
          'Elle sert à Noël, à Pâques, un week-end de juin. Le reste du temps, la porte reste close et le lit reçoit les manteaux d’hiver. Personne n’y dort, donc personne n’y est piqué : le signal d’alarme habituel ne fonctionne pas. Quand une cousine se plaint enfin au petit déjeuner, on remonte difficilement à la visite précédente.',
          'Adoptez un rituel de départ. Une fois les invités partis, on défait le lit sans attendre, on lave à 60 °C, puis on laisse le matelas **nu et visible** pendant une semaine. Un passage de lampe le septième jour et la literie retourne en place. Cela prend cinq minutes et remplace bien des regrets. Si une trace apparaît, vous savez aussi à quelle visite la rattacher, ce qui permet d’avertir la bonne personne.',
          'Allégez aussi le décor. Une chambre d’appoint n’a pas besoin de coussins brodés, d’un tapis épais ni d’une pile de couvertures de réserve. Un sommier à lattes, un matelas sous housse zippée, une chaise : voilà une pièce que l’on contrôle d’un coup d’œil. Les housses utiles et celles qui ne servent à rien sont comparées [dans cet article](/blog/housse-anti-punaises-de-lit).',
        ],
      },
      {
        t: 'Vider la maison des parents : trier sans disperser',
        paras: [
          'Une succession met les meubles sur la route. La commode part à Adamville, le lit chez un neveu, deux fauteuils dans un garage. Si une punaise s’y trouve, plusieurs foyers peuvent être touchés en une journée, et le plus gêné des héritiers n’osera pas le dire. Commencez par **inspecter ensemble**, avant de coller des étiquettes de couleur sur le mobilier.',
          'Procédez pièce par pièce, en finissant par les chambres. Un matelas ancien que personne ne garde s’emballe de film plastique et se ficelle dans la chambre, avec la mention « infesté » si c’est le cas. Prenez rendez-vous pour l’enlèvement plutôt que de le laisser devant le portail. Un passant bien intentionné l’emporterait dans l’heure.',
          'Le linge de maison fait l’objet d’un tri à part. Les draps brodés supportent en général un lavage chaud, les couvertures de laine non. Emballez ces dernières sans les secouer, puis demandez-nous conseil. Si un doute existe sur l’ensemble de la maison, la détection canine, proposée sur devis, permet de savoir quelles pièces sont concernées avant de déménager quoi que ce soit. Les héritiers disposent alors d’une base commune, plus facile à accepter que l’intuition de l’un d’entre eux.',
        ],
      },
      {
        t: 'Lycéens, étudiants, jeunes adultes : les allers-retours du dimanche soir',
        paras: [
          'La commune compte 8 749 habitants de 15 à 24 ans et plusieurs lycées. Certains de ces jeunes ont un pied ailleurs : un internat, une chambre en ville, un stage, un séjour de ski. Ils rentrent le vendredi avec un sac de linge sale et repartent le dimanche avec du propre. Le sac, lui, n’est jamais lavé.',
          'C’est pourtant par lui qu’il faut commencer. Choisissez un modèle en toile sans doublure, qui passe en machine avec le reste. Videz-le **directement devant le hublot**, puis suspendez-le dans la buanderie. Un sac à dos qui ne se lave pas s’aspire coutures ouvertes, poche par poche, embout fin. Les gares du RER A et les bancs du quai ne sont pas en cause : c’est la chambre de destination qui compte, celle où le sac passe cinq nuits au pied d’un lit.',
          'Parlez du sujet sans dramatiser. Un adolescent qui craint les reproches cachera ses piqûres et dormira chez un ami, ce qui étend le problème à une deuxième famille. Dites-lui ce qu’il doit regarder, donnez-lui la lampe et le numéro. Nos conseils sur les vêtements, du manteau au jogging, se trouvent dans [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
      {
        t: 'Louer une partie de sa maison : étage, sous-sol ou dépendance',
        paras: [
          'Un rez-de-jardin transformé en studio, un étage donné en location, une dépendance prêtée à une jeune fille au pair. Dans une ville de maisons, ces arrangements rendent service à tout le monde. Le bailleur et l’occupant partagent alors un mur, une chaudière, parfois une entrée. Cette proximité change les règles : chacun doit pouvoir signaler une trace à l’autre sans craindre pour son bail ni pour son loyer.',
          'Si vous louez, la loi du 6 juillet 1989 vous demande de fournir un logement exempt de nuisibles. Faites plus simple encore : montrez le lit au futur locataire, soulevez le matelas devant lui, prenez deux photos et joignez-les à l’état des lieux. **Ce geste protège les deux parties** et prend moins de temps que le relevé des compteurs.',
          'Quand le studio est touché, la tentation consiste à ne rien dire à la famille du dessus. Faites l’inverse. La cloison qui sépare les deux logements porte des prises, une trappe, une porte condamnée. Le technicien doit voir les deux côtés pour tracer la limite du traitement. Un seul rendez-vous suffit si les accès sont prévus. Pensez à la jeune fille au pair ou à l’étudiant qui part en congé : laissez-lui le temps de ranger ses affaires et de confier sa clé.',
        ],
      },
      {
        t: 'Meubles de famille et trouvailles : dater le bois, puis le retourner',
        paras: [
          'Un secrétaire chiné, un lit bateau hérité, une bergère recouverte trois fois : ces pièces ont vécu dans d’autres chambres que la vôtre. L’âge du meuble n’y change rien, sa **dernière adresse** compte seule. Demandez au vendeur où il se trouvait le mois dernier. « Dans une chambre » appelle une inspection complète, « dans une boutique depuis un an » également, mais plus courte.',
          'Travaillez dehors, à la lumière du jour, sur une bâche claire. Couchez le meuble sur le flanc, tapotez les assemblages avec un manche de tournevis et regardez ce qui tombe. Sondez les têtes de clou d’un fauteuil avec une carte rigide. Un siège garni, dont l’intérieur est inaccessible, demande une décision franche : traitement professionnel ou renoncement. Pensez aussi au dessous des tiroirs et au dos en contreplaqué, que personne ne regarde. Aux Mûriers comme à Champignol, une allée de garage ou une terrasse offre la place nécessaire ; profitez-en, un appartement n’a pas ce luxe.',
          'Méfiez-vous des recettes. Le vinaigre, l’essence de lavande et la cire ne tuent pas des œufs collés au fond d’une mortaise. La vapeur sèche y parvient, à condition de doser la chaleur pour ne pas décoller un placage. C’est un geste d’exterminateur habitué au bois, et nous vous dirons si votre meuble s’y prête.',
        ],
      },
      {
        t: 'Garder ses petits-enfants : deux maisons, une seule vigilance',
        paras: [
          'Le mercredi chez mamie, les vacances chez papi : le lit parapluie sort du placard, la peluche change d’adresse, l’oreiller préféré voyage dans la voiture. Rien d’alarmant, à condition que les deux maisons se parlent. Si l’une découvre une trace, l’autre inspecte le soir même le couchage de l’enfant, le siège auto et le coin où l’on pose les sacs.',
          'Pour les grands-parents, le contrôle du lit peut devenir pénible : un matelas pèse lourd, les genoux protestent. Demandez à un proche de le soulever lors d’une visite, ou photographiez les coutures par en dessous, le bras tendu avec un téléphone. L’image agrandie vaut mieux que des lunettes et une lampe tenue de travers.',
          'Réservez aux enfants un nécessaire qui reste sur place : pyjama, brosse, doudou de secours. Moins il circule d’objets, moins l’insecte a d’occasions. Et si la maison doit être traitée, prévoyez que les petits dorment chez eux quelques nuits, puis reviennent après l’aération indiquée par le technicien. Les réponses à leurs parents sont dans [comment savoir si on a des punaises](/blog/comment-savoir-si-on-a-des-punaises-de-lit).',
        ],
      },
      {
        t: 'Quand toute une maison est touchée : garder la tête froide',
        paras: [
          'Trois chambres, un palier, un canapé. Le premier réflexe est de déménager tout le monde au salon ; le second, de condamner l’étage. Ni l’un ni l’autre n’aide. Un étage sans dormeur pousse les insectes à descendre l’escalier. Gardez chacun **dans sa chambre habituelle**, avec un linge propre et un lit écarté des murs.',
          'Dressez ensuite un plan. Une croix rouge là où l’insecte a été vu, une bleue là où quelqu’un est piqué, un point d’interrogation ailleurs. Ce dessin sert au devis : nous savons combien de lits démonter, combien de mètres de plinthes suivre et s’il faut un ou plusieurs techniciens. Vous évitez de payer pour des pièces indemnes et nous arrivons avec le bon matériel. Ajoutez les absences : une chambre libérée depuis trois semaines n’a pas le même statut qu’une chambre occupée hier soir.',
          'Enfin, répartissez les rôles. L’un lave, l’autre ensache, un troisième tient la liste des sacs numérotés. Pas de grand rangement, pas de meuble porté dans le jardin. Le dîner peut très bien se prendre sur des chaises pliantes ce soir-là. Un traitement des punaises de lit bien conduit tient en deux passages, y compris à cinq chambres, pourvu que personne n’ait dispersé les insectes la semaine précédente.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Une maison de Saint-Maur-des-Fossés, deux chambres et des punaises de lit : le film des opérations',
    intro: 'Imaginons un pavillon de cinq pièces, un couple, deux adolescents et une chambre d’amis où un oncle a dormi à la Toussaint. Le fils aîné se gratte depuis dix jours.',
    etapes: [
      { t: 'L’alerte', x: 'Les parents retournent le lit du garçon, puis celui de la chambre d’amis. Des points noirs dans les deux : ils nous écrivent sur WhatsApp, plan de l’étage à l’appui.' },
      { t: 'L’accord', x: 'Le devis couvre deux chambres et l’inspection des autres. La famille demande un véhicule discret, noté sur le bon de rendez-vous.' },
      { t: 'La préparation', x: 'Le lave-linge tourne à 60 °C, les sacs propres attendent au rez-de-chaussée. Les lits restent montés et le grenier fermé.' },
      { t: 'Le jour dit', x: 'Tous les couchages sont vus, même celui des parents. La vapeur suit les lames du parquet, le froid traite les matelas, un insecticide complète si les fentes sont profondes.' },
      { t: 'La deuxième visite', x: 'Elle a lieu dix à quinze jours plus tard, le temps que les œufs restants donnent des larves. On revérifie aussi le palier.' },
      { t: 'L’année qui suit', x: 'Chaque dormeur garde l’habitude d’un contrôle mensuel. Un indice dans une pièce traitée déclenche la garantie, valable un an.' },
    ],
  },
  choisir: {
    titre: 'Quelle entreprise appeler à Saint-Maur-des-Fossés pour des punaises de lit ? Vos six vérifications',
    intro: 'Pour une maison entière, l’enjeu dépasse un simple prix. Ces critères se contrôlent avant la signature, papiers en main.',
    criteres: [
      { t: 'Le périmètre', x: 'Le devis doit distinguer les pièces traitées des pièces seulement inspectées. Vous comparez ainsi des propositions de même contenu.' },
      { t: 'Le soin du mobilier', x: 'Faites préciser l’outil prévu pour un lit ancien, un parquet ciré, un tissu fragile. Une réponse vague doit vous faire hésiter.' },
      { t: 'La discrétion', x: 'Un véhicule sans marquage voyant peut être demandé. Dites-le dès la prise de rendez-vous, nous l’organisons.' },
      { t: 'La qualification', x: 'Le **Certibiocide** s’impose à qui applique un insecticide réservé aux professionnels. Une société de désinsectisation le présente sans se faire prier.' },
      { t: 'Le contrôle après traitement', x: 'Vérifiez que la seconde venue est écrite et déjà payée. C’est le cas chez nous, pour un studio à **290 € TTC** comme pour une maison sur devis.' },
      { t: 'La suite', x: 'Une garantie d’un an et une attestation datée vous seront utiles à la revente ou face à un locataire. Demandez un modèle avant de choisir.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles venir du jardin ou des bords de Marne ?', a: 'Non, l’insecte vit à l’intérieur, près de l’homme. Les punaises vertes ou brunes que l’on trouve sur un rebord de fenêtre en automne sont d’autres espèces, qui ne piquent pas les dormeurs. En cas de doute, photographiez-la de dessus et comparez avec notre page sur les [punaises des bois](/blog/punaises-des-bois-maison).' },
    { q: 'Faut-il traiter toutes les pièces d’une maison de Saint-Maur ?', a: 'Non, seulement celles où des traces sont trouvées, après une inspection de tous les couchages. Le devis indique la liste. Une chambre indemne se surveille, elle ne se traite pas par principe. Cette précision évite une dépense inutile et limite l’usage d’insecticide aux fentes qui le justifient.' },
    { q: 'Je vends ma maison et j’ai eu des punaises de lit : que dire à l’acheteur ?', a: 'Dites-le simplement et remettez l’attestation du traitement des punaises de lit avec la date des deux passages. Un problème réglé et documenté rassure davantage qu’une découverte après l’installation. Votre notaire vous conseillera sur la façon de le mentionner. Un contrôle récent des chambres, avant la remise des clés, complète utilement le dossier.' },
    { q: 'Peut-on stocker un matelas suspect dans le garage ou l’abri de jardin ?', a: 'Mieux vaut l’éviter. Vous semez des insectes le long de l’escalier et vous conservez une colonie qui pourra attendre plusieurs mois. Laissez le matelas dans la chambre, sous une housse fermée si vous en avez une. Il sera traité sur place par le froid ou la vapeur, puis conservé s’il est en bon état.' },
    { q: 'Mon chien peut-il transporter des punaises de lit d’une chambre à l’autre ?', a: 'C’est possible mais rare : la punaise ne vit pas dans le pelage, contrairement à la puce. Son panier, en revanche, peut l’abriter s’il se trouve près d’un lit. Lavez la housse à 60 °C, inspectez les coutures et indiquez la présence de l’animal lors de votre appel, afin d’adapter la visite.' },
    { q: 'Peut-on intervenir en urgence avant l’arrivée de la famille pour les fêtes ?', a: 'Oui, nous prenons les demandes sept jours sur sept, au tarif habituel. Sachez toutefois qu’un traitement des punaises de lit comporte deux passages espacés de dix à quinze jours : n’attribuez pas la chambre concernée entre les deux. Logez plutôt vos proches dans une pièce contrôlée, et gardez leurs bagages loin du palier.' },
  ],
}
export default plus
