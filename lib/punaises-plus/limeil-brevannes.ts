import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94044',
  signes: {
    titre: 'Limeil-Brévannes : apprendre à voir les punaises de lit avant qu’elles ne se multiplient',
    intro: 'Une chambre se lit comme une page : de gauche à droite, de haut en bas, sans sauter de ligne. Prévoyez un quart d’heure, une lampe et un ruban adhésif transparent pour capturer ce que vous trouvez.',
    items: [
      'Un insecte plat et cuivré, qui se laisse coller au ruban adhésif sans s’envoler. Dans un placard intégré aux **Temps Durables**, examinez le rail de la porte coulissante la plus proche du lit.',
      'Pâles comme un grain de sésame, elles suivent les coutures. Dans un lit mezzanine, regardez sous le garde-corps, là où l’enfant pose la main.',
      'Un semis de points ivoire, dans la rainure d’une lame ou au creux d’une étiquette. Ils résistent à l’ongle, c’est à cela qu’on les reconnaît.',
      'On dirait des traits de stylo oublié dans la literie. Près du quartier **Saint-Martin** comme ailleurs, contrôlez la face cachée de la table de nuit.',
      'Des boutons qui apparaissent sur un seul membre de la famille n’innocentent pas les autres lits. Comparez les nuits passées à la maison et celles passées dehors.',
      'Taches, mues, insectes de plusieurs tailles : la colonie se reproduit sur place. Ne passez pas l’aspirateur avant d’avoir pris deux photos, l’une large, l’autre serrée.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Limeil-Brévannes : dix données pour situer votre logement',
    intro: 'La commune a gagné des milliers d’habitants en une dizaine d’années. Qui dit croissance dit déménagements, meubles en transit, voisins que l’on ne connaît pas encore. Le recensement permet de mettre des ordres de grandeur sur ces impressions.',
    lignes: [
      { i: 'Logements bâtis de 2006 à 2020', v: '3 739, soit 36,0 %', x: 'Plus d’un sur trois. Les cachettes se trouvent dans les placards, les rails et les meubles en kit plutôt que dans les murs.' },
      { i: 'Ensemble des logements', v: '11 346, contre 8 668 en 2012', x: 'Une ville entière de cartons a été déballée entre ces deux dates, avec la literie de l’adresse précédente.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '1 370, soit 13,2 %', x: 'Ils ont encore des paquets fermés à la cave. C’est là qu’un oubli peut se réveiller.' },
      { i: 'Appartements', v: '8 290, soit 73,1 %', x: 'Leur part a progressé depuis 2012, où elle était de 66,3 %. Le réflexe d’appeler le voisin gagne donc du terrain.' },
      { i: 'Habitants de moins de 15 ans', v: '6 320, soit 23,1 %', x: 'Soirées pyjama, colonies, lits à étage : les occasions d’emprunter un couchage ne manquent pas.' },
      { i: 'Couples avec enfants', v: '3 411 ménages, soit 32,4 %', x: 'Un traitement y concerne plusieurs chambres, avec des horaires d’école à respecter.' },
      { i: 'Ancienneté moyenne des locataires', v: '8,9 ans', x: 'Au moment de rendre les clés, mieux vaut pouvoir produire une attestation que laisser planer un doute.' },
      { i: 'Logements vacants', v: '808, contre 638 en 2012', x: 'Une chambre vide depuis l’été n’a pas été assainie par le silence. Elle se contrôle comme les autres.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 40 places', x: 'Seul hébergement collectif de ce type recensé ici ; les séjours y durent parfois plusieurs semaines.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'Aucun', x: 'Les visiteurs logent donc chez leurs proches, sur un lit d’appoint sorti pour l’occasion.' },
    ],
    note: 'Chiffres du logement : recensement de 2023. Hébergements touristiques : situation au 1er janvier 2026. L’Insee ne tient aucun compte des infestations, et nous n’en déduisons aucun.',
  },
  logements: {
    titre: 'Votre adresse à Limeil-Brévannes, votre plan contre les punaises de lit',
    intro: 'Plutôt qu’un protocole unique, voici six réponses. Elles dépendent des matériaux, des dormeurs et de ce qui est entré récemment dans le logement.',
    lignes: [
      { l: 'Trois-pièces aux Temps Durables', risque: 'Rails de placard, sommiers en kit, canapé', methode: '**Neige carbonique** sur les meubles, vapeur dans les rails', preparer: 'Vider le bas des placards coulissants' },
      { l: 'Chambre partagée avec lits à étage', risque: 'Échelle, lattes, barrière, coffre à jouets', methode: 'Froid sur les matelas, **vapeur sèche** dans les assemblages', preparer: 'Isoler les peluches en sacs, décrocher les tissus' },
      { l: 'Appartement en résidence à Saint-Martin', risque: 'Cloisons mitoyennes, gaine, literie', methode: 'Protocole **mixte**, contrôle conseillé des appartements voisins', preparer: 'Envoyer un courrier daté au bailleur' },
      { l: 'Pavillon du vieux Limeil', risque: 'Chambres, combles, convertible du salon', methode: 'Recherche niveau par niveau, froid puis vapeur', preparer: 'Lister les nuits passées ailleurs ces deux derniers mois' },
      { l: 'Logement d’un parent âgé près de l’hôpital', risque: 'Fauteuil, lit, plaid, tapis de descente', methode: 'Traitement au froid, sans produit sur le couchage', preparer: 'Dégager un chemin entre la porte et le lit' },
      { l: 'Logement meublé loué au mois', risque: 'Sommier, rideaux, housse de canapé', methode: 'Intervention entre deux séjours, attestation datée', preparer: 'Bloquer le calendrier de réservation' },
    ],
    fin: 'Un traitement des punaises de lit se prépare mieux quand le terrain est décrit. Envoyez-nous la ligne et une photo, cela suffit pour démarrer. Les repères de prix sont expliqués sur la page [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Limeil-Brévannes : le guide d’une ville qui emménage encore',
    intro: 'Garde-meuble, soirée pyjama, état des lieux de sortie, visite à l’hôpital : voici les moments où un insecte change d’adresse, et la manière de l’en empêcher sans vivre dans l’inquiétude.',
    blocs: [
      {
        t: 'Entre deux logements : le box, la cave et le camion',
        paras: [
          'La livraison d’un appartement glisse de deux mois, et le mobilier part en garde-meuble. Votre matelas y côtoie, à travers une cloison de tôle, ceux d’inconnus. L’insecte n’y trouve pas de dormeur, mais il sait attendre. Préférez une housse complète pour chaque couchage, fermée au ruban adhésif large, avec la date et la mention « contrôlé le… ». Un meuble rembourré ne devrait **jamais** être stocké nu.',
          'La cave de l’immeuble pose un problème voisin. On y descend le lit trop grand, le fauteuil que l’on hésite à donner, trois cartons « à trier ». Le jour où l’on se décide, tout remonte d’un coup dans la chambre. Faites passer chaque objet par une étape intermédiaire : palier éclairé, inspection des coutures et des vis, coup d’aspirateur, puis entrée.',
          'Pour le trajet lui-même, demandez au loueur ou aux amis qui prêtent le camion ce qu’il a transporté la veille. Une couverture de déménagement a tout d’un lit de fortune : épaisse, repliée, rarement lavée. Apportez les vôtres ou des draps usagés que vous passerez en machine à 60 °C le soir. Et gardez dans votre voiture, dans un sac à part, de quoi dormir la première nuit. Vous n’ouvrirez ainsi les cartons qu’à la lumière du jour.',
        ],
      },
      {
        t: 'Soirée pyjama, lits à étage : la vie nocturne des moins de quinze ans',
        paras: [
          'Près d’un habitant sur quatre a moins de quinze ans. Ces jeunes Brévannais s’invitent, s’échangent des oreillers, dorment tête-bêche sur des matelas de camping. Interdire serait triste et vain. Fournissez plutôt le nécessaire : l’enfant reçu dort dans **vos** draps, sur votre matelas d’appoint, et son sac reste dans l’entrée. Au retour, le pyjama file au lave-linge sans passer par le lit.',
          'Le lit mezzanine complique la surveillance, parce que personne ne monte là-haut. Grimpez-y une fois par mois. Vérifiez l’angle contre le mur, le dessous du matelas, les capuchons de plastique qui cachent les vis. Des autocollants et des photos recouvrent le montant ? Décollez-en un près de l’oreiller et regardez derrière. Pour le lit du bas, la zone à éclairer se trouve juste au-dessus du dormeur : ce sont les lattes de l’étage.',
          'Comment annoncer une infestation à un parent dont l’enfant a dormi chez vous ? Par un appel, dès que l’insecte est identifié, en donnant la date de la nuit concernée. Proposez votre photo pour comparer. Il inspectera un matelas au lieu d’en découvrir trois au printemps. Et si votre tout-petit partage la pièce, notre fiche [bébé et punaises de lit](/blog/punaises-de-lit-bebe) complète ces conseils.',
        ],
      },
      {
        t: 'Rendre les clés : l’état des lieux de sortie sans mauvaise surprise',
        paras: [
          'Les locataires de la commune sont dans leur logement depuis 8,9 ans en moyenne. Un jour, l’un d’eux s’en va. S’il a connu un épisode de punaises pendant son bail, il redoute la question du propriétaire. Il a tort de la craindre lorsqu’il a tout gardé : signalement écrit, devis, attestation, date du second passage. Ces pages racontent une affaire réglée. Leur absence, elle, ouvre la porte aux suppositions.',
          'Avant de partir, inspectez **votre propre chambre** comme le ferait un inconnu. Déplacez le lit, nettoyez les plinthes, photographiez les murs nus. Si des taches subsistent d’une infestation ancienne, dites-le et montrez l’attestation. Repeindre dessus sans rien dire serait maladroit : le prochain occupant pourrait croire à une présence récente et vous le reprocher.',
          'Et si vous découvrez l’insecte en démontant le sommier, à dix jours du départ ? Prévenez aussitôt le bailleur et appelez-nous. Le premier passage peut avoir lieu avant la remise des clés, le second dans le logement vide, avec l’accord du propriétaire. Votre mobilier est traité avec le reste. Vous partez serein, et le nouveau logement ne reçoit pas de passagers. Notre [liste de préparation](/blog/preparer-logement-traitement-punaises-de-lit) se combine bien avec un déménagement.',
        ],
      },
      {
        t: 'Visiter un proche à l’hôpital, puis rentrer chez soi',
        paras: [
          'L’hôpital Émile-Roux, spécialisé en gériatrie, fait partie du paysage brévannais. Une visite de deux heures sur une chaise présente peu de risques. Ce qui voyage, c’est le linge : robes de chambre, gilet, plaid apporté de la maison, tout ce que la famille lave et rapporte chaque semaine. Prenez un sac à fermeture, réservé à ces allers-retours, et lavez-le lui aussi.',
          'Au retour à domicile du parent, la chambre a été fermée des semaines. Aérez, changez les draps, puis regardez le matelas et le fauteuil avant son arrivée. Il est plus commode de découvrir un problème dans une pièce vide que le soir où une personne fatiguée veut se coucher. S’il faut un lit médicalisé, demandez qu’il soit **nettoyé et contrôlé** avant livraison ; la question est normale, un professionnel s’y attend.',
          'Quand la peau du patient est marquée, ne concluez pas trop vite. L’âge, un médicament, un frottement peuvent en être la cause, et seul un soignant peut se prononcer. Votre rôle se limite au lit : cherchez les points noirs, prenez une photo, transmettez. Dans le doute entre deux affections qui grattent, l’article [gale ou punaises de lit](/blog/gale-ou-punaises-de-lit-difference) permet de poser les bonnes questions au médecin.',
        ],
      },
      {
        t: 'Immeuble récent : trois endroits où l’on ne pense pas à regarder',
        paras: [
          'Premier endroit, le placard coulissant. Son rail bas récolte poussière et miettes de laine, à l’abri de la lumière, parfois à un mètre de l’oreiller. Passez-y une vieille brosse à dents, puis examinez ce qu’elle ramène. Deuxième endroit, la barre de seuil entre la chambre et le couloir : une simple plaque de métal, avec un vide dessous, sur le trajet exact d’un insecte qui change de pièce.',
          'Troisième endroit, l’arrière du radiateur et le passage de ses tuyaux dans le sol. Une collerette de plastique masque un trou plus large que le tube. Soulevez-la avec l’ongle. Dans un bâtiment livré après 2006, ces détails sont les principaux refuges du bâti ; le reste se joue dans le mobilier. D’où une bonne nouvelle : **la recherche est plus courte** que dans une maison à planchers.',
          'Que faire si quelque chose bouge, avant même de parler de traitement des punaises de lit ? Ne sortez pas la bombe, refermez, photographiez. La neige carbonique convient à ces intérieurs parce qu’elle ne tache ni le stratifié ni la peinture mate. Pour les rails et les seuils, la vapeur sèche prend le relais. Notre page sur la [cryogénie](/services/cryogenie-punaises-de-lit) explique ce que le froid atteint, et ce qu’il n’atteint pas sans un second passage.',
        ],
      },
      {
        t: 'Pavillon du plateau, lisière de forêt : la fausse alerte d’automne',
        paras: [
          'Chaque automne, des punaises vertes ou brunes se posent sur les façades du vieux Limeil et finissent sur un rideau. Elles volent, sentent fort quand on les écrase et ne piquent pas les dormeurs. Leur nom crée la panique. Un coup d’œil suffit : la punaise des bois a la forme d’un écusson et de vraies ailes ; celle des lits est ovale, plate, et ne décolle jamais.',
          'Le pavillon a cependant ses vraies occasions d’infestation. Un séjour chez des amis, un matelas prêté pour les vacances, une chambre louée à un étudiant. Inscrivez sur le calendrier familial les nuits passées ailleurs ; en cas de piqûre, vous saurez à quelle date remonter. Comptez un mois environ, à température de chambre, pour qu’un œuf donne un adulte. Une alerte en novembre renvoie donc à octobre, ou à l’été si la colonie est déjà fournie.',
          'Identifiez avant d’agir, voilà tout l’enjeu. Un exterminateur consciencieux refusera de traiter une maison pour des punaises des bois. Envoyez l’image, ailes et dos visibles, et nous vous répondrons franchement. Le guide [punaises des bois dans la maison](/blog/punaises-des-bois-maison) indique comment les reconduire dehors avec un verre et une feuille de papier.',
        ],
      },
      {
        t: 'Quarante places au mois : vivre dans un meublé de passage',
        paras: [
          'La résidence de tourisme de la commune propose 40 places, et un particulier peut aussi louer un meublé à la semaine ou au mois. Pour un salarié en mission, ce logement devient un chez-soi provisoire. Consacrez-lui un vrai contrôle le premier soir : sommier, canapé, rideaux. Demandez une housse de matelas si elle manque. Signalez tout de suite ce qui vous paraît douteux, avant d’avoir rempli l’armoire.',
          'Du côté du loueur, un inventaire des textiles aide autant qu’un inventaire de la vaisselle. Deux jeux de draps clairs, une couette lavable à 60 °C, un canapé dont la housse s’enlève : ces choix rendent chaque départ facile à vérifier. En cas de signalement, suspendez les arrivées le temps des deux passages. Les plateformes et les locataires réclament une preuve écrite ; notre attestation porte la date et l’adresse. D’autres conseils figurent dans [punaises de lit et location courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree).',
          'Le départ compte autant que l’arrivée. Avant de quitter un meublé, secouez les vêtements au-dessus de la baignoire, vérifiez les poches de la valise et laissez un mot si vous avez remarqué quelque chose. Personne ne vous en tiendra rigueur, et le suivant dormira mieux. Une fois rentré, lavez tout à 60 °C, même ce que vous n’avez pas porté : une chemise restée pliée au fond d’une commode a dormi près du lit elle aussi.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'De l’alerte à la garantie : un traitement des punaises de lit à Limeil-Brévannes',
    intro: 'Situation type : une famille installée depuis dix-huit mois dans un immeuble récent. Deux enfants dorment dans des lits à étage, et la grande se gratte.',
    etapes: [
      { t: 'Le ruban adhésif', x: 'Le père a collé un insecte trouvé sur l’échelle. La photo part sur WhatsApp, avec une vue de la chambre et l’âge des enfants.' },
      { t: 'La réponse écrite', x: 'Nous confirmons l’espèce, expliquons la méthode retenue près des enfants et transmettons un devis. La famille informe aussi la gestion de l’immeuble.' },
      { t: 'Mercredi, on trie', x: 'Les peluches se répartissent entre la machine et le congélateur. Le coffre à jouets est vidé sur place, jamais dans le salon.' },
      { t: 'Le premier passage', x: 'Matelas au froid, barreaux et vis à la vapeur, puis les rails du placard et la chambre des parents. Les enfants dorment le soir dans leur lit, sauf avis contraire du technicien.' },
      { t: 'Le deuxième passage', x: 'Prévu 10 à 15 jours après, il vise ce qui a éclos depuis. Les capuchons des vis sont rouverts un par un.' },
      { t: 'Les douze mois de garantie', x: 'Une vérification mensuelle, à deux, avec la grande comme assistante. Si l’insecte réapparaît dans une pièce traitée, nous revenons.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit : les six exigences à poser avant de signer à Limeil-Brévannes',
    intro: 'Vous n’avez pas besoin d’être expert pour juger un professionnel. Il suffit d’écouter ce qu’il promet et de vérifier ce qu’il écrit.',
    criteres: [
      { t: 'Qu’il identifie avant de vendre', x: 'Punaise des bois, puce, anthrène : une société de désinsectisation sérieuse commence par une photo et renonce s’il n’y a rien à traiter.' },
      { t: 'Qu’il chiffre sans se déplacer', x: 'Le devis est gratuit chez nous. Un studio ou un T1 commence à **290 € TTC**, et le montant est connu avant la visite.' },
      { t: 'Qu’il connaisse le cycle de l’insecte', x: 'Demandez pourquoi il revient. S’il parle d’œufs et d’éclosion en 7 à 15 jours, la conversation est bien engagée. Nos deux passages sont compris.' },
      { t: 'Qu’il ait le bon certificat', x: 'Certibiocide au nom du technicien, valable au jour du rendez-vous. Cela concerne tout insecticide professionnel.' },
      { t: 'Qu’il explique ce qui se passe après', x: 'Peut-on dormir dans la chambre ? Quand refaire le ménage ? Après un traitement des punaises de lit, ces consignes doivent vous être données avant le départ du véhicule.' },
      { t: 'Qu’il signe sa garantie', x: 'Un an, pièces traitées, conditions lisibles. Avec l’attestation, ce papier vous suivra jusqu’à votre prochain logement.' },
    ],
  },
  faq: [
    { q: 'Un garde-meuble peut-il transmettre des punaises de lit ?', a: 'Oui, si des meubles infestés s’y trouvent près des vôtres, même si le cas reste limité par l’absence de dormeurs. Protégez matelas, sommier et canapé dans des housses fermées avant le dépôt. À la sortie, inspectez-les sur le palier ou dehors. N’installez rien directement dans la chambre, surtout après plusieurs mois de stockage.' },
    { q: 'Faut-il prévenir les parents des copains après une soirée pyjama ?', a: 'Oui, dès que l’insecte est identifié. Donnez la date de la nuit passée chez vous et proposez une photo pour les aider à comparer. Ils laveront le pyjama à 60 °C et regarderont le matelas de leur enfant. Un simple doute, sans trace dans la literie, n’appelle pas encore un message à toute la classe.' },
    { q: 'Mon propriétaire peut-il retenir ma caution à cause des punaises ?', a: 'Pas sur la seule présence de l’insecte : elle ne prouve pas une faute du locataire, et une retenue doit s’appuyer sur des justificatifs. Conservez votre signalement, le devis et l’attestation du traitement. Le 0806 706 806 renseigne les occupants sur leurs droits. Lors de l’état des lieux, faites noter les pièces contrôlées et la date de la dernière intervention.' },
    { q: 'Comment inspecter un lit mezzanine à Limeil-Brévannes ou ailleurs ?', a: 'Commencez par le matelas, puis descendez : angle contre le mur, lattes, garde-corps, échelle, capuchons de vis. Une lampe frontale libère les mains et évite de basculer. Inspectez aussi le mur derrière les affiches. Le lit du dessous se contrôle allongé, en regardant vers le haut. Terminez par le bureau ou le canapé placé sous la structure.' },
    { q: 'Que faire si l’on trouve une punaise à quelques jours d’un déménagement ?', a: 'Suspendez le démontage des meubles, prenez une photo et appelez-nous en urgence. Le mieux est de traiter avant le départ, puis d’assurer le second passage à l’adresse convenue avec vous et le propriétaire. Signalez la situation aux déménageurs. Emmener une literie non traitée obligerait à recommencer dans le nouveau logement.' },
    { q: 'Les punaises de lit peuvent-elles s’installer dans un placard coulissant ?', a: 'Oui, si le placard se trouve près du lit. Le rail du bas, les roulettes et l’angle du caisson leur offrent des creux sombres. Aspirez le rail avec un embout fin, regardez à la lampe et photographiez tout point noir. Lors du traitement, la vapeur sèche suit cette rainure tandis que la literie est prise en charge au froid.' },
  ],
}
export default plus
