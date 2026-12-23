import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92050',
  signes: {
    titre: 'Punaises de lit à Nanterre : les preuves à réunir avant d’écrire à qui que ce soit',
    intro: 'Bailleur social, gestionnaire de résidence, propriétaire : votre interlocuteur réagira mieux à une photo qu’à une impression. Ces six images vous disent quoi photographier, et où pointer l’appareil dans un logement nanterrien.',
    items: [
      'Entre 5 et 7 mm, sans ailes, aussi plate qu’une étiquette tant qu’elle n’a pas mangé. Dans une chambre universitaire, retournez la planche du bureau si elle touche le lit.',
      'Elles changent cinq fois de peau avant l’âge adulte et laissent chaque enveloppe derrière elles. Ces dépouilles couleur miel s’accumulent sous la barre centrale du sommier.',
      'Des grains de semoule vernis, posés par petits paquets. Dans une maison du **Vieux-Pont**, sondez la fente entre la marche et le mur si le lit est à l’étage.',
      'Noires, rondes, un peu en relief sur le bois, diffuses sur le coton. Dans une tour, regardez le pourtour de la grille ou du conduit près duquel se trouve l’oreiller.',
      'Regroupés ou espacés, sur un bras resté hors de la couette. Un frère piqué et l’autre non, dans la même chambre : le cas est banal et ne disculpe pas le lit.',
      'La photo la plus utile de toutes. Prenez-la en grand, puis montrez l’étiquette du meuble ou le numéro de la chambre pour qu’elle ne puisse être confondue avec une autre.',
    ],
  },
  chiffres: {
    titre: 'Nanterre, ville de locataires : dix données qui orientent la lutte contre les punaises de lit',
    intro: 'Ici, trois acteurs reviennent dans presque chaque dossier : l’occupant, son bailleur et les voisins. Le recensement mesure leur poids respectif. Il ne mesure pas les insectes.',
    lignes: [
      { i: 'Locataires', v: '28 416 ménages, soit 69,4 %', x: 'Le premier destinataire de votre message est donc le bailleur. Écrivez avant de commander, le remboursement se discute mal après coup.' },
      { i: 'Dont logements HLM loués vides', v: '18 398, soit 44,9 % des résidences principales', x: 'Un même gestionnaire a la main sur plusieurs portes. C’est un atout : une seule décision peut ouvrir toute une colonne.' },
      { i: 'Ancienneté moyenne en HLM', v: '16,1 ans', x: 'Davantage que chez les propriétaires de la ville, à 15,5 ans. On ne déménage guère, on empile : le tri devient une étape à part entière.' },
      { i: 'Familles monoparentales', v: '5 922, soit 14,4 % des ménages', x: 'Un adulte pour porter les sacs, surveiller les petits et recevoir le technicien. Nous allégeons la liste en conséquence.' },
      { i: 'Trois-pièces', v: '13 681, soit 33,4 %', x: 'Deux chambres et un séjour où quelqu’un dort parfois : comptez les dormeurs, pas les portes.' },
      { i: 'Studios et chambres d’une pièce', v: '4 513 en 2023, 3 469 en 2012', x: 'Un millier de plus en onze ans. Les résidences étudiantes voisines du campus rendent ce format très visible.' },
      { i: 'Constructions de 1971 à 1990', v: '12 520 résidences principales, soit 31,0 %', x: 'Dalles, coffrages et trappes de visite : un étage communique avec l’autre par des vides que personne ne regarde.' },
      { i: 'Constructions de 2006 à 2020', v: '7 351, soit 18,2 %', x: 'Un parc récent important. Le mobilier y est livré, monté, échangé, et c’est par lui que l’insecte arrive.' },
      { i: 'Maisons', v: '5 321, soit 12,1 %', x: 'Regroupées dans les quartiers pavillonnaires. L’inspection y passe par l’escalier, le sous-sol aménagé et la chambre du haut.' },
      { i: 'Hôtels', v: '13 établissements, 1 436 chambres', x: 'Plus de chambres qu’à Boulogne-Billancourt avec moins d’établissements : dans un grand hôtel, on contrôle aussi au-dessus et en dessous.' },
    ],
    note: 'Valeurs communales publiées par l’Insee, recensement 2023 et capacité hôtelière au 1er janvier 2026. Personne ne tient de registre des logements touchés dans la ville. Les études nationales sont résumées dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Du campus au Plateau : quel traitement des punaises de lit dans votre logement nanterrien ?',
    intro: 'Nous demandons toujours la même chose au premier appel : combien de personnes dorment là, et sur quoi ? La réponse pèse plus que le nombre de mètres carrés.',
    lignes: [
      { l: 'Chambre en résidence universitaire', risque: 'Lit fixé au mur, bureau attenant, rail du rideau', methode: '**Cryogénie** : pas de résidu sur les cours ni l’ordinateur', preparer: 'Prévenir l’accueil, isoler le linge, laisser le lit en place' },
      { l: 'T3 dans une tour du Parc', risque: 'Canapé-lit du séjour, conduits, chambre d’enfants', methode: 'Protocole **mixte** le même matin dans les trois pièces', preparer: 'Dresser la liste des couchages, matelas roulé compris' },
      { l: 'Logement neuf aux Groues', risque: 'Meubles apportés, carton du sommier resté dans l’entrée', methode: 'Froid sur la literie, contrôle des percements de cloison', preparer: 'Garder les bons de livraison et les emballages' },
      { l: 'Petite maison du Vieux-Pont', risque: 'Escalier de bois, plancher, plinthes irrégulières', methode: '**Vapeur sèche** marche par marche, puis froid sur les matelas', preparer: 'Débarrasser les marches et le dessous de l’escalier' },
      { l: 'Pavillon de la Boule avec sous-sol', risque: 'Chambre d’ado en bas, buanderie, clic-clac de dépannage', methode: 'Traitement des zones de sommeil, passages vérifiés entre niveaux', preparer: 'Sortir les affaires de sport, étiqueter les sacs par étage' },
      { l: 'Chambre d’une structure d’accueil', risque: 'Lits simples en série, casiers, cloisons légères', methode: 'Neige carbonique chambre par chambre, plan numéroté', preparer: 'Suivre les changements de lit des dernières semaines' },
    ],
    fin: 'Studio ou T1 : dès 290 € TTC, avec deux passages compris. À partir de deux pièces, ou pour un étage de résidence, le montant figure sur un devis gratuit. Voyez [comment le prix se construit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Étudiants, familles, voisins de palier : le guide nanterrien pour barrer la route aux punaises de lit',
    intro: 'Une ville jeune et locataire vit au rythme des arrivées, des échanges de logement et des livraisons. À chacun de ces moments correspond un réflexe court.',
    blocs: [
      {
        t: 'Débarquer à la fac avec deux valises : la première soirée se joue par terre',
        paras: [
          'On arrive fatigué, parfois d’un autre continent, et l’on ouvre tout sur le lit. Mauvaise idée, dans les deux sens. Vos bagages ont traversé des soutes, des auberges, le canapé d’une cousine. La chambre, elle, a connu un autre occupant il y a quinze jours. Tant que vous n’avez vérifié ni l’un ni l’autre, séparez-les : valises debout sur le carrelage de la salle d’eau, lit à nu.',
          'Consacrez dix minutes au tour du propriétaire. Soulevez le matelas du côté du mur, ouvrez les tiroirs sous le lit, regardez derrière la tablette. **Écrivez à l’accueil le soir même**, y compris pour dire que tout va bien : ce message daté vous servira si un doute surgit en octobre. Une trace suspecte se signale avant de défaire le premier sac.',
          'Le lendemain, lavez à 60 °C ce qui le supporte et séchez chaud. Les vêtements d’hiver que vous ne porterez pas tout de suite peuvent attendre dans un sac noué. Achetez une parure claire plutôt qu’un motif sombre, elle vous servira de témoin toute l’année. Et si un ancien vous propose son matelas pour dépanner, remerciez-le sans le prendre. [Les premiers signes à connaître](/blog/comment-savoir-si-on-a-des-punaises-de-lit) tiennent sur une page.',
        ],
      },
      {
        t: 'Couloir, cuisine, laverie : ce qui circule entre les chambres d’une résidence',
        paras: [
          'Deux portes voisines échangent peu d’insectes tant que chacun dort chez soi. Les objets, eux, voyagent sans arrêt : le plaid des soirées films, le pouf que l’on tire d’une chambre à l’autre, le sac de linge posé sur la table de la laverie. Voilà les vrais ponts. Rien n’oblige à vivre cloîtré, il suffit de choisir **des chaises sans tissu pour les visites** et de garder les textiles de couchage pour soi.',
          'À la laverie, chargez directement depuis le sac et ne pliez pas sur place si le plan de travail est encombré. Le séchoir, réglé chaud, est votre meilleur allié. Le sac qui a porté le sale ne doit pas rapporter le propre, sauf s’il a tourné dans le tambour avec le reste.',
          'Si votre voisine signale une punaise, ne lui fermez pas la porte au nez. Demandez depuis quand, regardez votre propre lit le soir même et appuyez sa demande auprès du gestionnaire. Une résidence où deux messages concordants arrivent le même jour obtient une visite plus vite qu’un étudiant seul. Le responsable saura alors qu’il doit faire inspecter les chambres contiguës, au même étage et à la verticale, et pas seulement celle de la première plaignante. De votre côté, notez les dates des visites et gardez vos lessives espacées : une machine partagée supporte mieux trois petits tambours chauds qu’un seul, bourré jusqu’au hublot.',
        ],
      },
      {
        t: 'Mutation, échange, relogement : changer d’appartement sans changer de bailleur',
        paras: [
          'Un troisième enfant naît, un genou refuse l’escalier, un immeuble doit être démoli : on quitte un logement social pour un autre. Le déménagement se fait dans la même ville, parfois dans la même cité. Comme le bailleur reste identique, profitez-en. Une visite de contrôle demandée **avant la remise des clés** se prévoit plus facilement qu’un litige réglé ensuite.',
          'Après seize ans quelque part, on emporte des couches entières de vie. Classez par usage plutôt que par pièce. D’abord ce qui a touché un lit : literie, coussins, linge de nuit, table de chevet. Puis ce qui a dormi dessous : boîtes, chaussures, jouets. Le reste, vaisselle ou outils, présente un intérêt moindre pour l’insecte et peut être emballé en confiance.',
          'Un doute à trois semaines du départ ? Faites traiter l’ancien logement tout de suite, pendant que les meubles sont là. Vider un appartement infesté déplace la colonie dans le camion. Si le calendrier ne le permet plus, signalez-le au téléphone et nous chercherons comment organiser les deux adresses. Votre dossier reste plus solide avec un constat daté, à joindre à la demande de prise en charge : l’article sur [les punaises en logement social](/blog/punaises-de-lit-hlm-logement-social) explique cette démarche. Une fois dans les nouveaux murs, contrôlez le lit au bout de quinze jours, puis d’un mois. Deux dates dans le téléphone suffisent à clore le sujet.',
        ],
      },
      {
        t: 'Quand papa ou maman dort au salon',
        paras: [
          'Dans un T3 avec deux enfants d’âges différents, le parent seul laisse les chambres et déplie le canapé chaque soir. Ce lit-là est le plus exposé du logement, et celui dont on parle le moins au technicien. Il sert de siège aux invités, de coin lecture, de vestiaire. Il est plié avant le jour, si bien que personne ne voit ses coutures en pleine lumière.',
          'Prenez un samedi matin pour l’ouvrir entièrement. Retirez les coussins, faites jouer le mécanisme deux ou trois fois, regardez **la toile noire agrafée dessous**. Les insectes aiment cet espace sombre, à trente centimètres d’un dormeur. Une housse claire, retirée et lavée chaque semaine, vaut mieux qu’un plaid épais que l’on secoue par la fenêtre.',
          'Au moment d’appeler, annoncez trois couchages et non deux. Un traitement des punaises de lit qui oublie le canapé du séjour a toutes les chances de repartir de là. Le jour venu, la place des enfants est à l’école ou chez une amie, sans leur doudou si celui-ci n’a pas été passé en machine. Vous n’avez pas la force de tout préparer ? Dites-nous ce que vous pouvez faire en une soirée, nous fixerons l’ordre des priorités. Pour le repérage, aidez-vous de [punaises de lit et canapé](/blog/punaises-de-lit-canape).',
        ],
      },
      {
        t: 'Livraison d’un lit neuf : le camion reprend aussi les anciens',
        paras: [
          'Le matelas est sous plastique, scellé en usine. Rien à craindre de lui. Demandez-vous plutôt ce qui a voyagé à côté. Une tournée de livraison dépose du neuf et remporte de l’usagé ; dans le même fourgon peuvent se croiser votre commande et la literie d’un inconnu. Refusez un emballage ouvert ou déchiré, et retirez le film dans l’entrée, sous une bonne lumière, avant de le jeter.',
          'Un meuble en kit reçoit moins d’attention, à tort. Les cartons ont attendu en entrepôt, puis dans un hall. Ouvrez-les, évacuez-les dans la journée et n’en faites pas des boîtes de rangement sous le lit. **Le carton ondulé est un hôtel à punaises** : sombre, sec, plein de galeries à leur taille.',
          'Côté départ, soyez aussi honnête que vous aimeriez que l’on soit avec vous. Si l’ancien lit est douteux, prévenez le transporteur et emballez-le entièrement ; il décidera s’il le reprend. Le remplacer sans traiter la chambre serait de toute façon une dépense perdue. Lisez d’abord [faut-il jeter son matelas ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas), la réponse évite un achat à une partie des lecteurs. Si l’ancien matelas reste sain après contrôle, gardez-le : une housse neuve et un sommier vérifié lui offrent parfois plusieurs années de plus, pour une dépense bien moindre.',
        ],
      },
      {
        t: 'Le groupe de discussion de la cage d’escalier : informer sans allumer un incendie',
        paras: [
          'Une photo floue tombe dans le fil en fin de soirée. À minuit, quarante messages, trois coupables désignés et une recette au vinaigre. Le lendemain, celui qui avait vraiment une punaise ne dit plus rien. L’outil est pourtant précieux dans une tour, à condition que quelqu’un tienne la barre. Un seul message épinglé suffit, avec des faits.',
          'Donnez-lui cette forme : ce qui a été trouvé, l’étage sans le nom, la date de la visite prévue, le contact du bailleur. Ajoutez une consigne et une seule : **vérifier son lit ce soir, ne rien pulvériser**. Demandez les réponses en privé. Vous serez étonné du nombre de gens qui écrivent « moi aussi » quand personne ne les lit.',
          'Pensez à ceux qui ne sont pas dans le groupe. Une voisine âgée, une famille qui lit mal le français, un locataire arrivé le mois dernier : frappez, montrez la photo d’un insecte sur votre écran, laissez-les la comparer. Une image se passe de traduction. Rassemblez ensuite les étages concernés dans une liste transmise au bailleur. C’est ce document, plus que le ton des messages, qui déclenche une intervention sur plusieurs logements. Le jour où tout est réglé, publiez un dernier message : traitement des punaises de lit terminé, dates des deux passages, merci à ceux qui ont ouvert. Il rassurera davantage que vingt démentis.',
        ],
      },
      {
        t: 'Un mois d’été loin de Nanterre : fermer la porte ne règle rien',
        paras: [
          'Partir un mois au pays, chez des parents ou au bord de la mer : l’occasion rêvée, pense-t-on, d’affamer les punaises. Le calcul est faux. Un adulte patiente plusieurs mois sans se nourrir, et l’été chauffe l’appartement, ce qui n’empêche pas les œufs d’éclore. Vous retrouverez à votre retour des insectes à jeun et pressés.',
          'Un doute avant le départ ? Faites intervenir pendant que vous êtes encore là, ou calez le second passage à votre retour. L’important est que **quelqu’un dorme normalement dans le logement** entre les deux visites, afin que les survivantes éventuelles croisent les surfaces traitées. Nous en parlons avec vous au moment de choisir les dates.',
          'Le voyage a aussi un retour. Une maison familiale pleine de cousins, c’est dix matelas sortis pour l’occasion et des valises alignées contre un mur. Remplissez les vôtres avec du linge fraîchement lavé, dans des sacs séparés. De retour à Nanterre, videz-les au-dessus de la baignoire, puis passez le textile à 60 °C et une lampe dans les coutures du bagage. Notez la date sur le calendrier de la cuisine et refaites un contrôle du lit deux semaines plus tard : c’est à ce moment que les premières larves seraient sorties. Un traitement des punaises de lit décidé à ce stade reste limité à une pièce, parfois à un seul lit.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un T3 de Nanterre : qui fait quoi, et à quel moment',
    intro: 'Situation type au sixième étage d’une tour : une mère, deux enfants, un bailleur social. Le parcours compte six moments, et chacun a son responsable.',
    etapes: [
      { t: 'La locataire alerte', x: 'Elle photographie l’insecte, écrit au bailleur et nous envoie les mêmes images. Tout part le même soir, avec la même date.' },
      { t: 'Nous évaluons', x: 'Trois couchages, un séjour, deux conduits communs : le devis décrit la méthode pièce par pièce et reste gratuit. Le bailleur en reçoit une copie si la locataire le souhaite.' },
      { t: 'Le bailleur se prononce', x: 'Il valide la prise en charge et fait contrôler les logements situés au-dessus et en dessous. Pendant ce temps, la famille garde ses lits.' },
      { t: 'La famille prépare', x: 'Une soirée pour le linge de nuit, une autre pour les jouets rangés sous les lits. Tout le reste attend les consignes du technicien.' },
      { t: 'Le technicien intervient deux fois', x: 'Première visite sur les trois couchages et les percements. Dix à quinze jours après, retour pour les jeunes larves, sans nouvelle facture.' },
      { t: 'Chacun garde sa preuve', x: 'L’attestation va dans le dossier de la locataire et dans celui du bailleur. La garantie d’un an court dès lors sur les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit à Nanterre : six points à cocher avant de dire oui',
    intro: 'Que la facture revienne au bailleur, au gestionnaire ou à vous, les critères restent les mêmes. Cochez, comparez, puis décidez.',
    criteres: [
      { t: 'Un devis que le bailleur peut lire', x: 'Adresse, étage, pièces, méthode, total : le document doit servir de base à une demande de prise en charge, pas seulement à un paiement.' },
      { t: 'Une réponse aux étudiants', x: 'Une société de désinsectisation habituée aux petites chambres annonce son tarif sans détour. Le nôtre débute à 290 € TTC pour une pièce.' },
      { t: 'Des consignes traduisibles', x: 'Des phrases courtes, des dessins ou des photos. Si un parent ne lit pas le français, la préparation doit rester compréhensible.' },
      { t: 'Le Certibiocide', x: 'Il est nominatif. L’exterminateur qui se présente doit pouvoir le montrer, quel que soit le donneur d’ordre.' },
      { t: 'La vision de l’immeuble', x: 'Demandez comment seront signalés les logements voisins. Un relevé par étage vaut mieux qu’un conseil donné sur le pas de la porte.' },
      { t: 'Un après écrit', x: 'Date du second passage, durée de la garantie, attestation : trois lignes à exiger avant la première visite, et non au moment de payer.' },
    ],
  },
  faq: [
    { q: 'Puis-je refuser une chambre universitaire si je vois des taches sur le lit ?', a: 'Oui, demandez à en visiter une autre ou à faire contrôler celle-ci avant d’y dormir. Photographiez les taches, le numéro de porte et écrivez à l’accueil le jour de l’arrivée. Gardez vos bagages fermés, loin du matelas. Une réponse écrite du gestionnaire vous protégera si la discussion reprend plus tard.' },
    { q: 'Un matelas neuf sous plastique peut-il contenir des punaises de lit ?', a: 'C’est très peu probable tant que l’emballage est intact. Le risque vient du transport avec de la literie reprise, ou d’un film déchiré pendant le stockage. Contrôlez le plastique devant le livreur, déballez sous une bonne lumière et ne posez pas le matelas neuf sur un sommier que vous n’avez pas inspecté.' },
    { q: 'Partir un mois en vacances suffit-il à affamer les punaises de lit ?', a: 'Non. Un adulte peut rester plusieurs mois sans repas et se réveiller à votre retour. Mieux vaut traiter avant de partir, ou caler l’une des deux visites après les vacances. Pendant l’absence, laissez la literie en place et ne demandez à personne de venir pulvériser un produit.' },
    { q: 'Le bailleur peut-il traiter mon voisin sans contrôler mon appartement ?', a: 'Il le peut, mais demandez-lui d’inclure votre logement dans l’inspection si vous partagez un mur ou une gaine. Écrivez-lui en indiquant votre étage et l’état de votre lit. Un contrôle négatif rassure tout le monde ; un contrôle oublié peut coûter une nouvelle série de visites. Le 0806 706 806 informe les locataires.' },
    { q: 'Je dors sur le canapé, faut-il le déclarer comme un lit ?', a: 'Oui, sans hésiter. Pour l’insecte, tout endroit où l’on passe la nuit est un lit. Indiquez-le dès la demande de devis, avec une photo du mécanisme ouvert. Nous prévoyons alors le temps nécessaire pour le démonter en partie et le traiter en même temps que les chambres.' },
    { q: 'Que faire en urgence si une punaise est trouvée la veille d’un examen ?', a: 'Dormez dans votre lit, avec des draps lavés à 60 °C et la couette bordée loin du sol. Une nuit de plus ne change rien à l’infestation, une nuit blanche change votre copie. Envoyez-nous la photo ; nous organisons la suite pour après l’épreuve, week-end compris, sans supplément.' },
  ],
}
export default plus
