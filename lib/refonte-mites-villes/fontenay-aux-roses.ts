// Mites à Fontenay-aux-Roses (25/12/2026). Angle : la fourche. Une suite de questions à deux réponses (oui ou non, cuisine ou penderie, vivant ou vide), chacune ouvrant un chemin, dans une ville de coteau et de sentiers.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/fontenay-aux-roses.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92032', 'Fontenay-aux-Roses')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Cuisine ou chambre ? Fil de soie ou pas ? Un papillon ou dix ? À Fontenay-aux-Roses, ville de coteau et de sentiers, une affaire de mites se règle de la même manière : une bifurcation après l’autre, jusqu’au foyer. Cette page pose les questions dans l’ordre, nos techniciens font le reste du chemin.',
  societe: {
    titre: 'Mites à Fontenay-aux-Roses (92260) : quelle question notre société de désinsectisation pose en premier',
    paras: [
      'La voici : **dans quelle pièce l’avez-vous vu ?** Si vous répondez la cuisine, le cellier ou la salle à manger, nous prenons le chemin de la **mite alimentaire**, dont les larves mangent des denrées sèches. Si vous répondez la chambre, le couloir ou le salon au grand tapis, nous prenons celui de la **mite des vêtements**, qui vit de laine, de soie, de plumes et de fourrure. Les deux routes ne se rejoignent pas : aucune des deux espèces ne sait vivre du repas de l’autre.',
      'La deuxième question est plus surprenante : **est-ce bien le papillon qui vous dérange ?** Car il n’est qu’un adulte à la recherche d’un lieu de ponte. Les dégâts viennent des larves. Une **société de désinsectisation** qui se contenterait de supprimer ce qui vole laisserait le problème entier dans son paquet ou dans sa doublure. Voilà pourquoi notre traitement commence toujours par une recherche, jamais par un pulvérisateur.',
      'Viennent ensuite les bifurcations locales. Appartement des Blagis ou maison près du Panorama ? Cave ou grenier ? Locataire ou propriétaire ? Nos techniciens **Certibiocide**, partis de **Saint-Maurice**, posent ces questions au téléphone, sept jours sur sept, y compris en soirée. Et si votre réponse est « il marche, il ne vole pas », la bonne page est peut-être celle des [fourmis à Fontenay-aux-Roses](/fourmis/fontenay-aux-roses).',
    ],
  },
  chiffres: [
    { valeur: '24 070', texte: 'Fontenaisiens réunis sur 2,53 km², soit 9 512 par km² : dans une commune aussi resserrée, la question du voisin se pose vite.', source: GEO },
    { valeur: '16,8 %', texte: 'de maisons et 80,8 % d’appartements en 2018 : une première fourche pour l’enquête, sous-toiture d’un côté, cave et gaine de l’autre.', source: wiki('Fontenay-aux-Roses', 'logement en 2018 : 16,8 % de maisons, 80,8 % d’appartements') },
    { valeur: '12 à 14 mm', texte: 'pour une larve de mite alimentaire arrivée à son terme : assez grande pour être vue au plafond par un œil averti.', source: WIKI_PLODIA },
    { valeur: '2 semaines', texte: 'de congélation au minimum, entre −18 et −20 °C, pour assainir un textile : si vous n’avez que deux jours, choisissez un autre chemin.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Du Panorama aux Blagis : à chaque secteur de Fontenay-aux-Roses, sa question sur les mites',
    intro: 'La ville s’étage sur un coteau, du **Panorama**, son point culminant, jusqu’à l’église des **Blagis**, tout en bas. Elle compte cinq quartiers. Pour cinq lieux, voici la question qui fait gagner du temps, et ce que change chaque réponse.',
    zones: [
      {
        nom: 'Blagis-Gare : le papillon vient-il de chez vous ?',
        texte: 'Au pied du coteau, près du **RER B**, des résidences voisinent avec des maisons. Faites l’essai suivant : tout ce qui se mange à sec passe en bocal fermé. **Si les papillons cessent**, le foyer était dans vos placards et se trouve désormais isolé, prêt à être éliminé. **S’ils persistent**, il reste des cocons déjà formés, une réserve oubliée ou une cuisine voisine. Le technicien départage ces trois pistes en regardant l’angle du plafond, puis l’entrée des gaines.',
        photo: photoVille('fontenay-aux-roses', 'gare-blagis.jpg', 'La gare de Fontenay-aux-Roses entre talus et maisons', 'La **gare**, au bas du coteau : en immeuble, la question du voisin vient après celle de vos propres placards.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Fontenay_Roses_-_Fontenay-aux-Roses_(FR92)_-_2023-08-14_-_1.jpg'),
      },
      {
        nom: 'Les Paradis : allez-vous bientôt déménager ?',
        texte: 'Le quartier fait l’objet d’un projet de **renouvellement urbain**, avec de nouveaux logements annoncés. **Si vous partez**, traitez avant : un carton de couvertures ou de semoule infestées emporterait les mites dans le logement suivant. **Si vous restez**, profitez du tri de vos voisins pour demander au gardien l’état des caves et des locaux communs. Dans les deux cas, une armoire vidée laisse voir ses larves dans les coins, ce qui rend le traitement plus simple.',
        photo: photoVille('fontenay-aux-roses', 'rue-des-paradis.jpg', 'Un long immeuble avec ses rangées de fenêtres et de volets, rue des Paradis à Fontenay-aux-Roses', 'La **rue des Paradis** : avant un changement de logement, on contrôle la laine et les denrées, pas seulement les meubles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Paradis_-_Fontenay-aux-Roses_(FR92)_-_2023-08-14_-_1.jpg'),
      },
      {
        nom: 'La place de l’Église : meuble de famille ou meuble récent ?',
        texte: 'Le vieux centre associe maisons anciennes, petits immeubles et commerces. **Si votre armoire a traversé plusieurs générations**, ses fonds en planches disjointes et ses tiroirs doublés de tissu servent de refuge : nous passons l’embout fin dans chaque joint. **Si le meuble est récent**, regardez plutôt ce qu’il contient. Un châle en soie jamais porté et un chapeau de feutre pèsent davantage dans l’enquête qu’une étagère lisse.',
        photo: photoVille('fontenay-aux-roses', 'place-eglise-carte.jpg', 'Carte postale ancienne de la place de l’Église à Fontenay-aux-Roses', 'La **place de l’Église** autrefois : dans le centre ancien, une armoire de famille a des joints où la larve se cache.', 'Département des Hauts-de-Seine, données ouvertes', 'Licence Ouverte', 'https://commons.wikimedia.org/wiki/File:Carte_postale_-_Fontenay-aux-Roses_-_Place_de_l%27Eglise.jpg'),
      },
      {
        nom: 'La villa des Roses : avez-vous regardé sous le toit ?',
        texte: 'Une petite rue de maisons, des jardins, des appentis. Ici, la fourche est verticale. **En haut**, un nid abandonné et des cartons de laine peuvent entretenir la mite des vêtements. **En bas**, au garage, des croquettes ou des graines pour oiseaux peuvent nourrir la mite alimentaire. Quand les deux espèces volent dans la même maison, nous les traitons comme deux dossiers, avec deux foyers et deux séries de gestes, lors de la même visite.',
        photo: photoVille('fontenay-aux-roses', 'villa-des-roses.jpg', 'La villa des Roses, petite rue de maisons à Fontenay-aux-Roses', 'La **villa des Roses** : dans une maison, on monte au toit pour la laine et on descend au garage pour les graines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Roses_-_Fontenay-aux-Roses_(FR92)_-_2023-08-14_-_1.jpg'),
      },
      {
        nom: 'Le Panorama : depuis combien de temps cela dure-t-il ?',
        texte: 'Tout en haut de la commune, la vue porte loin ; votre mémoire doit en faire autant. **Moins d’un mois**, et vous pouvez soupçonner un achat récent dont le ticket existe encore. **Plusieurs mois**, et l’insecte a déjà bouclé plus d’un cycle, puisqu’une mite alimentaire peut le faire en **25 jours**. **Des années** de petits trous, revenus à chaque automne, orientent vers un tapis, un cellier ou un coffre que plus personne n’ouvre.',
        photo: photoVille('fontenay-aux-roses', 'sentier-du-panorama.jpg', 'Un chemin de terre entre une haie de lauriers et une pelouse arborée sur le site du Panorama', 'Le **sentier du Panorama** : la durée de l’infestation oriente l’enquête autant que le lieu.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Panorama_-_Fontenay-aux-Roses_(FR92)_-_2023-08-14_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle mite avez-vous à Fontenay-aux-Roses ? Un tri en quatre images',
    intro: 'Suivez les images de gauche à droite et arrêtez-vous à la première qui ressemble. Aucune ne convient ? Votre insecte n’est sans doute pas une mite, et nous le nommerons gratuitement à partir d’un cliché envoyé sur WhatsApp.',
    items: [
      {
        nom: 'L’aile a-t-elle deux couleurs ?',
        texte: 'Oui : c’est une **mite alimentaire**, ou pyrale des fruits secs. Près du corps, un gris très pâle ; au bout, un ton cuivré. Vous l’observerez dans la cuisine, posée haut. L’étape suivante n’est pas de la chasser mais de remonter à sa ponte, forte de **cent à trois cents œufs**, au milieu de ce que vous mangez. Non : passez à la troisième image.',
        photo: { ...PH_PYRALE, legende: 'Deux couleurs sur l’aile : c’est la **mite alimentaire**, et la suite se passe dans vos réserves.' },
      },
      {
        nom: 'Est-elle morte depuis longtemps ?',
        texte: 'Un corps sec se lit encore, car les **deux teintes de l’aile** résistent au temps. Seule, sans soie autour, une telle trouvaille peut dater d’une infestation éteinte. Accompagnée de **fils**, de farine en paquets ou d’une larve blanchâtre à rosée en promenade sur le mur, elle prouve au contraire que le foyer fonctionne.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : c’est la présence de soie à côté qui dit si le foyer est encore actif.' },
      },
      {
        nom: 'Est-elle dorée, petite et pressée de fuir ?',
        texte: 'Alors vous tenez la **mite des vêtements**. Entre **7 et 10 mm**, d’une teinte unie qui rappelle la paille, elle redoute la lampe que l’autre recherche. Elle ne se nourrit plus à l’âge adulte. Ses 40 à 50 œufs, eux, sont déjà sur un lainage. Mieux vaut observer d’où elle sort que l’attraper.',
        photo: { ...PH_TINEOLA, legende: 'Petite, unie, dorée : la **mite des vêtements** s’enfuit quand vous écartez les cintres.' },
      },
      {
        nom: 'N’avez-vous que des trous ?',
        texte: 'Cherchez ce qui les entoure. De la **soie** en tube ou en plaque et des grains de la couleur du tissu accusent les larves de mite, qui commencent par les cols, les revers et les coutures. Des peaux velues sans soie accusent l’**anthrène**. Rien du tout, et l’explication est peut-être une ceinture, un sac ou un simple accroc.',
        photo: { ...PH_DEGATS, legende: 'Des **trous dans la laine** : ce sont les traces autour qui désignent le coupable.' },
      },
    ],
  },
  local: {
    titre: 'Les quatre erreurs d’aiguillage qui font durer les mites dans un logement fontenaisien',
    paras: [
      '**Prendre la fenêtre pour la porte d’entrée.** La coulée verte traverse Fontenay-aux-Roses, et l’on peut être tenté d’accuser l’extérieur. Or la mite alimentaire entre d’abord par un paquet : farine complète, semoule, amandes, chocolat, lait en poudre, thé. On ferme les fenêtres tout l’été, on étouffe, et la population grandit derrière le sucre.',
      '**Confondre le lieu où elle vole et celui où elle naît.** Une larve de mite alimentaire repue quitte son repas, traverse la cuisine et monte faire son cocon. Le papillon émerge donc loin du paquet. De même, une mite des vêtements aperçue dans l’entrée peut sortir d’un tapis du salon. Suivre le vol, c’est arriver au bout de l’histoire, alors qu’il faut en lire le début.',
      '**Traiter la vitesse et non la cause.** L’intervalle entre deux vagues dépend de la température. Dans une cuisine chauffée, une génération suit l’autre toute l’année, puisque **20 °C** environ suffisent au papillon. Dans une penderie fraîche, une larve de mite des vêtements peut patienter et ne finir sa croissance qu’au bout de **deux ans**. Une accalmie ne veut donc pas dire que c’est terminé.',
      '**Refaire entrer ce que l’on vient de sortir.** La ville tient une **brocante** en octobre, depuis 1994, et une veste en laine ou une carpette d’occasion peut y changer de main. Rien à redire, à une condition : un lavage chaud, un nettoyage à sec ou un passage au froid avant la première nuit dans l’armoire. Une seule écharpe porteuse suffit à recommencer toute l’histoire.',
    ],
  },
  intervention: {
    titre: 'De la première question au dernier contrôle : le traitement des mites à Fontenay-aux-Roses (92260)',
    etapes: [
      { t: 'Le tri au téléphone', x: 'Cinq ou six questions et deux photos. À la fin de l’échange, vous connaissez l’espèce probable, la partie du logement à garder fermée et le tarif : **dès 120 € TTC** pour une pièce, devis gratuit si plusieurs sont concernées ([voir les prix](/tarifs/mites)).' },
      { t: 'La recherche sur place', x: 'Le technicien vérifie chaque branche : le paquet, le meuble, la pièce d’à côté, la cave ou les combles. Il élimine une piste avant d’ouvrir la suivante, et vous dit à voix haute ce qu’il écarte. Au terme de cette recherche, le foyer est situé.' },
      { t: 'Le choix du moyen', x: 'Le support tolère la chaleur : **vapeur sèche**. Il ne la tolère pas : **froid**. Les larves sont dans une fente : **aspiration**, et **insecticide ciblé** si elle ne suffit pas. L’objet se mange, se porte ou touche la peau la nuit : aucun produit, jamais.' },
      { t: 'La vérification', x: 'Des **pièges à phéromones** donnent la réponse finale. Zéro capture sur la durée, le dossier se ferme. Des captures qui montent, il se rouvre : la **garantie d’un an** prévoit un nouveau passage si besoin. Une attestation vous est remise pour votre bailleur ou votre syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Fontenay-aux-Roses (92260) : cinq cas, cinq bifurcations',
    cas: [
      { t: 'Deux espèces, une seule maison', x: 'Imaginons des papillons bicolores dans la cuisine et une mite dorée dans la chambre du haut. Un seul traitement général raterait les deux. Le technicien ouvre deux enquêtes : le sac de graines au garage pour l’une, le tapis de laine pour l’autre, puis assainit chaque pièce avec les moyens qui lui conviennent.' },
      { t: 'La veste trouvée à la brocante', x: 'Situation type : belle laine, bon prix, suspendue le soir même entre deux manteaux. Quelques mois après, trois vêtements sont percés. La veste part au nettoyage à sec, les voisins de cintre aussi, et nous traitons le fond de la penderie, les rails et la plinthe.' },
      { t: 'La chambre d’étudiant et son placard commun', x: 'Imaginons une cuisine partagée où chacun possède une étagère. Trois occupants jettent tout, le quatrième garde un sachet de lentilles. Les papillons continuent. Dans ce cas type, nous demandons un tri à la même heure pour tous, puis nous traitons les meubles vides.' },
      { t: 'La penderie d’un parent parti en maison de retraite', x: 'Imaginons un appartement fermé plusieurs mois, des manteaux restés en place, un tapis sous le lit. La famille veut garder deux pièces et donner le reste. Nous aidons à séparer ce qui est sain de ce qui ne l’est pas, afin que le don ne fasse pas voyager les larves.' },
      { t: 'Le commerce qui reçoit un sac percé', x: 'Situation type d’une boutique du centre : un sac de farine livré avec des fils blancs dans la couture. Le refuser est la bonne branche ; l’avoir déjà posé en réserve ouvre l’autre. Alors on isole, on contrôle les sacs voisins, on nettoie les étagères et l’on garde une trace de l’intervention.' },
    ],
  },
  quiPaie: {
    titre: 'Traitement des mites à Fontenay-aux-Roses : trois questions pour savoir qui paie',
    paras: [
      '**L’insecte était-il là avant vous ?** Si oui, le bailleur est concerné. L’article 6 de la loi du **6 juillet 1989** l’oblige à fournir un logement sans infestation d’espèces nuisibles ou parasites, et la définition du **logement décent** sur service-public.fr exclut la présence d’animaux nuisibles. Il faut pouvoir le montrer : photos prises à l’entrée, courrier envoyé dans la foulée, réponse conservée.',
      '**Vient-il de vos affaires ou de vos courses ?** Dans ce cas, le traitement du logement vous incombe, que vous soyez locataire ou propriétaire (42,8 % des Fontenaisiens l’étaient en 2018, d’après Wikipédia). Personne ne vous le reprochera : un paquet contaminé se choisit sans le savoir.',
      '**Se trouve-t-il dans une partie commune ?** Cave collective, gaine, comble, local de tri : c’est au **syndic** ou au bailleur social d’agir, et la dépense de désinsectisation entre dans les charges récupérables. Pour un cas moins net, notre article [qui paie contre les nuisibles, en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie) passe en revue les situations mixtes.',
    ],
  },
  faq: [
    { q: 'À Fontenay-aux-Roses, combien faut-il compter pour traiter des mites ?', a: 'Une pièce, qu’elle abrite les provisions ou les vêtements : **à partir de 120 € TTC**. Deux pièces, une maison, un local de travail : devis gratuit sur photos. Le tarif est identique le week-end et le soir. Le détail figure sur la page [prix des traitements contre les mites](/tarifs/mites).' },
    { q: 'Un seul papillon dans ma cuisine : faut-il déjà s’inquiéter ?', a: 'Il faut vérifier. Regardez ses ailes, puis ouvrez farine, fruits secs, céréales et croquettes. Aucune soie, aucun grumeau, aucun autre papillon la semaine suivante : l’alerte est levée. Un deuxième au même endroit change la réponse, car le foyer existe probablement.' },
    { q: 'Je vis en immeuble aux Blagis : les mites peuvent-elles descendre d’un étage ?', a: 'La mite alimentaire peut circuler, par un palier ou une gaine. Celle des vêtements suit surtout les objets. Avant de monter sonner, isolez vos denrées en bocaux et observez deux semaines. Si le flux continue, prévenez le syndic ou le bailleur, qui peut faire contrôler plusieurs logements.' },
    { q: 'Je dois quitter mon logement des Paradis : faut-il traiter les mites avant de partir ?', a: 'Oui, si vous avez vu des mites. Un traitement dans le logement actuel coûte moins d’efforts que deux, un ici et un là-bas. Contrôlez denrées, lainages, tapis et coussins de plumes avant de fermer les cartons, et jetez les fonds de paquets.' },
    { q: 'J’ai acheté un tapis de laine à la brocante d’octobre : que vérifier avant de le poser ?', a: 'L’envers et les quatre bords, sous une lumière forte. Cherchez des plaques de soie, des zones rasées, des grains de la couleur des fils. Si tout est net, un nettoyage reste prudent. Si vous trouvez une trace, laissez le tapis roulé dans un plastique fermé et envoyez-nous une photo.' },
    { q: 'La ville est connue pour ses roses : un bouquet séché peut-il abriter des mites ?', a: 'Des fleurs séchées, oui. L’université du Kentucky cite les décorations végétales sèches parmi les endroits où la mite alimentaire se développe. Un bouquet frais ne pose pas ce problème. Tapotez le bouquet sec sur un papier blanc et regardez ce qui tombe.' },
    { q: 'Ma maison est tout en haut, près du Panorama : le grenier peut-il être en cause ?', a: 'Pour des trous dans la laine, c’est une piste sérieuse. Vieux tapis, vestes oubliées, nid sans occupants : la mite des vêtements dispose là de tout ce qu’elle mange. Pour des papillons de cuisine, en revanche, cherchez plus bas, dans les réserves.' },
    { q: 'La coulée verte passe derrière chez moi : dois-je fermer les fenêtres ?', a: 'Ce n’est pas la priorité. Les insectes des haies et des pelouses ne viennent pas vivre dans la semoule. Gardez vos fenêtres ouvertes si vous le souhaitez, et contrôlez vos paquets. Un papillon inconnu entré par la fenêtre se reconnaît à l’image : envoyez-la-nous.' },
    { q: 'Faut-il commencer par la cuisine ou par la chambre si je vois des mites partout ?', a: 'Par la pièce où vous en voyez **le plus**. Notez pendant trois soirs le nombre de papillons par pièce, et la couleur des ailes. Ces quelques chiffres nous disent s’il y a un foyer ou deux. Notre guide [reconnaître les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) aide à lire la couleur.' },
    { q: 'Pourquoi y a-t-il des cocons au plafond alors que je ne range rien là-haut ?', a: 'La larve de mite alimentaire y monte exprès. Une fois nourrie, elle abandonne le paquet et cherche un angle, entre le mur et le plafond, pour filer sa soie. Retirer ces cocons aide, mais si le paquet reste en place, d’autres larves suivront le même trajet.' },
    { q: 'Mon thé et mes épices peuvent-ils être infestés ?', a: 'Oui. Thé, café, cacao et épices figurent parmi les denrées de la mite alimentaire, à côté des farines et des fruits secs. On les oublie parce qu’ils se gardent longtemps. Ouvrez chaque boîte, remuez, regardez sous le couvercle : c’est là que la soie s’accroche.' },
    { q: 'Un aliment infesté peut-il être tamisé et gardé ?', a: 'Nous le déconseillons. Le tamis retire des larves, il ne retire ni tous les œufs ni les crottes. Jetez le produit dans un sac fermé, lavez le récipient, séchez-le bien. Les paquets voisins encore clos se vérifient un par un avant d’être remis.' },
    { q: 'Mes vêtements en coton sont-ils menacés ?', a: 'La mite des vêtements recherche des matières animales : laine, soie, fourrure, plumes, feutre, cuir. Un drap ou une chemise de coton n’est pas son menu. Regardez plutôt les mélanges, les doublures et les cols de laine rangés dans la même armoire.' },
    { q: 'Lavage, pressing ou congélateur : lequel choisir pour un pull atteint ?', a: 'L’étiquette décide. Elle permet la machine chaude : lavez. Elle l’interdit mais autorise le nettoyage à sec : pressing. Elle interdit les deux : congélation en sac étanche, **deux semaines au moins** entre −18 et −20 °C. Dans les trois cas, aspirez l’étagère avant d’y remettre le pull.' },
    { q: 'Est-ce une bonne idée de vaporiser un produit sur mes manteaux ?', a: 'Non. L’université du Kentucky déconseille les insecticides sur les habits comme sur la literie, et nos techniciens ne le font pas. Le produit professionnel, quand il est retenu, va dans une fente ou derrière une plinthe. Les manteaux, eux, se lavent, se nettoient à sec ou se refroidissent.' },
    { q: 'J’ai un nourrisson : le traitement est-il compatible ?', a: 'Dites-le-nous dès l’appel. Aspiration et vapeur sèche peuvent être privilégiées dans sa chambre et dans la cuisine. Si une application d’insecticide est nécessaire ailleurs, elle se limite aux fentes, et le technicien vous indique quand réutiliser la pièce.' },
    { q: 'Les boules de nos grands-parents sont-elles encore autorisées ?', a: 'Celles au paradichlorobenzène, non : cette substance est interdite comme biocide dans l’Union européenne depuis **2008**. Et l’odeur d’un placard n’a jamais remplacé la recherche du foyer. Si vous en trouvez en vidant un meuble, ne les réutilisez pas.' },
    { q: 'Combien de fois devrez-vous venir ?', a: 'Une visite peut suffire pour un foyer limité et bien situé. Un nouveau passage s’organise si besoin, quand des cocons étaient inaccessibles par exemple. Le devis précise ce que couvre le traitement, et un retour des insectes dans l’année relève de la garantie.' },
    { q: 'Quelles communes proches de Fontenay-aux-Roses desservez-vous contre les mites ?', a: 'Celles qui la touchent, d’abord : [Bagneux](/mites/bagneux), [Châtillon](/mites/chatillon), [Clamart](/mites/clamart), [Le Plessis-Robinson](/mites/le-plessis-robinson) et [Sceaux](/mites/sceaux). Puis toutes celles de notre page [traitement des mites en Île-de-France](/services/mites).' },
    { q: 'Que dois-je avoir sous la main avant de vous appeler ?', a: 'Une photo de l’insecte ou du dégât, le nom de la pièce, la date du premier papillon. Ajoutez votre étage et la présence d’animaux. Avec cela, un **exterminateur** peut déjà vous orienter au **07 68 07 72 19** ou sur WhatsApp, et le devis ne coûte rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Fontenay-aux-Roses', 'quartiers, coteau, coulée verte, logement, brocante'),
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
      titre: 'Que faire contre les mites à Fontenay-aux-Roses (92260) ? Le parcours en 7 embranchements',
      points: [
        '**Cuisine ou chambre ?** La pièce désigne l’espèce dans un premier temps.',
        '**Aile à deux couleurs ou dorée ?** La photo confirme.',
        '**Soie ou pas de soie ?** Avec : des larves de mite. Sans : peut-être un anthrène.',
        '**Paquet, tapis ou nid ?** Tant que la source est là, l’élimination n’est pas faite.',
        '**Une pièce ou plusieurs ?** Dès 120 € TTC pour une, devis gratuit pour plusieurs ([tarifs](/tarifs/mites)).',
        '**Urgence ou rendez-vous ?** Les deux se prennent sept jours sur sept, au même prix.',
        '**Encore des mites après ?** La garantie d’un an couvre le retour des insectes.',
      ],
    },
    barometre: 'Chaque valeur citée ici se vérifie dans les sources du bas de page. Si votre réponse à la première question était « la cuisine », continuez avec [mites alimentaires, comment elles s’installent](/blog/mites-alimentaires-cuisine). Si c’était « la chambre », lisez [l’origine des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Votre insecte ne prend aucun des deux chemins ? Notre page [identifier un nuisible](/identifier-nuisible) en propose d’autres, photos à l’appui.',
    methodes: {
      titre: 'Vapeur sèche ou froid ? Aspirateur ou insecticide ? Comment nous tranchons',
      intro: 'Aucune méthode n’est meilleure dans l’absolu. Trois critères décident : la matière, la profondeur du foyer, les personnes qui vivent là.',
      items: [
        { t: 'Si la larve est accessible : l’aspiration', x: 'Le chemin le plus court. Dans un angle de plafond, sur l’envers d’un tapis, au fond d’un tiroir, on retire l’insecte à tous ses stades sans rien ajouter dans la pièce.' },
        { t: 'Si le support aime la chaleur : la vapeur sèche', x: 'Étagères, joints, sommiers de canapé, moquettes : la chaleur touche ce que la brosse ne décolle pas. Le passage est lent, la surface ressort à peine humide.' },
        { t: 'Si la matière est délicate : le froid', x: 'Fourrure, soie peinte, chapeau de feutre. On emballe hermétiquement, on compte au minimum deux semaines, on laisse revenir à température avant d’ouvrir.' },
        { t: 'Si le foyer est profond : l’insecticide ciblé', x: 'Derrière un meuble maçonné ou dans une plinthe fixe, un produit professionnel prend le relais. Application par un titulaire du Certibiocide, meuble vide, zone délimitée.' },
        { t: 'Si l’on veut une preuve : le piège', x: 'La phéromone n’attire que des mâles. On ne lui demande pas de faire le travail, seulement de dire s’il est fini.' },
      ],
    },
    pourquoi: {
      titre: 'Appeler ou attendre ? Six arguments pour une société de désinsectisation à Fontenay-aux-Roses',
      items: [
        { t: 'La bonne branche tout de suite', x: 'Une erreur d’espèce coûte des semaines. Une photo examinée par un technicien l’évite.' },
        { t: 'Un tarif avant la décision', x: 'Vous comparez, vous réfléchissez, vous acceptez ou non. Le devis reste gratuit.' },
        { t: 'Tous les moyens dans le véhicule', x: 'Vapeur, matériel d’aspiration, produits professionnels, pièges : le traitement se choisit devant le foyer.' },
        { t: 'Des réponses honnêtes', x: 'Un pull trop rongé, une infestation éteinte, un simple accroc : nous le disons aussi.' },
        { t: 'Des horaires qui s’adaptent', x: 'Avant le travail, après le dîner, le dimanche : le tarif ne bouge pas.' },
        { t: 'Une porte qui reste ouverte', x: 'Pendant un an, un signe de retour déclenche un contrôle et, si besoin, un nouveau traitement.' },
      ],
    },
    attente: {
      titre: 'Que faire, et ne pas faire, en attendant le technicien à Fontenay-aux-Roses ?',
      faire: [
        'Répondre par écrit à trois questions : **où, quand, combien**.',
        'Mettre en **bocal** tout ce qui est sain et sec.',
        'Laisser le **paquet suspect** fermé dans un sac, à part.',
        'Coincer un papillon sous un **verre** pour le photographier.',
        'Prévenir si un **bébé**, un animal ou une personne allergique vit là.',
      ],
      eviter: [
        'Changer les lainages de **pièce** pour les protéger.',
        'Utiliser une **bombe** avant d’avoir identifié l’insecte.',
        'Aspirer un cocon et laisser le **sac** dans le placard.',
        'Racheter de la **farine** dès le premier soir.',
        'Arrêter les recherches au **premier** paquet trouvé.',
      ],
      note: 'Un doute entre mite et anthrène ? La présence de soie tranche. Notre article sur [l’anthrène des tapis et des lainages](/blog/anthrenes-origine-traitement) montre ses larves velues de près.',
    },
    tarifsIntro: 'Combien de pièces, quelle espèce, quels objets à sauver ? Ces trois réponses fixent le prix d’un traitement à Fontenay-aux-Roses. Vous les donnez au téléphone, nous vous répondons par un devis.',
    garantie: {
      titre: 'Les mites sont revenues à Fontenay-aux-Roses : garantie ou nouvelle entrée ?',
      paras: [
        'La question mérite d’être posée calmement. **Un adulte seul**, peu après le traitement, provient sans doute d’un cocon ancien : laissez le piège faire son décompte. **Plusieurs larves au même endroit qu’avant** montrent qu’une partie du foyer a survécu, et la garantie s’applique sans discussion.',
        '**Un nouveau paquet infesté**, un tapis d’occasion posé la veille : c’est une autre porte. Appelez tout de même. Durant **les douze mois** qui suivent l’intervention, nous préférons regarder une photo de trop qu’une photo trop tard, et revenir si besoin. Gardez seulement les denrées fermées et les lainages lavés.',
      ],
    },
    pros: {
      titre: 'Vous êtes commerçant, gérant ou bailleur à Fontenay-aux-Roses ? Les mites côté métier',
      intro: 'Le dossier change selon ce que vous stockez. Choisissez votre ligne, puis appelez-nous pour un devis : la visite se cale hors de vos heures de service.',
      items: [
        { t: 'Vous stockez de la nourriture', x: 'Lots contrôlés à l’arrivée, rayonnages démontés, fentes assainies. Le règlement (CE) n° 852/2004 vous demande des moyens contre les nuisibles, et notre compte rendu les documente.' },
        { t: 'Vous logez des étudiants ou des seniors', x: 'Cuisines communes, chambres meublées, lingeries : un contrôle entre deux occupants évite que l’insecte change de locataire en même temps que les clés.' },
        { t: 'Vous vendez ou réparez du textile', x: 'La laine en attente de retouche dort sur une étagère. Un bac fermé par client et un œil sur les coutures limitent la propagation ; nous traitons les fonds d’atelier.' },
        { t: 'Vous gérez un immeuble', x: 'Quand trois appartements signalent des papillons, le palier est devenu un passage. Nous visitons les logements concernés et les locaux communs dans la même tournée.' },
      ],
    },
    prevention: {
      titre: 'Cinq questions à se poser chaque saison pour rester débarrassé des mites',
      items: [
        { t: 'Qu’ai-je ouvert et non terminé ?', x: 'Un fond de semoule de l’an passé vaut moins cher que l’invasion qu’il prépare. On le finit ou on le jette.' },
        { t: 'Qu’ai-je rangé sans le laver ?', x: 'Une seule soirée portée suffit à laisser de la sueur au col. Le lainage passe par l’eau ou le pressing avant l’armoire.' },
        { t: 'Que n’ai-je pas déplacé ?', x: 'Tapis sous le lit, plaid sur le fauteuil du bureau : on les soulève, on aspire dessous, on les retourne.' },
        { t: 'Qu’ai-je fait entrer ?', x: 'Achat au poids, trouvaille de brocante, colis d’un proche : un regard à la lumière avant de ranger.' },
        { t: 'Que se passe-t-il au-dessus ?', x: 'Un nid vide sous les tuiles s’enlève une fois la saison des oiseaux passée. Les plumes ne nourriront personne.' },
      ],
    },
    urgence: {
      titre: 'Mites à Fontenay-aux-Roses (92260) : est-ce une urgence ?',
      paras: [
        'Oui, si des larves se promènent dans l’alimentation d’un bébé, si une cuisine professionnelle doit ouvrir, si une pièce de laine irremplaçable est attaquée, ou si vous rendez votre logement. Dans ces cas, nous classons l’appel en **urgence** et cherchons le premier passage possible, dimanche compris, sans supplément.',
        'Non, si un papillon solitaire tourne autour de la lampe. Appelez malgré tout le **07 68 07 72 19** ou écrivez sur WhatsApp : notre **exterminateur** vous dira quoi vérifier, et vous déciderez ensuite s’il faut aller plus loin.',
      ],
    },
    mairieNote: 'Faut-il prévenir la **mairie** de Fontenay-aux-Roses ? Pas pour une cuisine ou une penderie privée, qui concernent l’occupant, le **bailleur** ou le **syndic**. Le service d’hygiène peut en revanche être saisi lorsqu’un logement insalubre devient une source d’insectes pour les autres.',
  },
}

export default fiche
