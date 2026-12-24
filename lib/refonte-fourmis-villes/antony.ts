// Fourmis à Antony (92160) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : faire soi-même ou faire faire. La ville a connu deux expériences de Castors (maisons bâties par leurs habitants, 1953-1957) :
// que peut faire l’habitant contre les fourmis, et où commence le travail du technicien ?
// Faits sur la ville : geo.api.gouv.fr (92002 : 64 263 habitants, 9,56 km², 6 721 hab/km²) ; Insee RP 2023 (types, pièces, construction,
// emménagement, statut, ménages, hôtels) ; Wikipédia (Castors, vieux village sur marnes vertes, Bièvre et ru des Godets dans le parc Heller,
// maisons villageoises, meulière, Art nouveau et Art déco, 80 % de pavillons jusqu’en 1954, Noyer-Doré rénové jusqu’en 2014, climat, voisines).
// Écartés par prudence : nombre exact de maisons des Castors (absent de l’extrait), sociétés et employeur cités, établissements de santé et
// d’enseignement, nombre d’habitants du Noyer-Doré, projets d’aménagement datés, valeurs de climat manquantes.
// Page département fourmis absente : aucun lien. Verrières-le-Buisson et Wissous : pas de page fourmis, citées sans lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92002', 'Antony')
const WIKI_ANT = wiki('Antony', 'maisons des Castors, vieux village et marnes vertes, Bièvre et ru des Godets, maisons villageoises, architecture, Noyer-Doré, climat, communes limitrophes')
const INSEE_ANT = { label: 'Insee, dossier complet, Antony (92002) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92002' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Dans les années 1950, des habitants d’Antony ont bâti leur maison de leurs mains, le week-end et pendant les vacances. Contre les fourmis aussi, une partie du travail est à votre portée : observer, ranger, refermer. Une autre demande un appât choisi pour l’espèce et un œil exercé. Cette page trace la frontière entre les deux, sans vous vendre un traitement là où un joint suffit.',
  societe: {
    titre: 'Société de désinsectisation à Antony (92160) : fourmis, ce qui vous revient et ce qui nous revient',
    paras: [
      'Antony compte **64 263 habitants** sur **9,56 km²** (geo.api.gouv.fr). L’Insee y recense **9 063 maisons** en 2023, soit 29,2 % des logements, et 21 632 appartements. Selon Wikipédia, les pavillons formaient encore 80 % du parc jusqu’en 1954, avant que des ensembles d’immeubles ne s’élèvent sur les dernières terres cultivées. Les deux villes cohabitent : celle où l’on a une boîte à outils au garage, et celle où l’on appelle le gardien.',
      'Une **société de désinsectisation** n’a pas à s’occuper de chaque fourmi aperçue sur un rebord de fenêtre. Trois ouvrières égarées se balaient. Une file qui revient chaque matin, des insectes minuscules au bord du lavabo ou de la sciure sous une boiserie posent un autre problème : la reine est à l’abri, et seul un traitement choisi pour l’espèce peut l’atteindre. Voilà où s’arrête le bricolage et où commence notre métier.',
      'Nos techniciens viennent de **Saint-Maurice**, dans le Val-de-Marne, sept jours sur sept, soirées comprises. Ils traitent aussi à Antony les [punaises de lit](/punaises-de-lit/antony), les [nids de guêpes](/destruction-nid-guepes/antony) et les [nids de frelons](/destruction-nid-frelon/antony), trois sujets sur lesquels nous déconseillons franchement de se lancer seul. Pour des bruits au plafond ou des crottes à la cave, voyez la [dératisation à Antony](/deratisation/antony).',
    ],
  },
  chiffres: [
    { valeur: '13 746 ménages', texte: 'antoniens habitent le même logement depuis dix ans ou plus, près d’un sur deux. À force, on connaît sa maison par cœur : ce volet qui gonfle, ce carreau qui bouge. Cette mémoire vaut de l’or au moment de chercher une entrée.', source: INSEE_ANT },
    { valeur: '57,0 %', texte: 'des ménages sont propriétaires de leur résidence principale en 2023. Dans une maison individuelle, eux peuvent décider seuls de reprendre un joint ou un seuil ; les locataires, 40,9 %, passent d’abord par le bailleur pour ce qui touche au bâti.', source: INSEE_ANT },
    { valeur: '5 à 10 jours', texte: 'avec un appât, c’est le temps au bout duquel l’université de Californie observe nettement moins de fourmis. Le bricoleur pressé, lui, vaporise le deuxième soir et perd le bénéfice de son attente.', source: UC_IPM_FOURMIS },
    { valeur: '7 à 15 mm', texte: 'mesure une ouvrière charpentière. À cette taille, inutile de sortir la loupe : si une grosse fourmi sombre trotte sur une poutre ou un seuil de bois, posez les outils et prenez une photo.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Antony : cinq adresses, cinq partages entre l’habitant et le technicien',
    intro: 'La Bièvre au creux du parc Heller, un vieux village assis sur des marnes vertes, des rues de pavillons, des barres d’après-guerre, des bureaux vitrés : ce que l’on peut faire soi-même change avec le décor. En voici cinq exemples, choisis pour leurs différences et non parce que des fourmis y auraient été signalées.',
    zones: [
      {
        nom: 'Les pavillons des Castors, bâtis par leurs habitants',
        texte: 'Entre 1953 et 1957, des familles ont élevé ici leurs maisons mitoyennes sur d’anciens jardins ouvriers, en y consacrant leurs jours de repos, raconte Wikipédia. Au fil des décennies, un pavillon de ce type évolue : on y ajoute un auvent, on déplace une porte, on coule une terrasse. **À vous** la tournée des seuils et des bacs, une lampe à la main. **À nous** l’appât et le nid, surtout si la file passe d’une moitié de la maison à l’autre.',
        photo: photoVille('antony', 'castors-maison-mitoyenne.jpg', 'Une grande maison mitoyenne à crépi saumon et toit de tuiles, entourée de haies et de petits jardins, cité des Castors à Antony', 'Une maison mitoyenne des **Castors** : petites haies, terrasse et seuils se contrôlent soi-même ; le nid, lui, se traite.', 'Arn', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_mitoyenne_de_Castors.jpg'),
      },
      {
        nom: 'Les maisons de vignerons du centre',
        texte: 'Un long pignon de moellons, des lucarnes de bois, des volets pleins : ces bâtisses alignées rappellent l’Antony villageois. Le vieux bourg repose sur des marnes vertes, à la limite de la nappe, précise Wikipédia. Dans une maison ancienne, un joint de mortier se reprend un samedi. Mais **choisir** quel joint reprendre, parmi cent, suppose d’avoir vu la fourmi s’y glisser. Sur une lucarne ou un linteau, ne grattez rien avant d’avoir cherché la sciure.',
        photo: photoVille('antony', 'maisons-de-vignerons.jpg', 'Rangée de maisons anciennes à lucarnes, dont un haut pignon de pierre apparente à l’angle d’une rue du centre d’Antony', 'Les **maisons de vignerons** : dans un mur de moellons, on repère d’abord le passage des ouvrières, on rejointoie ensuite.', 'AntonyB', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Maisons_vignerons.jpg'),
      },
      {
        nom: 'Un grand immeuble du Noyer-Doré',
        texte: 'Plus de dix rangées de loggias empilées, des centaines de fenêtres : la rénovation du quartier du Noyer-Doré s’est achevée en 2014, indique Wikipédia. Dans une construction de cette taille, le bricolage touche vite sa limite. Un locataire peut tenir sa cuisine propre et photographier l’insecte ; il ne peut pas ouvrir une gaine ni savoir ce que voit le voisin. Le geste le plus efficace tient en une ligne : prévenir le bailleur, par écrit, dès la première file.',
        photo: photoVille('antony', 'noyer-dore.jpg', 'Un long immeuble clair à loggias superposées et façade rythmée de vert pâle, quartier du Noyer-Doré à Antony', 'Un immeuble du **Noyer-Doré** : pour un bâtiment de cette taille, un message au bailleur vaut mieux qu’une bombe par logement.', 'AntonyB', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Noyerdor%C3%A91.jpg'),
      },
      {
        nom: 'Le ru des Godets, dans le parc Heller',
        texte: 'Une passerelle de rondins moussus, un filet d’eau entre deux talus couverts de lierre : le ru des Godets coule à l’air libre et alimente ici un bras de la Bièvre. Nul besoin d’agir dans ce décor, où les fourmis ont leur place. Il donne pourtant une leçon utile au jardinier. Chez vous, un poteau, une marche ou une jardinière de bois qui verdit et reste mouillé vieillit mal. **Le remplacer** relève du bricolage ; **vérifier qu’il n’est pas habité** nous concerne.',
        photo: photoVille('antony', 'ru-des-godets-heller.jpg', 'Le ru des Godets entre deux talus, vu depuis une passerelle à garde-corps de rondins couverts de mousse, parc Heller à Antony', 'Le **ru des Godets** au parc Heller : dehors, on laisse faire. Chez soi, un bois aussi humide mérite un examen.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ru_des_Godets_dans_le_Parc_Heller.jpg'),
      },
      {
        nom: 'Le pôle de haute technologie',
        texte: 'Un mur de verre bleuté, des haies taillées au cordeau, quelques marches vers l’entrée : au bureau, personne ne vient avec son pistolet à mastic. Les collègues peuvent en revanche fermer la boîte de biscuits, vider la corbeille du coin café et **s’interdire l’aérosol** rapporté de la maison. Dans un immeuble de ce genre, le reste passe par les services généraux, qui savent où courent les câbles et à quelle heure les plateaux se vident.',
        photo: photoVille('antony', 'pole-haute-technologie.jpg', 'Immeubles de bureaux à façades de verre bleuté, haies taillées et petit escalier d’entrée, pôle de haute technologie à Antony', 'Le **pôle de haute technologie** : au bureau, chacun range son goûter, et les services généraux organisent le reste.', 'AntonyB', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Antony-p%C3%B4le_haute_technologie.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle fourmi peut-on gérer seul à Antony ? Quatre espèces, quatre niveaux de difficulté',
    intro: 'Un bricoleur classe ses chantiers du plus simple au plus délicat. Faisons de même avec les fourmis. L’ordre de cette liste n’est pas celui de la difficulté : la plus petite des quatre est aussi la plus coriace.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '**Abordable, si l’on s’y prend tôt.** Brun-noir, 3 à 5 mm, elle vit d’ordinaire dehors, sous une dalle ou au pied d’un massif, et entre pour se nourrir. Supprimer ce qui l’attire et fermer son passage suffit parfois à la décourager. Si la file se reforme malgré tout, songez à ce qu’il y a derrière : de 5 000 à 15 000 ouvrières selon la saison, et une reine qui peut vivre une vingtaine d’années.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans un pavillon antonien, rangement et seuil calfeutré règlent les petites incursions.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**À ne pas tenter seul.** D’un jaune très pâle, longue de 1,5 à 2,5 mm, elle vit toute l’année dans les bâtiments chauffés : immeubles, résidences, hôpitaux. Ses allées et venues ignorent les portes palières. Une bombe tuera celles que vous voyez, pas la colonie. Ici, la bonne initiative de l’occupant est l’abstention : aucun produit, une photo, un courrier au gestionnaire, et un traitement pensé pour l’ensemble des logements touchés.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble antonien chauffé, le meilleur outil de l’occupant reste son téléphone.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '**Un chantier à deux.** Ses ouvrières de 7 à 15 mm creusent le bois humide ou abîmé et rejettent de la sciure. Nous traitons les galeries ; vous, ou votre menuisier, supprimez la cause : gouttière percée, pied de poteau au contact de la terre, peinture écaillée. L’ordre compte : si l’on change la planche sans s’occuper de la colonie, la question du nid reste entière.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sur une lucarne ou une pergola antonienne, le traitement précède la scie.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: '**La plus facile, en général.** Petite, brun foncé, elle s’installe sous les pelouses, les dalles et les pavés. Tant qu’elle reste sur l’allée, un coup de balai sur ses monticules de sable est tout ce qu’elle demande. Le jour où elle franchit la porte, regardez le bas du seuil : un joint propre, posé une fois la circulation arrêtée, peut clore l’histoire.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sur une allée d’Antony, le balai suffit ; au seuil, c’est le joint qui compte.' },
      },
    ],
  },
  local: {
    titre: 'Se débarrasser des fourmis à Antony soi-même : jusqu’où aller, quand passer la main ?',
    paras: [
      '**Ce qui marche avec deux mains et une lampe.** Suivre la file à rebours, de l’assiette jusqu’au trou, est le premier conseil de l’université du Kentucky, et personne n’est mieux placé que l’habitant pour le faire. Comptez une demi-heure, un soir calme. Essuyez ensuite le plan de travail, enfermez le sucre, rincez la poubelle. Attendez deux jours. Si rien ne revient, vous avez eu affaire à des éclaireuses, et cette page peut se refermer.',
      '**Ce qui marche à moitié.** Reboucher la fente par où sort la file donne satisfaction un jour ou deux, puis les ouvrières trouvent un autre passage, parfois dans la pièce voisine. Le joint est utile, mais à la fin, une fois la colonie traitée. Même remarque pour le grand nettoyage à l’eau savonneuse : il efface la piste, pas le nid. Gardez ces deux gestes pour après, et photographiez la file avant d’y toucher.',
      '**Ce qui ne marche pas.** La bombe vide le carrelage et laisse le nid intact, explique l’université de Californie. Le fumigène remplit la pièce de brouillard, sans atteindre les insectes cachés, d’après l’université du Kentucky. L’eau bouillante versée entre deux dalles abîme surtout la plante d’à côté et peut vous brûler. Quant à l’essence dans un trou, encore évoquée au détour d’une clôture, n’y pensez pas : c’est un incendie en attente.',
      '**Le bon moment pour appeler.** Nous retenons cinq signaux : une file qui se reforme après une semaine d’efforts, des fourmis jaune pâle, de la sciure, des insectes ailés dans une pièce fermée, plusieurs logements touchés. Un seul suffit. L’hiver, qualifié de froid dans la description du climat antonien par Wikipédia, donne un indice de plus : une fourmi active en janvier dans un appartement a probablement son nid au chaud. Pour comprendre ce qui se joue sous terre, lisez [mode de vie et reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Antony (92160) : ce qui se passe quand vous nous passez le relais',
    etapes: [
      { t: 'Vous racontez, nous écoutons', x: 'Dites-nous tout ce que vous avez déjà essayé, y compris la bombe : personne ne vous fera la leçon, et l’information change notre façon de faire. Une photo sur WhatsApp suffit pour un devis gratuit. En appartement, le traitement débute à **120 € TTC** ; une maison ou un jardin sont chiffrés sur devis ([détail des tarifs](/tarifs/fourmis)).' },
      { t: 'Nous vérifions votre piste', x: 'Vous avez trouvé un trou ? Nous partons de là. Le technicien confirme l’espèce, puis élargit : autre face du mur, dessous d’évier, terrasse, bas de porte. La recherche va plus vite lorsque l’occupant a déjà fait la moitié du chemin.' },
      { t: 'Nous posons l’appât', x: 'Un **gel professionnel** adapté à la fourmi identifiée est déposé par petits points sur le trajet des ouvrières. Elles le portent à la fourmilière, où il atteint la reine. Un nid à portée, dans une boiserie ou sous une bordure, reçoit un traitement ciblé. Cette étape est assurée par un technicien titulaire du **Certibiocide**.' },
      { t: 'Vous reprenez la main', x: 'L’effet est en général visible sous **48 h**, et la colonie entière peut demander plusieurs semaines. Nous contrôlons, revenons si besoin, colmatons les accès repérés et vous indiquons les petits travaux utiles. La garantie couvre les zones traitées pendant **un an** ; une attestation vous est remise.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Antony (92160) : cinq cas types, avec le verdict « seul » ou « à deux »',
    cas: [
      { t: 'Dix ouvrières sur un appui de fenêtre', x: 'Cas type : première belle journée, quelques fourmis noires explorent le rebord. Verdict : seul. Un coup d’éponge, le compotier au réfrigérateur, le bac de fleurs éloigné du cadre. On reprend l’observation le lendemain à la même heure.' },
      { t: 'La boîte-appât boudée', x: 'Cas type : trois boîtes posées sous l’évier, et la file les contourne depuis dix jours. Verdict : à deux. L’exterminateur identifie l’espèce, retire ce qui brouille la piste et reprend le traitement avec un appât qui lui convient.' },
      { t: 'L’auvent qui poudre', x: 'Cas type : de la sciure tombe chaque semaine au même endroit, sous un auvent posé il y a longtemps. Verdict : à deux. Traitement des galeries d’abord, dépose de la pièce abîmée ensuite, et gouttière revue avant la prochaine averse.' },
      { t: 'Le studio et le lavabo', x: 'Cas type : un étudiant découvre des grains jaunes qui marchent près du siphon. Verdict : surtout pas seul. Il photographie, il écrit au bailleur, il ne vaporise pas. Le traitement est ensuite organisé avec les logements voisins.' },
      { t: 'La cabane des enfants', x: 'Cas type : un nid sous le plancher d’une cabane, au fond du terrain. Verdict : cela dépend. Si le bois est sain et que l’on peut déplacer le tapis de jeu, on laisse vivre. Si la planche s’enfonce sous le doigt, un examen s’impose avant de laisser remonter qui que ce soit.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis en location à Antony : jusqu’où le locataire doit-il s’en occuper ?',
    paras: [
      'Ranger, nettoyer, signaler : voilà le rôle de l’occupant. Le bâti est l’affaire du propriétaire. L’article 6 de la loi du 6 juillet 1989 l’oblige à remettre un logement décent, et service-public.fr y inclut l’absence de nuisibles. Une fenêtre qui ne joint plus ou un plancher pourri par une fuite sont donc à lui signaler, avec des photos et une date, avant d’acheter quoi que ce soit.',
      'Un locataire habile sera tenté de tout réparer lui-même. Prudence : reboucher un joint d’évier est une chose, modifier un seuil ou démonter une cloison en est une autre. Demandez un accord écrit. En cas de désaccord sur la prise en charge, l’**ADIL** renseigne gratuitement, et un conciliateur de justice peut aider à trouver une issue.',
      'Dans une copropriété ou une résidence sociale, les gaines, halls et locaux communs relèvent du syndic ou du bailleur. La désinsectisation de ces parties peut figurer parmi les charges récupérables. Sur les 27 906 résidences principales antoniennes, 4 693 sont des logements HLM loués vides, d’après l’Insee : là, le premier appel est pour l’agence ou le gardien. Le guide [nuisibles en location : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) passe les situations en revue.',
    ],
  },
  faq: [
    { q: 'À partir de quel prix faites-vous traiter des fourmis à Antony ?', a: 'Dès **120 € TTC** pour un appartement. Un pavillon avec terrasse, un jardin ou des bureaux font l’objet d’un devis gratuit, établi à partir de vos photos. Si un simple rangement peut suffire, nous vous le dirons avant de vous proposer une visite.' },
    { q: 'Faut-il essayer une boîte-appât avant d’appeler un professionnel à Antony ?', a: 'Oui, si la file est courte, noire et vient visiblement de l’extérieur. Respectez la notice, posez la boîte sur le trajet et n’utilisez aucun aérosol à côté. Non, si les fourmis sont jaune pâle, si vous voyez de la sciure ou si le voisin en a aussi.' },
    { q: 'J’habite un pavillon mitoyen : mon voisin doit-il traiter en même temps ?', a: 'Pas forcément, mais il doit être au courant. Une fourmi peut nicher d’un côté et manger de l’autre. Demandez-lui s’il voit des ouvrières au même moment et sur quel mur. Sa réponse évite parfois de chercher un nid là où il n’est pas.' },
    { q: 'Puis-je reboucher moi-même le trou par lequel elles passent ?', a: 'Oui, mais après l’extinction de la file, pas avant. L’université du Kentucky recommande de calfeutrer seuils, fenêtres et passages de tuyaux ou de câbles. Fait trop tôt, ce travail peut pousser la colonne vers une autre fente que vous ne connaissez pas encore.' },
    { q: 'Ma maison du centre d’Antony a des murs en pierre : dois-je tout rejointoyer ?', a: 'Non, ce serait un gros chantier pour peu d’effet. Repérez un soir le joint emprunté, marquez-le à la craie, puis surveillez-le quelques jours. Un mortier compatible avec la pierre se choisit avec un maçon ; notre part consiste à éteindre la colonie avant qu’il n’intervienne.' },
    { q: 'La Bièvre enterrée sous Antony attire-t-elle les fourmis dans les maisons ?', a: 'Rien ne permet de le dire. La rivière est à ciel ouvert dans le parc Heller, puis canalisée et recouverte en aval. Ce qui compte pour la fourmi charpentière, c’est le bois mouillé chez vous : une fuite de gouttière pèse davantage qu’un cours d’eau sous la rue.' },
    { q: 'Je loue un appartement au Noyer-Doré : puis-je faire venir un technicien sans prévenir ?', a: 'Mieux vaut prévenir d’abord le bailleur. Il peut avoir déjà reçu d’autres messages, disposer d’une procédure et prendre en charge les parties communes. Gardez une copie de votre envoi, avec la photo et l’étage. Nous intervenons ensuite pour le compte de celui qui passe commande.' },
    { q: 'Mes enfants veulent garder la fourmilière du jardin : est-ce raisonnable ?', a: 'Oui, si elle se tient à distance de la maison. Au jardin, les fourmis aèrent le sol et recyclent les débris, rappelle l’université du Kentucky. Faites-en un poste d’observation, sans y verser de sucre, et vérifiez de temps en temps que la file ne se dirige pas vers une porte.' },
    { q: 'Le paillage de mes massifs peut-il poser problème ?', a: 'Contre un mur, oui. L’université de Californie conseille d’écarter le paillis et la végétation de la maison. Une bande nue au pied de la façade se fait en une heure avec un râteau, et elle permet ensuite de voir passer la moindre file. Plus loin dans le jardin, laissez le paillage en place.' },
    { q: 'Que faire si j’ai déjà vaporisé un insecticide sur les fourmis ?', a: 'Arrêtez, aérez et notez le nom du produit. Ne lavez pas à grande eau pour tenter de tout effacer. En nous donnant l’endroit et la date, vous permettez au technicien de choisir un emplacement resté propre pour l’appât, un peu plus loin sur le trajet.' },
    { q: 'Des fourmis dans une prise électrique : est-ce à moi de démonter ?', a: 'Non. N’ouvrez pas l’appareillage et n’y introduisez aucun liquide. Photographiez la file, ne touchez pas aux appareils branchés dessus et faites vérifier par un électricien si l’installation paraît abîmée. L’appât se pose à côté, sur une surface sèche.' },
    { q: 'Comment savoir si mon poteau de terrasse abrite des charpentières ?', a: 'Appuyez avec la pointe d’un tournevis : un bois sain résiste, un bois abîmé cède. Cherchez aussi une poudre claire au pied et de grandes fourmis sombres le soir. Deux indices réunis justifient une photo et un appel. Ne percez pas pour y injecter un produit.' },
    { q: 'Les fourmis volantes sorties du salon, est-ce que je peux les aspirer ?', a: 'Oui, l’aspirateur convient pour les insectes ailés visibles, à condition de vider le bac dehors. Notez d’abord l’endroit précis d’où ils sortent, car c’est lui qui intéresse le technicien. Pour savoir quoi en conclure, consultez [fourmis volantes dans la maison](/blog/fourmis-volantes-maison).' },
    { q: 'Votre gel est-il plus fort que celui du commerce ?', a: 'La question est moins sa force que son choix. Nous identifions l’espèce, prenons un appât professionnel qui lui convient et le plaçons là où les ouvrières circulent vraiment. Le nid est traité directement quand on y accède. Un produit bien choisi et mal placé ne donne rien.' },
    { q: 'Mon chat explore partout : puis-je le laisser dans la maison ?', a: 'Oui, si nous le savons. Signalez-le au rendez-vous pour que les points d’appât soient glissés dans des fentes ou des endroits qu’il n’atteint pas. Écartez sa gamelle de la file, rangez les croquettes et respectez les consignes données par le technicien en partant.' },
    { q: 'Je suis bricoleur : quels travaux faire après votre passage ?', a: 'Commencez par les points que le technicien vous a signalés. En règle générale : un joint sous l’évier, un boudin au bas d’une porte, une collerette autour d’un tuyau, un bois pourri à remplacer. Attendez que plus une ouvrière ne passe, puis travaillez dans l’ordre, de l’entrée vers l’intérieur.' },
    { q: 'Peut-on vous joindre en urgence un dimanche à Antony ?', a: 'Oui, le **07 68 07 72 19** répond aussi le week-end et en soirée. Décrivez la scène : pièce, nombre approximatif, présence d’ailes ou de sciure. Selon votre récit, nous convenons d’un passage ou vous donnons un geste d’attente, et rien ne vous oblige à commander sur-le-champ.' },
    { q: 'La garantie tient-elle si je fais des travaux moi-même ?', a: 'Elle porte sur les zones traitées, pendant un an. Avant d’ouvrir un mur ou de remplacer une boiserie dans l’une d’elles, passez-nous un message : nous vous indiquerons où se trouve l’appât et s’il est temps de l’enlever. Si la file réapparaît à cet endroit, nous revenons.' },
    { q: 'Dans quelles villes proches d’Antony traitez-vous aussi les fourmis ?', a: 'Dans toutes les communes limitrophes. Au nord, [Sceaux](/fourmis/sceaux) et [Bourg-la-Reine](/fourmis/bourg-la-reine) ; à l’ouest, [Châtenay-Malabry](/fourmis/chatenay-malabry) ; à l’est, [Fresnes](/fourmis/fresnes) et [L’Haÿ-les-Roses](/fourmis/l-hay-les-roses) ; au sud, [Massy](/fourmis/massy). Verrières-le-Buisson et Wissous, en Essonne, sont desservies elles aussi.' },
    { q: 'Où apprendre à reconnaître les fourmis avant de se décider ?', a: 'Notre page [les espèces de fourmis d’Île-de-France](/fourmis) montre des portraits agrandis. Si votre insecte n’y ressemble pas, passez par l’outil [identifier un nuisible](/identifier-nuisible). Une photo nette, envoyée ensuite sur WhatsApp, permet de confirmer votre hypothèse.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_ANT,
    WIKI_ANT,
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
      titre: 'Se débarrasser des fourmis à Antony (92160) : qui fait quoi, en 7 points',
      points: [
        '**Vous** : suivre la file un soir et repérer le trou.',
        '**Vous** : enfermer le sucre, vider la poubelle, essuyer les plans.',
        '**Personne** : ni bombe, ni fumigène, ni essence dans un nid.',
        '**Nous** : identifier l’espèce et poser un gel qui atteint la reine.',
        '**Nous** : traiter le nid accessible, contrôler et repasser si besoin.',
        '**Ensemble** : fermer les accès, une fois la colonie éteinte.',
        '**Budget** : dès 120 € TTC en appartement, sur devis ailleurs ([tarifs fourmis](/tarifs/fourmis)), garantie d’un an sur les zones traitées.',
      ],
    },
    barometre: 'Un bon bricoleur vérifie sa notice ; nous faisons de même avec nos chiffres. Les données sur Antony viennent de l’Insee et de geo.api.gouv.fr, celles sur les fourmis d’universités et d’encyclopédies. Tous les liens sont réunis après les questions.',
    interventionNote: 'Vous préférez tenter seul quelques jours ? Le pas-à-pas est dans notre article [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser). Notre méthode complète se trouve sur la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Antony : la boîte à outils du technicien',
      intro: 'Elle tient dans une petite mallette. Ce qui compte n’est pas le nombre d’instruments, mais l’ordre dans lequel on les sort.',
      items: [
        { t: 'La lampe et la loupe', x: 'Avant tout produit, on regarde. Couleur, taille, trajet : l’espèce et la direction du nid se lisent là. C’est l’outil que vous possédez aussi.' },
        { t: 'Le gel appât', x: 'Quelques points discrets, posés sur la route des ouvrières, qui les transportent jusqu’à la reine. C’est la voie vers l’élimination de la colonie, et non vers un simple répit.' },
        { t: 'Le traitement du nid', x: 'Réservé aux fourmilières que l’on peut atteindre : bordure, muret, boiserie. Pour la charpentière, il vise les galeries elles-mêmes, dans le bois.' },
        { t: 'Le mastic', x: 'Il sort en dernier. Seuil, plinthe, tuyau : nous fermons les accès repérés et vous montrons ceux qui relèvent d’un menuisier ou d’un maçon.' },
        { t: 'Le carnet', x: 'Espèce, pièces, points d’entrée : ce qui a été constaté permet de comparer si une ouvrière reparaît, et nourrit l’attestation que vous conservez.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Antony : ce que vous gagnez à ne pas tout faire seul',
      items: [
        { t: 'Un avis franc', x: 'Si votre file se règle avec une éponge et un couvercle, vous l’entendrez dès le premier échange.' },
        { t: 'Du temps', x: 'Chercher un nid pendant trois week-ends coûte plus cher en patience qu’une visite bien préparée.' },
        { t: 'Le bon appât', x: 'Une fourmi ne mange pas ce que l’on veut lui donner. L’identification évite d’acheter au hasard.' },
        { t: 'Un technicien certifié', x: 'Le Certibiocide encadre l’usage des produits professionnels, que l’on ne trouve pas en rayon.' },
        { t: 'Un papier', x: 'L’attestation d’intervention sert au bailleur, au syndic ou à un contrôle d’hygiène.' },
        { t: 'Une discrétion possible', x: 'Véhicule banalisé sur demande, si vous ne tenez pas à animer la conversation de la rue.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Antony : le bon coup de main, et celui de trop',
      faire: [
        'Poser un **morceau de ruban adhésif** près du trou repéré.',
        'Filmer la file **dix secondes**, avec un objet pour l’échelle.',
        'Dégager le **dessous de l’évier** et le bas des portes.',
        'Lister les **produits déjà utilisés**, avec leur date.',
        'Mettre sous couvercle **sucre, fruits et croquettes**.',
      ],
      eviter: [
        'Démonter une **plinthe** ou une boiserie pour voir.',
        'Mélanger **deux produits** en espérant doubler l’effet.',
        'Verser de l’**eau bouillante** près d’un mur ou d’une plante.',
        'Remplir la fente de **silicone** avant notre venue.',
        'Déplacer le **tas de bois** habité vers le garage.',
      ],
      note: 'Votre envie d’agir est légitime : employez-la à observer. Une heure de sortie, un trajet, une photo nette nous serviront davantage qu’une cuisine passée au désinfectant.',
    },
    tarifsIntro: 'Le prix antonien dépend de l’espèce, du nombre de pièces et de la présence d’un jardin ou d’une boiserie à traiter. Ce que vous avez déjà repéré réduit le temps de recherche. Comptez dès 120 € TTC en appartement ; pour une maison, le devis est gratuit.',
    garantie: {
      titre: 'Retour des fourmis à Antony : votre part et la nôtre pendant un an',
      paras: [
        '**Notre part** : si la file réapparaît dans une zone traitée au cours de l’année, nous revenons, reprenons l’identification depuis le début et complétons le traitement. Une photo prise le jour où vous revoyez les ouvrières nous aide à dire s’il s’agit de la même colonie ou d’une nouvelle venue.',
        '**La vôtre** : laisser l’appât travailler, ne rien vaporiser dessus, faire réparer la fuite ou le seuil que nous vous avons signalé. La garantie n’est pas un contrat d’entretien de la maison ; elle couvre l’action contre les fourmis, là où nous l’avons menée.',
      ],
    },
    pros: {
      titre: 'Bureaux, tables et hôtels d’Antony : ce que l’équipe peut faire, ce qu’il faut confier',
      intro: 'Quatre hôtels et 272 chambres recensés par l’Insee, des bureaux, des commerces : dans un lieu de travail, chacun peut aider, à condition que les rôles soient écrits.',
      items: [
        { t: 'Restaurants et métiers de bouche', x: 'À l’équipe : bacs fermés, sol sec au départ, livraison contrôlée. À nous : l’appât hors des zones de préparation et l’attestation à classer avec les documents du règlement (CE) 852/2004.' },
        { t: 'Hôtels', x: 'À la gouvernante : noter le numéro de chambre et l’endroit exact. À nous : l’examen de la chambre, de sa salle d’eau et de celles qui la touchent, entre deux séjours.' },
        { t: 'Bureaux', x: 'Au personnel : vider la corbeille du coin café et ne rien pulvériser. À nous : la visite en dehors des heures d’affluence, avec les services généraux.' },
        { t: 'Syndics et bailleurs', x: 'Au gardien : recueillir les signalements par escalier. À nous : l’identification, le traitement des logements touchés et des parties communes.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Antony : cinq petits chantiers d’un samedi',
      items: [
        { t: 'Une bande dégagée au pied des murs', x: 'Paillis, lierre et pots reculés de la façade : un râteau et une heure devant vous.' },
        { t: 'Un tour des seuils', x: 'Glissez une feuille sous chaque porte fermée. Là où elle passe sans frotter, un boudin ou un joint a sa place.' },
        { t: 'Une gouttière curée', x: 'L’eau qui déborde mouille les avant-toits et les bois, ce que la charpentière apprécie.' },
        { t: 'Un placard à provisions fermé', x: 'Bocaux à joint pour le sucre, la farine et le miel, boîte rigide pour les croquettes.' },
        { t: 'Un tas de bois surélevé', x: 'Posé sur deux chevrons, loin du mur et sous un abri ventilé, il reste sec et se surveille d’un coup d’œil.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Antony (92160) : quand il ne faut plus bricoler',
      paras: [
        'Des ailés qui sortent d’une plinthe, une file dans le lit d’un enfant, une réserve de restaurant envahie, un bois porteur qui s’effrite : ces quatre **urgences** ne se règlent pas avec une éponge et un joint. Appelez le **07 68 07 72 19**, y compris le soir et le week-end.',
        'Une poutre qui cède sous la main relève aussi d’un homme de l’art : éloignez-vous de la zone et prévenez un charpentier. Votre **exterminateur** s’occupera de l’insecte, pas de la solidité de l’ouvrage.',
      ],
    },
    mairieNote: 'Pour des fourmis dans un logement, commencez par le propriétaire, le bailleur ou le syndic. La mairie d’Antony peut vous orienter si l’habitat se dégrade et que vos courriers restent sans réponse ; les fourmis d’un parc ou d’un trottoir, elles, n’appellent en général aucune démarche.',
  },
}

export default fiche
