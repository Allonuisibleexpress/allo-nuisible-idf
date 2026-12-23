import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94004',
  signes: {
    titre: 'Boissy-Saint-Léger : les six indices qui trahissent des punaises de lit',
    intro: 'Inutile d’attendre la nuit pour chercher. En plein jour, l’insecte dort dans une fente et ne s’enfuit pas : baissez le store, allumez une lampe et prenez votre temps, un angle après l’autre.',
    items: [
      'Un disque brun de 5 à 7 mm, aux pattes courtes. À la **Haie Griselle**, regardez derrière la baguette qui cache les fils électriques au-dessus de la plinthe.',
      'Du blond au roux selon leur âge, elles passent par cinq stades. L’embout creux d’un pied de lit métallique en contient parfois plusieurs, à des tailles différentes.',
      'Un grain blanc, allongé, plus petit qu’une tête d’épingle. Dans une maison du **vieux bourg**, éclairez les nœuds du parquet, tout près des pieds du lit.',
      'Frottez avec un mouchoir mouillé : la trace brunit et s’étale. Contrôlez la bordure du matelas, puis le revers du drap-housse avant de le mettre à laver.',
      'Des plaques qui démangent au réveil, plutôt sur les zones hors de la couette. Un pyjama long change leur emplacement, pas la présence de l’insecte.',
      'Si un angle du sommier réunit coques vides, grains blancs et adultes, arrêtez-vous là. Vous avez trouvé ce que le technicien cherchera en premier.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Boissy-Saint-Léger : l’Insee décrit la ville, nous en tirons des conseils',
    intro: 'Un logement boisséen sur deux ou presque a été achevé entre 1971 et 1990. Cette donnée, à elle seule, oriente la façon de chercher. Huit autres la complètent, sur les ménages, les loyers et les arrivées récentes.',
    lignes: [
      { i: 'Logements bâtis de 1971 à 1990', v: '3 203, soit 47,0 %', x: 'Le cœur du parc. Cloisons minces, plinthes rapportées et conduits verticaux y forment un réseau discret entre les pièces.' },
      { i: 'Appartements', v: '5 652, soit 75,7 %', x: 'Trois logements sur quatre. Un contrôle utile pousse donc la porte du voisin, avec son accord.' },
      { i: 'Logements d’une pièce', v: '820, contre 418 en 2012', x: 'Leur nombre a presque doublé. Un seul couchage à traiter, mais un mobilier fourni dont l’histoire est inconnue du locataire.' },
      { i: 'Locataires', v: '4 227 ménages, soit 61,0 %', x: 'Ils étaient 52,6 % en 2012. Davantage de signalements passent par une agence, un particulier ou un organisme social.' },
      { i: 'Ancienneté en logement HLM', v: '15,0 ans en moyenne', x: 'Une ancienneté qui aide : on sait qui habite où, qui s’absente et quel appartement vient de changer d’occupant.' },
      { i: 'Familles monoparentales', v: '1 203 ménages, soit 17,2 %', x: 'Contre 862 en 2012. Des lits, des sacs et des doudous circulent chaque semaine entre deux adresses.' },
      { i: 'Arrivées depuis moins de deux ans', v: '870 ménages, soit 12,6 %', x: 'Un foyer sur huit environ vient de s’installer. Son mobilier a peut-être connu un autre immeuble la même année.' },
      { i: 'Logements vacants', v: '436, contre 234 en 2012', x: 'Porte close ne signifie pas pièce saine. Demandez au gestionnaire qu’elle soit ouverte le jour de la visite.' },
      { i: 'Maisons', v: '1 591, soit 21,3 %', x: 'Le contrôle y suit le parcours des dormeurs, puis celui des objets rapportés d’un voyage ou d’une brocante.' },
    ],
    note: 'Valeurs du recensement 2023, comparées à 2012 lorsque l’écart est parlant. Elles portent sur l’habitat et ses occupants ; aucune source publique ne compte les punaises commune par commune.',
  },
  logements: {
    titre: 'Cité, bourg, pavillon : adapter le traitement des punaises de lit à Boissy-Saint-Léger',
    intro: 'Un même produit posé partout ne règle rien. Nous partons du support (bois, tissu, béton, stratifié) et de la façon dont vous occupez la pièce.',
    lignes: [
      { l: 'Studio meublé au pied du terminus', risque: 'Convertible fourni, matelas ancien, chevet', methode: '**Neige carbonique** sur les meubles, vapeur au bas des murs', preparer: 'Relire l’inventaire et photographier chaque meuble' },
      { l: 'Appartement de la Haie Griselle', risque: 'Colonnes techniques, chambres, plinthes rapportées', methode: 'Protocole **mixte**, demande de contrôle des voisins', preparer: 'Noter les logements vides de la montée' },
      { l: 'Trois-pièces de la Hêtraie avec enfants', risque: 'Lits, coffre à linge, canapé', methode: 'Froid sur les literies, vapeur sur les cadres de lit', preparer: 'Faire tourner les lessives sur trois jours' },
      { l: 'Maison de pierre du vieux bourg', risque: 'Parquets, boiseries, lit ancien', methode: '**Vapeur sèche** dans les joints, à vitesse réduite', preparer: 'Ôter les tapis et ouvrir les placards bas' },
      { l: 'Pavillon avec chambre louée', risque: 'Chambre du locataire, couloir, linge partagé', methode: 'Inspection des deux côtés du couloir, froid sur les lits', preparer: 'Séparer les paniers de linge' },
      { l: 'Deux foyers pour les mêmes enfants', risque: 'Lits, sacs du week-end, peluches', methode: 'Deux devis, dates rapprochées', preparer: 'Prévenir l’autre parent et comparer les photos' },
    ],
    fin: 'Pour estimer votre budget, commencez par compter les lits, canapés compris. Notre page [prix punaises de lit](/tarifs/punaises-de-lit) indique ce que ce nombre change, et votre devis confirmera le montant.',
  },
  guide: {
    titre: 'Avant, pendant, après : le guide des punaises de lit à Boissy-Saint-Léger',
    intro: 'On parle toujours du jour du traitement. Il y a aussi la première nuit, celle où l’on découvre l’insecte, et toutes les suivantes, quand il faut réapprendre à dormir. Ce guide couvre les trois.',
    blocs: [
      {
        t: 'Onze heures du soir, une punaise sur l’oreiller : la première demi-heure',
        paras: [
          'D’abord, capturez-la. Un verre, un bout de ruban adhésif, un sachet de congélation, tout convient. Écraser l’insecte vous soulagera une seconde et vous privera de la seule preuve certaine. Prenez ensuite une photo du dessus, puis une du lit entier. Notez l’heure. Respirez : cette bête ne transmet pas de maladie connue, et rien de grave n’arrivera avant demain.',
          'Retirez les draps en les roulant **vers l’intérieur**, sans les secouer, et enfermez-les dans un sac. Passez la lampe sur les coutures. Si vous voyez d’autres insectes, ramassez-les au ruban adhésif, un par un. Remettez des draps propres, tirez le lit à quelques centimètres du mur, rentrez la couette pour qu’elle ne traîne pas. Puis recouchez-vous à la même place, même si l’envie vous pousse vers le canapé.',
          'Résistez aux trois tentations de minuit : descendre le matelas, réveiller tout l’étage, commander un aérosol. Envoyez-nous plutôt la photo sur WhatsApp ; elle sera lue et vous aurez une réponse claire sur l’espèce. Si un bébé ou une personne malade partage la chambre, écrivez le mot **urgence** en tête de message. Pour vérifier vous-même en attendant, comparez avec les images de notre article [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble).',
        ],
      },
      {
        t: 'Un premier meublé près du RER : relire l’inventaire avec une lampe',
        paras: [
          'Boissy compte 820 logements d’une pièce, contre 418 en 2012. Une partie se loue avec les meubles, et l’inventaire annexé au bail mentionne « 1 canapé convertible, 1 matelas, état d’usage ». Cette ligne mérite dix minutes. Ouvrez le convertible en entier, soulevez le matelas, retournez les tiroirs. Ajoutez vos observations à la main, avec la date, et faites signer. Un propriétaire sérieux n’y verra aucune méfiance.',
          'Un matelas fourni sans housse, taché, enfoncé au milieu, peut être refusé avec courtoisie. Demandez son remplacement ou l’autorisation d’apporter le vôtre. S’il reste, habillez-le d’une [housse intégrale](/blog/housse-anti-punaises-de-lit) à la fermeture serrée : elle n’élimine rien à elle seule, mais elle supprime les replis et rend chaque trace visible sur un fond blanc.',
          'Côté propriétaire, la logique est la même dans l’autre sens. Entre deux locataires, un studio vide se contrôle en peu de temps, et un traitement des punaises de lit y coûte **290 € TTC** au départ, retour compris. Attendre que le nouvel occupant se plaigne vous expose à un relogement, à un courrier et à un meuble déjà colonisé. Gardez l’attestation avec le bail suivant : elle répond d’avance à la question que tout candidat finira par poser.',
        ],
      },
      {
        t: 'Séparation : qui emporte le lit, qui garde le canapé ?',
        paras: [
          'La ville comptait 862 familles monoparentales en 2012, 1 203 en 2023. Derrière ce chiffre, il y a des meubles que l’on partage dans une ambiance tendue. Chacun veut finir vite. Or un couple qui se sépare fabrique deux logements à partir d’un seul, avec la même literie d’origine. Si celle-ci était touchée, l’infestation se dédouble sans que personne ne l’ait voulu.',
          'Avant la répartition, accordez-vous sur un unique geste commun : l’inspection de tous les couchages, à deux ou par un tiers. Photographiez, datez, envoyez-vous les images. Ce constat neutre coupe court aux accusations qui surgiront peut-être plus tard. Si des traces apparaissent, traitez **avant** le partage. Une intervention à une adresse coûte moins cher et fatigue moins que deux, menées par des adultes qui ne se parlent plus.',
          'Les enfants, eux, vont continuer à circuler. Prévoyez deux jeux de pyjamas, deux brosses à dents, deux couettes, et laissez le sac du week-end au plus léger. À chaque retour, le contenu part dans la machine. Un message bref entre parents, « rien vu ce mois-ci » ou « bouton suspect au bras », suffit à entretenir la vigilance. Pour savoir ce qu’un bouton révèle ou non, gardez sous la main notre page sur les [piqûres](/blog/piqures-de-punaises-de-lit).',
        ],
      },
      {
        t: 'Ce que l’on essaie d’abord, et ce que cela change pour la suite',
        paras: [
          'Avant d’appeler, on tente quelque chose, c’est humain. Nous ne le reprochons à personne, mais dites-le : chaque essai modifie le terrain. L’aérosol vide la fente visée et remplit les voisines. La poudre blanche répandue sous le lit se soulève au premier pas, irrite la gorge et doit être aspirée avant notre travail. L’huile parfumée embaume la chambre sans gêner grand monde.',
          'Le nettoyeur à vapeur de la cuisine pose un autre problème. Son jet puissant et humide souffle les insectes au lieu de les tuer, et la chaleur retombe vite. Notre appareil délivre une vapeur sèche, à faible débit, que le technicien promène centimètre après centimètre. **La lenteur fait le résultat**, davantage que la puissance affichée sur l’emballage. L’article [insecticide et punaises de lit](/blog/insecticide-punaises-de-lit) détaille aussi le cas des produits du commerce.',
          'Ce qui marche chez vous tient en quatre gestes : laver à 60 °C, congeler à −20 °C pendant 72 heures au moins, aspirer les coutures en jetant le sac dehors, dormir au même endroit. Ils ne suffisent pas à vider une chambre, mais ils réduisent le nombre d’insectes et facilitent tout le reste. Arrêtez les produits dès que vous nous appelez. Nous vous demanderons leur nom et la date de la dernière application.',
        ],
      },
      {
        t: 'Louer une chambre dans son pavillon : cohabiter sans se transmettre l’insecte',
        paras: [
          'Une chambre libérée par un enfant, un étudiant ou un salarié qui l’occupe à la semaine : l’arrangement convient à tout le monde. Il introduit aussi, chaque vendredi, une valise qui part et chaque dimanche une valise qui revient. Aménagez l’espace en conséquence. Un lit sur pieds, un porte-bagages, une corbeille à linge distincte de la vôtre, peu de tapis. La chambre se nettoiera en un quart d’heure.',
          'Parlez-en dès la visite, simplement : « si vous voyez quelque chose dans le lit, dites-le-moi, je m’en occupe ». Un locataire qui sait qu’il ne sera pas mis dehors préviendra plus tôt. Celui qui craint une dispute achètera une bombe en cachette. En tant que bailleur, même d’une seule pièce, vous devez un logement exempt de nuisibles ; la démarche vous revient donc autant qu’à lui de vous informer.',
          'Si l’insecte est là, ne limitez pas le contrôle à la chambre louée. Le couloir, la salle de bains commune et votre propre lit entrent dans le périmètre. Demandez au locataire où il dort le reste de la semaine : l’autre adresse a peut-être besoin de la même attention. Un exterminateur avisé posera la question de lui-même. À défaut, abordez-la, c’est elle qui évite le va-et-vient sans fin.',
        ],
      },
      {
        t: 'L’appartement d’à côté est vide : bonne ou mauvaise nouvelle ?',
        paras: [
          'Avec 436 logements vacants dans la commune, la question se pose dans plus d’une montée. On se dit que personne n’y dort, donc que rien ne peut en venir. L’inverse arrive : privée de dormeur, une punaise affamée se met en route et suit la chaleur et l’air expiré d’une chambre occupée. Le logement vide devient un point de départ vers le vôtre.',
          'Vous ne pouvez pas l’ouvrir, le gestionnaire si. Dans votre courrier, indiquez sa position exacte (même palier, dessus, dessous) et la date du départ de l’ancien occupant si vous la connaissez. Demandez que la visite y passe **le même jour** que chez vous. Cinq minutes suffisent dans des pièces nues : plinthes, prises, emplacement des lits.',
          'Veillez aussi au moment où il se remplira de nouveau. Un signe de bienvenue au nouvel arrivant, un numéro échangé, une phrase sur le contrôle passé dans l’escalier : il inspectera ses meubles avec plus de soin et vous préviendra au besoin. Dans une cité où l’on reste quinze ans, ce premier contact engage la suite. Les autres réflexes du parc social sont réunis dans notre dossier [HLM](/blog/punaises-de-lit-hlm-logement-social).',
        ],
      },
      {
        t: 'Quand tout est fini : retrouver le sommeil et arrêter de chercher',
        paras: [
          'Les insectes sont partis, la vigilance reste. On allume la lumière à trois heures, on retourne l’oreiller, on prend une miette pour une larve. C’est une réaction banale après des nuits hachées. Donnez-lui un cadre : un contrôle par semaine le premier mois, un par mois ensuite, toujours le même jour. Entre deux rendez-vous, on ne cherche pas. Ce qui est inscrit sur le calendrier n’a plus besoin de tourner dans la tête.',
          'Une démangeaison isolée n’annonce pas une rechute. Peau sèche, moustique, lessive nouvelle, les causes ne manquent pas. Fiez-vous au drap clair, pas à la peau. Si une vraie trace apparaît dans une pièce traitée, envoyez-la-nous et la garantie jouera. Si l’angoisse persiste malgré un lit propre depuis des semaines, parlez-en à votre médecin ; mieux dormir fait partie de la guérison. Les délais habituels sont décrits dans [combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).',
          'Reprenez enfin possession de la chambre. Changez la couleur des draps si l’ancienne vous rappelle de mauvais souvenirs, mais gardez-la claire. Remettez une seule chose à la fois : le tapis, puis les coussins, puis les livres. Les enfants suivent le rythme des adultes ; s’ils vous voient recoucher leurs peluches sans hésiter, ils dormiront. Un traitement des punaises de lit se termine vraiment ce soir-là.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Se débarrasser des punaises de lit à Boissy-Saint-Léger : six rendez-vous à noter',
    intro: 'Exemple type : une mère et deux adolescents à la Haie Griselle, un appartement vacant sur le même palier, des taches dans une chambre.',
    etapes: [
      { t: 'Le soir de la découverte', x: 'L’insecte est enfermé dans un sachet. La photo nous arrive avec une précision utile : le logement voisin est inoccupé depuis le printemps.' },
      { t: 'Le lendemain, deux écrits', x: 'Un devis gratuit de notre part, un signalement de la sienne au bailleur. Les deux documents mentionnent le palier.' },
      { t: 'Les jours qui précèdent', x: 'Chaque adolescent s’occupe de sa chambre : linge à 60 °C, dessous de lit vidé, affiches décrochées près de l’oreiller.' },
      { t: 'Le passage n° 1', x: 'Le technicien contrôle les trois chambres et le canapé, traite les foyers au froid et à la vapeur, puis note l’état du mur commun.' },
      { t: 'Le passage n° 2', x: 'Dix à quinze jours se sont écoulés, les œufs restants ont éclos. Même parcours, mêmes points de contrôle, et un avis sur les sacs à rouvrir.' },
      { t: 'Le premier anniversaire', x: 'La garantie d’un an s’achève. Si rien n’est réapparu, il reste une bonne habitude : regarder les coutures à chaque changement de saison.' },
    ],
  },
  choisir: {
    titre: 'Boissy-Saint-Léger : six bonnes raisons de dire oui (ou non) à une entreprise contre les punaises de lit',
    intro: 'Après une mauvaise nuit, on accepterait n’importe quel rendez-vous. Accordez-vous cinq minutes pour passer votre interlocuteur au crible, qu’il s’agisse de notre société de désinsectisation ou d’une autre.',
    criteres: [
      { t: 'Oui, s’il annonce son prix de loin', x: 'Nous le faisons : à partir de **290 € TTC** pour un studio ou un T1, sur devis gratuit au-delà. Rien ne se découvre sur le palier.' },
      { t: 'Oui, s’il s’intéresse à vos essais', x: 'Aérosol, poudre, nettoyeur vapeur : il doit savoir ce qui a été appliqué, où et quand, avant de choisir sa méthode.' },
      { t: 'Oui, s’il a deux dates à vous proposer', x: 'La première pour traiter, la seconde pour les larves nées des œufs. Elles se tiennent à 10 ou 15 jours l’une de l’autre, pour un seul prix.' },
      { t: 'Oui, s’il montre son Certibiocide', x: 'C’est la condition pour appliquer un insecticide professionnel. Demandez-le sans détour, la réponse doit être immédiate.' },
      { t: 'Non, s’il ne regarde que le lit', x: 'Canapé, plinthes, chevet et mur mitoyen font partie de l’inspection. Un traitement des punaises de lit réduit au matelas passe à côté du sujet.' },
      { t: 'Non, si rien n’est écrit', x: 'Sans attestation ni garantie signée, aucun recours. Chez nous, vous recevez les deux, et l’engagement dure un an.' },
    ],
  },
  faq: [
    { q: 'Faut-il conserver l’insecte trouvé dans son lit ?', a: 'Oui, dans un sachet fermé ou collé sous un ruban adhésif transparent. Il permet d’identifier l’espèce avec certitude, bien mieux qu’un bouton sur la peau. Prenez aussi une photo nette du dessus. Vous pourrez la joindre au courrier destiné au bailleur, puis jeter l’insecte une fois l’identification confirmée.' },
    { q: 'Peut-on lire ou travailler sur son lit entre les deux passages ?', a: 'Oui, la chambre reste une chambre, et il est même conseillé d’y dormir normalement. Évitez seulement d’y apporter des coussins ou des plaids venus d’une autre pièce. Gardez le lit écarté du mur et la couette au-dessus du sol. Si un insecticide a été employé, suivez les consignes de réouverture données par le technicien.' },
    { q: 'Un appartement voisin inoccupé peut-il réinfester le mien à Boissy-Saint-Léger ?', a: 'Oui, si des punaises y sont restées après le départ de l’occupant. Sans dormeur, elles cherchent un autre repas et peuvent passer par une gaine ou sous une porte. Signalez ce logement au bailleur ou au syndic et demandez son contrôle. Le technicien examinera de son côté le mur que vous partagez.' },
    { q: 'Un propriétaire peut-il louer un studio meublé avec un vieux matelas ?', a: 'Rien n’empêche de fournir une literie qui a déjà servi, si elle est propre et en bon état, mais le logement doit être exempt de nuisibles. Inspectez-la le jour de l’entrée et inscrivez vos remarques sur l’inventaire. En présence de taches ou d’insectes, écrivez aussitôt au propriétaire, avec des photos datées.' },
    { q: 'Pourquoi ai-je encore des démangeaisons après le traitement ?', a: 'Les anciennes piqûres peuvent gratter plusieurs jours, et la fatigue rend la peau plus sensible. Fiez-vous aux indices dans le lit : point noir récent, mue, insecte. Leur absence sur un drap clair est rassurante. Si de nouveaux boutons apparaissent avec des traces, prévenez-nous. Sans traces, un avis médical sera plus utile qu’un nouveau produit.' },
    { q: 'Que dire à son ex-conjoint quand on découvre des punaises de lit ?', a: 'Les faits, rapidement et sans accusation : la date, la pièce, une photo. Demandez-lui d’inspecter le lit des enfants et le canapé le soir même. L’origine importe peu à ce stade. Si les deux logements sont touchés, faites établir deux devis et choisissez des dates proches, afin que les sacs du week-end ne relancent pas l’infestation.' },
  ],
}
export default plus
