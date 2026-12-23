// Chenilles processionnaires à Sainte-Geneviève-des-Bois : refonte des pages chenilles par ville (23/12/2026).
// Faits sur la ville : geo.api.gouv.fr (91700, 35 438 habitants, 9,38 km²), Insee RP 2023 (logements, ancienneté d’emménagement),
// dossier maquettes/outils/derat-blocs/dossiers/sainte-genevieve-des-bois.txt (extrait Wikipédia : croissant, 75 ha de bois communaux à
// l’est, Orge sur trois kilomètres, bois de Séquigny, des Roches et des Trous, quartiers, communes limitrophes), OpenStreetMap via
// infos.py (Parc Pierre, parc Penafiel, parc des Mares Yvon), IGN BD Forêt V2 (0 ha). Pins de la rue de l’Orangerie : photo Wikimedia.
// Aucune commune limitrophe n’a de page chenilles ; page département absente.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('91549', 'Sainte-Geneviève-des-Bois')
const WIKI_SGB = wiki('Sainte-Geneviève-des-Bois', 'territoire, bois communaux, Orge, quartiers, communes limitrophes')
const INSEE_SGB = { label: 'Insee, dossier complet, Sainte-Geneviève-des-Bois (91549) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91549' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une ville qui porte les bois dans son nom, des pins hauts sur la pelouse de la rue de l’Orangerie, soixante-quinze hectares de bois communaux à l’est et plus de sept mille maisons : à Sainte-Geneviève-des-Bois, la question des chenilles processionnaires se pose arbre par arbre. Envoyez-nous une photo : nous disons pin ou chêne, nous annonçons le prix, puis nous retirons et détruisons les nids.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Sainte-Geneviève-des-Bois (91700) : la ville des bois, vue depuis ses arbres',
    paras: [
      'Le suffixe n’est pas décoratif. Wikipédia le rattache aux bois du territoire, dont trois subsistent : **Séquigny**, **les Roches** et **les Trous**. Le même article décrit une commune en croissant, longue de cinq kilomètres et demi, urbanisée à près de 90 %, avec soixante-quinze hectares de bois communaux regroupés à l’est, vers Fleury-Mérogis. Autrement dit, la forêt occupe un bord de la carte et les maisons tout le reste. Entre les deux court une lisière, et c’est là que les processionnaires demandent le plus d’attention.',
      'La BD Forêt de l’IGN ne recense pas de forêt de pins à Sainte-Geneviève-des-Bois. Cela ne veut pas dire qu’il n’y a pas de pins : ceux de la **rue de l’Orangerie**, plantés sur une pelouse, en sont la preuve. L’inventaire cartographie des peuplements, il ignore les groupes d’agrément et les sujets de jardin. Or le ministère de l’Agriculture explique que les papillons femelles repèrent justement les silhouettes qui se découpent sur un fond clair, donc les arbres seuls et ceux du bord.',
      'Allo Nuisible IDF, **société de lutte contre les chenilles processionnaires**, a sa base à Saint-Maurice, dans le Val-de-Marne. Nous venons chez les particuliers, dans les copropriétés et chez les gestionnaires de sites, sept jours sur sept. Le **traitement** est mécanique : on enlève les nids, on barre la descente, on limite la ponte suivante. Le détail de la prestation figure sur la page [chenilles processionnaires](/services/chenilles-processionnaires). Si la boule aperçue dans l’arbre est grise, cartonnée et parcourue d’insectes ailés, il s’agit d’autre chose : voyez [les nids de frelons à Sainte-Geneviève-des-Bois](/destruction-nid-frelon/sainte-genevieve-des-bois).',
    ],
  },
  chiffres: [
    { valeur: '75 ha', texte: 'de bois communaux à l’est de la ville, selon Wikipédia. Leur bordure compte davantage que leur surface : la processionnaire du pin se concentre sur les lisières.', source: WIKI_SGB },
    { valeur: '7 560', texte: 'maisons au recensement de 2023, soit 48,1 % des logements. Ce chiffre compte des logements, pas des jardins ni des arbres, mais il dit qui décide : ici, près d’une fois sur deux, un foyer dans sa propre maison.', source: INSEE_SGB },
    { valeur: '53,1 %', texte: 'des ménages occupent leur logement depuis dix ans ou plus (Insee, 2023). Ils ont vu grandir l’arbre du jardin et savent dire si un nid est nouveau.', source: INSEE_SGB },
    { valeur: '150 à 220', texte: 'œufs dans une seule ponte de processionnaire du pin, d’après Wikipédia. Un nid manqué en hiver peut donc relancer le cycle l’été suivant.', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'Où regarder à Sainte-Geneviève-des-Bois ? Cinq paysages d’arbres face aux chenilles processionnaires',
    intro: 'Aucune de nos sources ne cartographie les nids génovéfains. Voici plutôt cinq paysages que l’on rencontre en traversant la commune, avec ce qu’il faut y observer et l’interlocuteur à prévenir. Aucun de ces lieux n’est signalé comme infesté.',
    zones: [
      {
        nom: 'La rue de l’Orangerie et ses grands pins',
        texte: 'Des fûts nus, des houppiers perchés très haut, une pelouse rase et un chemin qui passe dessous : c’est le décor que montre la photo. Des pins dégagés comme ceux-là reçoivent le soleil d’hiver de tous côtés, une exposition que recherche l’espèce pour son nid. Nous ignorons de quelle sorte de pin il s’agit. De décembre à février, il suffit de lever la tête vers le bout des branches. Depuis l’espace public, une boule blanche se signale à la mairie ; dans un jardin voisin, elle se traite avec nous.',
        photo: photoVille('sainte-genevieve-des-bois', 'allee-orangerie.jpg', 'Grands pins et pelouse de la rue de l’Orangerie à Sainte-Geneviève-des-Bois au soleil couchant', 'Les **pins de la rue de l’Orangerie** : à cette hauteur, un éventuel nid se cherche aux jumelles, au bout des rameaux, un jour clair d’hiver.', 'Olybrius', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sainte-Genevi%C3%A8ve-des-Bois_-_Rue_de_l%27Orangerie_-_20130809_%281%29.jpg'),
      },
      {
        nom: 'Le bois des Trous, frontière avec Fleury-Mérogis',
        texte: 'La limite communale passe au milieu des arbres, et le sol y garde les fosses d’anciennes carrières de meulière. Le dossier ne dit pas quelles essences dominent ; nous ne l’inventons pas. En forêt, la règle tient en une phrase : si l’arbre est un chêne et que son tronc porte une plaque de soie, on change de chemin. Les maisons proches de l’orée ont intérêt à inspecter leurs propres chênes dès la fin avril, car l’espèce du chêne ne vit que sur eux.',
        photo: photoVille('sainte-genevieve-des-bois', 'bois-des-trous.jpg', 'Le sous-bois creusé du bois des Trous à Sainte-Geneviève-des-Bois', 'Le **bois des Trous** et son relief de carrières : au printemps, on y marche au milieu du sentier, sans s’adosser aux troncs.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Bois_des_Trous_(Essonne)_1.jpg'),
      },
      {
        nom: 'Le Perray et la vallée de l’Orge',
        texte: 'Au nord-ouest, le Perray a sa gare, son histoire de hameau et sa rivière. L’Orge longe la commune sur trois kilomètres, partagée en deux bras sur une bonne part du trajet, écrit Wikipédia. Ses berges boisées forment un couloir d’arbres propice à la promenade. Regardez le sol en mars : une file de chenilles brunes sur une allée signifie qu’un pin se trouve à proximité, pas que la rivière les a amenées.',
        photo: photoVille('sainte-genevieve-des-bois', 'orge.jpg', 'La rivière Orge à Sainte-Geneviève-des-Bois entre ses berges boisées', 'L’**Orge entre ses berges** : un parcours de promenade où la laisse courte s’impose dès que l’on croise de la soie ou une file.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:SteGenevieveDesBoisOrge.JPG'),
      },
      {
        nom: 'Saint-Hubert, les Aunettes et les ensembles d’immeubles',
        texte: 'Ici, le jardin est commun. Un arbre au pied d’une façade se regarde depuis vingt balcons, mais personne ne sait toujours qui doit appeler. La réponse est le bailleur ou le syndic, pour tout ce qui pousse sur la parcelle de la résidence. Le voisin du quatrième étage a un avantage sur le jardinier : il voit la cime en face. Une photo prise de sa fenêtre, avec le numéro du bâtiment, vaut un long courrier.',
        photo: photoVille('sainte-genevieve-des-bois', 'saint-hubert.jpg', 'Immeubles du quartier Saint-Hubert à Sainte-Geneviève-des-Bois', 'À **Saint-Hubert**, les arbres montent à hauteur de balcon : les étages sont le meilleur poste d’observation pour repérer de la soie.', 'Mehdi OUICI', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:St_Hubert_SGDB8.JPG'),
      },
      {
        nom: 'Les rues pavillonnaires, d’un trottoir à l’autre',
        texte: 'La rue Émile-Kahn résume une bonne partie de la ville : à gauche un alignement taillé, à droite des portails, des murets et des toits de tuiles. Deux responsables se font face, séparés par la chaussée. L’arbre de rue dépend en principe de la collectivité, celui derrière la clôture appartient au propriétaire. Avant de nous écrire, vérifiez de quel côté pousse le tronc : c’est lui qui compte, même si la branche dépasse.',
        photo: photoVille('sainte-genevieve-des-bois', 'rue-emile-kahn.jpg', 'Rue rectiligne avec arbres taillés à gauche et pavillons à toits de tuiles à droite, à Sainte-Geneviève-des-Bois', 'La **rue Émile-Kahn** : arbres d’alignement d’un côté, jardins privés de l’autre, donc deux interlocuteurs différents.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Émile_Kahn_-_Sainte-Geneviève-des-Bois_(FR91)_-_2026-08-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Pin ou chêne ? Identifier les chenilles processionnaires dans un jardin de Sainte-Geneviève-des-Bois',
    intro: 'Quatre scènes, deux insectes. L’arbre donne la réponse avant la chenille : des aiguilles d’un côté, des feuilles lobées de l’autre. Un doute sur une autre bête ? La page [identifier un nuisible](/identifier-nuisible) compare les plus courantes.',
    items: [
      {
        nom: 'La colonne au sol, au pied d’un pin',
        texte: 'Des chenilles brunes, tachées de roux, qui avancent tête contre queue : la file est leur signature, et elle leur a donné leur nom. Elles ne dépassent pas **40 mm** selon l’ARS Île-de-France. Elles cherchent une terre tiède et souple pour s’y enfoncer de quelques centimètres et devenir chrysalides. Wikipédia situe cette descente en mars et avril, l’ARS d’Auvergne-Rhône-Alpes la fait commencer dès février.',
        photo: { ...PH_PROCESSION, legende: 'Une **colonne de chenilles du pin** : si elle traverse une allée de pavillon, on ferme le portillon et on attend, sans la couper.' },
      },
      {
        nom: 'Le cocon blanc qui résiste à l’hiver',
        texte: 'Une masse de soie blanche, tissée au bout d’une branche bien exposée au soleil : ce nid apparaît avec les premiers froids de novembre et reste en place après le départ de ses occupantes. Pins noirs, sylvestres et maritimes sont les supports cités par l’ARS, plus rarement des cèdres. Vide ne veut pas dire sûr : les poils y restent irritants plusieurs années.',
        photo: { ...PH_NID_PIN, legende: 'Un **nid d’hiver sur un pin** : c’est cette forme blanche, à l’extrémité d’un rameau, qu’il faut chercher en décembre à Sainte-Geneviève-des-Bois.' },
      },
      {
        nom: 'La plaque de soie collée au chêne',
        texte: 'Rien ne pend, rien ne brille. Le nid du chêne ressemble à une toile sale appliquée sur l’écorce ou sous une grosse branche. Wikipédia y compte des centaines de chenilles, d’un gris argenté au dernier stade. L’ARS Île-de-France retient une teinte jaunâtre, une ligne sombre sur le dos et une longueur maximale de **50 mm**. La nymphose a lieu dans ce même nid, en juin.',
        photo: { ...PH_CHENE_NID, legende: 'Une **plaque de soie sur un chêne** : près des bois, faites le tour complet du tronc à quelques mètres, elle peut se trouver du côté caché.' },
      },
      {
        nom: 'Le ruban de chenilles qui monte et descend le tronc',
        texte: 'Sur un chêne, la procession se joue en hauteur. Les chenilles circulent en rangs serrés sur l’écorce, entre leur nid et le feuillage dont elles se nourrissent. L’ARS d’Auvergne-Rhône-Alpes le précise : elles ne gagnent pas la terre pour s’enterrer. Vos plates-bandes sont donc peu concernées ; l’air autour de l’arbre, lui, l’est vraiment, puisque les poils voyagent avec le vent.',
        photo: { ...PH_CHENE_TRONC, legende: 'Un **ruban de chenilles du chêne** sur l’écorce : entre mai et la mi-juillet, on déplace le salon de jardin loin de l’arbre et on appelle.' },
      },
    ],
  },
  local: {
    titre: 'Vivre près des bois à Sainte-Geneviève-des-Bois : jardin, chien, enfants et chenilles processionnaires',
    paras: [
      '**Un arbre que l’on connaît par cœur.** Plus d’un ménage génovéfain sur deux habite le même logement depuis au moins dix ans. C’est un atout : vous savez à quoi ressemblait le pin l’hiver dernier. Prenez une photo chaque année à la même place, en décembre, et comparez. Une tache blanche nouvelle, un rameau roussi, des aiguilles dévorées en bout de branche, et vous tenez l’information avec deux mois d’avance sur la descente. Pour le chêne, la photo se prend en mai.',
      '**Les saisons qui comptent.** L’ARS Île-de-France demande de se méfier des pins de janvier à mai et des chênes d’avril à juillet. Avril et mai cumulent donc les deux espèces. L’été n’est pas vide pour autant : le papillon du pin vole de fin juin à la mi-août et peut parcourir quelques kilomètres pour pondre. Un jardin peut donc recevoir des visiteuses venues d’une autre commune, quel que soit le soin apporté à ses arbres.',
      '**Le chien, premier exposé.** Il renifle, il lèche, il prend en gueule. L’ARS décrit chez les chiens, les chats et les chevaux des atteintes graves de la langue pouvant aller jusqu’à la nécrose. Une salivation soudaine après une sortie au bord de l’Orge ou dans les bois impose d’appeler un vétérinaire sur-le-champ. Mettez des gants pour manipuler l’animal et ne frottez surtout pas sa gueule. Deux centres antipoison vétérinaires répondent tous les jours de 8 h 30 à minuit : **04 78 87 10 40** et **02 40 68 77 40**.',
      '**Le potager et le linge.** Dans un jardin de pavillon, tout se côtoie : l’étendoir, les salades, la balançoire et l’arbre. Si l’un de vos voisins ou vous-même avez un arbre colonisé, le dépliant de l’ARS recommande de laver les récoltes et de ne plus sécher le linge dehors à proximité. Ajoutons une évidence de bricoleur : pas de souffleur, pas de tondeuse sous l’arbre. Tout ce qui brasse l’air ou l’herbe remet les poils en mouvement.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Sainte-Geneviève-des-Bois (91700) : de la photo au dernier nid',
    etapes: [
      { t: 'Vous photographiez, nous comptons', x: 'Une vue de l’arbre entier avec la maison pour l’échelle, une vue rapprochée au zoom, sans avancer sous les branches. Nous en tirons l’espèce, le nombre de nids et la hauteur. Vous recevez un prix : **dès 89 € TTC** si le nid est accessible, **149 € TTC** s’il est en hauteur et demande la perche télescopique. Pour un très grand arbre ou une résidence, c’est un devis gratuit.' },
      { t: 'Nous préparons le terrain', x: 'Le jour venu, le technicien repère le vent, l’accès par le portail et la zone à dégager. Les enfants restent à l’intérieur, les animaux aussi, les fenêtres côté arbre sont fermées. Il enfile combinaison, gants, masque et lunettes avant d’approcher.' },
      { t: 'Nous retirons, puis nous détruisons', x: 'Chaque nid est détaché avec son morceau de rameau ou décollé de l’écorce, puis enfermé et détruit de manière à ne pas relâcher de poils. Les pins se traitent de préférence l’hiver, avant la descente ; les chênes, au printemps et en été.' },
      { t: 'Nous pensons à l’année d’après', x: 'Écopiège sur le tronc si un nid demeure hors d’atteinte, pièges à phéromones l’été, emplacement d’un nichoir à mésanges : le **traitement** se termine par un calendrier adapté à votre arbre. La garantie est d’un an, avec attestation d’intervention pour un syndic ou un bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Sainte-Geneviève-des-Bois (91700) : cinq situations types et nos réponses',
    cas: [
      { t: 'Situation type 1 : le pin planté à l’arrivée dans la maison', x: 'Trente ans plus tard, il dépasse le toit et porte deux boules blanches au sommet. Le propriétaire possède une échelle et hésite. Mauvaise idée : à bout de bras, le nid s’ouvre au-dessus du visage. La perche télescopique travaille depuis le sol. Pour un nid en hauteur, le prix est de **149 € TTC** ; avec plusieurs nids, nous établissons un devis avant de nous déplacer.' },
      { t: 'Situation type 2 : une toile sur le chêne du fond, côté bois', x: 'Fin mai, une plaque grise est visible à deux mètres du sol, près de la cabane des enfants. On condamne ce coin du jardin, on récupère les jouets plus tard et avec des gants. Le traitement du chêne, donc l’**élimination des nids**, se fait à cette saison, quand les chenilles sont regroupées dedans.' },
      { t: 'Situation type 3 : une file sur le parking d’une résidence', x: 'Le gardien pense au balai et au jet d’eau. Les deux dispersent les poils. Mieux vaut interdire quelques places avec un ruban, prévenir les habitants par une affiche et retrouver le pin d’origine. S’il pousse sur la parcelle, l’**exterminateur** intervient pour le bailleur ou le syndic ; s’il pousse chez un voisin, on le prévient.' },
      { t: 'Situation type 4 : un vieux nid découvert en taillant', x: 'Sec, gris, percé, il semble hors service. Il garde des poils actifs, l’ARS est claire sur ce point. On pose le sécateur, on ne met rien au compost et on ne brûle pas la branche. Un nid bas de ce genre relève du premier tarif, **dès 89 € TTC**, retrait et destruction compris.' },
      { t: 'Situation type 5 : l’arbre du voisin déborde chez vous', x: 'Le nid est dans son pin, les poils tombent sur votre terrasse. La discussion vient d’abord, photo en main. Nous pouvons chiffrer l’**échenillage** pour lui, puisque c’est son arbre et sa décision. Si rien ne bouge, un écrit daté puis le conciliateur de justice permettent d’avancer sans se fâcher.' },
    ],
  },
  quiPaie: {
    titre: 'Pin du jardin, chêne du bois, arbre de résidence : qui agit contre les chenilles à Sainte-Geneviève-des-Bois ?',
    paras: [
      '**Chez vous, c’est vous.** Près de six ménages génovéfains sur dix sont propriétaires de leur logement (59,2 %, Insee 2023). Pour un arbre planté sur leur terrain, l’ARS Île-de-France oriente vers une entreprise spécialisée ou un professionnel qualifié. Locataire d’une maison ? Écrivez au propriétaire avant toute commande, datez votre message et joignez une image. Si la question des frais vous oppose, l’ADIL informe gratuitement locataires et bailleurs.',
      '**En immeuble, c’est le gestionnaire.** Les pelouses et les arbres d’une copropriété sont des parties communes : le conseil syndical alerte, le syndic commande. Dans le parc social, qui loge 22,6 % des ménages de la ville, le bailleur tient ce rôle. Après le traitement, notre attestation indique ce qui a été retiré, utile au dossier et aux habitants qui demandent si c’est fait.',
      '**Dans les bois et les rues, c’est la commune.** Les bois génovéfains de l’est sont communaux d’après Wikipédia, tout comme leurs arbres. Le cadre national existe depuis le **décret n° 2022-686 du 25 avril 2022**, qui fait entrer les deux insectes dans la liste sanitaire nationale. Au préfet de prendre un arrêté s’il le juge utile, au maire d’en assurer le respect dans sa commune. Un texte local s’applique-t-il à votre rue ? La question se pose à la mairie, seule à pouvoir y répondre.',
    ],
  },
  faq: [
    { q: 'Les pins de la rue de l’Orangerie ont-ils des chenilles processionnaires ?', a: 'Nous ne disposons d’aucun signalement à leur sujet et nous ne l’affirmons donc pas. Ce sont des pins dégagés, un profil que l’espèce apprécie. Si vous voyez une boule blanche au bout d’une branche, prenez une photo et transmettez-la à la mairie.' },
    { q: 'Le nom « des-Bois » veut-il dire que la ville est plus exposée ?', a: 'Pas en soi. Il rappelle l’ancienne forêt de Séquigny. Ce qui expose un jardin, c’est la présence d’un pin ou d’un chêne, et sa position en lisière ou à l’écart des autres arbres. Un pin seul au milieu d’une pelouse, loin de tout bois, peut très bien être choisi.' },
    { q: 'J’habite près du bois des Trous : que faire chez moi au printemps ?', a: 'Contrôlez vos chênes à partir d’avril, en regardant le tronc et le dessous des grosses branches. Pour la partie boisée, restez sur les chemins et signalez ce que vous voyez à la commune. Si un nid se trouve dans votre jardin, appelez-nous avant de déplacer quoi que ce soit.' },
    { q: 'Combien coûte le retrait d’un nid dans un jardin génovéfain ?', a: '**Dès 89 € TTC** s’il est accessible et **149 € TTC** s’il faut la perche télescopique. Au-delà (nacelle, série d’arbres, résidence), le devis est gratuit et établi avant le déplacement. La page [tarifs chenilles](/tarifs/chenilles-processionnaires) explique ce qui fait varier le prix.' },
    { q: 'Mon pavillon n’a pas de pin, mais une file traverse mon allée. Pourquoi ?', a: 'Les chenilles viennent d’un arbre voisin et cherchent un sol où s’enterrer. Elles ne s’installeront pas dans la maison. Rentrez les animaux, laissez passer la file et cherchez du regard le pin le plus proche : c’est là que le **traitement** doit avoir lieu.' },
    { q: 'Que dire au bailleur aux Aunettes ou à Saint-Hubert ?', a: 'L’essentiel tient en trois lignes : le bâtiment, l’emplacement de l’arbre, la date. Ajoutez la photo et demandez une réponse écrite. Prévenez aussi le gardien, qui peut fermer un passage. Nous intervenons ensuite sur demande du bailleur et lui remettons une attestation.' },
    { q: 'La promenade au bord de l’Orge est-elle déconseillée ?', a: 'Non. Gardez simplement l’animal en laisse entre janvier et juillet, ne vous asseyez pas contre un tronc et faites demi-tour si une file barre le chemin. En rentrant, un coup d’œil à la gueule et aux pattes du chien prend quelques secondes.' },
    { q: 'Peut-on traiter les arbres d’un commerce de la Croix-Blanche ?', a: 'Oui, si l’exploitant ou le gestionnaire du terrain commande le traitement. Autour d’un magasin ou d’un bureau, nous regardons les arbres du parking, les passages de clients et les abords des terrasses. Le chiffrage dépend du nombre d’arbres et de leur hauteur.' },
    { q: 'Quand faut-il réserver l’échenillage d’un pin ?', a: 'Dès que vous voyez le nid. Pour ce traitement, la bonne fenêtre s’ouvre en décembre et se referme lorsque les chenilles commencent à descendre, parfois dès février. Après une nuit fraîche, la colonie est rassemblée dans son nid, ce qui facilite le retrait.' },
    { q: 'Mon enfant a touché une chenille : que faire dans l’heure ?', a: 'Empêchez-le de se frotter les yeux, retirez ses vêtements, douchez-le en rinçant bien les cheveux. Un ruban adhésif posé puis décollé enlève une partie des poils. Pour un conseil, le centre antipoison répond au **01 40 05 48 48**. S’il respire mal, composez le **15** sans attendre.' },
    { q: 'Les boutons peuvent-ils apparaître plusieurs heures après ?', a: 'Oui, cela arrive. L’ARS d’Auvergne-Rhône-Alpes donne une à douze heures pour l’éruption, et dix à dix-huit jours pour sa disparition. Pensez donc aux arbres croisés plus tôt dans la journée, au travail ou en promenade, et pas uniquement à votre jardin.' },
    { q: 'Le maire peut-il m’obliger à traiter mon arbre ?', a: 'La réglementation permet au préfet de prescrire des mesures et au maire de les faire respecter. Le ministère de la Santé indique que la destruction peut être imposée si l’effet sur la santé est manifeste. Pour votre adresse, seule la mairie peut vous dire si une règle locale existe.' },
    { q: 'Le lierre ou la hauteur empêchent-ils de voir un nid ?', a: 'Le lierre cache un nid de chêne, la hauteur cache un nid de pin. Dans le premier cas, examinez les grosses branches au-dessus du lierre, sans l’écarter à la main. Dans le second, reculez jusqu’au trottoir d’en face ou demandez une photo à un voisin mieux placé.' },
    { q: 'Un piège autour du tronc suffit-il pour un grand pin ?', a: 'Il intercepte les chenilles qui descendent, à condition d’être posé à temps et de faire le tour complet. Il n’enlève pas les nids, dont les poils continuent à tomber. C’est donc une solution d’appoint quand le **retrait des nids** ne peut pas être total.' },
    { q: 'Mon pin a perdu ses aiguilles : est-il condamné ?', a: 'Non, dans le cas général. Le Département de la santé des forêts indique qu’une défoliation, même complète, ne tue pas l’arbre. Avant de penser à la tronçonneuse, faites retirer les nids, puis observez-le au printemps. Un **traitement** bien mené vaut mieux qu’un abattage regretté.' },
    { q: 'Puis-je planter un nouveau pin après avoir eu des chenilles ?', a: 'La Ville de Paris conseille d’en planter là où le public est peu exposé. Dans un petit jardin où jouent des enfants, une autre essence évite la question. Nous en parlons avec vous à la fin de l’intervention, selon la place disponible.' },
    { q: 'Comment éviter de confondre avec un nid de guêpes dans l’arbre ?', a: 'La soie des chenilles est blanche et fibreuse ; un nid de guêpes ou de frelons ressemble à du papier gris et l’on y voit un va-et-vient en vol. Envoyez une photo en cas d’hésitation, ou consultez [les nids de guêpes à Sainte-Geneviève-des-Bois](/destruction-nid-guepes/sainte-genevieve-des-bois).' },
    { q: 'Aurai-je encore des chenilles l’année suivante ?', a: 'C’est possible. Le ministère de l’Agriculture décrit des pics d’un à trois ans, puis cinq à huit ans plus calmes, et aucun procédé n’empêche un papillon venu d’ailleurs de pondre. D’où l’intérêt de compléter le traitement par des pièges d’été et un contrôle en décembre.' },
    { q: 'Travaillez-vous aussi autour de Sainte-Geneviève-des-Bois ?', a: 'Oui, y compris à Villemoisson, Morsang, Saint-Michel ou Longpont, qui touchent la commune. Un peu plus loin, nos pages détaillent la situation de [Savigny-sur-Orge](/chenilles-processionnaires/savigny-sur-orge), de [Viry-Châtillon](/chenilles-processionnaires/viry-chatillon) et d’[Évry-Courcouronnes](/chenilles-processionnaires/evry-courcouronnes), à neuf kilomètres à l’est.' },
    { q: 'Répondez-vous le dimanche pour une urgence chenilles ?', a: 'Oui, tous les jours, week-ends compris, au 07 68 07 72 19 ou sur WhatsApp. Précisez si un enfant ou un animal a accès à l’arbre. Nous vous disons quoi fermer et quoi éviter, puis nous fixons le rendez-vous et le prix.' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_SGB, INSEE_SGB, IGN_BDFORET, ARS_IDF, ARS_IDF_DEPLIANT, ARS_ARA, SANTE_FR, DSF_PIN, WIKI_PIN, WIKI_CHENE, PARIS_CHENILLES, SENAT_DECRET],
  blocs: {
    essentiel: {
      titre: 'L’essentiel sur les chenilles processionnaires à Sainte-Geneviève-des-Bois',
      points: [
        '**Deux espèces** : l’une vit sur les pins (parfois les cèdres), l’autre uniquement sur les chênes.',
        '**Quand se méfier** : dès janvier sous les pins, dès avril sous les chênes, jusqu’en juillet.',
        '**Où regarder** : pins isolés des pelouses et des jardins, chênes proches des bois de l’est.',
        '**Ce que l’on fait** : retrait et destruction des nids, écopièges, pièges à phéromones, sans insecticide.',
        '**Combien** : dès 89 € TTC si le nid est accessible, 149 € TTC à la perche, sur devis pour le reste.',
        '**Qui appelle** : le propriétaire, le syndic ou le bailleur ; la mairie pour les bois communaux et les rues.',
        '**Après** : garantie d’un an, conseils pour l’hiver suivant, attestation pour les gestionnaires.',
      ],
    },
    barometre: 'Les chiffres sur la ville viennent de l’Insee et de Wikipédia, ceux sur l’insecte des agences de santé et du ministère de l’Agriculture. Aucun ne mesure le nombre de nids à Sainte-Geneviève-des-Bois : nous préférons le préciser. Pour comprendre l’année complète de l’insecte, lisez [cycle et dangers des chenilles processionnaires](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Vous voulez voir le geste avant de vous décider ? Notre chantier filmé à Versailles montre la perche télescopique à l’œuvre dans un pin puis dans des cèdres, sans nacelle. Les grands pins de jardin posent la même question de hauteur.',
    methodes: {
      titre: 'Quel traitement contre les chenilles processionnaires à Sainte-Geneviève-des-Bois, pour quel arbre ?',
      intro: 'Un pin de pelouse, un chêne de lisière et un arbre de résidence ne reçoivent pas le même traitement. Cinq outils se combinent selon la saison.',
      items: [
        { t: 'Le retrait à la main, pour les nids bas', x: 'Le technicien coupe le rameau ou décolle la soie, protégé de la tête aux pieds. C’est la solution la plus directe pour un jeune pin de jardin.' },
        { t: 'La perche, pour les cimes', x: 'Elle évite l’échelle et la nacelle dans une partie des jardins. Le sol doit être dégagé sous l’arbre : pensez à déplacer voiture, mobilier et jeux.' },
        { t: 'L’écopiège, pour la descente', x: 'Ce collier guide les chenilles du pin vers un sac au lieu de les laisser gagner la pelouse. On le pose avant la fin de l’hiver, et il ne concerne pas le chêne.' },
        { t: 'Le piège à phéromones, pour l’été', x: 'Il attire les papillons mâles et réduit les accouplements. Son rôle est préventif : il ne fait rien contre un nid déjà tissé. Plus de détails dans [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).' },
        { t: 'Le nichoir, pour la durée', x: 'La mésange charbonnière consomme les chenilles âgées. Un nichoir ne vide pas un arbre, mais il a toute sa place dans une ville de jardins.' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses chenilles à notre société à Sainte-Geneviève-des-Bois : six bonnes raisons',
      items: [
        { t: 'Un avis sur photo', x: 'Pin, chêne ou fausse alerte : vous le savez avant de dépenser quoi que ce soit.' },
        { t: 'Deux prix affichés', x: '89 € TTC en accès simple, 149 € TTC à la perche. Le reste est chiffré gratuitement.' },
        { t: 'Un matériel pensé pour la hauteur', x: 'La perche télescopique atteint des nids que l’escabeau ne permet pas d’approcher.' },
        { t: 'Aucun insecticide', x: 'Retrait et pièges mécaniques : rien n’est pulvérisé au-dessus de vos salades ou de votre bassin.' },
        { t: 'Un document pour les tiers', x: 'Syndic, bailleur ou voisin inquiet : l’attestation précise ce qui a été fait.' },
        { t: 'Un an de garantie', x: 'Elle porte sur les arbres traités, dans les conditions inscrites au devis.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien : les bons gestes dans un jardin génovéfain',
      faire: [
        'Fermer **portillon et fenêtres** du côté de l’arbre.',
        'Prévenir **les voisins mitoyens**, surtout s’ils ont un chien.',
        'Rentrer **gamelles, jouets et linge** restés dehors.',
        'Noter **l’heure et le trajet** d’une procession, photo à l’appui.',
        'Se **laver les mains** et changer de vêtements après une exposition.',
      ],
      eviter: [
        'Tirer sur le nid avec **un râteau ou un jet d’eau**.',
        'Passer **la tondeuse** ou le souffleur sous les branches.',
        'Déposer des rameaux touchés au **compost**.',
        'Faire un **feu** avec le nid.',
        'Laisser un enfant **ramasser** une chenille, même immobile.',
      ],
      note: 'Le chêne a ses propres précautions, décrites dans [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
    },
    tarifsIntro: 'À Sainte-Geneviève-des-Bois, le prix du traitement dépend d’abord de la hauteur. Un jeune pin de jardin se traite depuis le sol ; un arbre planté il y a plusieurs décennies demande la perche, parfois une nacelle. Le nombre de nids et l’espèce complètent le calcul. Deux photos suffisent pour un chiffrage gratuit.',
    garantie: {
      titre: 'Un an de garantie sur le traitement des chenilles à Sainte-Geneviève-des-Bois',
      paras: [
        'La garantie dure un an et porte sur les arbres que nous avons traités. Si un nid réapparaît dessus, envoyez une nouvelle photo : nous vérifions s’il s’agit d’un oubli ou d’une ponte récente, et nous appliquons ce que prévoit le devis.',
        'La garantie du **traitement** ne s’étend pas au pin du voisin ni au chêne du bois. Dans une ville de jardins mitoyens, mieux vaut donc se parler entre riverains : deux arbres traités le même hiver protègent mieux une rue qu’un seul.',
      ],
    },
    pros: {
      titre: 'Résidences, bureaux, écoles, commerces : organiser la lutte contre les chenilles à Sainte-Geneviève-des-Bois',
      intro: 'Dès que l’arbre est vu par plusieurs personnes, il faut quelqu’un pour décider. Voici comment nous travaillons avec ceux qui gèrent un terrain planté.',
      items: [
        { t: 'Conseils syndicaux et syndics', x: 'Un tour des pins et des chênes de la parcelle, un devis par arbre, une décision prise avant la descente plutôt qu’en pleine saison.' },
        { t: 'Bailleurs', x: 'Une seule demande pour plusieurs bâtiments, des accès prévus avec le gardien et une attestation après l’**élimination des nids**.' },
        { t: 'Foyers et Ehpad', x: 'Le jardin d’un établissement se traite en tenant compte des sorties des résidents et des fenêtres ouvertes aux beaux jours.' },
        { t: 'Écoles, crèches et entreprises', x: 'Le gestionnaire du site choisit le créneau, nous sécurisons la zone. Présentation de nos services aux [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Un calendrier simple pour les pins et les chênes de Sainte-Geneviève-des-Bois',
      items: [
        { t: 'Décembre : la photo annuelle', x: 'Même place, même angle, ciel clair. Toute boule blanche nouvelle déclenche une demande de prix.' },
        { t: 'Janvier : le retrait', x: 'La colonie est au nid, le traitement est donc le plus net. C’est aussi le moment de poser un collier sur les pins où subsiste un nid très haut.' },
        { t: 'Mai : le tour des chênes', x: 'On contrôle troncs et charpentières, d’abord du côté des bois et des espaces de jeu.' },
        { t: 'Juillet et août : les papillons', x: 'Les pièges à phéromones travaillent pendant les vols de la processionnaire du pin.' },
        { t: 'Octobre : les nichoirs', x: 'Posés avant l’hiver, ils sont prêts quand les mésanges cherchent où nicher.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Sainte-Geneviève-des-Bois : qui appeler, dans quel ordre',
      paras: [
        'D’abord les personnes. Une gêne pour respirer, un visage qui gonfle ou un malaise relèvent du **15** ou du **112**, et du **114** pour les personnes sourdes ou malentendantes. Ensuite l’animal, avec un appel au vétérinaire dès la première salivation anormale. L’arbre vient en troisième, même si c’est lui la cause.',
        'Pour l’arbre, justement, joignez-nous au **07 68 07 72 19**. Une **urgence** de ce type se règle mieux avec une photo : notre **société de lutte contre les chenilles processionnaires** identifie l’espèce, vous indique la zone à fermer et fixe un passage, sept jours sur sept.',
      ],
    },
    mairieNote: 'Un nid dans un bois communal, un square ou un arbre de rue ? Prévenez la mairie de Sainte-Geneviève-des-Bois en indiquant le chemin ou le numéro le plus proche. L’ARS Île-de-France rappelle aussi qu’un dispositif national de signalement existe.',
  },
}
export default fiche
