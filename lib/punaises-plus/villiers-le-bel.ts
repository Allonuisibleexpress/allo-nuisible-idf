import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95680',
  signes: {
    titre: 'Punaises de lit à Villiers-le-Bel : les six traces que l’on confond le plus',
    intro: 'Un grain de café, une miette de pain grillé, un petit cafard : on hésite, et l’hésitation dure. Voici de quoi trancher avec une lampe et un drap uni, dans un appartement des Carreaux comme dans une maison du bourg.',
    items: [
      'Ronde et plate, 5 à 7 mm, la couleur d’une châtaigne. Le cafard file et porte de longues antennes ; elle, non. Dans un immeuble des **Carreaux**, regardez entre le sommier et la barre qui le relie au pied du lit.',
      'Une larve mesure de 1,5 à 4,5 mm et prend la teinte du sang bu. Sur un matelas à motifs, l’œil se perd : retournez-le et cherchez sur la face unie.',
      'Un œuf ressemble à un grain de semoule que l’on aurait collé, un millimètre à peine. Dans le **Vieux Villiers**, passez la loupe sur la contremarche la plus proche de la chambre.',
      'Une goutte de marc séchée en pointe d’épingle. Contre un mur, les points descendent en file depuis une fissure ; sur un drap, ils se regroupent près de l’ourlet.',
      'Moustique, puce, allergie, tout peut donner un bouton. Dans un lit d’**enfant**, fiez-vous aux coutures plus qu’aux bras, car les plus jeunes grattent et effacent les pistes.',
      'Le foyer est l’endroit où l’on trouve tout à la fois. Il tient parfois dans l’angle d’un matelas posé contre un radiateur. Montrez-le au technicien tel quel, sans l’aspirer.',
    ],
  },
  chiffres: {
    titre: 'Villiers-le-Bel : le visage de la ville en neuf chiffres, et la leçon contre les punaises de lit',
    intro: 'Une commune jeune, familiale, locataire, qui se rénove : ces traits décident de la manière d’intervenir. L’Insee fournit les valeurs, nous proposons la lecture. Aucune ne compte les logements touchés.',
    lignes: [
      { i: 'Moins de 15 ans', v: '7 807 habitants, soit 26,0 %', x: 'Plus d’un Beauvillésois sur quatre. La chambre partagée, le cartable et la peluche ont donc droit à leur propre mode d’emploi.' },
      { i: 'Logements HLM loués vides', v: '5 200, soit 51,0 %', x: 'La moitié des ménages a le même réflexe à acquérir : écrire au bailleur, avec l’étage, la pièce et la photo.' },
      { i: 'Locataires', v: '7 155 ménages, contre 5 930 en 2012', x: 'Ils occupent leur logement depuis 11,8 ans en moyenne. Assez pour bien connaître les murs, et pour savoir lequel sonne creux.' },
      { i: 'Construits de 1946 à 1970', v: '3 659, soit 36,5 %', x: 'Pile autant que pour les vingt années suivantes. Deux générations d’immeubles, deux façons de faire passer les tuyaux.' },
      { i: 'Trois-pièces', v: '3 558, soit 34,9 %', x: 'Avec deux enfants ou plus, une chambre accueille plusieurs lits. L’espace entre eux vaut de l’or le jour de l’inspection.' },
      { i: 'Familles monoparentales', v: '1 869 ménages, soit 18,3 %', x: 'Une personne pour le travail, les devoirs et les lessives. Nous préférons une petite liste tenue à une longue liste abandonnée.' },
      { i: 'Emménagés depuis moins de deux ans', v: '881 ménages, soit 8,6 %', x: 'Parmi les raisons de bouger, il y a les travaux et les relogements. Les cartons partent alors en nombre, à date fixe.' },
      { i: 'Maisons', v: '2 086, soit 19,1 % du parc', x: 'Elles se partagent entre bourg ancien et lotissements. Une chambre à l’étage, une autre au rez-de-jardin, deux enquêtes.' },
      { i: 'Hôtel', v: '1 établissement, 43 chambres', x: 'Non classé, au 1er janvier 2026. Quand un séjour s’y prolonge, la chambre se remplit d’affaires et se surveille autrement.' },
    ],
    note: 'Ces données proviennent du recensement 2023 de l’Insee et de son fichier hôtelier de janvier 2026. Elles éclairent des conditions de logement, rien de plus. La réalité du phénomène en France est traitée dans le [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Six logements de Villiers-le-Bel, six plans de traitement des punaises de lit',
    intro: 'On peut partager un immeuble et ne pas avoir le même problème. Voici comment la méthode se règle, selon les lits, les murs et les gens qui vivent autour.',
    lignes: [
      { l: 'Appartement des Carreaux, fratrie de trois', risque: 'Lits rapprochés, bac à jouets, radiateur mural', methode: '**Froid** sur les trois lits, vapeur autour du radiateur', preparer: 'Ranger les jouets durs dans un seul bac fermé' },
      { l: 'Logement à quitter pour cause de travaux', risque: 'Cartons ouverts, meubles démontés trop tôt', methode: 'Traitement avant l’emballage, contrôle à l’arrivée', preparer: 'Donner la date du relogement dès l’appel' },
      { l: 'Maison étroite du Vieux Villiers', risque: 'Contremarches, lambris, chambre en enfilade', methode: '**Vapeur sèche** marche après marche', preparer: 'Libérer l’escalier et la première chambre' },
      { l: 'Pavillon de lotissement au Val Roger', risque: 'Extension, canapé du sous-sol, chambre d’étudiant', methode: 'Neige carbonique sur les couchages, vapeur sur les raccords', preparer: 'Signaler toute pièce où l’on a dormi cet été' },
      { l: 'Appartement d’une soignante de nuit', risque: 'Chambre aux volets clos, sac de travail', methode: '**Cryogénie** du lit, inspection du placard', preparer: 'Indiquer les heures de sommeil à respecter' },
      { l: 'Chambre d’hôtel occupée plusieurs semaines', risque: 'Valises pleines, vêtements empilés, réchaud', methode: 'Protocole **mixte** avec l’accord de l’exploitant', preparer: 'Mettre le linge en sacs, garder les papiers sur soi' },
    ],
    fin: 'Le prix se calcule d’après le nombre de pièces et de couchages. Une photo et votre étage suffisent pour un devis gratuit, au nom du locataire, du propriétaire ou du bailleur. Repères et explications sont sur notre page [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Villiers-le-Bel : le guide des familles, des relogés et des travailleurs de nuit',
    intro: 'Huit sujets que l’on évoque à voix basse et qui gagnent à être posés sur la table. Chacun se lit en deux minutes.',
    blocs: [
      { t: 'Trois lits dans une chambre : dessiner un couloir de vingt centimètres', paras: [
        'Dans une chambre partagée, les lits se touchent pour laisser une place au bureau. Les couettes se mélangent, un drap pend sur le voisin, et l’insecte passe d’un enfant à l’autre sans poser une patte au sol. Personne n’a mal fait : la pièce est trop petite pour ses habitants.',
        'Cherchez vingt centimètres. En tournant un lit, en glissant un caisson dessous, en supprimant une table de nuit, on y arrive presque chaque fois. Cet espace ne barre pas la route à une punaise décidée, mais il permet de voir, de passer la lampe et de savoir quel lit est touché. Bordez les couvertures plutôt que de les laisser traîner, et accrochez les cartables à une patère de la même hauteur que l’enfant.',
        'Le bac à jouets mérite un tri par matière. Le plastique et le bois se regardent, les peluches se lavent ou passent au congélateur, dans un sac, à −20 °C pendant 72 heures au moins. Choisissez-en deux par enfant pour la durée du traitement. Le soir, racontez une histoire où l’insecte perd. **Les enfants dorment mieux quand les adultes ont un plan** ; ils se moquent bien de savoir s’il porte un nom savant.',
      ] },
      { t: 'Relogés pendant les travaux : traiter, emballer, puis seulement partir', paras: [
        'La lettre annonce une date, parfois avec peu d’avance. Entre les démarches, l’école et le choix du nouvel appartement, la question des punaises semble pouvoir attendre. C’est l’inverse. Une fois le camion plein, il faudra rechercher l’insecte dans quarante cartons au lieu d’une chambre.',
        'Dès que la date est connue, comptez à rebours. Il faut un premier passage, un second 10 à 15 jours plus tard, et quelques jours pour emballer après. Un mois de marge rend les choses confortables. Parlez-en à la personne chargée du relogement, en écrivant noir sur blanc que le logement est touché. Vous protégez ainsi votre futur immeuble et votre propre tranquillité.',
        'Emballez ensuite pièce par pièce, dans des cartons neufs ou très propres, avec un signe sur ceux qui viennent des chambres. Prévoyez à part un sac pour les trois premiers jours : draps, pyjamas, affaires d’école, le tout lavé la veille. À l’arrivée, montez les lits en premier et laissez les autres cartons dans le séjour. Conservez l’attestation dans votre sac, pas au fond d’une caisse. Si une punaise se montre dans le nouvel appartement, **ce papier et la date du second passage** aideront à comprendre d’où elle vient. Le retour possible de l’insecte est expliqué dans [notre guide des récidives](/blog/punaises-de-lit-reviennent-apres-traitement).',
      ] },
      { t: 'La honte, premier obstacle : trois phrases pour en parler', paras: [
        'On frotte, on lave, on ne reçoit plus. On invente une excuse à la sœur qui voulait passer. Cette honte n’a aucune base : une chambre impeccable et une chambre en désordre nourrissent aussi bien une punaise, qui ne mange ni poussière ni miettes. En France, 11 % des ménages y ont été confrontés entre 2017 et 2022, selon l’Anses.',
        'À un voisin, dites : « J’ai trouvé des punaises, un traitement est prévu, avez-vous remarqué quelque chose ? » À l’école, si la question se pose : « Nous nous en occupons, le cartable est contrôlé. » À la famille : « Je préfère que l’on se voie dehors deux semaines. » Ces phrases sont courtes, vraies, et elles ne demandent pas pardon.',
        'Il y a aussi ce que l’on se dit à soi-même la nuit. Le manque de sommeil grossit tout. Si l’angoisse prend le dessus, parlez-en à votre médecin, au même titre que des boutons qui s’infectent. L’insecte ne transmet pas de maladie connue ; l’épuisement, lui, mérite d’être soigné. Et le jour où tout sera fini, **racontez-le** à votre tour. Dans un immeuble, une personne qui en parle calmement fait gagner des semaines à la suivante.',
      ] },
      { t: 'Dormir de neuf heures à quinze heures : le lit des soignants', paras: [
        'L’hôpital tourne la nuit, et une partie de la ville avec lui. Le matin, on ferme les volets, on pose la blouse, on s’effondre. L’obscurité et l’immobilité sont réunies en plein jour, ce qui suffit à l’insecte pour décaler ses sorties. Les piqûres apparaissent alors au réveil de quinze heures, et l’on accuse les gants ou le savon du service.',
        'Notez vos horaires de sommeil sur la même page que vos boutons. Au bout de cinq jours, une correspondance se dessine ou non. Regardez les draps avant d’ouvrir la fenêtre, avec une lampe, car la lumière rasante montre les petites taches mieux que le soleil. Si vous alternez les plages, dites-le-nous : le créneau de visite s’adapte, soir et week-end compris, sans supplément.',
        'Faut-il soupçonner le travail ? Une salle de garde où l’on dort n’est pas un couloir, il est donc raisonnable d’inspecter ce lit-là aussi et d’avertir le service logistique en cas de doute. Chez vous, la tenue reste dans une poche fermée jusqu’au lavage, les chaussures dans l’entrée. **Le sac ne monte pas sur le lit**, même après douze heures debout. Notre dossier [au travail](/blog/punaises-de-lit-au-travail) détaille les bons interlocuteurs.',
      ] },
      { t: 'Une chambre d’hôtel pour adresse : vivre et ranger dans dix-huit mètres carrés', paras: [
        'Certaines familles passent des semaines à l’hôtel en attendant un logement. Tout ce qu’elles possèdent est là, au bout du lit, dans des valises et des sacs de courses. Leur dire de « dégager la chambre » serait absurde. On peut en revanche organiser l’espace pour que les affaires et le couchage ne se confondent plus.',
        'Mettez les valises debout contre le mur opposé au lit, fermées, avec un sac pour chaque personne. Ce qui sert aujourd’hui sur la chaise, le reste à l’abri. Demandez au gérant une housse de matelas claire, un porte-manteau mural et l’accès à une machine. Un cintre par personne et une boîte pour les papiers complètent l’installation. Ces demandes sont simples, et il a tout intérêt à y répondre, car une chambre saine protège les autres.',
        'Vous découvrez une trace ? Prévenez la réception par écrit, puis la structure qui vous héberge, et gardez l’image. Refusez d’être déplacés dans la chambre voisine avec vos bagages non contrôlés : vous porteriez le problème avec vous. Quand un vrai logement se présente enfin, **lavez à 60 °C ce qui peut l’être la veille du départ** et inspectez les valises vides. Commencer dans un appartement propre vaut bien cette dernière soirée de lessive.',
      ] },
      { t: 'Maison de lotissement, cent ans d’ajouts : raconter les travaux au technicien', paras: [
        'Des Burteaux au Clair de Lune, les pavillons nés dans les années 1920 et 1930 ont pu être modifiés par ceux qui y ont vécu. Une cuisine repoussée vers le jardin, un étage surélevé, une chambre gagnée sur le garage. Le plan d’origine n’existe plus que dans la mémoire du propriétaire, et cette mémoire nous est précieuse.',
        'Avant la visite, faites le tour de la maison avec un crayon. Dessinez l’ancien contour, puis le nouveau. Marquez la fenêtre devenue placard, la porte murée, le plancher posé sur un autre. Aux endroits où deux époques se rejoignent, il reste un vide que le meilleur des peintres n’a pas supprimé. Si un lit se trouve à moins d’un mètre, il passe en tête de liste.',
        'Racontez aussi l’usage des pièces. Où dormait-on l’été dernier, quand il faisait chaud ? Qui a pris la chambre du bas après son opération ? Un canapé au sous-sol a-t-il servi pendant les fêtes ? Un **traitement des punaises de lit** peut se limiter à une chambre, à condition d’avoir vérifié les autres. Trente minutes de récit évitent de découvrir, trois semaines après, une pièce dont personne n’avait parlé.',
      ] },
      { t: 'L’immeuble en rénovation : couloirs vides, portes condamnées, voisins de passage', paras: [
        'Quand un bâtiment se vide par étapes, certains appartements ferment avant les autres. On n’entend plus de pas au-dessus, le palier résonne. Une punaise restée dans une pièce abandonnée n’a plus personne à piquer. Elle peut patienter des mois, ou suivre un tuyau vers la seule chambre encore habitée.',
        'Si vous êtes parmi les derniers, demandez au bailleur ce qui a été contrôlé autour de vous et à quelle date. Formulez la question par écrit, sans hostilité. Signalez les matelas laissés sur un palier ou dans un local, et n’y touchez pas, même pour rendre service. Demandez plutôt son enlèvement au gardien, en précisant l’étage. Un encombrant abandonné attire les regards, puis des mains, et repart dans un appartement propre.',
        'Côté chantier, les percements se multiplient. Un nouveau trou dans la gaine n’est pas un drame ; un trou béant derrière votre lit pendant trois semaines, si. Faites-le boucher provisoirement avec une plaque et un ruban solide, et notez-le. Un **exterminateur** habitué au logement collectif demandera quels appartements sont vides et s’ils peuvent être ouverts. Anticipez cette question, elle fait gagner une visite. Quant à l’habitude de prévenir l’organisme, elle est décrite dans notre article sur le [logement social](/blog/punaises-de-lit-hlm-logement-social).',
      ] },
      { t: 'Le premier appartement du grand frère : ce qu’il emporte de la maison', paras: [
        'Il a trouvé un studio à deux communes de là. Sa mère lui prépare une couette, deux casseroles, le lit de sa chambre et la petite table du salon. Le geste est tendre. Il transporte aussi l’histoire de la maison, en bien et parfois en moins bien.',
        'Prenez une soirée pour regarder ces cadeaux avant de les charger. Le lit surtout : dévissez, éclairez les trous, passez un papier absorbant humide sur les traces douteuses. La couette part au lavage, puis dans un sac neuf. La table n’a besoin que d’un coup d’œil dessous. Si la famille a connu des punaises dans l’année, attendez la fin de la surveillance ou offrez un sommier neuf, même modeste.',
        'Et dans l’autre sens ? Il reviendra le dimanche, avec son linge sale et ses anecdotes. Le sac va droit à la machine, sans escale dans la chambre des petits. Personne ne lui en voudra d’avoir oublié, à condition de le lui rappeler gentiment. Montrez-lui une fois comment inspecter un matelas : cinq minutes d’apprentissage pour des années de locations. S’il trouve quelque chose dans son studio, le [traitement par le froid](/services/cryogenie-punaises-de-lit) convient bien à une petite surface, et son propriétaire doit être informé **avant** toute dépense de sa part.',
      ] },
    ],
  },
  calendrier: {
    titre: 'De la première photo à la garantie : le traitement des punaises de lit à Villiers-le-Bel',
    intro: 'Exemple type : une mère et trois enfants aux Carreaux, relogement annoncé dans deux mois, une chambre touchée.',
    etapes: [
      { t: 'L’alerte', x: 'Une photo du matelas, l’étage et la date du relogement partent ensemble au 07 68 07 72 19. Cette date commande tout le reste.' },
      { t: 'Le dossier', x: 'Le devis, gratuit, est établi au nom du bailleur. La mère conserve une copie des échanges, avec les images et les dates.' },
      { t: 'Les petites mains', x: 'Un sac par enfant, une lessive à 60 °C chaque soir, les peluches au congélateur. Aucun carton n’est commencé à ce stade.' },
      { t: 'Le premier passage', x: 'Les trois lits au froid, le radiateur et les plinthes à la vapeur, puis un regard dans les autres pièces et chez les voisins qui ont donné leur accord.' },
      { t: 'Le second', x: '10 à 15 jours après, les larves écloses sont visées à leur tour. L’attestation est remise, avec le nom des pièces traitées.' },
      { t: 'Le départ', x: 'On emballe enfin. Dans le nouvel appartement, les lits sont contrôlés une dernière fois. La garantie d’un an concerne les pièces traitées aux Carreaux.' },
    ],
  },
  choisir: {
    titre: 'Villiers-le-Bel : six repères pour choisir son entreprise contre les punaises de lit',
    intro: 'Un numéro glissé sous une porte, une annonce en ligne, le conseil d’un collègue : peu importe d’où vient le nom. Avant de confier un traitement des punaises de lit, écoutez ce que la société de désinsectisation sait répondre.',
    criteres: [
      { t: 'Elle parle avant de vendre', x: 'Quelques questions sur les lits, les enfants, les voisins. Si l’échange commence par un prix, il manque une étape.' },
      { t: 'Elle chiffre par écrit', x: 'Studio ou T1 **dès 290 € TTC**, deux passages compris ; devis gratuit pour un logement familial. Vous connaissez la somme avant la visite.' },
      { t: 'Elle nomme son technicien', x: 'Et présente son **Certibiocide** si on le lui demande. Ce certificat est requis pour les insecticides professionnels.' },
      { t: 'Elle ménage les enfants', x: 'Froid et vapeur d’abord sur leurs lits, explications claires sur le moment où la chambre redevient accessible.' },
      { t: 'Elle respecte la discrétion', x: 'Un véhicule discret peut être demandé lors de la prise de rendez-vous. Dites-le simplement, sans avoir à vous justifier.' },
      { t: 'Elle reste après son départ', x: 'Attestation, garantie d’un an, réponse sept jours sur sept. Une **urgence** ne choisit pas ses horaires, et le tarif ne change pas le week-end.' },
    ],
  },
  faq: [
    { q: 'Faut-il informer le bailleur avant un relogement si l’on a des punaises de lit ?', a: 'Oui, dès que vous le savez et par écrit. Le traitement demande deux passages espacés de 10 à 15 jours, ce qui doit entrer dans le calendrier du départ. Prévenir protège aussi les voisins de votre futur immeuble. Joignez une photo, la date des premières piqûres et celle prévue pour le déménagement.' },
    { q: 'Les punaises de lit peuvent-elles vivre dans des jouets en plastique ?', a: 'Elles peuvent s’y poser, mais une surface lisse ne leur offre guère d’abri. Regardez surtout les creux, les vis, les compartiments à piles et les poupées au corps de tissu. Essuyez, rangez dans un bac fermé et gardez-le loin du lit. Les peluches lavables passent à 60 °C, les autres au congélateur.' },
    { q: 'Que faire si l’on trouve des punaises dans une chambre d’hôtel louée au mois ?', a: 'Prévenez l’exploitant par écrit, avec une photo et le numéro de la chambre. Demandez une inspection et le contrôle des chambres mitoyennes. Avant tout changement de chambre, faites laver votre linge à 60 °C et examinez vos valises. Si un organisme vous héberge, envoyez-lui le même message afin que chacun soit informé.' },
    { q: 'Un enfant peut-il aller à l’école pendant un traitement contre les punaises ?', a: 'Oui, sa scolarité continue normalement. Habillez-le avec des vêtements sortis d’un sac propre et gardez son cartable accroché dans l’entrée. Aucune maladie connue n’est transmise par la punaise de lit, selon l’Anses. Une peau irritée ou des boutons infectés justifient en revanche un avis médical.' },
    { q: 'Comment savoir si l’appartement vide du dessus abrite des punaises ?', a: 'Vous ne pouvez pas le deviner depuis chez vous, puisqu’un logement vide ne donne aucun signe. Demandez au bailleur s’il a été inspecté et à quelle date. Regardez de votre côté le plafond autour des tuyaux, à l’aplomb du lit. Une détection canine, sur devis, peut compléter le contrôle.' },
    { q: 'Quels gestes éviter la veille du passage du technicien ?', a: 'Ne vaporisez rien, ne démontez pas les lits et ne transportez pas de sacs ouverts d’une pièce à l’autre. Un grand ménage de dernière minute efface les traces qui guident l’inspection. Lavez le linge de lit à 60 °C, fermez les sacs, dégagez le pourtour des couchages, puis dormez à votre place habituelle.' },
  ],
}
export default plus
