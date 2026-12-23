import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94070',
  signes: {
    titre: 'Six indices de punaises de lit à rechercher dans une maison de Santeny',
    intro: 'Ne cherchez pas partout à la fois. Choisissez la chambre où quelqu’un se plaint, fermez la porte, posez votre téléphone en mode lampe sur la table de nuit, puis descendez vers le sol.',
    items: [
      'Un petit ovale couleur châtaigne, assez lent pour être suivi du regard. Sous une **poutre apparente**, éclairez les fentes du bois situées juste au-dessus du lit.',
      'Au premier stade, elles tiennent sur une tête d’épingle. Elles se rassemblent dans les plis du couvre-lit, côté mur, là où la main ne passe jamais.',
      'On dirait des grains de sucre alignés par quelqu’un de patient. Regardez le bord intérieur du **cadre de lit**, les encoches des lattes, le carton collé sous un matelas à ressorts.',
      'Un pointillé sombre qui longe une couture ou un joint. Quand il apparaît sur l’abat-jour ou le fil d’une lampe de chevet, le lit est déjà bien occupé.',
      'La peau réagit selon chacun : une plaque chez l’un, rien chez l’autre. Interrogez toute la tablée avant de conclure que seule la petite dernière est concernée.',
      'Un creux où cohabitent des insectes de toutes tailles. Prenez une photo d’ensemble, puis une de près, et résistez à l’envie d’y passer l’aspirateur en force.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit et habitat à Santeny : neuf données pour situer sa maison',
    intro: 'Santeny grandit sans bruit. En onze ans, le village a gagné des logements, surtout des petits. Deux façons d’habiter s’y côtoient désormais, et l’inspection ne commence pas au même endroit.',
    lignes: [
      { i: 'Logements de cinq pièces ou plus', v: '908, soit 57,3 %', x: 'La norme locale reste la grande maison. Le premier travail consiste à dire quelles pièces servent vraiment à dormir.' },
      { i: 'Pièces par personne après dix ans sur place', v: '2,4', x: 'Un luxe d’espace. L’insecte, lui, n’en profite guère : il reste collé aux quelques lits occupés.' },
      { i: 'Appartements', v: '482, contre 207 en 2012', x: 'Leur nombre a plus que doublé. De plus en plus de foyers partagent une gaine, un palier et une cloison.' },
      { i: 'Deux-pièces', v: '194, contre 80 en 2012', x: 'Des logements de début de parcours, où l’on réunit les meubles de deux vies. Un contrôle avant montage s’impose.' },
      { i: 'Logements bâtis de 1971 à 1990', v: '669, soit 43,3 %', x: 'La grande vague pavillonnaire du village, avec ses rampants habillés de bois et ses moquettes d’étage.' },
      { i: 'Logements bâtis de 2006 à 2020', v: '380, soit 24,6 %', x: 'Un quart du parc a moins de vingt ans. Les traces s’y voient bien, pourvu qu’on dégage le mur du lit.' },
      { i: 'Ménages locataires', v: '450, soit 28,4 %', x: 'Ils étaient 267 en 2012. Le réflexe du courrier au propriétaire concerne donc de plus en plus de foyers.' },
      { i: 'Ancienneté moyenne des locataires', v: '7,7 ans', x: 'Contre 20,2 ans pour les propriétaires. Deux rythmes, deux niveaux d’encombrement, deux préparations différentes.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 52 chambres', x: 'Une adresse commode pour loger des proches ou se replier pendant un chantier. On y vérifie son lit, comme ailleurs.' },
    ],
    note: 'Recensement de 2023, complété par l’état des hôtels au 1er janvier 2026. Dans un village de cette taille, une seule résidence livrée suffit à modifier la photographie. Aucun de ces chiffres ne compte des insectes.',
  },
  logements: {
    titre: 'Santeny : à chaque habitation son traitement des punaises de lit',
    intro: 'Poutres, rampants, cloisons sèches : le matériau décide de l’outil. Voici cinq situations locales et une sixième, plus rare, qui mérite sa ligne.',
    lignes: [
      { l: 'Maison ancienne du bourg', risque: 'Poutres, solives, planches de l’étage', methode: '**Vapeur sèche** dans les fentes du bois, froid sur les lits', preparer: 'Descendre ce qui est accroché aux poutres' },
      { l: 'Grand pavillon bâti entre 1971 et 1990', risque: 'Rampants, moquette, chambres d’étage', methode: 'Froid sur les couchages, vapeur en pied de rampant', preparer: 'Marquer les lits utilisés cette année' },
      { l: 'Deux-pièces d’un jeune couple', risque: 'Lit, canapé, meubles réunis de deux logements', methode: '**Cryogénie**, contrôle des plinthes mitoyennes', preparer: 'Dire d’où vient chaque meuble' },
      { l: 'Logement social en petite résidence', risque: 'Chambres, placard, palier commun', methode: 'Protocole **mixte** et constat pour le gestionnaire', preparer: 'Envoyer un écrit daté avec deux photos' },
      { l: 'Maison avec chien ou chat', risque: 'Panier, couverture du canapé, tapis de lit', methode: 'Méthode sans produit d’abord, panier traité avec la literie', preparer: 'Prévoir une pièce calme pour l’animal' },
      { l: 'Ancienne dépendance devenue logement', risque: 'Mezzanine, escalier ouvert, murs irréguliers', methode: 'Vapeur lente, recherche sur deux niveaux', preparer: 'Dégager l’échelle et le dessous de la mezzanine' },
    ],
    fin: 'Pour un studio ou un T1, notre base est connue d’avance. Pour une maison, tout dépend des pièces atteintes, comme l’explique la page [prix](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Guide santenois contre les punaises de lit : couples, maisons prêtées, chantiers et animaux',
    intro: 'Un village n’est pas une bulle. On s’y installe à deux, on y prête sa maison, on la quitte le temps d’un chantier. À chaque fois, un lit change de contexte, et c’est lui qu’il faut suivre.',
    blocs: [
      {
        t: 'Premier logement à deux : quand deux mobiliers se rencontrent',
        paras: [
          'Les deux-pièces étaient 80 en 2012, ils sont 194. C’est là que des histoires commencent : elle apporte le lit, il apporte le canapé, chacun ses cartons. Personne ne pense à demander à l’autre d’où sort ce sommier. La question peut pourtant se poser avec le sourire, au même titre que celle du grille-pain en double.',
          'Faites l’inventaire de ce qui a déjà servi. Pour chaque meuble, une réponse suffit : neuf, familial, acheté d’occasion, trouvé. Les deux dernières catégories passent sous la lampe **avant de franchir le seuil de la chambre**. S’il faut choisir entre deux matelas, gardez celui dont vous connaissez toute l’histoire. L’autre partira emballé, plutôt que de finir en couchage d’appoint au fond d’un placard. Montez ensuite un seul lit le premier soir, au milieu de la chambre, et attendez le lendemain pour adosser le reste du mobilier aux murs.',
          'Le bail mérite deux minutes également. Notez sur l’état des lieux que les plinthes et les prises de la chambre ont été contrôlées, avec la date. Si des piqûres surviennent, écrivez au propriétaire sans attendre d’avoir trouvé le coupable. Un traitement des punaises de lit demandé dès les premiers jours dans un deux-pièces reste une affaire courte. Après six mois de silence et trois bombes insecticides, l’histoire se complique.',
        ],
      },
      {
        t: 'L’un y croit, l’autre pas : sortir du débat conjugal',
        paras: [
          'Elle se réveille couverte de plaques. Lui n’a rien, dort comme un loir et parle de moustiques. La discussion peut durer des semaines, et l’insecte n’en perd pas une nuit. La raison est simple : tout le monde ne réagit pas aux piqûres. Le dormeur indemne est peut-être piqué autant que l’autre, sans en garder de marque.',
          'Remplacez les opinions par une expérience. Pendant sept jours, un drap uni, blanc si possible. Chaque matin, chacun photographie **son côté du lit**. Au bout de la semaine, on compare. Regardez aussi l’heure à laquelle les plaques apparaissent, car une réaction peut survenir plusieurs jours après la piqûre et brouiller les souvenirs. Une tache brune à la hauteur d’un oreiller vaut plus que toutes les certitudes, et elle a l’élégance de ne donner raison à personne. Rien au bout de deux semaines ? Consultez pour ces plaques, un médecin en trouvera la cause.',
          'Évitez deux réflexes pendant ce temps. Celui qui doute ne doit pas partir dormir dans le bureau : si des punaises sont là, elles auront bientôt deux adresses. Celui qui s’inquiète ne doit pas vaporiser en cachette. Envoyez-nous les images et laissez un tiers trancher. Notre article [comment savoir si l’on a des punaises](/blog/comment-savoir-si-on-a-des-punaises-de-lit) propose le même test, avec les photos à comparer.',
        ],
      },
      {
        t: 'Prêter ou échanger sa maison pour les vacances',
        paras: [
          'Une grande maison à la lisière d’une forêt, à portée de Paris : voilà un bien que l’on vous demandera un jour en échange d’un appartement au bord de la mer. Ce troc entre particuliers a du charme. Il fait aussi dormir une famille inconnue dans vos lits, et la vôtre dans les siens, la même semaine.',
          'Rédigez une fiche d’accueil aimable. Où poser les valises, quelle lessive utiliser, où trouver les draps propres. Glissez-y une phrase : « si vous remarquez un insecte dans une chambre, dites-le-nous, nous ne le prendrons pas mal ». Mettez **une housse intégrale sur chaque matelas** prêté ([bien la choisir](/blog/housse-anti-punaises-de-lit)). Fermez à clé la chambre que vous n’ouvrez pas, et rangez-y vos couettes personnelles.',
          'De votre côté, la première demi-heure chez vos hôtes se passe lampe en main. Au retour, ne vous jetez pas dans votre lit. Défaites tous les couchages, lancez une machine à 60 °C, éclairez les coutures. Refaites la même tournée un mois plus tard, le temps qu’un œuf éventuel ait donné un adulte. Si vous trouvez quelque chose, prévenez l’autre famille : la surprise pourrait avoir voyagé dans l’autre sens.',
        ],
      },
      {
        t: 'Un chantier à la maison, la famille à l’hôtel',
        paras: [
          'Toiture ouverte, salle de bains en pièces, chauffage coupé : pendant une semaine ou deux, on se replie ailleurs. L’hôtel de la commune dispose de 52 chambres, d’autres familles choisissent un parent ou une location. Le déménagement est petit, le désordre est grand. On enfourne des habits dans des sacs de courses, et l’on revient avec les mêmes, sans se demander où ils ont été posés entre-temps.',
          'Préparez un bagage par personne, rigide de préférence, et laissez les couettes chez vous. À l’arrivée, contrôlez les lits de la famille, puis **gardez les affaires hors du sol**. Au moment de repartir, isolez le linge porté dans un sac fermé. Une fois rentrés, les bagages attendent dans la salle d’eau, carrelée de neuf, que quelqu’un ait le courage de lancer la première machine.',
          'Le chantier lui-même mérite un avis. Si vous aviez des punaises avant les travaux, ils ne les feront pas partir, même murs ouverts. Les insectes privés de dormeurs attendent votre retour, plusieurs mois s’il le faut. Programmez donc le traitement des punaises de lit avant l’arrivée des artisans, et parlez d’urgence si la date du chantier approche. Votre entreprise de bâtiment appréciera de ne pas emporter de passagers dans ses bâches, et la peinture neuve ne sera pas rouverte. Si le doute naît au milieu du chantier, demandez une pause d’une matinée dans la pièce concernée : une plinthe déposée est l’occasion rare de voir ce qui se cache derrière, et de le photographier.',
        ],
      },
      {
        t: 'Le panier du chien, la couverture du chat',
        paras: [
          'Médor se gratte, vous aussi : on fait vite le rapprochement. Il est trompeur. La punaise de lit ne vit pas dans les poils, elle rejoint une cachette fixe après son repas. Un animal couvert de petites bêtes rapides a des [puces](/puces/santeny), et le traitement n’est pas du tout le même. Ouvrez le pelage près de la queue et cherchez des grains noirs qui rougissent sur un papier humide.',
          'Le couchage de l’animal, en revanche, compte comme un lit. S’il se trouve dans une chambre infestée, **ses coutures abritent les mêmes locataires** que votre matelas. Un panier en osier se nettoie à l’aspirateur, un coussin se lave à 60 °C, une couverture passe en machine avec les draps. Pendant l’enquête, ne promenez pas ce panier d’un étage à l’autre.',
          'Le jour de l’intervention, prévoyez une pièce tranquille ou une promenade. Le bruit de l’appareil surprend plus qu’il ne gêne. Prévenez-nous à l’avance de la présence d’un animal, même dans un aquarium : nous choisissons alors le froid ou la vapeur là où il vit. N’appliquez jamais sur votre literie un antiparasitaire prévu pour le chien, son dosage et son usage n’ont rien à voir.',
        ],
      },
      {
        t: 'Dessiner sa maison en trois couleurs avant de demander un prix',
        paras: [
          'Cinq pièces, deux salles d’eau, un sous-sol : par où commencer quand on nous écrit ? Prenez une feuille et tracez chaque niveau à main levée. En rouge, la chambre où vous avez vu quelque chose. En orange, les pièces où l’on a dormi, joué ou plié du linge depuis. En blanc, tout le reste. Ce croquis de deux minutes vaut un long message.',
          'Le devis suit la même logique. Les zones rouges se traitent, les zones orange s’inspectent et basculent d’un côté ou de l’autre, les zones blanches ne vous coûtent rien. **Un prix global sans distinction de pièces** devrait vous intriguer. Demandez toujours ce qui se passerait si l’inspection révélait une chambre de plus : la réponse doit être connue avant la première heure de travail.',
          'Gardez ce plan, il servira plusieurs fois. Le technicien y reportera les foyers trouvés, et vous le ressortirez lors du second passage, puis dans six mois au moment d’un doute. Dans une famille recomposée ou très occupée, il sert aussi de langage commun : tout le monde sait où est la zone rouge et ce que l’on n’y prend pas. Pour évaluer le temps nécessaire, notre dossier [combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser) donne des repères honnêtes.',
        ],
      },
      {
        t: 'Vivre dans une résidence neuve au milieu d’un village',
        paras: [
          'Avec 482 appartements, Santeny découvre les conversations de palier. Dans ces petits ensembles, tout le monde se croise, et une rumeur va plus vite qu’un insecte. Coupez-lui la route. Dites vous-même au gestionnaire ce qui se passe, avec des faits : une pièce, une date, une photo. Un mot affiché par lui aura toujours plus de poids qu’un message anonyme.',
          'Les 215 logements sociaux recensés dépendent d’un bailleur qui gère d’autres communes. Votre dossier n’y est qu’un numéro parmi d’autres, alors rendez-le facile à traiter : **références du bail, étage, disponibilités**. Une société de désinsectisation pourra ensuite venir le même matin chez vous et chez le voisin de cloison. Vous découvrirez que la gêne se dissipe dès que la première porte s’ouvre.',
          'Reste la question du bon voisinage pendant l’attente. Ne déposez rien dans le local commun, ni sommier, ni carton de linge. Transportez vos lessives dans des sacs noués, y compris pour trois marches d’escalier. Et si vous attendez des invités, préférez les recevoir au rez-de-chaussée ou au jardin jusqu’au second passage. Dans une [résidence sociale](/blog/punaises-de-lit-hlm-logement-social), un étage qui agit ensemble s’en sort en une seule campagne de traitement ; un étage où chacun attend l’autre en connaît plusieurs.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'À quoi ressemble un traitement des punaises de lit à Santeny, du premier test au dernier drap',
    intro: 'Exemple type : une maison à étage, un couple en désaccord, un chien, une chambre en rouge sur le croquis et deux en orange.',
    etapes: [
      { t: 'Le test du drap blanc', x: 'Sept matins, sept photos. La cinquième montre deux taches et une peau vide : le débat est clos, l’envoi part sur WhatsApp.' },
      { t: 'La lecture du croquis', x: 'Nous l’utilisons pour établir le devis gratuit. Chaque couleur y correspond à une action, inscrite en toutes lettres.' },
      { t: 'La mise en ordre', x: 'Le panier du chien et le linge de lit passent en machine. La chambre rouge reste fermée la journée, occupée la nuit.' },
      { t: 'La visite', x: 'Une promenade pour l’animal, une inspection pour la maison. Le froid s’occupe des tissus, la vapeur du bois et des plinthes.' },
      { t: 'Le rendez-vous de confirmation', x: 'Entre 10 et 15 jours plus tard, second passage. Les zones orange sont revues, le croquis mis à jour.' },
      { t: 'Le retour au blanc', x: 'Toutes les pièces reprennent leur couleur d’origine. L’attestation et la garantie d’un an se rangent avec le plan.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Santeny : à quoi reconnaît-on une entreprise fiable ?',
    intro: 'Vous n’avez pas à devenir spécialiste. Il suffit d’obtenir six réponses nettes, et de vous méfier des phrases qui les contournent.',
    criteres: [
      { t: 'Un devis lisible par pièce', x: 'Traitée, contrôlée, écartée : ces trois mots devraient apparaître. Ils évitent de payer pour une maison entière quand une chambre est en cause.' },
      { t: 'Un premier tarif public', x: 'Le nôtre se lit partout : **290 € TTC** pour un studio ou un T1, deux passages compris. Au-delà, le devis est offert.' },
      { t: 'Une attention aux animaux', x: 'Si l’on ne vous demande pas qui vit dans la maison, signalez-le. Chien, chat ou tortue, la méthode en dépend.' },
      { t: 'Un certificat au nom du technicien', x: 'Le **Certibiocide** appartient à la personne qui vient, pas à une affiche. Un exterminateur qualifié trouve la demande normale.' },
      { t: 'Une date de retour écrite', x: 'Dix à quinze jours après. Notez-la au calendrier de la cuisine avant de refermer la porte.' },
      { t: 'Un engagement qui dure', x: 'La garantie d’un an s’accompagne d’une attestation. Elle prend tout son sens le jour où vous prêtez ou louez la maison.' },
    ],
  },
  faq: [
    { q: 'Pourquoi suis-je le seul à être piqué par les punaises de lit ?', a: 'Vous êtes peut-être le seul à réagir. Certaines personnes n’ont aucune marque alors qu’elles sont piquées elles aussi. Il arrive également que la colonie loge de votre côté du matelas. Inspectez les deux côtés et photographiez le drap chaque matin. Un médecin peut examiner les lésions si vous ne trouvez aucune trace dans la chambre.' },
    { q: 'Peut-on échanger sa maison de Santeny après un traitement ?', a: 'Oui, une fois le second passage effectué et quelques semaines passées sans nouvelle trace. Avant cela, reportez l’échange, par respect pour vos hôtes. Équipez les matelas de housses intégrales et gardez l’attestation à portée de main. Au retour, refaites le tour des lits, puis recommencez un mois plus tard pour écarter un nouvel apport.' },
    { q: 'Les punaises de lit peuvent-elles vivre sur un chien ou un chat ?', a: 'Non, elles ne s’installent pas dans le pelage. Elles peuvent piquer un animal qui dort près d’elles, puis retournent se cacher dans son panier ou dans le lit voisin. Si vous voyez des insectes courir entre les poils, pensez aux puces. Lavez le coussin de l’animal à 60 °C et signalez sa présence avant l’intervention.' },
    { q: 'Des travaux de rénovation font-ils disparaître les punaises ?', a: 'Non, ils les déplacent. La poussière, le bruit et les murs ouverts ne tuent pas la colonie, qui peut patienter des mois en l’absence des habitants. Faites traiter la chambre avant le chantier, puis profitez des finitions pour boucher les fissures. Vous éviterez aussi que des insectes partent avec le matériel des artisans.' },
    { q: 'Le bruit ou l’odeur du traitement gêne-t-il un animal ?', a: 'L’appareil fait du bruit pendant un moment, ce qui peut surprendre un chat ou un chien. Prévoyez une autre pièce ou une sortie. La neige carbonique et la vapeur ne parfument pas la chambre. Si un insecticide est utilisé dans les fentes, le technicien vous indique la durée d’absence et d’aération à respecter pour toute la maisonnée.' },
    { q: 'Que mettre dans un message pour obtenir un devis précis ?', a: 'Une photo de l’insecte ou des taches, le nombre de pièces où l’on dort, l’étage et la date des premiers signes. Ajoutez un croquis si vous habitez une grande maison. Précisez la présence d’un bébé, d’une personne fragile ou d’un animal. Avec ces éléments, le prix peut vous être communiqué avant tout déplacement, gratuitement.' },
  ],
}
export default plus
