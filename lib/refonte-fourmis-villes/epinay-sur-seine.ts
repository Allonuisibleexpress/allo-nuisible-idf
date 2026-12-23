// Fourmis à Épinay-sur-Seine (93800) : page refondue le 23/12/2026, écrite pour la ville. Angle : le logement pièce par pièce.
// Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/epinay-sur-seine.txt).
// Aucune mention de Tapinoma. Pas de lien vers la page département (absente) ni vers une voisine : aucune commune limitrophe n’a de page fourmis.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('93031', 'Épinay-sur-Seine')
const INSEE = { label: 'Insee, dossier complet, Épinay-sur-Seine (93031) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93031' }
const WIKI_EPI = wiki('Épinay-sur-Seine', 'méandre de la Seine, communes limitrophes, ruisseaux enterrés, quartiers, cités-jardins, centre-ville rénové, berges, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Dans quelle pièce les avez-vous vues ? À Épinay-sur-Seine, six résidences principales sur dix ont trois ou quatre pièces : on a vite fait le tour, et chaque pièce raconte quelque chose. Une file dans la cuisine, une poussière jaune au bord du lavabo, de la sciure à la cave : ce n’est ni la même fourmi, ni le même traitement. Commençons la visite.',
  societe: {
    titre: 'Société de désinsectisation à Épinay-sur-Seine (93800) : une visite pièce par pièce contre les fourmis',
    paras: [
      'Épinay-sur-Seine est la commune la plus à l’ouest de la Seine-Saint-Denis, dans une boucle du fleuve. Elle réunit **52 833 habitants** sur **4,58 km²**, soit plus de 11 500 au kilomètre carré. L’appartement y domine largement : **83,0 %** des logements en 2023, contre 15,1 % de maisons. Les fourmis n’ont donc pas toutes un jardin comme point de départ, et la pièce où elles apparaissent devient l’indice principal.',
      'Notre **société de désinsectisation** travaille comme on visite un logement : la cuisine, la salle de bains, le séjour, les chambres, puis ce qui se trouve derrière, cave, palier ou terrasse. À chaque porte, une question simple. Y a-t-il de l’eau ? Du sucre ? Du bois abîmé ? Un accès sur l’extérieur ? Les réponses mènent à l’espèce, et l’espèce au bon appât.',
      'Nous venons de **Saint-Maurice**, tous les jours, en soirée et le week-end aussi. Si la visite révèle un autre insecte ou un rongeur, nous avons ce qu’il faut : [punaises de lit à Épinay-sur-Seine](/punaises-de-lit/epinay-sur-seine), [dératisation à Épinay-sur-Seine](/deratisation/epinay-sur-seine), [nid de guêpes](/destruction-nid-guepes/epinay-sur-seine) et [nid de frelons](/destruction-nid-frelon/epinay-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '12 480', texte: 'résidences principales ont trois ou quatre pièces, soit 61,6 % du total spinassien. C’est la taille de logement que nous avons en tête pour décrire la visite ; l’Insee compte des pièces, pas des insectes.', source: INSEE },
    { valeur: '83,0 %', texte: 'des logements de la commune sont des appartements (18 099 en 2023). Une cloison, un plancher et un conduit partagés comptent alors autant que la porte d’entrée.', source: INSEE },
    { valeur: '48 h', texte: 'suffisent en général pour voir les premiers effets du gel. L’université de Californie parle d’une nette baisse en 5 à 10 jours avec un appât, et parfois de plusieurs semaines pour toute la colonie.', source: UC_IPM_FOURMIS },
    { valeur: '3 à 5 mm', texte: 'pour la fourmi noire des jardins, la visiteuse classique d’une cuisine. Au-dessous de 3 mm et jaune, pensez à la pharaon ; au-dessus de 7 mm, à la charpentière.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Épinay-sur-Seine : cinq lieux de la ville, cinq pièces à inspecter',
    intro: 'La ville se divise en sept quartiers, des tours aux cités-jardins. Pour chacun de ces cinq décors, nous avons choisi la pièce qui mérite le premier coup d’œil. Ces lieux servent d’exemples de bâti : nous ne disons pas qu’ils ont des fourmis.',
    zones: [
      {
        nom: 'Une tour à Orgemont : la salle de bains',
        texte: 'Le tramway T8 passe au pied de hautes tours. Dans un immeuble de cette taille, les salles de bains sont en règle générale empilées, avec des tuyaux qui traversent chaque plancher. Regardez le tour du siphon, la trappe de la baignoire et l’angle derrière la porte. Une très petite fourmi jaune pâle, présente même au cœur de l’hiver, oriente vers la pharaon. Avant toute chose, demandez au voisin du dessous ce qu’il voit chez lui.',
        photo: photoVille('epinay-sur-seine', 'orgemont.jpg', 'Quatre tours claires à motifs roses alignées le long des voies du tramway, quartier d’Orgemont à Épinay-sur-Seine', 'Les tours d’**Orgemont** au bord du tramway : à chaque étage, une salle de bains, un siphon et un tour de tuyau à vérifier.', 'AirScott', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Epinay-sur-Seine_-_Orgemont_-_2.jpg'),
      },
      {
        nom: 'Un pavillon de l’avenue Jean-Jaurès : la cuisine',
        texte: 'Chaînages de briques, volets orange, colombages, murets de meulière : ces pavillons ont chacun leur caractère. La cuisine d’une maison de ce genre a parfois une porte de service ou une fenêtre basse. La fourmi noire peut y passer entre le cadre et le mur, longer le plan de travail et repartir chargée. Ouvrez le meuble sous l’évier, puis allez voir la même façade depuis le jardin : les deux bouts de la file se répondent.',
        photo: photoVille('epinay-sur-seine', 'pavillons-jean-jaures.jpg', 'Pavillons à chaînages de briques rouges et volets orange, maison à colombages et murets de meulière sous des arbres nus, avenue Jean-Jaurès à Épinay-sur-Seine', 'L’**avenue Jean-Jaurès** : dans une maison de ce type, la cuisine est la première pièce que nous demandons à voir.', 'Tournevoile', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pavillons_%C3%89pinay.JPG'),
      },
      {
        nom: 'Un pavillon de Blumenthal : la cave',
        texte: 'La cité-jardin Blumenthal est née dans les années 1910 et 1920 pour loger des ouvriers. Ses pavillons d’origine, environ trois cents, étaient en meulière ; leurs propriétaires les ont ensuite transformés. Si votre maison possède un sous-sol, descendez avec une lampe. Escalier de bois, étagère contre le mur, cadre de soupirail : ce sont les pièces que la charpentière choisit quand elles restent mouillées. Un petit tas de sciure sous une marche vaut un appel.',
        photo: photoVille('epinay-sur-seine', 'place-blumenthal.jpg', 'Pavillon de brique claire à bandeaux rouges et toit de tuiles, petites ouvertures près du sol, et maison blanche derrière une haie, place Jacques-Blumenthal à Épinay-sur-Seine', 'La **place Jacques-Blumenthal** : remarquez les petites ouvertures près du sol, un passage que l’on oublie de contrôler.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Jacques_Blumenthal_-_%C3%89pinay-sur-Seine_(FR93)_-_2022-08-13_-_1.jpg'),
      },
      {
        nom: 'Un rez-de-jardin près de la Seine : le séjour',
        texte: 'Aucune route ne longe les berges d’Épinay, et un secteur résidentiel calme s’étire le long du chemin de halage. Un séjour ouvert sur une terrasse gagne en lumière ce qu’il perd en étanchéité : le rail d’une baie coulissante ramasse la terre, les miettes et l’eau de pluie. Videz-le à la brosse et regardez si des ouvrières y circulent. Le canapé n’y est pour rien, le rail si.',
        photo: photoVille('epinay-sur-seine', 'promenade-seine.jpg', 'Promenade stabilisée au bord de la Seine à Épinay-sur-Seine, bancs de béton à assise de bois, saules et haie dense', 'La **promenade des bords de Seine** : dehors, les fourmis recyclent les débris du sol, et nous les laissons faire.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_d%27Epinay_2.jpg'),
      },
      {
        nom: 'Un étage face au parc Joanny-Berlioz : le balcon',
        texte: 'Derrière le kiosque du parc, une résidence aligne ses balcons, plusieurs garnis de plantes. Le balcon est la pièce que l’on oublie, parce qu’on la croit dehors. Or un bac assez profond contient tout ce qu’il faut à une colonie de fourmis noires : de la terre, de la chaleur, un arrosage. La file entre ensuite sous la porte-fenêtre. Soulevez les pots un à un et notez celui sous lequel ça bouge.',
        photo: photoVille('epinay-sur-seine', 'kiosque-berlioz.jpg', 'Kiosque à toit de zinc et colonnes rouge sombre sur une pelouse sèche, devant un immeuble à balcons fleuris, parc Joanny-Berlioz à Épinay-sur-Seine', 'Le **kiosque du parc Joanny-Berlioz** et, derrière, des balcons plantés : un seul bac peut loger une colonie entière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kiosque_Parc_Joanny_Berlioz_-_%C3%89pinay-sur-Seine_(FR93)_-_2022-08-13_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À chaque pièce sa fourmi : reconnaître l’espèce qui circule chez vous à Épinay-sur-Seine',
    intro: 'La pièce donne une hypothèse, l’insecte la valide. Prenez-le en photo sur un ticket de caisse : les chiffres imprimés servent d’échelle. Quatre fiches suffisent ensuite à couvrir les cas que nous décrivons sur cette page.',
    items: [
      {
        nom: 'La fourmi noire des jardins, plutôt cuisine et balcon (Lasius niger)',
        texte: 'Brun-noir, longue de **3 à 5 mm**, elle vit en colonies de 5 000 à 15 000 individus. Elle niche dans la terre, y compris celle d’un grand pot. On la voit aux beaux jours autour du sucrier, de la poubelle ou de la gamelle. La reine reste au nid et peut pondre pendant une vingtaine d’années : c’est pour elle que l’appât est conçu, les ouvrières ne sont que les livreuses.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire** : à Épinay, on la suit de la cuisine vers le jardin, ou du séjour vers le balcon.' },
      },
      {
        nom: 'La fourmi pharaon, plutôt salle de bains (Monomorium pharaonis)',
        texte: 'Jaune pâle, de **1,5 à 2,5 mm**, elle est à peine visible sur un joint blanc. Elle habite toute l’année les **bâtiments chauffés**, qu’il s’agisse d’immeubles, d’hôpitaux ou de résidences. Dans une commune où plus de huit logements sur dix sont des appartements, il faut savoir l’écarter ou la confirmer. Si c’est elle, nous proposons un traitement coordonné entre les logements atteints.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : photographiez-la sur un fond sombre, elle s’y voit bien mieux que sur un joint blanc.' },
      },
      {
        nom: 'La fourmi charpentière, plutôt cave et fenêtre (Camponotus ligniperda)',
        texte: 'Une fourmi de **7 à 15 mm** ne passe pas inaperçue. Elle creuse le bois **humide ou abîmé** : marche de cave, appui de fenêtre, parquet sous une baignoire qui fuit. Sa sciure tombe en petit tas, toujours au même endroit. En mai et en juin, parfois jusqu’en août, ses individus ailés quittent le nid. Le traitement vise les galeries, la réparation du bois vient aussitôt après.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **charpentière** : dans un pavillon spinassien, la cave et les appuis de fenêtre passent avant la cuisine.' },
      },
      {
        nom: 'La fourmi des gazons, plutôt terrasse (Tetramorium)',
        texte: 'Petite et brun foncé, elle est chez elle sous les pelouses, les dalles et les pavés. Elle remonte de la terre fine entre deux joints, ce qui agace plus que cela ne nuit. Balayez et laissez faire. Si elle franchit le rail de la baie ou s’installe sous le seuil, l’appât se pose là, et uniquement là.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : elle s’arrête en principe à la terrasse, la dernière pièce avant le jardin.' },
      },
    ],
  },
  local: {
    titre: 'Un plan de logement, trois ruisseaux et un centre en travaux : lire les fourmis d’Épinay',
    paras: [
      'Prenez une feuille et dessinez votre logement en rectangles. Marquez d’une croix chaque endroit où vous avez vu des fourmis, avec la date. Ajoutez les points d’eau, les fenêtres et le mur du voisin. En une semaine, un motif apparaît : une ligne entre l’évier et la baie, ou un cercle autour de la salle de bains. Dans un trois ou quatre pièces, ce croquis tient en cinq minutes et nous fait gagner un temps précieux.',
      'Le relief et l’eau ont façonné la commune. Le terrain descend du nord vers la Seine, et trois ruisseaux, le ru d’Enghien, le ru des Haras et le ru des Écondeaux, ont été enterrés dans les années 1960. Ils ne sont pas une source de fourmis. Dans une cave voisine du fleuve ou bâtie dans la pente, surveillez en revanche les bois au contact du sol : la charpentière n’a besoin ni de rivière ni de forêt, seulement d’une planche qui ne sèche pas.',
      'Le centre-ville, construit surtout dans les années 1960 à 1980, fait l’objet d’une vaste rénovation. Si votre immeuble est concerné, un chantier peut ouvrir une gaine, déplacer un meuble de cuisine ou percer un mur mitoyen. Profitez-en : c’est le bon moment pour demander que les tours de tuyaux soient rebouchés. Une file qui change de pièce pendant les travaux n’annonce pas forcément une nouvelle colonie, elle a pu perdre son ancien chemin.',
      'Dehors, les berges, les parcs et les jardins de pavillons ont leurs propres fourmilières. L’université du Kentucky souligne leur utilité : elles aèrent le sol et recyclent les débris. Nous ne traitons donc que ce qui entre ou ce qui abîme. Un cas à part, celui des insectes ailés qui surgissent dans une chambre un soir de chaleur : lisez [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) avant de sortir l’aspirateur.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Épinay-sur-Seine (93800) : la visite, de la porte d’entrée à la cave',
    etapes: [
      { t: 'Avant : votre croquis et une photo', x: 'Envoyez-nous le plan griffonné, même maladroit, et la fourmi vue de près. WhatsApp convient très bien. Pour un appartement, le traitement démarre à **120 € TTC**. Maison, jardin, commerce ou immeuble entier : le devis est gratuit et vous parvient avant la visite. Tout est expliqué sur la page [prix d’un traitement contre les fourmis](/tarifs/fourmis).' },
      { t: 'Pendant : la pièce, puis la pièce d’à côté', x: 'Le technicien examine d’abord l’endroit où vous voyez les fourmis, ensuite celui d’où elles pourraient venir. Il passe sous l’évier, derrière la cuvette, le long des plinthes, sur le balcon. La fente d’entrée repérée, il confirme l’espèce et vous explique ce qu’il va poser.' },
      { t: 'Le cœur du traitement : un repas partagé', x: 'Un **gel appât professionnel** adapté à la fourmi est déposé par petits points près de la file. Les ouvrières s’en chargent, rentrent et le distribuent au nid : la reine finit par en recevoir. L’élimination de la colonie passe par là. Lorsque le nid est à portée, sous une dalle ou dans un bois, un traitement ciblé s’y ajoute. Tous nos techniciens ont le **Certibiocide**.' },
      { t: 'Après : les fentes et les papiers', x: 'Les petites ouvertures sont bouchées, les autres vous sont montrées. L’effet se remarque en général sous **48 h** ; un contrôle et un second passage s’organisent si besoin. Vous gardez une attestation, à transmettre au bailleur ou au syndic, et une **garantie d’un an** sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Épinay-sur-Seine (93800) : cinq cas types, une pièce à la fois',
    cas: [
      { t: 'Cas type en cuisine : le grille-pain', x: 'Tout semble propre, et pourtant la file revient chaque matin derrière le grille-pain. Le tiroir à miettes est plein, la prise murale laisse un jour de deux millimètres. On vide l’appareil, on pose l’appât près de la prise, jamais dedans, et l’on traite ensuite le passage côté façade.' },
      { t: 'Cas type en salle de bains : la trappe de visite', x: 'Des points jaunes se déplacent sur le joint de la baignoire. Derrière la trappe, il fait tiède et le tuyau traverse la dalle sans manchon. Les voisins du dessus confirment. Le gestionnaire est averti, chaque logement touché reçoit le même gel, et la traversée est rebouchée à la fin.' },
      { t: 'Cas type au séjour : la baie coulissante', x: 'Au rez-de-chaussée, le rail de la baie sert de route à des fourmis noires venues de la terrasse. Un nid se cache sous la première dalle. Traitement ciblé dehors, gel au bout du rail, puis brosse d’étanchéité neuve : trois gestes qui se complètent, du nid jusqu’au tapis.' },
      { t: 'Cas type en chambre : la plinthe derrière le lit', x: 'Une vingtaine de fourmis ailées apparaissent en juin au pied du mur. On écarte le lit, on mesure un insecte, on cherche une trace d’humidité : fenêtre, façade, salle d’eau contiguë. Selon l’espèce, le traitement portera sur le bois ou sur la fissure, sans pulvériser la literie.' },
      { t: 'Cas type à la cave : la dernière marche', x: 'L’escalier descend vers un sol en terre battue. La marche du bas est noire, molle, entourée de sciure. La colonie est traitée dans le bois, puis la marche est remplacée et posée sur un support qui l’isole du sol. Le reste de l’escalier est sain : inutile de tout changer.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis dans une location d’Épinay-sur-Seine : la pièce touchée aide à savoir qui paie',
    paras: [
      'Près de deux ménages spinassiens sur trois sont locataires (**64,8 %**), et 37,2 % des ménages vivent dans un logement HLM loué vide. L’article 6 de la loi du 6 juillet 1989 prévoit la remise d’un logement décent, exempt de nuisibles et de parasites. Écrivez à votre bailleur dès que la file s’installe : la pièce, la date, deux photos et, si vous l’avez, votre croquis.',
      'La pièce éclaire la suite. Une colonie dans une gaine, une cave commune ou plusieurs salles de bains superposées dépasse votre logement : c’est au bailleur ou au syndic d’organiser l’intervention. Une file venue du bac de votre balcon relève davantage de vos propres affaires. Entre les deux, on discute, par écrit de préférence. L’ADIL renseigne sans frais, un conciliateur de justice peut aider si le dialogue se bloque.',
      'Pour les parties communes, la désinsectisation compte parmi les charges que le bailleur peut récupérer auprès des locataires. Vérifiez votre décompte annuel si une intervention a eu lieu. Vous êtes propriétaire occupant ? Votre logement est à votre charge, le hall et les gaines à celle de la copropriété. Les cas mixtes sont traités dans [qui paie la désinsectisation en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’ai des fourmis dans deux pièces à la fois : y a-t-il deux nids ?', a: 'Pas nécessairement. Une même colonie peut envoyer deux files, par exemple vers la cuisine et vers la salle de bains. Comparez la taille et la couleur des insectes. S’ils sont identiques, nous cherchons un point commun entre les deux pièces, en général une cloison ou une gaine.' },
    { q: 'Quel est le tarif pour un trois-pièces à Épinay-sur-Seine ?', a: 'Un appartement est traité **à partir de 120 € TTC**. Le montant exact dépend de l’espèce et du nombre de points d’entrée, et vous le connaissez avant la visite. Les maisons et les locaux professionnels font l’objet d’un devis gratuit : voir les [tarifs fourmis](/tarifs/fourmis).' },
    { q: 'Je loue dans une tour d’Orgemont : les fourmis peuvent-elles monter jusqu’au dernier étage ?', a: 'Elles n’ont pas besoin de monter si la colonie vit déjà dans l’immeuble. C’est le cas de la fourmi pharaon, qui s’installe dans les bâtiments chauffés. Une fourmi noire à cet étage fait plutôt penser à un pot ou à un bac de balcon.' },
    { q: 'Ma maison de la cité-jardin Blumenthal a une cave humide : que dois-je faire ?', a: 'Aérez, décollez les meubles du mur et regardez les bois posés au sol. Si vous trouvez de la sciure ou une grande fourmi sombre, envoyez une photo sans rien nettoyer. Une cave humide sans bois abîmé n’a rien pour retenir la charpentière.' },
    { q: 'Je vis près du chemin de halage : la Seine amène-t-elle des fourmis ?', a: 'Le fleuve n’en apporte pas. Les talus et les pelouses ont leurs fourmilières, qui restent en général sur place. Chez vous, contrôlez plutôt la terrasse, le rail de la baie et les pots appuyés contre la façade.' },
    { q: 'Le centre-ville est en travaux : le chantier peut-il pousser les fourmis dans mon appartement ?', a: 'Un chantier peut fermer un passage et en ouvrir un autre, si bien qu’une file change de pièce. Il ne crée pas de colonie. Notez la date des travaux et celle des premières fourmis, puis transmettez ces éléments au gestionnaire.' },
    { q: 'Les fourmis sortent d’une prise électrique : est-ce dangereux d’y mettre un produit ?', a: 'N’injectez rien dans une prise, ni liquide, ni aérosol, ni gel. Nous posons l’appât à côté, sur le trajet des ouvrières, à distance des fils. Si la prise est descellée, faites-la reprendre par un électricien.' },
    { q: 'Mon balcon donne sur un parc : dois-je me séparer de mes plantes ?', a: 'Non. Repérez d’abord quel pot est habité, en le soulevant doucement. Éloignez-le de la porte-fenêtre et laissez-le sur le balcon jusqu’à notre visite. Le déplacer dans l’appartement ou dans la cage d’escalier ne ferait que promener la colonie.' },
    { q: 'Intervenez-vous dans les hôtels d’Épinay-sur-Seine ?', a: 'Oui. L’Insee en compte deux dans la commune, pour 108 chambres. Nous traitons au gel, chambre par chambre, aux horaires qui arrangent la réception. Nous montrons à l’équipe d’étage les points à ne pas laver.' },
    { q: 'Faut-il traiter le placard à provisions ou seulement la file ?', a: 'La file. Videz l’étagère touchée, jetez ce qui est entamé et envahi, essuyez avec un chiffon humide. Aucun appât n’est posé au contact des aliments. Le gel se place dans la fente par laquelle les ouvrières arrivent.' },
    { q: 'Dans la chambre d’un enfant, comment se passe le traitement ?', a: 'Le gel est déposé dans une fente ou dans une boîte fermée, hors de portée, sans pulvérisation dans la pièce. Le lit est écarté du mur le temps que la file s’éteigne. Indiquez-nous l’âge de l’enfant lors de votre appel.' },
    { q: 'Est-il possible d’avoir un rendez-vous en urgence un samedi ?', a: 'Oui, nous intervenons tous les jours, week-end et soirées compris. Appelez le **07 68 07 72 19** avec la pièce, l’étage et une description de la fourmi. L’heure est fixée avec vous selon le planning.' },
    { q: 'Pourquoi ne faut-il pas nettoyer la file avant votre arrivée ?', a: 'Parce qu’elle nous montre le chemin. L’université du Kentucky recommande de suivre les ouvrières jusqu’à leur entrée. Une surface lavée le matin même nous oblige à attendre qu’elles reviennent. Un coup d’éponge reste possible sur le plan de travail, loin de la fente.' },
    { q: 'Les boîtes-pièges posées dans chaque pièce sont-elles une bonne idée ?', a: 'Une boîte mal placée ne sert à rien, et l’appât qu’elle contient ne convient pas à toutes les espèces. Mieux vaut deux points de gel au bon endroit que dix boîtes réparties au hasard. Si vous en avez déjà posé, dites-nous où.' },
    { q: 'Je ne vois les fourmis que la nuit dans la cuisine : que faut-il en déduire ?', a: 'L’heure ne suffit pas à nommer l’espèce. Allumez, posez une règle et mesurez : plus de 7 mm, pensez à la charpentière ; moins de 3 mm et jaune, à la pharaon. Filmez aussi quelques secondes, pour que l’on voie d’où viennent les ouvrières et où elles vont.' },
    { q: 'Comment savoir si ce sont bien des fourmis et non de jeunes cafards ?', a: 'Une file régulière entre une fente et de la nourriture fait penser à des fourmis. Un insecte isolé et plat, qui disparaît sous un meuble quand vous allumez, ressemble davantage à un jeune cafard. En cas d’hésitation, consultez notre page [identifier un nuisible](/identifier-nuisible) et envoyez-nous l’image.' },
    { q: 'Le gel fonctionne-t-il si mon appartement reste en désordre ?', a: 'Oui, à condition que les fourmis n’aient pas mieux à manger. Le rangement important est celui de la nourriture : sucre, fruits, gamelles, poubelle. Pour le reste, il suffit de laisser l’accès aux plinthes et au dessous de l’évier.' },
    { q: 'Votre garantie couvre-t-elle toutes les pièces du logement ?', a: 'Elle couvre pendant un an les zones traitées, inscrites sur l’attestation. Si le séjour a été traité et que les fourmis y reviennent, nous revenons aussi. Si elles se montrent ailleurs, appelez-nous : nous vérifierons s’il s’agit de la même file.' },
    { q: 'Venez-vous aussi à Saint-Denis, à Villetaneuse et dans le Val-d’Oise ?', a: 'Oui. Autour d’Épinay, nous allons à Saint-Denis, à Villetaneuse et à L’Île-Saint-Denis. Côté Val-d’Oise, Argenteuil, Saint-Gratien, Enghien-les-Bains, Deuil-la-Barre et Montmagny touchent la commune. La méthode ne change pas d’une ville à l’autre : elle est décrite sur la page [traitement contre les fourmis](/services/fourmis).' },
    { q: 'Que mettre dans mon message pour recevoir un devis à Épinay-sur-Seine ?', a: 'Le nombre de pièces, l’étage, la pièce touchée et depuis quand. Joignez la photo de la fourmi et celle de la fente si vous l’avez trouvée. Envoi par WhatsApp ou appel au **07 68 07 72 19**, sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_EPI,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Épinay-sur-Seine (93800) : le tour du logement en sept arrêts',
      points: [
        '**Cuisine** : sous l’évier et derrière les petits appareils, cherchez la fente.',
        '**Salle de bains** : une fourmi jaune et minuscule se signale au bailleur ou au syndic.',
        '**Séjour** : brossez le rail de la baie et regardez qui l’emprunte.',
        '**Balcon** : soulevez les bacs, une colonie peut y vivre.',
        '**Cave** : de la sciure sous un bois mouillé désigne la charpentière.',
        '**Traitement** : gel appât pour la colonie, dès 120 € TTC en appartement, devis gratuit sinon.',
        '**Suite** : contrôle si besoin, attestation, garantie d’un an sur les zones traitées.',
      ],
    },
    barometre: 'Le nombre de pièces et la part d’appartements proviennent de l’Insee ; ils décrivent les logements d’Épinay, sans rien dire de leurs occupants à six pattes. La biologie des fourmis s’appuie sur les sources universitaires et encyclopédiques citées en bas de page. Pour aller plus loin : [les espèces de fourmis en Île-de-France](/fourmis).',
    interventionNote: 'Vous souhaitez connaître notre méthode en détail, au-delà d’Épinay ? Elle est présentée sur notre page [service fourmis](/services/fourmis).',
    methodes: {
      titre: 'Quel traitement anti-fourmis dans quelle pièce à Épinay-sur-Seine ?',
      intro: 'On ne pose pas un appât de la même façon près d’un four, d’une douche ou d’un berceau. Le produit suit l’espèce, l’emplacement suit la pièce.',
      items: [
        { t: 'Cuisine : loin des aliments', x: 'Points de gel dans les fentes, sous les meubles et derrière la plinthe, jamais sur le plan de travail. Les denrées ouvertes sont rangées avant la pose.' },
        { t: 'Salle de bains : à l’abri de l’eau', x: 'L’appât se place derrière la trappe ou autour du tuyau, là où la douche ne l’emporte pas. L’avis des voisins est demandé si l’espèce est la pharaon.' },
        { t: 'Chambre : sans pulvérisation', x: 'Une boîte fermée ou une fente suffit. Le matelas, les tissus et les jouets restent en dehors du traitement.' },
        { t: 'Balcon, terrasse, cave : au nid', x: 'Quand la colonie est accessible, sous une dalle ou dans une marche, elle reçoit un traitement ciblé en complément du gel.' },
        { t: 'Partout : ni fumée ni brouillard', x: 'L’université du Kentucky constate que les diffuseurs automatiques manquent les insectes cachés. L’université de Californie rappelle que les pulvérisations n’atteignent pas le nid.' },
      ],
    },
    pourquoi: {
      titre: 'Six habitudes de notre société de désinsectisation quand nous entrons chez vous à Épinay-sur-Seine',
      items: [
        { t: 'Nous demandons la pièce', x: 'Avant l’adresse exacte, avant l’étage : c’est elle qui oriente la recherche.' },
        { t: 'Nous nommons l’insecte', x: 'Vous repartez avec un nom d’espèce, écrit sur l’attestation.' },
        { t: 'Nous parlons d’argent avant', x: 'Le prix ou le devis gratuit précède toujours la visite.' },
        { t: 'Nous montrons nos gestes', x: 'Chaque point de gel est désigné, pour que personne ne l’essuie par erreur.' },
        { t: 'Nous sommes certifiés', x: 'Le **Certibiocide** encadre l’usage de nos produits professionnels.' },
        { t: 'Nous restons discrets', x: 'Sur demande, le véhicule garé devant l’immeuble ne porte aucune inscription.' },
      ],
    },
    attente: {
      titre: 'Avant la visite à Épinay-sur-Seine : préparer chaque pièce en dix minutes',
      faire: [
        'Vider le **placard** sous l’évier.',
        'Dégager la **trappe** de la baignoire si elle s’ouvre.',
        'Tirer le **lit** à une main du mur.',
        'Dessiner le **croquis** du logement avec les croix.',
        'Vérifier que la clé de la **cave** est disponible.',
      ],
      eviter: [
        'Pulvériser un produit dans une **prise** ou une grille d’aération.',
        'Rentrer les **bacs du balcon** dans le salon.',
        'Boucher la fente avec du **mastic** ou du dentifrice.',
        'Passer l’**aspirateur** sur la file juste avant notre venue.',
        'Multiplier les **boîtes-pièges** d’une pièce à l’autre.',
      ],
      note: 'La cuisine est la seule pièce touchée ? Notre article [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) reprend les bons gestes, étagère par étagère.',
    },
    tarifsIntro: 'En appartement, le prix part de 120 € TTC et varie selon l’espèce et le nombre de pièces à traiter. Pour un pavillon spinassien, une cave, une terrasse ou un immeuble entier, un devis gratuit est établi à partir de vos photos et de votre croquis.',
    garantie: {
      titre: 'Un an de garantie contre les fourmis à Épinay-sur-Seine, pièce par pièce',
      paras: [
        'Le jour de la visite, les zones traitées sont inscrites sur votre attestation : dessous de l’évier, trappe de la baignoire, rail du séjour. Durant **un an**, le retour des fourmis dans l’une de ces zones nous engage à revenir. Prévenez-nous dès les premières ouvrières, sans attendre que la file soit reformée.',
        'De votre côté, deux précautions suffisent. Laissez le gel en place aussi longtemps que le technicien vous l’a demandé, et n’utilisez pas de bombe dans la même pièce : les ouvrières mourraient en route, l’appât n’arriverait plus au nid et tout serait à reprendre.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels, bureaux et résidences d’Épinay-sur-Seine : la pièce sensible de chaque métier',
      intro: 'Chez un professionnel aussi, une pièce concentre le problème. La repérer avant la visite permet d’intervenir vite, à une heure creuse, sans fermer le reste.',
      items: [
        { t: 'Boulangerie, restaurant, épicerie : la réserve', x: 'Sacs entamés et miettes au sol attirent les files. Gel hors des denrées, attestation utile pour vos obligations d’hygiène (règlement CE 852/2004).' },
        { t: 'Hôtel : la chambre au-dessus de la lingerie', x: 'La chaleur et l’eau peuvent s’y croiser. Les chambres voisines sont vérifiées en même temps.' },
        { t: 'Bureau : la salle de pause', x: 'Machine à café, sucre en vrac et corbeille : nous passons avant l’arrivée des équipes ou après leur départ.' },
        { t: 'Copropriété, bailleur : le local technique', x: 'Accès aux gaines, liste des logements atteints, traitement par colonne si la pharaon est confirmée.' },
      ],
    },
    prevention: {
      titre: 'Garder un logement sans fourmis à Épinay-sur-Seine : une habitude par pièce',
      items: [
        { t: 'Cuisine', x: 'Videz le tiroir du grille-pain chaque semaine et fermez le sucre dans un bocal à joint.' },
        { t: 'Salle de bains', x: 'Refaites le joint noirci et faites reboucher le tour du tuyau d’arrivée.' },
        { t: 'Séjour', x: 'Brossez le rail de la baie au printemps et changez la bande d’étanchéité quand elle durcit.' },
        { t: 'Balcon et jardin', x: 'Posez les pots sur des pieds, à distance du seuil, et tenez les plantes loin du mur.' },
        { t: 'Cave', x: 'Rien en bois à même le sol, et un regard sous l’escalier deux fois par an.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Épinay-sur-Seine (93800) : les pièces qui n’attendent pas',
      paras: [
        'Une chambre d’enfant, une cuisine de restaurant, la pièce d’une personne alitée : là, on n’attend pas la semaine suivante. Notre ligne, le **07 68 07 72 19**, fonctionne sept jours sur sept. Dites simplement la pièce et ce que vous voyez, l’**exterminateur** vous indiquera quoi faire d’ici la visite.',
        'Une file de dix fourmis dans l’entrée est plus agaçante que grave. Prenez une photo, rangez ce qui les attire et demandez un devis tranquillement. Si le nombre grossit d’un jour à l’autre ou si des ailes apparaissent, repassez en mode **urgence** : la situation a changé, et le traitement aussi.',
      ],
    },
    mairieNote: 'Si les fourmis viennent d’une allée ou d’un parc d’Épinay-sur-Seine, il n’y a rien à déclarer tant qu’elles restent dehors. Pour un logement loué dont l’état se dégrade malgré plusieurs courriers, la mairie peut vous indiquer la marche à suivre.',
  },
}

export default fiche
