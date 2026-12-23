import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95476',
  signes: {
    titre: 'Osny : les six preuves d’une présence de punaises de lit, pièce par pièce',
    intro: 'Dans une grande maison, on cherche facilement au mauvais endroit. Avant de parcourir les étages, arrêtez-vous à la chambre de la personne piquée, coupez la lumière du plafond et suivez ces six repères avec une torche.',
    items: [
      'Un adulte de 5 à 7 mm, brun roux, qui fuit la lumière sans sauter ni voler. Dans un pavillon de la **Ravinière**, commencez par l’espace entre le sommier et la moquette.',
      'Les jeunes ressemblent aux parents en plus pâle et en plus petit, dès 1,5 mm. Sur un lit d’enfant à tiroirs, elles se tiennent dans les coulisses, là où la main ne va pas.',
      'Ovales et blanchâtres, longs d’un millimètre. Dans une maison du **vieux village**, passez la torche sous les poutres basses et dans les nœuds du bois, à hauteur d’oreiller.',
      'Des marques noires regroupées, visibles sur une housse claire, moins sur un tissu à motifs. Retournez aussi le coussin du fauteuil installé près de la fenêtre.',
      'Des boutons au réveil, sans moustique entendu pendant la nuit. Relevez sur plusieurs jours les zones touchées : c’est leur retour qui oriente, pas leur forme.',
      'L’ensemble réuni dans quelques centimètres : bêtes, mues, œufs, taches. Derrière une tête de lit fixée au mur, un tel nid reste longtemps ignoré. N’essayez pas de l’aspirer avant de l’avoir photographié.',
    ],
  },
  chiffres: {
    titre: 'Grandes maisons et punaises de lit : Osny expliquée par ses propres chiffres',
    intro: 'À Osny, on dispose de place, à l’intérieur comme au-dehors. Cet espace, confortable pour les familles, allonge aussi la recherche d’un insecte de quelques millimètres.',
    lignes: [
      { i: 'Logements de cinq pièces ou plus', v: '2 824, soit 44,1 %', x: 'Presque la moitié des résidences principales. Il y a donc plus de lits que de dormeurs, et des pièces ouvertes deux fois par mois.' },
      { i: 'Une seule pièce', v: '120, soit 1,9 %', x: 'Le studio est une exception à Osny : le prix se construit ici sur devis, selon les pièces réellement concernées.' },
      { i: 'Maisons', v: '3 977, soit 59,0 % des logements', x: 'Peu de cloisons partagées, mais des étages, un sous-sol, un garage où l’on entrepose des matelas.' },
      { i: 'Appartements', v: '2 739, soit 40,6 %', x: 'Ils étaient 2 060 en 2012. La ville bâtit en hauteur, et le contrôle des voisins gagne en importance.' },
      { i: 'Pièces par logement après dix ans d’occupation', v: '4,8 en moyenne', x: 'Et deux pièces par personne : chacun y dispose d’un coin où entasser.' },
      { i: 'Bâtis de 1971 à 1990', v: '2 646, soit 41,6 %', x: 'Les lotissements du sud viennent en grande partie de là : moquettes, lambris et placards sur mesure.' },
      { i: 'Bâtis avant 1946', v: '107 avant 1919, 126 de 1919 à 1945', x: 'Un petit patrimoine de pierre et de poutres, qui réclame la buse de vapeur et de la patience.' },
      { i: 'Familles monoparentales', v: '800, soit 12,5 % des ménages', x: 'Contre 486 en 2012. Des enfants y circulent entre deux adresses, avec leurs sacs.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 28 chambres', x: 'Une petite structure peut vérifier l’ensemble de ses lits en une seule matinée.' },
    ],
    note: 'Origine des valeurs : recensement 2023 de l’Insee et recensement des hôtels au 1er janvier 2026. Elles servent à comprendre comment on habite Osny. Aucune n’indique combien de foyers y ont croisé l’insecte, une donnée qui n’existe pas à cette échelle. Les données nationales, elles, sont réunies dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Osny : six habitations, six façons de procéder',
    intro: 'On ne traite pas une longère d’Immarmont comme un T2 du Val de Viosne. Ce tableau donne la logique, l’inspection fixe le détail. Si votre maison mélange deux époques, lisez deux lignes : la partie ancienne et l’extension ne cachent pas l’insecte de la même façon.',
    lignes: [
      { l: 'Pavillon mitoyen du Vauvarois', risque: 'Chambres contre le mur commun, palier moquetté', methode: '**Neige carbonique** sur les lits, vapeur au ras des murs', preparer: 'Proposer au voisin accolé un contrôle de sa chambre' },
      { l: 'Maison familiale de la Ravinière', risque: 'Chambres d’ados, bureau avec clic-clac', methode: 'Inspection complète, traitement des pièces atteintes', preparer: 'Dégager le sol de chaque chambre sur un mètre' },
      { l: 'Ancienne maison du vieux village', risque: 'Poutres, plancher, escalier, lit en bois', methode: '**Vapeur sèche** dans chaque assemblage, froid sur la laine', preparer: 'Dépendre rideaux et tentures dans la chambre' },
      { l: 'Appartement du Val de Viosne', risque: 'Gaine, plinthes, chambres superposées', methode: 'Protocole **mixte** et visite des logements qui l’entourent', preparer: 'Signaler le problème au bailleur ou au syndic' },
      { l: 'Maison rurale vers Immarmont', risque: 'Chambre d’amis froide, matelas remisés', methode: 'Contrôle de tous les couchages, y compris rangés', preparer: 'Indiquer où dorment les matelas de réserve' },
      { l: 'Hôtel de quelques chambres', risque: 'Tête de lit, chauffeuse, bagagerie', methode: '**Cryogénie** entre deux séjours, examen de l’étage', preparer: 'Suspendre les réservations de la chambre' },
    ],
    fin: 'Une maison de six pièces ne coûte pas forcément six fois le prix d’une seule : le devis suit les chambres touchées. Pour un studio ou un T1, le départ est à **290 € TTC**. Le raisonnement est détaillé dans nos [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit dans les maisons d’Osny : le guide des grands espaces',
    intro: 'De la surface, un jardin, une rivière et la campagne au bout du chemin. Voici comment garder la main sur un insecte qui, lui, se contente d’une fente.',
    blocs: [
      {
        t: 'Cinq pièces et plus : dresser la carte de la maison',
        paras: [
          'Sortez une feuille et dessinez chaque niveau en quelques traits. Placez les lits, y compris le canapé du bureau et le matelas glissé derrière une armoire. Inscrivez les dormeurs habituels, puis les occasionnels. Ce dessin d’enfant devient un outil remarquable : on voit d’un coup d’œil quelle pièce a pu recevoir l’insecte et par où il a pu passer ensuite. Demandez aux enfants de le compléter : ils se rappellent mieux que vous qui a dormi sur le tapis de la salle de jeux.',
          'Coloriez ce que vous savez. En rouge, les pièces où quelqu’un se réveille avec des boutons ; en bleu, celles où vous avez regardé sans rien trouver ; en blanc, celles que personne n’a vérifiées. Le blanc occupe en général plus de place que prévu. Dans une maison de cinq pièces, c’est par là qu’une infestation se prolonge, alors que l’on s’acharne sur la chambre rouge.',
          'Photographiez le plan et envoyez-le avec vos images. Nous pouvons ainsi estimer le nombre de pièces à traiter et vous dire lesquelles inspecter avant notre venue. Le jour du rendez-vous, le technicien complète la carte avec ses propres observations. Vous en gardez un exemplaire : il servira au second passage, puis à la surveillance pendant l’année de garantie.',
        ],
      },
      {
        t: 'Mitoyens de la Ravinière et du Vauvarois : le mur que l’on partage',
        paras: [
          'Une maison mitoyenne donne l’impression d’être seule au monde, sauf quand le voisin plante un clou. Le mur commun longe parfois les deux chambres principales. Il n’est pas prouvé que l’insecte le traverse à chaque fois, mais une question posée tôt coûte moins cher qu’un doute gardé pour soi. Sonnez, expliquez, montrez la photo d’une tache. Dix minutes sur le pas de la porte valent mieux qu’un courrier glissé dans la boîte et mal compris.',
          'Proposez un échange de services : votre voisin regarde le pied de son lit côté mur, vous lui racontez comment s’est passée votre inspection. S’il trouve une trace, les deux logements peuvent être vus dans la même tournée, avec un devis pour chacun. S’il ne trouve rien, vous l’aurez rassuré, et il saura quoi surveiller durant les prochaines semaines. Envoyez-lui, au besoin, la page [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble).',
          'Pensez aussi à tout ce qui passe par-dessus la haie : un lit parapluie prêté, des coussins de salon de jardin, une tente rendue après les vacances. Entre voisins qui s’entendent bien, ces allers-retours comptent davantage que les briques. Pendant un **traitement des punaises de lit**, suspendez les prêts de textiles jusqu’à la seconde visite, et dites pourquoi.',
        ],
      },
      {
        t: 'Le lit d’appoint, la mezzanine, les cousins : l’été à Osny',
        paras: [
          'Dès les beaux jours, les maisons se remplissent. On installe des duvets dans la salle de jeux, deux nièces se partagent le bureau, un matelas change trois fois de chambre en une semaine. C’est joyeux, et c’est exactement ce qui brouille une enquête. Attribuez plutôt un couchage par personne pour toute la durée du séjour, avec sa taie et sa couverture. Si l’un des cousins se plaint de boutons, vous saurez sur quel matelas chercher, et lequel laisser tranquille.',
          'À leur départ, traitez ces couchages temporaires comme du linge d’hôtel. Housses et draps à 60 °C, duvets selon l’étiquette, oreillers secoués au-dessus d’un sol clair. Regardez les fermetures à glissière et les coins cousus. Un sac de couchage qui supporte mal la machine peut séjourner au congélateur, à −20 °C, au moins 72 heures, dans un sac bien fermé.',
          'Rangez ensuite chaque matelas dans sa propre housse, avec une étiquette portant la date. L’année suivante, vous saurez depuis quand il dort. Si une trace apparaît sur l’un d’eux en plein mois de mai, ne le déroulez pas dans une chambre : laissez-le sur place et montrez-nous l’image. Voyez aussi ce que l’on peut attendre d’une [housse anti-punaises](/blog/housse-anti-punaises-de-lit).',
        ],
      },
      {
        t: 'Un enfant, deux maisons : se parler avant de traiter',
        paras: [
          'Huit cents foyers osnyssois sont des familles monoparentales. Derrière ce nombre, il y a des sacs de sport qui partent le vendredi et des pyjamas oubliés chez l’autre. Lorsqu’un des deux logements est touché, l’erreur classique consiste à soigner le sien en silence. Le sac continue son trajet, et chacun croit avoir affaire à un nouvel incident.',
          'Un message factuel suffit, même quand la relation est tendue : « Nous avons trouvé une punaise de lit dans la chambre de Léa, un technicien passe jeudi. Peux-tu regarder son matelas chez toi ? » Pas de « à cause de », pas de date de garde remise en cause. Joignez la photo. L’autre parent y gagne une information utile et vous, une réponse. Si son logement est touché lui aussi, convenez de dates proches : deux traitements des punaises de lit menés la même semaine valent mieux que deux efforts décalés d’un mois.',
          'Entre-temps, simplifiez les bagages. Prévoyez un change complet à chaque adresse et faites voyager le strict nécessaire dans une pochette lavable. Le doudou préféré peut faire l’aller-retour s’il supporte la machine à 60 °C ; sinon, un séjour au grand froid entre deux semaines fait l’affaire. Nos conseils pour les plus petits sont dans l’article [punaises de lit et bébé](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'De la chambre au garage : ce qui ne doit surtout pas sortir',
        paras: [
          'Le premier réflexe, quand on a un garage, est d’y descendre le lit. Le matelas frotte la rampe, cogne trois portes, puis s’appuie contre les skis. En vingt mètres, il a pu semer des insectes sur tout le parcours. La maison ne compte plus une pièce à surveiller, mais une cage d’escalier et un sous-sol. Résistez : ce qui est infesté reste là où vous l’avez trouvé. La même prudence vaut pour la couette que l’on secoue par la fenêtre et pour le tapis que l’on traîne jusqu’à la terrasse.',
          'Le jardin ne vaut guère mieux. Quelques heures de soleil ou une nuit de gel n’atteignent pas l’intérieur d’une literie épaisse, et la pluie se charge d’abîmer ce que l’on aurait pu garder. Pour de petits objets, un congélateur réglé à −20 °C a un effet connu, à condition d’attendre 72 heures. Pour un sommier entier, il faut une intervention au contact.',
          'C’est tout l’intérêt de la neige carbonique, projetée à environ −78 °C directement sur la literie, dans la chambre. Le tissu ne garde pas de résidu, et vous évitez un achat inutile. Un matelas éventré ou très infesté peut malgré tout finir en déchetterie ; dans ce cas, il part emballé, après l’avis du technicien. Le principe est expliqué sur la page [cryogénie](/services/cryogenie-punaises-de-lit).',
        ],
      },
      {
        t: 'Du vieux village à Immarmont : la maison héritée que l’on rouvre',
        paras: [
          'Les volets sont restés clos deux saisons, l’électricité vient d’être remise. Le lit de la grande chambre porte encore son couvre-pied. Avant d’y passer la première nuit, faites le tour avec une lampe. Un logement inoccupé n’est pas un logement assaini : à jeun, une punaise adulte tient plusieurs mois, et votre arrivée serait son premier repas depuis longtemps.',
          'Le bâti ancien complique l’examen. Une poutre fendue, un plancher dont les lames ont joué, une plinthe épaisse : l’insecte y trouve des dizaines de refuges. Limitez-vous d’abord au rayon d’un bras tendu autour du lit. S’il n’y a ni point noir, ni mue, ni insecte dans ce périmètre, c’est déjà encourageant, et vous pouvez élargir le cercle sans précipitation.',
          'Installez un drap blanc et dormez-y deux ou trois nuits avant d’inviter toute la famille. Au matin, regardez le tissu, les coutures, vos bras. Gardez votre valise dans l’entrée pendant cet essai, fermée, pour ne rien rapporter chez vous si la maison se révèle occupée. Si le verdict est mauvais, vous n’aurez qu’une chambre à traiter. Un technicien pourra alors passer la vapeur dans les assemblages, sans mouiller un bois centenaire, et réserver le froid aux textiles que vous tenez à conserver. L’article sur la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) montre comment elle atteint le fond d’une fente.',
        ],
      },
      {
        t: 'Seul dans une grande maison : quand demander un regard extérieur',
        paras: [
          'Osny compte 1 726 ménages d’une personne, dont 1 089 femmes seules. Dans ces maisons-là, la même question tourne en boucle : est-ce que j’imagine ? Une seconde paire d’yeux aide plus qu’une troisième lessive. Demandez à une amie de tenir la lampe pendant que vous soulevez le matelas. À deux, on ose regarder, et l’on se trompe moins.',
          'Si personne n’est disponible, faites-le en deux temps. Le soir, posez un drap clair et uni. Le matin, avant de refaire le lit, photographiez les quatre angles, toujours dans le même ordre. En comparant les images d’une semaine, une marque nouvelle saute aux yeux. Envoyez-nous la série plutôt qu’un cliché flou pris à la hâte. Nous vous dirons ce qui ressemble à une déjection de punaise et ce qui n’est qu’une peluche ou une tache de café.',
          'Votre confort compte aussi pendant l’intervention. Dites-nous si vous ne pouvez pas porter les sacs de linge, si un escalier vous fatigue, si vous préférez un véhicule discret devant chez vous. Rien de tout cela n’est un caprice. Nous en tenons compte pour organiser la visite et fixer l’ordre des pièces, en commençant par votre chambre.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un pavillon d’Osny débarrassé des punaises de lit : chronique d’un cas type',
    intro: 'Imaginons une maison de six pièces au Vauvarois, un couple, trois enfants. Le cadet se gratte, puis l’aînée. Voici le déroulement, de la première alerte au dernier contrôle.',
    etapes: [
      { t: 'L’alerte', x: 'Le père retrouve une mue sous le lit du cadet. Il dessine le plan de l’étage, prend trois photos et envoie le tout sur WhatsApp. L’aînée ajoute les dates de ses propres boutons, qu’elle n’avait signalés à personne.' },
      { t: 'La proposition', x: 'Deux chambres sont suspectes, une troisième reste à vérifier. Le devis écrit l’indique et annonce le prix total avant que quiconque ne se déplace.' },
      { t: 'Les préparatifs', x: 'Avant le traitement des punaises de lit, chaque enfant remplit un sac avec son linge de lit. Les peluches partent au froid. La famille ne touche ni aux sommiers ni aux têtes de lit. Le voisin mitoyen, averti la veille, a promis de regarder le sien.' },
      { t: 'La première séance', x: 'Les cinq couchages sont examinés, y compris le clic-clac du bureau. Les pièces atteintes sont traitées, et le technicien commente le plan avec les parents.' },
      { t: 'La deuxième séance', x: 'Elle a lieu 10 à 15 jours plus tard. Elle fait partie du prix et vise les larves nées dans l’intervalle, invisibles la première fois. Les pièces notées en bleu sur le plan sont regardées une nouvelle fois, par précaution.' },
      { t: 'La surveillance', x: 'Une année de garantie commence. La mère change les draps comme d’habitude, en soulevant un angle du matelas à chaque lessive. Le plan de l’étage reste punaisé dans la buanderie, avec la date de la dernière vérification.' },
    ],
  },
  choisir: {
    titre: 'Choisir une entreprise de traitement des punaises de lit à Osny : six exigences raisonnables',
    intro: 'Une maison de cinq pièces attire des devis très différents. Avant de confier un traitement des punaises de lit, comparez-les ligne à ligne, pas seulement sur le total.',
    criteres: [
      { t: 'Un prix rattaché à des pièces', x: 'Le devis doit distinguer les pièces traitées de celles simplement inspectées. Sinon, vous ne savez pas ce que vous payez. Dans une maison de cette taille, l’écart entre les deux peut représenter plusieurs chambres.' },
      { t: 'Une inspection avant le matériel', x: 'Demandez comment se passe le début de la visite. Un exterminateur consciencieux regarde tous les lits avant de brancher quoi que ce soit. S’il propose de traiter toute la maison sans avoir ouvert une chambre, demandez-lui pourquoi.' },
      { t: 'Deux séances, un seul montant', x: 'Les œufs éclosent en 7 à 15 jours : sans retour, le travail reste inachevé. Chez nous, la seconde visite est comprise.' },
      { t: 'Un technicien certifié', x: 'Le Certibiocide encadre l’emploi des insecticides professionnels. Une société de désinsectisation doit pouvoir vous donner le nom du titulaire qui viendra.' },
      { t: 'Une disponibilité réelle', x: 'Parents qui travaillent, enfants à l’école : vérifiez que le samedi ou la soirée sont possibles sans supplément. C’est notre cas, 7j/7. Une urgence découverte un vendredi soir n’a pas à attendre le lundi.' },
      { t: 'Une suite prévue', x: 'Qui rappeler dans six mois ? L’attestation porte nos coordonnées, et la garantie d’un an vous permet de nous solliciter pour une pièce traitée.' },
    ],
  },
  faq: [
    { q: 'Peut-on avoir des punaises de lit dans une maison isolée au nord d’Osny ?', a: 'Oui, l’isolement ne protège pas. L’insecte n’arrive pas par les champs mais avec une valise, un meuble ou un visiteur. Une maison sans voisin immédiat a un avantage : une fois traitée, le risque de retour vient surtout d’un nouvel apport. Contrôlez donc les bagages et les matelas que l’on vous prête.' },
    { q: 'Le lambris d’une chambre peut-il cacher des punaises ?', a: 'Oui, les rainures et le bord supérieur offrent des abris étroits, proches du lit. Éclairez-les en biais et cherchez de petites taches sombres le long des joints. N’arrachez rien : la vapeur sèche peut traiter ces fentes, et le technicien vous dira si une partie du panneau doit être déposée.' },
    { q: 'Faut-il fermer les chambres inutilisées pendant le traitement ?', a: 'Fermez-les si vous voulez, mais laissez-les accessibles pour l’inspection. Une porte close n’arrête pas un insecte plat, qui passe dessous. L’important est de ne pas y transférer de linge ou de matelas venant d’une chambre touchée, et de ne pas y dormir tant que la seconde séance n’a pas eu lieu.' },
    { q: 'Mon chien dort au pied du lit : peut-il propager les punaises ?', a: 'La punaise de lit s’intéresse avant tout au dormeur humain et ne vit pas dans le pelage comme une puce. Le panier, en revanche, est un textile posé près du lit : inspectez ses coutures et lavez sa housse à 60 °C. Signalez-nous l’animal avant la visite, afin d’organiser la pièce.' },
    { q: 'Doit-on vider entièrement les armoires d’une maison ?', a: 'Non, commencez par ce qui entoure les lits des pièces concernées. Les vêtements rangés dans une chambre sans trace peuvent rester en place, sauf consigne contraire. Nous vous envoyons une liste adaptée après avoir vu vos photos : elle évite de remplir vingt sacs, puis de ne plus savoir lesquels sont propres.' },
    { q: 'Une tache noire sur le mur de la chambre suffit-elle pour appeler ?', a: 'Oui, si vous la photographiez de près et de loin. Près d’un lit, un groupe de points noirs peut être une trace de punaise ; dans un angle humide, il peut s’agir d’autre chose. L’avis sur photo est gratuit, et il évite d’engager une urgence pour une simple moisissure.' },
  ],
}
export default plus
