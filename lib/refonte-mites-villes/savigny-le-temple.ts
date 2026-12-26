// Mites à Savigny-le-Temple (25/12/2026). Angle : plusieurs centres. La ville nouvelle a longtemps eu plusieurs centres avant qu’un seul domine ; une infestation a elle aussi un foyer principal et des foyers secondaires, à classer avant de traiter.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/savigny-le-temple.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77445', 'Savigny-le-Temple')
const INSEE = { label: 'Insee, dossier complet, Savigny-le-Temple (77445) : logements depuis 1968 et statut d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77445' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Savigny-le-Temple a grandi autour de plusieurs centres, avant qu’un seul prenne le dessus. Une infestation de mites s’organise de la même manière : un foyer principal, et des foyers secondaires que l’on découvre trop tard. Nous les cherchons tous, nous les classons, puis nous les traitons dans le bon ordre.',
  societe: {
    titre: 'Société de désinsectisation à Savigny-le-Temple (77176) : un foyer principal, et les autres',
    paras: [
      'On trouve un paquet de farine plein de toiles, on le jette, on se croit tranquille. Trois semaines passent et les papillons reviennent. Ce paquet était bien un foyer, mais pas le seul. Avant d’annoncer que tout est réglé, notre **société de désinsectisation** dresse la liste complète : le foyer qui produit le gros des insectes, puis ceux qui se sont formés autour, un sachet voisin, une boîte de thé, un fond de croquettes.',
      'La même logique vaut pour la laine. Un tapis fait office de capitale, et un châle, un bonnet, une paire de gants en deviennent les annexes. L’espèce diffère, puisque la **mite des vêtements** ignore la farine et que la **mite alimentaire** ignore la laine, mais la démarche reste identique. Savigny compte **31 148 habitants** (Insee) et des logements presque également répartis entre maisons (**50,9 %**) et appartements (**48,1 %**) : assez de place, dans les deux cas, pour plusieurs foyers.',
      'La Francilienne nous conduit de Saint-Maurice jusqu’à vous en semaine comme le week-end. Les techniciens détiennent le **Certibiocide** et savent dire quand le problème porte un autre nom. Une bête qui saute sur les chevilles renvoie à la page [puces à Savigny-le-Temple](/puces/savigny-le-temple) ; une allergie à la poussière de matelas, à la page [acariens à Savigny-le-Temple](/acariens/savigny-le-temple).',
    ],
  },
  chiffres: [
    { valeur: '323 → 11 209', texte: 'logements entre 1968 et 2023. Un parc jeune n’empêche pas les mites : elles arrivent dans les paquets et les cartons, pas dans les murs.', source: INSEE },
    { valeur: '59,8 %', texte: 'des ménages sont propriétaires. Ils choisissent seuls leur entreprise, et inspectent aussi garage, jardin et combles.', source: INSEE },
    { valeur: '2 à 14 jours', texte: 'suffisent aux œufs de la mite alimentaire pour éclore : un foyer secondaire peut naître en moins de deux semaines.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'environ : c’est la chaleur idéale pour une larve de mite des vêtements. Un placard près d’une source de chaleur devient vite un centre.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Savigny-le-Temple : où se forme le foyer principal, quartier par quartier',
    intro: 'La commune réunit **sept quartiers**, et plusieurs d’entre eux possèdent leur petit centre de vie. Le logement change de l’un à l’autre, et avec lui l’endroit où l’infestation installe sa capitale.',
    zones: [
      {
        nom: 'Le Centre-Ville et la gare',
        texte: 'Mairie, commerces, gare du **RER D**, immeubles : tout converge ici, et l’appartement domine. Le foyer principal se trouve d’ordinaire dans le meuble à provisions ; les secondaires se cachent à portée de main, dans la boîte de biscuits du salon ou le tiroir à tisanes. Quand une cuisine et un séjour ne font qu’une pièce, il faut contrôler les deux du même élan. Les cocons, eux, se cherchent dans les hauteurs communes.',
        photo: photoVille('savigny-le-temple', 'residence-centre.jpg', 'Immeuble de briques roses à balcons arrondis, bordé de petits jardins, dans le centre de Savigny-le-Temple', 'Une **résidence du centre** : dans une cuisine ouverte, un second foyer de mites peut se former côté salon.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Avenuejeanjaures.jpg'),
      },
      {
        nom: 'Plessis-le-Roi, des Arcades à Sciences et Techniques',
        texte: 'Maisons et petits immeubles s’y partageaient le terrain presque à égalité dans les années 1990, selon Wikipédia. Même configuration, donc, pour les foyers : l’un peut être chez vous, l’autre chez le voisin mitoyen. Si vos provisions sont saines et que des papillons bicolores persistent, posez la question de l’autre côté du mur. Deux foyers traités à des dates éloignées peuvent se relancer l’un l’autre ; mieux vaut un traitement commun, le même jour.',
        photo: photoVille('savigny-le-temple', 'sciences-techniques.jpg', 'Petites résidences pastel aux toits d’ardoise autour d’un rond-point planté, à Savigny-le-Temple', 'Le quartier **Sciences et Techniques** : entre logements mitoyens, deux foyers de mites se traitent en même temps.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Quartier_sctech.jpg'),
      },
      {
        nom: 'Les Cités-Unies et la Grange du Bois',
        texte: 'Quartiers bâtis avec la ville nouvelle, entre maisons et résidences. On y emménage avec des cartons, et chaque carton peut porter un foyer tout prêt : couverture de laine stockée chez un parent, réserve de riz, chapeau de feutre. Le centre de l’infestation n’est alors pas une pièce, mais **un chargement**. Déballez-le près d’une fenêtre, et n’installez dans l’armoire que ce que vous avez regardé des deux côtés.',
        photo: photoVille('savigny-le-temple', 'cites-unies-chantier.jpg', 'Avenue récente, résidence à balcons et grues aux Cités-Unies, à Savigny-le-Temple', 'Les **Cités-Unies**, photographiées en plein chantier : un logement tout neuf reçoit ses mites par les cartons du déménagement.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9s-unies_SLT.jpg'),
      },
      {
        nom: 'Le Bourg et ses anciennes fermes',
        texte: 'La ferme du **Couleuvrain**, la distillerie, les murs de pierre rappellent le village d’avant 1970. Dans une bâtisse ancienne, les foyers se dispersent : un nid vide sous une rive de toit, une selle de cuir dans la remise, un tapis au grenier. Aucun ne saute aux yeux depuis la chambre où les pulls se trouent. La visite commence donc par les dépendances et finit par la penderie, avant tout traitement.',
        photo: photoVille('savigny-le-temple', 'ecomusee.jpg', 'Ferme du Couleuvrain, logis de pierre et granges autour d’une cour, à Savigny-le-Temple', 'La **ferme du Couleuvrain** : remise, grenier et rive de toit peuvent abriter chacun un foyer de mites des vêtements.', 'Yannis A.', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ecomus%C3%A9e.jpg'),
      },
      {
        nom: 'Plessis-la-Forêt, Noisement et les lisières',
        texte: 'La maison individuelle y domine, non loin des bois et des terres cultivées. Le foyer principal se plaît au **garage** : sac de graines, croquettes, noix, avec un point secondaire dans la cuisine, là où l’on prélève chaque jour une portion. Vider la gamelle ou la mangeoire ne touche que l’annexe. Le grand sac doit partir le premier, puis on nettoie la pièce et l’on termine par la cuisine.',
        photo: photoVille('savigny-le-temple', 'avenue-haies-pavillons.jpg', 'Pavillons à l’abri de hautes haies, le long d’une avenue engazonnée de Savigny-le-Temple', 'Des **pavillons saviniens** : le grand sac du garage est le foyer principal, la gamelle de la cuisine n’est qu’une annexe.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:AvCDG_SLT.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Savigny-le-Temple : quatre images pour reconnaître le bon foyer',
    intro: 'Chaque espèce installe ses foyers dans un seul type de matière, et le traitement suit cette frontière. Une fois l’insecte nommé, la moitié des cachettes de la maison peut être rayée de la liste.',
    items: [
      {
        nom: 'Mite alimentaire vivante : foyers dans le sec',
        texte: 'Ses ailes se partagent entre un gris clair, près du corps, et un cuivre marqué au bout. Sa présence concentre la recherche sur le **garde-manger et ses annexes**. Avec 100 à 300 œufs déposés par une même femelle, un paquet devient un centre, et les voisins mal fermés des succursales.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** posée, ailes grises puis cuivrées : tous ses foyers sont dans des denrées sèches.' },
      },
      {
        nom: 'Mite alimentaire morte : un indice d’ancienneté',
        texte: 'Un seul cadavre ne dit pas grand-chose. Cinq ou six, répartis entre un luminaire, un rebord et le fond d’un placard, annoncent un foyer **installé depuis longtemps** et sans doute dédoublé. Comptez-les par endroit avant de les aspirer : la pièce la plus fournie passe en tête de liste.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : leur nombre par pièce aide à classer les foyers.' },
      },
      {
        nom: 'Mite des vêtements : foyers dans l’animal',
        texte: 'Dorée des pieds à la tête, **un centimètre au plus**, elle fuit la lampe. Laine, soie, plumes, fourrure, feutre, cuir : la liste est courte et permet de vérifier vite. L’adulte ne prend plus aucun repas ; ses 40 à 50 œufs suffisent à fonder un nouveau foyer dans l’étagère d’en dessous.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : ses foyers se limitent aux matières d’origine animale.' },
      },
      {
        nom: 'Le dégât : la densité désigne le centre',
        texte: 'Étalez les lainages et cherchez celui où tout se cumule : trous rapprochés, **soie en plaques**, crottes de la même teinte. C’est le foyer principal. Les pièces percées une seule fois, à l’encolure ou au poignet, sont des annexes récentes. Des mues poilues sans aucun fil désignent l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine très atteint** : trous serrés et crottes accumulées marquent le foyer principal.' },
      },
    ],
  },
  local: {
    titre: 'Comment un foyer unique en devient plusieurs dans un logement savinien',
    paras: [
      'Cela commence par **un seul point**. Un sachet de fruits secs acheté déjà porteur d’œufs, ou une écharpe qui a séjourné ailleurs. Pendant quelques semaines, rien ne dépasse. Les larves mangent sur place, à l’abri, et le logement paraît sain. C’est le meilleur moment pour agir, et celui où personne n’a de raison de le faire.',
      'Puis la **première génération** se disperse. Les larves de cuisine quittent l’aliment, tissent leurs cocons dans les angles et sous les étagères. Les papillons qui en sortent cherchent où pondre : semoule, chocolat, épices, lait en poudre, tout ce qui n’est pas hermétique convient. Chaque paquet mal refermé devient un candidat. Dans une pièce chaude, un tour complet peut tenir en 25 jours, et la carte se complique vite.',
      'Côté textile, l’expansion est **lente et muette**. Un cycle dure d’un mois à deux ans, si bien que des trous découverts aujourd’hui peuvent venir d’un œuf pondu bien avant. La larve passe d’un pull à celui qu’il touche, d’un tapis à l’édredon posé dessus. Dans une maison familiale, une même matière peut se trouver dans quatre pièces différentes, et l’on en oublie toujours une. Un quart des Saviniens environ a moins de 15 ans (Insee) : pensez aussi aux doudous de laine et aux déguisements en fourrure rangés en haut de l’armoire.',
      'Enfin, on traite **dans le désordre**. Le foyer que l’on voit n’est pas forcément le plus actif ; c’est seulement le plus visible. Supprimer d’abord une annexe donne l’impression que tout s’arrange, alors que le centre continue d’en créer d’autres. Voilà pourquoi nous préférons une inspection complète, puis un seul traitement ordonné, à trois traitements espacés, chacun dans une pièce différente.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Savigny-le-Temple (77176) : du centre vers les annexes',
    etapes: [
      { t: 'Recenser', x: 'Au téléphone ou par WhatsApp, vous listez les pièces où vous avez vu quelque chose. Nous identifions l’espèce et chiffrons le travail : **120 € TTC** pour commencer, si une pièce est touchée ; au-delà, maison entière ou local professionnel, un devis gratuit ([prix du traitement](/tarifs/mites)).' },
      { t: 'Classer', x: 'Sur place, chaque foyer reçoit un rang selon le nombre de larves, de toiles et de cocons. Le technicien contrôle aussi les endroits que vous n’aviez pas cités, garage, buanderie, combles.' },
      { t: 'Traiter du plus gros au plus petit', x: 'La source majeure est évacuée d’abord. Suivent l’**aspiration** des parois et des fissures, la **vapeur sèche** sur les étagères et les tissus d’ameublement solides, le **froid** pour les pièces de garde-robe fragiles. Un **insecticide** localisé complète si les larves ont colonisé les rainures. Aucun produit ne va sur la nourriture, les habits ou les draps.' },
      { t: 'Contrôler chaque point', x: 'Un **piège à phéromones** par zone traitée montre laquelle capte encore des mâles. Vous recevez une fiche de consignes, une attestation si nécessaire, et la **garantie 1 an** s’étend à tous les foyers trouvés.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Savigny-le-Temple (77176) : cinq cartes de foyers types',
    cas: [
      { t: 'Un centre et trois succursales', x: 'Situation type : un paquet de polenta infesté, puis le cacao, les noisettes et une tisane. Tout tient dans le même meuble. Le contenu est trié en une fois, les trous de taquets aspirés, les étagères passées à la vapeur. Rien n’est rangé avant que l’ensemble soit sec et contrôlé.' },
      { t: 'Deux centres sans rapport', x: 'Imaginons des vers dans le riz et des trous dans une veste de laine, la même semaine. On croit à une invasion générale. Ce sont deux espèces et deux foyers indépendants, donc deux traitements menés lors du même rendez-vous, l’un au placard, l’autre au dressing.' },
      { t: 'Le centre au garage, l’annexe en cuisine', x: 'Dans ce scénario de pavillon, la gamelle du chien est vidée chaque soir, mais le sac de croquettes trône près de la chaudière. Il part en premier, dans un emballage fermé. Le sol, les plinthes et les étagères du garage sont traités, puis la cuisine reçoit un simple contrôle.' },
      { t: 'Le carton de déménagement', x: 'Supposons un couple installé depuis un mois dans une résidence récente. Des mites dorées sortent d’une pile de cartons non ouverts. Le foyer est une couverture de famille. Elle rejoint le froid ou le pressing, les cartons s’en vont, et la chambre se traite presque vide.' },
      { t: 'La réserve à plusieurs rayons', x: 'Prenons une épicerie fictive : la farine est touchée, les fruits secs aussi, le rayon pour animaux peut-être. On classe les lots, on isole les pires, on inspecte rayon par rayon. Le traitement des joints se fait magasin fermé, et des pièges numérotés permettent de comparer ensuite.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Savigny-le-Temple : à chaque foyer son payeur',
    paras: [
      'Quand tous les foyers se trouvent dans vos affaires, la réponse ne fait pas débat : **l’occupant** prend en charge le traitement. Provisions, animaux, tapis, garde-robe lui appartiennent. Un propriétaire occupant se trouve toujours dans ce cas, et près de six ménages saviniens sur dix le sont.',
      'Quand le foyer principal existait à la signature du bail, la responsabilité remonte au **bailleur**. La loi du 6 juillet 1989, en son article 6, lui impose un logement indemne de nuisibles et de parasites, et les critères de décence résumés par service-public.fr vont dans le même sens. Le locataire a intérêt à écrire dès les premiers jours, avant d’avoir rempli les placards.',
      'Quand un foyer se situe dans les communs ou chez un voisin, plusieurs acteurs se parlent : gestionnaire, **syndic**, occupants. Le coût d’une désinsectisation des parties communes fait partie de ceux que le propriétaire peut récupérer sur les charges. Notre page [nuisibles : qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) vous aide à trancher selon l’origine de l’insecte.',
    ],
  },
  faq: [
    { q: 'Le prix augmente-t-il avec le nombre de foyers de mites ?', a: 'Oui, dans une certaine mesure. À Savigny-le-Temple, une cuisine ou une penderie seule se traite à partir de **120 € TTC**. Si les foyers occupent plusieurs pièces, nous établissons un devis gratuit et global ([voir les tarifs](/tarifs/mites)).' },
    { q: 'Comment reconnaître le foyer principal ?', a: 'C’est l’endroit où se cumulent larves, toiles, crottes et cocons. Une denrée collée en blocs, un tapis râpé sur toute une bordure en sont de bons exemples. Un papillon posé sur un mur, lui, n’indique aucun foyer à lui seul.' },
    { q: 'J’habite une construction récente : comment des mites ont-elles pu arriver ?', a: 'Avec ce que vous y avez apporté. Aucun bâtiment n’en est protégé par son âge. Un sac de semoule, un canapé d’occasion, une couette en plumes suffisent. Contrôlez les affaires arrivées en dernier avant de suspecter les gaines.' },
    { q: 'Les champs autour de Savigny envoient-ils des mites dans les maisons ?', a: 'Rien ne permet de le soutenir. La mite de cuisine vit de denrées stockées, et vos placards lui en offrent davantage que la plaine. En revanche, des épis ou des bouquets séchés cueillis et gardés au salon peuvent la nourrir.' },
    { q: 'Je loue près de la gare et l’appartement était déjà infesté : quel recours ?', a: 'Écrivez à votre propriétaire en joignant des photos datées et l’état des lieux. Il doit remettre un logement sans infestation. Évitez de tout jeter avant sa réponse : gardez une denrée ou une image comme preuve, dans un sachet fermé.' },
    { q: 'Notre famille a des doudous et des plaids de laine : comment les assainir ?', a: 'Au lavage chaud si l’étiquette le permet. Sinon, un séjour au congélateur entre −18 et −20 °C, en sac étanche, pendant quinze jours au moins. Aucun insecticide ne doit toucher un objet qu’un enfant porte à la bouche.' },
    { q: 'Ma maison du Bourg possède une grange : l’inspectez-vous ?', a: 'Oui, si l’accès est sûr. Harnais de cuir, couvertures, tapis roulés et nids inoccupés y sont vérifiés. Un foyer trouvé là explique parfois des années de lainages troués dans l’habitation.' },
    { q: 'Mon voisin mitoyen a aussi des papillons : traitez-vous les deux logements ?', a: 'C’est même la meilleure solution. Deux visites organisées le même jour évitent qu’un foyer regarnisse l’autre. Chacun reçoit son devis et son attestation. Si vous êtes locataires, passez par le bailleur commun.' },
    { q: 'Combien de foyers trouve-t-on dans une cuisine ?', a: 'Cela va d’un seul à cinq ou six, selon l’ancienneté et le nombre de paquets ouverts. L’université du Kentucky établit ce lien : plus il y a d’insectes, plus l’histoire est longue. D’où l’intérêt de contrôler toutes les denrées sèches, sans exception.' },
    { q: 'Quels aliments ne faut-il pas oublier ?', a: 'Lait en poudre, chocolat pâtissier, thé, café, épices, légumes secs, pâtes et croquettes. On pense à la farine et l’on passe à côté du reste. Les conserves et les bouteilles, elles, ne risquent rien.' },
    { q: 'Se débarrasser des mites oblige-t-il à vider tous les placards ?', a: 'Tous ceux de la pièce touchée, oui, sinon un foyer secondaire peut échapper au tri. Pour les autres pièces, un contrôle des denrées ou des lainages suffit. Nous pouvons vous guider par téléphone la veille du rendez-vous.' },
    { q: 'Mon tapis est en polypropylène : peut-il abriter un foyer ?', a: 'La fibre synthétique ne nourrit pas les larves. Vérifiez cependant la sous-couche, si elle contient du feutre, et les meubles posés dessus. Les vrais foyers se trouvent dans la laine, la soie, les plumes ou le cuir.' },
    { q: 'La lumière d’une lampe attire-t-elle les mites ?', a: 'Celle de la penderie la fuit. Si un petit papillon tourne autour de votre plafonnier, regardez plutôt du côté de la cuisine et de ses réserves. Notre article [mite de cuisine ou mite de penderie, les différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous évitera la confusion.' },
    { q: 'Faut-il installer un piège dans chaque pièce ?', a: 'Pour surveiller, c’est utile ; pour éliminer, non. Un piège à phéromones retient des mâles, jamais les femelles prêtes à pondre ni leurs larves. Nous choisissons les emplacements en fonction de la carte des foyers.' },
    { q: 'Le cèdre ou les anciennes boules peuvent-ils tenir un foyer à distance ?', a: 'Pas de façon fiable. Les travaux de l’université du Kentucky décrivent le cèdre comme rarement efficace. Les anciennes boules posent un autre souci : leur paradichlorobenzène est banni des usages biocides européens depuis 2008. Fermez, lavez, contrôlez plutôt.' },
    { q: 'Votre traitement anti-mites convient-il aux personnes sensibles ?', a: 'Dites-nous tout avant la visite : grossesse, asthme, allergies, nourrisson. Aspiration, vapeur et froid passent alors en priorité. Si un insecticide reste nécessaire dans une fissure, nous fixons avec vous le moment et la durée d’absence.' },
    { q: 'Les larves peuvent-elles mordre un bébé pendant la nuit ?', a: 'Non, aucune mite ne pique ni ne mord. Des marques sur la peau demandent une autre enquête, par exemple avec notre page [punaises de lit à Savigny-le-Temple](/punaises-de-lit/savigny-le-temple). La mite des vêtements peut seulement gêner une personne allergique.' },
    { q: 'Au bout de combien de temps peut-on dire que tous les foyers sont éteints ?', a: 'Quand les pièges restent vides et qu’aucune larve ne se montre pendant une durée supérieure à un cycle, soit une cinquantaine de jours dans le cas typique de la mite alimentaire. Pour les lainages, prévoyez une surveillance plus longue.' },
    { q: 'Allez-vous aussi à Lieusaint et à Moissy-Cramayel ?', a: 'Oui, ces deux communes jouxtent Savigny et disposent de leurs propres conseils : [mites à Lieusaint](/mites/lieusaint) et [mites à Moissy-Cramayel](/mites/moissy-cramayel). Pour une autre ville, la page [mites : notre service](/services/mites) donne la marche à suivre.' },
    { q: 'Que faut-il vous envoyer pour gagner du temps ?', a: 'Une photo par foyer supposé, avec le nom de la pièce. Précisez maison ou appartement, présence d’animaux, denrées déjà jetées. WhatsApp et le **07 68 07 72 19** fonctionnent tous les jours, et l’estimation ne coûte rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Savigny-le-Temple', 'sept quartiers, centres, habitat, ville nouvelle de Sénart'),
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
      titre: 'Se débarrasser des mites à Savigny-le-Temple (77176) : la carte en 7 points',
      points: [
        '**Un foyer peut en cacher un autre** : on les cherche tous avant de conclure.',
        '**Dans le sec** pour la mite alimentaire, **dans la fibre animale** pour celle des vêtements.',
        '**Le plus actif d’abord** : larves, toiles et cocons désignent le centre.',
        '**Les annexes ensuite** : boîtes voisines, vêtements au contact, garage, combles.',
        '**Des moyens combinés** : tri, aspiration, vapeur, froid, puis produit localisé au besoin.',
        '**Budget** : à partir de 120 € TTC pour une pièce, devis pour une maison ([tarifs](/tarifs/mites)).',
        '**Urgence** prise au sérieux toute la semaine, et garantie d’un an sur chaque foyer traité.',
      ],
    },
    barometre: 'Les nombres donnés ici se vérifient : organismes, université et encyclopédie sont cités tout en bas. Pour chaque type de foyer, un article dédié : [ceux de la cuisine](/blog/mites-alimentaires-cuisine) et [ceux de la garde-robe](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un foyer sans soie, sans papillon, avec de petits coléoptères ? Ce n’est pas une affaire de mites. Le [guide photo des nuisibles](/identifier-nuisible) vous donnera un nom avant de nous écrire.',
    methodes: {
      titre: 'Élimination des mites à Savigny-le-Temple : quelle méthode pour quel foyer ?',
      intro: 'Un foyer alimentaire se supprime, un foyer textile se soigne quand l’objet a de la valeur : le traitement n’a donc pas le même visage dans les deux cas. Le technicien combine les moyens suivants selon le rang de chacun.',
      items: [
        { t: 'Foyer dans un paquet : l’évacuation', x: 'Il n’y a rien à sauver dans une farine pleine de toiles. Elle part en sac noué, avec les denrées ouvertes qui la touchaient.' },
        { t: 'Foyer dans un meuble : l’aspiration', x: 'Perçages, charnières, dessous de tablette : l’aspirateur extrait les cocons que le nettoyage à l’éponge laisse derrière lui.' },
        { t: 'Foyer dans un tapis ou un siège : la vapeur sèche', x: 'Diffusée lentement, elle atteint la base des fibres. Elle convient aux tissus robustes et ne laisse aucun produit au contact de la peau.' },
        { t: 'Foyer dans un vêtement : le froid', x: 'Pour un cachemire ou une étole, deux semaines entre −18 et −20 °C, sous emballage étanche, remplacent un lavage impossible.' },
        { t: 'Foyers dispersés : l’insecticide de précision', x: 'Lorsque les larves se cachent dans plusieurs fissures, une application professionnelle localisée les atteint. Elle est décidée après inspection, jamais d’office.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation qui compte les foyers : nos engagements à Savigny',
      items: [
        { t: 'Toute la maison, une seule visite', x: 'Nous préférons ouvrir une porte de trop que revenir pour celle que l’on avait laissée fermée.' },
        { t: 'Un ordre de traitement expliqué', x: 'Vous savez quel foyer passe en premier et pour quelle raison.' },
        { t: 'Un devis global', x: 'Le prix couvre le traitement de l’ensemble des points repérés. Il est connu avant le début, soirs et week-ends compris.' },
        { t: 'Des gestes adaptés aux familles', x: 'Jouets, literie et vaisselle sont mis à l’écart, et le produit n’est employé qu’en dernier.' },
        { t: 'La discrétion d’une visite ordinaire', x: 'Une voiture banalisée est possible, sur demande, pour ne pas alimenter les conversations du quartier.' },
        { t: 'Un suivi foyer par foyer', x: 'Si l’un d’eux se rallume dans l’année, la garantie permet de le reprendre sans discuter.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Savigny-le-Temple : dressez votre liste de foyers',
      faire: [
        'Faire le tour des pièces et noter **chaque indice**, même minime.',
        'Isoler le paquet le plus atteint dans un **double sac fermé**.',
        'Vérifier le **sac de croquettes** et les graines du jardin.',
        'Mettre à part, sous emballage, les lainages **très troués**.',
        'Photographier avant de **jeter**, surtout si vous êtes locataire.',
      ],
      eviter: [
        'Croire que le **premier foyer** trouvé est le seul.',
        'Traiter une pièce au **fumigène** en laissant les denrées dedans.',
        'Mélanger au lave-linge textiles **sains et infestés** à basse température.',
        'Regarnir un meuble dont les **trous de fixation** n’ont pas été aspirés.',
        'Laisser un sac infesté **ouvert** sur la terrasse ou au garage.',
      ],
      note: 'Un foyer de larves velues sous la plinthe, avec des mues sèches et aucune toile ? Consultez [origine et traitement des anthrènes](/blog/anthrenes-origine-traitement) : la carte à dresser n’est pas la même.',
    },
    tarifsIntro: 'Le prix à Savigny-le-Temple dépend du nombre de foyers, de leur emplacement et de l’espèce. Un meuble de cuisine et trois pièces de maison ne mobilisent pas le même temps. Nous le calculons sur vos photos, avant de venir.',
    garantie: {
      titre: 'Un foyer se rallume à Savigny-le-Temple ? La garantie de douze mois',
      paras: [
        'Un papillon isolé sort parfois d’un cocon resté dans une fente. Il ne reconstitue un foyer que s’il trouve où pondre. Avec des boîtes closes et des lainages propres, il s’éteint seul.',
        'Si des larves apparaissent dans un endroit déjà traité ou dans une pièce nouvelle, prévenez-nous. Pendant **un an**, nous reprenons la carte, nous vérifions chaque point et nous renouvelons le traitement si besoin. La règle vaut pour la cuisine comme pour les textiles.',
      ],
    },
    pros: {
      titre: 'Commerces, zone d’activité et équipements de Savigny-le-Temple',
      intro: 'À l’est de la voie ferrée s’étend une zone d’usines et de commerces ; en ville, chaque quartier a ses boutiques. Dans une réserve, un foyer oublié entre deux palettes en crée d’autres à chaque livraison.',
      items: [
        { t: 'Commerces alimentaires', x: 'Classement des lots, inspection des rayonnages et des sols, traitement hors denrées, pièges repérés sur un plan de la réserve.' },
        { t: 'Restaurants et cuisines collectives', x: 'La maîtrise des nuisibles relève du règlement (CE) n° 852/2004. Notre attestation indique les points contrôlés et les mesures prises.' },
        { t: 'Entreprises de stockage', x: 'Laine, feutre, plume ou produits secs : inspection par travée, avec isolement immédiat des palettes suspectes.' },
        { t: 'Bailleurs et associations', x: 'Traitement groupé de logements mitoyens, visite des vestiaires et des costumes de scène. Un devis se demande sur la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Empêcher un nouveau foyer de mites à Savigny : cinq réflexes simples',
      items: [
        { t: 'Séparer', x: 'Une boîte hermétique par denrée. Si l’une est touchée, les autres restent hors d’atteinte.' },
        { t: 'Ouvrir les cartons', x: 'Ce qui n’est pas déballé six mois après un emménagement mérite un tri. La laine oubliée fait un foyer parfait.' },
        { t: 'Alterner', x: 'Changez les piles de place, sortez les pulls du dessous, retournez les plaids. L’immobilité profite aux larves.' },
        { t: 'Nettoyer avant de stocker', x: 'Le textile rejoint sa housse lavé et bien sec. La transpiration attire les larves autant que la fibre.' },
        { t: 'Garder dehors ce qui vient du dehors', x: 'Bouquets de blé, nids décoratifs, plumes ramassées en promenade : jolis, mais nourrissants. Mieux vaut s’en passer.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Savigny-le-Temple (77176) : quand les foyers se multiplient',
      paras: [
        'Des vers dans deux placards, des papillons dans la chambre, un trou dans l’uniforme du lendemain : quand tout arrive ensemble, l’**urgence** consiste à remettre de l’ordre. Nous prenons les appels sept jours sur sept, y compris les jours fériés, sans majorer le prix.',
        'Un **exterminateur** vous répond au **07 68 07 72 19**. Il vous aide à désigner le foyer à isoler le premier et vous réserve un passage à Savigny-le-Temple.',
      ],
    },
    mairieNote: 'La **mairie** de Savigny-le-Temple ne se déplace pas pour des mites chez un particulier. Votre **bailleur**, votre **syndic** ou une entreprise répondra selon l’emplacement du foyer. Son service d’hygiène reste compétent pour un logement insalubre ou un local délaissé qui gêne tout le voisinage.',
  },
}

export default fiche
