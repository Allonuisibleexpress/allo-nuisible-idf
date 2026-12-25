// Mites à Bagneux (25/12/2026). Angle : le carnet. Noter, dater, étiqueter, numéroter, dans une ville qui numérote et répertorie tous ses arbres.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/bagneux.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92007', 'Bagneux')
const VILLE = wiki('Bagneux (Hauts-de-Seine)', 'logement, espaces verts, transports, projets d’aménagement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Mardi soir, un papillon près du four. Jeudi, deux. Samedi, une chenille au plafond. Trois lignes dans un carnet, et l’on sait déjà où chercher. À Bagneux, où chaque arbre de la ville porte un numéro, nous abordons les mites avec la même méthode : relever, dater, étiqueter, puis traiter au bon endroit.',
  societe: {
    titre: 'Société de désinsectisation à Bagneux (92220) : vos notes, notre enquête sur les mites',
    paras: [
      'Une infestation de mites se raconte mal de mémoire. On dit « depuis un moment », « un peu partout », « surtout le soir ». Notés au fur et à mesure, les mêmes faits deviennent précis : telle pièce, telle heure, tel nombre. Notre **société de désinsectisation** s’appuie sur ces relevés pour remonter au foyer. Si vous n’avez rien écrit, ce n’est pas grave : nous reconstituons la chronologie avec vous au téléphone.',
      'La première ligne du carnet nomme l’insecte. **Mite alimentaire** si l’aile a deux couleurs et si la scène se passe en cuisine ; **mite des vêtements** si le papillon est doré et s’échappe d’une étoffe. La première vit de farine, de graines, de fruits secs ou de cacao, la seconde de laine, de soie, de plumes, de fourrure, de feutre et de cuir. Une photo jointe au message remplace une longue description.',
      'Bagneux réunit **44 572 habitants** sur **4,18 km²** (Insee), du vieux bourg aux grands ensembles du nord et du sud. Nos techniciens **Certibiocide** y viennent depuis Saint-Maurice, sept jours sur sept, sans supplément le soir ni le dimanche. Si votre carnet parle de colonnes de petites bêtes sur le carrelage, tournez plutôt la page vers nos conseils sur les [fourmis à Bagneux](/fourmis/bagneux).',
    ],
  },
  chiffres: [
    { valeur: '90,1 %', texte: 'des logements balnéolais étaient des appartements en 2020 (Wikipédia) : noter la pièce et le côté du mur aide à distinguer votre foyer de celui d’à côté.', source: VILLE },
    { valeur: '44 572', texte: 'habitants sur 4,18 km², soit 10 653 au km² : à cette densité, un relevé par logement vaut mieux qu’une rumeur d’escalier.', source: GEO },
    { valeur: '30 à 300 jours', texte: 'l’écart possible pour un cycle de mite alimentaire : sans dates, impossible de savoir si l’on voit la première génération ou la troisième.', source: WIKI_EN_PLODIA },
    { valeur: '4 jours', texte: 'au congélateur à −18 °C pour un petit sac de graines suspect : inscrivez la date d’entrée et la date de sortie sur l’étiquette.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Bagneux : cinq secteurs, cinq pages de carnet à remplir',
    intro: 'Le vieux bourg, les cités, les rues de maisons et les immeubles récents près du métro ne posent pas les mêmes questions. Pour chacun, voici les trois ou quatre lignes qui nous seront les plus utiles.',
    zones: [
      {
        nom: 'Le vieux Bagneux, autour de la maison Richelieu',
        texte: 'Église **Saint-Hermeland**, **maison Richelieu**, place Dampierre : le centre ancien garde des maisons de bourg, des murs de pierre et des cours. Notez ici ce qui touche au bâti : une armoire encastrée, un plancher ancien, un grenier, un nid sous la toiture. Les larves de la mite des vêtements peuvent partir d’un **nid d’oiseau abandonné**. Ajoutez la date à laquelle vous avez vu ou entendu des oiseaux pour la dernière fois.',
        photo: photoVille('bagneux', 'maison-richelieu.jpg', 'La maison de Richelieu et la place pavée du vieux Bagneux', 'La **maison Richelieu**, au cœur du vieux Bagneux : dans une maison ancienne, notez grenier, nids et placards muraux avant de chercher les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_Richelieu_-_Bagneux_(FR92)_-_2023-07-30_-_2_Maison_Richelieu_-_Bagneux_(FR92)_-_2023-07-30_-_5.jpg'),
      },
      {
        nom: 'La cité des Musiciens et le nord de la ville',
        texte: 'Au nord, la **cité des Musiciens**, aussi appelée Pierre-Plate, compte parmi les grands ensembles de Bagneux. En appartement, trois colonnes suffisent : la date, le nombre de papillons, la pièce. Si les observations se concentrent près de la porte d’entrée ou d’une bouche d’aération plutôt que du placard, signalez-le. Nous vérifions alors votre cuisine, puis nous conseillons d’élargir la question au palier.',
        photo: photoVille('bagneux', 'espace-leo-ferre.jpg', 'L’allée de l’espace Léo-Ferré entre des haies taillées et des arbres, devant un bâtiment de brique claire', 'Près de l’**espace Léo-Ferré** à Bagneux : en appartement, un relevé pièce par pièce dit si les mites viennent de chez vous.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_L%C3%A9o_Ferr%C3%A9_-_Bagneux_(FR92)_-_2023-07-30_-_1.jpg'),
      },
      {
        nom: 'Le sud, des Tertres au terminus de la ligne 4',
        texte: 'Au sud se trouvent les grands ensembles **Abbé-Grégoire-Mirabeau-Lincoln** et **Tertres-Cuverons**, dont une partie a été réhabilitée ; la station **Bagneux-Lucie-Aubrac** a ouvert la ville sur la ligne 4. Pour qui vient d’y emménager, la première page du carnet s’écrit avant les cartons : état des placards, présence de cocons, photos datées. Elle distingue ce que vous avez apporté de ce que vous avez trouvé.',
        photo: photoVille('bagneux', 'metro-lucie-aubrac.jpg', 'La station Bagneux-Lucie-Aubrac, terminus de la ligne 4 du métro', 'La station **Bagneux-Lucie-Aubrac** : à l’arrivée dans un logement, photographier les placards vides date une éventuelle présence de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Station_Bagneux_Lucie_Aubrac_M%C3%A9tro_Paris_Ligne_4_-_Bagneux_(FR92)_-_2025-10-18_-_1.jpg'),
      },
      {
        nom: 'Les sentiers et les rues de pavillons',
        texte: 'Entre les résidences, des **sentiers** bordés de haies mènent à des maisons avec jardin. Ici, le carnet devient un inventaire des réserves : garage, remise, sous-sol, abri. Écrivez ce que chacune contient de comestible pour une larve, graines et croquettes d’un côté, tapis et couvertures de l’autre. Cinq lignes honnêtes nous évitent de fouiller au hasard.',
        photo: photoVille('bagneux', 'rue-des-blains.jpg', 'Un sentier piéton bordé de haies dans un quartier de maisons à Bagneux', 'La **rue des Blains** et ses haies : dans un pavillon, l’inventaire écrit du garage et de la remise oriente la recherche des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Blains_-_Bagneux_(FR92)_-_2023-07-30_-_7.jpg'),
      },
      {
        nom: 'La coulée verte et le clos des Brugnauts',
        texte: 'Bagneux a ses vignes, au **clos des Brugnauts**, et sa **coulée verte** plantée. Si une brassée d’épis ou d’herbes sèches décore votre cuisine, notez-le : les **décorations d’épis et de fleurs séchées** peuvent nourrir la mite alimentaire, et on pense rarement à regarder un bouquet quand des papillons volent dans la cuisine.',
        photo: photoVille('bagneux', 'clos-brugnauts.jpg', 'Les rangs de vigne du clos des Brugnauts à Bagneux', 'Les vignes du **clos des Brugnauts** : un bouquet d’épis séchés posé sur un meuble peut héberger des larves de mites alimentaires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vignes_Clos_Brugnauts_-_Bagneux_(FR92)_-_2023-07-30_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle mite avez-vous à Bagneux ? Quatre fiches à recopier dans votre carnet',
    intro: 'Une fiche tient en quatre mentions : couleur, taille, lieu, comportement. Remplissez-la en regardant ces photos, et envoyez-nous votre image pour validation.',
    items: [
      {
        nom: 'Fiche 1 : aile bicolore, cuisine, le soir',
        texte: 'Couleur : **gris clair puis cuivre**. Lieu : murs et plafond de la cuisine. Comportement : il vole ou se pose à découvert, même lumière allumée. C’est la **mite alimentaire**, ou pyrale des fruits secs. Ajoutez la date : une femelle peut avoir laissé de **100 à 300 œufs**, éclos en deux semaines au plus. Le nombre de jours écoulés compte pour estimer l’étendue du problème.',
        photo: { ...PH_PYRALE, legende: 'Fiche « **mite alimentaire** » : notez les deux couleurs de l’aile et la pièce où l’insecte s’est posé.' },
      },
      {
        nom: 'Fiche 2 : insecte mort, étagère, date inconnue',
        texte: 'Il était là depuis combien de temps ? Personne ne le sait, et il faut l’écrire aussi. L’aile garde sa **frontière de couleur**, l’identification reste donc possible. Consignez surtout ce qui l’entoure : des **fils**, une poudre agglutinée, une larve **blanc sale ou rosée**. Une larve vivante prouve une infestation active, un adulte sec ne prouve qu’un passage.',
        photo: { ...PH_PLODIA, legende: 'Fiche « **spécimen mort** » : conservez-le dans une petite boîte étiquetée avec le lieu et le jour de la découverte.' },
      },
      {
        nom: 'Fiche 3 : aile dorée, penderie, fuite immédiate',
        texte: 'Taille : **7 à 10 mm**. Couleur : doré uniforme. Comportement : il court se mettre à l’ombre. Voici la **mite des vêtements**. L’adulte ne se nourrit pas, mais une ponte de **40 à 50 œufs** peut occuper toute une étagère. Notez le vêtement que vous veniez de bouger : il est peut-être le garde-manger des larves.',
        photo: { ...PH_TINEOLA, legende: 'Fiche « **mite des vêtements** » : inscrivez quel vêtement ou quel tapis vous veniez de déplacer.' },
      },
      {
        nom: 'Fiche 4 : pas d’insecte, seulement des trous',
        texte: 'Décrivez la forme, la place, la matière. Trous irréguliers sur un **col** ou une **couture**, fils et **grains colorés** : larves de mites. Mues poilues et aucune soie : la piste de l’anthrène s’ouvre. Relevez aussi les vêtements intacts juste à côté, car ils délimitent la zone.',
        photo: { ...PH_DEGATS, legende: 'Fiche « **dégâts** » : photographiez le tissu à plat, avec l’étiquette de composition si elle est lisible.' },
      },
    ],
  },
  local: {
    titre: 'Ce qu’un carnet révèle des mites dans un logement balnéolais',
    paras: [
      '**Il révèle un rythme.** Supposons deux papillons par semaine en novembre, dix en janvier : la population augmente alors qu’il gèle dehors. C’est logique, car la mite alimentaire se reproduit tout l’hiver dès que le logement approche **20 °C**. À l’inverse, un nombre qui baisse après un tri montre que vous avez touché juste. L’université du Kentucky rappelle que l’abondance d’insectes signale une infestation ancienne : le carnet permet de le mesurer.',
      '**Il révèle un lieu.** Quand huit observations sur dix viennent du même angle de la cuisine, inutile de commencer par la chambre. La larve de mite alimentaire quitte sa nourriture pour monter tisser son cocon, si bien que le plafond porte la trace d’un placard proche. Un croquis de la pièce, même maladroit, avec une croix à chaque rencontre, parle mieux qu’un long message.',
      '**Il révèle un oubli.** Dresser la liste de ce que l’on possède en laine, en plume ou en feutre réserve des surprises : l’édredon de l’ancien appartement, le béret de théâtre, l’étui en cuir. Même chose pour les denrées. Le paquet que l’on n’arrive pas à dater est celui qu’il faut ouvrir en premier.',
      '**Il révèle un trajet.** La ville est desservie par la ligne 4, touche la ligne 13 et reste proche du RER B : on y arrive, on en repart, avec des sacs et des valises. Écrire « pull rapporté de chez ma sœur » ou « graines achetées ce week-end » en face d’une date fait parfois apparaître l’origine en deux lignes. Ce n’est pas une accusation, c’est un indice.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Bagneux (92220) : un dossier, quatre pages',
    etapes: [
      { t: 'Page 1 : l’ouverture du dossier', x: 'Photos, dates, pièces concernées : vous nous transmettez ce que vous avez, même incomplet. Nous identifions l’espèce et proposons un montant. Une cuisine ou une penderie se traite **dès 120 € TTC** ; un logement entier, une maison ou un commerce, sur devis gratuit ([page tarifs des mites](/tarifs/mites)).' },
      { t: 'Page 2 : le relevé sur place', x: 'Le technicien confronte vos notes à ce qu’il voit. Il ouvre les denrées, retourne les lainages, inspecte trous d’étagère, plinthes, angles et réserves annexes. Le foyer trouvé est noté, photographié si vous le souhaitez, puis neutralisé.' },
      { t: 'Page 3 : le traitement réalisé', x: 'Tri, **aspiration** des cocons et des soies, **vapeur sèche** sur les supports qui l’acceptent, **froid** pour les étoffes fragiles. L’**insecticide** est réservé aux fissures, lorsque l’étendue le demande ; il ne touche ni vos repas, ni votre garde-robe, ni votre lit. Vous savez ce qui a été fait, et où.' },
      { t: 'Page 4 : le suivi', x: 'Des **pièges à phéromones** datés permettent de comparer les captures. Vous recevez l’attestation et les consignes. La **garantie** court pendant **un an** : si vos notes repartent à la hausse, nous repassons si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Bagneux (92220) : cinq carnets imaginés, cinq conclusions',
    cas: [
      { t: '« Toujours au-dessus du réfrigérateur »', x: 'Carnet type d’une cuisine d’appartement : neuf rencontres, un seul emplacement. Au-dessus du réfrigérateur, un panier contient des noix oubliées, bien au chaud. Le panier part, le mur et le meuble haut sont aspirés puis traités. Les relevés suivants tombent à zéro, et c’est ainsi que l’on sait.' },
      { t: '« Un trou de plus à chaque sortie »', x: 'Imaginons un manteau ressorti trois fois, avec trois états différents. Les larves mangent donc encore. Nous contrôlons la penderie entière, la moquette et les manteaux voisins, puis chaque pièce reçoit son étiquette : lavée, nettoyée à sec, passée au froid ou perdue.' },
      { t: '« Rien dans la cuisine, tout dans la remise »', x: 'Dans ce pavillon fictif, l’inventaire mentionne un seau de graines et un sac de croquettes dehors. Les papillons, eux, sont vus dedans. Le seau est la source la plus probable : nous le vérifions en premier et traitons la remise en même temps que le mur mitoyen de la cuisine.' },
      { t: '« Placards vides, cocons présents »', x: 'Cas type d’un emménagement : aucune denrée, mais de petits étuis sous les tablettes. Les photos datées du premier jour partent chez le bailleur. La cuisine vide est aspirée et traitée, puis les courses arrivent dans des placards propres, étiquettes prêtes.' },
      { t: '« Lot 3, bac de droite »', x: 'Supposons une boutique de produits secs qui numérote ses bacs. Un seul est atteint. La numérotation permet de l’écarter, de contrôler les voisins et de limiter la perte. Nous traitons les supports en dehors des heures d’ouverture et consignons l’intervention par écrit.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Bagneux : le carnet peut aussi servir de preuve pour savoir qui paie',
    paras: [
      'Entre un locataire et un bailleur, la discussion tourne vite autour d’une question : **les mites étaient-elles là avant ?** Une photo datée du jour de l’entrée y répond mieux qu’un souvenir. L’article 6 de la loi du 6 juillet 1989 impose de remettre un logement exempt de toute infestation d’espèces nuisibles et parasites. Avec une preuve, votre demande écrite a du poids.',
      'Si la première note du carnet date de plusieurs mois après l’installation, l’origine est plus sûrement dans vos provisions ou vos textiles. Le traitement est alors **pour l’occupant**. Dans l’une de la vingtaine de cités de la ville, prévenez tout de même le gardien : plusieurs signalements au même moment intéressent le bailleur.',
      'Caves, gaines, combles et locaux partagés dépendent du **bailleur** ou du **syndic**. Les frais de désinsectisation des parties communes sont récupérables auprès des locataires. Nous détaillons ces règles dans [nuisibles en location : qui règle quoi](/blog/nuisibles-location-copropriete-qui-paie), et notre attestation complète votre dossier.',
    ],
  },
  faq: [
    { q: 'Que dois-je noter avant de vous appeler pour des mites à Bagneux ?', a: 'La date, la pièce, le nombre d’insectes et ce que vous veniez de déplacer. Quatre mots par ligne suffisent. Ajoutez la liste de vos réserves, cave comprise. Avec cela et une photo, nous pouvons orienter la recherche dès le premier échange.' },
    { q: 'Quel prix pour un traitement anti-mites à Bagneux ?', a: 'Nous intervenons **à partir de 120 € TTC** dans une cuisine ou une penderie. Si votre relevé montre plusieurs pièces touchées, nous établissons un devis gratuit. Tout est expliqué sur [la page des prix](/tarifs/mites).' },
    { q: 'Je ne vois qu’un papillon par semaine : est-ce une infestation ?', a: 'C’est possible. Un papillon isolé a pu entrer par la fenêtre ; une série régulière, même lente, indique qu’un foyer produit des adultes. Notez encore deux semaines en ouvrant vos paquets, ou envoyez-nous une photo tout de suite.' },
    { q: 'J’habite la cité des Musiciens, mes voisins ont aussi des mites : comment s’organiser ?', a: 'Notez chacun de votre côté pendant quelques jours, puis comparez. Le logement où l’on trouve des **larves** est un foyer ; celui où l’on ne voit que des adultes reçoit peut-être ceux des autres. Informez le bailleur avec les deux relevés.' },
    { q: 'Mon logement près de Lucie-Aubrac est récent : que mettre dans l’état des lieux ?', a: 'Des photos datées de l’intérieur des placards, sous les tablettes et dans les angles du plafond. S’il n’y a rien, tant mieux. S’il y a des cocons, faites-les mentionner : c’est la pièce la plus utile de votre dossier.' },
    { q: 'Je fais sécher des plantes et des épis : est-ce un risque ?', a: 'Les compositions d’épis et de fleurs séchées peuvent nourrir la mite alimentaire. Regardez à leur base : poudre, fils, petites larves. Un bouquet atteint se jette dans un sac fermé. Notez son emplacement, les papillons étaient peut-être tous à côté.' },
    { q: 'Ma maison du vieux Bagneux a un grenier : que dois-je y chercher ?', a: 'Un nid vide, des plumes, un tapis, une malle de lainages. Photographiez sans déplacer. Si des larves de mites des vêtements s’y nourrissent, nous retirons la source et traitons autour, à condition que l’accès soit praticable.' },
    { q: 'Comment étiqueter ses bocaux contre les mites ?', a: 'Nom du produit, date d’ouverture, et c’est tout. Quand la date devient ancienne, on finit ou on jette. L’étiquette n’arrête pas une larve, le **joint** du bocal si ; mais elle évite les fonds de paquet que l’on n’ose plus ouvrir.' },
    { q: 'Un relevé de pièges peut-il remplacer un traitement ?', a: 'Non. Les pièges à phéromones capturent des **mâles** et donnent un chiffre. Les femelles pondent toujours, les larves mangent toujours. Nous les employons après l’intervention, quand le chiffre devient une preuve que la population s’éteint.' },
    { q: 'Quelle différence entre un cocon ancien et un cocon récent ?', a: 'À l’œil nu, elle est difficile à faire. La question utile est ailleurs : voyez-vous des larves ou des papillons en ce moment ? Un étui vide sans autre signe se retire et se note. Un étui accompagné de larves appelle un traitement.' },
    { q: 'Je trouve des vers dans la farine mais aucun papillon, est-ce la même bête ?', a: 'C’est possible : la larve précède l’adulte. Cherchez une petite chenille pâle ou rosée et des **fils de soie**. Pas de soie, mais un insecte dur et brun ? Il s’agit d’un autre ravageur, et la photo nous le dira.' },
    { q: 'Tous mes lainages doivent-ils passer au traitement ?', a: 'Seulement ceux de la zone infestée, et ceux qui y ont séjourné. Classez-les : portés régulièrement, rangés propres, oubliés. Les **oubliés** sont prioritaires. Lavage à chaud, nettoyage à sec, sèche-linge ou froid : l’étiquette d’entretien décide.' },
    { q: 'Quelle date écrire sur un sac de vêtements mis au congélateur ?', a: 'Celle du jour, puis comptez au moins **deux semaines**, entre −18 et −20 °C, sac bien fermé. English Heritage recommande cette durée pour les textiles. Sans date, on ouvre trop tôt, et tout est à refaire.' },
    { q: 'Le cèdre protège-t-il une penderie dont le relevé est vide ?', a: 'Il parfume, sans plus : l’université du Kentucky le dit rarement efficace. Ce sont des lainages propres et des housses closes qui gardent un relevé vide. Quant aux vieilles boules au paradichlorobenzène, l’Union européenne interdit cet usage depuis 2008.' },
    { q: 'Les mites sont-elles dues à un manque d’hygiène ?', a: 'Non. Elles entrent avec un paquet, un textile ou un nid, dans des logements parfaitement tenus. La propreté des recoins aide à les repérer et à limiter leurs réserves, mais personne n’a à rougir de deux papillons.' },
    { q: 'Peuvent-elles nuire à la santé ?', a: 'Elles ne piquent pas et ne sont pas connues pour transmettre de maladie. La mite des vêtements peut entraîner des réactions allergiques. Si des symptômes reviennent, inscrivez leurs dates aussi et montrez-les à votre médecin, qui saura les interpréter.' },
    { q: 'Traitez-vous une réserve de restaurant ou d’épicerie à Bagneux ?', a: 'Oui, sur devis, avec un compte rendu par visite. Pour préparer notre venue, listez les lots, leurs dates et leur emplacement. Nous traitons les supports et les fentes, jamais les marchandises ([informations pour les professionnels](/professionnels)).' },
    { q: 'Combien de temps continuer à noter après votre passage ?', a: 'Quelques semaines, le temps que les derniers cocons éventuels s’ouvrent. Une date, un nombre, rien de plus. Si la colonne reste vide, vous pouvez refermer le carnet. Si elle se remplit, la garantie prend le relais.' },
    { q: 'Quelles villes voisines de Bagneux couvrez-vous ?', a: 'Au nord [Montrouge](/mites/montrouge), à l’ouest [Châtillon](/mites/chatillon) et [Fontenay-aux-Roses](/mites/fontenay-aux-roses), au sud [Sceaux](/mites/sceaux) et [Bourg-la-Reine](/mites/bourg-la-reine), à l’est [Arcueil](/mites/arcueil) et [Cachan](/mites/cachan). Le principe du traitement est exposé sur [notre page mites](/services/mites).' },
    { q: 'Comment vous transmettre mon carnet ?', a: 'Une photo de la page sur WhatsApp fait l’affaire, ratures comprises. Vous pouvez aussi nous le lire au **07 68 07 72 19**. Un technicien pose les questions manquantes, donne un prix et vous propose un rendez-vous, week-end inclus.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    VILLE,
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
      titre: 'Se débarrasser des mites à Bagneux (92220) : le mémo en 7 lignes',
      points: [
        '**À noter** : date, pièce, nombre, objet déplacé.',
        '**À identifier** : deux couleurs d’aile en cuisine, une seule, dorée, dans la penderie.',
        '**À trouver** : la denrée ou le textile dont vivent les larves.',
        '**À prévoir** : 120 € TTC minimum pour une pièce, devis gratuit pour le reste ([prix du traitement](/tarifs/mites)).',
        '**À attendre de nous** : recherche, aspiration, vapeur sèche, froid, produit limité aux fentes.',
        '**À conserver** : l’attestation et la garantie, valable un an.',
        '**À appeler** : 7j/7, en urgence comme sur rendez-vous.',
      ],
    },
    barometre: 'Nous appliquons à cette page la règle du carnet : chaque donnée a sa source, listée plus bas. Pour compléter vos notes, consultez [le dossier sur les mites alimentaires](/blog/mites-alimentaires-cuisine) et [celui sur les mites qui trouent les vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Une case de votre fiche reste vide, celle du nom de l’insecte ? [Notre outil d’identification](/identifier-nuisible) vous aide à la remplir en quelques photos.',
    methodes: {
      titre: 'Élimination des mites à Bagneux : quelle méthode inscrire en face de chaque relevé ?',
      intro: 'Le lieu, la matière et le nombre d’observations orientent vers une technique ou vers une autre. Voici la correspondance que nous utilisons, à adapter sur place.',
      items: [
        { t: 'Un seul placard cité : tri et aspiration', x: 'Le contenu est examiné, les trous et les rainures sont aspirés avec un embout étroit. C’est la réponse la plus légère, suffisante lorsque le foyer est unique et récent, sous le contrôle du technicien.' },
        { t: 'Des larves sur le meuble ou le tapis : vapeur sèche', x: 'La chaleur traite la surface et les jonctions, sans produit. Nous l’écartons des matières qui la supportent mal et vérifions chaque support.' },
        { t: 'Une étoffe précieuse : froid', x: 'Le textile est emballé, daté, puis gardé au froid le temps nécessaire. La date de sortie s’écrit dès le départ pour ne pas céder à l’impatience.' },
        { t: 'Des observations dans plusieurs pièces : insecticide ciblé', x: 'Quand les larves se sont dispersées, un produit professionnel est appliqué dans les fentes et derrière les plinthes. L’emplacement traité vous est indiqué.' },
        { t: 'Un doute après le passage : pièges à phéromones', x: 'Un piège, une date, un nombre. C’est le prolongement de votre carnet, rien d’autre : il constate, il ne soigne pas.' },
      ],
    },
    pourquoi: {
      titre: 'Six lignes qui résument notre travail contre les mites à Bagneux',
      items: [
        { t: 'Nous lisons ce que vous envoyez', x: 'Dates, croquis, photos floues : tout sert à préparer le traitement, même incomplet.' },
        { t: 'Nous écrivons ce que nous faisons', x: 'Espèce, foyer, méthodes, zones : l’attestation peut aller au bailleur, au syndic ou à un contrôleur.' },
        { t: 'Nous annonçons un prix', x: 'Dès 120 € TTC, communiqué avant le déplacement et identique tous les jours de la semaine.' },
        { t: 'Nous choisissons avec vous', x: 'Sans produit quand c’est possible, avec un insecticide ciblé quand c’est nécessaire, et toujours une explication.' },
        { t: 'Nous restons discrets', x: 'Véhicule banalisé si vous le demandez. Vos notes, elles aussi, ne regardent que vous et le technicien.' },
        { t: 'Nous gardons le fil', x: 'Pendant un an après le traitement, la garantie permet de rouvrir le dossier là où il s’était arrêté.' },
      ],
    },
    attente: {
      titre: 'Mites à Bagneux : tenir le carnet jusqu’à la visite, sans fausser les indices',
      faire: [
        'Écrire **chaque observation**, y compris « rien vu ».',
        'Dessiner la **pièce** et placer une croix par papillon.',
        'Coller une **étiquette** sur les sacs isolés : contenu et date.',
        'Conserver un **insecte** dans une boîte fermée.',
        'Lister les **textiles d’origine animale** que vous possédez.',
      ],
      eviter: [
        'Recopier de **mémoire** des dates incertaines comme si elles étaient sûres.',
        'Pulvériser un **insecticide** ménager et brouiller le relevé.',
        'Déplacer les **sacs de croquettes** sans l’indiquer.',
        'Ressortir les **boules antimites** du fond d’un tiroir.',
        'Rouvrir un **sac étanche** pour vérifier si les larves bougent.',
      ],
      note: 'La fiche hésite entre cuisine et penderie ? Notre tableau [mites alimentaires ou mites des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) la complète. Si vous avez noté des mues velues, lisez aussi [l’article consacré à l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Bagneux, votre relevé fait gagner du temps au devis : une pièce citée, une pièce chiffrée. Le tarif tient compte de l’espèce, de l’étendue et des textiles à préserver. Vous le connaissez avant que la date du traitement ne soit arrêtée.',
    garantie: {
      titre: 'Garantie du traitement : la dernière page de votre dossier mites à Bagneux',
      paras: [
        'Après le traitement, tracez un trait et repartez d’une page blanche. Les premiers jours, une ou deux lignes peuvent encore s’y ajouter : des papillons sortis de cocons antérieurs. Ils ne pèsent guère si aucune larve ne les accompagne et si les dates s’espacent.',
        'Si, au contraire, elles se resserrent, envoyez-nous la page. La **garantie d’un an** couvre la reprise de l’inspection et un nouveau traitement si besoin dans les pièces concernées. Elle suppose des provisions sous couvercle, des lainages lavés avant l’armoire et la mention, dans vos notes, de tout objet ancien arrivé depuis.',
      ],
    },
    pros: {
      titre: 'Professionnels de Bagneux : un registre pour les mites comme pour le reste',
      intro: 'Dans un commerce ou une collectivité, écrire n’est pas une option. Nous intervenons sur devis et nous alimentons vos documents avec des informations exploitables.',
      items: [
        { t: 'Commerces de bouche et cuisines', x: 'Relevé des lots, traitement des supports, suivi des pièges. Le règlement (CE) n° 852/2004 attend une maîtrise des nuisibles, et un registre bien tenu en témoigne.' },
        { t: 'Bailleurs et gardiens', x: 'Un tableau des signalements par cage montre où se concentrent les mites. Nous traitons les logements concernés et les communs, avec une attestation pour chacun.' },
        { t: 'Salles de spectacle, associations, costumes', x: 'Laine, feutre, plumes, cuir : un vestiaire se contrôle portant par portant. Chaque pièce atteinte est repérée avant d’être isolée.' },
        { t: 'Hôtels et logements meublés', x: 'Couvertures, tapis, rideaux : un contrôle entre deux séjours, noté par chambre, évite de déplacer le problème d’un étage à l’autre.' },
      ],
    },
    prevention: {
      titre: 'Refermer le carnet sans rouvrir la porte : cinq règles contre les mites',
      items: [
        { t: 'Dater à l’ouverture', x: 'Farine, semoule, amandes, croquettes : un coup de feutre sur le bocal, et plus aucun paquet n’est sans âge.' },
        { t: 'Lister la laine', x: 'Une feuille dans l’armoire rappelle ce qu’elle contient. On la relit au changement de saison, on sort, on lave, on range.' },
        { t: 'Programmer le dessous des meubles', x: 'Deux dates dans l’année pour aspirer sous le lit, sous le canapé et au revers des tapis.' },
        { t: 'Inscrire les arrivées', x: 'Un tapis donné, un manteau d’occasion : on note, on contrôle, on nettoie, puis on installe.' },
        { t: 'Vérifier les absents', x: 'Le bouquet sec, la malle, la boîte à biscuits vide : ce que l’on ne note jamais est ce que les mites trouvent.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Bagneux : trois informations, et nous partons de là',
      paras: [
        'Pas le temps de tenir un journal ? En **urgence**, trois informations suffisent : ce que vous voyez, où, et ce qu’il faut protéger. Provisions d’une famille, stock d’un commerce, tapis de valeur : nous adaptons la réponse, y compris un dimanche ou un jour férié, sans augmenter le tarif.',
        'Joignez-nous au **07 68 07 72 19** ou par WhatsApp. Un **exterminateur** identifie la mite, vous dit quoi isoler et chiffre l’intervention. Le technicien rejoint ensuite Bagneux depuis Saint-Maurice, et c’est lui qui écrit la suite.',
      ],
    },
    mairieNote: 'La **mairie de Bagneux** n’a pas à traiter les mites d’un appartement ou d’un pavillon. Transmettez vos relevés à votre **bailleur** ou à votre **syndic** si les parties communes sont en cause. En présence d’un logement insalubre, le service d’hygiène communal peut être saisi par écrit.',
  },
}

export default fiche
