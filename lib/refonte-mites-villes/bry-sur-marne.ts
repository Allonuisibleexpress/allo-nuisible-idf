// Mites à Bry-sur-Marne (25/12/2026). Angle : la photo. Ce qu’un cliché révèle, ce qu’il cache, comment le prendre, puis ce que seule la visite montre, dans la ville du diorama en trompe-l’œil, de l’INA et des studios.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/bry-sur-marne.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94015', 'Bry-sur-Marne')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une aile en gros plan, un col à contre-jour, un angle de plafond : trois clichés pris au téléphone en disent déjà long sur vos mites. À Bry-sur-Marne, ville d’images et de studios, nous partons de vos photos pour nommer l’insecte et chiffrer le traitement. Ce qui reste hors cadre, nous venons le chercher sur place.',
  societe: {
    titre: 'Société de désinsectisation à Bry-sur-Marne (94360) : d’abord l’image, ensuite l’enquête',
    paras: [
      'L’église de Bry abrite depuis 1842 un **diorama en trompe-l’œil**, et la commune accueille l’**INA** ainsi que de grands studios de tournage. On sait donc ici qu’une image peut éclairer comme elle peut tromper. Une mite prise de loin n’est qu’une tache beige ; la même, nette et de dos, montre des ailes en deux teintes ou un corps doré uni, et la suite du travail en dépend.',
      'Deux ailes, deux métiers. La **mite alimentaire** se développe dans les produits secs de la cuisine ; la **mite des vêtements** laisse ses larves manger la laine, la soie, la fourrure ou les plumes. Avant tout traitement, notre **société de désinsectisation** regarde votre photo, vous répond en clair et vous dit quelle pièce mettre au centre de l’attention. Aucun produit n’est choisi avant cette étape.',
      'Bry-sur-Marne rassemble **18 503 habitants** sur **3,34 km²** (Insee), avec plus d’un tiers de maisons parmi les logements. Nos techniciens **Certibiocide** viennent de **Saint-Maurice**, 7j/7. Quand le cliché montre autre chose qu’une mite, nous le disons aussi : une larve hérissée de poils renvoie vers les [anthrènes à Bry-sur-Marne](/anthrenes/bry-sur-marne), une bête plate et rapide vers les [cafards à Bry-sur-Marne](/cafards/bry-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '35,3 %', texte: 'des logements bryards étaient des maisons individuelles en 2020 : combles, sous-sol et garage s’ajoutent alors à la liste des lieux à photographier.', source: wiki('Bry-sur-Marne', 'logement, îles, coteaux, histoire') },
    { valeur: '5 546 par km²', texte: 'c’est la densité de Bry-sur-Marne, 18 503 habitants pour 3,34 km² : maisons et immeubles y sont proches les uns des autres.', source: GEO },
    { valeur: '12 à 14 mm', texte: 'la longueur de la larve de mite alimentaire à maturité : assez pour être nette sur une photo de téléphone prise de près.', source: WIKI_PLODIA },
    { valeur: '7 à 10 mm', texte: 'la taille de la mite des vêtements adulte : posez une règle ou une pièce de monnaie à côté, l’échelle nous aide à conclure.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Bry-sur-Marne : ce qu’il faut cadrer selon votre adresse',
    intro: 'Des quais aux hauteurs, le bâti change en quelques rues. Nous ne demandons donc pas les mêmes images à tout le monde : voici, secteur par secteur, l’angle de vue qui nous renseigne le mieux.',
    zones: [
      {
        nom: 'Le vieux village, la Grande Rue et la place Daguerre',
        texte: 'Au pied de l’église, le bâti ancien mêle logements, **cours**, caves et boutiques. La photo utile, ici, est celle du **contact** : plancher contre mur, étagère contre pierre, armoire contre cloison. C’est dans ces jonctions que la soie s’accroche. Pour un commerce de bouche, ajoutez une vue de la réserve et une autre du dessous des rayonnages. Nous voyons d’emblée si la visite doit se prévoir avec un escabeau, une lampe rasante ou les deux.',
        photo: photoVille('bry-sur-marne', 'grande-rue.jpg', 'La Grande Rue commerçante du vieux Bry-sur-Marne', 'La **Grande Rue** : dans un bâti ancien, cadrez les jonctions, là où les larves filent leur soie.', 'Aridd', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Bry-sur-Marne_grande_rue.jpg'),
      },
      {
        nom: 'Les quais Adrien-Mentienne et Louis-Ferber',
        texte: 'Face à la **Marne**, les maisons des quais ont un jardin et, pour certaines, un sous-sol. Les mites ne viennent pas de l’eau : elles profitent de ce que l’on dépose dans la maison. Un plaid de laine laissé dans un coffre, un coussin de plumes, un sac de graines pour les oiseaux, voilà les sujets à prendre en photo. Couvercle ouvert, éclairage de côté, puis un détail du fond : une poussière claire et des fils se distinguent bien mieux ainsi qu’au flash.',
        photo: photoVille('bry-sur-marne', 'quai-adrien-mentienne-marne.jpg', 'Maisons du quai Adrien-Mentienne en bord de Marne à Bry-sur-Marne', 'Le **quai Adrien-Mentienne** : plaids, coussins de plumes et graines du sous-sol méritent leur propre photo.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_Adrien_Mentienne_-_Bry-sur-Marne_(FR94)_-_2021-10-04_-_1.jpg'),
      },
      {
        nom: 'Les îles et leurs maisons entre deux bras',
        texte: 'La commune compte deux îles, l’**île d’Amour** et l’**île du Moulin**. Un logement ouvert seulement par moments est un cas à part : quand personne ne passe, un tapis de laine reste immobile dans l’ombre et un placard garde ses fonds de paquets. Si vous disposez d’un tel lieu, photographiez-le **en arrivant**, avant d’aérer et de ranger. Un insecte mort sur un rebord, une traînée de grains sous un tapis raconteront ce qui s’est passé en votre absence.',
        photo: photoVille('bry-sur-marne', 'ile-du-moulin.jpg', 'Berges et jardins de l’île du Moulin à Bry-sur-Marne', 'L’**île du Moulin** : dans une maison restée fermée, les premières photos se prennent avant le ménage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Moulin_-_Bry-sur-Marne_(FR94)_-_2021-03-25_-_1.jpg'),
      },
      {
        nom: 'Les coteaux, les Coudrais et les anciens lotissements',
        texte: 'Le domaine seigneurial, qui couvrait les deux tiers de la commune, a été **loti dès 1859** ; La Pépinière, le parc du château et la Garenne ont suivi. Il en reste des quartiers de **pavillons**, avec des combles et des recoins sous rampant. Le sujet à cadrer se trouve en hauteur : malle, vieille couverture, **nid d’oiseau** vide contre une lucarne. Les plumes d’un nid nourrissent la mite des vêtements, et un cliché pris depuis la trappe évite parfois une longue recherche dans la penderie.',
        photo: photoVille('bry-sur-marne', 'rue-des-coudrais.jpg', 'Toits de tuiles et haies mitoyennes rue des Coudrais à Bry-sur-Marne', 'La **rue des Coudrais** : dans un pavillon, une photo des combles complète celle de la penderie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Coudrais_-_Bry-sur-Marne_(FR94)_-_2022-02-13_-_1.jpg'),
      },
      {
        nom: 'Les hauts de Bry, les studios et les établissements de santé',
        texte: 'Sur le plateau, l’**INA** et les **studios** (treize hectares, huit plateaux) voisinent avec des résidences proches du **RER A** ; la ville compte aussi l’hôpital **Saint-Camille**. Dans un appartement, le cliché décisif est celui du haut de placard et de l’angle du plafond. Dans une activité qui garde des costumes, des tentures ou du linge, nous préférons une vue d’ensemble du portant, puis une image par matière. Le devis se construit sur cette série, et la visite se fait hors des heures de travail.',
        photo: photoVille('bry-sur-marne', 'hopital-saint-camille.jpg', 'Façade de l’hôpital Saint-Camille à Bry-sur-Marne', 'L’**hôpital Saint-Camille** : dans un établissement, linge et réserves alimentaires se contrôlent séparément.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4pital_Saint_Camille_-_Bry-sur-Marne_(FR94)_-_2022-03-17_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Bry-sur-Marne : quatre images à comparer avec la vôtre',
    intro: 'Ouvrez votre photo sur un écran et placez-la près des nôtres. Ne vous fiez pas à la teinte générale, que l’éclairage déforme : cherchez une **limite entre deux couleurs**, un reflet, un fil de soie, un grain.',
    items: [
      {
        nom: 'Vue de dos : la mite alimentaire',
        texte: 'De dos et ailes repliées, la **pyrale des fruits secs** ne ressemble à aucune autre : le haut est **gris clair**, le bas tire sur le **cuivre**. De profil, le contraste s’efface, d’où les erreurs. Elle se pose sur un mur, un carrelage ou une porte de placard. Prenez-la à bonne distance pour ne pas la faire partir, puis recadrez : la netteté compte plus que la taille.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** vue de dos : c’est l’angle qui permet de la nommer avec certitude.' },
      },
      {
        nom: 'Gros plan : l’insecte mort',
        texte: 'Un spécimen mort ne bouge pas, c’est le modèle idéal. Déposez-le sur une feuille blanche, près d’une fenêtre, sans l’écraser. Même usées, les ailes gardent leur moitié sombre. Prenez ensuite l’endroit exact où il se trouvait, car la mite alimentaire a peut-être quitté son paquet comme **larve** pour se transformer plus loin, dans une fissure ou contre le plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : posée sur du papier blanc, elle livre encore ses deux couleurs.' },
      },
      {
        nom: 'Lumière rasante : la mite des vêtements',
        texte: 'Difficile à saisir, car elle **fuit la lumière** : le téléphone s’allume, elle a déjà gagné un pli. Orientez une lampe de côté et photographiez la zone entière plutôt que de la poursuivre. On reconnaît un petit papillon étroit, **doré** d’un bout à l’autre. L’adulte ne mange pas ; sa présence veut dire que des larves, **blanc crème**, sont ou ont été au travail tout près.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un reflet doré, aucune tache, et un goût prononcé pour l’ombre.' },
      },
      {
        nom: 'À contre-jour : les trous dans la laine',
        texte: 'Tendez le tricot devant une fenêtre : les trous et les zones amincies apparaissent d’un seul coup. Prenez ensuite l’envers du **col** et les coutures, où se logent les **tubes ou plaques de soie** et des crottes **de la couleur du tissu**. Un accroc net, isolé, sans aucune de ces traces, a sans doute une autre cause, et nous vous le dirons.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts sur un tissu clair** : l’envers et les coutures parlent davantage que l’endroit.' },
      },
    ],
  },
  local: {
    titre: 'Ce que la photo ne montre pas : les mites hors champ à Bry-sur-Marne',
    paras: [
      'Un cliché fige l’insecte **visible**, celui qui compte le moins. Le papillon de cuisine a fini sa croissance ; il ne mange plus vos provisions. L’important se trouve dans le paquet qu’il a quitté, avec des œufs qui éclosent en **2 à 14 jours**. Tuer tout ce qui vole n’éteint rien, rappelle l’université du Kentucky : il faut découvrir l’aliment infesté et s’en séparer.',
      'Le deuxième angle mort est la **matière**. À l’écran, une décoration en épis paraît innocente, un fauteuil semble intact. En réalité, le bouquet sec peut nourrir des mites alimentaires, et le dessous du siège, garni de plumes ou couvert de laine, des mites des vêtements. Quand nous demandons « qu’y a-t-il d’autre dans la pièce ? », ce n’est pas par politesse : la réponse figure rarement sur l’image.',
      'Vient ensuite le **temps**. Une photo ne dit pas depuis quand. Une mite des vêtements met d’**un mois à deux ans** pour accomplir son cycle ; un trou vu aujourd’hui peut dater d’une saison passée. D’autres indices permettent de situer l’activité : larve vivante, soie propre, papillon récent. D’où l’intérêt de garder vos clichés avec leur date plutôt que de les effacer après les avoir envoyés.',
      'Enfin, il y a la maison d’à côté. À Bry, pavillons mitoyens et immeubles se partagent des murs. Une mite alimentaire venue d’une autre cuisine ne laisse aucun paquet infesté chez vous : votre photo est juste, mais la source est ailleurs. Si le tri n’a rien donné et que votre réserve est saine, demandez aux voisins s’ils ont vu les mêmes papillons, image à l’appui.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Bry-sur-Marne (94360) : du téléphone au dernier contrôle',
    etapes: [
      { t: 'Vos images', x: 'Trois vues : l’insecte ou le dégât, l’endroit précis, la pièce entière. Nous donnons un nom à l’espèce et un prix, **à partir de 120 € TTC** pour une cuisine ou une penderie. Une maison complète ou un local d’activité fait l’objet d’un devis gratuit ([tarifs contre les mites](/tarifs/mites)).' },
      { t: 'Nos yeux', x: 'Sur place, la lampe du technicien passe là où le téléphone n’allait pas : dessous d’étagères, trous de taquets, envers des tapis, coutures, combles, garage. Le foyer est délimité avant que le moindre appareil soit branché.' },
      { t: 'Le geste adapté', x: 'Denrées infestées en sac fermé, cocons et fils **aspirés**, supports résistants passés à la **vapeur sèche**, lainages délicats orientés vers le **froid**. Quand l’infestation est dispersée, un insecticide professionnel est déposé dans les fissures, à distance de ce que l’on mange, de ce que l’on porte et du lit.' },
      { t: 'La preuve par comparaison', x: 'Nous vous indiquons quoi photographier de nouveau : le piège à phéromones, l’angle du plafond, le col réparé. La même vue, à quelques semaines d’écart, montre l’évolution. La **garantie 1 an** permet un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Bry-sur-Marne (94360) : cinq photos types et leur lecture',
    cas: [
      { t: 'Photo floue d’un papillon beige sur un mur blanc', x: 'Situation type : impossible de trancher à l’œil. Nous posons alors deux questions, la pièce et l’heure. Cuisine, le soir, vol autour de la lampe : la piste alimentaire domine. Chambre, fuite au ras de la plinthe : nous pensons au textile. Une seconde image, de dos, confirme avant tout devis.' },
      { t: 'Vue plongeante dans un bocal de céréales', x: 'Imaginons des flocons collés entre eux et un voile près du couvercle. Le bocal était fermé, mais les œufs se trouvaient déjà dans le paquet versé. Le contenu se jette, le récipient se lave. Reste à vérifier les produits achetés dans la même période et l’angle du plafond.' },
      { t: 'Gros plan sur le revers d’une veste', x: 'Trois trous, un petit fourreau pâle, des grains assortis au tissu. Dans ce cas d’école, la mite des vêtements ne fait aucun doute. La veste part au nettoyage à sec, et nous examinons ce qui l’entourait : cintres voisins, bas d’armoire, tapis de la chambre.' },
      { t: 'Un costume de scène suspendu dans une réserve', x: 'Supposons une association ou un atelier qui garde des tenues de laine et des chapeaux de feutre. La photo montre un portant serré, rien d’anormal. C’est en écartant les pièces que l’on découvre les plaques de soie. Nous traitons le local, isolons les tenues atteintes et indiquons leur entretien.' },
      { t: 'Une lucarne avec un nid vide', x: 'Le propriétaire d’un pavillon cherche la cause de tapis abîmés à l’étage. Dans cette hypothèse, la réponse est au-dessus de sa tête : des plumes et des larves dans un nid déserté. Le nid est retiré une fois l’absence d’oiseaux vérifiée, les combles sont aspirés, puis la chambre est traitée.' },
    ],
  },
  quiPaie: {
    titre: 'Propriétaire ou locataire à Bry-sur-Marne : la photo datée fait la différence',
    paras: [
      'À Bry, **64,4 %** des habitants étaient propriétaires de leur logement en 2020 (Wikipédia). Pour eux, la question ne se pose pas : ils commandent l’intervention et la règlent. Elle se pose quand le logement est loué, et une image prise au bon moment évite bien des discussions.',
      'Règle générale : des mites apportées par l’alimentation ou les vêtements de l’occupant sont **à sa charge**. Mais le bailleur doit remettre un logement décent, sans infestation d’espèces nuisibles ou parasites (loi du 6 juillet 1989, article 6). Des cocons sous les étagères le jour de l’état des lieux relèvent donc de lui. Photographiez avec la date, joignez les clichés à un courrier, conservez les originaux.',
      'Dans une copropriété, le **syndic** prend en charge ce qui se passe dans les parties communes : combles collectifs, cave commune, local encombré. Cette désinsectisation compte parmi les charges récupérables auprès des locataires. Notre attestation mentionne l’espèce et les pièces traitées. Pour les situations mixtes, lisez [qui paie les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour se débarrasser des mites à Bry-sur-Marne ?', a: 'L’intervention démarre à **120 € TTC** pour une pièce. Si la maison entière est concernée, ou s’il s’agit d’un local professionnel, vos photos servent à établir un devis gratuit. Voir la page [prix du traitement contre les mites](/tarifs/mites).' },
    { q: 'Comment photographier une mite qui bouge sans arrêt ?', a: 'Attendez qu’elle se pose et approchez doucement. Prenez une première image de loin, puis une plus proche. Pour la mite des vêtements, qui se cache dès qu’il y a de la lumière, contentez-vous du dégât et du lieu : ils suffisent dans bien des cas.' },
    { q: 'Ma photo est ratée : pouvez-vous quand même m’aider ?', a: 'Oui. Décrivez la pièce, l’aliment ou le tissu touché, et la façon dont l’insecte se déplace. Nous complétons par quelques questions. S’il reste un doute, le technicien identifie l’espèce à son arrivée, avant tout traitement.' },
    { q: 'Ma maison des coteaux a des combles aménagés : où regarder en premier ?', a: 'Sous les rampants, derrière les portillons bas et autour des lucarnes. Une couverture de laine rangée là, un tapis plié ou un nid vide contre une fenêtre de toit peuvent entretenir des mites des vêtements. Une photo de chaque recoin nous permet de préparer le matériel.' },
    { q: 'Je loue un appartement près du RER A et des larves montent au mur : est-ce la mite des vêtements ?', a: 'Plutôt la mite **alimentaire**. Sa larve abandonne la nourriture une fois rassasiée et grimpe vers le plafond pour tisser son cocon. Celle de la mite des vêtements reste au contact de son textile. Ouvrez donc les placards, pas la penderie.' },
    { q: 'Nous rouvrons une maison sur l’île du Moulin : que vérifier avant de défaire les valises ?', a: 'Les fonds de placard, le dessous des tapis et les couvertures de laine. Photographiez, puis isolez en sac ce qui paraît atteint. Ne rangez pas de linge propre dans une armoire suspecte. Les lits se contrôlent aussi : la [punaise de lit](/punaises-de-lit/bry-sur-marne) est une tout autre affaire.' },
    { q: 'Notre troupe garde des costumes en laine à Bry : comment les protéger ?', a: 'Nettoyez chaque tenue avant de la suspendre et utilisez des housses qui ferment. Espacez les cintres, contrôlez les cols et les ourlets au moment des essayages. Si une tenue est atteinte, isolez-la dans un sac et montrez-nous une photo du reste.' },
    { q: 'Un commerce de la Grande Rue peut-il être traité pendant sa fermeture ?', a: 'Oui, tôt le matin, en soirée ou le dimanche, sans supplément. Envoyez une vue de la réserve et une du sol sous les rayons. Nous vous dirons ce qu’il faut déplacer avant notre arrivée.' },
    { q: 'La Marne attire-t-elle les mites dans les maisons des quais ?', a: 'Rien ne permet de le dire. Ces insectes dépendent de ce que contient la maison : produits secs pour l’une, laine et plumes pour l’autre. Une réserve de graines au sous-sol explique mieux des papillons que la proximité de la rivière.' },
    { q: 'Que chercher sur l’étiquette d’un vêtement troué ?', a: 'La fibre. Laine, cachemire, soie, plumes ou cuir : la mite est possible. Synthétique pur ou coton : cherchez une autre cause. Regardez ensuite le symbole de lavage, car il décide entre machine à chaud, nettoyage à sec et froid.' },
    { q: 'La mite alimentaire et la mite des vêtements se ressemblent-elles vraiment ?', a: 'En photo de loin, oui. De près, non : ailes grises et cuivrées d’un côté, robe entièrement dorée de l’autre. Leur comportement diffère aussi devant une lampe. Le comparatif complet est dans [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Puis-je consommer un paquet resté fermé à côté d’un paquet infesté ?', a: 'Ouvrez-le et regardez à la lumière du jour, en remuant le contenu. Ni fil, ni grumeau, ni larve : transvasez en bocal et consommez-le rapidement. Au moindre doute, jetez. Les conserves et les récipients vraiment étanches ne posent pas de problème.' },
    { q: 'Quels aliments faut-il photographier et trier en priorité ?', a: 'Les farines grossières, la semoule, les fruits secs, le chocolat, le lait en poudre, les croquettes, les graines pour oiseaux. Ajoutez les légumes secs, le thé et les épices. Notre article sur les [mites de la cuisine](/blog/mites-alimentaires-cuisine) passe ces produits en revue.' },
    { q: 'Un piège plein de papillons veut-il dire que le problème est réglé ?', a: 'Non, au contraire : il prouve que l’espèce est active. Les phéromones n’attirent que des mâles, et les femelles continuent de pondre hors du piège. C’est un instrument de mesure, à lire dans la durée, après avoir éliminé la source.' },
    { q: 'La vapeur peut-elle abîmer un tapis ancien ?', a: 'Elle le peut si les teintures ou les fibres sont fragiles. Nous examinons l’envers et testons la tenue avant de décider. À défaut, l’aspiration des deux faces et le froid prennent le relais, avec un emballage étanche et au moins deux semaines entre −18 et −20 °C.' },
    { q: 'Faut-il quitter la maison pendant le traitement anti-mites ?', a: 'Pour une aspiration et de la vapeur, il suffit de libérer la pièce. Si un insecticide est utilisé, le technicien vous donne le délai à respecter avant de revenir et d’aérer. Prévenez-nous de la présence d’un bébé, d’une personne fragile ou d’un animal.' },
    { q: 'Le cèdre protège-t-il une armoire de famille ?', a: 'Très imparfaitement : l’université du Kentucky le juge rarement efficace. Un meuble en bois odorant rempli de lainages portés reste une table servie. Le nettoyage avant rangement et une housse fermée font davantage que l’odeur.' },
    { q: 'Les mites transmettent-elles des maladies ou piquent-elles ?', a: 'Elles ne piquent pas, et aucune maladie transmise ne leur est connue. Des réactions allergiques sont possibles avec la mite des vêtements. Pour des boutons inexpliqués, une photo de la peau ne nous permet pas de conclure : consultez un médecin.' },
    { q: 'Intervenez-vous de l’autre côté de la Marne et dans les villes voisines ?', a: 'Oui : [Le Perreux-sur-Marne](/mites/le-perreux-sur-marne), [Champigny-sur-Marne](/mites/champigny-sur-marne), [Villiers-sur-Marne](/mites/villiers-sur-marne), [Noisy-le-Grand](/mites/noisy-le-grand) et [Neuilly-Plaisance](/mites/neuilly-plaisance). La démarche générale est décrite sur notre page [traitement des mites](/services/mites).' },
    { q: 'À qui envoyer mes photos et que se passe-t-il ensuite ?', a: 'Sur WhatsApp, au **07 68 07 72 19**, avec votre rue et une phrase sur ce que vous avez constaté. Un **exterminateur** les regarde, vous dit ce qu’il y voit et vous communique un prix. Vous décidez ensuite, sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Bry-sur-Marne', 'Marne, îles, coteaux, logement, INA et studios'),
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
      titre: 'Mites à Bry-sur-Marne (94360) : la planche-contact en 7 vues',
      points: [
        '**Vue 1, l’aile** : deux couleurs, cuisine ; dorée unie, penderie.',
        '**Vue 2, le lieu** : l’insecte se trouve parfois loin de son foyer.',
        '**Vue 3, la source** : un aliment sec, un lainage, un tapis, un nid.',
        '**Le prix** : dès 120 € TTC la pièce, devis gratuit pour le reste ([voir les tarifs](/tarifs/mites)).',
        '**Le traitement** : aspiration, vapeur sèche, froid ou insecticide dans les fissures.',
        '**La protection** : rien sur les aliments, les habits ou les draps.',
        '**L’après** : pièges de contrôle, garantie 1 an, **urgence** prise 7j/7.',
      ],
    },
    barometre: 'Les tailles et durées annoncées ici se vérifient : chaque source est publique et citée au bas de la page. Pour comprendre l’histoire d’un pull troué, voyez [d’où viennent les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous préférez comparer seul avant d’écrire ? L’outil [identifier un nuisible](/identifier-nuisible) aligne des photos de référence, dont celles des deux mites et de l’anthrène.',
    methodes: {
      titre: 'Quel traitement anti-mites pour ce que montre votre photo ?',
      intro: 'À chaque image sa réponse. Voici comment nous passons d’un indice à un traitement, sachant que la visite peut corriger la première idée.',
      items: [
        { t: 'Des fils et des cocons : l’aspiration', x: 'Ce qui se voit et s’accroche s’enlève mécaniquement. Buse fine dans les rainures, brosse sur le tapis, puis sac fermé et évacué. C’est la première étape de toute élimination.' },
        { t: 'Un mur, une étagère, un tapis robuste : la vapeur sèche', x: 'La chaleur atteint œufs et larves dans la fibre ou la fente, sans rien déposer. Elle s’arrête où le jet s’arrête : il faut donc passer partout, lentement.' },
        { t: 'Une soie, un cachemire, une fourrure : le froid', x: 'Lorsque ni la machine ni la vapeur ne conviennent, le congélateur prend le relais. La pièce est emballée hermétiquement et y reste au moins deux semaines.' },
        { t: 'Des larves dispersées : l’insecticide localisé', x: 'Si plusieurs zones sont actives, un technicien Certibiocide traite les fissures et l’arrière des meubles. La nourriture, les tissus portés et les matelas n’en reçoivent jamais.' },
        { t: 'Plus rien à voir : le piège de contrôle', x: 'Une plaque à phéromones prolonge le regard après notre départ. Peu ou pas de captures d’une semaine sur l’autre, c’est le cliché final que nous attendons.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir une société de désinsectisation à Bry-sur-Marne : ce que vous obtenez de nous',
      items: [
        { t: 'Une réponse argumentée', x: 'Nous disons à quel détail nous reconnaissons l’espèce. Vous pouvez vérifier sur votre propre image.' },
        { t: 'Un prix sans surprise', x: 'Fondé sur vos clichés et annoncé avant la visite, identique le samedi soir et le mercredi matin.' },
        { t: 'Un regard sur tout le logement', x: 'Des quais aux hauteurs, nous contrôlons aussi ce que vous n’avez pas pensé à photographier : combles, garage, envers des meubles.' },
        { t: 'Un traitement proportionné', x: 'Un caisson de cuisine ne justifie pas de traiter toute la maison. Quand la chaleur ou le froid suffisent, aucun insecticide n’est appliqué.' },
        { t: 'De la réserve', x: 'Vos images servent au diagnostic. Si vous le souhaitez, nous venons avec un véhicule sans marquage.' },
        { t: 'Un dossier utilisable', x: 'Attestation d’intervention, consignes par pièce et garantie 1 an : de quoi répondre à un bailleur, à un syndic ou à un contrôle.' },
      ],
    },
    attente: {
      titre: 'Avant le rendez-vous à Bry-sur-Marne : le reportage à faire chez vous',
      faire: [
        'Prendre l’insecte **de dos**, avec une pièce de monnaie pour l’échelle.',
        'Photographier le **plafond** au-dessus des placards.',
        'Montrer l’**envers** du tapis et des cols.',
        'Garder la **date** de chaque image.',
        'Fermer en **sac** les denrées ou lainages déjà photographiés.',
      ],
      eviter: [
        'Effacer les **traces** avant d’avoir déclenché.',
        'Secouer un lainage atteint **au-dessus du lit**.',
        'Pulvériser un **aérosol** sur un vêtement ou une étagère à provisions.',
        'Suspendre une pièce **douteuse** contre des pièces saines.',
        'Jeter le **paquet infesté** sans en avoir noté le contenu.',
      ],
      note: 'Votre gros plan montre une larve velue, sans soie autour ? Consultez notre article [anthrènes : origine et traitement](/blog/anthrenes-origine-traitement) : ce n’est pas une mite.',
    },
    tarifsIntro: 'À Bry-sur-Marne, trois photos permettent dans bien des cas d’annoncer le prix d’un traitement contre les mites. Le nombre de pièces, la présence de combles et la nature des textiles le font varier ; un logement entier passe toujours par un devis.',
    garantie: {
      titre: 'Garantie anti-mites d’un an : comparez l’avant et l’après',
      paras: [
        'Reprenez les mêmes vues qu’au départ : le même angle de plafond, la même étagère, le même revers. Si aucune trace nouvelle n’apparaît, le traitement a porté. Un papillon attardé peut encore naître d’un cocon invisible ; notez-le, sans vous alarmer.',
        'Une larve vivante, une soie récente ou une série de captures dans le piège justifient en revanche un message. Nous comparons les images, revenons si besoin et reprenons la recherche là où elle s’était arrêtée. La garantie court **un an** à compter du passage et suppose des denrées closes et des lainages nettoyés avant rangement.',
      ],
    },
    pros: {
      titre: 'Mites dans une activité à Bry-sur-Marne : plateaux, commerces, santé, accueil',
      intro: 'Audiovisuel, soins, commerces de centre-ville : chacun garde ses propres matières. L’intervention est établie sur devis et donne lieu à un document écrit. Nos autres prestations sont sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Costumes, décors et tentures', x: 'Laine, feutre, velours de soie, plumes : inspection des portants et des malles, isolement des pièces, traitement du local en dehors des périodes d’activité.' },
        { t: 'Établissements de soins et résidences', x: 'Réserves alimentaires d’un côté, couvertures et tapis de l’autre : nous contrôlons les deux circuits, avec une attestation pour vos registres.' },
        { t: 'Restaurants et commerces de bouche', x: 'Farines, noix, chocolat, thé : tri des références, traitement des fentes, pièges témoins. Un professionnel doit maîtriser les organismes nuisibles (règlement (CE) n° 852/2004).' },
        { t: 'Agences, syndics et bailleurs', x: 'Un logement vide se contrôle entre deux occupants, photos à l’appui. Les clichés d’avant et d’après restent dans le dossier.' },
      ],
    },
    prevention: {
      titre: 'Garder une image nette : prévenir le retour des mites à Bry',
      items: [
        { t: 'Des bocaux transparents', x: 'On voit le contenu, donc on repère un fil ou un grumeau d’un coup d’œil. Le couvercle doit fermer sur un joint.' },
        { t: 'Un placard que l’on voit jusqu’au fond', x: 'Moins de rangées, moins de cachettes. Si le mur du fond n’est pas visible, une partie de la réserve échappe à tout contrôle.' },
        { t: 'Des lainages lavés, puis enfermés', x: 'La transpiration attire les larves. Lavage à chaud quand l’étiquette le permet, nettoyage à sec sinon, puis housse hermétique.' },
        { t: 'Une lampe sous les meubles', x: 'Canapé, buffet, lit : éclairez les bords du tapis avant d’aspirer. Les larves préfèrent la partie que personne ne foule.' },
        { t: 'Un œil sur les objets qui arrivent', x: 'Un fauteuil d’occasion, une fourrure reçue, un bouquet sec : examinez-les dehors, à la lumière du jour, avant de leur trouver une place.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Bry-sur-Marne (94360) : une photo, une réponse',
      paras: [
        'Un tournage qui dépend d’un costume, une cuisine professionnelle à rouvrir, un manteau de famille découvert percé, des chenilles dans le lait en poudre d’un enfant : ces **urgences** passent en tête de nos échanges. Soir, week-end ou jour férié, le tarif reste le même.',
        'Envoyez le cliché au **07 68 07 72 19** sur WhatsApp, ou appelez. L’**exterminateur de mites** vous dit ce qu’il faut mettre sous sac tout de suite, puis propose un créneau à Bry-sur-Marne.',
      ],
    },
    mairieNote: 'La **mairie de Bry-sur-Marne** ne traite pas les mites des logements privés. Adressez-vous à votre **propriétaire** ou à votre **syndic**, photos datées en pièce jointe. Le service communal d’hygiène peut être sollicité lorsqu’un bâtiment délaissé ou un logement insalubre gêne tout le voisinage.',
  },
}

export default fiche
