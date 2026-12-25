// Mites dans l’Essonne (91) : page département écrite le 25/12/2026. Fil conducteur : l’ampleur, en six degrés (un papillon isolé, un paquet, un placard, une pièce et son annexe, plusieurs logements, deux espèces à la fois).
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et dix villes), régions du département (Wikipédia), universités et textes publics cités dans lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from './commun'

const INSEE = inseeDep('91', 'Essonne')
const COMMUNES = { label: 'Insee, dossiers complets des dix villes de l’Essonne citées ici : types de logements, pièces, emménagements, statut d’occupation (RP 2023) et hôtels (2026)', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const GEO_91 = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 194 communes de l’Essonne', url: 'https://geo.api.gouv.fr/departements/91/communes?fields=nom,code,population' }
const WIKI_91 = wiki('Essonne (département)', 'régions agricoles, grandes cultures')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un papillon hier soir, ou une dizaine chaque jour ? Un sachet de semoule, ou trois placards et le garage ? Avant de parler de traitement, mesurons. Dans l’Essonne, nous classons une infestation de mites en six degrés, du simple avertissement aux deux espèces installées ensemble. Situez le vôtre, la réponse sera à la bonne taille.',
  societe: {
    titre: 'Société de désinsectisation dans l’Essonne (91) : mesurer l’infestation de mites avant de la traiter',
    paras: [
      'Imaginons deux voisins qui nous appellent avec la même phrase : « J’ai des mites. » Le premier a vu un insecte posé sur le carrelage. Le second n’ose plus ouvrir son garde-manger. Leur donner la même réponse serait absurde. Notre **société de désinsectisation** pose donc trois questions : combien en voyez-vous, dans combien d’endroits, depuis quand ? L’université du Kentucky fournit un bon repère pour la cuisine : plus les insectes visibles sont abondants, plus l’infestation est ancienne.',
      'Reste à savoir de quelle mite on parle. La **mite alimentaire** grandit dans les denrées sèches. La **mite des vêtements** grandit dans la laine, la soie, la fourrure, les plumes, le feutre ou le cuir. L’une peut occuper tout un cellier pendant que l’autre n’a touché qu’une écharpe : chaque espèce a donc son propre degré. L’Essonne compte **1 338 485 habitants** dans **194 communes** (Insee), et cette échelle vaut dans chacune, au centre d’Évry-Courcouronnes comme dans un village de la Beauce.',
      'Le technicien qui se déplace est titulaire du **Certibiocide**. Il vient de Saint-Maurice, dans le Val-de-Marne, tous les jours de la semaine, y compris le soir et le dimanche, sans majoration. Vous cherchez de l’aide pour un autre animal ? La page [nuisibles dans l’Essonne](/zones/essonne) rassemble nos services.',
    ],
  },
  chiffres: [
    { valeur: '54,3 % et 44,4 %', texte: 'd’appartements et de maisons parmi les logements de l’Essonne : une infestation peut y gagner le palier d’en face ou descendre au sous-sol, deux façons bien différentes de changer de degré.', source: INSEE },
    { valeur: '50,0 % contre 9,6 %', texte: 'de maisons à Savigny-sur-Orge et à Massy. L’écart porte sur les logements, il ne dit rien du nombre de mites ; il change la liste des pièces à vérifier.', source: COMMUNES },
    { valeur: '3,9 pièces', texte: 'en moyenne par résidence principale dans le département, et 4,4 pour les ménages installés depuis dix ans ou plus.', source: INSEE },
    { valeur: '30 à 300 jours', texte: 'pour un cycle complet de mite alimentaire, avec une durée typique de 50 jours : voilà pourquoi un petit foyer peut sembler dormir, puis s’étendre.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites dans l’Essonne : six degrés d’infestation, dix villes à consulter',
    intro: 'Chaque degré est présenté avec une ou plusieurs villes, choisies pour leurs logements. **Ce n’est pas un palmarès** : on peut être au degré 1 à Corbeil-Essonnes et au degré 6 à Palaiseau. Lisez le degré qui ressemble à votre situation, puis ouvrez la page de votre commune.',
    zones: [
      {
        nom: 'Degré 1, un insecte isolé : Palaiseau',
        texte: 'Un seul papillon ne prouve pas grand-chose : il a pu entrer par la fenêtre. Il mérite tout de même dix minutes d’attention. À [Palaiseau](/mites/palaiseau), 18,9 % des résidences principales n’ont qu’une pièce et 17,7 % des ménages sont arrivés depuis moins de deux ans, les deux parts les plus élevées de nos dix villes (Insee). Dans si peu de place, le contrôle est vite fait : un rayon de provisions, une tringle, un sac de linge. Prenez l’insecte en photo avant de l’écraser. S’il est seul et que rien n’est abîmé, notez la date et surveillez.',
        photo: photoVille('palaiseau', 'chemin-boeufs.jpg', 'Petite rue bordée d’un mur bas à gauche et d’une épaisse végétation à droite, chemin des Bœufs à Palaiseau', 'Le **chemin des Bœufs**, à Palaiseau : un papillon entré par la fenêtre n’est pas encore une infestation, mais il se photographie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Bœufs_-_Palaiseau_(FR91)_-_2025-04-19_-_1.jpg'),
      },
      {
        nom: 'Degré 2, un seul objet touché : Massy',
        texte: 'Des fils dans un paquet de farine, un trou dans un gilet : cette fois, la source a un nom. À [Massy](/mites/massy), où l’appartement représente 88,7 % des logements, ce paquet a des voisins à quelques centimètres. C’est le moment idéal pour agir, parce que l’objet se sort en une minute et que la suite tient dans une vérification. Ouvrez ce qui se trouvait contre lui, au-dessus et derrière. Si un deuxième article montre la même trace, vous n’êtes déjà plus au degré 2.',
        photo: photoVille('massy', 'bievre-panoramio.jpg', 'La Bièvre canalisée, avec des touffes de végétation et des immeubles au loin à Massy', 'La **Bièvre à Massy** et ses immeubles : en appartement, un paquet infesté se retire avant qu’il ne contamine l’étagère.', 'franek2', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:La_Bi%C3%A8vre_%C3%A0_Massy_-_panoramio.jpg'),
      },
      {
        nom: 'Degré 3, un meuble entier : Athis-Mons et Viry-Châtillon',
        texte: 'Plusieurs paquets, ou plusieurs lainages, dans le même meuble : les larves ont quitté leur premier repas. Il ne suffit plus de trier, car des cocons peuvent occuper les charnières, les rainures et les trous des taquets. [Athis-Mons](/mites/athis-mons) et [Viry-Châtillon](/mites/viry-chatillon) se ressemblent sur ce point : environ sept logements sur dix y sont des appartements, trois sur dix des maisons. Dans les deux cas, la frontière à trouver est celle du meuble. Le technicien le vide avec vous, puis s’occupe de l’intérieur comme du dos.',
        photo: photoVille('viry-chatillon', 'allee-lilas.jpg', 'Petite rue en courbe bordée d’une haie de thuyas et de pavillons aux toits de tuiles, à Viry-Châtillon', 'Une rue de pavillons à **Viry-Châtillon** : quand tout un meuble est touché, son dos et ses fixations se contrôlent aussi.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Allée_Lilas_-_Viry-Châtillon_(FR91)_-_2024-04-20_-_1.jpg'),
      },
      {
        nom: 'Degré 4, une pièce et sa réserve : Savigny-sur-Orge et Sainte-Geneviève-des-Bois',
        texte: 'Le foyer a deux adresses : la cuisine et le cellier, la chambre et les combles. La maison pèse 50,0 % des logements à [Savigny-sur-Orge](/mites/savigny-sur-orge) et 48,1 % à [Sainte-Geneviève-des-Bois](/mites/sainte-genevieve-des-bois), nos deux premières valeurs. Environ un logement occupé sur trois y offre cinq pièces ou plus. Traiter la moitié visible laisse l’autre moitié repeupler la première. Nous dressons donc la liste de tout ce qui a circulé entre les deux endroits ces derniers mois : cabas, cartons, couvertures, gamelles.',
        photo: photoVille('sainte-genevieve-des-bois', 'arboretum.jpg', 'Les jeunes arbres tuteurés de l’arboretum de Sainte-Geneviève-des-Bois en automne', 'L’**arboretum de Sainte-Geneviève-des-Bois** en automne : au degré 4, la réserve compte autant que la pièce où volent les mites.', 'Mehdi OUICI', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Arboretum_-_Stade_Rugby.JPG'),
      },
      {
        nom: 'Degré 5, plusieurs logements : Évry-Courcouronnes, Corbeil-Essonnes, Ris-Orangis',
        texte: 'Deux portes voisines signalent des papillons la même semaine. L’appartement domine à [Évry-Courcouronnes](/mites/evry-courcouronnes) (83,2 %), à [Corbeil-Essonnes](/mites/corbeil-essonnes) (77,0 %) et à [Ris-Orangis](/mites/ris-orangis) (73,1 %), et la mite alimentaire vole assez bien pour changer de cuisine. Cela ne veut pas dire que l’immeuble entier est pris. Le gestionnaire réunit les signalements, nous visitons d’abord les logements qui se touchent, puis nous cherchons lequel abrite la source la plus ancienne. Un foyer commun existe parfois, deux foyers sans rapport aussi.',
        photo: photoVille('evry-courcouronnes', 'aqueduc-vanne.jpg', 'L’aqueduc de la Vanne à Évry-Courcouronnes, ouvrage de pierre et arcades sur une pelouse sèche', 'L’**aqueduc de la Vanne**, à Évry-Courcouronnes : au degré 5, le contrôle passe d’un logement au suivant, comme d’une arche à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Aqueduc_Vanne_-_%C3%89vry-Courcouronnes_%28FR91%29_-_2026-08-15_-_1.jpg'),
      },
      {
        nom: 'Degré 6, les deux mites à la fois : Vigneux-sur-Seine et le reste du département',
        texte: 'Le riz est relié par des fils et le tapis perd son poil : deux insectes, deux recherches, un seul rendez-vous. [Vigneux-sur-Seine](/mites/vigneux-sur-seine), avec 55,2 % d’appartements et 42,6 % de maisons, permet d’imaginer les deux décors. La situation peut se présenter partout, y compris au sud, dans les villages du Hurepoix, de la Beauce et du Gâtinais. **Notre équipe se déplace aussi dans les communes de l’Essonne qui n’ont pas de page à leur nom.** Donnez-nous simplement l’adresse et les deux listes, celle des aliments et celle des textiles.',
        photo: photoVille('vigneux-sur-seine', 'barrage-ablon.jpg', 'Le barrage éclusé d’Ablon et sa passerelle au-dessus de la Seine, vus depuis Vigneux-sur-Seine', 'La Seine vue de **Vigneux-sur-Seine** : cuisine d’un côté, penderie de l’autre, deux foyers de mites se traitent séparément.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Barrage_%C3%A9clus%C3%A9_d%27Ablon-sur-Seine.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites du 91 : quatre images, et le degré que chacune laisse supposer',
    intro: 'Une photo dit l’espèce. Le nombre d’insectes et l’étendue des traces disent le reste. Comparez, comptez, puis envoyez-nous votre image sur WhatsApp : nous vous donnons un nom et un premier avis, gratuitement.',
    items: [
      {
        nom: 'Une mite alimentaire posée : commencez à compter',
        texte: 'Ses ailes sont gris clair près de la tête et cuivrées ensuite, comme trempées dans une autre couleur. Un exemplaire en une semaine et cinq dans la même soirée ne racontent pas la même histoire. Une femelle pond de **100 à 300 œufs**, qui éclosent en 2 à 14 jours : quand les adultes se multiplient sous vos yeux, une génération a déjà mangé quelque part.',
        photo: { ...PH_PYRALE, legende: 'Une **mite alimentaire** au repos : le nombre d’adultes vus en une semaine aide à estimer l’âge du foyer.' },
      },
      {
        nom: 'Des mites mortes en série : le foyer a un passé',
        texte: 'Une aile bicolore au fond d’un tiroir est un détail. Dix dépouilles sur le même rebord sont un indice sérieux. Regardez alors ce qui se trouve juste au-dessous et cherchez la **larve blanc sale à rosée**, longue de 12 à 14 mm, ou ses fils dans un aliment. Ne balayez rien avant d’avoir pris une photo d’ensemble : la répartition des insectes nous aide à remonter vers la source.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : seule, elle intrigue ; en nombre, elle signale un foyer qui dure.' },
      },
      {
        nom: 'Une mite des vêtements : un seul adulte suffit pour ouvrir l’armoire',
        texte: 'Dorée, longue de **7 à 10 mm**, elle s’enfuit vers l’ombre. Vous en verrez donc peu, même si les larves sont bien là. Ici, le comptage trompe : mieux vaut compter les vêtements abîmés que les papillons. Chaque femelle laisse 40 à 50 œufs, et le cycle prend d’un mois à deux ans. Un foyer textile peut rester au degré 2 pendant des saisons, puis se révéler d’un coup.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : parce qu’elle fuit la lumière, on la voit moins qu’elle n’est présente.' },
      },
      {
        nom: 'Des trous : mesurer l’étendue, pas la taille',
        texte: 'Un gros trou dans un seul pull décrit un foyer plus réduit que de petites zones rasées sur quatre lainages. Étalez les pièces, retournez les cols et les coutures, repérez les tubes de soie et les crottes teintées comme le tissu. Notez aussi les textiles intacts : ils dessinent la limite du foyer. Des mues velues, sans soie, orientent plutôt vers [l’anthrène](/blog/anthrenes-origine-traitement).',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine attaqué** : comptez les pièces touchées, elles renseignent mieux que la largeur du trou.' },
      },
    ],
  },
  local: {
    titre: 'Comment une infestation de mites change de degré dans un logement de l’Essonne',
    paras: [
      '**Par le nombre.** Prenez le bas de la fourchette, cent œufs pour une femelle de mite alimentaire. Même si une partie seulement donne des larves, un sachet oublié peut nourrir bien plus d’insectes qu’un placard ne semble en contenir. Le premier papillon écrasé n’est donc pas une victoire : la question est de savoir s’il a eu le temps de pondre. D’où l’intérêt d’inspecter les denrées dès le degré 1, quand l’affaire tient encore dans un cabas.',
      '**Par la chaleur.** Le cycle de la mite alimentaire peut ne durer que **25 jours** dans de bonnes conditions, ou s’étirer sur près d’un an. L’adulte n’apparaît qu’autour de 20 °C, une température qu’une cuisine chauffée peut garder en janvier. L’hiver ne ramène donc pas une infestation au degré inférieur. Côté textiles, les larves se développent mieux vers 28 °C : un placard adossé à un tuyau chaud peut avancer plus vite que l’armoire d’une chambre fraîche.',
      '**Par le déplacement des objets.** Les larves marchent, les papillons volent, mais nous transportons aussi le problème nous-mêmes. Le paquet douteux posé dans la buanderie, le manteau troué confié à une autre penderie, le tapis roulé sous l’escalier : chaque geste peut ouvrir une nouvelle adresse. Dans l’Essonne, 32,9 % des résidences principales ont cinq pièces ou plus (Insee). La place disponible permet d’éloigner un objet gênant ; elle permet aussi de l’oublier.',
      '**Par le silence.** Près d’un ménage essonnien sur deux, 48,3 %, occupe son logement depuis dix ans ou plus. On connaît alors ses placards par cœur, au point de ne plus les regarder. À l’inverse, 10,8 % des ménages sont là depuis moins de deux ans et découvrent des recoins aménagés par d’autres. Dans un cas comme dans l’autre, une infestation grandit tant qu’elle n’est pas nommée. En parler tôt, au conjoint, au colocataire ou au voisin, est encore la façon la plus simple de ne pas monter d’un degré.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites dans l’Essonne (91) : quatre temps, ajustés au degré constaté',
    etapes: [
      { t: 'Évaluer à distance', x: 'Une photo sur WhatsApp ou un appel au **07 68 07 72 19**, trois réponses (combien, où, depuis quand) et votre commune. Nous estimons le degré et annonçons le prix : **dès 120 € TTC pour une pièce**, cuisine ou penderie ; un devis gratuit quand plusieurs pièces ou un local professionnel sont en jeu. Le détail figure sur la page [prix d’un traitement contre les mites](/tarifs/mites).' },
      { t: 'Vérifier sur place', x: 'Le degré annoncé au téléphone est une hypothèse. Le technicien la contrôle : il commence au point le plus atteint, puis s’en éloigne jusqu’à trouver des endroits sains. Il regarde les paquets, les angles du plafond, les fixations, les envers de tapis et les réserves. Si le foyer est plus étendu que prévu, il vous le montre avant d’aller plus loin.' },
      { t: 'Traiter jusqu’à la limite trouvée', x: 'Ni moins, ni trop. L’aspiration retire œufs, larves et cocons accessibles ; la vapeur sèche complète le travail sur les supports qui l’acceptent ; le froid convient aux textiles fragiles. Un insecticide professionnel peut être appliqué dans les fentes si besoin. Il ne touche jamais la nourriture, les habits ni la literie.' },
      { t: 'Vérifier que l’on redescend', x: 'Des pièges à phéromones, réservés à la surveillance, montrent si des mâles circulent encore. Vous comparez avec vos notes de départ : moins d’adultes, aucune larve nouvelle, aucun autre textile grignoté. La **garantie d’un an** vous accompagne et une attestation est remise pour le bailleur, le syndic ou un contrôle d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites dans l’Essonne (91) : cinq appels types, du plus léger au plus lourd',
    cas: [
      { t: 'L’alerte sans suite', x: 'Imaginons un studio de Palaiseau et un unique papillon gris près de la fenêtre. La photo ne montre ni aile cuivrée ni reflet doré : ce n’est pas une mite. Aucun traitement n’est à prévoir. L’appel n’était pas inutile pour autant, car le locataire sait maintenant quel dessin d’aile doit l’alerter et ce qu’il faut regarder en premier.' },
      { t: 'La boîte de cacao au milieu du reste', x: 'Situation type à Massy. Une boîte contient des fils et deux larves, les denrées voisines paraissent saines. La boîte part dans un sac noué ; le meuble est aspiré, puis traité à la vapeur sèche dans ses rainures. L’occupant transfère ses provisions dans des bocaux. À ce degré, une seule pièce est concernée, avec un prix de départ de 120 € TTC.' },
      { t: 'La commode aux quatre tiroirs', x: 'On suppose un appartement de Viry-Châtillon. Le premier tiroir contient un pull troué, le deuxième un bonnet rasé, le troisième des fils de soie, le quatrième rien. L’exterminateur ne traite pas le tiroir du dessus seulement : il sort le meuble du mur, aspire les glissières et le fond, puis trie les textiles entre lavage à chaud, nettoyage à sec et froid.' },
      { t: 'Deux paliers, une même semaine', x: 'Prenons une résidence d’Évry-Courcouronnes. Une famille trouve des larves au plafond, sa voisine des papillons dans l’entrée. La première cuisine renferme une vieille réserve de riz ; la seconde n’a aucune denrée atteinte. Le foyer est donc d’un seul côté. Le bailleur reçoit un avis clair : un logement à traiter, l’autre à surveiller avec un piège.' },
      { t: 'Le pavillon où tout arrive ensemble', x: 'Cas imaginé à Savigny-sur-Orge : croquettes infestées au sous-sol, plaid troué au salon. Le premier réflexe serait de chercher un lien ; il n’y en a pas. Le devis présente deux lignes, l’une pour la mite alimentaire, l’autre pour la mite des vêtements. Les deux traitements se déroulent pendant le même rendez-vous, sans faire voyager un sac d’une zone à l’autre.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location ou en copropriété dans le 91 : le payeur change quand le foyer dépasse votre porte',
    paras: [
      'Tant que l’infestation reste chez vous et vient de vos courses ou de vos lainages, l’**occupant** la prend en général à sa charge. C’est la règle habituelle aux degrés 1 à 4. Dans l’Essonne, 57,3 % des ménages sont propriétaires de leur logement et 41,0 % sont locataires (Insee, 2023). Un propriétaire occupant décide seul ; un locataire a intérêt à prévenir son bailleur, même quand il règle la facture.',
      'Le partage change si les mites étaient là avant le bail. Un **bailleur** doit remettre un logement qui n’est pas déjà infesté : c’est ce que prévoit l’article 6 de la loi du 6 juillet 1989, et service-public.fr classe l’absence d’animaux nuisibles parmi les critères de décence. Une photo prise le jour de l’entrée, un courrier, une date : ces trois éléments pèsent davantage qu’une longue discussion au téléphone.',
      'Dès que plusieurs logements ou un local partagé sont en cause, prévenez le **syndic** ou le bailleur social. Le coût d’un traitement des parties communes contre les insectes peut se retrouver dans les charges des locataires. Notre attestation nomme l’espèce et les lieux traités ; elle évite de confondre un foyer privé et un foyer partagé. Pour les cas moins nets, voyez [qui paie contre les nuisibles, en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment connaître le degré de mon infestation de mites ?', a: 'Comptez les **endroits**, pas seulement les insectes. Un objet touché : degré 2. Un meuble : degré 3. Une pièce et une réserve : degré 4. Plusieurs logements : degré 5. Aliments et lainages atteints ensemble : degré 6. Cette échelle est un outil de conversation, pas une norme officielle ; le technicien la vérifie sur place.' },
    { q: 'Un seul papillon dans ma cuisine justifie-t-il un appel ?', a: 'Une photo, oui ; un traitement, pas toujours. Si ses ailes sont claires puis cuivrées, ouvrez vos denrées sèches et regardez-les à la lumière. Rien d’anormal ? Notez la date et restez attentif. L’avis donné sur photo est gratuit et peut vous éviter une dépense sans objet.' },
    { q: 'À partir de combien de mites faut-il parler d’infestation ?', a: 'Nous ne retenons pas de nombre minimal. Une seule **larve** dans un aliment compte plus que trois papillons égarés, car elle prouve qu’une ponte a réussi sur place. Pour les textiles, un tube de soie ou un lainage rongé a la même valeur. C’est la trace de repas qui fait l’infestation.' },
    { q: 'Mon problème de mites peut-il s’aggraver pendant que j’hésite ?', a: 'Oui, si la source reste en place. Un cycle de mite alimentaire peut se boucler en 25 jours quand il fait chaud. Sans attendre notre venue, sortez le paquet touché dans un sac noué et isolez les lainages abîmés. Ce geste ne règle pas tout, mais il limite l’extension du foyer.' },
    { q: 'Vous déplacez-vous dans toute l’Essonne, y compris au sud ?', a: 'Oui. Dix villes ont une page détaillée, et l’équipe se rend aussi dans les autres communes du département, d’Arpajon à Étampes, de Dourdan à La Ferté-Alais. La méthode et le prix de départ sont identiques. Indiquez le nom de la commune dès le premier message.' },
    { q: 'Les immeubles d’Évry-Courcouronnes ont-ils plus de mites que les pavillons de Savigny ?', a: 'Rien ne permet de l’affirmer. L’Insee compte 83,2 % d’appartements dans la première ville et 50,0 % de maisons dans la seconde, sans jamais compter d’insectes. En immeuble, on surveille le palier. En pavillon, on surveille le sous-sol. L’ampleur dépend d’abord du temps laissé au foyer.' },
    { q: 'Quel budget prévoir pour se débarrasser des mites dans l’Essonne ?', a: 'Le traitement d’une pièce commence à **120 € TTC**, à Massy comme à Vigneux-sur-Seine. Au-delà d’une pièce, ou pour un professionnel, nous préparons un devis gratuit. Appeler un samedi soir ne coûte pas plus cher qu’un mardi matin.' },
    { q: 'Le prix augmente-t-il avec le nombre de papillons ?', a: 'Non, il dépend de ce qui doit être traité : une pièce, plusieurs, un logement complet, un local. Vingt papillons issus d’un même placard peuvent relever d’une seule cuisine. Deux petites traces dans deux pièces éloignées demandent parfois plus de travail. Vos photos servent à faire cette différence avant le rendez-vous.' },
    { q: 'Je suis gardien ou syndic à Corbeil-Essonnes : quand alerter tout l’immeuble ?', a: 'Commencez par les logements qui touchent celui du signalement, au-dessus, au-dessous et sur le palier. Si l’un d’eux présente des larves ou des denrées atteintes, élargissez. Un message simple suffit : photo de l’insecte, consigne de regarder ses provisions, numéro à joindre. Inutile d’imposer un traitement à des cuisines où rien n’a été trouvé.' },
    { q: 'Je gère des logements à Massy, à Ris-Orangis et à Athis-Mons : faut-il un devis par adresse ?', a: 'Oui, c’est plus juste. Les trois adresses peuvent se trouver à trois degrés différents. Envoyez-nous une liste avec les photos, le nombre de pièces concernées et un contact sur place. Vous recevez des montants séparés et une attestation pour chaque logement traité.' },
    { q: 'Comment préparer un studio dont il faut vider l’unique placard ?', a: 'Ne le videz pas la veille au milieu de la pièce : vous perdriez la limite du foyer. Dégagez seulement l’accès, gardez un sac solide à portée de main et préparez une surface propre pour les denrées saines. Le technicien ouvre le placard avec vous et trie au fur et à mesure.' },
    { q: 'Une maison entière doit-elle être traitée dès qu’une chambre est touchée ?', a: 'Non. On contrôle les autres pièces, on ne les traite pas par principe. Le travail s’arrête là où les textiles, les sols et les meubles sont sains. En revanche, un tapis ou un manteau passé récemment d’une chambre à l’autre doit être inspecté, même s’il paraît intact.' },
    { q: 'Je conserve mes grains et mes farines en grande quantité : que vérifier ?', a: 'Travaillez contenant par contenant, sans mélanger les restes. La mite alimentaire apprécie les farines grossières, et un gros sac entamé reste ouvert longtemps. Répartissez les denrées saines dans plusieurs boîtes hermétiques : si l’une est atteinte, les autres sont préservées. Pour un petit sac suspect, comptez quatre jours au congélateur à −18 °C.' },
    { q: 'Les champs de la Beauce envoient-ils des mites alimentaires dans les maisons ?', a: 'Rien ne permet de l’affirmer. L’Essonne possède de vastes cultures de céréales au sud et à l’ouest, mais un foyer domestique se cherche d’abord dans la maison : farine, graines pour oiseaux, croquettes, bouquets d’épis. Retirez la denrée atteinte, le paysage n’y changera rien.' },
    { q: 'Comment savoir si les trous de mes pulls sont anciens ou récents ?', a: 'Un trou ne porte pas de date. Une larve vivante, un tube de soie frais ou un nouveau dégât sur un vêtement déjà contrôlé sont plus parlants. Photographiez vos lainages à plat, rangez-les, puis comparez quelques semaines après. Si la photo a changé, le foyer est actif.' },
    { q: 'Faut-il jeter une armoire infestée par les mites des vêtements ?', a: 'Non, le meuble n’est pas leur nourriture. Il offre des fentes et de l’obscurité, que l’aspiration et la vapeur sèche permettent d’atteindre. Ce sont les textiles qu’il faut trier. Une garniture de feutre ou un tiroir doublé de laine demandent toutefois un examen particulier.' },
    { q: 'Les plaquettes et les bombes du commerce font-elles baisser le degré ?', a: 'Elles peuvent faire disparaître des papillons de votre vue sans atteindre la source. Vous perdez alors votre meilleur indicateur, pendant que les larves continuent. Une bombe n’a pas sa place près des aliments ni sur le linge. Identifiez l’espèce et l’étendue avant tout produit.' },
    { q: 'Combien de pièges à phéromones faut-il poser ?', a: 'Laissez le technicien les placer après le traitement. Ils ne capturent que des **mâles** et servent à surveiller. En ajouter partout ne remplace pas la recherche de la source. Leur intérêt vient de la comparaison dans le temps, toujours au même emplacement.' },
    { q: 'Les mites deviennent-elles dangereuses quand elles sont très abondantes ?', a: 'Leur nombre ne change rien à ce point : aucune des deux ne pique et aucune n’est connue pour transmettre une maladie. Des allergies sont possibles avec la mite des vêtements. Un aliment rempli de fils et de déjections ne se mange pas. En cas de gêne respiratoire ou de réaction, demandez conseil à un médecin.' },
    { q: 'Que se passe-t-il si vous constatez un autre insecte pendant la visite ?', a: 'Nous vous le disons et nous adaptons la recherche. Un insecte brun qui file sous l’évier renvoie vers notre page [cafards dans l’Essonne](/cafards/essonne) ; des piqûres au réveil, vers les [punaises de lit](/punaises-de-lit/essonne) ou les [puces](/puces/essonne). Aucun traitement différent n’est lancé sans votre accord.' },
    { q: 'J’habite à la frontière de l’Essonne : quelle page consulter ?', a: 'Celle du département où se trouve le logement. Les pages [Val-de-Marne](/mites/val-de-marne), [Hauts-de-Seine](/mites/hauts-de-seine), [Yvelines](/mites/yvelines) et [Seine-et-Marne](/mites/seine-et-marne) couvrent les voisins. Si deux adresses vous concernent, citez-les dans le même appel.' },
  ],
  faqComplete: true,
  sources: [INSEE, COMMUNES, GEO_91, WIKI_91, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Mites dans l’Essonne (91) : évaluer et agir en 7 points',
      points: [
        '**Nommez** l’insecte : aile à deux couleurs pour les denrées, reflet doré pour les lainages.',
        '**Comptez** les endroits touchés plutôt que les papillons.',
        '**Cherchez** une larve ou des fils : c’est la preuve que le foyer est sur place.',
        '**Isolez** sans déplacer d’une pièce à l’autre : sac noué pour l’aliment, sac clos pour le textile.',
        '**Traitement** dès 120 € TTC pour une pièce, devis gratuit pour un logement complet.',
        '**Surveillez** après l’intervention, avec des pièges posés au même endroit.',
        '**Gardez** votre attestation : la garantie dure un an.',
      ],
    },
    barometre: 'Les pourcentages de logements et les nombres de ménages proviennent de l’Insee ; ils décrivent l’Essonne, pas ses insectes. Les six degrés sont notre façon d’expliquer une situation. Les durées, les pontes et les températures viennent des références listées en bas de page. Pour suivre la mite de cuisine depuis son premier paquet, lisez [d’où viennent les mites alimentaires](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Pas de fils, pas d’aile cuivrée, pas de reflet doré ? Ce n’est peut-être pas une mite. Passez votre photo au crible de notre [outil d’identification](/identifier-nuisible) avant de vider quoi que ce soit.',
    methodes: {
      titre: 'Élimination des mites : quelle technique pour quel degré d’infestation ?',
      intro: 'Monter d’un degré ne veut pas dire pulvériser davantage. Cela signifie ajouter une étape de recherche, puis choisir l’outil qui atteint l’endroit découvert.',
      items: [
        { t: 'Le tri, à tous les degrés', x: 'Rien ne commence sans lui. On sépare ce qui est atteint, ce qui touche le foyer et ce qui est sain. Trois tas valent mieux qu’un grand sac où tout se mélange.' },
        { t: 'L’aspiration, dès que le meuble est concerné', x: 'Un embout étroit suit les joints, les charnières et les bords de tapis. Le contenu est emballé et sorti du logement sans attendre. Ce passage prépare les supports pour la suite du traitement.' },
        { t: 'La vapeur sèche, pour les surfaces accessibles', x: 'Elle apporte une forte chaleur sans insecticide, sur le mobilier, les plinthes ou les tapis qui la supportent. Son effet s’arrête avec elle : l’endroit oublié reste un endroit infesté.' },
        { t: 'Le froid, pour les textiles que l’on veut garder', x: 'Un vêtement délicat s’emballe dans un sac étanche et reste au moins deux semaines entre −18 et −20 °C. Cette durée vaut pour les textiles ; elle ne change pas avec le nombre de trous.' },
        { t: 'L’insecticide ciblé, quand les larves sont dispersées', x: 'Il devient utile si des fentes hors d’atteinte peuvent abriter des larves. Le technicien Certibiocide l’applique dans ces interstices et vous précise le délai avant de réutiliser la pièce.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation dans l’Essonne : une réponse proportionnée',
      items: [
        { t: 'Un avis avant une facture', x: 'Si votre photo montre un papillon sans rapport avec les mites, nous vous le disons.' },
        { t: 'Un périmètre expliqué', x: 'Vous voyez où le foyer commence et où il s’arrête. Une pièce saine n’est pas traitée pour gonfler le travail.' },
        { t: 'Deux espèces, une seule équipe', x: 'Cuisine et penderie peuvent être inspectées pendant le même rendez-vous, avec des méthodes distinctes.' },
        { t: 'Des horaires larges', x: 'Le soir, le samedi et le dimanche sont possibles, au tarif de la semaine.' },
        { t: 'Une arrivée discrète', x: 'Demandez un véhicule banalisé : votre rue ou votre résidence n’a pas à connaître le motif de la visite.' },
        { t: 'Un document utile', x: 'L’attestation aide à informer un propriétaire, un syndic ou un contrôleur d’hygiène sans tout raconter de nouveau.' },
      ],
    },
    attente: {
      titre: 'Avant le rendez-vous dans l’Essonne : figer la situation pour mieux l’évaluer',
      faire: [
        'Tenir **un petit relevé** : jour, pièce, nombre d’insectes.',
        'Fermer **le meuble touché** après avoir retiré l’aliment atteint.',
        'Photographier **l’ensemble**, puis le détail, au même endroit.',
        'Demander **aux voisins de palier** s’ils ont vu les mêmes papillons.',
        'Mettre à part **les textiles sains** qui touchaient le lainage troué.',
      ],
      eviter: [
        'Transformer **le garage** en salle d’attente pour paquets douteux.',
        'Pulvériser **un produit** sur la nourriture, le linge ou un matelas.',
        'Écraser **tous les insectes** sans en garder une seule image.',
        'Confier **un vêtement atteint** à un proche avant son nettoyage.',
        'Conclure **que tout est fini** après deux soirées sans papillon.',
      ],
      note: 'Vous hésitez encore entre les deux insectes ? Notre comparaison [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous aide à choisir le bon placard avant de commencer le relevé.',
    },
    tarifsIntro: 'Dans l’Essonne, le degré d’infestation aide à préparer le travail et le nombre de pièces fixe le cadre du prix. Une cuisine ou une penderie seule se traite dès 120 € TTC. Pour une maison, plusieurs logements ou une entreprise, le devis est gratuit et remis avant toute intervention.',
    garantie: {
      titre: 'Un an de garantie dans le 91 : comment lire les signes après le traitement',
      paras: [
        'Un adulte aperçu peu après notre passage ne ramène pas votre logement au point de départ. Il peut sortir d’un cocon formé auparavant. Reprenez votre relevé et comparez : un papillon une fois, puis plus rien, décrit une fin. Des captures qui augmentent, ou une larve toute neuve, décrivent une reprise.',
        'Dans ce second cas, contactez-nous : la **garantie court un an**. Nous relisons les premières photos, nous retournons au dernier endroit sain et nous élargissons la recherche. Un nouveau passage est organisé si besoin. Vous n’avez aucun calcul à faire pour savoir si votre situation est assez grave.',
      ],
    },
    pros: {
      titre: 'Entreprises et gestionnaires de l’Essonne : contenir les mites avant que tout le site soit concerné',
      intro: 'Dans un local de travail, un degré de plus peut signifier un rayon fermé ou des chambres bloquées. Notre service [pour les professionnels](/professionnels) établit un devis par site et fixe avec vous la zone à isoler.',
      items: [
        { t: 'Hôtels et résidences', x: 'L’Essonne compte 88 hôtels et 6 586 chambres au 1er janvier 2026, dont cinq établissements et 575 chambres à Massy (Insee). Une couverture de laine atteinte conduit à vérifier son étage de lingerie, puis les chambres servies par ce stock.' },
        { t: 'Commerces alimentaires et restaurants', x: 'On bloque d’abord le lot suspect, puis ceux qui partagent son étagère. Le règlement (CE) n° 852/2004 fixe les règles d’hygiène des denrées ; l’attestation garde la trace du traitement réalisé dans les locaux.' },
        { t: 'Boutiques, ateliers et réserves textiles', x: 'Un manteau rongé ne condamne pas la collection. Nous contrôlons le portant, les cartons reçus avec lui et le sol, puis nous traçons une limite que l’équipe peut comprendre.' },
        { t: 'Bailleurs et syndics', x: 'Une série de signalements se lit mieux par étage et par date. Vous pouvez ainsi distinguer un logement isolé, un groupe de voisins et plusieurs histoires sans lien.' },
      ],
    },
    prevention: {
      titre: 'Rester au degré zéro dans l’Essonne : cinq contrôles courts contre les mites',
      items: [
        { t: 'Le contrôle du sachet', x: 'Avant de verser une farine ou un fruit sec, regardez le fond et les plis. Transvasez ensuite dans un récipient qui ferme vraiment.' },
        { t: 'Le contrôle de l’étagère', x: 'Une fois par mois, sortez une seule tablette et passez l’aspirateur dans ses trous. En changeant de tablette à chaque fois, tout le placard y passe.' },
        { t: 'Le contrôle du lainage au repos', x: 'Nettoyez avant de ranger, puis ouvrez la housse au milieu de la saison. Deux vêtements examinés valent mieux qu’une armoire devinée.' },
        { t: 'Le contrôle du sous-sol', x: 'Tapis, croquettes, graines : dressez une courte liste et rayez ce qui ne sert plus. Les objets restants se soulèvent et s’aspirent.' },
        { t: 'Le contrôle du plafond', x: 'Levez les yeux au-dessus des provisions. Une larve ou un cocon dans l’angle du mur vous avertit avant que les papillons se comptent par dizaines.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites dans l’Essonne (91) : quand il ne faut plus attendre un degré de plus',
      paras: [
        'Des larves dans le lait en poudre d’un enfant, une réserve de restaurant touchée, un tapis ancien qui se dégarnit, plusieurs voisins alertés à la fois : ces situations justifient une **urgence**. Appelez le **07 68 07 72 19**, 7 jours sur 7. Aucun supplément n’est appliqué en soirée ou le week-end.',
        'Au téléphone, commencez par le chiffre le plus simple : un placard, deux pièces, trois appartements. Votre **exterminateur de mites** vous indique alors quoi fermer, quoi sortir et quoi laisser en place. Même dans l’**urgence**, on ne pulvérise pas à l’aveugle ; on arrête d’abord ce qui fait grandir le foyer.',
      ],
    },
    mairieNote: 'La **mairie** n’organise pas le traitement des mites dans les logements privés de l’Essonne. L’occupant, le propriétaire ou le syndic s’en charge selon l’origine et l’étendue du foyer. Le service d’hygiène de la commune peut être prévenu quand un logement abandonné ou insalubre entretient des insectes dans un immeuble.',
  },
}

export default fiche
