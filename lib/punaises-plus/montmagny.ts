import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95427',
  signes: {
    titre: 'Punaises de lit à Montmagny : les six signes à connaître dans chaque escalier',
    intro: 'Un gardien, un parent, une voisine : n’importe qui peut apprendre à les repérer en cinq minutes. Montrez ces images autour de vous. Plus il y a d’yeux avertis dans une cage d’escalier, moins l’insecte a d’avance.',
    items: [
      'De la taille d’un grain de riz court, mais plat et brun : c’est l’adulte, 5 à 7 mm. Dans une chambre des **Lévriers**, partez du pied de lit le plus proche de la plinthe.',
      'Couleur de miel clair, puis plus foncées à mesure qu’elles grandissent. Les larves les plus jeunes mesurent 1,5 mm : une loupe d’écolier rend ici de vrais services.',
      'Un millimètre, blanc cassé, collé au bois ou au tissu. Dans un pavillon proche de la **rue d’Épinay**, on inspecte aussi le dessous des marches si le lit d’appoint se range sous l’escalier.',
      'Des points noirs groupés, à cheval sur une couture. Quand un matelas est posé au sol, soulevez-le et regardez aussi le revêtement en dessous : les deux faces racontent la même histoire.',
      'Des marques qui grattent, le plus nettement au réveil. Dans une chambre à trois, demandez à chacun de montrer ses bras le même matin, sans attendre que l’un d’eux se plaigne.',
      'La famille au complet, serrée dans un pli : l’endroit à montrer au technicien. Ne le nettoyez pas « par politesse » avant sa venue ; c’est l’indice le plus utile de la maison.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit : ce que révèle le recensement des logements de Montmagny',
    intro: 'Sur moins de trois kilomètres carrés, la ville fait tenir des grands ensembles, des rues de pavillons et un parc. Les données de l’Insee montrent surtout une chose : on y vit en famille, dans des surfaces comptées.',
    lignes: [
      { i: 'Couples avec enfants', v: '1 984, soit 35,9 % des ménages', x: 'Ils réunissent 8 731 personnes. Plusieurs enfants, donc plusieurs lits, parfois dans la même chambre.' },
      { i: 'Pièces par personne chez les ménages arrivés il y a 5 à 9 ans', v: '1,1 en moyenne', x: 'C’est peu. Les couchages se touchent, et l’insecte n’a pas à aller bien loin d’un dormeur au suivant.' },
      { i: 'Ancienneté moyenne en HLM', v: '18,2 ans', x: 'Plus que chez les propriétaires, à 17,1 ans : des voisins qui se connaissent, un atout pour donner l’alerte.' },
      { i: 'Appartements', v: '3 329, soit 56,1 % des logements', x: 'Paliers, gaines et caves partagés : l’inspection déborde vite d’une seule porte.' },
      { i: 'Maisons', v: '2 495, soit 42,0 %', x: 'Elles étaient 2 183 en 2017. Des sous-sols et des combles, où une literie oubliée peut dormir des années.' },
      { i: 'Bâtis de 1971 à 1990', v: '2 081, soit 37,9 %', x: 'L’époque des immeubles du centre puis des lotissements : la plus représentée dans la commune.' },
      { i: 'Studios', v: '425, soit 7,7 %', x: 'Un seul espace pour dormir, manger et ranger, donc un traitement qui embrasse toute la pièce.' },
      { i: 'Personnes vivant seules', v: '1 780, contre 1 162 en 2012', x: 'La progression est marquée. Sans témoin à la maison, une photo envoyée tôt remplace la discussion.' },
      { i: 'Moins de 15 ans', v: '3 323, soit 22,0 % de la population', x: 'Matelas de sieste, lits gigognes, nuits chez les cousins : l’enfance déplace des couvertures.' },
    ],
    note: 'Chiffres tirés du recensement 2023 de l’Insee, avec des rappels de 2012 et 2017. Ils décrivent des familles et des surfaces. Aucune valeur n’évalue la présence de l’insecte, et le nombre de personnes par logement n’a rien à voir avec l’hygiène d’un foyer.',
  },
  logements: {
    titre: 'Montmagny : adapter le traitement des punaises de lit à chaque logement',
    intro: 'Six portes, six situations. Lisez la vôtre, puis celle de votre voisin : elles sont peut-être liées.',
    lignes: [
      { l: 'Quatre-pièces aux Lévriers ou aux Pintars', risque: 'Chambres partagées, lits gigognes, gaine technique', methode: 'Protocole **mixte**, logements mitoyens examinés avec le bailleur', preparer: 'Avertir le gardien, trier le linge par enfant' },
      { l: 'Pavillon ancien, rue de la Gare', risque: 'Escalier de bois, plâtre fissuré, lit de fer', methode: '**Vapeur sèche** dans les fentes, froid sur la literie', preparer: 'Libérer les murs autour des lits' },
      { l: 'Maison d’un lotissement des années 1980', risque: 'Chambres à l’étage, canapé-lit du sous-sol', methode: 'Inspection de chaque niveau, traitement des seules pièces atteintes', preparer: 'Allumer le sous-sol, dégager le canapé' },
      { l: 'Appartement d’un immeuble reconstruit', risque: 'Meubles récemment déménagés, lit coffre', methode: '**Neige carbonique** sur les couchages et l’assise', preparer: 'Garder les derniers cartons fermés, dans une seule pièce' },
      { l: 'Studio occupé par une personne seule', risque: 'Banquette, linge en attente, tringle', methode: 'Froid et vapeur sur la pièce entière', preparer: 'Laver la literie à 60 °C, vider le dessous de la banquette' },
      { l: 'Chambre louée chez l’habitant', risque: 'Lit fourni, valise, armoire commune', methode: 'Contrôle de la chambre louée et de celles de la maison', preparer: 'Prévenir tous les occupants avant la visite' },
    ],
    fin: 'Le tarif débute à **290 € TTC** pour un studio ou un T1. À partir de deux pièces, le devis est gratuit et tient compte de l’étendue. Vous trouverez les explications dans notre page [tarifs des punaises de lit](/tarifs/punaises-de-lit) et, pour les locataires du parc social, dans celle sur les [punaises en HLM](/blog/punaises-de-lit-hlm-logement-social).',
  },
  guide: {
    titre: 'Le guide magnymontois : tenir tête aux punaises de lit, des Lévriers à la Butte-Pinson',
    intro: 'La ville grimpe un peu, les familles y sont grandes et les paliers bavards. Voici sept situations d’ici, et la conduite à tenir dans chacune.',
    blocs: [
      {
        t: 'Trois enfants dans une chambre : organiser l’espace sans séparer personne',
        paras: [
          'Un lit simple, un lit gigogne, trente centimètres de passage. Dans une chambre très occupée, l’insecte n’a presque rien à parcourir, et le ménage des recoins devient acrobatique. Commencez par créer du vide au sol. Les jouets vont dans deux caisses à couvercle, les vêtements du lendemain sur une patère derrière la porte. Le but n’est pas la décoration : il faut pouvoir passer une lampe sous chaque sommier. Des lits sur pieds et des [sommiers à lattes visibles](/blog/punaises-de-lit-creteil-sommier-lattes) facilitent nettement ce contrôle.',
          'Attribuez une couleur de draps à chaque enfant. Une tache repérée sur la taie bleue désigne aussitôt un lit, alors qu’un assortiment identique brouille la recherche. Lavez chaque parure à 60 °C et rangez-la dans un sac distinct jusqu’à la fin du traitement. Ne mélangez pas non plus les doudous. Ce classement tout simple vaut mieux qu’un grand tri général le dimanche soir.',
          'Tout le monde garde sa place, y compris le petit dernier qui réclame le lit des parents. L’accueillir une nuit paraît anodin, mais l’insecte cherche les dormeurs et pourrait trouver une nouvelle chambre. Rassurez-le autrement : une veilleuse, une histoire, la promesse qu’un professionnel vient. Dites-nous simplement l’âge des enfants, afin que nous choisissions une méthode adaptée à leur chambre. Pour les plus petits, le froid et la vapeur sont nos premiers outils.',
        ],
      },
      {
        t: 'Le jour des encombrants : un matelas au pied de l’immeuble',
        paras: [
          'Il est posé contre le mur du local à poubelles, presque neuf, sans explication. Quelqu’un se dit que c’est du gâchis et le remonte au troisième. C’est l’un des chemins les plus courts entre deux appartements. Un matelas abandonné n’a ni histoire ni propriétaire à interroger, et l’Anses compte les meubles d’occasion parmi les facteurs de risque. La bonne affaire se paie parfois en semaines sans sommeil.',
          'Mettez-vous aussi de l’autre côté. Si vous jetez une literie infestée, votre attention doit aller jusqu’au trottoir. Emballez-la dans la chambre, pas sur le palier, avec une housse bien fermée. Écrivez dessus en grand « punaises de lit, ne pas récupérer ». Descendez-la juste avant la collecte, sans la frotter aux murs de l’escalier. Une étiquette de dix centimètres peut épargner une famille entière. Prévenez aussi le gardien, qui pourra surveiller le dépôt jusqu’au passage du camion.',
          'Avant d’en arriver là, demandez si ce sacrifice est utile. Le froid et la vapeur permettent de conserver bien des matelas et sommiers, et un lit neuf placé dans une chambre non traitée sera occupé à son tour. Une photo des coutures suffit pour un premier avis. Lisez aussi [faut-il jeter son matelas](/blog/punaises-de-lit-faut-il-jeter-son-matelas) avant de tout descendre. L’ordre reste le même dans tous les immeubles : montrer, traiter, puis décider de ce qui part.',
        ],
      },
      {
        t: 'Au retour d’un long séjour en famille : six valises et un oncle',
        paras: [
          'Certains étés durent deux mois. On rentre chargé de cadeaux, de tissus, d’épices, avec parfois un parent qui vient passer l’automne. L’appartement resté vide se remplit d’un coup, et les valises finissent dans les chambres, faute de place. Prenez une décision avant même d’atterrir : la salle de bains recevra tout, valise après valise, quitte à étaler le déballage sur deux jours.',
          'Commencez par les sacs qui ont dormi près d’un lit. Le linge porté comme le linge propre passe à 60 °C. Les couvertures offertes et les tissus délicats vont au congélateur, à −20 °C, pour 72 heures au minimum, par paquets peu épais. Une fois vide, chaque bagage est examiné dans ses coutures et autour des roulettes, puis rangé à la cave ou au sous-sol, dans un sac fermé.',
          'Pour l’oncle, préparez un vrai couchage, avec son propre linge et sa place pour poser ses affaires. Présentez-lui la règle comme une habitude de la maison, valable pour tous. Si quelqu’un est piqué dans les semaines suivantes, vous disposerez d’une date et d’une liste d’objets. Notre article sur les [vêtements et les punaises](/blog/traiter-vetements-punaises-de-lit) détaille les réglages de lavage, matière par matière.',
        ],
      },
      {
        t: 'Relogé dans un immeuble tout neuf : ne pas emporter le passé',
        paras: [
          'Le centre-ville a vu des logements sociaux démolis, puis reconstruits. Quitter un appartement occupé pendant dix-huit ans pour des murs blancs est un moment rare. C’est aussi une occasion de laisser l’insecte derrière soi, ou de le faire voyager. Si vous avez un doute dans l’ancien logement, dites-le au bailleur avant la date du départ. Aucun reproche ne vous attend, et deux visites peuvent être calées à temps.',
          'Le grand tri précède le camion. Gardez ce qui sert, donnez ce qui est sain, jetez ce qui ne se contrôle plus. Les textiles voyagent propres et enfermés. Démontez les lits le matin même et regardez les barres une par une : la lumière du jour, sur un palier vide, montre des choses qu’une chambre encombrée cachait depuis longtemps.',
          'Dans le nouvel immeuble, tous les ménages arrivent à quelques semaines d’intervalle. Chacun apporte ses meubles, et personne ne connaît encore l’état du voisin. Dès les premiers jours, notez le numéro du gardien ou de l’interlocuteur du bailleur. Refaites aussi le tour des lits au bout de deux semaines, une fois les derniers cartons ouverts. Une punaise signalée au bout de quinze jours concerne un appartement ; la même, passée sous silence jusqu’au printemps, risque d’en concerner toute une colonne.',
        ],
      },
      {
        t: 'Aux Carrières et aux Pintars : la honte est le meilleur allié de l’insecte',
        paras: [
          'Dans un escalier où l’on se connaît depuis dix-huit ans, avouer des punaises semble plus difficile que dans une tour anonyme. On redoute le regard, la réputation de propreté, la blague au marché. Alors on nettoie la nuit, on descend les sacs tôt le matin. Pendant ce temps, l’insecte, qui n’a que faire de la vaisselle ou de la poussière, passe chez les gens que l’on voulait ménager.',
          'Trouvez un premier allié, un seul. La voisine de confiance, le gardien, un membre de l’amicale des locataires. Dites la phrase à voix haute : « J’en ai, je fais traiter, regarde chez toi. » Il se peut que la réponse commence par « nous aussi, l’année dernière ». Rappelons-le, l’Anses estime que 11 % des ménages français ont été infestés entre 2017 et 2022.',
          'Une fois la parole ouverte, tout devient plus simple. Le bailleur peut proposer des visites groupées, les prêts de matelas s’arrêtent d’eux-mêmes, les enfants ne se cachent plus. Le **traitement des punaises de lit** gagne en efficacité quand les logements voisins sont vus dans la même période. Et si vous tenez à rester discret, notre véhicule peut l’être aussi : demandez-le lors de la prise de rendez-vous.',
        ],
      },
      {
        t: 'Pavillon avec sous-sol aménagé : la deuxième maison sous la maison',
        paras: [
          'Le long des anciennes rues de pavillons, le sous-sol a changé de vocation. On y trouve une salle de jeux, une buanderie, un canapé-lit pour le fils aîné. Les parents dorment deux étages plus haut et n’y descendent que pour lancer une machine. Une infestation peut y prendre ses aises sans qu’un seul bouton n’apparaisse à l’étage, jusqu’au jour où une couette remonte.',
          'Traitez ce niveau comme un logement à part. Il a son lit, son canapé, ses rideaux, son tapis. Éclairez-le mieux que d’habitude, car une ampoule faible au plafond cache tout ce qui se passe au ras du sol. Dégagez la bande de vingt centimètres le long des murs. Vérifiez aussi ce qui attend « provisoirement » là depuis cinq ans : berceau, matelas roulé, valises.',
          'La buanderie réclame une règle simple. Le linge douteux descend dans un sac noué et entre directement dans la machine ; il ne patiente pas en tas sur le canapé. Le linge propre remonte dans un autre sac, neuf ou lavé. Si le sous-sol doit être traité, annoncez-le-nous dès le devis avec une photo de chaque coin. Il sera inspecté en même temps que les chambres, et le traitement des punaises de lit couvrira les deux niveaux si nécessaire. Le canapé-lit a ses propres pièges, décrits dans [punaises de lit et canapé](/blog/punaises-de-lit-canape).',
        ],
      },
      {
        t: 'Héberger un proche pour quelques mois : poser les règles le premier jour',
        paras: [
          'Une séparation, un nouveau travail, un studio qui se fait attendre : on ouvre sa porte, et c’est bien. Quatre-vingt-sept ménages magnymontois sont d’ailleurs logés gratuitement selon l’Insee, sans compter tous les arrangements que personne ne déclare. Le logement partagé figure néanmoins dans la liste des facteurs de risque de l’Anses. Rien d’inquiétant, à condition de parler literie avant de parler clés.',
          'Demandez où la personne dormait auparavant et si elle a été piquée. Proposez de laver ses textiles à 60 °C dès l’arrivée, tous, en une fois. Son matelas, s’il est de la partie, est inspecté dans l’entrée. Elle reçoit une étagère ou une caisse à elle, et son sac ne passe pas de la chambre des enfants au salon. Ces gestes prennent une soirée et valent pour toute la durée du séjour.',
          'Si l’insecte apparaît quand même, ne cherchez pas qui a commencé. Les [façons d’attraper des punaises](/blog/comment-attrape-t-on-des-punaises-de-lit) sont assez variées pour que personne n’en soit sûr. Votre hôte garde son lit, vous le vôtre, et chacun signale ses piqûres. Partir ailleurs dans la précipitation ouvrirait une troisième adresse. Quand nous intervenons, tous les couchages sont inspectés, y compris le matelas du salon. À son départ, il emportera un linge propre, un sac contrôlé et, si besoin, une copie de l’attestation.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Montmagny : les étapes d’un quatre-pièces aux Pintars',
    intro: 'Situation type : deux parents, trois enfants, un appartement HLM au cinquième étage. Les prénoms et l’étage sont inventés, le déroulement est celui que nous suivons.',
    etapes: [
      { t: 'La cour d’école', x: 'Inès montre ses bras à la récréation. Le soir, sa mère défait le lit gigogne, trouve un insecte et nous l’envoie en photo sur WhatsApp.' },
      { t: 'Le coup de fil au gardien', x: 'Il transmet au bailleur, à qui nous adressons un devis gratuit. La famille joint ses photos et la liste des voisins concernés. Le montant et les deux passages sont écrits, l’accord peut être donné sans visite préalable.' },
      { t: 'Le week-end des lessives', x: 'Trois sacs, un par enfant, partent à 60 °C. Le père dégage les plinthes. Les voisins du quatrième et du sixième vérifient leurs matelas. La mère prépare aussi une feuille avec les prénoms, les lits et les dates des premières piqûres.' },
      { t: 'Le passage du technicien', x: 'Il examine les quatre pièces, suit la gaine, traite la chambre des enfants et le canapé. Il explique aux trois enfants pourquoi chacun doit garder son propre lit, refait avec du linge propre.' },
      { t: 'Le deuxième passage', x: 'Dix à quinze jours plus tard, les larves nées depuis sont recherchées. Un appartement voisin, resté fermé la première fois, est contrôlé à cette occasion.' },
      { t: 'L’année scolaire continue', x: 'Le bailleur classe l’attestation, la famille garde la sienne. Pendant douze mois, la garantie permet de nous rappeler pour une pièce traitée.' },
    ],
  },
  choisir: {
    titre: 'Bien choisir contre les punaises de lit à Montmagny : les six réflexes d’un client averti',
    intro: 'Une carte glissée sous la porte ne dit rien d’une entreprise. Ces six réflexes, si, et ils ne coûtent qu’un peu de patience. Appliquez-les avant tout traitement des punaises de lit, même quand la fatigue pousse à dire oui.',
    criteres: [
      { t: 'Faire répéter le prix', x: 'Demandez le total, taxes et seconde visite comprises. Une société de désinsectisation claire donne deux fois la même réponse.' },
      { t: 'Compter les logements', x: 'En immeuble, l’exterminateur doit vous interroger sur le dessus, le dessous et le palier. Une seule porte traitée peut ne pas suffire.' },
      { t: 'Lire le certificat', x: 'Le Certibiocide concerne la personne qui applique l’insecticide professionnel. Vérifiez le nom, pas seulement le logo.' },
      { t: 'Demander ce qui se fera sans produit', x: 'Froid et vapeur couvrent une partie du travail. Le technicien doit vous dire où ils suffisent dans votre appartement. Demandez-lui de désigner chaque zone, pas seulement chaque pièce.' },
      { t: 'Prendre date deux fois', x: 'Repartez du devis avec l’idée des deux rendez-vous, séparés de 10 à 15 jours. Prévenez l’école ou l’employeur en une seule fois. Vérifiez que les voisins contrôlés seront joignables aux mêmes dates.' },
      { t: 'Classer les papiers', x: 'Devis, attestation, garantie d’un an : une pochette suffit. Vous la ressortirez pour le bailleur ou pour un futur déménagement.' },
    ],
  },
  faq: [
    { q: 'Puis-je récupérer un matelas laissé aux encombrants à Montmagny ?', a: 'Non, c’est déconseillé, même s’il paraît propre. Des œufs d’un millimètre peuvent se cacher dans une couture, et personne ne pourra vous dire pourquoi il a été jeté. Un meuble en bois se contrôle mieux, tiroirs sortis et sous une bonne lumière. En cas de doute, laissez l’objet où il est. Prévenez aussi le gardien : une étiquette ou un enlèvement rapide évitera qu’un autre résident ne tente sa chance.' },
    { q: 'Le bailleur traite mon appartement mais pas celui du voisin : est-ce utile ?', a: 'Oui, votre logement doit être traité sans attendre, mais les appartements qui le touchent doivent au moins être contrôlés. Signalez au bailleur les étages où des piqûres sont évoquées. Si un voisin découvre des traces plus tard, transmettez l’information rapidement : le second passage permet de refaire le point.' },
    { q: 'Que faire si toute la famille dort dans la même pièce ?', a: 'Continuez à y dormir et prévenez-nous, car cela change l’ordre de l’inspection. Tous les couchages seront vus le même jour. Séparez le linge par personne, lavez-le à 60 °C et dégagez le tour des lits. Ne répartissez pas les matelas dans les autres pièces : vous augmenteriez la surface à traiter.' },
    { q: 'Un matelas posé à même le sol attire-t-il davantage les punaises ?', a: 'Il ne les attire pas plus, puisqu’elles cherchent le dormeur, mais il leur facilite l’accès et complique le contrôle. Relevez-le chaque matin contre un mur et regardez son dessous. Un sommier à lattes, même simple, rend les traces plus visibles. Ne changez rien au couchage la veille du traitement.' },
    { q: 'La cave de l’immeuble peut-elle entretenir l’infestation ?', a: 'Personne n’y dort, donc la colonie n’y trouve pas ses repas. Un matelas ou un canapé stocké en cave peut toutefois abriter des insectes plusieurs mois et les ramener dans un logement. Inspectez ces objets sur place, n’en remontez aucun sans contrôle et signalez au bailleur les literies abandonnées dans les couloirs.' },
    { q: 'Peut-on demander une intervention en urgence un jour férié ?', a: 'Oui, nous répondons tous les jours, jours fériés compris, sans supplément. Précisez ce qui presse : bébé, départ, arrivée d’un proche, état des lieux. En logement social, prévenez aussi le bailleur, qui doit donner son accord s’il règle la facture. Le devis gratuit peut lui être transmis dès que nous avons vos photos.' },
  ],
}
export default plus
