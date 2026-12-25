// Mites au Kremlin-Bicêtre (94270). Angle : le petit logement, où provisions et lainages partagent les mêmes mètres carrés.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/le-kremlin-bicetre.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94043', 'Le Kremlin-Bicêtre')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Quand la cuisine, le lit et la penderie se touchent, une mite trouve tout sur place. Au Kremlin-Bicêtre, ville d’appartements collée à Paris, nous traitons les mites alimentaires et les mites des vêtements en tenant compte de ce manque de place : tri limité au nécessaire, produit limité aux fentes, logement rendu rangeable.',
  societe: {
    titre: 'Société de désinsectisation au Kremlin-Bicêtre (94270) : les mites en petit espace',
    paras: [
      'Sur **1,54 km²**, la ville loge **24 110 habitants** (Insee), et **93,6 %** de ses logements étaient des appartements en 2020, selon Wikipédia. Dans un studio ou un deux-pièces, un paquet de semoule peut côtoyer un manteau, et une valise de pulls dormir au-dessus du réfrigérateur. Les deux espèces de mites ne mangent pas la même chose, mais elles peuvent se retrouver **dans la même pièce**. C’est ce qui brouille les pistes.',
      'La **mite alimentaire** pond dans les denrées sèches. La **mite des vêtements** confie ses œufs à la laine, à la soie, aux plumes ou à la fourrure. Un papillon aperçu entre le coin cuisine et le canapé peut donc désigner deux foyers très différents. Avant tout traitement, notre **société de désinsectisation** répond à une question simple : lequel des deux insectes avez-vous, et l’autre est-il présent aussi ?',
      'Nous venons de **Saint-Maurice**, 7 jours sur 7, avec des techniciens **Certibiocide** qui adaptent la visite à la surface. Si les trous de vos lainages s’accompagnent de petites peaux velues, lisez plutôt notre page [anthrènes au Kremlin-Bicêtre](/anthrenes/le-kremlin-bicetre). Si vous vous réveillez avec des piqûres, aucune mite n’est en cause : voyez les [punaises de lit au Kremlin-Bicêtre](/punaises-de-lit/le-kremlin-bicetre).',
    ],
  },
  chiffres: [
    { valeur: '15 647', texte: 'habitants au km² au Kremlin-Bicêtre : cloisons, paliers et gaines rapprochent les cuisines les unes des autres.', source: GEO },
    { valeur: '9 %', texte: 'des logements de la commune étaient vacants en 2020 : un placard laissé en l’état peut garder un paquet ou des cocons jusqu’au prochain occupant.', source: wiki('Le Kremlin-Bicêtre', 'habitat et logement, 2020') },
    { valeur: '50 jours', texte: 'environ pour un cycle typique de mite alimentaire, avec des extrêmes de 30 à 300 jours selon les conditions.', source: WIKI_EN_PLODIA },
    { valeur: '7 à 10 mm', texte: 'pour la mite des vêtements adulte : assez petite pour passer inaperçue entre deux vestes serrées.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Studio, immeuble ancien, maison de lotissement : les mites selon votre adresse au Kremlin-Bicêtre',
    intro: 'La commune est petite, ses logements ne se ressemblent pas pour autant. D’un côté à l’autre de l’**avenue de Fontainebleau**, voici les rangements que nous passerions en revue.',
    zones: [
      {
        nom: 'L’avenue de Fontainebleau',
        texte: 'Commerces en bas, appartements au-dessus : l’ancienne route du sud est l’axe vivant de la ville. Dans une cuisine ouverte sur le séjour, une **mite alimentaire** peut voler jusqu’au canapé et faire croire à un problème de textile. Nous regardons donc ses ailes avant de regarder vos rideaux. Bicolores ? Direction les paquets. Dorées et unies ? Direction les lainages. Cette vérification prend peu de temps et peut éviter de vider une pièce entière.',
        photo: photoVille('le-kremlin-bicetre', 'avenue-de-fontainebleau.jpg', 'Immeubles et commerces de l’avenue de Fontainebleau au Kremlin-Bicêtre', 'L’**avenue de Fontainebleau** : dans un séjour avec coin cuisine, la mite vue près du canapé vient peut-être du placard à farine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Fontainebleau_-_Le_Kremlin-Bic%C3%AAtre_(FR94)_-_2021-10-24_-_1.jpg'),
      },
      {
        nom: 'Les abords de l’hôpital Bicêtre',
        texte: 'Horaires décalés, gardes, études : si vous mangez peu chez vous, un paquet entamé peut attendre longtemps. Or il ne faut parfois que **25 jours** à la mite alimentaire pour passer de l’œuf au papillon. Dans ce secteur bien relié par la **ligne 14**, nous pouvons fixer la visite tôt, tard ou le week-end, sans supplément. Avant de partir, le technicien vous laisse une règle courte : ce qui est ouvert va en bocal, ce qui ne sera pas mangé s’en va.',
        photo: photoVille('le-kremlin-bicetre', 'hopital-bicetre.jpg', 'Le bâtiment Bourneville de l’hôpital Bicêtre au Kremlin-Bicêtre', 'L’**hôpital Bicêtre** : pour des horaires décalés, le traitement des mites se cale en soirée ou le week-end.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:B%C3%A2timent_D%C3%A9sir%C3%A9e_Magloire_Bourneville_H%C3%B4pital_Bic%C3%AAtre_-_Le_Kremlin-Bic%C3%AAtre_(FR94)_-_2026-10-04_-_1.jpg'),
      },
      {
        nom: 'La rue du Général-Leclerc et ses immeubles anciens',
        texte: 'Parquet, plinthes rapportées, placards d’angle : le bâti ancien a du charme et des **interstices**. Une larve de mite des vêtements s’y tient à l’abri de la lumière, à deux pas d’un tapis de laine. Laver le tapis sans aspirer la rainure voisine revient à faire la moitié du travail. Nous suivons donc les bords de la pièce à l’embout fin, puis nous décidons si la vapeur sèche convient au bois et à son vernis.',
        photo: photoVille('le-kremlin-bicetre', 'rue-du-general-leclerc.jpg', 'Immeubles anciens à volets battants rue du Général-Leclerc au Kremlin-Bicêtre', 'La **rue du Général-Leclerc** : dans l’ancien, les rainures au bord des tapis se traitent en même temps que la laine.', 'Remi Mathis', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Le_Kremlin-Bic%C3%AAtre_-_rue_du_G%C3%A9n%C3%A9ral-Leclerc.jpg'),
      },
      {
        nom: 'Les maisons des rues Danton et Delescluze',
        texte: 'La commune ne comptait que **5,5 % de maisons** en 2020, et ces lotissements en font partie. L’enquête y change d’échelle : si vous avez une cave, un appentis ou un grenier, l’infestation peut y avoir commencé. Un nid d’oiseau vide sous la toiture, un tapis au sous-sol, un sac de graines près de la porte du jardin sont trois points de départ possibles. Nous les vérifions avant d’incriminer la chambre ou la cuisine.',
        photo: photoVille('le-kremlin-bicetre', 'lotissement-delescluze.jpg', 'Maison en meulière à frises de briques derrière une grille, rue Delescluze au Kremlin-Bicêtre', 'La **rue Delescluze** : dans les maisons, plus rares ici, les mites peuvent partir d’une cave ou d’un grenier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Lotissement_Rue_Delescluze_-_Le_Kremlin-Bic%C3%AAtre_(FR94)_-_2023-08-24_-_1.jpg'),
      },
      {
        nom: 'Autour du fort : résidences et logements repris',
        texte: 'Un appartement resté vide n’est pas pour autant un appartement sans insecte. Un fond de riz dans un tiroir, une moquette de laine jamais aspirée, et le cycle peut se poursuivre sans témoin. La mite des vêtements est capable de mettre **jusqu’à deux ans** pour devenir adulte. Si vous venez d’emménager dans une résidence, inspectez les placards à la lampe avant d’ouvrir le premier carton : une pièce vide se contrôle et se traite bien mieux.',
        photo: photoVille('le-kremlin-bicetre', 'fort.jpg', 'Les murs du fort de Bicêtre au Kremlin-Bicêtre', 'Le **fort de Bicêtre** : dans un logement repris après une vacance, contrôlez les placards contre les mites avant d’y ranger vos affaires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fort_Bic%C3%AAtre_-_Le_Kremlin-Bic%C3%AAtre_(FR94)_-_2021-11-06_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Une seule pièce, deux mites possibles : le comparatif en photos',
    intro: 'Dans un grand logement, la pièce donne la réponse. Dans un studio du Kremlin-Bicêtre, elle ne la donne plus : fiez-vous à l’insecte lui-même. Ces quatre images suffisent en général à trancher, et nous confirmons gratuitement sur photo.',
    items: [
      {
        nom: 'Ailes en deux tons : mite de cuisine',
        texte: 'Le premier tiers paraît **gris crème**, la suite est d’un **brun cuivré** qui accroche la lumière. Cette mite alimentaire peut voler loin du placard qui l’a nourrie. Elle ne perce ni les pulls ni les rideaux. Sa présence dans le coin nuit doit vous ramener aux aliments secs, y compris ceux que l’on garde hors de la cuisine faute de place.',
        photo: { ...PH_PYRALE, legende: 'La **mite de cuisine** : même posée sur un rideau, ses deux couleurs renvoient vers les denrées.' },
      },
      {
        nom: 'Trouvée sur un rebord : que vaut cet indice ?',
        texte: 'Un insecte mort sur un appui de fenêtre ne dit pas d’où il vient. Ses couleurs, si. Glissez-le dans une boîte ou photographiez-le sur du papier blanc. Puis cherchez une preuve de foyer : **toiles fines** dans un paquet, poudre agglomérée, chenille **pâle ou rosée** longue de 12 à 14 mm. Sans elle, le papillon peut arriver du logement voisin.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sans vie** : gardez-la, elle permet d’identifier l’espèce mieux qu’une description.' },
      },
      {
        nom: 'Petite, unie, fuyante : mite des vêtements',
        texte: 'Couleur **or pâle**, sans motif, elle disparaît dès que l’on écarte les cintres. Ne comptez pas sur la lampe pour la faire sortir. Elle ne se nourrit pas à l’âge adulte, mais sa ponte de **40 à 50 œufs** se fait là où ses larves auront à manger. Dans un petit logement, la valise de lainages sous le lit est à ouvrir en même temps que la penderie.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un reflet doré, aucun dessin, et une fuite immédiate vers l’ombre.' },
      },
      {
        nom: 'La laine trouée : lire les traces',
        texte: 'La larve, **crème**, peut atteindre 1,3 cm. Elle laisse des **plaques ou des tubes de soie**, et des crottes qui prennent la couleur de ce qu’elle a digéré. Les zones marquées par la transpiration sont les premières visées. Un trou net, sans soie ni résidu, peut avoir une tout autre cause : montrez-le-nous avant de traiter.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : résidus et fibres coupées distinguent les larves d’un simple accroc.' },
      },
    ],
  },
  local: {
    titre: 'Mites au Kremlin-Bicêtre : ce que le manque de place change vraiment',
    paras: [
      'Le premier effet est le **mélange**. Faute de cellier, on peut être conduit à ranger des croquettes dans l’entrée, du riz dans un placard de chambre, des couvertures au-dessus du four. Si c’est votre cas, l’enquête par pièce ne marche plus. Nous raisonnons **par matière** : tout ce qui est grain, farine ou fruit sec d’un côté, tout ce qui est laine, plume ou cuir de l’autre, où que ce soit dans l’appartement.',
      'Le deuxième effet est la **densité des rangements**. Un placard plein à craquer reste dans le noir et ne se nettoie pas. Les larves de la mite des vêtements recherchent ce calme. À l’inverse, l’université du Kentucky note que les habits portés régulièrement sont rarement touchés. Dégager un peu de tringle et faire tourner les vêtements n’a donc rien d’un détail d’intérieur : c’est une vraie mesure de protection.',
      'Le troisième tient au **voisinage**. Dans une ville aussi dense, un papillon peut entrer par une porte palière laissée ouverte. Cela ne signifie pas que l’immeuble est envahi. Si vos denrées sont saines, si aucun fil de soie n’est visible, et que les adultes reviennent malgré tout, parlez-en au gardien ou au gestionnaire. Un contrôle des cuisines voisines sera plus utile qu’un nouveau nettoyage de la vôtre.',
      'Il existe enfin un avantage : dans une petite surface, on fait **le tour complet en une visite**. Peu de cachettes, peu de mètres de plinthes, des textiles que l’on peut inspecter un à un. L’élimination y repose moins sur la quantité de produit que sur la rigueur du contrôle. Encore faut-il tout ouvrir, y compris la valise et le coffre du canapé.',
    ],
  },
  intervention: {
    titre: 'Comment se déroule un traitement contre les mites dans un appartement du Kremlin-Bicêtre',
    etapes: [
      { t: 'Avant : une photo et le plan de la pièce', x: 'Envoyez l’insecte ou les dégâts, puis une vue large du logement. Nous vous indiquons ce qu’il faut dégager, sans vous demander de tout déménager. Le prix est donné à ce stade : **à partir de 120 € TTC** pour une pièce, devis pour le reste ([grille des prix mites](/tarifs/mites)).' },
      { t: 'Pendant, d’abord : trier par matière', x: 'Avec vous, le technicien ouvre les aliments secs, puis passe aux textiles animaux. Chaque article va dans l’un de ces trois groupes : à garder, à assainir, à jeter. On avance placard par placard, pour ne jamais bloquer tout l’appartement.' },
      { t: 'Pendant, ensuite : assainir', x: 'Fentes et cocons sont **aspirés**, les étagères et les tapis compatibles passent à la **vapeur sèche**, les pièces fragiles sont orientées vers le **froid**. Un **insecticide** peut compléter le long d’une plinthe ou derrière un meuble, jamais sur ce que vous mangez, portez ou utilisez pour dormir.' },
      { t: 'Après : ranger autrement et surveiller', x: 'Nous convenons d’un rangement tenable dans votre surface et plaçons, si l’espèce s’y prête, un **piège à phéromones** pour compter les mâles. L’intervention est couverte par une **garantie de 1 an**, avec un autre passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites au Kremlin-Bicêtre (94270) : cinq logements types',
    cas: [
      { t: 'Le studio où les papillons volent au-dessus du lit', x: 'On accuse d’abord la couette. Supposons que les ailes soient bicolores : il s’agit de mites alimentaires. On ouvre alors le meuble à provisions, à deux mètres du lit, puis l’angle du plafond. Le linge n’a pas à être traité, et la literie ne reçoit aucun produit.' },
      { t: 'La colocation aux trois réserves de céréales', x: 'Chacun son étagère, chacun ses paquets. Dans cette situation type, un seul habitant qui jette ses denrées ne règle rien. Nous proposons un tri commun, le même jour, et des bocaux étiquetés par personne. Le traitement porte sur le meuble entier, fentes comprises.' },
      { t: 'Le deux-pièces avec valise de pulls sous le lit', x: 'Imaginons des lainages rangés sans lavage et une valise que personne n’ouvre. Les trous apparaissent sur les vêtements de la penderie, mais les tubes de soie sont dans la valise. On traite les deux, ainsi que le sol entre l’une et l’autre.' },
      { t: 'L’appartement meublé loué par périodes', x: 'Un occupant laisse un paquet entamé, le suivant trouve des larves. Pour le bailleur, le bon moment est l’intervalle entre deux séjours : cuisine vide, placards accessibles, compte rendu daté. Un état des lieux qui mentionne les denrées oubliées évite la répétition.' },
      { t: 'La maison de lotissement et son grenier', x: 'Cas type d’une famille qui protège parfaitement ses armoires et néglige l’étage du dessus. Un nid abandonné et une malle de lainages y entretiennent des larves. L’accès au grenier est alors la première chose que nous demandons, avant même la penderie.' },
    ],
  },
  quiPaie: {
    titre: 'Locataires du Kremlin-Bicêtre : qui prend à sa charge un traitement contre les mites ?',
    paras: [
      'La question se pose à une large part de la ville : en 2020, seuls **28,2 %** des habitants étaient propriétaires de leur logement, d’après Wikipédia. Quand l’infestation vient d’un achat, d’un vêtement ou d’un rangement, c’est en principe à **la personne qui habite** de financer le traitement.',
      'Le propriétaire doit de son côté remettre un logement exempt de nuisibles et de parasites : c’est l’article 6 de la loi du 6 juillet 1989, que rejoint la notion de **logement décent** expliquée sur service-public.fr. Des larves découvertes en ouvrant les placards le jour de l’emménagement doivent donc figurer sur l’état des lieux ou faire l’objet d’un écrit rapide, avec photos.',
      'Dans les immeubles gérés par un bailleur social ou un syndic, une source située en **partie commune** se signale au gestionnaire. Une désinsectisation de ces espaces peut être répercutée dans les charges récupérables. Pour rédiger votre demande, appuyez-vous sur notre guide [qui paie les nuisibles en location ?](/blog/nuisibles-location-copropriete-qui-paie) et sur l’attestation que nous remettons après la visite.',
    ],
  },
  faq: [
    { q: 'Faut-il vider tout mon studio du Kremlin-Bicêtre avant le traitement ?', a: 'Non. Libérez le plan de travail, l’accès aux plinthes et une surface où poser les paquets. Nous avançons ensuite rangement par rangement. Si un meuble doit être tiré, dites-nous au moment du devis s’il est fixé au mur ou trop lourd pour vous.' },
    { q: 'Mon lit est à côté de ma cuisine : les mites alimentaires vont-elles attaquer mes draps ?', a: 'Non, leurs larves mangent des denrées sèches, pas du linge. Une chenille perdue sur un drap cherche surtout un angle tranquille pour son cocon. Secouez, lavez, et concentrez-vous sur le placard. Nous ne pulvérisons rien sur la literie.' },
    { q: 'Un appartement de l’avenue de Fontainebleau au-dessus d’un commerce est-il plus exposé ?', a: 'Il peut l’être si une réserve alimentaire est infestée, ce que rien ne permet de supposer d’avance. Cherchez d’abord un foyer chez vous. S’il n’y en a pas, un échange avec le commerçant et le gestionnaire permettra de contrôler les deux côtés.' },
    { q: 'Je travaille de nuit à l’hôpital Bicêtre : quand pouvez-vous passer ?', a: 'Indiquez-nous vos heures de repos et vos jours libres. Nous intervenons tous les jours, soir et week-end compris, au tarif habituel. Préparez simplement les paquets suspects dans un sac fermé, pour que le temps sur place serve à la recherche.' },
    { q: 'J’emménage près du fort dans un logement resté inoccupé : que contrôler ?', a: 'Passez une lampe dans les tiroirs, sous les étagères et à la jonction du plafond. Une toile, une peau de larve ou un grain oublié méritent une photo. Contrôlez aussi une éventuelle moquette. Faites tout cela avant de déballer vos vêtements et vos provisions.' },
    { q: 'Ma maison rue Danton n’a pas de cave : où chercher les mites des vêtements ?', a: 'Regardez sous les tapis, derrière les meubles lourds, dans le grenier s’il existe et dans les sacs que l’on n’ouvre plus. Un chapeau de feutre ou une écharpe tombée derrière une commode peut suffire. Le technicien prolonge la recherche jusqu’à la toiture quand elle est accessible.' },
    { q: 'La station Hôpital Bicêtre et le métro peuvent-ils propager des mites ?', a: 'Aucune source en notre possession ne l’indique. Ce sont les objets que l’on rapporte qui comptent : denrée déjà contaminée, manteau ou tapis d’occasion. Examinez un textile de seconde main avant de le poser avec les autres, et lavez-le si l’étiquette le permet.' },
    { q: 'Combien coûte une intervention contre les mites au Kremlin-Bicêtre ?', a: 'Dès **120 € TTC** pour une cuisine ou une penderie. Si la cuisine et le coin nuit sont touchés par deux espèces, décrivez-le : nous vous dirons ce que comprend le prix avant de venir. Le devis est gratuit, et la page [tarifs mites](/tarifs/mites) donne les repères.' },
    { q: 'Peut-on avoir les deux sortes de mites en même temps ?', a: 'Oui, rien ne l’empêche puisqu’elles ne se disputent pas la nourriture. Il faut alors deux recherches, l’une dans les denrées, l’autre dans les fibres animales. Notre dossier sur [ce qui sépare les deux espèces](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous aide à les reconnaître.' },
    { q: 'Par où une mite alimentaire entre-t-elle dans un appartement ?', a: 'Le plus simplement, par un produit sec acheté avec des œufs ou des larves dedans. Elle peut aussi voler depuis un autre logement. Vérifiez les achats récents, surtout les farines grossières, les noix et les graines, puis tout ce qui n’a pas été ouvert depuis longtemps.' },
    { q: 'Je n’ai plus de place : comment stocker mes aliments sans attirer les mites ?', a: 'Achetez de plus petites quantités et transvasez-les dans des récipients étroits, rigides et bien clos, qui s’empilent. Mieux vaut trois bocaux pleins que dix sachets ouverts. Un paquet que l’on finit vite laisse moins de temps à une génération pour s’y développer.' },
    { q: 'Les larves de mites alimentaires survivent-elles au réfrigérateur ?', a: 'Nous ne le conseillons pas comme traitement. La référence que nous suivons est le **congélateur à −18 °C pendant 4 jours**, pour un petit paquet de graines. Un aliment visiblement infesté se jette de toute façon : le froid tue l’insecte, il n’enlève pas ses déchets.' },
    { q: 'Pourquoi ma doudoune ou mon oreiller en plumes intéresse-t-il les mites ?', a: 'Les plumes font partie des matières que leurs larves consomment, comme la laine ou la soie. Un article rangé longtemps, sans lavage, est plus exposé que celui dont on se sert. Suivez l’étiquette d’entretien, puis enfermez-le propre et sec.' },
    { q: 'Le sèche-linge aide-t-il contre les mites des vêtements ?', a: 'Oui, il fait partie des moyens cités par l’université du Kentucky avec le lavage à chaud et le nettoyage à sec. Il ne convient pas à toutes les fibres. Et il ne traite que ce qu’on y met : la rainure du parquet et le fond du placard restent à faire.' },
    { q: 'Puis-je dormir chez moi après le traitement ?', a: 'Cela dépend de la méthode. L’aspiration et la vapeur sèche n’ajoutent aucun produit. Si un insecticide est appliqué dans une fente, le technicien vous indique un délai de retour et l’aération à faire. Dans un logement d’une pièce, ce point se discute avant de commencer.' },
    { q: 'Les mites peuvent-elles provoquer une allergie ?', a: 'Des réactions sont possibles avec la mite des vêtements. Elle ne pique pourtant pas et n’est pas connue pour transmettre une maladie. Si vous toussez ou si votre peau réagit, un médecin est le bon interlocuteur ; de notre côté, nous retirons les insectes et leurs résidus.' },
    { q: 'Un piège acheté en magasin peut-il régler mon problème ?', a: 'Non. Il capture des mâles et laisse les larves dans leur paquet. Il peut confirmer une présence, à condition d’être prévu pour la bonne espèce. Pour se débarrasser des mites, il faut supprimer le foyer, puis traiter les cachettes autour.' },
    { q: 'Que faire de vieilles boules antimites laissées par l’ancien locataire ?', a: 'Ne les répartissez pas dans vos placards. Certaines anciennes boules contenaient du paradichlorobenzène, interdit comme biocide dans l’Union européenne depuis 2008. Gardez-les fermées, à part, et montrez-nous l’emballage s’il existe encore.' },
    { q: 'Vous déplacez-vous dans les communes autour du Kremlin-Bicêtre ?', a: 'Oui, dans toutes celles qui touchent la ville : [Gentilly](/mites/gentilly), [Arcueil](/mites/arcueil), [Villejuif](/mites/villejuif), [Ivry-sur-Seine](/mites/ivry-sur-seine) et le [13e arrondissement de Paris](/mites/paris-13). Notre [service de traitement des mites](/services/mites) couvre toute l’Île-de-France.' },
    { q: 'Remettez-vous un document après l’intervention ?', a: 'Oui, une attestation indiquant l’insecte identifié, les zones contrôlées et le traitement effectué. Un locataire peut la transmettre à son bailleur, un commerçant la joindre à son dossier d’hygiène. Demandez-la dès la prise de rendez-vous au **07 68 07 72 19**.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Le Kremlin-Bicêtre', 'logement, avenue de Fontainebleau, hôpital, transports'),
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
      titre: 'Mites au Kremlin-Bicêtre (94270) : les 7 choses à savoir quand on manque de place',
      points: [
        '**Regardez l’insecte, pas la pièce** : dans un studio, une mite de cuisine peut voler près du lit.',
        '**Deux tons** : denrées sèches à contrôler. **Doré uni** : laine, soie, plumes et tapis.',
        '**Triez par matière**, dans tout l’appartement, valises et coffres compris.',
        '**120 € TTC**, c’est le prix de départ pour une pièce ; le reste est sur [devis gratuit](/tarifs/mites).',
        '**Literie, habits et aliments** restent à l’écart de tout insecticide.',
        '**Logement repris** : contrôlez les placards vides et notez vos constats par écrit.',
        '**Urgence** : appel ou WhatsApp 7j/7, sans majoration, avec une garantie d’un an.',
      ],
    },
    barometre: 'Les données de cette page sont reliées à leurs sources, listées plus bas. Pour préparer votre tri, vous pouvez lire [comment les mites s’installent dans une cuisine](/blog/mites-alimentaires-cuisine), puis [comment protéger une penderie](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un doute entre une mite, un charançon ou un anthrène ? [Comparez votre insecte](/identifier-nuisible) avec nos photos avant de réserver.',
    methodes: {
      titre: 'Quel traitement anti-mites choisir quand on vit sur place ?',
      intro: 'Dans un appartement où l’on cuisine et où l’on dort au même endroit, nous privilégions ce qui ne laisse pas de produit. Le reste vient en complément, et seulement là où c’est justifié.',
      items: [
        { t: 'Aspirer, puis sortir le sac', x: 'C’est la méthode la plus simple à appliquer en petite surface. On suit les fentes du meuble, la bordure du tapis, les plinthes. Le sac est fermé et quitte l’appartement dans la foulée, avec ce qu’il contient.' },
        { t: 'Vapeur sèche sur les meubles et tissus', x: 'Elle passe sur les étagères, un canapé ou un tapis qui la supportent. Aucun produit n’est déposé près du lit. Le technicien écarte les matières sensibles et protège les revêtements qui craignent la chaleur.' },
        { t: 'Congélation des petites pièces', x: 'Un bonnet, une écharpe ou un gilet peuvent trouver place dans un congélateur, en sac étanche, entre −18 et −20 °C. Il faut au moins deux semaines. Pour un volume plus grand, nous étudions avec vous le lavage ou le nettoyage à sec.' },
        { t: 'Insecticide dans les fentes', x: 'Un usage ponctuel, réservé à un professionnel : arrière de meuble, joint, plinthe. Il se décide pièce par pièce, en fonction de la présence d’enfants, d’animaux et de la possibilité de s’absenter le temps indiqué.' },
        { t: 'Piège de contrôle', x: 'Un petit support collant et une phéromone, et l’on sait si des mâles circulent encore. Dans un studio, un seul emplacement bien choisi suffit. Ce suivi ne remplace ni le tri ni le traitement.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que nos clients du Kremlin-Bicêtre peuvent attendre de notre société de désinsectisation',
      items: [
        { t: 'Un tri raisonnable', x: 'Nous vous disons quoi garder. Jeter tout le contenu d’un placard n’est utile ni au budget ni au résultat.' },
        { t: 'Deux espèces cherchées d’office', x: 'Quand cuisine et penderie se partagent une pièce, l’inspection porte sur les deux, même si une seule est visible.' },
        { t: 'Des horaires compatibles', x: 'Matin, soir, samedi ou dimanche, au même tarif : c’est utile quand on travaille en horaires décalés.' },
        { t: 'Un prix annoncé tôt', x: 'La première pièce est traitée dès 120 € TTC. Tout supplément éventuel est écrit au devis avant le rendez-vous.' },
        { t: 'Un technicien Certibiocide', x: 'Il choisit la méthode, règle les quantités et vous explique les délais à respecter dans un logement occupé.' },
        { t: 'Une visite sans publicité', x: 'Sur demande, le véhicule est banalisé. Vos voisins de palier n’ont pas à connaître le motif du passage.' },
      ],
    },
    attente: {
      titre: 'En attendant le rendez-vous au Kremlin-Bicêtre : agir sans tout retourner',
      faire: [
        'Séparer **denrées** et **textiles** s’ils partagent un même rangement.',
        'Enfermer les paquets douteux dans **deux sacs**, puis les jeter hors du logement.',
        'Ouvrir la **valise**, le coffre du canapé et le dessous du lit.',
        'Conserver **un insecte** dans une petite boîte pour l’identification.',
        'Prévenir vos **colocataires**, pour que tout le monde trie en même temps.',
      ],
      eviter: [
        'Vaporiser une **bombe** dans une pièce où l’on dort.',
        'Empiler les affaires triées **devant les plinthes** à traiter.',
        'Porter le sac infesté au **local commun** sans l’avoir noué.',
        'Mettre un lainage troué au congélateur **pour une seule nuit**.',
        'Acheter de nouvelles **provisions en volume** avant la fin du contrôle.',
      ],
      note: 'Pas de papillon, mais des petites larves poilues dans un pull ? L’[article consacré à l’anthrène](/blog/anthrenes-origine-traitement) décrit un autre insecte et un autre traitement.',
    },
    tarifsIntro: 'Une petite surface ne veut pas toujours dire un petit problème : deux espèces, un tapis précieux ou un mur de rangements modifient le devis. Pour le Kremlin-Bicêtre, nous donnons le prix à partir de vos photos, avant de bloquer un créneau.',
    garantie: {
      titre: 'Après le traitement au Kremlin-Bicêtre : une garantie d’un an, même en cas de voisinage compliqué',
      paras: [
        'Dans un immeuble, un papillon peut toujours entrer. C’est pourquoi nous vous demandons de distinguer deux situations : un adulte seul, de passage, ou des **larves et des fils de soie** qui signalent un foyer. Le premier se note, le second se photographie et se signale sans attendre.',
        'Notre garantie couvre **un an**. Si un foyer se maintient dans la zone traitée, nous revenons si besoin, en reprenant le contrôle par matière. Si tout indique une source extérieure, le compte rendu le précise et vous aide à saisir le bailleur ou le syndic.',
      ],
    },
    pros: {
      titre: 'Hôtels, restaurants, boutiques du Kremlin-Bicêtre : des réserves étroites à protéger des mites',
      intro: 'Une arrière-boutique compacte se remplit vite et se vide rarement en entier. C’est là que nous concentrons la recherche. Pour un suivi régulier, voyez notre [offre aux professionnels](/professionnels).',
      items: [
        { t: 'Restaurants et cuisines de quartier', x: 'Nous passons en revue épices, farines et riz, puis les fissures du mobilier. Le texte européen sur l’hygiène alimentaire, n° 852/2004, impose des moyens de lutte contre les nuisibles : votre attestation en garde la trace.' },
        { t: 'Hébergement et location meublée', x: 'Couvertures de laine, oreillers en plumes, moquette : la lingerie et les chambres se contrôlent pendant une inoccupation. Nous adaptons la méthode au délai avant la prochaine arrivée.' },
        { t: 'Prêt-à-porter, retouche et seconde main', x: 'Tout lot entrant devrait passer par une zone à part, le temps d’un examen. Nous traitons la réserve, les cabines et le bas des portants, hors ouverture au public.' },
        { t: 'Gardiens et gestionnaires d’immeuble', x: 'Quand plusieurs occupants signalent des papillons, un relevé logement par logement oriente vers le bon foyer. Le devis porte alors sur les appartements concernés et les locaux partagés.' },
      ],
    },
    prevention: {
      titre: 'Petits logements : cinq règles de rangement contre les mites',
      items: [
        { t: 'Une zone, une matière', x: 'Grains et farines d’un côté, laines et plumes de l’autre. En cas d’alerte, vous saurez quel rangement ouvrir.' },
        { t: 'Des boîtes qui s’empilent', x: 'Rigides et hermétiques, elles gagnent de la place et privent les larves d’accès. Le pot remplace le sachet dès l’ouverture.' },
        { t: 'Une valise jamais oubliée', x: 'Inscrivez son contenu sur une étiquette, lavez ce qui y entre, et rouvrez-la au cours de la saison.' },
        { t: 'Un tapis que l’on soulève', x: 'L’aspirateur doit passer sur les bords et l’envers. Dans une petite pièce, déplacer un seul meuble suffit parfois à y accéder.' },
        { t: 'Un départ, un placard vidé', x: 'Avant une longue absence, terminez ou donnez les produits secs entamés qui sont sains, et jetez les autres.' },
      ],
    },
    urgence: {
      titre: 'Besoin d’une réponse en urgence au Kremlin-Bicêtre (94270) pour des mites ?',
      paras: [
        'Vous rendez les clés dans quelques jours, des larves tombent sur le plan de travail, ou un manteau de famille est en train d’être mangé : ces **urgences** méritent un conseil immédiat. Nous répondons 7 jours sur 7, et le week-end n’entraîne aucune majoration.',
        'Composez le **07 68 07 72 19** ou écrivez sur WhatsApp en joignant une image. L’**exterminateur** vous dit quoi isoler dans la place dont vous disposez, vous annonce le tarif et organise son trajet vers le Kremlin-Bicêtre.',
      ],
    },
    mairieNote: 'Des mites dans un studio ou une maison ne concernent pas directement la **mairie du Kremlin-Bicêtre**. Le premier contact est votre **propriétaire**, votre **bailleur** ou votre **syndic**. Pour un logement insalubre dont les insectes gagnent l’immeuble, le service d’hygiène peut être alerté par écrit.',
  },
}

export default fiche
