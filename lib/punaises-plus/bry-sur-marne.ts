import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94015',
  signes: {
    titre: 'Bry-sur-Marne : la chasse aux punaises de lit commence par ces six détails',
    intro: 'Un beau lit ancien cache mieux qu’un lit moderne, une maison soignée n’est pas mieux protégée qu’une autre. Avant de démonter quoi que ce soit, promenez une lampe sur ces points et comparez avec les photos.',
    items: [
      'Aplatie, elle passe là où glisse une feuille de carton. Dans une maison de la **Grande Rue**, examinez la jonction entre le montant et la traverse d’un lit à l’ancienne.',
      'Elles deviennent adultes après cinq mues. Leurs peaux légères s’accumulent au fond d’un tiroir de commode ou dans le passepoil d’un fauteuil de chambre.',
      'Pondus un par un, puis regroupés, ils se voient mieux sur du bois foncé. Vérifiez l’arrière de la tête de lit avec un miroir de poche.',
      'À **Beau Site** comme à **Bry Pasteur**, cherchez-les sur le mur mitoyen, juste au-dessus de la plinthe. Sur un tissu, elles traversent et marquent aussi l’envers.',
      'Trois personnes dans la même chambre, une seule marquée : c’est courant. Gardez une photo quotidienne de la peau pour repérer la répétition.',
      'Il peut se former derrière un cadre, dans une horloge de chevet, sous une moulure. Une odeur lourde et sucrée se dégage quand la colonie est importante.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Bry-sur-Marne : portrait chiffré des maisons et des résidences',
    intro: 'Des propriétaires installés, de grands logements, et pourtant une part croissante de locataires et de studios. Bry change par petites touches. Ces neuf valeurs permettent de comprendre comment une infestation peut s’y déclarer et y rester discrète.',
    lignes: [
      { i: 'Propriétaires', v: '4 910 ménages, soit 63,9 %', x: 'Deux tiers des foyers ou presque choisissent eux-mêmes leur entreprise et peuvent fixer un rendez-vous sans autorisation.' },
      { i: 'Logements de cinq pièces ou plus', v: '2 274, soit 29,6 %', x: 'La taille la plus représentée. Bureau, chambre d’amis, salle de jeux : le nombre réel de couchages surprend.' },
      { i: 'Appartements', v: '5 193, soit 63,3 %', x: 'Ils dominent dans une ville que l’on imagine pavillonnaire. Le syndic y joue un rôle central.' },
      { i: 'Logements bâtis de 1971 à 1990', v: '2 697, soit 36,0 %', x: 'Plus d’un sur trois. Les gaines et les doublages de cette génération se contrôlent à la lampe, trappe par trappe.' },
      { i: 'Logements bâtis avant 1919', v: '315, soit 4,2 %', x: 'Une poignée d’adresses où les planchers et les moulures doublent le temps d’inspection.' },
      { i: 'Locataires', v: '2 631 ménages, contre 1 898 en 2012', x: 'Leur ancienneté moyenne est de 8,6 ans. À chaque relocation, un contrôle à vide se glisse facilement.' },
      { i: 'Logements d’une pièce', v: '707, contre 517 en 2012', x: 'Des petites surfaces rapides à traiter, à condition de ne pas oublier la mezzanine ou le canapé.' },
      { i: 'Habitants de 15 à 24 ans', v: '2 576, soit 13,9 %', x: 'Études, stages, premiers voyages sans les parents : leurs bagages rentrent le dimanche soir.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 47 chambres', x: 'Une petite capacité, facile à surveiller si chaque chambre dispose de sa fiche de contrôle.' },
    ],
    note: 'Origine des chiffres : recensement de 2023, complété par le parc hôtelier de janvier 2026. Le traitement des punaises de lit, lui, se décide sur des traces, pas sur des moyennes. Ils racontent la manière d’habiter Bry, sans préjuger du nombre de logements touchés.',
  },
  logements: {
    titre: 'Bry-sur-Marne, du quai au plateau : quel traitement contre les punaises de lit ?',
    intro: 'La pente relie des univers très différents. Pour chacun, une zone à surveiller, un outil principal et un service que vous pouvez nous rendre avant la visite.',
    lignes: [
      { l: 'Maison à niveaux des quais de Marne', risque: 'Chambre principale, escalier, pièces sous le toit', methode: '**Froid** sur chaque literie touchée, vapeur sur les marches', preparer: 'Dessiner un plan simple avec les lits' },
      { l: 'Maison ancienne de la Grande Rue', risque: 'Lit d’époque, parquet, moulures', methode: '**Vapeur sèche** dans les assemblages, sans démontage forcé', preparer: 'Photographier le lit avant toute manipulation' },
      { l: 'Appartement à Site et Parc ou à Beau Site', risque: 'Gaine, mur mitoyen, canapé', methode: 'Protocole **mixte**, information du syndic', preparer: 'Rechercher si l’immeuble a déjà été traité' },
      { l: 'Pavillon de la Garenne ou de la Pépinière', risque: 'Chambres d’enfants, sous-sol aménagé', methode: 'Neige carbonique, contrôle de tous les couchages d’appoint', preparer: 'Sortir les coussins du sous-sol pour les laver' },
      { l: 'Studio près de l’hôtel de ville', risque: 'Convertible, placard, conduit commun', methode: 'Froid et vapeur, deux passages compris', preparer: 'Libérer un accès au conduit et aux prises' },
      { l: 'Chambre de bébé en préparation', risque: 'Berceau prêté, matelas à langer, fauteuil', methode: 'Traitement sans produit, avant l’arrivée de l’enfant', preparer: 'Laisser la pièce vide jusqu’au contrôle' },
    ],
    fin: 'Vous reconnaissez deux situations ? Rien d’étonnant dans une maison familiale. Un seul devis les réunira, avec le détail de chaque pièce ; la page des [prix](/tarifs/punaises-de-lit) en donne les principes.',
  },
  guide: {
    titre: 'Vivre à Bry-sur-Marne et tenir les punaises de lit à distance : sept scènes de la vie d’une maison',
    intro: 'Une naissance, un héritage, une fuite d’eau, un week-end à la campagne. À chaque fois, un objet ou un dormeur change de place. Voici comment garder la main.',
    blocs: [
      {
        t: 'Deux maisons, un seul coffre de voiture',
        paras: [
          'Vendredi soir, la famille charge les couettes, le sac du chien et les cartables, direction la maison de campagne. Dimanche, tout revient. Pendant l’été, la seconde maison est prêtée à des amis, puis à une cousine. Quand une punaise s’y installe, elle finit par faire le voyage retour, bien au chaud dans une housse de couette. Le lien entre les deux adresses, c’est le linge.',
          'Rendez chaque maison autonome. Des couettes sur place, des oreillers sur place, un tiroir de pyjamas pour chacun. Le coffre ne transporte alors plus que des courses et des livres. À l’arrivée, avant d’allumer le chauffage, faites un **tour des lits** : draps rabattus, lampe sur les coutures, regard sur le mur. Dans une chambre fermée depuis Pâques, les traces anciennes sautent aux yeux si le matelas porte une housse blanche.',
          'Un prêt à des amis s’accompagne d’un mot aimable posé sur la table : « laissez les draps en tas dans la salle d’eau, et dites-nous si quelque chose vous a gênés ». Vous serez surpris de ce que l’on vous confie. Si une trace apparaît là-bas, contrôlez aussi vos lits à Bry, même sans piqûre. Et pour les locations de vacances, notre article sur la [location courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree) sert aux hôtes comme aux voyageurs.',
        ],
      },
      {
        t: 'Préparer la chambre du bébé avec des meubles prêtés',
        paras: [
          'Une naissance déclenche une chaîne de générosité. Le berceau de la voisine, la table à langer d’une collègue, le fauteuil d’allaitement d’une sœur arrivent en quelques jours dans la même pièce. Tous ont vécu dans une chambre, tout près d’un dormeur. Inspectez-les **avant de les monter à l’étage**, un par un, sur un drap clair étendu dans l’entrée ou sur la terrasse.',
          'Le bois se démonte et s’essuie. Le matelas du berceau s’achète neuf, c’est aussi une question d’hygiène et de maintien. Le fauteuil réclame plus d’attention à cause de sa mousse et de ses plis ; si un doute subsiste, laissez-le au garage sous une housse. Bodies et gigoteuses de seconde main passent en machine à 60 °C, puis rejoignent des boîtes à couvercle plutôt qu’une commode dont on ignore le passé.',
          'Et si l’insecte est découvert après la naissance ? Pas de panique, pas de spray. Éloignez le lit du mur, lavez le linge, écrivez-nous en précisant l’âge de l’enfant. Nous classons ces appels en **urgence** et travaillons sans insecticide autour du berceau. Les parents qui se lèvent toutes les trois heures ont assez de fatigue pour ne pas y ajouter la peur ; notre page [bébé et punaises](/blog/punaises-de-lit-bebe) répond aux questions qui viennent la nuit.',
        ],
      },
      {
        t: 'Le lit de famille en noyer : le démonter, le comprendre, le garder',
        paras: [
          'Un lit ancien tient par des tenons, de longues vis et des crochets de métal. Chaque assemblage ménage un creux protégé de la lumière et du plumeau. C’est un meuble robuste et un abri remarquable. Son propriétaire hésite entre deux extrêmes, tout brûler ou ne rien dire. Il existe un chemin raisonnable, qui commence par une série de photos prises avant de toucher au moindre crochet.',
          'Dégagez la literie, puis éclairez les quatre angles. Numérotez les pièces au ruban de masquage si vous devez les séparer, et posez-les **dans la chambre même**, sur un drap. Une planche transportée au grenier emporterait ses occupants. Le technicien passe la vapeur sèche dans les mortaises, sans détremper le bois ni soulever la cire. Il s’occupe ensuite du sommier et du matelas au froid ; la [cryogénie sur sommier](/blog/cryogenie-punaises-de-lit-sommier) fait l’objet d’un article illustré.',
          'Remontez le lit en décalant légèrement la tête par rapport au mur. Cinq minutes de contrôle à chaque changement de draps suffiront à le surveiller. Si le bois présente des galeries anciennes ou des fentes larges, un ébéniste pourra les combler après la fin du second passage. On garde ainsi un meuble qui a vu passer quatre générations. Des techniques proches sont décrites dans notre récit sur une [tête de lit traitée au froid](/blog/cryogenie-tete-de-lit-punaises-de-lit-paris-16).',
        ],
      },
      {
        t: 'Acheter un lit que l’on pourra surveiller',
        paras: [
          'On choisit un lit pour son allure, sa fermeté, son rangement. Ajoutez un critère : pourrez-vous en voir le dessous sans déplacer une armoire ? Les modèles pleins, capitonnés, posés au sol, avec coffre et tiroirs, sont confortables et difficiles à contrôler. Un cadre simple sur quatre pieds, des lattes amovibles, une tête de lit séparée se vérifient en trois minutes.',
          'La couleur du linge compte aussi. Un drap blanc ou gris clair révèle un point de la taille d’une tête d’épingle ; un motif fleuri ou un bleu marine l’absorbe. Même remarque pour la housse de matelas. Préférez un modèle intégral, à fermeture fine, plutôt qu’une simple alèse. Il ne repousse pas l’insecte, mais il lui ôte les coutures où il aime se loger. Ce sera **votre tableau de bord**.',
          'Réfléchissez enfin à ce qui entoure le lit. Une étagère au ras de l’oreiller, une guirlande, trois coussins décoratifs, un panier de magazines : chaque ajout multiplie les surfaces à regarder. Sans vivre dans une cellule de moine, on peut garder un espace vide de la largeur d’une main autour du sommier. Le jour où un traitement des punaises de lit devient nécessaire, cette sobriété se traduit directement en temps gagné.',
        ],
      },
      {
        t: 'Site et Parc, Beau Site, Bry Pasteur : la mémoire de l’immeuble',
        paras: [
          'Dans une résidence, les habitants changent, le syndic change, les archives se perdent. Imaginons un appartement traité au troisième étage ; deux ans plus tard, celui du quatrième se plaint et personne ne fait le lien. Un document d’une page suffit pourtant : date, étage, orientation, mur concerné, méthode, nombre de passages. Sans nom, pour respecter chacun.',
          'Proposez au conseil syndical de tenir ce registre et d’y annexer les attestations. À la troisième ligne, une tendance se dessine : toujours la même colonne, ou toujours après la relocation du même studio. Le syndic peut alors commander un contrôle **au bon endroit** au lieu d’affoler tout le monde. Un exterminateur qui dispose de ces repères gagne une visite entière.',
          'Quand vous êtes touché, commencez par demander si un épisode a déjà été signalé. La réponse oriente l’inspection vers une origine extérieure ou vers le voisinage. Joignez ensuite votre propre fiche au registre. C’est un petit service rendu à ceux qui occuperont l’appartement après vous. Les autres nuisibles de l’immeuble, notamment les [cafards](/cafards/bry-sur-marne), méritent d’y figurer dans une colonne séparée, car ils empruntent les mêmes gaines.',
        ],
      },
      {
        t: 'Une fuite d’eau, trois semaines chez les beaux-parents',
        paras: [
          'Le plafond de la chambre a cédé, l’assurance organise les réparations, la famille se disperse. Les uns dorment chez les beaux-parents, les autres à l’hôtel, le mobilier part sous bâche dans le salon. Personne ne pense aux insectes, à juste titre. Mais trois semaines hors de chez soi, sur des couchages improvisés, réunissent les conditions d’un apport : nuits ailleurs, sacs ouverts, linge entassé.',
          'Organisez un sas. Une pièce du logement, la cuisine ou l’entrée, reçoit tous les bagages du retour. On y trie le linge pour la machine à 60 °C, on y vide les valises, on y laisse les couvertures prêtées avant de les rendre. Rien n’entre dans les chambres refaites à neuf avant ce passage. Les meubles stockés sous bâche se regardent aussi, coutures et dessous, avant de reprendre leur place.',
          'Si vous aviez déjà des punaises au moment du sinistre, dites-le à l’artisan et à celui qui vous héberge. Le secret coûterait cher à tout le monde. Demandez-nous un rendez-vous dès que la pièce est sèche, avant la peinture : les plinthes sont encore déposées, les fentes ouvertes, et **le travail y est plus précis**. Pour une société de désinsectisation, des murs encore ouverts sont une occasion rare de traiter en profondeur.',
        ],
      },
      {
        t: 'Faire venir un technicien sans l’annoncer à toute la rue',
        paras: [
          'Dans une rue de pavillons, une camionnette se remarque. Dites-nous simplement que vous souhaitez un véhicule discret, nous en tiendrons compte. Choisissez aussi votre horaire : le soir ou le samedi, sans supplément, vos voisins ont autre chose à regarder. L’intervention par le froid produit un souffle, pas d’odeur. Personne ne devinera ce qui se passe à l’étage.',
          'La discrétion a toutefois sa limite. Prévenez ceux qui ont dormi chez vous récemment et ceux dont le mur touche le vôtre, avec des mots simples. Se taire les exposerait et vous exposerait en retour. Aux enfants, demandez de ne pas inventer d’histoire à l’école, sans leur imposer un secret pesant : « on nettoie la chambre » suffit. Une fois les deux passages effectués, l’attestation vous permet de clore le sujet, papier en main, avec qui de droit.',
          'Le jour venu, préparez la maison comme pour un artisan : un accès dégagé, une prise libre à chaque étage, les animaux dans une pièce fermée. Restez au début de la visite pour montrer les lits, puis vaquez à vos occupations. Le technicien vous rappelle avant de partir et refait le tour avec vous, chambre après chambre. Demandez-lui de vous désigner les deux ou trois endroits à surveiller. Un traitement des punaises de lit réussi laisse derrière lui une maison rangée et des consignes que l’on retient sans les écrire. Vos voisins, eux, auront vu passer quelqu’un avec une mallette, comme il en vient chaque semaine pour une chaudière ou un robinet.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'À Bry-sur-Marne, comment se traite une maison touchée par les punaises de lit ?',
    intro: 'Imaginons une maison des coteaux. Un lit ancien vient d’arriver d’un héritage, installé dans la chambre d’amis. Un mois plus tard, des boutons apparaissent.',
    etapes: [
      { t: 'On relie les faits', x: 'Une nuit dans la chambre d’amis, des marques le lendemain. La propriétaire éclaire le cadre du lit et photographie une rangée de points.' },
      { t: 'On fixe le cadre', x: 'Nous demandons d’où vient le meuble et qui a dormi où. Le devis nomme deux chambres à traiter et trois pièces à contrôler.' },
      { t: 'On laisse tout en place', x: 'Le lit reste monté, la porte fermée. Seul le linge quitte la pièce, dans un sac, pour une machine à 60 °C.' },
      { t: 'On traite', x: 'Vapeur dans les assemblages, froid sur la literie, inspection de l’escalier. Le technicien explique ce qui a été trouvé et ce qui ne l’a pas été.' },
      { t: 'On vérifie', x: 'Retour 10 à 15 jours après la première visite. Les montants sont examinés de nouveau, les pièces voisines aussi.' },
      { t: 'On referme le dossier', x: 'L’attestation est rangée, la garantie d’un an commence. Le frère qui a hérité de l’armoire est prié de la regarder à son tour.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Bry-sur-Marne : comparer deux devis en six lignes',
    intro: 'Posez les documents côte à côte et lisez-les avec un crayon. Ce qui n’est pas écrit n’est pas dû.',
    criteres: [
      { t: 'Ligne 1 : le prix total', x: 'Il doit être clairement écrit et connu avant la visite. Le nôtre part de **290 € TTC** pour un studio ou un T1 ; une maison reçoit un devis gratuit.' },
      { t: 'Ligne 2 : le nombre de passages', x: 'Deux, avec leur intervalle de 10 à 15 jours. S’il n’en est mentionné qu’un, demandez ce qui est prévu pour les œufs.' },
      { t: 'Ligne 3 : la technique', x: 'Froid, vapeur, insecticide ou combinaison. Le document doit dire laquelle s’applique à la literie, et laquelle aux murs.' },
      { t: 'Ligne 4 : la qualification', x: 'La mention du Certibiocide rassure, le certificat présenté à la porte confirme. L’un ne remplace pas l’autre.' },
      { t: 'Ligne 5 : ce qui vous revient', x: 'Lavages, sacs, meubles à écarter : une liste courte et réaliste, adaptée à une grande maison, évite les malentendus.' },
      { t: 'Ligne 6 : la suite', x: 'Durée de la garantie, pièces couvertes, attestation. Nous nous engageons un an sur les pièces traitées.' },
    ],
  },
  faq: [
    { q: 'Un berceau d’occasion peut-il contenir des punaises de lit ?', a: 'Oui, dans ses trous de vis, ses roulettes ou les coutures de son matelas. Démontez-le sur un drap clair, essuyez chaque barreau et inspectez les assemblages à la lampe. Achetez le matelas neuf et lavez les textiles à 60 °C. En cas de point noir ou de peau vide, laissez le berceau hors de la chambre et envoyez-nous une photo.' },
    { q: 'Peut-on traiter un meuble ancien sans l’abîmer ?', a: 'Oui, en choisissant l’outil selon le matériau. La vapeur sèche se glisse dans les assemblages avec peu d’humidité, et le froid convient à la literie. Signalez un vernis fragile, une dorure ou une marqueterie avant l’intervention : le technicien testera un endroit caché ou proposera une autre solution. Ne poncez rien vous-même avant son passage.' },
    { q: 'Comment protéger une maison de campagne occupée par intermittence ?', a: 'Gardez-y couettes et oreillers, plutôt que de les transporter, et couvrez chaque matelas d’une housse intégrale claire. Contrôlez les lits à l’arrivée, puis après chaque prêt à des proches. Notez la date de chaque contrôle sur un calendrier laissé sur place. Une maison froide et vide n’élimine pas l’insecte : une punaise adulte peut attendre plusieurs mois un nouveau dormeur.' },
    { q: 'Mon assurance peut-elle rembourser un traitement contre les punaises à Bry-sur-Marne ?', a: 'Cela dépend de votre contrat, il faut poser la question à votre assureur. Certains documents mentionnent les nuisibles, d’autres les excluent. Demandez une réponse écrite et joignez notre devis. Si vous êtes locataire, commencez par le propriétaire : la loi lui impose de fournir un logement exempt de nuisibles.' },
    { q: 'Quel lit choisir pour repérer facilement les punaises ?', a: 'Un lit simple, sur pieds, avec un sommier à lattes et une tête de lit que l’on peut écarter. Évitez le coffre capitonné si vous voyagez ou recevez régulièrement. Des draps clairs et une housse intégrale blanche complètent l’ensemble. Aucun modèle ne bloque l’insecte, mais un lit facile à inspecter permet de le voir à temps.' },
    { q: 'Combien de couchages faut-il déclarer pour un devis à Bry-sur-Marne ?', a: 'Tous ceux où quelqu’un a dormi ces deux derniers mois, même une seule nuit : lits, canapés, matelas du sous-sol, fauteuil de sieste. Ce relevé permet de chiffrer un traitement des punaises de lit sans mauvaise surprise. Nous distinguons ensuite les pièces à traiter de celles à contrôler, et le prix est annoncé avant notre venue.' },
  ],
}
export default plus
