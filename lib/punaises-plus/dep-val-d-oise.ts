import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: 'DEP-95',
  signes: {
    titre: 'Punaises de lit dans le Val-d’Oise : apprendre à voir ce qui se cache en six images',
    intro: 'Attendez la nuit tombée, éteignez le plafonnier et n’allumez qu’une torche, tenue presque à plat contre le tissu. L’ombre fait ressortir ce que la lumière du jour efface. Voici ce que vous cherchez, avec un endroit typique des logements valdoisiens à chaque fois.',
    items: [
      'Six pattes, un dos brun-rouge, un corps si mince qu’il tient dans l’épaisseur d’un carton. Dans une tour de **Sarcelles** ou d’Argenteuil, glissez la lumière derrière la tête de lit fixée au mur mitoyen.',
      'Ce sont les mêmes en réduction, couleur paille, rouges après un repas. Cinq mues les séparent de l’adulte. Un **lit superposé** leur plaît : inspectez l’embout de chaque tube.',
      'Pas plus gros qu’un grain de semoule, ils éclosent en 7 à 15 jours. On en trouve sous l’agrafe d’un sommier et dans l’angle des **caissons de rangement** d’un studio cergyssois.',
      'Une rangée de petits points sombres le long d’une couture : la digestion de l’insecte laisse cette signature. Contrôlez aussi le **papier peint** qui bâille, à hauteur d’oreiller.',
      'Bras, cou, chevilles : la peau découverte est visée la première. Certaines personnes ne marquent pas du tout, d’où l’intérêt d’interroger **toute la chambre**, et pas uniquement celui qui se gratte.',
      'Dans un coin de cadre, plusieurs tailles d’insectes et des débris bruns : voilà le point de départ. Repérez-le, prévenez **le gardien ou le syndic**, et laissez le meuble exactement où il est.',
    ],
  },
  chiffres: {
    titre: 'Le Val-d’Oise en chiffres : dix repères pour comprendre le risque de punaises de lit',
    intro: 'Un insecte qui vit près des dormeurs se comprend en regardant comment on dort : à combien, dans quel type de logement, depuis combien de temps. L’Insee le mesure, et les écarts entre deux communes voisines surprennent.',
    lignes: [
      { i: 'Couples avec enfants', v: '163 505, soit 32,2 % des ménages', x: 'Plusieurs dormeurs, plusieurs chambres, des lits rapprochés. La première question à poser le matin est collective : « Qui d’autre a des boutons ? »' },
      { i: 'Familles monoparentales', v: '68 604, soit 13,5 %', x: 'Un ménage sur cinq à Garges, un sur dix environ à Cormeilles. Un seul adulte pour tout préparer : la liste de tâches doit être courte et réaliste.' },
      { i: 'Appartements', v: '310 128, soit 56,8 %', x: 'Cergy et Sarcelles dépassent huit logements sur dix. Goussainville, à l’opposé, reste sous les quatre sur dix.' },
      { i: 'Appartements en 2012', v: '248 505', x: 'La ville s’est densifiée en onze ans. Un programme livré voit arriver toutes les familles le même mois, avec tous leurs matelas.' },
      { i: 'Locataires d’un HLM loué vide', v: '114 560, soit 22,7 %', x: 'Plus d’un ménage sur deux à Sarcelles et à Villiers-le-Bel. L’organisation du bailleur compte ici à égalité avec la technique employée.' },
      { i: 'Ancienneté moyenne des locataires', v: '10,6 ans', x: 'Moyenne trompeuse : autour de quinze ans à Sarcelles, à peine plus de huit à Cergy. D’un côté des meubles installés de longue date, de l’autre des arrivées en série.' },
      { i: 'Logements d’une pièce', v: '32 546, soit 6,4 %', x: 'Cergy et Argenteuil en réunissent à elles deux plus d’un quart. Un seul meuble y fait office de lit, de canapé et de penderie.' },
      { i: 'Jeunes de 15 à 24 ans', v: '167 631', x: 'Internat, stage, premier logement, retour chez les parents : c’est l’âge où l’on change de lit sans y penser. Le sac à dos mérite une inspection par mois.' },
      { i: 'Hôtels au 1er janvier 2026', v: '99 hôtels, 11 386 chambres', x: 'Un hôtel sur dix se trouve à Cergy. Goussainville et Gonesse, au pied des pistes, en ont quatre chacune.' },
      { i: 'Logements vacants', v: '33 049', x: 'Vide ne veut pas dire indemne. Une punaise adulte patiente des mois derrière une plinthe, jusqu’à ce que quelqu’un pose un matelas à côté.' },
    ],
    note: 'Valeurs tirées du recensement 2023 et de l’enquête hôtelière au 1er janvier 2026 (Insee). Elles parlent d’habitat, jamais d’infestations constatées. Pour les enquêtes consacrées à l’insecte lui-même, ouvrez notre [Baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit dans le Val-d’Oise : six logements, six stratégies',
    intro: 'La bonne méthode dépend de ce que l’insecte trouve autour du lit. Ce tableau vous donne une idée de ce que le technicien fera chez vous, et du temps que la préparation vous prendra.',
    lignes: [
      { l: 'Grand appartement familial à Lochères ou à la Dame Blanche', risque: 'Lits superposés, matelas d’appoint, mur mitoyen', methode: 'Froid sur chaque couchage, **barrière** dans les fissures côté voisins', preparer: 'Faire la liste des lits, y compris ceux du salon' },
      { l: 'Chambre en colocation à Cergy', risque: 'Caisson du lit, bureau, sac posé au sol', methode: '**Neige carbonique** dans toutes les chambres le même jour', preparer: 'Désigner un colocataire qui aura toutes les clés' },
      { l: 'Pavillon agrandi à Goussainville ou à Franconville', risque: 'Chambre sous le toit, cloison doublée, trappe du grenier', methode: 'Vapeur dans les jonctions entre l’ancien et le neuf, froid sur la literie', preparer: 'Indiquer les pièces ajoutées après la construction' },
      { l: 'Immeuble ancien du centre de Pontoise', risque: 'Plancher, placard mural, encadrement de fenêtre', methode: '**Vapeur sèche** sur les bois, passage lent et répété', preparer: 'Dégager le pied des murs sans vider les placards' },
      { l: 'Chambre d’hôtel dans la plaine de France', risque: 'Tête de lit vissée, porte-valises, plinthe moquettée', methode: 'Traitement au froid, puis contrôle des chambres qui la touchent', preparer: 'Conserver le numéro de chambre et les dates des séjours' },
      { l: 'Maison de village dans le Vexin', risque: 'Lit ancien, courtepointe, lambris', methode: 'Inspection pièce par pièce, froid et vapeur, sans produit si possible', preparer: 'Laisser les édredons à plat, ne rien secouer dehors' },
    ],
    fin: 'Si vous hésitez entre deux lignes, décrivez simplement la pièce où vous dormez. Le studio et le T1 ont un prix de départ affiché, les autres surfaces sont chiffrées après échange : tout est expliqué sur la page [prix punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Le guide valdoisien contre les punaises de lit : famille, colocation, relogement, escale à l’hôtel',
    intro: 'Des conseils pour les situations que l’on nous décrit au téléphone, avec ce qui aide vraiment et ce qui fatigue pour rien.',
    blocs: [
      {
        t: 'Cinq personnes, quatre pièces : tenir deux semaines sans s’épuiser',
        paras: [
          'Une famille qui découvre des punaises veut tout laver, tout sortir, tout vider le même soir. À minuit, la machine tourne encore et les enfants dorment par terre au salon. C’est exactement ce que l’insecte peut espérer de mieux : du linge en vrac dans toutes les pièces et des dormeurs à de nouveaux endroits.',
          'Divisez plutôt l’appartement en deux. D’un côté, le **propre** : vêtements passés à 60 °C, rangés dans des sacs fermés, empilés dans la salle de bains. De l’autre, le **reste**, qui ne bouge pas. Chaque enfant garde son lit et trois tenues dans un sac à son nom. On ne cherche pas à finir en une nuit, on cherche à ne plus rien mélanger.',
          'Parlez-en simplement aux plus jeunes. Une petite bête se cache dans les lits, un technicien va venir avec du froid, et ce n’est la faute de personne. Demandez-leur de ne pas emporter de peluche à l’école pendant quelque temps. Au second passage, dix à quinze jours après le premier, la famille a repris son rythme, et le technicien retrouve un appartement qu’il reconnaît. Si un nourrisson partage la chambre, lisez nos conseils [punaises de lit et bébé](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Colocataires à Cergy : le pacte à signer avant la première piqûre',
        paras: [
          'Dans une colocation, celui qui se tait fait perdre un mois à tous les autres. Il a honte, il espère se tromper, il achète une bombe et la vide dans sa chambre, porte fermée. L’insecte longe alors la plinthe et ressort chez le voisin de couloir. La règle à fixer dès septembre tient en une phrase : **au premier bouton suspect, on en parle à table**.',
          'Prévoyez aussi qui prévient le propriétaire, qui garde les photos et qui peut ouvrir toutes les chambres un mardi matin. Un groupe de discussion suffit. Le jour du contrôle, chaque pièce compte, y compris celle du colocataire parti en stage. Une chambre fermée à clé, c’est une question sans réponse au milieu du logement.',
          'Reste le sujet de l’argent. Le logement étant loué, l’affaire concerne d’abord le bailleur ; chercher un coupable parmi vous ne mène à rien, puisque personne ne peut prouver par quel sac l’insecte est entré. Quand un colocataire s’en va, il lave ses textiles à 60 °C, vérifie sa valise et laisse une chambre inspectée. Celui qui arrive fait la même chose dans l’autre sens. Ce rituel prend une heure, deux fois par an.',
        ],
      },
      {
        t: 'Travaux, rénovation, relogement : ne pas déménager le problème avec les meubles',
        paras: [
          'Plusieurs quartiers du département changent de visage. À Villiers-le-Bel, les Carreaux font l’objet d’un projet de renouvellement urbain, et la Cerisaie comme le Puits la Marlière sont aussi concernés. Quand un locataire quitte un bâtiment pour un autre, ses meubles font le voyage. S’ils abritent des punaises, l’immeuble neuf commence sa vie avec elles.',
          'Le bon moment se situe **avant le camion**. Signalez vos doutes à la personne qui suit votre relogement, même si vous craignez que cela ralentisse le dossier. Un contrôle du lit, du canapé et des plinthes permet de savoir. Si l’insecte est là, on traite dans l’ancien appartement, meubles en place, puis on déménage une literie saine sous housse.',
          'Des travaux dans l’immeuble voisin peuvent aussi réveiller une colonie : on perce une cloison, on ouvre une gaine, un logement se vide. Les insectes privés de dormeur cherchent ailleurs. Pendant un chantier, jetez un œil à votre matelas chaque semaine et bouchez le tour des tuyaux qui traversent les murs. Au bailleur, nous proposons une visite des appartements libérés avant leur fermeture, sur devis. Une [détection canine](/blog/detection-canine-punaises-de-lit) peut accélérer ce tri quand les logements à voir sont en série.',
        ],
      },
      {
        t: 'Une nuit près des pistes : la routine du voyageur pressé',
        paras: [
          'Vol à six heures, chambre réservée la veille, réveil à quatre. Personne n’a envie de démonter un lit d’hôtel. Un contrôle utile prend pourtant moins de temps qu’une douche. Laissez les sacs dans la salle de bains, sur le carrelage. Tirez le drap à un coin du matelas, côté tête. Regardez la couture, puis le bord supérieur de la tête de lit. Rien de noir, rien qui bouge : vous pouvez vous coucher.',
          'Pour les bagages, utilisez le porte-valises si vous l’avez examiné, sinon la baignoire. Évitez le lit libre d’une chambre double, qui sert de table à tout le monde. Au matin, refermez votre sac avant de vous habiller. Au retour, videz-le sur un sol lisse, linge direct au tambour, et passez une lampe dans les poches avant de le ranger.',
          'Si vous trouvez un insecte, restez calme et précis. Prenez-le en photo, prévenez la réception, demandez une chambre éloignée, ni à côté, ni au-dessus, ni au-dessous. Gardez la facture. Une fois chez vous, surveillez votre propre lit pendant un mois : c’est à peu près la durée d’un cycle complet dans une chambre chauffée. Inutile de traiter par précaution une maison où l’on n’a rien trouvé. L’[avis d’un professionnel sur photo](/blog/punaise-de-lit-a-quoi-ca-ressemble) évite bien des frais.',
        ],
      },
      {
        t: 'Le pavillon qui a grandi : chambres sous le toit et cloisons ajoutées',
        paras: [
          'À Goussainville, à Garges ou sur les buttes du Parisis, le pavillon d’origine a rarement gardé sa forme. On a isolé les combles, fermé une véranda, divisé une grande chambre en deux. Chaque agrandissement crée une jonction : lambris contre plâtre, plancher neuf sur ancien, conduit devenu inutile. L’insecte aime ces lignes, car personne ne les nettoie.',
          'Aidez le technicien avec un souvenir plutôt qu’avec un plan. Quelle pièce a été ajoutée ? Où passait l’ancienne cloison ? Le parquet continue-t-il sous le placard ? Ces détails lui disent où insérer la buse et quelle plinthe déposer. Une chambre d’adolescent sous le toit, avec matelas au sol et câbles partout, demande à elle seule un vrai temps d’inspection.',
          'Pensez au lit posé contre la sous-pente. Le tissu touche le lambris sur toute sa longueur, et l’insecte dispose d’un pont. Écartez-le d’une main, retirez les coussins tombés derrière, laissez l’air passer. Si vous prévoyez une nouvelle chambre, faites contrôler le reste de la maison **avant de fermer la cloison** : une colonie enfermée derrière une plaque trouvera toujours une fente pour ressortir. Nos conseils sur [les cachettes](/blog/ou-se-cachent-les-punaises-de-lit) complètent cette visite.',
        ],
      },
      {
        t: 'Héberger un proche sans arrière-pensée',
        paras: [
          'Un frère entre deux logements, une cousine en formation à Pontoise, des grands-parents venus pour un mois : la porte s’ouvre, et c’est tant mieux. L’Anses classe le logement partagé parmi les situations à risque, non parce que les invités seraient négligents, mais parce que des affaires venues d’un autre lit s’installent près du vôtre.',
          'Accueillez les bagages avant de les monter. Une étagère dans l’entrée, un grand sac refermable, une machine lancée le premier soir « pour rafraîchir le linge du voyage » : personne ne se vexe. Préparez le canapé-lit avec un drap blanc, gardé pour cet usage. S’il se tache de points noirs, vous le verrez au réveil.',
          'Et si l’invité vous confie qu’il a eu des punaises ? Remerciez-le de sa franchise. Demandez quand le traitement a eu lieu et si un second passage a été fait. S’il a encore des piqûres, son logement doit être soigné avant que ses meubles ne rejoignent le vôtre. Dans l’intervalle, limitez ce qu’il apporte à une valise de vêtements lavés à 60 °C. Notre page sur [le délai pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser) lui donnera un ordre d’idée.',
        ],
      },
      {
        t: 'Un parent âgé et des intervenants à domicile : protéger tout le monde',
        paras: [
          '47 990 Valdoisiens ont 80 ans ou plus. Certains reçoivent chaque jour une infirmière, une aide-ménagère, un kinésithérapeute. Ces professionnels vont d’un logement à l’autre, et le fauteuil du salon où ils posent leur sac est parfois celui où leur patient dort l’après-midi. Une chaise en bois réservée aux visiteurs, près de l’entrée, règle une bonne part de la question.',
          'L’aide à domicile est aussi la mieux placée pour voir les premiers signes. Elle refait le lit, change la taie, remarque une tache nouvelle. Dites-lui qu’elle peut vous téléphoner sans crainte, et laissez une lampe dans la table de nuit. Une personne âgée ne sent pas toujours les piqûres, ou les attribue à la peau sèche. Un avis médical peut aider à écarter une autre cause, comme la [gale](/blog/gale-ou-punaises-de-lit-difference).',
          'Le jour du traitement, tout doit être simple : un horaire annoncé, un fauteuil propre dans une autre pièce, les médicaments sortis de la chambre la veille. Nous déplaçons et remettons le lit. Selon la santé du patient, nous travaillons au froid et à la vapeur, sans insecticide. La famille reçoit le compte rendu, et chaque intervenant apprend que la situation est suivie. Personne ne se retrouve seul avec le problème.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un immeuble du Val-d’Oise : le film des opérations en six séquences',
    intro: 'Situation type : un T4 loué à Garges, un couple, trois enfants, des piqûres dans une seule chambre. Le bailleur vient d’être averti.',
    etapes: [
      { t: 'Lundi, le signalement', x: 'Une mère envoie la photo d’une latte tachée et le nom du bailleur. Nous confirmons l’insecte et lui indiquons les deux ou trois gestes qui comptent avant la visite.' },
      { t: 'Le devis au bon destinataire', x: 'Il part au nom de celui qui paie, avec les pièces, la technique et les deux passages compris. Le locataire en reçoit une copie s’il le souhaite.' },
      { t: 'Le repérage du palier', x: 'Les voisins immédiats sont prévenus par le gardien. Ceux qui ont vu quelque chose sont ajoutés à la tournée ; les autres savent quoi surveiller.' },
      { t: 'Première séance', x: 'Les lits des enfants sont ouverts vis par vis, la chambre des parents et le canapé contrôlés. Traitement des foyers, puis explication devant les occupants.' },
      { t: 'Deuxième séance', x: 'Dix à quinze jours ont passé. Le technicien traque les larves tout juste sorties de l’œuf et vérifie les logements mitoyens inspectés la première fois.' },
      { t: 'L’année sous garantie', x: 'L’attestation rejoint le dossier du bailleur. Un drap clair, un coup de lampe chaque mois, et un appel si un point noir réapparaît dans une pièce traitée.' },
    ],
  },
  choisir: {
    titre: 'Choisir son entreprise contre les punaises de lit dans le Val-d’Oise : l’entretien en six questions',
    intro: 'Vous avez trois minutes et un téléphone ? Posez ces questions telles quelles. Toute société de désinsectisation sérieuse doit pouvoir y répondre sans détour.',
    criteres: [
      { t: '« Pouvez-vous confirmer l’insecte ? »', x: 'Une photo doit suffire pour un premier avis. Méfiez-vous d’un traitement proposé avant même de savoir s’il s’agit d’une punaise, d’une puce ou d’un simple moustique.' },
      { t: '« Que voyez-vous chez mes voisins ? »', x: 'En appartement, la question est centrale. Un bon **exterminateur** demande l’étage, la position de la chambre et le nom du bailleur ou du syndic.' },
      { t: '« Combien, tout compris ? »', x: 'Chez nous, **290 € TTC** pour un studio ou un T1, avec le retour du technicien. Pour un logement familial, un devis gratuit et détaillé, avant la visite.' },
      { t: '« Que ferez-vous si un bébé dort là ? »', x: 'La réponse doit porter sur la méthode : froid, vapeur, pièces à libérer. Un professionnel vous explique aussi ce qu’il choisit de ne pas utiliser.' },
      { t: '« Qui sera devant ma porte ? »', x: 'Un technicien titulaire du **Certibiocide**, le même interlocuteur du début à la fin si possible, dans un véhicule discret quand vous le demandez.' },
      { t: '« Et si elles reviennent ? »', x: 'Attendez une durée et un papier, pas une promesse. Notre garantie est d’un an, écrite, accompagnée d’une attestation. En cas d’urgence, le même numéro répond sept jours sur sept.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit passent-elles par le vide-ordures ou l’ascenseur ?', a: 'C’est peu probable : ces endroits n’ont pas de dormeur. Elles suivent plutôt les gaines, les tuyaux, les fentes des plinthes et le dessous des portes. L’ascenseur sert surtout de moyen de transport à un matelas infesté que l’on descend. Emballez toujours un meuble atteint avant de lui faire traverser les parties communes, et prévenez le gardien.' },
    { q: 'Dois-je déclarer un traitement passé à mon nouveau bailleur ?', a: 'Rien ne vous empêche de le dire, et cela peut vous aider. Présentez l’attestation et la date du second passage : elles montrent que le problème a été pris en main. Vous gagnez aussi un argument si l’insecte apparaît plus tard dans le nouveau logement, puisque vous pourrez prouver que vos meubles avaient été traités avant votre arrivée.' },
    { q: 'Peut-on faire traiter un canapé seul, sans le reste du logement ?', a: 'Seulement après une inspection de la chambre. Un canapé infesté va rarement sans autre cachette, surtout si quelqu’un y dort de temps en temps. Si tout le reste est sain, le traitement peut se concentrer sur lui et sur les plinthes proches. Envoyez-nous des photos du dessous, des coutures et du mécanisme pour un premier avis.' },
    { q: 'Mon enfant dort à l’internat : qui contrôle son matelas ?', a: 'L’établissement est responsable du dortoir, et vous de ce qui revient à la maison. En cas de piqûres, prévenez la vie scolaire avec une photo, puis lavez le linge à 60 °C dès le vendredi. Vérifiez le sac de voyage, trousse comprise. Son lit à la maison mérite un coup de lampe chaque week-end pendant quelques semaines.' },
    { q: 'Faut-il enlever les prises et les plinthes soi-même avant la visite ?', a: 'Non, laissez cela au technicien. Ouvrir une prise présente un danger électrique, et arracher une plinthe peut disperser les insectes dans la pièce. Contentez-vous de dégager l’accès : meubles légers écartés, rallonges débranchées, tapis roulés. Sur place, le courant est coupé avant tout contrôle des boîtiers, puis les caches sont remis en place après le traitement.' },
    { q: 'Est-ce utile de garder une punaise trouvée dans mon lit ?', a: 'Oui, c’est même la meilleure preuve. Capturez-la avec un ruban adhésif transparent ou un petit pot bien fermé, notez la date et la pièce. L’insecte permet de confirmer l’espèce et son stade : une larve indique que des œufs ont éclos chez vous. Ajoutez une photo prise à côté d’une pièce de monnaie pour donner l’échelle.' },
  ],
}
export default plus
