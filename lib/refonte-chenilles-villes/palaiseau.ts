// Chenilles processionnaires à Palaiseau : refonte des pages chenilles par ville (23/12/2026).
// Faits sur la ville : geo.api.gouv.fr (91120, 37 471 habitants, 11,66 km²), Insee RP 2023 (logements, statut d’occupation, pièces),
// dossier maquettes/outils/derat-blocs/dossiers/palaiseau.txt (extrait Wikipédia : altitudes 47 et 159 m, 159 ha d’espaces verts et
// 411 ha d’espaces ruraux en 2003, Yvette, lac de Lozère, lac artificiel du campus, rigoles, cinq ensembles urbains, communes
// limitrophes), OpenStreetMap via infos.py (parcs et squares), IGN BD Forêt V2 (0 ha).
// Commune limitrophe avec page chenilles : Massy. Page département absente.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('91477', 'Palaiseau')
const WIKI_PALAISEAU = wiki('Palaiseau', 'relief, espaces verts et ruraux, Yvette, lacs, rigoles, quartiers, communes limitrophes')
const INSEE_PALAISEAU = { label: 'Insee, dossier complet, Palaiseau (91477) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91477' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Cent douze mètres de dénivelé entre l’Yvette et le plateau de Saclay, des villas de villégiature sur la pente, un campus autour d’un lac, des champs ouverts au vent : à Palaiseau, le même insecte ne se présente pas de la même façon en bas et en haut. Nous retirons les nids de chenilles processionnaires du pin et du chêne, de la vallée au plateau, avec un prix annoncé sur photo.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Palaiseau (91120) : du bord de l’Yvette au plateau de Saclay',
    paras: [
      'Palaiseau se lit de bas en haut. La rive de l’**Yvette** est à 47 mètres d’altitude, le **plateau de Saclay** culmine à 159 mètres, et sept cents mètres à peine les séparent sur le versant sud, d’après Wikipédia. La ville compte **37 471 habitants** (Insee) répartis entre un centre étiré le long de la rue de Paris, le Pileu et les Joncherettes, les Garennes, Lozère et le Plateau. Un pin planté à mi-pente peut être bien éclairé et visible de loin : deux qualités pour un arbre d’ornement, deux inconvénients face à la processionnaire du pin.',
      'En haut, le paysage s’ouvre. Wikipédia relevait en 2003 **411 hectares d’espaces ruraux** et 159 hectares d’espaces verts dans la commune, les premiers surtout sur le plateau. Or la même encyclopédie indique que le papillon du pin peut se disperser jusqu’à cinq ou six kilomètres de son lieu de naissance en milieu ouvert. La BD Forêt de l’IGN ne recense pas de forêt de pins à Palaiseau : ce sont donc les sujets isolés, ceux d’un jardin, d’un parking ou d’une résidence, qui servent de repères.',
      'Depuis Saint-Maurice (94), notre **société de lutte contre les chenilles processionnaires** se déplace à Palaiseau toute la semaine, soirs et week-ends compris. Particulier, copropriété, bureau ou gestionnaire de résidence : le **traitement** reste le même dans son principe, enlever la source plutôt que pulvériser. Le service est présenté en détail sur la page [traitement des chenilles processionnaires](/services/chenilles-processionnaires). D’autres locataires des arbres nous occupent en été, comme [les guêpes à Palaiseau](/destruction-nid-guepes/palaiseau).',
    ],
  },
  chiffres: [
    { valeur: '47 à 159 m', texte: 'd’altitude dans une seule commune, selon Wikipédia. La pente change l’accès au tronc, la portée de la perche et la façon dont le vent emporte les poils.', source: WIKI_PALAISEAU },
    { valeur: '53,9 %', texte: 'des ménages palaisiens sont locataires (Insee, 2023), avec sept ans d’ancienneté en moyenne. Celui qui voit le nid n’est pas toujours celui qui peut commander le traitement.', source: INSEE_PALAISEAU },
    { valeur: '14 390', texte: 'appartements en 2023, contre 8 218 en 2012. L’Insee compte ici des logements, pas des arbres ; retenez surtout que davantage de décisions se prennent désormais à plusieurs, par un syndic ou un bailleur.', source: INSEE_PALAISEAU },
    { valeur: '5 à 6 km', texte: 'de dispersion possible pour la processionnaire du pin en terrain dégagé, d’après Wikipédia. Le plateau, avec ses champs, offre ce type d’espace.', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'Vallée, coteau, plateau : les chenilles processionnaires à Palaiseau selon l’altitude',
    intro: 'Plutôt qu’un tour de ville par quartiers administratifs, montons la pente. À chaque palier, le décor, les responsables et le geste diffèrent. Ces descriptions servent à savoir où lever les yeux ; elles ne signalent aucune infestation.',
    zones: [
      {
        nom: 'Tout en bas : le lac de Lozère et l’Yvette',
        texte: 'Près d’Orsay, un lac sert de bassin de retenue, avec ses pontons et sa rive boisée. L’eau n’a pas d’influence directe sur l’insecte, mais elle dégage la vue : depuis une berge, on distingue très bien les cimes de la berge opposée. Profitez-en en hiver pour chercher une masse blanche dans un conifère. Au printemps, on évite plutôt de s’installer au pied d’un chêne dont l’écorce paraît feutrée.',
        photo: photoVille('palaiseau', 'lac-lozere.jpg', 'Lac de Lozère aux eaux calmes, avec des arbres sur la rive et de petits pontons de bois, à Palaiseau', 'Le **lac de Lozère** : la berge d’en face est un bon point de vue pour observer les cimes sans passer dessous.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:LacLozerePalaiseau.JPG'),
      },
      {
        nom: 'Les demeures de villégiature et leurs grands arbres',
        texte: 'Avec le chemin de fer sont venues les villas et les petits châteaux, sur les coteaux et dans la vallée. Ardenay et la Saussaye en témoignent. Un parc ancien, ce sont des arbres qui ont eu le temps de grandir et dont la cime peut être difficile à atteindre. Lorsque la propriété a été divisée, une question précède toutes les autres : à qui appartient cet arbre aujourd’hui ? Le plan de la copropriété ou l’acte de vente y répond.',
        photo: photoVille('palaiseau', 'domaine-ardenay.jpg', 'Le château d’Ardenay au fond d’une pelouse entourée de grands arbres à Palaiseau', 'Le **château d’Ardenay** entre ses grands arbres : dans un parc de ce type, l’inventaire se fait arbre par arbre, essence et hauteur notées.', 'Rc1959', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Palaiseau.Domaine_d%27Ardenay.jpg'),
      },
      {
        nom: 'Le Pileu et les Joncherettes, côté résidentiel',
        texte: 'Wikipédia décrit un quartier résidentiel ; la photo y montre une église au clocher-mur blanc. Dans le jardin d’une maison, un nid concerne d’abord une famille et ses voisins directs. C’est la configuration la plus simple à traiter, à condition de s’y prendre avant la descente. Une perche passe au-dessus d’un massif, pas à travers une véranda : dites-nous ce qui se trouve sous l’arbre.',
        photo: photoVille('palaiseau', 'saint-michel-pileu.jpg', 'L’église Saint-Michel du Pileu à Palaiseau, son clocher-mur blanc et ses cloches apparentes', 'L’**église Saint-Michel du Pileu** : autour, un quartier résidentiel où l’arbre et la décision sont le plus simplement réunis.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:EgliseStMichelPalaiseau.JPG'),
      },
      {
        nom: 'Le campus et son lac artificiel',
        texte: 'Un établissement d’enseignement supérieur, un plan d’eau aménagé, des pelouses et un public qui se renouvelle à chaque rentrée. Sur un tel site, l’arbre dépend du gestionnaire, et l’usager a un seul rôle : signaler. Étudiant, chercheur ou riverain, envoyez l’emplacement exact au service qui s’occupe des extérieurs. Avant une révision en plein air au mois de mai, regardez l’écorce de l’arbre choisi.',
        photo: photoVille('palaiseau', 'plateau-lac.jpg', 'Le grand lac artificiel et les bâtiments d’un campus sur le plateau de Saclay à Palaiseau', 'Le **lac du campus** sur le plateau : de grands espaces dégagés, où un nid se signale au gestionnaire du site.', 'David Monniaux', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ecole_Polytechnique_France_seen_from_lake_DSC03389.JPG'),
      },
      {
        nom: 'Les rigoles et les chemins du plateau',
        texte: 'La rigole Domaniale et celle des Granges conduisent l’eau vers l’étang de Saclay. Des chemins les accompagnent, empruntés par des coureurs et des chiens. Sur la photo, les arbres se succèdent en rang étroit entre l’eau et les clôtures : une orée en miniature. Un propriétaire dont le jardin donne sur l’un de ces chemins devrait inspecter ses conifères des deux côtés, depuis chez lui puis depuis le passage.',
        photo: photoVille('palaiseau', 'rigole-chemin.jpg', 'Un chemin de terre longeant la rigole domaniale sur le plateau de Palaiseau, des arbres sur la berge', 'Un **chemin le long de la rigole Domaniale** : la face des arbres tournée vers le passage échappe au propriétaire resté dans son jardin.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rigole_domaniale_%C3%A0_Palaiseau.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires à Palaiseau : distinguer l’espèce du pin et celle du chêne avant tout traitement',
    intro: 'Se tromper d’espèce fait perdre une saison : la première se traite en hiver, la seconde au printemps. Quatre photos pour trancher, puis [notre outil d’identification](/identifier-nuisible) si votre insecte ne ressemble à rien de tout cela.',
    items: [
      {
        nom: 'Elles marchent en file sur la terre : espèce du pin',
        texte: 'Le dernier acte de leur vie de chenille se joue au sol. Brunes, velues, marquées de rougeâtre, longues de quatre centimètres au plus (ARS Île-de-France), elles quittent l’arbre pour s’enterrer dans un endroit chaud. Un talus bien exposé peut leur convenir. La chrysalide y attend l’été, parfois une année supplémentaire si le développement a été lent, note le ministère de l’Agriculture.',
        photo: { ...PH_PROCESSION, legende: 'Une **procession du pin** : dans un jardin en pente, repérez d’où elle vient, l’arbre est rarement loin.' },
      },
      {
        nom: 'Une boule de soie tient à la branche : espèce du pin',
        texte: 'Les chenilles naissent à la fin de l’été en colonies de deux cents individus en moyenne. Elles se déplacent dans l’arbre, puis fixent leur abri définitif aux premiers froids, tourné vers le soleil. Pin noir d’abord, puis maritime, puis sylvestre : tel est l’ordre de préférence donné par le ministère de l’Agriculture, le cèdre venant en dernier. Regardez donc aussi les cèdres, s’il y en a dans votre parc.',
        photo: { ...PH_NID_PIN, legende: 'Un **nid d’hiver** au bout d’un rameau de pin : sur le coteau palaisien, commencez par la face ensoleillée de l’arbre.' },
      },
      {
        nom: 'Un tapis de chenilles sur l’écorce : espèce du chêne',
        texte: 'Elles se serrent les unes contre les autres sur une toile plaquée au tronc ou aux branches maîtresses. L’ARS les décrit jaunâtres, avec une bande foncée sur le dos. Elles mangent les feuilles du chêne et rien d’autre. Les œufs, pondus en juillet, passent l’hiver sur l’arbre et n’éclosent qu’au printemps : inutile de chercher une toile fraîche en janvier.',
        photo: { ...PH_CHENE_NID, legende: 'Un **groupe de chenilles du chêne sur sa toile** : ne passez pas la main sur l’écorce pour vérifier, une photo au zoom suffit.' },
      },
      {
        nom: 'Une colonne verticale sur un tronc : espèce du chêne',
        texte: 'La Ville de Paris situe les premières processions du chêne entre mai et la mi-juillet et les dit rares au sol. Le contact direct est donc moins probable qu’avec sa cousine du pin. Le risque vient de l’air : Wikipédia évoque des poils transportés sur des dizaines, voire des centaines de mètres. Sur un plateau dégagé, garder ses distances a tout son sens.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **colonne de chenilles du chêne** : restez du côté d’où souffle le vent, jamais dans son axe.' },
      },
    ],
  },
  local: {
    titre: 'Pente, vent et vie étudiante : ce que Palaiseau change face aux chenilles processionnaires',
    paras: [
      '**La pente complique la hauteur.** Un pin de huit mètres planté en contrebas d’une terrasse peut se traiter presque à niveau ; le même, au-dessus d’un mur de soutènement, en paraît douze. Ces mesures ne sont qu’un exemple, mais elles expliquent nos questions au téléphone : l’arbre est-il au-dessus ou au-dessous de la maison ? Peut-on se tenir debout, stable, à quelques mètres du tronc ? Une photo prise depuis la rue et une autre depuis le jardin règlent le sujet.',
      '**Le vent porte ce que l’on ne voit pas.** Les poils urticants sont invisibles à l’œil nu et l’on peut réagir sans avoir touché la moindre chenille, rappelle Santé.fr. Sur une hauteur, un nid situé en amont de la maison mérite donc la même attention que celui du jardin. Les jours de vent, fermez les fenêtres de ce côté et reportez le barbecue. Les signes à surveiller : yeux rouges, toux, plaques qui démangent. Le relief ne crée pas l’insecte, il change simplement qui se trouve sous le vent.',
      '**Les occupants changent, l’arbre reste.** Les logements d’une seule pièce forment 18,9 % des résidences principales palaisiennes, et près de 18 % des ménages sont arrivés depuis moins de deux ans (Insee, 2023). Un étudiant qui emménage en septembre ne peut pas deviner que le pin sous sa fenêtre portait deux nids en février. Seul un gestionnaire peut garder cette mémoire. Un simple carnet suffit : numéro de l’arbre, essence, date, nombre de nids, traitement réalisé. Le locataire suivant, lui, a besoin d’une seule information à son arrivée : à qui écrire s’il voit de la soie.',
      '**Le chien connaît tous les chemins.** Bords de l’Yvette, escalier de Lozère, rigoles du plateau : les promenades ne manquent pas. De janvier à juillet, gardez-le près de vous. S’il se met à saliver, à se frotter le museau ou si sa langue gonfle, l’urgence est vétérinaire et n’attend pas. Le centre antipoison vétérinaire répond au **02 40 68 77 40** ou au **04 78 87 10 40**, chaque jour de 8 h 30 à minuit.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Palaiseau (91120) : quatre temps, un prix connu dès le premier',
    etapes: [
      { t: 'Lire l’arbre à distance', x: 'Envoyez trois images par WhatsApp : l’arbre entier, le nid, le terrain au pied. Nous précisons l’espèce et la technique. **Dès 89 € TTC** quand le nid est accessible ; **149 € TTC** pour un nid en hauteur pris à la perche télescopique ; devis gratuit pour une nacelle, un parc ou une copropriété.' },
      { t: 'Choisir le bon appui', x: 'Sur un terrain incliné, le technicien se place là où il peut travailler stable, le nid devant lui et non au-dessus de sa tête. La zone située en aval est dégagée elle aussi, car ce qui tombe descend la pente.' },
      { t: 'Détacher et neutraliser', x: 'Sous combinaison, gants, masque et lunettes, il décroche le nid entier et l’isole aussitôt. La destruction est sécurisée pour ne pas répandre les soies. Pin : plutôt en hiver. Chêne : au printemps et en été.' },
      { t: 'Fermer la boucle', x: 'Colliers sur les troncs avant la descente, pièges à phéromones pendant les vols, conseils sur les nichoirs et les plantations. Vous gardez un calendrier pour l’année suivante. Notre traitement est garanti un an et peut donner lieu à une attestation d’intervention.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Palaiseau (91120) : cinq situations types, de la villa au studio',
    cas: [
      { t: 'La villa de coteau et son vieux cèdre', x: 'Situation type : le propriétaire pensait que seuls les pins étaient visés. Or le cèdre figure parmi les hôtes occasionnels, et notre chantier filmé de Versailles en montre plusieurs. On photographie la cime depuis le haut du terrain. Selon la hauteur, la perche suffit (**149 € TTC** pour un nid) ou un devis avec nacelle est établi.' },
      { t: 'L’étudiante du rez-de-jardin', x: 'Situation type : début mars, une file longe sa baie vitrée. Elle ferme, prend une photo et prévient le gestionnaire de la résidence. Elle n’a rien à commander pour un arbre commun. L’**exterminateur** vient à la demande du gestionnaire, qui possède les clés et l’accès au terrain.' },
      { t: 'La maison du Pileu et le pin mitoyen', x: 'Situation type : le tronc est à cheval sur la limite. Les deux voisins s’entendent sur un seul rendez-vous, avec un devis adressé à leurs deux noms. Un tel accord s’écrit en deux lignes avant l’intervention, cela évite les discussions après. Le nid, lui, ignore la clôture : traiter une moitié d’arbre n’aurait aucun sens.' },
      { t: 'L’entreprise du plateau et sa terrasse de déjeuner', x: 'Situation type : en mai, une toile apparaît sur le chêne qui ombrage les tables. On déplace le mobilier, on condamne l’accès, puis on procède au **retrait des nids** en dehors des heures de présence quand c’est possible. Les salariés reçoivent une information simple : ne pas toucher, se laver les mains, signaler. Les tables reviennent une fois la toile enlevée et le sol dégagé des débris.' },
      { t: 'Le jardin partagé d’une résidence des Garennes', x: 'Situation type : des bacs de légumes voisinent avec un pin colonisé. L’ARS conseille de laver les récoltes à proximité d’arbres infestés. Le bailleur programme le traitement en hiver, avant les semis, et l’on pose un écopiège si un nid demeure trop haut.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, propriétaire, campus, commune : qui fait traiter les chenilles processionnaires à Palaiseau ?',
    paras: [
      '**Un arbre, un responsable.** À Palaiseau, 44,7 % des ménages sont propriétaires et 53,9 % locataires (Insee, 2023). Si l’arbre pousse sur un terrain privé, l’initiative revient à celui qui possède ce terrain, et l’ARS Île-de-France l’oriente vers un professionnel. En immeuble, le syndic s’en charge pour la copropriété ; dans le logement social, le bailleur.',
      '**Locataire : écrivez avant de commander.** Décrivez l’arbre, joignez l’image, datez le message et gardez-en une copie. Le propriétaire peut nous joindre directement et recevoir le devis à son nom. En cas de désaccord sur la prise en charge, l’ADIL de l’Essonne donne un avis gratuit, et un conciliateur de justice peut aider à trouver une issue.',
      '**Les autorités fixent le cadre.** Depuis le **25 avril 2022**, les deux processionnaires figurent dans la liste réglementaire des espèces nuisibles à la santé (décret n° 2022-686). Le préfet peut fixer des mesures par arrêté, le maire veille à leur application. Un exemple récent, dans les Yvelines : fin mai 2026, une partie de la forêt de Rambouillet a été fermée au public à cause de la processionnaire du chêne. À Palaiseau, renseignez-vous en mairie sur les consignes en vigueur.',
    ],
  },
  faq: [
    { q: 'Y a-t-il plus de chenilles sur le plateau que dans la vallée ?', a: 'Aucune de nos sources ne permet de le dire. Le plateau offre des espaces ouverts où le papillon circule bien, la vallée et le coteau gardent des propriétés de villégiature. Le facteur décisif reste votre arbre : son essence, son isolement, son exposition. Un pin seul dans un jardin de la vallée peut être choisi, un pin serré parmi d’autres sur le plateau peut être épargné.' },
    { q: 'Quel est le prix d’un traitement contre les chenilles à Palaiseau ?', a: 'Comptez **89 € TTC** au départ pour un nid accessible et **149 € TTC** pour un nid pris à la perche. Un parc de villa, une nacelle ou une copropriété passent par un devis gratuit. Les critères sont détaillés dans [nos tarifs chenilles](/tarifs/chenilles-processionnaires).' },
    { q: 'Mon terrain est en forte pente : pouvez-vous intervenir ?', a: 'Cela se décide sur photos, et la réponse est oui dès que le technicien peut se tenir stable. Montrez-nous l’accès, les murs, les marches et la place disponible autour du tronc. Si la perche ne peut pas être maniée correctement, nous proposons une autre solution sur devis.' },
    { q: 'Je loue un studio près du campus : à qui signaler un nid ?', a: 'Au gestionnaire de votre résidence si l’arbre est dans l’enceinte, au service des extérieurs du campus s’il se trouve sur le site, à la mairie s’il borde une rue. Une photo géolocalisée ou une croix sur un plan évite les allers-retours.' },
    { q: 'Le lac de Lozère est-il dangereux pour les enfants au printemps ?', a: 'Pas à cause des chenilles en tant que telles, sauf si un arbre de la rive est colonisé. Avant d’étaler la couverture, regardez le tronc et le bout des branches au-dessus de vous. Expliquez aux enfants qu’une chenille poilue se regarde et ne se ramasse pas.' },
    { q: 'Les cèdres des vieilles propriétés peuvent-ils être touchés ?', a: 'Oui, de façon occasionnelle. Le ministère de l’Agriculture les place en dernier dans l’ordre de préférence, après les pins. Dans une propriété ancienne qui possède les deux, commencez par les pins puis terminez par les cèdres.' },
    { q: 'Je cours le long des rigoles : faut-il changer de parcours ?', a: 'Seulement si vous repérez une toile ou une file. Portez des vêtements couvrants en saison, ne vous étirez pas contre un chêne et prenez une douche au retour si vous êtes passé à côté d’un arbre atteint.' },
    { q: 'Le nid est dans l’arbre d’un voisin absent, que faire ?', a: 'Laissez un mot daté avec la photo, puis essayez l’agence ou le syndic. Protégez votre côté : linge à l’intérieur, animaux à l’écart. Nous n’entrons pas chez autrui sans accord, mais nous pouvons préparer le devis pour qu’il n’ait plus qu’à répondre.' },
    { q: 'Quelle est la dernière limite pour un pin ?', a: 'La descente. L’ARS d’Auvergne-Rhône-Alpes l’observe entre février et avril. Après, les chenilles sont sous terre et le nid, vide, contient toujours des poils. On peut encore le retirer, mais l’effet sur la génération suivante est perdu. Reportez alors l’effort sur les pièges d’été et sur un contrôle dès les premiers froids de novembre.' },
    { q: 'Et pour un chêne, est-ce trop tard en été ?', a: 'Non. Les chenilles se transforment dans leur nid en juin et les papillons sortent le mois suivant : retirer la toile avant ce départ reste le mieux. Après, elle garde ses poils, d’où l’intérêt de l’enlever quand même.' },
    { q: 'Une réaction peut-elle arriver sans avoir vu de chenille ?', a: 'Oui. Les soies flottent dans l’air et se déposent sur la peau, les yeux ou un vêtement. Selon Santé.fr, la peau réagit dans les huit heures et une conjonctivite apparaît entre une et quatre heures. Pensez au trajet de la journée.' },
    { q: 'Qui joindre en cas de réaction grave ?', a: 'Le **15** ou le **112** si la respiration devient difficile, si le visage enfle ou en cas de malaise. Pour une gêne limitée, votre médecin ou le centre antipoison au **01 40 05 48 48**. Ce sont eux qui donnent un avis de santé, pas nous.' },
    { q: 'Peut-on laver les vêtements normalement après une exposition ?', a: 'Oui, mais à part et tout de suite, à plus de 60 °C si le tissu le permet, selon l’ARS d’Auvergne-Rhône-Alpes. Ne les secouez pas dans l’appartement. Un studio étant petit, mettez-les directement dans un sac fermé jusqu’à la machine.' },
    { q: 'Une copropriété neuve du plateau doit-elle s’en préoccuper ?', a: 'Oui, dès la plantation, car un jeune pin peut lui aussi porter un nid. Notez les essences livrées par l’aménageur, prévoyez un contrôle en décembre et inscrivez le budget en assemblée avant d’en avoir besoin. Un nid bas sur un jeune arbre est le cas le plus simple, et le moins coûteux.' },
    { q: 'Pouvez-vous poser des écopièges sur tous les pins d’une résidence ?', a: 'C’est possible, sur devis. La question à trancher est l’utilité : un pin sans nid n’a pas besoin d’un collier cette année-là. Nous proposons d’équiper les troncs colonisés et de surveiller les autres.' },
    { q: 'Employez-vous un produit dans les arbres ?', a: 'Non. Un traitement au Bacillus thuringiensis existe contre les jeunes chenilles, mais nous ne l’appliquons pas. Notre intervention repose sur le retrait, les colliers et les pièges à papillons. L’article [traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention) compare les solutions.' },
    { q: 'Les mésanges du quartier règlent-elles le problème ?', a: 'Elles aident. La Ville de Paris parle de cinq cents chenilles par jour pour un seul oiseau, au maximum. Il faut des nichoirs, du temps et des arbres suivis. Aucune mésange ne fait disparaître les poils laissés dans un vieux nid.' },
    { q: 'Que devient le nid une fois retiré ?', a: 'Il est enfermé sur place puis détruit de façon sécurisée, sans rester dans votre poubelle ni sur votre tas de branches. C’est compris dans le prix, comme l’équipement et les conseils pour la saison suivante.' },
    { q: 'Intervenez-vous à Massy, Igny, Orsay ou Villebon ?', a: 'Oui. Ces communes touchent Palaiseau, de même que Champlan, Saclay et Vauhallan. Pour Massy, qui partage sa gare principale avec Palaiseau, lisez la page consacrée aux [chenilles processionnaires à Massy](/chenilles-processionnaires/massy).' },
    { q: 'Comment obtenir une réponse rapide un samedi ?', a: 'Envoyez les photos sur WhatsApp ou appelez le 07 68 07 72 19 : nous travaillons sept jours sur sept, soirs compris. Signalez d’emblée ce qui fait l’**urgence**, par exemple une file sur un chemin d’école ou un animal déjà touché.' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_PALAISEAU, INSEE_PALAISEAU, IGN_BDFORET, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, WIKI_PIN, WIKI_CHENE, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Palaiseau (91120) : la fiche mémo',
      points: [
        '**En décembre** : chercher les boules blanches sur les pins et les cèdres, face au soleil.',
        '**En mai** : examiner les troncs de chêne, sans s’y appuyer.',
        '**Pas de forêt de pins** recensée par l’IGN à Palaiseau : tout se joue sur des arbres isolés.',
        '**Prix** : dès 89 € TTC (accessible), 149 € TTC (perche), devis gratuit pour les parcs et copropriétés.',
        '**Méthode** : retrait et destruction des nids, colliers, pièges à phéromones, nichoirs.',
        '**Locataire** : prévenir par écrit le propriétaire ou le gestionnaire, photo jointe.',
        '**Santé** : 15 ou 112 en cas de détresse, 01 40 05 48 48 pour le centre antipoison.',
      ],
    },
    barometre: 'Combien d’arbres colonisés à Palaiseau ? Nos sources ne le disent pas, et nous ne donnerons donc pas de chiffre. Les données de cette page décrivent la ville (Insee, Wikipédia) et l’insecte (agences de santé, ministère de l’Agriculture). La biologie de l’espèce qui vise les conifères est racontée dans [la processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    interventionNote: 'Dans la vidéo tournée à Versailles, les nids d’un pin puis de plusieurs cèdres sont retirés à la perche, depuis le sol. Un vieil arbre du coteau palaisien peut poser le même problème : atteindre la cime sans installer d’engin.',
    methodes: {
      titre: 'Perche, colliers, pièges à papillons : le bon traitement des chenilles processionnaires à Palaiseau',
      intro: 'Le choix se fait dans cet ordre : l’espèce, la date, puis l’accès. À Palaiseau, le troisième critère pèse plus qu’ailleurs à cause du relief.',
      items: [
        { t: 'L’échenillage manuel', x: 'Pour les nids que l’on atteint du sol. Rapide et précis, il convient aux jeunes sujets des résidences récentes et aux branches basses des jardins.' },
        { t: 'L’échenillage à la perche', x: 'Pour les cimes. Le technicien vise la base du nid et le fait descendre entier. Une terrasse en surplomb peut faire gagner plusieurs mètres.' },
        { t: 'La toile du chêne', x: 'Elle se décolle de l’écorce au lieu de se couper. Le geste, plus lent, est expliqué dans [retrait manuel d’un nid de processionnaire du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).' },
        { t: 'Le collier de tronc', x: 'Installé avant la descente, il conduit les chenilles du pin dans un réceptacle. Il doit faire tout le tour du tronc, sans jour contre l’écorce.' },
        { t: 'Les phéromones et les oiseaux', x: 'L’été, un leurre retient les papillons mâles. Au printemps, les mésanges prélèvent les chenilles. Deux compléments, utiles sur plusieurs années.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société apporte aux Palaisiens face aux chenilles processionnaires',
      items: [
        { t: 'Des questions précises', x: 'Pente, vent, accès, sol : nous demandons ce qui change vraiment le travail.' },
        { t: 'Un tarif lisible', x: 'Deux prix publics, un devis gratuit pour les cas plus complexes.' },
        { t: 'Un interlocuteur pour le propriétaire', x: 'Le locataire signale, nous adressons le devis à celui qui décide.' },
        { t: 'Une protection complète', x: 'Combinaison, gants, masque, lunettes, et un nid isolé avant sa destruction.' },
        { t: 'Zéro pulvérisation', x: 'Rien n’est répandu près des rigoles, du lac ou des potagers.' },
        { t: 'Une trace écrite', x: 'L’attestation rejoint le dossier du syndic, du bailleur ou de l’entreprise.' },
      ],
    },
    attente: {
      titre: 'Un nid vient d’être repéré à Palaiseau : que faire avant le traitement ?',
      faire: [
        'Tendre **un ruban ou une corde** autour de l’arbre, large de quelques mètres.',
        'Afficher un mot dans **le hall** si l’arbre est commun.',
        'Promener le chien **ailleurs** et le tenir en laisse.',
        'Rincer soigneusement **les légumes** cueillis à proximité.',
        'Garder **les photos datées** : elles serviront au devis et au propriétaire.',
      ],
      eviter: [
        'Monter sur **une échelle** posée sur un sol en pente.',
        'Secouer la branche ou **percer le nid**.',
        'Balayer une **procession**, même vers un trou.',
        'S’asseoir **sous le vent** d’un chêne atteint.',
        'Se frotter **les yeux** après un passage sous l’arbre.',
      ],
      note: 'Un résumé des étapes de vie et des périodes à risque se trouve dans [cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    },
    tarifsIntro: 'À Palaiseau, deux arbres de même taille ne demandent pas toujours le même travail : l’un se rejoint depuis une terrasse, l’autre depuis le bas d’un talus. Le prix du traitement tient compte de la hauteur réelle à atteindre, du nombre de nids et de l’espèce. Les photos permettent de le fixer avant le déplacement.',
    garantie: {
      titre: 'La garantie d’un an, expliquée aux propriétaires et gestionnaires de Palaiseau',
      paras: [
        'Pendant douze mois, l’arbre traité reste sous garantie, selon les termes du devis. Un nouveau nid ? Une photo suffit pour rouvrir le dossier. Dans une résidence où les occupants changent, confiez l’attestation au gestionnaire : elle permettra à son successeur de savoir quel arbre est concerné.',
        'La garantie ne promet pas l’absence de papillons. L’ARS Île-de-France rappelle que ces espèces sont présentes dans la région et que l’objectif est de réduire le risque pour la santé. C’est pourquoi le contrôle de décembre reste utile, même après un traitement réussi.',
      ],
    },
    pros: {
      titre: 'Campus, bureaux, résidences gérées, hôtels : la lutte contre les chenilles sur les sites de Palaiseau',
      intro: 'Campus du plateau, résidences, bureaux : sur ces terrains, les arbres dépendent d’un gestionnaire. Le calendrier compte alors autant que la technique.',
      items: [
        { t: 'Résidences étudiantes et foyers', x: 'Un contrôle pendant l’hiver, une affiche au retour des beaux jours, un numéro à appeler : trois mesures faciles à reconduire chaque année.' },
        { t: 'Bureaux et sites d’entreprise', x: 'Terrasses, abris à vélos, cheminements : les arbres de passage sont inspectés d’abord, puis le reste du terrain. Voir [notre offre pour les professionnels](/professionnels).' },
        { t: 'Hôtels et restaurants avec jardin', x: 'Un arbre au-dessus des tables se traite avant l’ouverture de la terrasse, pas pendant le service.' },
        { t: 'Syndics et bailleurs', x: 'Un devis par arbre, voté ou validé avant décembre, et une attestation remise après l’**élimination des nids**.' },
      ],
    },
    prevention: {
      titre: 'Garder Palaiseau vivable au printemps : prévenir le retour des chenilles',
      items: [
        { t: 'Tenir le carnet des arbres', x: 'Une ligne par pin, cèdre ou chêne : emplacement, date du dernier contrôle, nids retirés.' },
        { t: 'Choisir le bon point de vue', x: 'Le haut du terrain, un palier d’escalier, la berge opposée : la pente aide à voir les cimes.' },
        { t: 'Équiper avant février', x: 'Un collier posé trop tard ne sert plus à rien, les chenilles sont déjà passées.' },
        { t: 'Poser les leurres au début de l’été', x: 'Les papillons du pin volent de fin juin à la mi-août.' },
        { t: 'Réfléchir aux nouvelles plantations', x: 'Près d’une aire de jeux ou d’une terrasse, mieux vaut une essence que ces chenilles ne consomment pas.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles à Palaiseau (91120) : les premières minutes, puis l’intervention',
      paras: [
        'Écartez tout le monde, à commencer par les enfants et les animaux. Si une personne respire mal, appelez le **15** ou le **112** ; les personnes sourdes ou malentendantes écrivent au **114**. Si un chien bave ou a la langue gonflée, partez chez le vétérinaire, avec des gants pour le porter.',
        'Quand chacun est à l’abri, prévenez notre **société de lutte contre les chenilles processionnaires** au **07 68 07 72 19**. Un **exterminateur** équipé organise le **traitement** avec vous, en **urgence** si l’arbre surplombe un passage. Le prix est donné avant qu’il prenne la route.',
      ],
    },
    mairieNote: 'Pour un parc municipal, un square ou un arbre de voirie, alertez la mairie de Palaiseau et précisez le repère le plus proche. Sur le campus, contactez plutôt le gestionnaire du site. Un dispositif national de signalement existe aussi, rappelle l’ARS Île-de-France.',
  },
}
export default fiche
