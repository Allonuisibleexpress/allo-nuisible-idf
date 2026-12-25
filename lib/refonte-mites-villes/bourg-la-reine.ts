// Mites à Bourg-la-Reine (25/12/2026). Angle : le temps dont on dispose. Dix minutes, une heure, un samedi, une saison : ce que l’on peut vraiment faire à chaque fois, dans une ville rythmée par sa gare.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/bourg-la-reine.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92014', 'Bourg-la-Reine')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Vous partez tôt, vous rentrez tard, et un papillon tourne au-dessus de la cafetière. Pas le temps d’y passer le week-end. À Bourg-la-Reine, nous partons de votre emploi du temps : ce que dix minutes permettent, ce qu’une soirée règle, et ce qu’il vaut mieux nous laisser pour en finir avec les mites.',
  societe: {
    titre: 'Société de désinsectisation à Bourg-la-Reine (92340) : des mites, et peu de temps à leur donner',
    paras: [
      'Une infestation de mites ne se mesure pas seulement en papillons, mais en soirées perdues. On trie un placard le mardi, on recommence le vendredi, on doute le dimanche. Le remède tient en une phrase : **ne travailler qu’au bon endroit**. Pour la **mite alimentaire**, ce sont les denrées sèches et le haut des murs de la cuisine. Pour la **mite des vêtements**, les lainages, les tapis, la plume et la soie. Une pièce de moins à fouiller, c’est une soirée de plus pour vous.',
      'Dans une commune de **1,86 km²** seulement, traversée d’un bout à l’autre par l’ancienne nationale 20 et desservie par le **RER B**, nous pensons à ceux qui ne rentrent que pour dîner. Votre part peut rester petite : quelques photos, un sac bien noué, une étagère libérée. Notre **société de désinsectisation** prend le reste, c’est-à-dire la recherche du foyer, le traitement et la surveillance.',
      'Les techniciens, tous **Certibiocide**, roulent depuis **Saint-Maurice** et acceptent les rendez-vous de soirée, du samedi et du dimanche, sans facturer l’horaire. Avant d’appeler, trente secondes suffisent pour écarter une méprise : si des insectes piquent la nuit, ce sont plutôt des [punaises de lit](/punaises-de-lit/bourg-la-reine), car aucune mite ne pique.',
    ],
  },
  chiffres: [
    { valeur: '11 311', texte: 'habitants au km² à Bourg-la-Reine, 21 019 au total : sur un si petit territoire, les cuisines sont proches et une mite alimentaire n’a qu’un palier à franchir.', source: GEO },
    { valeur: '80,4 %', texte: 'des logements réginaburgiens étaient des appartements en 2019, pour 19 % de maisons : dans quatre cas sur cinq, la visite commence par un appartement, et la cave ne vient qu’ensuite.', source: wiki('Bourg-la-Reine', 'logement en 2019 : 80,4 % d’appartements, 19 % de maisons') },
    { valeur: '30 à 300 jours', texte: 'pour une génération de mites alimentaires, une cinquantaine en temps ordinaire : plus vous attendez, plus les générations s’ajoutent.', source: WIKI_EN_PLODIA },
    { valeur: '4 jours', texte: 'au congélateur à −18 °C pour un petit sac de graines douteux : quelques secondes de votre temps, le froid fait le reste.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Bourg-la-Reine : combien de temps selon l’endroit où vous habitez ?',
    intro: 'L’Insee compte **huit secteurs** dans la commune, du Petit Chambord aux Bas-Coquarts. Un studio près des voies et une villa du sud ne réclament pas la même disponibilité. Voici l’ordre que nous suivrions chez vous.',
    zones: [
      {
        nom: 'Autour de la gare : le quart d’heure du soir',
        texte: 'Les deux branches de la ligne B se séparent à Bourg-la-Reine. Si vous descendez du train à la nuit tombée, gardez un quart d’heure : allumez une seule lampe dans la cuisine, attendez, comptez. La **mite alimentaire** se laisse voir plus facilement que l’autre. Ouvrez ensuite trois choses, la farine, les céréales, les fruits secs. Une photo de ce que vous trouvez, et votre soirée est finie. Le technicien reprendra à partir de là.',
        photo: photoVille('bourg-la-reine', 'quai-robinson.jpg', 'Quai de la gare de Bourg-la-Reine, voies en courbe et abri vitré', 'La **gare de Bourg-la-Reine** : un quart d’heure au retour du travail permet de trouver le premier indice.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Bourg-la-Reine_-_Quai_Robinson.jpg'),
      },
      {
        nom: 'La rue piétonne : le temps des courses',
        texte: 'Entre la gare et la mairie, la rue commerçante permet d’acheter vite, en petite quantité. C’est un atout contre les mites : un sachet fini dans la quinzaine n’a pas le temps de devenir un élevage. L’ennui vient du **double**, le paquet de riz racheté parce qu’on ne retrouvait plus le premier. Dans les immeubles anciens du centre, nous cherchons ce doublon derrière tout le reste, là où il attend depuis des mois.',
        photo: photoVille('bourg-la-reine', 'rue-pietonne.jpg', 'La rue piétonne commerçante du centre de Bourg-la-Reine', 'La **rue piétonne** : acheter peu et finir vite laisse moins de chances à la mite alimentaire.', 'Henrysalome', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Bourg-la-Reine_(la_rue_pi%C3%A9tonne).JPG'),
      },
      {
        nom: 'Les pavillons du sud et de l’est : une demi-journée bien employée',
        texte: 'Ici, les maisons l’emportent. Garage, abri, combles, cave : tout contrôler seul demanderait un week-end entier. Procédez par élimination. Ne regardez que les endroits où dorment de la **laine**, des **plumes** ou des **denrées**, et ignorez le reste. Un nid d’oiseau vide sous la toiture entre dans la liste, puisque ses plumes nourrissent la mite des vêtements. Si l’échelle vous manque, passez votre tour : c’est notre métier.',
        photo: photoVille('bourg-la-reine', 'pavillon-colombages.jpg', 'Villa à pans de bois rouges et toit de tuiles derrière un portail rouge à Bourg-la-Reine', 'Une **villa à pans de bois** : dans une maison, on gagne du temps en ne visant que la laine, la plume et les denrées.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Bourg_La_Reine_House_4.jpg'),
      },
      {
        nom: 'La Faïencerie : les horaires de la famille',
        texte: 'Au nord, ce secteur réunit une école, un gymnase, des résidences et quelques immeubles sociaux. Entre les devoirs et le bain, personne ne videra un cellier. Donnez plutôt une mission par personne : un enfant peut chercher les papillons, un adulte les croquettes, un autre les pulls rangés sans lavage. En une soirée, vous aurez une carte du logement. Nous l’utiliserons pour aller directement aux deux ou trois points suspects.',
        photo: photoVille('bourg-la-reine', 'ecole-faiencerie.jpg', 'Bâtiment ancien de l’école élémentaire de la Faïencerie à Bourg-la-Reine', 'L’**école de la Faïencerie** : en famille, une mission chacun, et le logement est passé en revue en une soirée.', 'YANN92340', 'CC0', 'https://commons.wikimedia.org/wiki/File:Bourg-la-Reine_-_B%C3%A2timent_ancien_de_l%27%C3%A9cole_%C3%A9l%C3%A9mentaire_publique_La_Fa%C3%AFencerie_en_2024.jpg'),
      },
      {
        nom: 'Le Clos Saint-Jacques et les résidences : le temps de la copropriété',
        texte: 'En immeuble, votre calendrier n’est plus le seul en jeu. Une cave à ouvrir suppose une clé, un local commun suppose un **syndic**, et une assemblée ne se réunit pas pour un tapis. N’attendez pas l’ordre du jour : votre appartement peut être traité tout de suite, et notre attestation servira d’appui pour demander le contrôle des parties communes. Deux démarches parallèles valent mieux qu’une longue file.',
        photo: photoVille('bourg-la-reine', 'clos-saint-jacques.jpg', 'Allée dallée du Clos Saint-Jacques à Bourg-la-Reine, treillage vert, haies et arceaux végétalisés', 'Le **Clos Saint-Jacques** : on traite chez soi sans attendre, et l’on saisit le syndic pour les caves.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Clos_Saint_Jacques_-_Bourg-la-Reine_(FR92)_-_2023-08-05_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Une minute pour identifier votre mite à Bourg-la-Reine',
    intro: 'Quatre images, une quinzaine de secondes chacune. Vous hésitez encore au bout ? Ne cherchez pas davantage, envoyez votre photo sur WhatsApp et passez à autre chose : nous vous répondons gratuitement.',
    items: [
      {
        nom: 'Premier coup d’œil : l’aile bicolore',
        texte: 'Au repos, l’insecte ressemble à un petit trait posé sur le mur. Approchez : le haut de l’aile est **gris pâle**, le bas **cuivré**. Affaire classée, c’est la pyrale des fruits secs, donc la **mite alimentaire**. Elle est venue pondre, et une seule ponte représente **de cent à trois cents œufs**. Le temps que vous passerez à la pourchasser serait mieux employé dans le placard.',
        photo: { ...PH_PYRALE, legende: 'Deux tons sur l’aile, une seconde pour conclure : **mite alimentaire**.' },
      },
      {
        nom: 'Deuxième coup d’œil : l’insecte au sol',
        texte: 'Un papillon sec sur une tablette vous épargne l’attente. La **double teinte** se lit encore. Prenez-le en photo, puis soulevez les paquets les plus proches. De la **soie**, un amas de grains, une larve claire de 12 à 14 mm qui rampe à l’écart de la nourriture : l’un des trois suffit pour savoir que la reproduction est en cours.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : inutile de guetter la suivante, la photo permet déjà de trancher.' },
      },
      {
        nom: 'Troisième coup d’œil : l’éclair doré',
        texte: 'Dans la chambre, tout va plus vite. À peine la porte ouverte, une bête **blonde** de moins d’un centimètre se glisse sous un revers. C’est la **mite des vêtements**, qui n’aime pas la clarté et ne prend aucune nourriture une fois adulte. Inutile de l’attraper. Retenez plutôt le vêtement sous lequel elle a disparu, et sortez celui-là en premier.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : elle fuit la lumière, mais sa cachette vous renseigne.' },
      },
      {
        nom: 'Dernier coup d’œil : le lainage lui-même',
        texte: 'Tendez le tissu devant une fenêtre. Des points de jour irréguliers, des **grains colorés** pris dans la maille, un bout de **tube soyeux** près d’une couture : les larves sont passées. Vérifiez les vêtements suspendus à gauche et à droite avant de refermer. Des mues poilues, sans fil de soie, racontent une autre histoire, celle de l’[anthrène](/blog/anthrenes-origine-traitement).',
        photo: { ...PH_DEGATS, legende: 'Un **lainage rongé** : tenu face au jour, il montre d’un coup tous les points d’attaque.' },
      },
    ],
  },
  local: {
    titre: 'Le temps joue pour les mites : comment elles profitent d’un agenda chargé à Bourg-la-Reine',
    paras: [
      'Elles aiment **ce que l’on remet à plus tard**. Le manteau à porter au pressing, resté sur sa chaise puis rangé tel quel. Le fond de flocons d’avoine que l’on finira « la semaine prochaine ». Le carton de la cave marqué « à trier ». Aucun de ces objets ne pose de problème le premier jour. Tous peuvent en poser un au bout d’une saison, car les larves recherchent l’immobilité et les traces de sueur dans la laine, l’oubli dans les denrées.',
      'Elles ont **leur propre horloge**, plus rapide en cuisine. À partir de 25 jours, une génération de mites alimentaires peut avoir remplacé la précédente. Si vous triez toutes les quatre semaines sans trouver la source, vous arrivez chaque fois un peu tard. La mite des vêtements est plus lente, entre un mois et **deux ans**, ce qui piège dans l’autre sens : le trou que vous voyez aujourd’hui a pu commencer l’hiver dernier.',
      'Elles ne connaissent **ni vacances ni hiver**. Un appartement qui reste chauffé pendant une absence continue de leur convenir, puisque la mite alimentaire se transforme en papillon vers 20 °C. Avant un départ, vider la poubelle ne suffit pas : pensez au sachet entamé et à la gamelle de croquettes. Au retour, le nombre d’insectes au plafond est un bon indicateur de ce qui s’est passé.',
      'Elles **profitent enfin du calendrier des autres**. Dans un immeuble de l’ancienne nationale, un voisin qui traite seul en mars, un autre en mai, un troisième jamais : la mite alimentaire circule de cuisine en cuisine et l’opération est à refaire. Un mot dans le hall, une date commune, et chacun y consacre une seule soirée. Nous pouvons enchaîner plusieurs appartements d’un même escalier, sur devis.',
    ],
  },
  intervention: {
    titre: 'Votre emploi du temps pendant un traitement contre les mites à Bourg-la-Reine (92340)',
    etapes: [
      { t: 'Avant : une pause suffit', x: 'Entre deux rendez-vous, envoyez une photo de l’insecte et une de la pièce. Nous vous rappelons avec l’espèce et le prix : **120 € TTC au départ, pour une pièce**. Appartement complet, maison ou commerce, le traitement fait l’objet d’un devis gratuit ([consulter les tarifs](/tarifs/mites)).' },
      { t: 'À l’arrivée : quelques questions, pas une de trop', x: 'Où, depuis quand, quels achats, quels textiles, quels animaux. Le technicien vérifie vos réponses sur le terrain : placards, coins de plafond, penderies, tapis, puis cave ou grenier. Vous n’avez pas besoin de le suivre partout, il vous appelle quand il tient le foyer.' },
      { t: 'Pendant : nous travaillons, vous restez joignable', x: 'Denrées atteintes mises en sac, **aspiration** des larves et des cocons, **vapeur sèche** sur ce qui la supporte. Les lainages sensibles sont orientés vers le **froid**. Si une fente profonde l’exige, un **insecticide** y est appliqué, et nous vous disons quand réutiliser le meuble.' },
      { t: 'Après : un regard par semaine', x: 'Un **piège à phéromones** se consulte en passant, sans y toucher. S’il ne montre rien de nouveau, tout va bien. S’il se remplit, vous appelez. L’attestation est dans vos papiers et la **garantie d’un an** court, avec nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Bourg-la-Reine (92340) : cinq emplois du temps, cinq solutions',
    cas: [
      { t: 'Le couple qui ne se croise que le soir', x: 'Situation type : l’un pense avoir tout jeté, l’autre a racheté la même farine. Deux paquets, un seul propre, et les papillons repartent. Nous proposons un rendez-vous en soirée, un tri devant les deux, puis le traitement des fentes. Une liste collée à l’intérieur du placard fait le reste.' },
      { t: 'L’appartement fermé pendant un long voyage', x: 'Imaginons un retour après plusieurs mois. Des adultes au plafond, une moquette clairsemée sous le lit. Deux espèces ont profité du calme. La cuisine se traite d’abord, car elle doit servir le lendemain ; la chambre suit, avec aspiration et vapeur sur les bords de la moquette.' },
      { t: 'La grand-mère qui garde tout', x: 'Imaginons un pavillon avec trois armoires de laine et des bocaux sans étiquette. Pas question de vider une vie en un après-midi. Nous ciblons les pièces atteintes, isolons le reste sous housse et fixons un ordre de tri que la famille suivra à son rythme.' },
      { t: 'Le déménagement dans trois jours', x: 'Situation type d’un bail qui s’achève. On ne traite pas des cartons fermés : on les ouvre par priorité, laine et denrées en tête. Les textiles qui ne peuvent être lavés partent sous emballage étanche, étiquetés « à congeler », et le logement vide est assaini avant la remise des clés.' },
      { t: 'La boutique qui ouvre à neuf heures', x: 'Imaginons un commerce du centre avec une étagère de fruits secs infestée. Fermer coûterait une journée. Le passage se fait avant l’ouverture ou après le rideau : lots écartés, rayonnage aspiré, fissures traitées loin des denrées. Le registre d’hygiène reçoit notre attestation.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location à Bourg-la-Reine : le calendrier décide de qui paie',
    paras: [
      '**Avant la remise des clés.** Un logement doit être livré sans infestation d’espèces nuisibles et de parasites, d’après l’article 6 de la **loi du 6 juillet 1989**. Des larves ou des cocons présents à cette date relèvent du propriétaire. La fiche de service-public.fr sur le logement décent le confirme. Consacrez cinq minutes de l’état des lieux aux placards : c’est là que tout se joue.',
      '**Pendant le bail.** Une mite rapportée dans un sac de riz ou une veste d’occasion devient l’affaire de l’occupant. La moitié des Réginaburgiens, 50,2 % en 2019, étaient propriétaires de leur logement : pour eux, la question ne se pose même pas. Pour les autres, prévenir le bailleur par un courriel reste utile, ne serait-ce que pour garder une date.',
      '**Dans les espaces partagés.** Le temps administratif reprend ses droits : le **syndic** doit être saisi, puis commander l’intervention. Le bailleur peut répercuter la désinsectisation des parties communes dans les charges locatives. Pour accélérer, joignez photos et attestation à votre demande, et lisez [les règles de partage des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Je rentre tard du travail : pouvez-vous traiter mes mites en soirée à Bourg-la-Reine ?', a: 'Oui, comme le samedi et le dimanche, et sans majoration. Donnez-nous votre heure de retour et le temps dont vous disposez. Nous prévoyons la visite en conséquence, et vous préparez seulement, avant le traitement, l’accès au placard ou à la penderie.' },
    { q: 'Quel est le prix d’un traitement anti-mites à Bourg-la-Reine ?', a: 'Pour une pièce, cuisine ou penderie, il commence à **120 € TTC**. Pour un logement entier ou un commerce, nous établissons un devis gratuit après vos photos. Les horaires décalés ne changent rien au montant. Voir les [tarifs contre les mites](/tarifs/mites).' },
    { q: 'Je n’ai que dix minutes ce soir : par quoi commencer contre des mites de cuisine ?', a: 'Par la farine, la semoule et les fruits secs. Penchez chaque paquet sous une lampe. Celui qui file ou qui colle va dans un sac noué, puis dehors. Le reste peut attendre notre avis. Ne passez pas ces dix minutes à lessiver : la source compte davantage que la propreté.' },
    { q: 'Et si je n’ai que dix minutes pour ma penderie ?', a: 'Sortez les trois lainages que vous portez le moins et regardez cols, revers et coutures. Trouvez-vous des trous ou de la soie ? Enfermez ces pièces dans un sac, sans les transporter ailleurs. Vous saurez au moins si le problème existe, et nous saurons où commencer.' },
    { q: 'Je pars en vacances demain et je viens de voir des mites : que faire ?', a: 'Jetez à l’extérieur le paquet suspect, enfermez les lainages troués, videz la gamelle du chat et emportez une photo. Vous pouvez nous l’envoyer pendant le trajet. Nous fixons le traitement pour votre retour, ou avant si une personne de confiance peut ouvrir.' },
    { q: 'Mon pavillon est au sud de la ville : combien d’endroits faut-il vraiment contrôler ?', a: 'Seulement ceux qui contiennent une nourriture possible. Pour la cuisine : placard, cellier, garage à croquettes. Pour la laine : armoires, tapis, malles, combles avec nid. Une cave remplie d’outils et de peinture peut être rayée de la liste.' },
    { q: 'Les immeubles de l’ancienne nationale 20 sont-ils plus touchés par les mites ?', a: 'Nous n’avons aucun chiffre qui le montre, et nous n’en inventerons pas. Ce qui change en immeuble, c’est la proximité : une mite alimentaire peut passer chez un voisin. La circulation automobile n’a rien à voir avec une infestation.' },
    { q: 'La Bièvre et l’ancien ru attirent-ils les mites dans les maisons ?', a: 'Non. Les mites de la maison ne dépendent pas d’un cours d’eau, encore moins d’un ru passé sous terre. Elles suivent les denrées sèches et les fibres animales. Une cave humide pose d’autres soucis ; pour vos lainages, demandez-vous surtout s’ils y dorment sans avoir été lavés.' },
    { q: 'J’achète dans la rue piétonne en petites quantités : est-ce une bonne protection ?', a: 'Elle aide. Un produit consommé rapidement laisse peu de temps à une larve. Le point faible reste le stock parallèle, celui que l’on constitue par peur de manquer. Un seul contenant fermé par denrée, et l’on ne rachète qu’une fois le bocal vide.' },
    { q: 'Combien de semaines une larve de mite des vêtements mange-t-elle ?', a: 'C’est très variable. Son cycle complet va d’un mois à deux ans selon la température et la nourriture. Dans une armoire fraîche, elle prolonge son séjour. N’attendez donc pas que l’infestation s’éteigne d’elle-même : le lavage et le traitement du meuble vont plus vite que la patience.' },
    { q: 'Est-ce plus rapide de tout racheter que de traiter ?', a: 'Non, et c’est plus cher. Des provisions neuves dans un placard garni de cocons seront visitées à leur tour. Des pulls neufs à côté d’un tapis infesté également. Traitez, attendez la confirmation du piège, rachetez ensuite.' },
    { q: 'Une bombe insecticide fait-elle gagner du temps ?', a: 'Elle en fait perdre. Elle abat les adultes présents, laisse œufs et larves dans le paquet et vous donne l’illusion d’une victoire. L’université du Kentucky est claire : sans retirer l’aliment infesté, la disparition des papillons ne résout rien. Et rien ne doit être pulvérisé près de la nourriture.' },
    { q: 'Le sèche-linge peut-il remplacer le pressing pour un lainage ?', a: 'Sa chaleur fait partie des moyens cités contre les larves, mais tous les lainages ne la supportent pas. Lisez l’étiquette. Si elle interdit le tambour, préférez le nettoyage à sec, ou le congélateur pendant au moins deux semaines entre −18 et −20 °C, dans un sac étanche.' },
    { q: 'Je suis allergique : les mites peuvent-elles déclencher quelque chose ?', a: 'Des réactions allergiques sont possibles avec la mite des vêtements. Aucune des deux espèces ne pique ni n’est réputée porteuse de maladie. Dites-nous votre allergie avant le rendez-vous, le technicien privilégiera l’aspiration et la vapeur. Pour les symptômes eux-mêmes, votre médecin reste le bon interlocuteur.' },
    { q: 'Mon chien laisse des croquettes partout : cela suffit-il à nourrir des mites ?', a: 'Oui, les croquettes font partie des denrées appréciées de la mite alimentaire. Le gros sac entrouvert est plus à craindre que la croquette isolée. Versez-le dans un bac à couvercle, passez l’aspirateur derrière la gamelle et regardez le fond de l’ancien sac avant de le jeter.' },
    { q: 'Pourquoi trouver un piège vide n’est-il pas une garantie ?', a: 'Parce qu’il ne concerne que les mâles d’une espèce donnée, et seulement s’ils volent à portée. Une armoire peut contenir des larves pendant que le piège de la cuisine reste blanc. Lisez-le comme un témoin parmi d’autres, avec l’état des paquets et des lainages.' },
    { q: 'Les restes de laine de mes tricots sont-ils à surveiller ?', a: 'Oui : une pelote est une réserve de nourriture qui ne bouge pas. Un sac transparent fermé par projet permet de voir la soie sans rien déballer. Si vous découvrez des fils coupés et des grains de couleur, isolez la pelote et photographiez-la.' },
    { q: 'Au bout de combien de temps saurai-je que c’est réglé ?', a: 'Quand plusieurs semaines passent sans larve ni soie nouvelle, et que les captures s’arrêtent. Quelques adultes tardifs peuvent apparaître avant cela, issus de cocons déjà formés. Le contraire, une reprise franche, relève de la garantie : un message et nous rouvrons le dossier.' },
    { q: 'Desservez-vous les villes autour de Bourg-la-Reine pour les mites ?', a: 'Oui : [Sceaux](/mites/sceaux), [Bagneux](/mites/bagneux), [Antony](/mites/antony), et côté Val-de-Marne [Cachan](/mites/cachan) et [L’Haÿ-les-Roses](/mites/l-hay-les-roses). Pour une autre adresse, la page [mites en Île-de-France](/services/mites) liste les communes.' },
    { q: 'Quel est le moyen le plus rapide de vous joindre ?', a: 'WhatsApp si vous avez une photo, le téléphone si vous avez une question : c’est le même numéro, **07 68 07 72 19**. Donnez l’espèce si vous la connaissez, la pièce et vos créneaux. L’**exterminateur** vous annonce un prix et l’on fixe la date.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Bourg-la-Reine', 'secteurs Insee, RD 920, RER B, rue piétonne, habitat et logement'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement anti-mites à Bourg-la-Reine (92340) : l’essentiel à lire entre deux trains',
      points: [
        '**Papillon en cuisine** : cherchez un paquet. **Papillon en chambre** : cherchez un lainage.',
        '**Dix minutes utiles** valent mieux qu’un samedi à lessiver la mauvaise pièce.',
        '**Prix** : 120 € TTC au départ pour une pièce, devis gratuit ensuite ([tarifs](/tarifs/mites)).',
        '**Rendez-vous** le soir et le week-end, sans majoration ; **urgence** possible.',
        '**Le foyer d’abord**, puis aspiration, vapeur sèche, froid, et insecticide dans les fentes seulement.',
        '**Rien sur les aliments**, rien sur les vêtements, rien sur la literie.',
        '**Garantie** : un an, avec nouveau passage si besoin.',
      ],
    },
    barometre: 'Les durées et les mesures données ici sont tirées de sources ouvertes, citées à la fin. Quand vous aurez un moment, deux lectures complètent la page : [la mite alimentaire dans la cuisine](/blog/mites-alimentaires-cuisine) et [la mite des vêtements, de l’œuf au trou](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Pas certain que ce soit une mite ? Deux raccourcis : le [comparatif des deux espèces](/blog/mites-alimentaires-ou-mites-des-vetements-difference) et l’outil photo [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Ce qui agit tout de suite, ce qui demande des semaines : les méthodes contre les mites',
      intro: 'Chaque technique a sa vitesse. Les connaître évite de déclarer trop tôt une victoire ou un échec.',
      items: [
        { t: 'Effet immédiat : l’aspiration', x: 'Ce qui entre dans le sac ne pondra plus. Embout étroit pour les perçages et les plinthes, brosse pour les tapis, sac évacué à la fin de la visite.' },
        { t: 'Effet immédiat : la vapeur sèche', x: 'La chaleur agit au contact, sur l’étagère, le joint ou l’envers d’un fauteuil. Elle ne protège pas la suite : si une source demeure, elle repeuplera l’endroit.' },
        { t: 'Effet lent : le froid', x: 'Deux semaines au minimum pour une étole ou un feutre. Le sac doit rester clos du début à la fin, y compris pendant le retour à température.' },
        { t: 'Effet de complément : l’insecticide ciblé', x: 'Déposé dans une fente, il va là où l’embout de l’aspirateur ne passe pas. Nous réservons ce traitement aux foyers étendus, hors de portée des aliments et du linge.' },
        { t: 'Effet nul, mais utile : le piège', x: 'Il ne soigne rien. Il raconte. Une ligne de moins chaque semaine sur votre carnet, et le traitement tient ses promesses.' },
      ],
    },
    pourquoi: {
      titre: 'Gagner du temps contre les mites : ce que notre équipe fait pour vous à Bourg-la-Reine',
      items: [
        { t: 'Elle identifie sans déplacement', x: 'Une image suffit dans bien des cas, et vous avez la réponse entre deux réunions.' },
        { t: 'Elle chiffre avant de venir', x: 'Pas de visite pour rien : vous connaissez le prix du traitement, puis vous choisissez.' },
        { t: 'Elle vise juste', x: 'Une **société de désinsectisation** voit des larves toute l’année et sait où regarder en premier.' },
        { t: 'Elle range derrière elle', x: 'Tablettes remises, sacs emportés hors du logement, consignes laissées par écrit.' },
        { t: 'Elle se fait oublier', x: 'Voiture banalisée si vous le souhaitez, et un horaire qui évite l’heure de pointe du hall.' },
        { t: 'Elle revient si besoin', x: 'Une année de garantie sur le traitement, sans avoir à raconter toute l’histoire une seconde fois.' },
      ],
    },
    attente: {
      titre: 'Avant votre rendez-vous à Bourg-la-Reine : cinq gestes courts, cinq pertes de temps',
      faire: [
        'Photographier **l’insecte et la pièce** en deux clichés.',
        'Nouer dans un sac le **paquet qui colle** et le descendre.',
        'Glisser une **étiquette** sur les housses déjà contrôlées.',
        'Retrouver les **doublons** au fond du placard.',
        'Prévoir la **clé** de la cave ou du garage.',
      ],
      eviter: [
        'Relaver toute la **vaisselle** du meuble touché.',
        'Chasser les **adultes** à la tapette soir après soir.',
        'Commander des **pièges** en espérant qu’ils suffiront.',
        'Enfermer un pull **sale** et remettre la lessive à plus tard.',
        'Traiter la chambre quand tout vole dans la **cuisine**.',
      ],
      note: 'Si vos lainages sont troués par une larve poilue et sans soie, lisez d’abord notre page sur [l’anthrène](/blog/anthrenes-origine-traitement) : vous éviterez de chercher le mauvais insecte.',
    },
    tarifsIntro: 'À Bourg-la-Reine, le devis dépend du nombre de pièces et de la facilité à atteindre le foyer. Plus vos photos sont précises, plus vite le montant est arrêté.',
    garantie: {
      titre: 'Après le traitement, combien de temps êtes-vous couvert à Bourg-la-Reine ?',
      paras: [
        'Un an, à compter de l’intervention. **Les premières semaines** sont une période de décrue : il peut sortir un adulte ici ou là, et votre seul travail consiste à regarder le piège. **Les mois suivants** devraient être silencieux. C’est en changeant de garde-robe que vous ferez la vraie vérification, cols et coutures en main.',
        'Une larve, un trou frais, une reprise des vols ? Écrivez sans attendre d’en être sûr. Nous revenons examiner ce qui a pu échapper à la première visite et reprenons le traitement si besoin. Ce que la garantie vous demande tient en deux habitudes brèves : fermer les bocaux, laver la laine avant de la ranger.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels de Bourg-la-Reine : intervenir sans perdre une journée',
      intro: 'Pour un commerce de la rue piétonne ou un atelier, l’heure de fermeture coûte plus que le traitement. Nous organisons tout autour de votre rideau.',
      items: [
        { t: 'Alimentation et restauration', x: 'Passage avant le premier service, contrôle des sacs ouverts, assainissement des rayonnages. Votre plan d’hygiène, exigé par le règlement (CE) n° 852/2004, reçoit un document daté.' },
        { t: 'Artisans du textile', x: 'Atelier traité en fin de semaine, laines et feutres isolés en bacs fermés. Les commandes en cours ne quittent pas leur étiquette.' },
        { t: 'Cabinets et bureaux', x: 'Un tapis de salle d’attente, un placard à goûter : deux foyers discrets, traités pendant que les locaux sont vides.' },
        { t: 'Agences et bailleurs', x: 'Entre deux locataires, un logement vide se traite plus vite. Prévenez-nous dès le préavis, et l’attestation accompagne l’état des lieux.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les mites quand on n’a pas le temps : cinq habitudes très courtes',
      items: [
        { t: 'Au retour des courses', x: 'Verser, fermer, jeter le carton. Trois gestes, et la denrée est à l’abri.' },
        { t: 'Un dimanche sur quatre', x: 'Ouvrir une seule étagère, pas tout le meuble. En quelques mois, la cuisine entière a été vue.' },
        { t: 'Au premier pull rangé', x: 'Demander : est-il propre ? Si la réponse est non, il retourne au panier à linge, pas dans la pile.' },
        { t: 'Avant les vacances', x: 'Finir ou congeler les fonds de sachets, vider la gamelle, fermer la penderie sur du linge lavé.' },
        { t: 'Une fois par an', x: 'Lever les tapis, monter voir les combles, relire les étiquettes de cave. Une heure entière, la seule de la liste.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Bourg-la-Reine (92340) : quand chaque jour compte',
      paras: [
        'L’état des lieux de sortie approche, un buffet de fête se prépare dans une cuisine infestée, un manteau de fourrure confié par un proche est en train de se dégarnir : ne remettez pas l’appel au week-end. Nous répondons sept jours sur sept et plaçons les situations d’**urgence** en tête de tournée, au tarif habituel.',
        'Un message sur WhatsApp ou un appel au **07 68 07 72 19**, et vous savez quoi isoler, combien cela coûtera et quand le technicien arrivera depuis Saint-Maurice. L’**exterminateur** s’occupe du foyer, vous reprenez le cours de votre journée.',
      ],
    },
    mairieNote: 'Écrire à la **mairie** de Bourg-la-Reine pour des mites dans un placard vous ferait perdre du temps : l’affaire est privée. Contactez le **syndic** pour une cave commune, le **bailleur** pour une infestation antérieure à votre arrivée, et le service d’hygiène seulement devant un logement insalubre.',
  },
}

export default fiche
