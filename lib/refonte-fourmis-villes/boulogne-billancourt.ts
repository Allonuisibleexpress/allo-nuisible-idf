// Fourmis à Boulogne-Billancourt (92100) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (92012) ; Insee, dossier complet RP 2023 (logements, pièces, périodes, ménages, hôtels) ;
// Wikipédia (plaine basse, sols de sables et graviers, blanchisserie, puits, crue de 1910, bâti, quartiers, parkings, métro).
// Angle : une ville d’appartements où la pleine terre est rare, sur un sol de sable ; la fourmi arrive par le balcon, la cour ou la gaine.
// Voisines avec page fourmis : Issy-les-Moulineaux, Meudon. Pas de page département fourmis : aucun lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92012', 'Boulogne-Billancourt')
const INSEE = { label: 'Insee, dossier complet, Boulogne-Billancourt (92012) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92012' }
const WIKI_BB = wiki('Boulogne-Billancourt', 'plaine basse et boucle de la Seine, sols de sables et de graviers, blanchisserie et puits, crue de 1910, bâti, quartiers, parkings, métro')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une maison pour quarante-trois appartements : à Boulogne-Billancourt, la fourmi qui longe votre évier n’a pas forcément de jardin derrière elle. Elle peut venir d’un bac de balcon, d’une cour pavée, d’un parking ou des cloisons de l’immeuble. Nous cherchons d’abord d’où elle part, puis nous visons la reine avec un gel appât choisi pour son espèce.',
  societe: {
    titre: 'Société de désinsectisation à Boulogne-Billancourt (92100) : des fourmis dans une ville où la terre se fait rare',
    paras: [
      'Prenez **119 019 habitants**, posez-les sur **6,15 km²** : vous obtenez **19 346 habitants au km²** (geo.api.gouv.fr) et la commune la plus peuplée des Hauts-de-Seine. Hors des parcs et des terrains de sport, tout y est bâti, note Wikipédia, qui compare le tissu boulonnais à celui de Paris. L’Insee y dénombre **66 063 appartements** et seulement **1 518 maisons** en 2023. Une page sur les fourmis de pelouse passerait donc à côté du sujet.',
      'Ici, le travail d’une **société de désinsectisation** commence par une enquête d’étage. La colonie loge-t-elle dehors, dans un massif, une cour, une jardinière ? Ou bien dedans, derrière une plinthe tiède, dans une gaine, dans l’encadrement d’une fenêtre qui a pris l’eau ? De la réponse dépendent le produit, l’endroit où le déposer et les personnes à prévenir : vous seul, le voisin du dessous ou le **syndic**.',
      'Allo Nuisible IDF part de **Saint-Maurice**, sept jours sur sept, soirs et week-ends compris, avec des techniciens titulaires du **Certibiocide**. Si l’insecte photographié n’est pas une fourmi, nous vous orientons : nous traitons aussi les [puces](/puces/boulogne-billancourt), les [punaises de lit](/punaises-de-lit/boulogne-billancourt) et les [anthrènes des lainages](/anthrenes/boulogne-billancourt) dans la commune.',
    ],
  },
  chiffres: [
    { valeur: '96,6 %', texte: 'des logements boulonnais sont des appartements (Insee, 2023). Dans un immeuble, une piste de fourmis passe d’un lot à l’autre : le point où vous la voyez n’est pas toujours celui où elle commence.', source: INSEE },
    { valeur: '27 294', texte: 'résidences principales n’ont qu’une ou deux pièces, soit près de 46 % du total. Dans un studio, la cuisine, le lit et la poubelle se touchent : quelques gouttes d’appât bien placées comptent plus qu’un produit répandu.', source: INSEE },
    { valeur: '1,5 à 2,5 mm', texte: 'pour une ouvrière de fourmi pharaon, l’espèce jaune pâle qui passe toute l’année dans les immeubles chauffés. On la prend facilement pour une miette qui bouge.', source: WIKI_PHARAON },
    { valeur: '5 à 10 jours', texte: 'c’est le temps qu’il faut pour voir nettement moins de fourmis avec un appât, d’après l’université de Californie. La colonie entière peut réclamer plusieurs semaines.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'D’où viennent les fourmis à Boulogne-Billancourt ? Cinq décors, cinq pistes',
    intro: 'La ville compte six quartiers : Parchamp-Albert-Kahn, Princes-Marmottan, Silly-Gallieni, Centre-Ville, République-Point du Jour et Billancourt-Rives de Seine. Plutôt que de les réciter, nous avons retenu cinq types de lieux que vous reconnaîtrez en bas de chez vous, et la question que chacun pose à notre technicien.',
    zones: [
      {
        nom: 'Le souvenir des blanchisseurs : dalles, bacs et allées de résidence',
        texte: 'Au nord-ouest, l’ancien quartier des blanchisseurs a grandi sur un sol pauvre et plat, où l’on trouvait l’eau sans creuser profond, raconte Wikipédia. Le nom de l’allée des Blanchisseuses rappelle ce métier. On y voit ce que montrent bien des résidences : un revêtement continu, des bacs de pierre, une haie, des herbes le long d’un mur. Pour une colonie, le bac est une île de terre. Quand une file entre au rez-de-chaussée, nous regardons si elle sort d’une fissure entre le bac et le revêtement.',
        photo: photoVille('boulogne-billancourt', 'allee-des-blanchisseuses.jpg', 'Cour avec escalier hélicoïdal métallique et résidence à balcons, allée des Blanchisseuses à Boulogne-Billancourt', 'L’**allée des Blanchisseuses** : autour d’une cour revêtue, les bacs et le pied des haies sont les premiers endroits à regarder quand une file de fourmis monte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Blanchisseuses_-_Boulogne-Billancourt_(FR92)_-_2023-09-01_-_1.jpg'),
      },
      {
        nom: 'Les voies privées sous les arbres',
        texte: 'Du gravier, une bordure, des feuilles mortes, une clôture prise dans les arbustes : la villa Persane montre l’envers très vert d’une ville minérale. Dans ce genre d’allée, des fourmis dehors n’ont rien d’anormal, et l’université du Kentucky rappelle qu’elles aèrent le sol. Le tri se fait à la porte. Si les ouvrières franchissent le seuil d’un logement, nous traitons cette entrée. Si elles restent sous le gravier, nous vous conseillons de les y laisser.',
        photo: photoVille('boulogne-billancourt', 'villa-persane.jpg', 'Voie privée en gravier sous les arbres, entre grilles et haies, villa Persane à Boulogne-Billancourt', 'La **villa Persane**, gravier et feuillage : dehors, les fourmis font leur travail ; c’est au seuil des logements que le nôtre commence.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Persane_-_Boulogne-Billancourt_(FR92)_-_2023-09-02_-_1.jpg'),
      },
      {
        nom: 'Les petites façades de brique sur rue',
        texte: 'Maisons ouvrières et petits immeubles de brique font partie du patrimoine décrit par Wikipédia. Rue Reinhardt, une façade rouge repose sur un soubassement de moellons, avec une marche, une grille d’aération et une porte cintrée au ras du trottoir. Chaque élément est un passage possible : un joint creusé entre deux pierres, une grille sans maille fine, un bas de porte usé. Le technicien suit la file jusqu’à l’un d’eux, dépose l’appât, puis indique le joint à refaire.',
        photo: photoVille('boulogne-billancourt', 'rue-reinhardt.jpg', 'Maison de brique rouge à soubassement de pierre et porte cintrée, rue Reinhardt à Boulogne-Billancourt', '**Rue Reinhardt** : soubassement de pierre, aération et marche au niveau du trottoir, trois détails que nous examinons sur ce type de façade.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Reinhardt_-_Boulogne-Billancourt_(FR92)_-_2023-09-02_-_2.jpg'),
      },
      {
        nom: 'Le sud reconstruit : grands balcons et parc de Billancourt',
        texte: 'Sur les anciens terrains automobiles, l’écoquartier du Trapèze a fait pousser des immeubles récents à longs balcons, face aux pelouses. Un bâtiment neuf n’arrête pas une fourmi : il lui propose des joints de dilatation, des bacs plantés, des passages de câbles. Sur une terrasse d’étage, nous soulevons la soucoupe des pots et regardons le terreau avant d’accuser le parc. Un nid tient très bien dans une jardinière, et l’occupant l’arrose lui-même.',
        photo: photoVille('boulogne-billancourt', 'parc-de-billancourt.jpg', 'Les pelouses et les plantations du parc de Billancourt', 'Le **parc de Billancourt** et les façades à balcons qui le bordent : à l’étage, une jardinière se contrôle avec le même soin que la pelouse.', 'Thomon', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_de_Billancourt.jpg'),
      },
      {
        nom: 'Jardins et vérandas du côté d’Albert-Kahn',
        texte: 'Le palmarium des jardins Albert-Kahn, tout en verre et en montants blancs, fait penser aux vérandas et aux bow-windows que l’on ouvre sur un salon. Une véranda est un lieu à part pour les fourmis : tiède, lumineuse, garnie de plantes en pot, avec un rail de baie rarement étanche d’un bout à l’autre. Chez vous, vérifiez le bas des montants et les coins où l’eau de condensation stagne. Un cadre en bois qui reste mouillé peut attirer la charpentière.',
        photo: photoVille('boulogne-billancourt', 'albert-kahn-palmarium.jpg', 'La serre du palmarium dans les jardins Albert-Kahn', 'Le **palmarium des jardins Albert-Kahn** : chez un particulier, une véranda se contrôle au rail de la baie et au pied des pots.', 'Titlutin', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Palmarium,_serre_du_jardin_Albert_Kahn_-_2024.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle fourmi dans votre appartement de Boulogne-Billancourt ? Quatre portraits',
    intro: 'Deux questions suffisent pour commencer : combien mesure-t-elle, et la voyez-vous en janvier ? Une petite fourmi claire en plein hiver et une grande noire en mai ne relèvent pas du même traitement. Voici les quatre espèces à comparer avec votre photo.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Elle mesure **3 à 5 mm** et vit en colonies de **5 000 à 15 000** individus selon la saison. Son nom trompe les citadins : pas besoin de jardin, un massif de résidence, un joint de cour ou un grand bac lui conviennent. Elle marche en file, revient chaque jour par le même trajet et vise le sucre. Sa reine peut vivre une vingtaine d’années, d’où des retours réguliers au même endroit si l’on n’a écrasé que les ouvrières.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Boulogne, un bac de terrasse ou une cour pavée lui suffit pour s’installer.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Jaune pâle, à peine **1,5 à 2,5 mm** : c’est l’espèce des **bâtiments chauffés**, immeubles, hôpitaux ou résidences. Elle ne dépend ni du printemps ni de la terre. Cherchez-la près de l’évier, autour d’un tuyau d’eau chaude, derrière une plaque de prise. Comme elle peut occuper plusieurs logements d’un même immeuble, une bombe tirée dans une seule cuisine ne règle rien. Il faut un appât, de la patience et la liste des voisins touchés.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : minuscule et claire, elle se plaît dans un immeuble chauffé, hiver compris.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Avec **7 à 15 mm** pour une ouvrière et environ **19 mm** pour la reine, impossible de la confondre avec la précédente. Elle ne mange pas le bois, elle y creuse son logis, dans une pièce **humide ou abîmée** : appui de fenêtre qui prend la pluie, bas de porte de cave, caillebotis de balcon. Ses vols ont lieu surtout en mai et juin, parfois jusqu’en août. La sciure sous une boiserie est l’indice à photographier.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : en appartement, elle conduit à une fenêtre ou à un bois de balcon qui a pris l’eau.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Petite, brun foncé, elle niche sous les **pavés**, les **dalles** et dans l’herbe rase. À Boulogne, pensez aux cours intérieures, aux abords de parking et aux rez-de-jardin. Un petit tas de sable fin entre deux dalles la trahit. Tant qu’elle reste dehors, rien à faire. Si elle passe sous une porte-fenêtre, on traite l’entrée, puis on ferme le joint.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, la **fourmi des gazons** : dans une cour boulonnaise, de petits tas de sable entre les dalles signalent sa présence.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Boulogne-Billancourt : ce que changent le sable, la Seine et les logements fermés',
    paras: [
      'Le sous-sol boulonnais est fait de **sables, d’alluvions et de graviers**, indique Wikipédia, au point que les cultures y donnaient peu. Ce qui décourageait le laboureur n’a rien pour gêner une fourmi, qui creuse sans peine un sol meuble. Voilà pourquoi une cour refaite l’an dernier peut déjà laisser voir de petits monticules : l’ouvrière remonte le sable par le premier joint ouvert.',
      'La Seine borde la commune au sud et à l’ouest, et l’eau se trouve à faible profondeur. La ville est exposée aux grandes crues, comme celle de **1910**. Pour nous, le sujet n’est pas l’inondation mais ce qui en reste : une porte de cave gonflée, une huisserie de parking piquée, un placage qui se décolle. Un bois resté humide est exactement ce que cherche la charpentière. Nous réglons la présence des insectes ; la fuite ou l’infiltration, elle, relève d’un artisan.',
      'Autre particularité, **4 060 logements** sont ici des résidences secondaires ou occasionnelles, selon l’Insee. Un pied-à-terre fermé trois semaines laisse le champ libre : une goutte de sirop au fond d’un placard, une corbeille de fruits oubliée, et la file est bien établie au retour. Avant un départ, videz la poubelle, rincez l’évier et arrosez les bacs sans noyer les soucoupes.',
      'Un cinquième des résidences principales datent d’avant 1946, et près de 28 % ont été construites entre 1946 et 1970. Dans ces immeubles, des décennies de rénovations ont laissé des percements autour des colonnes d’eau et de chauffage. L’université du Kentucky conseille de **remonter la piste** jusqu’à l’entrée, puis de calfeutrer seuils, fenêtres, passages de tuyaux et de câbles. En appartement, ce sont ces passages, plus que les fissures de façade, qui occupent l’essentiel de notre visite.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Boulogne-Billancourt (92100) : quatre temps, du balcon à la gaine',
    etapes: [
      { t: 'Vous photographiez, nous nommons', x: 'Une image nette sur WhatsApp, avec une pièce de monnaie pour l’échelle, l’étage et la pièce concernée : cela suffit en général pour reconnaître l’espèce. Le devis est gratuit et donné avant le déplacement. En appartement, le traitement démarre à **120 € TTC** ; une maison, un commerce ou un immeuble se chiffrent sur devis ([détail des tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'La recherche, porte par porte', x: 'Le technicien observe la file sans la déranger. Il inspecte l’évier, les plinthes, les prises, la salle d’eau, puis le balcon et ses pots. Si la trace part vers une gaine ou une cour, il demande l’accès aux parties communes. Objectif : distinguer une colonie du dehors d’une colonie qui vit dans l’immeuble.' },
      { t: 'L’appât, puis le nid quand on peut l’atteindre', x: 'Un **gel appât professionnel** convenant à l’espèce est posé sur le trajet, en points discrets. Les ouvrières le rapportent et le partagent, jusqu’à la reine : c’est ce qui permet l’élimination de la colonie. Un nid accessible, dans un bac, une boiserie ou sous une dalle, reçoit en plus un traitement ciblé.' },
      { t: 'Le contrôle et les ouvertures à fermer', x: 'En général, l’effet se voit sous **48 h**. Nous contrôlons, un second passage est fait si besoin, et les entrées repérées sont colmatées. La garantie est d’**un an** sur les zones traitées. Une attestation peut être remise à votre bailleur, à votre syndic ou lors d’un contrôle d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Boulogne-Billancourt (92100) : cinq situations types en immeuble',
    cas: [
      { t: 'Cas type n° 1 : le studio et la file derrière l’évier', x: 'Une pièce unique, une crédence, des fourmis noires au réveil. Dans si peu d’espace, pas question d’asperger près du lit et de la vaisselle. L’appât se glisse dans la fente entre plan de travail et mur, là où la file disparaît. On garde l’évier sec le soir et le sucre dans un bocal.' },
      { t: 'Cas type n° 2 : la jardinière du sixième étage', x: 'Personne ne comprend comment des fourmis montent si haut. Elles n’ont pas forcément grimpé : le nid peut être dans un bac rempli de terreau. On dépote si possible, on traite le nid sur place, puis on contrôle le rail de la baie par lequel les ouvrières passaient au salon.' },
      { t: 'Cas type n° 3 : des fourmis claires dans trois logements d’une même colonne', x: 'Salle de bains au deuxième, cuisine au troisième, buanderie au quatrième : l’alignement évoque la fourmi pharaon et une gaine commune. Un traitement isolé laisserait des foyers actifs. L’idéal est que le syndic fasse visiter toute la colonne et que l’appât soit posé partout au même moment.' },
      { t: 'Cas type n° 4 : le retour dans un pied-à-terre', x: 'Après un mois d’absence, une colonne traverse la cuisine vers un pot de miel mal fermé. On retire la nourriture sans laver la piste, on appelle, et l’appât devient le seul repas disponible. Pour les absences suivantes, un placard vidé et un joint refait valent mieux qu’un piège du commerce.' },
      { t: 'Cas type n° 5 : la sciure sous une vieille fenêtre', x: 'Un petit cône clair se reforme sur l’appui après chaque coup d’éponge. De grandes fourmis sombres sortent le soir. Notre exterminateur sonde le bois, traite les galeries accessibles et vous signale la pièce à remplacer. Sans réparation de l’étanchéité, un nouveau nid resterait possible.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis dans un immeuble de Boulogne-Billancourt : bailleur, occupant, syndic, qui fait quoi ?',
    paras: [
      'Plus d’un ménage boulonnais sur deux est locataire (**52,9 %** en 2023, d’après l’Insee). L’article 6 de la loi du 6 juillet 1989 demande au bailleur de remettre un logement **décent**, et service-public.fr précise que cela suppose l’absence d’animaux nuisibles et de parasites. Si les fourmis étaient là à l’entrée dans les lieux, ou si elles suivent un défaut du bâtiment, écrivez au propriétaire avec des photos datées.',
      'Dans les parties communes, cour, gaine, parking ou local à vélos, l’interlocuteur est le **syndic**. La désinsectisation de ces espaces figure parmi les charges que le bailleur peut récupérer auprès du locataire. Un message groupé, signé de plusieurs étages et accompagné d’un relevé des logements touchés, aide le syndic à décider d’un traitement d’ensemble.',
      'Quand l’origine reste discutée, évitez de trancher sur le palier. Notre diagnostic indique l’espèce et l’endroit d’où part la piste, ce qui donne une base concrète. En cas de désaccord, l’**ADIL** renseigne gratuitement et un conciliateur de justice peut être saisi. Pour aller plus loin : [nuisibles en location ou en copropriété, qui paie](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement contre les fourmis dans un appartement boulonnais ?', a: 'Le tarif commence à **120 € TTC** pour un appartement. Le devis est gratuit et se fait sur photo : espèce, étage, nombre de pièces où vous voyez des fourmis. Pour un immeuble, une maison ou un restaurant, le prix est établi sur devis. Tout est expliqué sur la page [tarifs fourmis](/tarifs/fourmis).' },
    { q: 'J’habite au cinquième étage à Boulogne : comment des fourmis arrivent-elles jusque-là ?', a: 'Par une gaine, une façade ou, plus simplement, avec un sac de terreau ou une plante. À cette hauteur, regardez d’abord vos bacs : soulevez les pots et observez la terre après l’arrosage. Si le balcon est vide et que les fourmis sont claires et minuscules, la piste intérieure devient la plus probable.' },
    { q: 'Des fourmis en plein mois de janvier dans un immeuble de Billancourt, est-ce normal ?', a: 'Ce n’est pas le comportement attendu d’une colonie de jardin, au repos par temps froid. Une petite fourmi jaune pâle visible tout l’hiver fait penser à la pharaon, qui vit à l’année dans les bâtiments chauffés. Capturez-en une sur du ruban adhésif, photographiez-la et prévenez le gardien ou le syndic.' },
    { q: 'Le bois de Boulogne tout proche envoie-t-il des fourmis dans les appartements ?', a: 'Non, une ouvrière cherche sa nourriture autour de son nid, pas à travers la ville. Si vous en voyez dans un logement du nord de la commune, le nid est à chercher près de l’immeuble : massif, cour, balcon ou mur. Les vols de reines, eux, peuvent amener une fondatrice depuis un espace vert.' },
    { q: 'Notre rez-de-jardin donne sur une pelouse de résidence : qui doit traiter ?', a: 'Tout dépend du nid. S’il se trouve dans la partie commune, parlez-en au syndic avant d’y verser quoi que ce soit. S’il est chez vous ou si seule l’entrée pose problème, nous intervenons sur votre seuil. Dans les deux cas, le règlement de copropriété dit à qui revient l’entretien du jardin.' },
    { q: 'Le sol sableux de Boulogne favorise-t-il les fourmis ?', a: 'Un sol meuble se creuse facilement, c’est un fait, et la commune repose sur des sables et des graviers. Cela explique les petits tas entre les dalles d’une cour, sans dire combien de colonies s’y trouvent. Ces tas ne justifient pas un traitement si aucune fourmi n’entre dans le bâtiment.' },
    { q: 'Je pars régulièrement en déplacement : que faire avant de fermer l’appartement ?', a: 'Videz la poubelle, enfermez sucre, miel et biscuits, rincez les bouteilles à recycler et passez un coup d’éponge sous le grille-pain. Vérifiez aussi le joint sous l’évier. Si une piste existe déjà, faites-la traiter avant le départ : l’appât travaille pendant votre absence.' },
    { q: 'Des travaux dans l’immeuble peuvent-ils faire sortir des fourmis ?', a: 'Oui, ouvrir une cloison, déposer un parquet ou refaire une terrasse peut mettre à nu un nid ou couper une piste habituelle. Les ouvrières cherchent alors un autre chemin. Demandez à l’entreprise de ne pas pulvériser, prenez des photos et faites identifier l’espèce avant de refermer.' },
    { q: 'J’ai un restaurant route de la Reine : comment traiter sans fermer ?', a: 'L’appât est posé hors service, à distance des denrées et des plans de travail, en quantités minuscules. Rien n’est pulvérisé sur les surfaces de préparation. Vous recevez une attestation à classer dans votre dossier d’hygiène, le règlement (CE) 852/2004 imposant de maîtriser les nuisibles.' },
    { q: 'Les fourmis peuvent-elles venir du parking souterrain ?', a: 'C’est possible si une fissure, une gaine ou une rampe relie le parking à la terre voisine. Le stationnement boulonnais est surtout souterrain, d’où l’intérêt de vérifier. Suivez la file au niveau de la porte palière basse ou du local technique, puis signalez ce point au gestionnaire.' },
    { q: 'Des fourmis avec des ailes sont apparues dans mon séjour : que signifient-elles ?', a: 'Ce sont des reproducteurs prêts à s’envoler. S’il y en a une ou deux près d’une fenêtre ouverte, elles viennent sans doute du dehors. Si elles sortent d’une plinthe ou d’un cadre, le nid est dans le bâti. Notre article sur les [fourmis volantes à la maison](/blog/fourmis-volantes-maison) aide à faire la différence.' },
    { q: 'La bombe du supermarché n’a servi à rien, pourquoi ?', a: 'Elle tue les ouvrières visibles, pas la reine ni le nid, explique l’université de Californie. Les fourmis reviennent donc dès que la colonie renvoie des ouvrières. De plus, un insecticide répandu sur la piste détourne les survivantes de l’appât. Dites-nous ce que vous avez utilisé et à quel endroit.' },
    { q: 'Comment travaillez-vous quand un bébé ou un chat vit dans un deux-pièces ?', a: 'Nous choisissons des points hors d’atteinte : fond de fente, arrière d’un meuble fixe, dessous d’évier fermé. Le technicien vous montre chaque emplacement. Prévenez-nous lors de la prise de rendez-vous, et gardez les gamelles loin de la piste pendant que l’appât agit.' },
    { q: 'Au bout de combien de temps ne verrai-je plus de fourmis ?', a: 'La baisse se remarque en général sous 48 h. Il est normal d’en croiser encore ensuite, puisque l’appât doit circuler dans toute la colonie. Selon sa taille et l’espèce, l’extinction complète peut demander plusieurs semaines. Une hausse passagère autour des gouttes signifie qu’elles se nourrissent.' },
    { q: 'Puis-je nettoyer ma cuisine après la pose du gel ?', a: 'Oui, sauf sur les points déposés et le long de la piste. Lavez la table, les plaques et le plan de travail avec une éponge humide, sans javel près des gouttes. Le technicien délimite la petite zone à laisser en l’état et vous dit quand la reprendre.' },
    { q: 'Que se passe-t-il si les fourmis reviennent dans l’année ?', a: 'La garantie d’un an couvre les zones traitées. Vous nous envoyez une photo, nous vérifions qu’il s’agit de la même espèce et du même secteur, puis nous complétons le traitement. Si la source est ailleurs, par exemple dans une partie commune jamais traitée, nous vous l’indiquons clairement.' },
    { q: 'Mes voisins refusent d’en parler : puis-je traiter seul mon appartement ?', a: 'Oui, et c’est suffisant quand la colonie vient d’un balcon ou de la cour. Avec la fourmi pharaon, un seul logement traité risque de ne pas suffire. Dans ce cas, passez par le syndic : un mot affiché dans le hall, sans accuser personne, fait remonter plus de signalements qu’une discussion de palier.' },
    { q: 'Intervenez-vous en urgence le week-end à Boulogne-Billancourt ?', a: 'Oui, nous travaillons sept jours sur sept, soirs et week-ends compris. Appelez le **07 68 07 72 19** en précisant ce qui presse : chambre d’enfant, commerce, essaimage dans le salon. Le créneau vous est annoncé au téléphone, après examen de votre photo.' },
    { q: 'Traitez-vous aussi les communes autour de Boulogne-Billancourt ?', a: 'Oui. De l’autre côté de la Seine, voyez nos pages [fourmis à Issy-les-Moulineaux](/fourmis/issy-les-moulineaux) et [fourmis à Meudon](/fourmis/meudon). Nous nous déplaçons également dans le 16e arrondissement de Paris, à Sèvres et à Saint-Cloud, avec la même méthode, décrite sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'Quelles informations envoyer pour recevoir un devis exact ?', a: 'Une photo de la fourmi, une autre du trajet, l’étage, la surface et les produits déjà utilisés. Précisez si vous avez un balcon planté et si des voisins sont touchés. Envoyez le tout par WhatsApp ou dites-le-nous au 07 68 07 72 19 : le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO, INSEE, WIKI_BB, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS,
    KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Boulogne-Billancourt (92100) : 7 repères pour un appartement',
      points: [
        '**Budget** : dès 120 € TTC en appartement, sur devis pour une maison, un commerce ou un immeuble.',
        '**Premier réflexe** : regarder le balcon et ses bacs avant de soupçonner la rue.',
        '**Signal d’hiver** : une fourmi jaune pâle en janvier évoque la pharaon : prévenez le syndic.',
        '**Signal de bois** : de la sciure sous une fenêtre évoque la charpentière et un bois qui a pris l’eau.',
        '**Méthode** : un gel appât rapporté au nid, jusqu’à la reine, plutôt qu’une bombe.',
        '**Garantie d’un an** sur les zones traitées, attestation pour le bailleur ou le syndic.',
        '**Contact** : 7j/7 au 07 68 07 72 19 ou par photo sur WhatsApp, véhicule discret sur demande.',
      ],
    },
    barometre: 'Les tailles d’ouvrières et les durées d’action citées ici viennent de fiches universitaires et encyclopédiques, les chiffres du logement viennent de l’Insee. Tout est listé en bas de page. Pour comparer davantage d’espèces en photo, ouvrez notre page [fourmis d’Île-de-France](/fourmis).',
    interventionNote: 'Un doute sur l’insecte ? Notre [outil pour identifier un nuisible](/identifier-nuisible) vous guide en quelques questions. Un nid de papier gris sous une corniche, lui, concerne plutôt la page [nids de guêpes à Boulogne-Billancourt](/destruction-nid-guepes/boulogne-billancourt).',
    methodes: {
      titre: 'Notre traitement anti-fourmis à Boulogne-Billancourt, adapté à la vie en immeuble',
      intro: 'Peu de place, des voisins de tous côtés, une cuisine que l’on utilise le soir même : la méthode doit tenir compte de tout cela.',
      items: [
        { t: 'Lire la file', x: 'Avant toute goutte de produit, on regarde. Sens de marche, heure de passage, endroit où les ouvrières disparaissent : ce temps d’observation évite un traitement posé contre la mauvaise cloison.' },
        { t: 'Poser peu, au bon endroit', x: 'Le gel appât se dépose en points minuscules sur le trajet. Dans une petite cuisine, cela évite de charger l’air et les surfaces, et les fourmis font elles-mêmes le transport jusqu’au nid.' },
        { t: 'Aller au nid quand il se montre', x: 'Bac de terrasse, dessous de dalle, cadre de fenêtre : un nid accessible est traité directement. S’il se cache dans une gaine, l’appât reste le seul moyen raisonnable de l’atteindre.' },
        { t: 'Fermer derrière elles', x: 'Collerette de tuyau, plinthe décollée, rail de baie : ces ouvertures sont colmatées une fois la piste éteinte. Les boucher trop tôt pousserait les ouvrières vers une autre sortie, par exemple chez le voisin.' },
        { t: 'Renoncer au fumigène', x: 'L’université du Kentucky est claire sur les diffuseurs automatiques : ils n’atteignent pas les insectes cachés. Dans un immeuble, ils obligent surtout à évacuer et à tout nettoyer, pour une colonie intacte.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Boulogne-Billancourt : ce que vous pouvez attendre de notre passage',
      items: [
        { t: 'Un avis avant un devis', x: 'Si votre photo montre deux éclaireuses égarées, nous vous le disons et vous donnons les gestes à faire.' },
        { t: 'Une espèce nommée', x: 'Le choix de l’appât en découle ; sans identification, on travaille au hasard.' },
        { t: 'De la discrétion', x: 'Un véhicule banalisé est possible sur demande, utile devant un hall partagé ou un commerce.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide atteste leur formation à l’emploi des produits professionnels.' },
        { t: 'Un écrit utilisable', x: 'L’attestation d’intervention se transmet au propriétaire, au syndic ou à un contrôleur.' },
        { t: 'Un prix lisible', x: 'Appartement dès 120 € TTC, autres lieux sur devis gratuit, accepté avant toute intervention.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Boulogne-Billancourt : dix réflexes d’appartement',
      faire: [
        'Repérer le **point de disparition** de la file et le marquer d’un ruban adhésif.',
        'Regarder sous les **pots de fleurs** et noter ceux qui abritent des fourmis.',
        'Mettre **sucre, miel et céréales** dans des bocaux fermés.',
        'Demander aux **voisins de colonne** s’ils voient la même fourmi.',
        'Prévoir l’accès au **dessous d’évier** et à la trappe de gaine.',
      ],
      eviter: [
        'Vaporiser un **insecticide** sur les ouvrières.',
        'Vider le **terreau infesté** dans le massif de la résidence.',
        'Boucher la **sortie** au silicone la veille de la visite.',
        'Verser de l’**eau bouillante** dans une jardinière au-dessus de la rue.',
        'Déclencher un **fumigène** dans un studio.',
      ],
      note: 'Si la file traverse le plan de travail, notre guide [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) détaille ce que l’on peut faire en attendant.',
    },
    tarifsIntro: 'En appartement, trois éléments font le prix : l’espèce, le nombre de pièces traversées et la présence d’un balcon planté ou d’une gaine à contrôler. Pour un immeuble, le devis tient compte du nombre de logements et des parties communes.',
    garantie: {
      titre: 'Un an de garantie contre les fourmis à Boulogne-Billancourt : comment elle s’applique',
      paras: [
        'La garantie porte sur les **zones traitées**, pendant un an. Si la même espèce y réapparaît, vous nous écrivez avec une photo et nous revenons compléter le traitement. Gardez l’attestation remise après l’intervention : elle vous servira de repère.',
        'En immeuble, un retour vient parfois d’un endroit où nous n’avons pas eu accès : gaine fermée, logement voisin absent, cour commune. Nous vous le signalons dès le départ. Laisser l’appât en place et ne rien vaporiser dessus reste la meilleure façon de faire durer le résultat.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux, restaurants et syndics boulonnais : traiter les fourmis sans gêner le public',
      intro: 'La commune compte 21 hôtels et 1 233 chambres selon l’Insee, sans parler des bureaux du Point du Jour. Dans ces lieux, une file de fourmis se remarque vite.',
      items: [
        { t: 'Hôtels et résidences de tourisme', x: 'Nous passons chambre par chambre sur la colonne touchée, buanderie et salle de petit déjeuner comprises, à une heure convenue avec la réception. L’appât reste invisible pour le client.' },
        { t: 'Bureaux et espaces de pause', x: 'Machine à café, distributeur, corbeilles : la cuisine d’étage concentre tout. L’intervention se cale avant l’arrivée des équipes ou le soir, et le personnel d’entretien sait quels points ne pas essuyer.' },
        { t: 'Restaurants et commerces de bouche', x: 'Réserve, arrière-cuisine, livraison : on inspecte sans toucher aux denrées. L’attestation vient compléter votre plan de maîtrise sanitaire au titre du règlement (CE) 852/2004.' },
        { t: 'Syndics et gardiens', x: 'Un relevé des logements touchés permet de voir si la piste suit une colonne. Nous chiffrons alors un traitement d’ensemble, parties communes et appartements, plutôt qu’une série de dépannages.' },
      ],
    },
    prevention: {
      titre: 'Balcon, cuisine, gaine : garder un appartement boulonnais sans fourmis',
      items: [
        { t: 'Surélever les bacs', x: 'Des cales sous les pots laissent voir le dessous et empêchent l’eau de stagner. Après un traitement, renouvelez le terreau qui abritait le nid.' },
        { t: 'Écarter le feuillage', x: 'Une plante qui touche la façade ou le cadre de fenêtre sert de passerelle. L’université de Californie conseille de dégager les murs.' },
        { t: 'Refaire les collerettes', x: 'Le tour des tuyaux sous l’évier et derrière le lavabo est l’endroit le plus oublié d’un appartement.' },
        { t: 'Sécher le bois', x: 'Appui de fenêtre repeint, caillebotis ventilé, joint de vitrage en état : la charpentière passe son chemin.' },
        { t: 'Sortir le tri sucré', x: 'Bouteilles de sirop et canettes se rincent avant d’attendre la prochaine descente au local.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Boulogne-Billancourt (92100) : joindre notre société de désinsectisation 7j/7',
      paras: [
        'Une file dans le lit d’un enfant, un essaimage au milieu du salon, des fourmis sur le comptoir juste avant le service : ce sont de vraies **urgences**, et le traitement ne peut pas attendre. Appelez le **07 68 07 72 19**, le soir et le week-end aussi. Dites à quel étage vous êtes et ce que vous voyez.',
        'En attendant, retirez la nourriture, isolez la pièce et ne vaporisez rien. Pour des ailés, fermez la porte et aspirez-les, puis videz le sac dehors. Gardez-en un dans un bocal : il nous dira de quelle espèce il s’agit et où chercher.',
      ],
    },
    mairieNote: 'Dans une copropriété boulonnaise, le premier interlocuteur reste le syndic, à prévenir par écrit. Pour des fourmis dans un square ou sur un trottoir, adressez-vous à la mairie, qui gère l’espace public.',
  },
}

export default fiche
