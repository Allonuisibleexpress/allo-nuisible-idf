// Cafards à Paris 20e (75020) : page refondue le 23/12/2026, écrite pour l’arrondissement.
// Faits : geo.api.gouv.fr et dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-20.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75120', 'Paris 20e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 20e Arrondissement (75120) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75120' }
const WIKI_P20 = wiki('20e arrondissement de Paris', 'quartiers, histoire industrielle, salles et transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une bombe vide sous l’évier, un gel desséché, une boîte appât collée derrière le four : nous rencontrons des cuisines où tout a été tenté, sauf la bonne méthode au bon endroit. De Belleville à Charonne, cette page explique pourquoi un premier essai contre les cafards échoue, et comment nous reprenons le problème à zéro, sans vous faire la leçon.',
  societe: {
    titre: 'Société de désinsectisation à Paris 20e (75020) : quand le premier essai contre les cafards a échoué',
    paras: [
      'Avec **185 140 habitants** sur **6 km²**, le 20e aligne immeubles de faubourg, ensembles récents et ruelles d’anciens villages. On y entend pourtant la même histoire d’une rue à l’autre : un insecte, un achat rapide, deux semaines de calme, puis le retour. La **blatte germanique** n’est pas devenue invincible entre-temps. Elle était à l’abri dans une fente que le produit n’a jamais touchée.',
      'Reprendre un échec est un travail à part. Il faut savoir quel produit a été utilisé, où, et depuis quand, car un résidu de spray peut gâcher l’appât que nous poserions par-dessus. Nous demandons donc à voir les emballages avant de sortir notre matériel. Une **société de désinsectisation** gagne du temps en écoutant : votre récit nous évite de refaire la même erreur. Un détail anodin, comme une plinthe reposée la semaine précédente ou un appareil déplacé pour le ménage, suffit parfois à expliquer pourquoi la colonie a tenu.',
      'Nous partons de **Saint-Maurice**, tout près de l’est parisien, chaque jour de la semaine, sans supplément le dimanche ni après le dîner. Et si le coupable n’est pas un cafard ? Vérifiez du côté des [punaises de lit à Paris 20e](/punaises-de-lit/paris-20), des [puces à Paris 20e](/puces/paris-20) ou des [rongeurs à Paris 20e](/deratisation/paris-20) : un produit choisi pour le mauvais animal mène tout droit à la déception.',
    ],
  },
  chiffres: [
    { valeur: '53,5 %', texte: 'des ménages du 20e sont composés d’une seule personne : 52 530 sur 98 120. Seul face à un placard infesté, on a vite fait d’acheter le premier aérosol venu.', source: INSEE },
    { valeur: '49,2 %', texte: 'des ménages occupent leur logement depuis dix ans ou plus (47 884). Dans une cuisine que l’on n’a pas vidée depuis longtemps, un vieux refuge passe inaperçu.', source: INSEE },
    { valeur: '30 000', texte: 'descendants, et même davantage, sont possibles en un an pour une femelle de blatte germanique. Voilà pourquoi deux insectes épargnés suffisent à effacer un mois d’efforts.', source: UC_IPM },
    { valeur: '18 à 50', texte: 'œufs par oothèque de blatte germanique, une trentaine en général. Les adultes tués en surface laissent derrière eux ces étuis bien cachés.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'De la rue de Belleville au village de Charonne : les cafards du 20e, un terrain à la fois',
    intro: 'Quatre quartiers administratifs composent l’arrondissement : **Belleville**, **Saint-Fargeau**, **Père-Lachaise** et **Charonne**. Dans chacun, un essai maison bute sur un obstacle différent. Voici lequel, et ce que nous faisons à la place. Le même raisonnement s’applique à Saint-Fargeau, aux Amandiers ou près de la porte de Vincennes : le nom de la rue compte moins que le mur, le tuyau et l’usage du local.',
    zones: [
      {
        nom: 'Rue de Belleville : l’obstacle s’appelle la réserve',
        texte: 'Restaurants, épiceries et marchés se succèdent sur la pente. Dans un commerce de bouche, traiter la salle ne règle rien si les cartons restent empilés contre le mur du fond. Nous commençons par écarter la première rangée, éclairer la plinthe et relever les pièges. Le gel vient ensuite, là où aucun balai ne passe entre deux livraisons.',
        photo: photoVille('paris-20', 'rue-de-belleville.jpg', 'La rue de Belleville, ses commerces et ses immeubles', 'La **rue de Belleville** : dans un commerce, on écarte les cartons avant d’ouvrir la seringue de gel.', 'Aleksandr Zykov', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Rue_de_Belleville_June_2010.jpg'),
      },
      {
        nom: 'Villa de l’Ermitage et Ménilmontant : l’obstacle s’appelle la porte d’à côté',
        texte: 'Allées plantées, passages, bâtiments de tailles inégales : sur les hauteurs, on ne sait pas toujours quel logement touche le sien. Un traitement solitaire peut alors laisser intact le foyer d’à côté. Nous dessinons un croquis des murs communs avec vous, puis nous cherchons si un tuyau relie les deux cuisines.',
        photo: photoVille('paris-20', 'villa-de-l-ermitage.jpg', 'L’allée plantée de la villa de l’Ermitage à Paris 20e, bordée de massifs et d’arbres', 'La **villa de l’Ermitage** : avant tout traitement, repérer quel logement partage quel mur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Ermitage_-_Paris_XX_(FR75)_-_2021-06-10_-_1.jpg'),
      },
      {
        nom: 'Autour du réservoir de Charonne : l’obstacle s’appelle la gaine',
        texte: 'Tours et immeubles blancs encadrent la pelouse du réservoir. L’Insee attribue **29 264 résidences principales** du 20e à la période 1971 à 1990, la plus représentée. Dans un immeuble collectif, une cuisine traitée peut se repeupler par le tour des tuyaux. Un piège placé de part et d’autre de la gaine montre si l’étage voisin doit être ouvert, avant de déranger toute la cage d’escalier.',
        photo: photoVille('paris-20', 'reservoir-charonne.jpg', 'La pelouse qui couvre le réservoir de Charonne, une tour et des immeubles blancs à Paris', 'Près du **réservoir de Charonne** : en immeuble collectif, le piège de gaine vaut un interrogatoire.', 'Ralf.treinen', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_reservoir_de_charonne1.jpg'),
      },
      {
        nom: 'La Campagne à Paris : l’obstacle s’appelle la fausse alerte',
        texte: 'Maisons à un étage, grilles, jardinets : ici, l’insecte brun aperçu près d’une fenêtre peut venir d’un massif. Arroser la cuisine d’insecticide pour un visiteur de passage serait un gâchis. Nous demandons une photo, le nombre d’observations et la pièce. Une cave ou une buanderie humide, avec un insecte noir et lent, nous intéresse davantage.',
        photo: photoVille('paris-20', 'campagne-a-paris.jpg', 'Les maisons de ville à un étage, leurs grilles et leurs jardinets dans une rue de la Campagne à Paris', 'La **Campagne à Paris** : identifier l’insecte avant de traiter une maison entière.', 'GFreihalter', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_20e_La_Campagne_%C3%A0_Paris_289.jpg'),
      },
      {
        nom: 'Saint-Germain-de-Charonne : l’obstacle s’appelle la cave',
        texte: 'Autour de l’église, les rues de l’ancien village gardent maisons basses et escaliers. Quand une blatte orientale est repérée au rez-de-chaussée, le spray passé sur le carrelage n’atteint pas le niveau inférieur. Nous descendons, cherchons un regard mal fermé ou un tuyau abandonné, et réservons la pulvérisation professionnelle à cette zone.',
        photo: photoVille('paris-20', 'saint-germain-de-charonne.jpg', 'L’église Saint-Germain-de-Charonne et son escalier', '**Saint-Germain-de-Charonne** : un insecte noir au rez-de-chaussée invite à visiter le niveau du dessous.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Eglise_Saint-Germain_de_Charonne,_Paris_12_March_2016.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mauvais insecte, mauvais produit : vérifier l’espèce de cafard avant de recommencer dans le 20e',
    intro: 'Avant de racheter quoi que ce soit, retrouvez une photo ou un spécimen. Une erreur d’espèce envoie le produit dans la mauvaise pièce. Ces quatre portraits se comparent en moins d’une minute.',
    items: [
      {
        nom: 'Brun clair et pressée : cherchez en cuisine',
        texte: 'La blatte germanique mesure **13 à 16 mm** et porte deux traits foncés derrière la tête. Elle s’abrite dans la cuisine, la salle de bains, l’électroménager. Le spray passé au pied des murs l’épargne, puisqu’elle dort dans une charnière ou sous un moteur. La bonne cible n’est pas l’insecte qui court : c’est la fente d’où il est sorti.',
        photo: { ...PH_GERMANIQUE, legende: 'La **germanique** : visez son abri, pas sa course.' },
      },
      {
        nom: 'Noire et placide : descendez d’un niveau',
        texte: 'Avec ses **18 à 29 mm** et sa carapace luisante, la blatte orientale impressionne. Elle est lente et ne vole pas. Caves, canalisations et égouts lui conviennent mieux qu’un placard du troisième étage. Dix boîtes appât dans votre cuisine n’y changeront rien si le passage se trouve sous l’escalier ([cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'L’**orientale** : le bon traitement commence plus bas que votre cuisine.' },
      },
      {
        nom: 'L’étui brun : la raison du retour',
        texte: 'Longue d’environ **6 mm**, l’oothèque protège les œufs pendant une trentaine de jours. Un aérosol tue des adultes, pas forcément ce qui se prépare dans l’étui. D’où ce scénario classique : le calme, puis des petits partout trois ou quatre semaines plus tard. Notre calendrier de contrôle tient compte de cette naissance différée.',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** : la génération que votre bombe n’a pas vue.' },
      },
      {
        nom: 'Les minuscules : le vrai compteur',
        texte: 'Les nymphes font **3 mm** à la naissance, sont foncées et n’ont pas d’ailes. En voir après un traitement ne signifie pas toujours un échec. Leur nombre doit baisser d’une semaine à l’autre. S’il grimpe, un refuge a été oublié. Notez les captures sur le piège lui-même : cette courbe toute simple vaut mieux qu’une impression.',
        photo: { ...PH_JEUNES, legende: 'Les **nymphes** : comptez-les chaque semaine, la tendance parle d’elle-même.' },
      },
    ],
  },
  local: {
    titre: 'Bombe, gel, recettes, silence : quatre faux départs contre les cafards que l’on corrige dans le 20e',
    paras: [
      '**La bombe du samedi.** Elle fait du bruit, du brouillard, quelques victimes, et donne le sentiment d’avoir agi. Mais le nuage n’entre pas dans une charnière, et les survivants changent de pièce. L’université de Californie déconseille de compter sur ces produits. Dans une chambre meublée du faubourg, cela revient à déménager la colonie de la cuisine vers la tête de lit ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).',
      '**Le gel en guirlande.** Le bon produit, posé n’importe où. Un long trait étalé au milieu d’une étagère durcit, se couvre de poussière et n’attire plus personne. Des points minuscules au bord d’une fente, à l’ombre et loin des nettoyants, font tout autre chose. Si votre seringue est encore pleine, ne la videz pas par dépit : lisez d’abord [pourquoi un gel anti-cafard ne marche pas](/blog/gel-anti-cafard-ne-marche-pas).',
      '**La recette du palier.** Bicarbonate, feuilles, poudres diverses : le 20e a une vie de voisinage, et les conseils y circulent plus vite que les insectes. Aucun de ces remèdes ne remplace la recherche du refuge, et certaines poudres n’ont pas leur place près d’un enfant ou d’un plan de travail. Notre [examen des remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate) fait le tri.',
      '**Le silence.** C’est le faux départ le plus discret. On vit seul, on a un peu honte, on ne dit rien au propriétaire ni au voisin du dessous, qui lui non plus ne dit rien. Deux personnes achètent alors le même aérosol, à trois mètres l’une de l’autre. Un cafard n’est pas un bulletin de notes : en parler tôt permet de traiter une colonne au lieu de deux moitiés de problème. Vous ne savez pas comment l’aborder ? Une phrase neutre suffit : « j’ai trouvé un insecte, en avez-vous vu aussi ? »',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 20e (75020) : arrêter, comprendre, reprendre, vérifier',
    etapes: [
      { t: 'Arrêter tout produit', x: 'Reposez l’aérosol et laissez les pièges en place. Envoyez-nous la photo de l’insecte et celle des emballages utilisés. Le devis est gratuit ; le premier traitement d’un **studio, d’un T1 ou d’un T2 commence à 120 € TTC** ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'Comprendre l’échec', x: 'Sur place, nous cherchons ce que le premier essai a manqué : moteur, fond de tiroir, gaine, cave. Les résidus collants sont retirés, car un appât posé sur une surface polluée perd son pouvoir d’attraction. Vous saurez précisément où se tenait la colonie.' },
      { t: 'Reprendre au bon endroit', x: 'Le **gel appât** est déposé en petites touches au seuil des refuges. La **vapeur sèche** s’occupe des joints gras, et une pulvérisation ciblée par un technicien **Certibiocide** reste possible dans une cave ou une fissure. Chaque emplacement est noté.' },
      { t: 'Vérifier avec des chiffres', x: 'Lors du contrôle fixé au devis, on compare les pièges, on complète et on rebouche. Le document final cite les méthodes employées, afin que personne ne vienne pulvériser par-dessus. Vous disposez ensuite d’une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 20e (75020) : cinq échecs types et leur rattrapage',
    cas: [
      { t: 'Exemple type : le studio aux trois aérosols', x: 'Une personne seule, près de la place Gambetta, a vaporisé cuisine, salle d’eau et palier. Les blattes sont maintenant dans la penderie. Nous faisons nettoyer les surfaces, attendons le délai utile, puis installons l’appât autour du petit réfrigérateur. Les pièges de la penderie confirment, semaine après semaine, que la colonie recule.' },
      { t: 'Exemple type : le restaurant de Belleville et la bonne seringue', x: 'Le gérant a acheté un gel correct et l’a étalé sous le comptoir, lavé chaque soir au jet. Rien ne pouvait marcher. Le gel est replacé derrière les plinthes des meubles froids, hors d’eau et hors des denrées. L’équipe reçoit un plan des points à ne pas rincer.' },
      { t: 'Exemple type : la famille qui a jeté son four', x: 'Imaginons des parents convaincus que tout venait de l’appareil. Le four neuf arrive, les insectes aussi, puisque le refuge se trouvait dans le coffrage. Nous ouvrons la niche, traitons les angles et conseillons de laisser un mois avant de reposer la plinthe définitive.' },
      { t: 'Exemple type : l’immeuble traité sans sa cave', x: 'La cage d’escalier a été pulvérisée, mais personne n’avait la clé du sous-sol. Les blattes noires remontent à chaque période humide. Avec le syndic, nous visitons enfin le local, repérons un regard mal posé et organisons le traitement du niveau bas avant celui des étages.' },
      { t: 'Exemple type : la salle de spectacle et son bar', x: 'On accuse la moquette de la salle, alors que tout se joue derrière le bar : une grille d’évacuation, des sirops, un placard à torchons. Le traitement tient en une matinée, entre deux représentations. Le reste du bâtiment est simplement mis sous surveillance.' },
    ],
  },
  quiPaie: {
    titre: 'Des produits déjà achetés pour rien : qui prend le relais contre les cafards à Paris 20e ?',
    paras: [
      'Avant de dépenser davantage, vérifiez votre statut. **65 905 ménages** du 20e sont locataires, soit 67,7 % (Insee). Leur bailleur doit fournir un logement **exempt de toute infestation d’espèces nuisibles et parasites**, selon l’article 6 de la loi du 6 juillet 1989. Beau principe, qui suppose une condition pratique : qu’il soit au courant. Écrivez-lui, datez, joignez les photos et décrivez les essais déjà faits.',
      'Ne commandez pas une intervention en pensant lui présenter la note plus tard : demandez plutôt sa réponse sur la suite et sur l’entreprise. S’il tarde ou s’il conteste, l’**ADIL** vous explique vos options sans frais, et un **conciliateur** peut réunir les deux parties. Le loyer, lui, continue de se payer. Un dossier calme et daté pèse toujours plus qu’un message envoyé sous la colère.',
      'La règle change pour l’escalier, la gaine ou le sous-sol. Le **syndic** ou le bailleur de l’immeuble commande le traitement, dont le coût peut entrer dans les **charges récupérables** (service-public.fr). Quant aux **28 262 propriétaires occupants** de l’arrondissement, ils décident seuls pour leur cuisine, avec un devis gratuit en main. L’article [cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions) aide à situer l’origine.',
    ],
  },
  faq: [
    { q: 'J’ai déjà utilisé une bombe : pouvez-vous quand même traiter mon appartement du 20e ?', a: 'Oui. Dites-nous le nom du produit et la date. Nous choisirons des emplacements qu’il n’a pas atteints, ou nous ferons nettoyer certaines surfaces avant de poser l’appât. N’ajoutez rien dans l’intervalle : deux produits superposés compliquent la lecture et retardent le résultat.' },
    { q: 'Quel est le tarif pour reprendre un traitement anti-cafards raté à Paris 20e ?', a: 'Le même point de départ que pour une première visite : **dès 120 € TTC** pour un T1 ou un T2. Une colonie dispersée dans plusieurs pièces peut demander plus de temps, ce que le devis gratuit précise. Vous connaissez donc le montant et le nombre de passages avant d’accepter ([voir les tarifs](/tarifs/cafards)).' },
    { q: 'Pourquoi les cafards ont-ils changé de pièce après mon traitement ?', a: 'Un insecticide pulvérisé dérange les insectes sans atteindre tous les abris. Ceux qui survivent cherchent une fente plus calme, dans l’entrée ou la chambre. C’est désagréable, mais lisible : quelques pièges posés dans chaque pièce permettent de retrouver leur nouvelle adresse et d’y placer l’appât.' },
    { q: 'Je vis seul dans un petit logement du 20e : puis-je tout préparer moi-même avant votre visite ?', a: 'Oui, la préparation est légère. Dégagez le dessous de l’évier, regroupez les aliments ouverts et laissez-nous accéder au réfrigérateur. N’essayez pas de déplacer un appareil lourd sans aide. Si un meuble bloque l’accès, signalez-le au téléphone pour que nous venions avec le bon matériel.' },
    { q: 'Les restaurants de la rue de Belleville sont-ils responsables des cafards de mon immeuble ?', a: 'Rien ne permet de l’affirmer sans contrôle. Une cuisine professionnelle peut être impeccable et un logement infesté, ou l’inverse. Nous examinons le mur et les tuyaux communs. Si une circulation est établie, le bon geste consiste à prévenir le syndic, qui parlera à l’exploitant avec des éléments précis.' },
    { q: 'La Petite Ceinture ou le Père-Lachaise attirent-ils les blattes chez les riverains ?', a: 'Aucune donnée ne nous permet de le dire. La blatte germanique, celle des cuisines, vit à l’intérieur. Un insecte brun venu d’un talus ou d’un arbre appartient probablement à une autre espèce. Photographiez-le de dessus : l’identification évitera un traitement inutile.' },
    { q: 'Dans une maison de la Campagne à Paris, faut-il traiter aussi le jardin contre les cafards ?', a: 'Non, pas pour une blatte de cuisine : elle vit dedans. Nous inspectons plutôt la buanderie, l’abri à poubelles contre le mur et le passage des tuyaux. Si l’espèce est une blatte orientale, le niveau bas et les évacuations deviennent la priorité. Le massif de fleurs, lui, peut rester tranquille.' },
    { q: 'Mon immeuble a un ancien atelier au rez-de-chaussée : est-ce une piste pour les cafards ?', a: 'Une piste parmi d’autres. Le 20e a compté quantité de fabriques, mais ce passé n’explique pas une infestation actuelle. Nous regardons l’usage d’aujourd’hui : présence d’une cuisine, d’un point d’eau, d’un stockage, d’un local fermé depuis longtemps. Une visite avec le propriétaire du local lève le doute.' },
    { q: 'Le gel du commerce est-il le même que celui des professionnels ?', a: 'Le principe est voisin, mais la formule, la quantité et surtout l’emplacement peuvent différer. Un appât mal placé échoue, même s’il est bon. Notre valeur ajoutée tient à la recherche du refuge et au suivi. Gardez votre seringue : nous regarderons ensemble ce qu’elle contient.' },
    { q: 'Combien de temps patienter avant de déclarer qu’un traitement a échoué ?', a: 'Au moins une semaine pour voir une baisse nette avec un gel, d’après l’université de Californie, et environ un mois pour couvrir l’éclosion des œufs. Ce qui compte est la tendance. Si les captures restent identiques au fil des semaines, prévenez-nous : il manque un refuge ou une porte voisine.' },
    { q: 'Le bicarbonate et le sucre viennent-ils à bout d’une colonie ?', a: 'N’y comptez pas pour une cuisine infestée. Le mélange occupe des surfaces où un appât efficace devrait se trouver, et il laisse le refuge intact. Quant aux poudres vendues sans indication d’usage, évitez-les, surtout si un enfant ou un animal vit chez vous.' },
    { q: 'Faut-il jeter le micro-ondes ou le réfrigérateur où j’ai vu des cafards ?', a: 'Pas avant une inspection. Un appareil peut se vider avec des appâts posés autour et de la vapeur sur ses joints. S’il est vraiment hors d’usage, emballez-le avant de le descendre, notez « infesté » dessus et ne le laissez pas dans l’escalier. Remplacer l’objet sans traiter la niche ne sert à rien.' },
    { q: 'Mes voisins disent n’avoir aucun cafard : dois-je les croire ?', a: 'Ils sont sans doute sincères. Une petite colonie peut rester invisible pendant des semaines. Proposez-leur de poser un piège et de le regarder ensemble quinze jours plus tard. S’il reste vide, la piste se referme. S’il se remplit, personne n’a perdu la face et le traitement commun devient évident.' },
    { q: 'Un hôtel ou une auberge du 20e peut-il traiter une seule chambre ?', a: 'Oui, si l’inspection montre que le problème s’y limite. Nous contrôlons au moins les pièces qui partagent la même évacuation ou la même cloison. La chambre reste fermée le temps nécessaire, et la gouvernante reçoit une fiche décrivant les indices à surveiller lors du ménage.' },
    { q: 'Mon chat a peut-être léché un ancien gel anti-cafard : que faire ?', a: 'Appelez un vétérinaire ou un centre antipoison animalier avec l’emballage sous les yeux ; ne nous attendez pas. Pour la suite, nous poserons l’appât dans des fentes inaccessibles ou des boîtes fermées. Dites-nous où l’animal grimpe : les chats du 20e ont, eux aussi, le goût des hauteurs.' },
    { q: 'Intervenez-vous en urgence le dimanche à Paris 20e contre les cafards ?', a: 'Oui, nous travaillons le dimanche, dans la limite des créneaux libres et sans majoration. Précisez si la cuisine est utilisable et si une personne fragile vit sur place. Un premier conseil au téléphone peut suffire à passer la nuit, le temps d’organiser une vraie visite.' },
    { q: 'Quels documents donner à mon propriétaire après une intervention ratée ?', a: 'Rassemblez les dates, les noms des produits, vos photos et, si une entreprise est passée, son compte rendu. Présentez les faits dans l’ordre, sans accuser. Notre attestation pourra ensuite indiquer les pièces visitées, les méthodes et l’état des pièges au moment du contrôle.' },
    { q: 'Un cafard aperçu dans l’escalier après le traitement remet-il tout en cause ?', a: 'Non. Un insecte affaibli par l’appât peut errer loin de son refuge, et l’escalier appartient à tout le monde. Prenez la photo, notez l’étage, prévenez le gardien ou le syndic. Si d’autres observations suivent, un contrôle des parties communes aura du sens.' },
    { q: 'Dans quels secteurs voisins du 20e traitez-vous également les cafards ?', a: 'Nous allons à [Paris 19e](/cafards/paris-19) au nord, à [Paris 11e](/cafards/paris-11) à l’ouest et à [Paris 12e](/cafards/paris-12) au sud. Côté banlieue, voyez les pages des [Lilas](/cafards/les-lilas) et de [Saint-Mandé](/cafards/saint-mande). Tous les arrondissements figurent sur [cafards à Paris](/cafards/paris).' },
    { q: 'Que dois-je vous envoyer pour une première réponse sérieuse ?', a: 'Trois choses, sur WhatsApp ou au **07 68 07 72 19** : l’insecte en gros plan, l’endroit où il apparaît et la liste de ce que vous avez déjà essayé. Ajoutez l’étage et la surface du logement. Nous vous dirons si une visite se justifie et quel budget prévoir.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P20,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Paris 20e (75020) : repartir du bon pied en sept rappels',
      points: [
        '**Stop aux aérosols** : ils dispersent les insectes et gênent l’appât.',
        '**Photo avant achat** : le produit dépend de l’espèce, donc de la pièce à traiter.',
        '**Budget** : dès 120 € TTC en T1 ou T2, même après un premier échec ([tarifs](/tarifs/cafards)).',
        '**Patience mesurée** : une semaine pour une baisse, un mois environ pour les œufs.',
        '**Belleville** : en commerce, la réserve passe avant la salle.',
        '**Charonne** : pour un insecte noir et lent, visiter le niveau bas.',
        '**Suivi** : pièges datés, attestation, garantie d’un an.',
      ],
    },
    barometre: 'Solitude des ménages, durée d’occupation, statut de locataire : ces données de l’Insee nous aident à comprendre comment on vit dans le 20e. Elles ne disent rien du nombre de cafards. Les informations sur les œufs et la descendance proviennent, elles, d’une encyclopédie et d’un service universitaire, cités sous chaque chiffre.',
    interventionNote: 'Les clichés ci-dessous ont été pris pendant nos visites en Île-de-France. Ils montrent où se cachent les insectes qu’un produit de surface ne rencontre jamais. Pour connaître la prestation complète, voyez la page [désinsectisation des cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Ce que l’on trouve sous l’évier, et le traitement anti-cafards qui devrait le remplacer dans le 20e',
      intro: 'Voici cinq solutions que les habitants nous montrent, suivies de notre avis et de ce que nous faisons à leur place.',
      items: [
        { t: 'L’aérosol, remplacé par le gel appât', x: 'Le premier tue ce qu’il touche. Le second est mangé, rapporté au refuge et partagé. L’université de Californie donne l’avantage aux appâts, à condition de les poser près des abris et de leur laisser du temps.' },
        { t: 'Le nettoyage à grande eau, remplacé par la vapeur sèche', x: 'Inonder le sol apporte à boire. Une vapeur bien dirigée décolle la graisse d’un joint et atteint les insectes sans détremper le meuble. Elle précède l’appât.' },
        { t: 'Le fumigène, remplacé par une application ciblée', x: 'Au lieu de remplir la pièce, un technicien **Certibiocide** traite une fissure, une gaine ou une cave avec un insecticide professionnel. Le local est évacué puis aéré selon la notice.' },
        { t: 'Le ruban adhésif, remplacé par un vrai colmatage', x: 'Un adhésif sur une fente graisseuse finit par se décoller. Mastic, collerette ou plaque prennent la suite quand l’activité a chuté, sans enfermer de survivants.' },
        { t: 'Le chasseur de minuit, remplacé par le piège', x: 'Écraser un insecte par nuit fatigue et n’apprend rien. Un piège collant daté travaille pendant votre sommeil, et son contenu guide la visite suivante.' },
      ],
    },
    pourquoi: {
      titre: 'Cafards tenaces dans le 20e : comment notre société de désinsectisation reprend un dossier',
      items: [
        { t: 'Sans reproche', x: 'Vous avez essayé, c’est humain. Nous partons des indices, jamais d’un jugement sur votre ménage.' },
        { t: 'Avec l’historique', x: 'Produits, dates, pièces : tout est noté pour que le second essai ne ressemble pas au premier.' },
        { t: 'En expliquant chaque geste', x: 'Vous voyez où l’appât est posé et pourquoi. Vous pourrez ainsi l’éviter en nettoyant.' },
        { t: 'Avec un technicien certifié', x: 'Le **Certibiocide** autorise l’emploi de produits professionnels et suppose de savoir quand s’en passer.' },
        { t: 'Sans traiter pour rien', x: 'Une photo d’insecte de jardin, un piège vide depuis des semaines : nous savons aussi dire non.' },
        { t: 'Avec un voisin à portée de sonnette', x: 'Si la colonne est en cause, nous proposons la visite de l’étage concerné pendant le même créneau.' },
      ],
    },
    attente: {
      titre: 'Vous arrêtez tout en attendant notre visite dans le 20e : voici quoi faire à la place',
      faire: [
        'Réunir les **emballages** des produits déjà employés.',
        'Mettre des **pièges collants** datés sous l’évier et près du frigo.',
        'Fermer **farine, sucre et croquettes** dans des boîtes.',
        'Prendre en photo les **anciens points de gel**.',
        'Prévenir le **propriétaire ou le gardien** par écrit.',
      ],
      eviter: [
        'Finir la bombe **pour ne pas gâcher**.',
        'Mélanger deux **insecticides** entre eux.',
        'Démonter une **plinthe** et la reposer aussitôt.',
        'Passer l’**aspirateur** sur les appâts existants.',
        'Déménager provisoirement les **cartons de cuisine** chez un ami.',
      ],
      note: 'Pour comprendre le délai entre deux vagues d’insectes, le plus parlant est notre article sur le [cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    },
    tarifsIntro: 'Reprendre une cuisine déjà traitée, une réserve de commerce ou une maison ne demande pas la même durée. Le devis gratuit décrit ce que nous ferons, ce que nous éviterons et le contrôle prévu. Aucun travail ne commence sans votre accord, et le week-end coûte la même chose que le mardi.',
    garantie: {
      titre: 'Et si notre traitement anti-cafards vous laissait un doute ? La garantie d’un an dans le 20e',
      paras: [
        'Après une première déception, la méfiance est légitime. C’est pourquoi nous vous laissons un moyen de vérifier : des pièges datés, un plan des appâts, une échéance. Si les captures repartent à la hausse dans l’année, envoyez la photo du piège. La **garantie** prévoit un nouveau contrôle, puis la reprise du traitement lorsque les locaux déjà suivis sont concernés.',
        'Deux gestes peuvent annuler l’effet du gel : le recouvrir d’un spray et le laver. S’ils se produisent, dites-le-nous simplement, nous corrigerons les emplacements. Et si l’insecte arrive d’un logement jamais visité, le relevé servira à convaincre le syndic ou le bailleur d’ouvrir la porte manquante.',
      ],
    },
    pros: {
      titre: 'Tables de Belleville, salles de concert, hôtels et bureaux du 20e : corriger un plan anti-cafards qui patine',
      intro: 'Le règlement (CE) 852/2004 attend des professionnels de l’alimentation des procédures de lutte contre les nuisibles. Avoir un contrat ne suffit pas si les pièges ne bougent jamais de place. Nous relisons l’existant avant d’ajouter quoi que ce soit : emplacement des pièges, dates des relevés, produits employés, remarques laissées sans suite. Il arrive qu’un simple déplacement de meuble rende un plan de nouveau utile.',
      items: [
        { t: 'Restaurants et épiceries', x: 'Cartons au sol, dessous de meuble froid, grille d’évacuation : trois points à revoir avant de changer de produit. Notre [guide du plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles) sert de base commune.' },
        { t: 'Cafés-concerts et salles', x: 'Le bar, la loge avec réfrigérateur et le local à verre se contrôlent un jour sans représentation, lumière allumée.' },
        { t: 'Hôtels et auberges', x: 'L’Insee compte **27 hôtels et 1 616 chambres** dans l’arrondissement. Office, cuisine partagée et lingerie complètent la visite des chambres signalées.' },
        { t: 'Bureaux, foyers et Ehpad', x: 'Un responsable, un plan des pièges et des consignes lisibles. Les horaires s’adaptent aux occupants et aux repas.' },
      ],
    },
    prevention: {
      titre: 'Ne pas repartir pour un tour : cinq façons de garder les cafards hors d’un logement du 20e',
      items: [
        { t: 'Un placard vidé par saison', x: 'Celui du fond, celui que l’on n’ouvre plus. Regardez les angles et les charnières avant de tout remettre.' },
        { t: 'Des achats inspectés à la porte', x: 'Cagette du marché, carton de livraison, chaise trouvée dans la rue : un coup d’œil dessous avant de franchir le seuil.' },
        { t: 'Un tuyau, une collerette', x: 'Faites reboucher le tour des arrivées d’eau après des travaux de plomberie, tant que le mur est accessible.' },
        { t: 'Zéro spray préventif', x: 'Pulvériser « au cas où » ne protège pas un logement et compliquera un traitement futur. Un piège surveille mieux.' },
        { t: 'Un voisin averti', x: 'Un message bref dès le premier insecte évite que deux cuisines bricolent chacune de leur côté pendant des mois.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 20e (75020) : vous avez tout essayé et la situation empire',
      paras: [
        'Des insectes en plein jour, une chambre abandonnée, une inspection qui approche : à ce stade, le pire réflexe serait un quatrième produit. Ouvrez la fenêtre si vous venez de pulvériser, quittez la pièce le temps indiqué sur l’emballage, puis appelez. Dans une **urgence**, nous posons d’abord des questions courtes, pour éviter un déplacement mal préparé.',
        'Au **07 68 07 72 19**, un **exterminateur** vous répond tous les jours, soir compris. Indiquez votre étage, le code et la présence éventuelle d’enfants ou d’animaux. Le créneau dépend des visites en cours, et nous préférons une heure réaliste à une promesse intenable. Les photos envoyées sur WhatsApp font gagner du temps, y compris celles des produits que vous avez utilisés.',
      ],
    },
    mairieNote: 'Pour des cafards chez vous, la mairie du 20e n’enverra pas de technicien. Adressez-vous au **propriétaire** du logement, ou au **syndic** pour l’escalier et la cave. En revanche, si des habitants signalent ensemble un immeuble mal entretenu et n’obtiennent aucune réponse, un courrier à la mairie peut les diriger vers le bon service.',
  },
}

export default fiche
