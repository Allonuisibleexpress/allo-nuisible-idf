// Souris en Seine-et-Marne (77) : page département écrite le 23/12/2026. Fil conducteur : ce que mange la souris (grain, croquettes, miettes
// de bureau, livraisons) mène à son trajet, puis à son nid.
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et 30 communes), Wikipédia (Seine-et-Marne et communes), dossiers derat-blocs.
// L’Insee mesure des logements, jamais des souris : la page le rappelle. Aucun délai ni temps de trajet annoncé.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from './commun'

const INSEE = inseeDep('77', 'Seine-et-Marne')
const INSEE_DEUX = { label: 'Insee, dossiers complets, Meaux (77284) et Mitry-Mory (77294) : types de logements, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77294' }
const COMMUNES = { label: 'Insee, dossiers complets par commune : logements des autres villes de Seine-et-Marne comparées ici, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const WIKI_77 = wiki('Seine-et-Marne', 'agriculture, fromages, logistique, départements voisins')
const WIKI_COMMUNES = wiki('Liste des communes de Seine-et-Marne', 'et articles des villes citées')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Trois croquettes sous la gamelle, un sac de blé pour les poules, des miettes au fond d’un tiroir de bureau : en Seine-et-Marne, une souris trouve son couvert dans une ferme comme dans un studio. Dites-nous ce qui a été grignoté. Nous remontons du repas au trajet, du trajet au nid, puis nous fermons la cuisine derrière elle.',
  societe: {
    titre: 'Société de dératisation en Seine-et-Marne (77) : retrouver la souris à partir de son dernier repas',
    paras: [
      'Le 77 est le grenier de l’Île-de-France : selon Wikipédia, **56 %** de son territoire est consacré à l’agriculture, et les céréales y dominent. C’est aussi **1 468 108 habitants**, **507 communes** et **661 580 logements** (Insee, 2023). Du silo au placard, de la cantine à la niche du chien, la nourriture prend ici toutes les formes. Une souris n’en choisit qu’une ou deux, tout près de son abri.',
      'C’est pourquoi notre **société de dératisation** ouvre l’enquête par une question de table : quel paquet a été entamé, et à quel endroit ? Un sachet de riz percé dans la cuisine, des graines vidées au cellier ou une barre de céréales rongée dans un vestiaire ne conduisent pas au même mur. Le **traitement** commence là où elle mange. Il se termine là où elle passe, une fois l’ouverture rebouchée.',
      'Nos techniciens détiennent le **Certibiocide**. Ils viennent de **Saint-Maurice**, dans le département voisin du Val-de-Marne, en semaine comme le week-end, de jour comme en soirée. Pour des rongeurs plus gros, allez vers les [rats en Seine-et-Marne](/deratisation/seine-et-marne). Des insectes dans les denrées ou l’évier ? Voyez les [cafards](/cafards/seine-et-marne), ou [l’ensemble de nos services dans le 77](/zones/seine-et-marne).',
    ],
  },
  chiffres: [
    { valeur: '55,2 %', texte: 'des logements du département sont des maisons. Cellier, garage, abri : le garde-manger d’une souris y est réparti sur plusieurs pièces.', source: INSEE },
    { valeur: '18,2 % ou 64,4 %', texte: 'de maisons, selon que l’on vit à Meaux ou à Mitry-Mory. D’un côté, on compare les cuisines d’une même colonne ; de l’autre, on ouvre les annexes.', source: INSEE_DEUX },
    { valeur: '15 304 chambres', texte: 'd’hôtel, réparties dans 130 établissements. Derrière chaque buffet du matin, il y a une réserve à fermer et un sol à inspecter.', source: INSEE },
    { valeur: '40 sorties', texte: 'par jour au maximum : une souris mange peu à la fois et revient sans cesse. Ses allers-retours laissent une piste que l’on peut suivre.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris en Seine-et-Marne : huit tables, du studio de campus au bourg céréalier',
    intro: 'Le département occupe la moitié orientale de la région. Pour vous y repérer, nous avons associé à chaque secteur la source de nourriture que nous vérifions en premier. Il s’agit d’une méthode de recherche, pas d’un jugement sur les habitants. Les liens ouvrent les dix pages de villes ; ailleurs, le secteur suffit pour préparer votre appel.',
    zones: [
      {
        nom: 'La kitchenette : Champs-sur-Marne, Noisiel, Lognes et Torcy',
        texte: 'À [Champs-sur-Marne](/souris/champs-sur-marne), **16,2 %** des résidences principales n’ont qu’une pièce ; à Noisiel, 15,7 %. On y dort, on y cuisine et on y révise à trois pas du même placard. À Lognes et à Torcy, plus de sept logements sur dix sont des appartements. La souris n’a pas besoin d’un festin : un paquet de biscuits ouvert sous le bureau peut suffire. Nous vérifions le socle de la kitchenette, l’arrivée d’eau et la gaine voisine. Dans un petit logement, chaque denrée se met en boîte avant même la pose du premier piège.',
        photo: photoVille('noisiel', 'chocolaterie.jpg', 'L’ancienne chocolaterie de Noisiel, son moulin et leur reflet dans la Marne', 'L’**ancienne chocolaterie de Noisiel** : la ville a connu la gourmandise en grand, la souris se contente de quelques miettes.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Chocolaterie_Menier_moulin_Saulnier_reflet_Marne.jpg'),
      },
      {
        nom: 'Le buffet et la livraison : Bussy-Saint-Georges, Montévrain, Lagny et le Val d’Europe',
        texte: 'L’est de Marne-la-Vallée vit au rythme des visiteurs, des emménagements et des commandes. [Bussy-Saint-Georges](/souris/bussy-saint-georges) et Montévrain alignent chacune **4 hôtels** ; à Montévrain, 65,4 % des résidences principales ont été achevées entre 2006 et 2020. Lagny-sur-Marne, plus ancienne, garde un centre aux rues étroites. Dans une résidence récente, nous regardons le local où s’empilent les emballages de repas et la porte du parking. Dans un vieil immeuble, c’est la réserve du commerce et la cave qui passent sous la lampe. Le traitement suit le trajet des cartons, du quai de livraison à l’étagère.',
        photo: photoVille('lagny-sur-marne', 'quai-saint-pere.jpg', 'Le quai Saint-Père au bord de la Marne à Lagny-sur-Marne', 'Le **quai Saint-Père** à Lagny : dans un centre ancien, la réserve d’un commerce et la cave d’un logement peuvent se toucher.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_Saint_P%C3%A8re_-_Lagny-sur-Marne_(FR77)_-_2025-07-22_-_1.jpg'),
      },
      {
        nom: 'Le cabas et la plaine : Chelles, Vaires, Villeparisis, Claye-Souilly et Mitry-Mory',
        texte: 'Ce nord-ouest passe vite de la rue commerçante au champ. [Chelles](/souris/chelles) a 41,3 % de maisons, [Villeparisis](/souris/villeparisis) 42,5 %, Claye-Souilly 53,4 % et Mitry-Mory **64,4 %**. Les provisions suivent le même chemin que la famille : coffre, garage, cuisine. Il arrive qu’un sac reste en route plusieurs semaines. C’est donc au garage que nous cherchons la première trace, près des croquettes, des pommes de terre et des graines pour oiseaux. En bordure de culture, une photo permet aussi de distinguer la souris du mulot.',
        photo: photoVille('mitry-mory', 'bourg.jpg', 'Vue aérienne du Bourg de Mitry-Mory entouré de champs', 'Le **bourg de Mitry-Mory** au milieu des cultures : entre le champ et l’assiette, le garage est la première étape à contrôler.', 'Marcofecit', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mitry-Mory,_le_bourg.JPG'),
      },
      {
        nom: 'Le plateau de fromages : Meaux, Coulommiers et les bourgs de l’est',
        texte: 'Deux villes, deux fromages célèbres, et une même habitude à corriger : laisser la cave ou le cellier servir de second réfrigérateur. [Meaux](/souris/meaux) compte **80,0 %** d’appartements, donc des cuisines superposées et, parfois, des caves partagées. Coulommiers, 64,3 %, conserve des bâtiments anciens autour du Grand Morin. Plus à l’est viennent les bourgs du Provinois et des deux Morin. Dans un immeuble, nous demandons ce que chacun entrepose au sous-sol. Dans une maison, nous ouvrons le cellier avant la cuisine.',
        photo: photoVille('coulommiers', 'commanderie.jpg', 'Le logis du commandeur de la commanderie des Templiers de Coulommiers', 'La **commanderie de Coulommiers** : face à des murs de pierre, on contrôle les joints autant que les provisions.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Commanderie_Coulommiers_logis.jpg'),
      },
      {
        nom: 'Le cellier familial : Pontault-Combault, Roissy-en-Brie, Ozoir et Brie-Comte-Robert',
        texte: 'On achète en gros quand on a de la place. À Ozoir-la-Ferrière, **43,1 %** des résidences principales ont cinq pièces ou plus et 59,2 % des logements sont des maisons ; à Roissy-en-Brie, 52,5 %. [Pontault-Combault](/souris/pontault-combault) est presque à l’équilibre, avec 48,1 % de maisons, tandis que Brie-Comte-Robert penche vers l’appartement (61,6 %). Farine, conserves, boissons, litière : le cellier mélange le comestible et le reste. Mieux vaut le vider étagère par étagère, pas d’un seul coup, afin de lire les crottes là où elles sont tombées.',
        photo: photoVille('brie-comte-robert', 'hotel-dieu.jpg', 'La façade à arcades de l’Hôtel-Dieu de Brie-Comte-Robert', 'L’**Hôtel-Dieu de Brie-Comte-Robert** : du centre ancien aux lotissements voisins, le cellier mérite la même inspection.', 'M-le-mot-dit', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:BrieComteRobert_HotelDieu.JPG'),
      },
      {
        nom: 'La gamelle et le potager : Savigny-le-Temple, Combs-la-Ville, Moissy-Cramayel et Lieusaint',
        texte: 'La ville nouvelle de Sénart a grandi au milieu des terres. [Savigny-le-Temple](/souris/savigny-le-temple) et [Combs-la-Ville](/souris/combs-la-ville) ont un peu plus d’une maison pour un appartement ; à Moissy-Cramayel et à Lieusaint, l’appartement l’emporte. Un jardin, un animal, parfois quelques poules : la nourriture se trouve dehors et se remplit chaque soir. Rentrer la gamelle est le geste le moins cher de cette page. Ensuite viennent la porte du garage, les fourreaux des réseaux et l’aération du vide sanitaire, trois passages possibles entre deux repas.',
        photo: photoVille('moissy-cramayel', 'vue.jpg', 'L’église de Moissy-Cramayel vue depuis un rond-point fleuri', 'L’**église de Moissy-Cramayel** : à Sénart, le vieux bourg et la ville nouvelle se partagent une même plaine.', 'Wayne77', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moissy-Cramayel-01.jpg'),
      },
      {
        nom: 'La cantine et la salle de pause : Melun, Dammarie-les-Lys, Le Mée et Saint-Fargeau-Ponthierry',
        texte: 'Autour de la préfecture, on déjeune au bureau, au restaurant ou à la maison, et chaque lieu laisse ses restes. [Melun](/souris/melun) compte 84,4 % d’appartements et **68,5 %** de locataires ; [Dammarie-les-Lys](/souris/dammarie-les-lys), 64,7 % d’appartements ; Le Mée-sur-Seine, 73,5 %. Saint-Fargeau-Ponthierry préfère la maison, à 51,4 %. En collectif, un local à déchets mal fermé nourrit mieux une souris que n’importe quelle cuisine. Nous proposons au gestionnaire de le visiter en même temps que le logement signalé.',
        photo: photoVille('melun', 'berges-ile-saint-etienne.jpg', 'Les maisons et la collégiale de l’île Saint-Étienne à Melun au-dessus d’un mur de quai sur la Seine', 'L’**île Saint-Étienne** à Melun : dans une ville de bureaux et d’appartements, les lieux de repas sont partout.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ile_st_etienne_melun_2006.jpg'),
      },
      {
        nom: 'La maison de week-end : Fontainebleau, Avon, Nemours, Montereau et le Gâtinais',
        texte: 'Fontainebleau réunit **12 hôtels** et 554 chambres, et 23,2 % de ses résidences principales existaient avant 1919. Avon, sa voisine, est faite aux trois quarts d’appartements. Nemours et Montereau-Fault-Yonne logent respectivement 34,3 % et 41,8 % de leurs ménages en HLM. Dans les villages alentour, certaines maisons ne servent que quelques jours par mois. Un bocal mal vissé, un reste de pain, et l’occupante a de quoi attendre votre retour. Videz les placards au départ. Pour des rats près de l’eau, lisez [dératisation à Nemours](/deratisation/nemours).',
        photo: photoVille('nemours', 'grand-pont.jpg', 'Le Grand-Pont de Nemours fleuri au-dessus du Loing', 'Le **Grand-Pont de Nemours** : dans le sud du département, on ferme les placards avant de fermer les volets.', 'Kurillos77', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Le_Grand-Pont_de_Nemours.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Qui a mangé dans le placard ? Quatre pièces à conviction pour identifier une souris en Seine-et-Marne',
    intro: 'Un emballage percé n’accuse personne à lui seul. Un rat, un mulot, voire un chien, ont pu passer par là. Rapprochez l’animal, ses crottes, le meuble et le trou : quand les quatre concordent, le doute disparaît.',
    items: [
      {
        nom: 'La convive : un petit gabarit, de l’appétit pour peu',
        texte: 'De 11 à 30 grammes sur la balance (Wikipédia), de **7,5 à 10 cm** de queue et une longueur totale qui ne dépasse guère 18 cm selon l’université de Californie. Elle saute à environ 25 cm du sol. Un sac posé sur un tabouret bas reste donc à sa portée. Si le corps seul atteint la taille d’une main, pensez au rat et consultez [les différences entre les deux](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : quelques grammes, mais une visite à chaque paquet mal fermé.' },
      },
      {
        nom: 'L’addition : 50 à 75 crottes par jour',
        texte: 'Une souris laisse derrière elle des dizaines de grains de **3 à 6 mm** (université du Nebraska). Ils tombent là où elle s’arrête, donc près de ce qu’elle mange. Jetez toute denrée entamée ou souillée. La souris fait partie des réservoirs de la leptospirose d’après Santé publique France, et l’université de Californie cite également la salmonellose ([les identifier sur photo](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à côté de pièces : plus elles sont groupées, plus le garde-manger est proche.' },
      },
      {
        nom: 'La table : un coin de placard, toujours le même',
        texte: 'Papier déchiqueté, grains éparpillés, senteur musquée. Observez le sens des dégâts : un sac ouvert par l’arrière indique que la visiteuse arrive du mur. Notez aussi ce qu’elle a laissé intact, car cela aidera le technicien à choisir son appât. Pour la suite immédiate, notre page [que faire d’une souris en cuisine](/blog/souris-dans-la-cuisine-que-faire) donne la marche à suivre.',
        photo: { ...PH_PLACARD, legende: 'Le **fond d’un placard** après son passage : l’angle le plus sali est en général celui par lequel elle entre.' },
      },
      {
        nom: 'L’entrée de service : une fente large comme un crayon',
        texte: 'Environ **6 mm**, pas davantage. Sous l’évier, derrière le four, au pied du mur du cellier, autour d’une évacuation. On la bouche après les captures, avec du mortier, du grillage fin, de la fibre d’inox ou du treillis de cuivre, matériaux recommandés par l’université du Nebraska. Une boulette de papier ou un morceau de mousse ne ferait que l’occuper une nuit.',
        photo: { ...PH_FENTE, legende: 'Une **petite souris au bord d’une fente** : derrière une réserve de nourriture, un tel passage lui évite de traverser la pièce.' },
      },
    ],
  },
  local: {
    titre: 'Blé, stocks et grandes maisons : ce que la Seine-et-Marne offre à une souris',
    paras: [
      'Parlons d’abord des champs. Wikipédia attribue aux céréales **65 %** des productions agricoles du département, loin devant les oléagineux et la betterave. Tant que le grain est debout, il nourrit toutes sortes de petits rongeurs. Après la récolte, la table est débarrassée d’un coup. Ceux qui vivaient en lisière explorent alors les haies, les hangars et parfois les garages. Rien d’automatique, mais une bonne raison de fermer ses sacs avant l’automne plutôt que de commander un traitement en hiver.',
      'Viennent ensuite les stocks. La logistique et le transport emploient plus de **31 000 personnes** dans le 77 (Wikipédia). Dans un entrepôt, la souris ne s’intéresse pas aux palettes de vaisselle : elle cherche la salle de pause, le distributeur, la palette d’alimentation ou le local à déchets. Un traitement n’a de sens que s’il part de ces points. Tout quadriller coûterait plus cher et renseignerait moins bien.',
      'Troisième ingrédient, l’espace. **37,2 %** des résidences principales ont au moins cinq pièces (Insee, 2023), et l’on y vit longtemps : 48,4 % des ménages n’ont pas déménagé depuis dix ans ou plus. Une grande maison multiplie les coins où un paquet se fait oublier. Or la souris n’a pas besoin de boire si sa nourriture contient assez d’eau, rappelle l’université de Californie. Un cellier sec ne la décourage donc pas.',
      'Enfin, les tables vides. Le département compte **43 086 logements vacants** et 21 438 résidences secondaires ou occasionnelles. Sans repas, une maison devrait se vider de ses souris. En réalité, il reste en général quelque chose : des graines, un vieux paquet, des miettes sous un meuble. Ces chiffres décrivent des logements, pas des rongeurs, et personne ne peut en déduire où il y en a le plus. Ils disent seulement où l’on regarde trop tard.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris en Seine-et-Marne (77) : débarrasser la table, piéger, fermer la porte',
    etapes: [
      { t: 'Le menu, au téléphone', x: 'Que manque-t-il, depuis quand, dans quelle pièce ? Avec une photo et vos réponses au **07 68 07 72 19**, nous estimons l’étendue du problème. L’appartement est traité **dès 120 € TTC**. Maison, commerce ou immeuble : devis gratuit ([tarifs de dératisation](/tarifs/deratisation)).' },
      { t: 'La piste, du paquet au mur', x: 'Sur place, le technicien part de la denrée entamée et suit les crottes, les frottements et les objets rongés. Le nid se trouve en règle générale à moins de 9 mètres. Il contrôle les annexes que vous signalez, sans vider la maison.' },
      { t: 'La capture, là où elle mange', x: 'Des pièges, mécaniques ou connectés, sont placés deux par deux contre les parois, avec un écart de 3 mètres au plus. Selon le lieu, nous ajoutons des plaques engluées ou des postes d’appâtage verrouillés. Les autres sources de nourriture sont enfermées, sinon le dispositif perd de son intérêt.' },
      { t: 'La fermeture, une fois l’assiette vide', x: 'Plus de capture, plus de grain frais : nous rebouchons les passages. Le devis précise si un second passage est prévu ou s’il se décide au vu des résultats. L’attestation vous est remise, et la **garantie d’un an** s’applique aux zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris en Seine-et-Marne (77) : cinq repas types et la réponse à chacun',
    cas: [
      { t: 'Cas type : les croquettes du garage', x: 'Le sac est percé dans le bas, le chien n’y est pour rien. On verse le contenu dans un bac rigide, on dispose les pièges sur les deux côtés du mur, puis on remplace le joint de la porte basculante. La cuisine, contrôlée par précaution, n’a rien.' },
      { t: 'Cas type : le poulailler du voisin', x: 'Une souris va et vient entre le grain des poules et une buanderie. Traiter la buanderie seule ne suffirait pas longtemps. Les deux voisins conviennent de rentrer la mangeoire la nuit, et l’ouverture autour de l’évacuation est fermée au mortier.' },
      { t: 'Cas type : la résidence et son local à déchets', x: 'Trois appartements signalent des traces en un mois. Le point commun n’est pas une cuisine, c’est le local du rez-de-chaussée. Le gestionnaire commande un traitement de cette pièce et de la gaine, tandis que chaque logement est inspecté séparément.' },
      { t: 'Cas type : le tiroir du bureau', x: 'Dans un espace partagé, une réserve de gâteaux secs fait office de cantine. Les pièges posés dans le faux plafond ne donnent rien, ceux placés derrière la photocopieuse, si. Une règle simple accompagne le traitement : aucune denrée hors du réfrigérateur ou d’une boîte.' },
      { t: 'Cas type : la maison ouverte un week-end sur trois', x: 'À l’arrivée, un paquet de sucre est vidé. Les propriétaires repartent le dimanche soir. Des pièges connectés prennent le relais, les denrées repartent avec eux, et le rebouchage se programme à la visite suivante, quand les captures ont cessé.' },
    ],
  },
  quiPaie: {
    titre: 'Souris en Seine-et-Marne : qui règle l’addition du traitement ?',
    paras: [
      'Dans **61,1 %** des foyers, la question ne se pose pas : l’occupant est propriétaire (Insee, 2023). En maison, il commande et paie. En copropriété, il paie pour son lot et participe, par ses charges, à ce que le syndic engage pour les caves, les gaines ou le local à déchets.',
      'Pour les **221 366 ménages locataires**, le point de départ est la loi du 6 juillet 1989, dont l’article 6 impose au bailleur un logement décent, sans infestation d’espèces nuisibles. Prévenez-le par écrit, photo et date à l’appui. S’il vous reproche des denrées mal rangées, le constat du technicien, qui montre par où l’animal est entré, apporte un élément concret à la discussion.',
      'Le parc HLM loge **95 523 ménages** du département, avec une part qui atteint 41,8 % à Montereau. Là, le premier message va au gardien ou à l’agence du bailleur. La dératisation des parties communes compte parmi les charges récupérables, précise service-public.fr. Si le ton monte, une permanence de l’**ADIL** ou un **conciliateur de justice** peut aider sans frais ([le partage des dépenses](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Une souris de Seine-et-Marne préfère-t-elle vraiment le fromage ?', a: 'Rien n’oblige à en mettre dans un piège, même au pays du brie. Le plus utile est d’observer ce qu’elle entame déjà chez vous : céréales, graines, biscuits, croquettes. Le technicien s’en inspire pour appâter, et le traitement gagne en efficacité quand le reste est rangé.' },
    { q: 'Dans quelles villes du 77 puis-je lire une page souris détaillée ?', a: 'À [Meaux](/souris/meaux), [Chelles](/souris/chelles), [Melun](/souris/melun), [Pontault-Combault](/souris/pontault-combault), [Savigny-le-Temple](/souris/savigny-le-temple), [Bussy-Saint-Georges](/souris/bussy-saint-georges), [Champs-sur-Marne](/souris/champs-sur-marne), [Villeparisis](/souris/villeparisis), [Dammarie-les-Lys](/souris/dammarie-les-lys) et [Combs-la-Ville](/souris/combs-la-ville). Chacune décrit ses quartiers et ses logements.' },
    { q: 'Allez-vous jusqu’à Provins, Nemours ou La Ferté-Gaucher ?', a: 'Oui, les 507 communes sont desservies, même à l’autre bout du département. Pour un village ou une maison isolée, indiquez l’accès, les bâtiments à visiter et vos disponibilités. Le rendez-vous se fixe au téléphone, selon les tournées en cours.' },
    { q: 'Le devis comprend-il les frais de route vers l’est du département ?', a: 'Tout ce que vous aurez à payer figure sur le devis gratuit, que vous acceptez ou refusez avant l’intervention. En appartement, le prix commence à 120 € TTC à Coulommiers comme à Chelles. Ce qui fait évoluer le coût du traitement, c’est le nombre de pièces, d’annexes et d’ouvertures.' },
    { q: 'Je stocke du grain pour mes poules : comment le mettre hors de portée ?', a: 'Dans un fût métallique ou un bac épais, couvercle fermé, posé loin du mur. Un sac tissé ne résiste pas aux incisives. Distribuez la quantité du jour, balayez le grain tombé et rentrez la mangeoire le soir. Regardez aussi sous le plancher du poulailler.' },
    { q: 'Les moissons font-elles entrer les souris dans toutes les maisons proches ?', a: 'Non. La récolte retire de la nourriture et des abris à de petits rongeurs, dont une partie se déplace. Ils n’entrent que s’ils trouvent un passage. Une maison bien fermée, sans sac ouvert au garage, peut rester tranquille toute l’année à côté d’un champ de blé.' },
    { q: 'Faut-il jeter toute la nourriture d’un placard visité par une souris ?', a: 'Jetez ce qui est percé, souillé ou en vrac. Les conserves et les bocaux intacts se lavent. Pour l’étagère, aérez trente minutes, enfilez des gants, imbibez avec de la Javel diluée à un volume pour neuf d’eau, attendez cinq minutes et essuyez. Pas de balai à sec, demandent les CDC américains.' },
    { q: 'Combien de temps une souris peut-elle vivre sur un simple paquet de riz ?', a: 'Nous n’avons pas de durée à vous donner, mais un paquet suffit à la retenir près de vous. Elle mange par petites quantités et tire l’eau de ses aliments. À l’abri, elle peut vivre deux à trois ans d’après Wikipédia. Mieux vaut donc retirer le paquet que d’attendre son départ.' },
    { q: 'Un chat de ferme règle-t-il le problème ?', a: 'Il peut attraper quelques animaux, sans atteindre ceux qui vivent dans une cloison ou sous un plancher. Sa propre gamelle devient parfois la source de nourriture. Gardez le chat, rentrez ses croquettes la nuit et signalez-le-nous : le matériel sera placé hors de ses pattes.' },
    { q: 'Je gère un hôtel près des parcs d’attractions : par où commencer ?', a: 'Par la réserve sèche, la salle du petit déjeuner et le trajet des chariots. La chambre où un client a vu l’animal vient ensuite, avec les deux voisines. Nous pouvons travailler hors service, venir en véhicule sans marquage et remettre une attestation à la direction.' },
    { q: 'Notre entrepôt n’a rien d’alimentaire : pourquoi y trouve-t-on des souris ?', a: 'Parce que des personnes y déjeunent. Vestiaires, distributeurs, poubelles et cabine de quai offrent quelques miettes ; les cartons fournissent la litière. Commencez par ces lieux, puis par les bas de porte. Noter où l’on capture évite d’équiper des allées entières pour rien.' },
    { q: 'Traitez-vous les cantines et les cuisines collectives du 77 ?', a: 'Oui, à la demande du gestionnaire. Le règlement (CE) 852/2004 lui demande de prévoir des procédures contre les nuisibles. Nous employons des dispositifs fermés, nous venons en dehors de la préparation des repas et nous remettons une attestation à verser au dossier d’hygiène.' },
    { q: 'Peut-on suivre en même temps un siège à Melun et des agences dans le département ?', a: 'Oui. Envoyez-nous une seule liste avec chaque adresse, la pièce où l’on mange, l’accès et la dernière observation. Les devis restent séparés, ce qui permet de n’intervenir que là où l’animal est présent. Votre service conserve une attestation par site.' },
    { q: 'Une souris mange-t-elle les câbles d’une maison ?', a: 'Elle les ronge, ce qui est différent. L’université de Californie associe ces dégâts à un risque d’incendie. Si vous découvrez une gaine entamée derrière un appareil, débranchez-le ou coupez le circuit, puis faites vérifier l’installation par un électricien. Nous nous occupons du rongeur et de ses accès.' },
    { q: 'J’ai mis tous mes aliments en boîte et j’entends encore gratter : pourquoi ?', a: 'Elle a pu se tourner vers une autre source : poubelle, gamelle, graines, voire la cuisine d’à côté. Le nid, lui, n’a pas bougé. C’est néanmoins le bon moment pour lancer un traitement par piégeage, car le choix se réduit. Notre article [où poser un piège à souris](/blog/ou-poser-piege-a-souris) indique les bons emplacements.' },
    { q: 'Un appât du commerce suffit-il dans une grande maison briarde ?', a: 'Mal placé, il sera ignoré, ou consommé par un autre animal. Il peut aussi laisser un cadavre dans un mur. Nous préférons commencer par les pièges, puis utiliser au besoin un produit professionnel en poste verrouillé. Dites-nous ce que vous avez déjà déposé, et où.' },
    { q: 'Existe-t-il un traitement sans raticide près d’un potager ou d’un élevage familial ?', a: 'Oui. Pièges mécaniques, plaques engluées en lieu protégé ou piège multicapture Ekomille, suivis du rebouchage : c’est une [dératisation sans raticide](/services/deratisation-ecologique). Le technicien vérifie d’abord que le lieu s’y prête et que les animaux de la maison n’y accèdent pas.' },
    { q: 'Souris au gîte ou à la chambre d’hôtes : que dire aux voyageurs ?', a: 'La vérité, simplement, et reporter les arrivées si la cuisine est touchée. Fournissez des boîtes, videz la poubelle entre deux séjours et faites contrôler les accès. Vous pouvez lire [un chantier de souris dans un gîte](/blog/souris-piege-glu-gite-location), avec le matériel employé.' },
    { q: 'Combien de souris se cachent derrière un seul sac percé ?', a: 'Impossible à dire d’après le sac. Une portée réunit cinq ou six petits en moyenne, et la gestation ne dure que 18 à 21 jours, selon l’université de Californie. Le volume de crottes fraîches et les premières prises renseignent mieux que la taille du trou.' },
    { q: 'Vous intervenez aussi dans les départements qui touchent la Seine-et-Marne ?', a: 'Du côté francilien, oui : [Val-de-Marne](/souris/val-de-marne), [Seine-Saint-Denis](/souris/seine-saint-denis), [Val-d’Oise](/souris/val-d-oise) et [Essonne](/souris/essonne) ont chacun leur page. Si votre maison se trouve juste au-delà de la région, demandez-nous au téléphone ce qui est envisageable.' },
    { q: 'Comment se débarrasser des souris sans y passer tous ses week-ends ?', a: 'En faisant les choses dans l’ordre : ranger la nourriture, repérer le trajet, piéger, puis reboucher. Un traitement mené à l’envers épuise tout le monde. Si deux semaines de pièges ne donnent rien, envoyez-nous une photo des emplacements, ou lisez [le service souris](/services/souris).' },
  ],
  faqComplete: true,
  sources: [INSEE, INSEE_DEUX, COMMUNES, WIKI_77, WIKI_COMMUNES, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris en Seine-et-Marne (77) : la fiche recette, en sept lignes',
      points: [
        '**Première question** : qu’a-t-elle mangé, et dans quelle pièce ?',
        '**Premier geste** : enfermer grains, croquettes et biscuits dans du dur.',
        '**Premier indice** : des crottes de 3 à 6 mm autour du paquet.',
        '**Le traitement** : pièges ou postes verrouillés sur le trajet, rebouchage ensuite.',
        '**Le coût** : dès 120 € TTC en appartement, devis gratuit en maison ou en local ([détails](/tarifs/deratisation)).',
        '**Le territoire** : 507 communes, tous les jours de la semaine.',
        '**La suite** : une attestation et un an de garantie sur les zones traitées.',
      ],
    },
    barometre: 'Hectares de céréales, chambres d’hôtel, celliers supposés par la taille des logements : ces repères viennent de Wikipédia et de l’Insee. Aucun ne compte les souris. Ils nous aident à choisir la première porte à ouvrir, et rien de plus.',
    interventionNote: 'Pour le récit d’une capture réelle, avec l’appât et l’emplacement choisis, voyez [notre intervention à Paris 11e](/blog/souris-plaque-engluee-paris-11).',
    methodes: {
      titre: 'Un traitement anti-souris adapté au garde-manger : cinq solutions pour la Seine-et-Marne',
      intro: 'Un piège entouré de nourriture a peu de chances d’intéresser qui que ce soit. Nous choisissons donc l’outil après avoir regardé ce qui reste à manger autour.',
      items: [
        { t: 'Réserve sèche et cuisine', x: 'Plaques engluées, posées à l’abri de la poussière et des mains d’enfants, derrière un meuble qui ne bouge pas. Elles révèlent la direction du passage dès les premières prises.' },
        { t: 'Garage, cellier, buanderie', x: 'Pièges mécaniques en double, contre le mur, là où les crottes se suivent. L’appât change si la souris l’ignore : céréale, biscuit ou matériau de nid.' },
        { t: 'Bureaux, gîtes et maisons intermittentes', x: 'Pièges connectés, qui préviennent en cas de capture. Ils conviennent aux lieux sans présence quotidienne et limitent les visites inutiles.' },
        { t: 'Entrepôts et parties communes', x: 'Postes sécurisés, placés près des points de repas. Le biocide professionnel y est enfermé sous clé et contrôlé par une personne titulaire du Certibiocide.' },
        { t: 'Abords de poulailler ou de verger', x: 'Piège multicapture **Ekomille**, sans raticide. Son emplacement est choisi hors du passage des volailles, après retrait du grain répandu.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous confier les souris d’une maison, d’un commerce ou d’un entrepôt du 77',
      items: [
        { t: 'Une enquête logique', x: 'Partir de la nourriture évite de fouiller cinq pièces au hasard et raccourcit la liste des suspects.' },
        { t: 'Des conseils de rangement précis', x: 'Nous vous disons quel sac changer, quelle étagère vider et quoi laisser en place jusqu’à la fin.' },
        { t: 'Un savoir-faire certifié', x: 'Le Certibiocide atteste la formation de ceux qui utilisent les produits réservés aux professionnels.' },
        { t: 'Un devis lisible', x: 'Logement et annexes y sont distingués : vous savez ce que recouvre chaque ligne du traitement.' },
        { t: 'Des ouvertures condamnées', x: 'Le passage qui menait au garde-manger est bouché avec un matériau que les dents n’entament pas.' },
        { t: 'Une présence toute la semaine', x: 'Vous pouvez nous appeler et nous recevoir aussi en soirée et le week-end, pratique quand on travaille loin de chez soi.' },
      ],
    },
    attente: {
      titre: 'Avant la visite en Seine-et-Marne : couper les vivres à la souris, garder les preuves',
      faire: [
        'Dresser la **liste des denrées entamées** et leur emplacement.',
        'Placer **farine, graines et croquettes** dans du verre ou du métal.',
        'Descendre la **poubelle** chaque soir et fermer son couvercle.',
        'Soulever la **gamelle** du chien ou du chat après le repas.',
        'Garder **un emballage rongé** dans un sachet fermé, pour le technicien.',
      ],
      eviter: [
        'Laver tout le cellier **avant d’avoir photographié** les traces.',
        'Laisser un **bol de grains** pour vérifier si elle revient.',
        'Répandre de la **mort-aux-rats** près du potager ou des volailles.',
        'Transporter les **provisions du garage** vers les chambres.',
        'Compter sur les **ultrasons**, dont l’utilité est très limitée.',
      ],
      note: 'Vous entendez du bruit sans trouver le moindre paquet percé ? La réponse se cache peut-être dans une cloison : [souris dans les murs](/blog/souris-dans-les-murs-cloisons).',
    },
    tarifsIntro: 'En Seine-et-Marne, plus d’un logement sur deux est une maison, et chaque réserve de nourriture ajoute une pièce à inspecter. L’appartement est traité dès 120 € TTC. Pour le reste, comptez les endroits où l’on stocke à manger, humains et animaux compris, et donnez-nous ce nombre : il aide à établir un devis juste, toujours gratuit.',
    garantie: {
      titre: 'Un an de garantie contre les souris dans le 77 : si elle repasse à table',
      paras: [
        'Un nouveau paquet percé dans une pièce traitée, moins d’un an après notre venue ? Ne le jetez pas : photographiez-le et appelez. Nous revenons voir si la souris a rouvert un ancien passage, si un autre s’est formé ou si une source de nourriture est apparue entre-temps.',
        'Cette garantie porte sur les zones traitées indiquées au devis. Un hangar ajouté plus tard ou un abri non visité n’en font pas partie. De votre côté, continuez à fermer les sacs : ce n’est pas une clause en petits caractères, c’est ce qui rend le résultat durable.',
      ],
    },
    pros: {
      titre: 'Hôteliers, logisticiens, restaurateurs du 77 : surveiller les souris là où l’on mange',
      intro: 'Dans une entreprise, la nourriture se trouve rarement à un seul endroit. Notre première visite sert à dresser la carte des repas, officiels ou non. Le détail de nos prestations figure sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Hôtels et résidences de tourisme', x: 'Bussy-Saint-Georges et Montévrain totalisent à elles deux 862 chambres. Buffet, lingerie, bagagerie : trois zones à surveiller avant les étages.' },
        { t: 'Restaurants, boulangeries, fromageries', x: 'Farine, pain et produits laitiers se protègent au sol comme en hauteur. Le règlement (CE) 852/2004 demande des procédures contre les nuisibles : notre attestation vient les compléter.' },
        { t: 'Entrepôts et bureaux', x: 'Salle de pause, quai, poste de garde. Nous équipons ces points d’abord, et nous n’étendons le dispositif que si des traces le justifient.' },
        { t: 'Syndics, bailleurs, foyers et Ehpad', x: 'Local à déchets, cuisine commune, offices d’étage. Le passage est organisé avec le responsable du site, sans dispositif accessible aux résidents.' },
      ],
    },
    prevention: {
      titre: 'Un garde-manger sans souris en Seine-et-Marne : cinq règles de cuisine',
      items: [
        { t: 'Décanter au retour des courses', x: 'Le carton et le plastique mince partent au tri, le contenu va dans une boîte. Trois minutes, une seule fois par semaine.' },
        { t: 'Faire tourner les stocks', x: 'Ce qui est ancien passe devant. Un paquet que l’on déplace régulièrement ne devient pas un abri.' },
        { t: 'Surélever et décoller', x: 'Étagère à bonne hauteur, quelques centimètres entre les sacs et le mur : on voit le sol, donc les traces.' },
        { t: 'Nourrir les animaux à heure fixe', x: 'Gamelle, mangeoire et graines pour oiseaux se retirent après usage. Le compost reçoit des épluchures, pas des restes cuisinés.' },
        { t: 'Contrôler les percements', x: 'Autour du gaz, de l’eau et de la hotte, un joint solide coupe l’accès le plus court à la cuisine.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris en Seine-et-Marne (77) : cuisine professionnelle, bébé ou fil rongé',
      paras: [
        'Certaines tables ne peuvent pas attendre : un biberon posé près d’une crotte, un restaurant à l’heure du service, une gaine mordue derrière le four. Isolez la pièce, jetez ce qui est souillé, gardez une photo. Ne déplacez pas les meubles : vous risqueriez de pousser l’animal vers la pièce voisine.',
        'Téléphonez au **07 68 07 72 19** et annoncez l’**urgence** d’emblée, avec la commune et le type de lieu. Un **exterminateur** de notre équipe vous répond sur les possibilités de passage et sur le coût du traitement. Toutes les **urgences** ne se ressemblent pas : quelques mots sur les personnes présentes nous aident à bien réagir.',
      ],
    },
    mairieNote: 'La mairie de votre commune veille à la salubrité des lieux publics et peut écouter un signalement concernant un dépôt de déchets ou un bâtiment abandonné. Elle ne traite pas les souris d’une maison. Pour un logement loué, écrivez au bailleur ; pour une cave commune, au syndic ; pour un champ voisin, parlez d’abord à celui qui l’exploite.',
  },
}

export default fiche
