// Mites à Noisiel (25/12/2026). Angle : carré par carré. Dans la ville de l’ancienne chocolaterie, on découpe le logement comme une tablette : chaque carré est contrôlé, déclaré sain ou traité, et l’on ne passe au suivant qu’ensuite.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/noisiel.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77337', 'Noisiel')
const INSEE = { label: 'Insee, dossier complet, Noisiel (77337) : logements par type, nombre de pièces, époque de construction, ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77337' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une tablette de chocolat se casse en carrés, et personne n’essaie de la croquer d’un seul coup. À Noisiel, ville d’une célèbre chocolaterie, nous abordons les mites de la même façon : la cuisine ou la penderie est découpée en petites zones, chacune est ouverte, contrôlée, traitée si besoin, puis cochée. À la fin, il ne reste aucun carré dont on ignore l’état.',
  societe: {
    titre: 'Société de désinsectisation à Noisiel (77186) : le logement découpé en carrés, les mites sans issue',
    paras: [
      '« J’ai regardé partout. » Cette phrase est sincère, mais comment la vérifier ? « Partout », c’est trop grand. Un carré, c’est une étagère, un tiroir, un mètre de plinthe, un angle de plafond : on peut dire avec certitude s’il contient une larve ou non. Notre **société de désinsectisation** travaille à cette échelle. Dans une cuisine de résidence du Luzard comme dans une maison de la cité ouvrière, nous dessinons d’abord la grille, puis nous la remplissons.',
      'La grille change selon l’insecte. La **mite alimentaire** oblige à quadriller les denrées, puis les murs jusqu’au plafond, car ses larves grimpent pour tisser leur cocon. La **mite des vêtements** oblige à quadriller les textiles d’origine animale, puis le sol sous les meubles. Vous avez les deux ? Cela fait deux tablettes, et nous ne mélangeons pas les morceaux. Les **16 053 Noisiéliens** (Insee) vivent dans une commune où 74,2 % des logements sont des appartements ; une cuisine y tient en une vingtaine de zones, une penderie en six ou sept.',
      'Le technicien, titulaire du **Certibiocide**, vient de Saint-Maurice par l’A4, y compris le week-end. Il arrive aussi qu’un carré livre autre chose que des mites : une boîte grignotée et des crottes relèvent de la [dératisation à Noisiel](/deratisation/noisiel), des taches noires au coin d’un matelas renvoient à notre page [punaises de lit à Noisiel](/punaises-de-lit/noisiel).',
    ],
  },
  chiffres: [
    { valeur: '1 065', texte: 'logements d’une seule pièce parmi les résidences principales de Noisiel. Là, cuisine et penderie se touchent, et une même grille couvre tout le logement.', source: INSEE },
    { valeur: '66,5 %', texte: 'des résidences principales ont été bâties entre 1971 et 1990 : des cuisines qui ont pu être refaites, avec des meubles posés devant les anciens trous.', source: INSEE },
    { valeur: '12 à 14 mm', texte: 'de long pour une larve de mite alimentaire bien nourrie. À cette taille, elle se voit dans un carré bien éclairé, et se perd dans une pièce entière.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements, répartis dans les fibres : un seul pli non contrôlé peut en garder plusieurs.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Noisiel : la grille de recherche, du bord de Marne au plateau',
    intro: 'L’ancien village descend vers la **Marne**, la ville nouvelle occupe le sommet. Nous n’y découpons pas les logements de la même manière. Voici par quel carré nous commencerions dans chaque secteur.',
    zones: [
      {
        nom: 'L’ancienne chocolaterie et les bords de Marne',
        texte: 'On y broyait les fèves de cacao dans un **moulin à structure métallique** posé sur la rivière, puis le chocolat reposait dans des caves refroidies. Le détail parle à un technicien : cacao et chocolat font partie des aliments que consomment les larves de la mite de cuisine, et une pièce chaude leur convient mieux qu’une cave. Chez vous, le premier carré à ouvrir est donc celui des tablettes, du cacao en poudre et des fruits à coque.',
        photo: photoVille('noisiel', 'chocolaterie.jpg', 'L’ancienne chocolaterie de Noisiel et son moulin reflétés dans la Marne', 'L’**ancienne chocolaterie de Noisiel** : le cacao et le chocolat figurent parmi les aliments que les mites attaquent dans un placard.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Chocolaterie_Menier_moulin_Saulnier_reflet_Marne.jpg'),
      },
      {
        nom: 'La cité ouvrière et ses maisons de brique',
        texte: 'Des maisons régulières, un jardin, un étage, parfois une remise : la **cité ouvrière** se quadrille presque toute seule. Rez-de-chaussée pour les provisions, étage pour les lainages, remise pour les graines et les croquettes. Le carré que l’on saute est l’espace sous l’escalier, où s’empilent chaussures, paniers et plaids. Nous commençons par lui, puis nous montons. Si les deux mites sont présentes, le traitement se fait en deux temps, provisions d’abord, lainages ensuite.',
        photo: photoVille('noisiel', 'cite-ouvriere.jpg', 'Une maison de brique de la cité ouvrière de Noisiel', 'Une **maison de la cité ouvrière** : le dessous d’escalier est un carré à part, où provisions et lainages peuvent héberger des mites.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Cite_ouvriere_Menier_Noisiel.jpg'),
      },
      {
        nom: 'La Ferme du Buisson',
        texte: 'Les bâtiments de l’ancienne ferme accueillent des salles de spectacle, un cinéma, une bibliothèque et un restaurant. Tout autour, des immeubles. Dans un appartement de ce secteur, nous partons de l’endroit où le papillon a été vu et nous élargissons d’un carré à la fois, vers le haut puis vers les côtés. Deux zones saines de suite dans la même direction, et nous changeons de sens.',
        photo: photoVille('noisiel', 'ferme-buisson.jpg', 'La cour de la Ferme du Buisson à Noisiel', 'La **cour de la Ferme du Buisson** : dans les appartements voisins, la recherche des mites part du papillon et s’élargit pas à pas.', 'Davric', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_du_Buisson_cour.jpg'),
      },
      {
        nom: 'Le Luzard, les Deux-Parcs et le Bois-de-la-Grange',
        texte: 'Des résidences de la ville nouvelle, à portée du **RER A**. Les ménages y restent : plus d’un ménage noisiélien sur deux occupe son logement depuis dix ans au moins (Insee, 2023). Une cuisine utilisée longtemps accumule des carrés aveugles, comme le caisson d’angle, la plinthe qui se clipse ou le dessus de la hotte. Nous les listons avec vous avant de déplacer la moindre boîte, et nous décidons ensemble lesquels ouvrir. Un caisson que l’on n’a pas pu inspecter reste écrit sur la feuille, en toutes lettres, pour que le traitement en tienne compte.',
      },
      {
        nom: 'Le parc et ses lisières',
        texte: 'Prairies, bois et vieux arbres occupent la pente. Vivre au bord du **parc de Noisiel** n’amène pas de mites par la fenêtre, mais un logement avec balcon ou jardin a deux carrés supplémentaires : la réserve pour les oiseaux et l’éventuel nid abandonné sous l’avant-toit. Les plumes nourrissent les larves de la mite des vêtements. Ajoutez ces deux cases à votre grille, même si vous doutez de leur intérêt.',
        photo: photoVille('noisiel', 'parc.jpg', 'Le parc de Noisiel dans la brume au lever du soleil', 'Le **parc de Noisiel** au petit jour : un nid abandonné sous un toit voisin peut nourrir des mites des vêtements.', 'Benh LIEU SONG', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Crepuscular_rays_over_parc_de_Noisiel_at_sunrise,_26_May_2019.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Noisiel : que chercher dans chaque carré ?',
    intro: 'Une grille ne sert que si l’on sait quoi y inscrire. Quatre lettres suffisent : A pour une mite alimentaire vivante, M pour une morte, V pour une mite des vêtements, D pour un dégât.',
    items: [
      {
        nom: 'A : la mite de cuisine, posée',
        texte: 'Ailes repliées, elle paraît toute petite et porte **deux couleurs**, gris pâle devant et cuivre derrière. Inscrivez la lettre dans le carré exact où elle se trouvait, et l’heure. Une femelle peut pondre de **100 à 300 œufs** : l’endroit où elle se tient a de bonnes chances d’être proche d’un aliment.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** posée : on note le carré où elle se trouve avant de la capturer.' },
      },
      {
        nom: 'M : la même, inanimée',
        texte: 'Elle compte aussi. Une mite morte dans un tiroir à épices dit que ce tiroir a été visité, même s’il paraît propre. Retournez les sachets, regardez les coutures du carton. Un **voile de soie** ou une poudre agglutinée transforment le M en zone à traiter ; rien d’autre qu’un cadavre sec, et la case reste à revoir plus tard.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : elle signale un tiroir à rouvrir, pas forcément une infestation en cours.' },
      },
      {
        nom: 'V : la mite de la penderie',
        texte: 'D’un or uniforme, elle se sauve quand la porte s’ouvre. Notez l’étagère, la tringle ou le bas du meuble d’où elle est partie, plutôt que l’endroit où elle s’est arrêtée. Sa taille ne dépasse pas **un centimètre**. L’adulte ne mange pas : le carré intéressant est celui où dort la laine, la soie, le cuir ou la plume.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : on retient l’étagère qu’elle a quittée, car c’est là que se trouvent ses larves.' },
      },
      {
        nom: 'D : le dégât dans l’étoffe',
        texte: 'Trou, fil rompu, duvet disparu, **crottes de la même couleur que la laine** : un D suffit pour contrôler les quatre carrés voisins. Les larves préfèrent les cols, les revers et les coutures, où reste un peu de sueur. Si vous relevez des peaux poilues et aucune soie, écrivez plutôt un point d’interrogation et envoyez la photo : l’anthrène laisse cette trace.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de mites sur un lainage** : un seul trou conduit à vérifier les vêtements suspendus à côté.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi le découpage par carrés réussit mieux contre les mites dans les logements de Noisiel',
    paras: [
      '**Il empêche de sauter une zone.** Sans grille, on ouvre trois fois le placard à farine et jamais celui du thé. Or le thé, le café, les épices, les noix et les légumes secs conviennent aussi aux larves. Une feuille quadrillée, collée sur le réfrigérateur, montre d’un coup d’œil les cases vides. C’est par une case vide que l’infestation se prolonge.',
      '**Il donne un ordre.** Haut avant bas, afin que ce qui tombe soit ramassé ensuite ; denrées avant murs, puisque les larves partent de la nourriture ; textiles suspendus avant tapis. Dans une petite cuisine de résidence, cette discipline évite de poser un paquet sain sur une planche pas encore vérifiée. Un plateau clair sert de zone de passage : tout y transite, rien n’y reste.',
      '**Il mesure l’étendue.** Une case marquée sur vingt ne demande pas le même traitement que huit cases réparties dans deux pièces. Plus on compte d’insectes, plus l’infestation est ancienne, note l’université du Kentucky. La grille nous aide à fixer un prix juste, à choisir entre une action localisée et un traitement de la pièce entière, et à vous expliquer pourquoi.',
      '**Il permet de contrôler.** Après le traitement, nous revenons sur les cases marquées, pas sur un souvenir. Une larve nouvelle au même endroit signale un cocon manqué ; une larve dans une case jusque-là vide oriente vers une autre source. Dans un immeuble, deux voisins qui comparent leurs feuilles comprennent vite si le problème circule par la gaine ou s’ils ont fait les mêmes achats. Le traitement des deux logements peut alors être organisé à des dates proches, sans qu’aucun des deux ne renvoie l’insecte à l’autre.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Noisiel (77186) : quatre étapes, une case après l’autre',
    etapes: [
      { t: 'Dessiner la grille', x: 'Avec vos photos, nous nommons l’insecte et nous estimons le nombre de zones. Vous connaissez alors le prix : **dès 120 € TTC** quand une seule pièce est touchée, sinon un devis gratuit ([consulter le tarif](/tarifs/mites)).' },
      { t: 'Ouvrir et cocher', x: 'Le technicien avance de haut en bas avec une lampe. Paquets, joints, charnières, angles, ourlets, envers de tapis : chaque case reçoit une lettre ou une coche. Vous pouvez suivre et poser vos questions. À la fin de ce tour, vous savez combien de zones demandent un traitement et combien n’en ont pas besoin.' },
      { t: 'Traiter les cases marquées, et leur bordure', x: '**Aspiration** d’abord, **vapeur sèche** sur les surfaces qui la tolèrent, **froid** pour les étoffes délicates, **insecticide** professionnel dans les fentes si le foyer est installé. Le produit ne va ni dans un paquet, ni sur un pull, ni sur un matelas.' },
      { t: 'Relire la grille', x: 'Un **piège à phéromones** renseigne sur les mâles encore en vol. Vous conservez les consignes et l’attestation. Pendant **un an**, la garantie permet un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Noisiel (77186) : cinq grilles remplies, cinq situations types',
    cas: [
      { t: 'Le tiroir aux tablettes', x: 'Situation type : des papillons apparaissent le soir dans une cuisine où farine et riz sont en bocaux. Dix-neuf cases sont saines. La vingtième, le tiroir à goûter, contient une tablette entamée et des noisettes liées par des fils. Le tiroir se vide, se nettoie, et le traitement reste limité à ce meuble et à l’angle du plafond.' },
      { t: 'Le studio sans séparation', x: 'Imaginons une pièce unique, avec une kitchenette face à une tringle à vêtements. Le locataire voit deux papillons différents et croit à une seule invasion. Deux grilles sont dressées, l’une pour l’épicerie, l’autre pour les lainages. Chaque foyer est traité avec sa méthode, au cours d’un seul rendez-vous.' },
      { t: 'Le caisson d’angle', x: 'Prenons une cuisine des années 1980, refaite depuis. Le caisson du coin est inaccessible, on y a poussé une boîte de semoule. Les larves en sortent par la jonction des panneaux. Nous déposons la plinthe, nous retirons la boîte avec une pince et nous traitons le vide derrière le meuble.' },
      { t: 'Le dessous d’escalier', x: 'Supposons une maison de brique où un plaid et des chaussons de feutre dorment sous les marches. Un manteau suspendu dans l’entrée se troue. La case « escalier » reçoit un D, les quatre voisines sont examinées, le plaid part au froid et les joints de marche sont aspirés puis traités.' },
      { t: 'Le local d’un restaurant scolaire', x: 'Cas imaginé d’une réserve à trois rayonnages. Chaque rayonnage est découpé par niveau, chaque niveau par bac. Un seul lot de semoule est en cause. Il est isolé, les niveaux inférieurs sont vérifiés à cause des chutes, et un devis règle le traitement des pieds de rayonnage.' },
    ],
  },
  quiPaie: {
    titre: 'Payer le traitement des mites à Noisiel : à chaque case son responsable',
    paras: [
      '**La case « placard et penderie »** appartient à l’occupant. Ce qu’il achète, stocke ou suspend relève de sa responsabilité. Locataire ou propriétaire, il fait venir l’entreprise et règle l’intervention quand l’infestation est née de ses provisions ou de ses lainages.',
      '**La case « état du logement à l’arrivée »** appartient au bailleur. La **loi du 6 juillet 1989** (article 6) lui impose de louer un bien exempt de nuisibles et de parasites, et Service-public.fr le rappelle à propos du logement décent. Des larves dans un caisson que vous n’avez jamais rempli ? Photographiez avant de nettoyer, puis écrivez-lui.',
      '**La case « immeuble »** appartient au syndic ou au gestionnaire : gaine, local commun, toiture où des oiseaux ont niché. La désinsectisation de ces parties entre dans les charges que le bailleur peut récupérer. L’article [qui paie quoi face aux nuisibles](/blog/nuisibles-location-copropriete-qui-paie) reprend ces trois cases avec des exemples.',
    ],
  },
  faq: [
    { q: 'Comment dessiner ma propre grille contre les mites ?', a: 'Prenez une feuille par pièce. Tracez une case par étagère, par tiroir, par mètre de plinthe et par angle de plafond. Numérotez-les, puis ouvrez-les dans l’ordre, de haut en bas. Une case sans doute possible se coche, les autres nous intéressent.' },
    { q: 'Quel budget prévoir pour des mites dans un appartement de Noisiel ?', a: 'Pour une cuisine ou une penderie, le prix démarre à **120 € TTC**. Lorsque la grille montre plusieurs pièces touchées, nous passons au devis, gratuit et envoyé avant toute décision.' },
    { q: 'Le chocolat attire-t-il vraiment les mites ?', a: 'Oui. Il figure, avec les fruits secs, la farine et le lait en poudre, parmi les denrées où se développent leurs larves. Une tablette entamée se range dans une boîte à joint, et une vieille boîte de fêtes se vérifie avant d’être proposée aux invités.' },
    { q: 'L’ancienne chocolaterie de Noisiel peut-elle être à l’origine des mites du quartier ?', a: 'Rien ne permet de l’affirmer. On n’y fabrique plus de chocolat, et un placard infesté l’est d’ordinaire par un aliment apporté à la maison. Cherchez du côté des paquets de votre cuisine.' },
    { q: 'J’habite un studio de Noisiel : mes vêtements risquent-ils quelque chose si la cuisine est infestée ?', a: 'Pas du fait de la mite alimentaire, qui ne mange pas la laine. L’autre mite, elle, peut s’installer à deux mètres de là dans un pull ou un tapis. Les deux infestations sont indépendantes, même dans une seule pièce.' },
    { q: 'Ma maison de la cité ouvrière est mitoyenne : dois-je en parler au voisin ?', a: 'C’est une bonne idée si votre grille est entièrement saine et que des papillons continuent d’arriver. Proposez-lui de contrôler ses denrées et ses lainages le même jour que vous. Une comparaison honnête vaut mieux qu’une accusation.' },
    { q: 'Par quel carré commencer dans une cuisine du Luzard ?', a: 'Celui qui se trouve sous l’endroit où vous voyez le plus de papillons ou de larves. S’il est sain, montez d’un cran, puis allez vers les côtés. N’oubliez pas la hotte, le dessus des meubles et la plinthe clipsée.' },
    { q: 'Faut-il compter les papillons ?', a: 'Oui, cela aide. Notez combien, où et quand. Un chiffre qui grimpe de semaine en semaine indique une infestation installée. Un chiffre isolé ne prouve rien, il oriente seulement vers une case.' },
    { q: 'Peut-on cocher une case sans vider le tiroir ?', a: 'Non. Un cocon tient dans l’épaisseur d’un joint ou sous le papier qui garnit le fond. Sortez le tiroir, retournez-le, éclairez les glissières. Trois minutes de plus par tiroir évitent de recommencer la cuisine.' },
    { q: 'Le réfrigérateur fait-il partie de la grille ?', a: 'L’intérieur, non : la mite alimentaire a besoin de chaleur. L’arrière et le dessous, oui, car des miettes s’y accumulent près d’un moteur tiède. Débranchez avant d’aspirer.' },
    { q: 'Une larve morte dans mon riz rend-elle tout le paquet immangeable ?', a: 'Oui, jetez-le. Des soies, des mues et des crottes accompagnent la larve. La mite alimentaire n’est pas connue pour transmettre une maladie, mais un riz souillé ne se rattrape pas en le rinçant.' },
    { q: 'Comment quadriller une penderie ?', a: 'Tringle, étagère haute, fond, bas du meuble, plinthe derrière, tapis devant : six cases. Ajoutez une case par boîte à chaussures ou housse fermée. Commencez par les pièces que vous n’avez pas portées depuis l’hiver dernier.' },
    { q: 'Un vêtement en polyester peut-il être marqué d’un D ?', a: 'Il est rarement en cause. Les larves digèrent des fibres animales : laine, soie, fourrure, plume. Un tissu synthétique troué l’a plutôt été par un accroc, une brûlure ou une fermeture éclair. Un mélange avec de la laine reste à contrôler.' },
    { q: 'Le sèche-linge tue-t-il les mites des vêtements ?', a: 'La chaleur d’un cycle de séchage fait partie des moyens cités par l’université du Kentucky, au même titre que le lavage à chaud et le nettoyage à sec. Lisez l’étiquette d’abord : une laine fine n’y résisterait pas.' },
    { q: 'Que mettre au congélateur, et pour combien de temps ?', a: 'Un petit sac de graines ou de noix : quatre jours à −18 °C. Un lainage : deux semaines au moins, entre −18 et −20 °C, dans un sachet hermétique. Ce sont deux durées différentes, notez-les sur l’emballage.' },
    { q: 'Des pièges collants posés dans chaque case régleraient-ils le problème ?', a: 'Non. Ils prennent les mâles, laissent les femelles pondre et les larves manger. En trop grand nombre, ils brouillent même la lecture. Un ou deux, bien placés, renseignent le technicien après son traitement.' },
    { q: 'Et si je glisse une vieille boule antimite dans chaque case ?', a: 'Abstenez-vous. Une ancienne formule au paradichlorobenzène est interdite comme biocide dans l’Union européenne depuis 2008, et une odeur ne vide pas un cocon. Une case se nettoie, elle ne se parfume pas.' },
    { q: 'Que faut-il vider avant votre venue ?', a: 'Rien, si vous manquez de temps. L’idéal est de laisser les choses en place et de nous montrer votre feuille. Si nous employons un produit, vous retirerez denrées et linge avec nous, puis vous respecterez le délai indiqué.' },
    { q: 'Couvrez-vous les villes qui bordent Noisiel ?', a: 'Oui. Vous pouvez lire nos pages [Champs-sur-Marne](/mites/champs-sur-marne), [Chelles](/mites/chelles), [Lognes](/mites/lognes), [Torcy](/mites/torcy) et [Vaires-sur-Marne](/mites/vaires-sur-marne), ou la présentation générale du [traitement des mites](/services/mites).' },
    { q: 'Par quel moyen vous envoyer ma grille ?', a: 'Une photo de la feuille par WhatsApp au **07 68 07 72 19**, avec une image de l’insecte. Vous pouvez aussi appeler et nous la dicter. Nous répondons avec une identification, un prix et une proposition de date.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Noisiel', 'quartiers, ancienne chocolaterie, cité ouvrière, Ferme du Buisson, lacs, RER A'),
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
      titre: 'Se débarrasser des mites à Noisiel (77186) : la méthode des carrés en 7 lignes',
      points: [
        '**Une case = une zone** que l’on peut ouvrir, éclairer et déclarer saine.',
        '**Du haut vers le bas**, de la nourriture vers les murs, des cintres vers le tapis.',
        '**Deux espèces, deux grilles** : l’une suit les aliments, l’autre la laine et la plume.',
        '**Chocolat, noix et thé** ont leur case, comme la farine.',
        '**Coût** : 120 € TTC au minimum pour une pièce, un devis si la grille déborde ([prix mites](/tarifs/mites)).',
        '**Le produit** ne va que dans les fentes, loin des assiettes et du linge.',
        '**Garantie un an**, équipe disponible chaque jour, soir et week-end, pour une urgence.',
      ],
    },
    barometre: 'Taille des larves, nombre d’œufs, durée de congélation : ces mesures sortent de sources publiques et universitaires, regroupées après la FAQ. Pour savoir quels aliments inscrire dans vos cases, voyez [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Une case contient un insecte sans lettre ? La page [identifier un nuisible en photo](/identifier-nuisible) vous propose des suspects. Et si vous hésitez entre A et V, notre comparatif [mite de cuisine, mite de penderie](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les sépare.',
    methodes: {
      titre: 'Élimination des mites à Noisiel : un outil par type de case',
      intro: 'Toutes les cases ne se traitent pas pareil. Une charnière, un tapis et une étole demandent trois gestes différents, et le technicien change d’outil en changeant de zone.',
      items: [
        { t: 'Case sèche et dure : l’aspirateur', x: 'Étagères, tiroirs, rails. L’embout étroit extrait poudre, œufs et soies. Le sac est retiré dès la fin et quitte l’appartement.' },
        { t: 'Case poreuse : la vapeur sèche', x: 'Joint de carrelage, bois brut, tapis, dossier de fauteuil. La chaleur tue au passage et ne laisse pas de produit derrière elle. Les colles fragiles sont testées auparavant.' },
        { t: 'Case précieuse : le froid', x: 'Cachemire, soie, chapeau, coussin de plumes. Sac hermétique, longue durée, retour progressif à la température de la pièce. L’objet garde sa forme et sa couleur.' },
        { t: 'Case inaccessible : l’insecticide', x: 'Dos d’un meuble scellé, vide sous une plinthe, fissure. Ce traitement demande une dose mesurée et un geste précis, réservés au détenteur du Certibiocide. Les enfants et les animaux attendent dans une autre pièce le temps conseillé.' },
        { t: 'Case de contrôle : le piège', x: 'Placé à hauteur des yeux, loin d’une fenêtre ouverte, il attrape les mâles d’une espèce. Sa plaque raconte la suite du traitement, elle n’en fait pas partie.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi remettre votre grille à notre société de désinsectisation de Noisiel et des environs',
      items: [
        { t: 'Une recherche vérifiable', x: 'Vous voyez ce qui a été ouvert et ce qui a été trouvé. Rien ne repose sur une impression.' },
        { t: 'Un traitement à la bonne taille', x: 'Une case atteinte ne justifie pas de traiter tout l’appartement.' },
        { t: 'Un prix qui suit la grille', x: 'Il est annoncé avant la visite, d’après vos images, et reste valable un dimanche.' },
        { t: 'Des gestes compatibles avec la famille', x: 'Vapeur, froid et aspiration passent en premier quand la situation le permet.' },
        { t: 'Un passage sans publicité', x: 'Demandez un véhicule banalisé et personne sur le parking n’en saura rien.' },
        { t: 'Un document en fin de travail', x: 'L’attestation cite l’insecte et les zones traitées, pour un bailleur, un syndic ou un service d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Noisiel : commencer la grille sans rien casser',
      faire: [
        'Tracer **une feuille par pièce**, même approximative.',
        'Marquer l’**endroit précis** de chaque papillon ou larve.',
        'Glisser chaque paquet douteux dans **son propre sac**.',
        'Préparer une **lampe** et un plateau clair.',
        'Regrouper les **lainages jamais portés** sur un drap.',
      ],
      eviter: [
        'Nettoyer toutes les cases **avant d’avoir photographié**.',
        'Déplacer un aliment d’une case **marquée** vers une case saine.',
        'Arroser un tiroir à couverts de **produit insecticide**.',
        'Gratter les **cocons du plafond** au-dessus des plats.',
        'Oublier les cases **hors du logement** : cave, balcon, voiture.',
      ],
      note: 'Votre D s’accompagne de petites peaux brunes et velues ? Avant de conclure à des mites, lisez ce que nous écrivons sur [l’anthrène des tapis et son traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Noisiel, un studio se découpe en peu de cases, une maison avec remise en compte davantage. Le prix du traitement suit ce nombre, l’espèce et les matières, et vous l’avez en main avant notre départ.',
    garantie: {
      titre: 'Une case se rallume à Noisiel ? Ce que prévoit la garantie contre les mites',
      paras: [
        'Pendant **un an**, une larve ou un regain de captures vous donne droit à un nouvel examen. Nous reprenons la feuille du premier jour, nous rouvrons la case concernée et ses voisines, puis nous traitons encore si besoin.',
        'Un papillon seul, les premières semaines, vient en général d’un cocon formé auparavant. Inscrivez-le, avec la date. C’est la répétition qui doit vous faire appeler, et aucune démarche compliquée n’est demandée.',
      ],
    },
    pros: {
      titre: 'Professionnels de Noisiel : réserves, cuisines et vestiaires quadrillés contre les mites',
      intro: 'Centre culturel, établissements scolaires, commerces, restauration : les grands locaux profitent encore plus d’une méthode par zones, car plusieurs personnes y rangent.',
      items: [
        { t: 'Cuisine collective et restaurant', x: 'Une feuille par rayonnage, un responsable par feuille. Nous traitons les fentes et remettons une attestation utile au regard du règlement (CE) n° 852/2004 sur l’hygiène alimentaire.' },
        { t: 'Salles de spectacle', x: 'Rideaux, tapis de scène, costumes de laine : les zones calmes d’abord, en dehors des représentations, avec un devis établi sur place ou sur photos.' },
        { t: 'Résidences étudiantes et meublés', x: 'Des studios identiques se contrôlent avec la même grille, d’une chambre à l’autre, au moment des départs.' },
        { t: 'Commerces de bouche et épiceries', x: 'Nous séparons bacs, étagères et stock du fond, puis nous vérifions les livraisons mises de côté. Voir aussi notre page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Garder une tablette propre : cinq habitudes après le traitement des mites',
      items: [
        { t: 'Une case, une famille d’aliments', x: 'Farines ici, noix là, thé plus loin. Un problème se repère plus vite quand chaque chose a son carré.' },
        { t: 'Une boîte qui ferme pour chaque paquet ouvert', x: 'Verre, métal ou plastique épais avec joint. Un élastique ne retient aucune larve.' },
        { t: 'Une case par semaine', x: 'Le mardi, le tiroir du goûter ; le mardi suivant, celui des épices. Peu à peu, tout a été vu.' },
        { t: 'Une armoire à moitié pleine', x: 'Des vêtements serrés cachent les larves. Laissez passer la lumière entre les cintres et portez vos lainages tour à tour.' },
        { t: 'Un sol dégagé', x: 'Aspirez sous le lit, sous le canapé et sous le bord du tapis, là où personne ne marche et où les larves se plaisent.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Noisiel (77186) : quand toutes les cases s’allument à la fois',
      paras: [
        'Des larves sur trois murs, un buffet de famille à servir, une réserve dont la livraison part le lendemain : l’**urgence** commence quand la grille ne se remplit plus assez vite. Nous répondons tous les jours, en soirée et les jours fériés, à prix identique.',
        'Un appel au **07 68 07 72 19** ou une photo par WhatsApp, et notre **exterminateur de mites** vous indique les deux ou trois cases à fermer tout de suite. Le prix est donné dans la conversation, le déplacement vers Noisiel est organisé ensuite.',
      ],
    },
    mairieNote: 'La **mairie** de Noisiel ne traite pas les mites d’un logement. Voyez avec votre **bailleur** ou votre **syndic** pour la question du paiement. Un appartement insalubre ou laissé vide avec des denrées peut, lui, être signalé au service d’hygiène.',
  },
}

export default fiche
