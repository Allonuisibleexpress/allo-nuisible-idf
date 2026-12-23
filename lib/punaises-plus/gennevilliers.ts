import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92036',
  signes: {
    titre: 'Punaises de lit à Gennevilliers : six indices, pièce par pièce, dans un appartement familial',
    intro: 'Quand cinq personnes partagent trois pièces, l’insecte a le choix. Suivez l’ordre des photos : elles vous mènent du lit principal au couchage que l’on déplie le soir, puis au mur.',
    items: [
      'Un corps plat, brun-roux, long comme un grain de riz court. Dans une chambre à deux lits, soulevez d’abord le matelas placé contre l’**armoire**, côté mur.',
      'Elles traversent cinq stades avant l’âge adulte et laissent une peau vide à chacun. Ces pelures blondes s’accumulent dans les glissières d’un lit gigogne.',
      'Si petits qu’on croirait du sel. Une femelle en pond de 200 à 500 dans sa vie, collés sous une latte, dans une charnière d’armoire ou au dos d’un cadre.',
      'Semées en pointillé sur le bois clair, elles ne partent pas au chiffon sec. Au **Luth** comme aux Agnettes, regardez aussi le tour de la porte et le haut de la plinthe.',
      'Un enfant marqué, son frère intact : cela n’innocente pas la chambre. Chacun réagit à sa façon, certains pas du tout.',
      'Taches, œufs, mues et insectes sur quelques centimètres. Dans une petite chambre de la **cité-jardin**, ce point se situe parfois derrière un meuble jamais bougé.',
    ],
  },
  chiffres: {
    titre: 'Gennevilliers : le profil des logements, vu sous l’angle des punaises de lit',
    intro: 'Des familles, des locataires fidèles, des trois-pièces bien remplis et un parc hôtelier de grande taille. Ces valeurs viennent de l’Insee ; elles parlent de vos murs, pas du nombre de logements infestés.',
    lignes: [
      { i: 'Trois-pièces', v: '6 987, soit 35,0 % des logements', x: 'Le format le plus répandu : deux chambres et un salon qui sert aussi la nuit. Comptez les dormeurs, pas les lits.' },
      { i: 'Personnes par pièce, en moyenne', v: '1,2', x: 'Peu de place libre pour isoler des affaires : les sacs se préparent avec méthode, en hauteur ou dans la baignoire.' },
      { i: 'Locataires', v: '14 839 ménages, soit 74,3 %', x: 'Trois foyers sur quatre ont un propriétaire à prévenir. Écrivez le jour de la découverte, pas après trois essais ratés.' },
      { i: 'Logements HLM loués vides', v: '10 461, soit 52,4 %', x: 'Un même organisme pour tout l’escalier : il peut faire visiter les appartements voisins en une matinée.' },
      { i: 'Ancienneté des locataires HLM', v: '15,9 ans en moyenne', x: 'De quoi remplir une armoire jusqu’au plafond. C’est elle que l’on vide en premier, avec un sac par étagère.' },
      { i: 'Couples avec enfants', v: '6 533, soit 32,8 % des ménages', x: 'Un foyer sur trois : une préparation à répartir, chacun sa tâche, y compris pour les plus jeunes.' },
      { i: 'Moins de 15 ans', v: '11 436, soit 22,4 % des habitants', x: 'Lits bas, tiroirs, peluches : les chambres d’enfants multiplient les recoins et méritent une vraie lampe.' },
      { i: 'Construits de 2006 à 2020', v: '4 804 logements, soit 24,3 %', x: 'Murs lisses, peu de fentes. L’insecte s’y tient près du lit, ce qui facilite un traitement par le froid.' },
      { i: 'Hôtels au 1er janvier 2026', v: '11 hôtels, 1 135 chambres', x: 'Des équipes y dorment du lundi au jeudi : un contrôle hebdomadaire de la literie y a tout son sens.' },
    ],
    note: 'Recensement 2023 et parc hôtelier 2026, Insee. Les enquêtes consacrées à la punaise de lit, elles, sont réunies et sourcées dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Tour, cité-jardin, écoquartier : le traitement des punaises de lit qui convient à Gennevilliers',
    intro: 'Une chambre pour deux enfants, un lit que deux travailleurs occupent à tour de rôle, une chambre d’hôtel à la semaine : le geste technique suit la façon de dormir.',
    lignes: [
      { l: 'Trois-pièces au Luth', risque: 'Deux chambres, banquette du salon, gaine de cuisine', methode: 'Froid sur tous les couchages, vapeur aux plinthes', preparer: 'Numéroter les sacs, prévenir le gardien' },
      { l: 'Appartement des Agnettes avant relogement', risque: 'Meubles empilés, cartons, literie démontée', methode: 'Traitement **avant** le départ, contrôle à l’arrivée', preparer: 'Ne rien emballer tant que rien n’a été vu' },
      { l: 'Pavillon de la cité-jardin', risque: 'Petites chambres, armoire massive, escalier', methode: '**Vapeur sèche** sur les parquets, chambres revues une à une', preparer: 'Vider le bas des armoires, libérer les angles' },
      { l: 'Logement neuf de Chandon-République', risque: 'Lit à coffre, canapé, placard d’entrée', methode: '**Neige carbonique** si les traces sont récentes', preparer: 'Retrouver la date d’achat des meubles' },
      { l: 'Chambre de foyer ou de résidence sociale', risque: 'Lit métallique, casier, couloir partagé', methode: 'Chambres d’un même côté traitées ensemble', preparer: 'Avertir le responsable, mettre le linge en sac' },
      { l: 'Chambre d’hôtel louée à la semaine', risque: 'Sommier, sac de travail, penderie', methode: 'Cryogénie sans résidu, étages voisins vérifiés', preparer: 'Fermer la chambre à la vente jusqu’au contrôle' },
    ],
    fin: 'Chez nous, le traitement des punaises de lit démarre à 290 € TTC pour un T1 ou un studio. Pour un trois-pièces familial, le devis gratuit précise le nombre de couchages ; si vous êtes locataire, il est à transmettre à votre bailleur. Repères utiles : [les tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Gennevilliers : le guide des appartements pleins et des horaires décalés',
    intro: 'Pas de grands principes ici, plutôt des problèmes de tous les jours : où poser quinze sacs, que faire d’une armoire de deux mètres, comment dormir le jour quand l’insecte n’a plus d’heure.',
    blocs: [
      {
        t: 'Un lit, deux dormeurs, vingt-quatre heures sur vingt-quatre',
        paras: [
          'Quand l’un rentre du port à l’aube et que l’autre part au bureau, le matelas ne refroidit jamais. Une punaise sort la nuit par habitude, parce que c’est là qu’elle trouve un corps immobile. Si quelqu’un dort à dix heures du matin, volets fermés, elle s’adapte. Résultat : deux repas possibles par jour au même endroit, et des piqûres dont personne ne comprend l’horaire. L’un accuse la cantine, l’autre la lessive, et deux semaines passent.',
          'Donnez à chacun son drap et sa taie, de couleurs différentes. Ce n’est pas une affaire d’hygiène, c’est un outil de lecture : une tache noire sur le drap bleu ou sur le blanc vous dira à quel moment l’insecte est passé. Changez les deux ensemble une fois par semaine, et regardez-les avant la machine, pas après. Le vêtement de travail reste sur un cintre dans l’entrée ou la salle d’eau, jamais jeté au pied du lit que l’autre vient de quitter.',
          'Pour fixer l’intervention, dites-nous à quelles heures la chambre est réellement libre. Un créneau en milieu d’après-midi convient à bien des foyers en équipes. [Le froid](/services/cryogenie-punaises-de-lit) et la vapeur n’imposent pas de changer de lit ensuite. Prévoyez seulement que le dormeur de jour ait pris son repos avant notre arrivée : l’inspection se fait lumière allumée et matelas debout.',
        ],
      },
      {
        t: 'Cinq dans un trois-pièces : où ranger quinze sacs de linge ?',
        paras: [
          'Les fiches de préparation supposent une chambre vide quelque part. Dans un appartement plein, il n’y en a pas. La baignoire devient alors votre meilleur placard : propre, lisse, sans tissu, visible d’un coup d’œil. Rangez-y les sacs de linge déjà lavé à **60 °C**, bien fermés. Le balcon ne convient qu’à ce qui a été traité, et la cage d’escalier à rien du tout. Pour se doucher, on sort les sacs dix minutes sur le carrelage ; le soir, chacun remet le sien en place.',
          'Travaillez par tournées. Une machine le matin, une le soir, un sac par personne et par type d’habits, avec un prénom et une date écrits dessus. Ne lavez pas toute la maison la même nuit : les draps, les pyjamas et ce qui touche au lit passent d’abord. Les manteaux et les tenues de fête, rangés loin des chambres, attendront l’avis du technicien. Une valise rigide, vidée et aspirée, fait un excellent coffre pour les affaires de la semaine.',
          'Gardez dehors l’indispensable : deux tenues chacun, les cartables, les papiers, les médicaments. Le reste attend, noué, jusqu’au second passage. Chaque enfant peut être responsable de son sac, ce qui évite les fouilles du matin. Notre [liste de préparation](/blog/preparer-logement-traitement-punaises-de-lit) se photographie et se colle sur le frigo, à côté de la date du rendez-vous.',
        ],
      },
      {
        t: 'Un traitement a déjà eu lieu et les piqûres reprennent : par où recommencer',
        paras: [
          'C’est décourageant, et ce n’est pas forcément un échec complet. Demandez d’abord ce qui a été fait : quelles pièces, quelle méthode, combien de visites, à quelles dates. Des œufs éclosent en 7 à 15 jours. Si personne n’est revenu dans cet intervalle, les larves ont pris le relais tranquillement. Rassemblez les papiers, même un simple bon d’intervention remis à la porte. Sans document, notez de mémoire l’odeur, le matériel et la durée de la visite.',
          'Dressez ensuite la liste de ce qui n’a pas été vu. Un matelas rangé debout dans le couloir ce jour-là, une chambre fermée à clé, le canapé d’un cousin arrivé la semaine suivante, l’appartement voisin resté sans réponse. L’explication se trouve en général dans cette liste. Transmettez-la au bailleur avec des photos récentes, en rappelant la date de la première demande. Un ton factuel ouvre plus de portes qu’une lettre de colère, même méritée.',
          'Nous reprenons alors à zéro, par une inspection complète et non par une seconde couche de produit. Un traitement des punaises de lit mal suivi peut avoir déplacé l’insecte vers les pièces calmes. Pour comprendre ces rechutes, lisez [pourquoi les punaises reviennent](/blog/punaises-de-lit-reviennent-apres-traitement). Vous y trouverez des questions à poser avant d’accepter une nouvelle date.',
        ],
      },
      {
        t: 'La grande armoire : on ne la déplace pas, on la fait parler',
        paras: [
          'Deux mètres de haut, trois portes, un miroir, le poids d’un petit cheval. Elle n’a pas bougé depuis l’emménagement et touche le lit d’un côté. Commencez par le bas : retirez les chaussures, la boîte à couture, les draps d’hiver, puis éclairez le fond. Le panneau arrière, une plaque mince clouée ou glissée dans une rainure, est l’endroit à surveiller. Les coffres à jouets posés devant se vident sur un drap, jamais sur le lit.',
          'Passez ensuite aux charnières, aux trous des taquets et à la moulure du haut, avec un escabeau stable. Un papier blanc glissé sous la porte recueille ce qui tombe quand vous la refermez doucement. Vous ne voyez rien ? Notez-le et passez au lit. L’armoire garde les vêtements propres à condition que le bas reste dégagé et que rien ne traîne entre elle et le matelas.',
          'Le jour venu, il faut dix centimètres pour glisser une lance à vapeur derrière. Des patins en feutre sous les pieds permettent de décoller le meuble à deux, une fois vidé à mi-hauteur. S’il est trop lourd ou fixé au mur, dites-le à l’avance : nous traitons par les côtés et par l’intérieur. Personne ne vous demandera de démonter seul un meuble pareil. Gardez les vis d’un éventuel panneau dans une enveloppe scotchée à la porte.',
        ],
      },
      {
        t: 'Frigo, gazinière, machine à laver d’occasion : de quoi se méfier, de quoi ne pas s’inquiéter',
        paras: [
          'S’équiper coûte cher, et l’occasion rend service. Bonne nouvelle : un appareil de cuisine n’est pas un gîte recherché par la punaise de lit, qui veut rester près d’un dormeur. Le risque dépend surtout de l’endroit où l’objet a été stocké. Une machine gardée dans une chambre, contre un matelas, n’a pas la même histoire qu’une autre sortie d’une buanderie.',
          'Posez donc une seule question au vendeur : dans quelle pièce était-elle ? Faites ensuite le tour avec une lampe, sans oublier les pieds, le dos et la notice glissée dans un sachet. Refusez surtout les couvertures et cartons d’emballage du vendeur, qui sont plus suspects que l’appareil lui-même. Ils restent sur le trottoir, et l’objet entre nu. Un coup d’éponge sur les joints, quelques heures au milieu de la cuisine, et vous aurez tout vu.',
          'Un autre insecte se cache plus facilement près d’un moteur tiède : la blatte. Si vous voyez une bête rapide, allongée, avec de longues antennes, le problème est différent et le traitement aussi. Notre page [à quoi ça ressemble](/blog/punaise-de-lit-a-quoi-ca-ressemble) aide à trancher en deux images. Dans le doute, photographiez avant de brancher. Un vendeur honnête comprendra que vous preniez cinq minutes sur son palier.',
        ],
      },
      {
        t: '« On ne peut plus inviter personne » : sortir de l’isolement',
        paras: [
          'Les copains ne viennent plus jouer, la tante est reçue en bas de l’immeuble, le repas de famille se fait ailleurs. Dans un appartement animé, ce silence pèse autant que les piqûres. Il repose sur une crainte exagérée : une visite de deux heures à table ne présente pas le même risque qu’une nuit passée sur la banquette. L’insecte cherche un dormeur, pas un convive.',
          'Vous pouvez donc recevoir, avec trois règles simples. Les manteaux restent accrochés dans l’entrée ; les sacs ne vont pas dans les chambres ; personne ne s’allonge sur un lit. Pour les enfants, le goûter se prend à la cuisine et les jeux au parc. Remettez à plus tard les nuits chez les uns et les autres, au moins jusqu’à la visite de contrôle. Un anniversaire prévu ? Gardez la date, changez seulement de lieu pour la nuit.',
          'Faut-il le dire ? À ceux qui ont dormi chez vous récemment, oui, sans détour. Aux autres, c’est votre choix. En France, selon l’Anses, 11 % des ménages ont connu cette situation entre 2017 et 2022 : vous n’êtes ni les premiers de l’immeuble ni les derniers. Une fois l’attestation reçue, invitez du monde, même un mardi. Cela compte dans la guérison.',
        ],
      },
      {
        t: 'Du lundi au jeudi à l’hôtel, le week-end à la maison : le cabas du chantier',
        paras: [
          'Onze hôtels accueillent ici des voyageurs, mais aussi des équipes venues pour quelques semaines de travail. À l’inverse, des Gennevillois partent poser des câbles ou des toitures à l’autre bout du pays. Dans les deux sens, le même objet fait la navette : un grand cabas souple, jamais lavé, posé au pied d’un lit différent chaque lundi soir. Personne ne pense à lui, puisqu’il ne contient « que des affaires de travail ».',
          'Remplacez-le par une caisse en plastique à couvercle pour les outils et un sac lavable pour les vêtements. La caisse reste dans le véhicule ou près de la porte. Dans la chambre, inspectez la tête de lit et les coutures du matelas avant de sortir quoi que ce soit. Un collègue piqué au même étage ? Prévenez la réception et changez de couloir. Gardez aussi vos vêtements portés dans un sac fermé, à part, jusqu’au retour.',
          'Le vendredi, tout se joue en dix minutes sur le carrelage de l’entrée. Le sac lavable part au tambour avec son contenu, à 60 °C ; les chaussures sont tapées dehors ; le duvet éventuel suit le même chemin que le linge, sans passer par le lit. Si une trace apparaît, un technicien peut passer chez vous le samedi. Un [traitement des punaises de lit](/services/punaises-de-lit) coûte moins de nuits blanches quand il commence le premier week-end.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un trois-pièces de Gennevilliers face aux punaises de lit : déroulé type, semaine après semaine',
    intro: 'Imaginons un foyer de cinq personnes, dont un père qui travaille de nuit, dans un immeuble social. Deux lits sur quatre présentent des traces.',
    etapes: [
      { t: 'La preuve', x: 'Un insecte pris sous un adhésif, une photo, un mail au bailleur. Dans la foulée, un message au 07 68 07 72 19.' },
      { t: 'Le devis transmis', x: 'Il est gratuit et détaille les couchages. L’organisme le reçoit en même temps que vos images et peut donner son accord.' },
      { t: 'Les tournées de lessive', x: 'Trois soirs, une machine à 60 °C à chaque fois. Les sacs propres s’empilent dans la baignoire, étiquetés par prénom.' },
      { t: 'L’intervention de l’après-midi', x: 'Le père a dormi, les enfants sont en classe. Le technicien passe les quatre lits, la banquette, l’armoire et les plinthes. Rien n’est déplacé d’une pièce à l’autre.' },
      { t: 'La seconde visite', x: 'Elle a lieu 10 à 15 jours après la première. On rouvre ce qui avait été traité et l’on revoit les murs communs.' },
      { t: 'Le retour des habitudes', x: 'Les sacs se vident, les copains reviennent. Une attestation part au bailleur et la garantie d’un an commence.' },
    ],
  },
  choisir: {
    titre: 'Faire appel à un exterminateur de punaises de lit à Gennevilliers : six points à contrôler',
    intro: 'Que le bailleur commande ou que vous payiez vous-même, les mêmes questions s’appliquent à toute société de désinsectisation. Notez les réponses, elles serviront en cas de désaccord.',
    criteres: [
      { t: 'Un horaire qui respecte votre sommeil', x: 'Travail de nuit, enfants en bas âge : demandez un créneau précis. Une date vague vous fait perdre une journée de repos. Nous venons 7j/7, le soir aussi, sans majoration.' },
      { t: 'Un compte de couchages exact', x: 'Le devis doit citer chaque lit, banquette et matelas d’appoint. Un oubli sur le papier devient un oubli dans la chambre.' },
      { t: 'Une préparation réaliste', x: 'On ne vide pas un logement plein en une nuit. L’entreprise doit vous dire ce qui est indispensable et ce qui peut rester.' },
      { t: 'Un certificat valable', x: 'Le Certibiocide autorise l’usage des insecticides professionnels. Il se montre à l’entrée, comme une carte de métier.' },
      { t: 'Deux passages dans le prix', x: 'La seconde visite fait partie du travail. Vérifiez la ligne sur le devis : chez nous, elle n’est jamais ajoutée après coup.' },
      { t: 'Un document pour le bailleur', x: 'Pièces, méthode, dates, garantie d’un an : l’**attestation** clôt le dossier et vous évite de tout réexpliquer.' },
    ],
  },
  faq: [
    { q: 'Je dors le jour : les punaises de lit peuvent-elles me piquer quand même ?', a: 'Oui. Elles préfèrent l’obscurité et l’immobilité, deux conditions réunies dans une chambre aux volets fermés, même en plein midi. Changez les draps une fois par semaine, utilisez une couleur claire et notez l’heure du réveil. Précisez vos horaires à l’appel : nous choisissons un créneau qui ne coupe pas votre repos.' },
    { q: 'Où mettre les sacs de linge propre quand on n’a pas de pièce libre ?', a: 'Dans la baignoire ou la douche, au sec, bien fermés. Ces surfaces lisses n’offrent aucun abri. Une valise rigide aspirée ou une caisse à couvercle conviennent aussi. Évitez le palier, la cave et le dessous des lits. Écrivez le prénom et la date sur chaque sac pour ne pas mélanger le lavé et le sale.' },
    { q: 'Le premier traitement n’a pas marché : le bailleur doit-il en refaire un ?', a: 'Oui, son obligation dure tant que le logement n’est pas débarrassé des nuisibles (loi du 6 juillet 1989, article 6). Envoyez des photos datées et rappelez l’intervention précédente. Demandez une inspection des appartements mitoyens et deux visites rapprochées. Le 0806 706 806 peut vous orienter si vous restez sans réponse.' },
    { q: 'Peut-on acheter une machine à laver d’occasion sans craindre les punaises de lit ?', a: 'Oui, le risque est faible si l’appareil vient d’une cuisine ou d’une buanderie. Contrôlez le dos, les pieds et refusez les couvertures d’emballage. Méfiez-vous davantage des objets rembourrés, canapés, matelas ou fauteuils, qui restent proches d’un dormeur pendant des heures et présentent des coutures difficiles à inspecter.' },
    { q: 'Mes enfants peuvent-ils inviter des amis pendant le traitement ?', a: 'Oui pour un après-midi, non pour la nuit. Gardez les manteaux et les cartables dans l’entrée, faites jouer les enfants hors des chambres et évitez les coussins au sol. Les soirées pyjama reprennent après le second passage, quand plusieurs matins de suite n’ont montré ni tache ni nouvelle piqûre.' },
    { q: 'Quelle est la marche à suivre en urgence si tout l’étage est touché ?', a: 'Alertez le bailleur par écrit et le gardien de vive voix, avec le numéro des portes concernées si leurs occupants sont d’accord. Appelez-nous en parallèle au 07 68 07 72 19 : nous préparons un devis groupé. Que chacun garde son lit et ses meubles en attendant ; échanger des matelas entre voisins agrandirait le problème.' },
  ],
}
export default plus
