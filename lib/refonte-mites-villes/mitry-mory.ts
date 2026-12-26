// Mites à Mitry-Mory (25/12/2026). Angle : la scène de ménage. La ville programme des spectacles nommés « Scènes de ménage au jardin » : la page prend les disputes que les mites déclenchent à la maison (à qui la faute, que jeter, qui paie) et donne le fait qui met tout le monde d’accord.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/mitry-mory.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77294', 'Mitry-Mory')
const INSEE = { label: 'Insee, dossier complet, Mitry-Mory (77294) : logements par type et par taille, statut d’occupation, ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77294' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: '« C’est ta farine ! » « Non, c’est ton vieux tapis ! » À Mitry-Mory, des spectacles d’été s’appellent « Scènes de ménage au jardin ». Les mites en improvisent d’autres, dans la cuisine ou devant l’armoire, et personne n’a envie d’y jouer. Une photo nous suffit pour dire qui a raison. Ensuite, nous trouvons le foyer et nous le traitons.',
  societe: {
    titre: 'Société de désinsectisation à Mitry-Mory (77290) : les mites, sans chercher de coupable',
    paras: [
      'Premier point d’accord possible : les deux plaignants parlent peut-être de deux insectes. La **mite alimentaire** occupe la cuisine et ses larves mangent farine, céréales, fruits secs, chocolat ou croquettes. La **mite des vêtements** préfère la chambre, où ses larves entament laine, soie, plume, feutre et cuir. Aucune ne passe d’un régime à l’autre. Un papillon au-dessus de l’évier n’a donc pas troué le pull, et le reproche tombe de lui-même.',
      'Second point : une mite ne sanctionne pas un défaut de ménage. Un paquet peut être contaminé avant même d’être acheté. Le rôle d’une **société de désinsectisation** est de remplacer la question « qui ? » par la question « où ? ». Parmi les **20 456 Mitryens** (Insee), certains vivent au Bourg, d’autres aux Acacias ou à Mitry-le-Neuf, dans une maison ou en résidence. L’endroit à ouvrir change, la méthode de raisonnement reste la même.',
      'Nous arrivons en arbitres depuis Saint-Maurice, par l’A104, n’importe quel jour de la semaine, avec de quoi examiner puis engager le traitement. Le technicien est titulaire du **Certibiocide** et connaît d’autres sujets de discorde. Celui qui se gratte la nuit lira [punaises de lit à Mitry-Mory](/punaises-de-lit/mitry-mory) ; celui qui entend courir dans le plafond lira [dératisation à Mitry-Mory](/deratisation/mitry-mory).',
    ],
  },
  chiffres: [
    { valeur: '2,7 personnes', texte: 'par ménage en moyenne : 20 357 personnes pour 7 523 résidences principales. Cela fait plus d’un avis autour d’un même placard.', source: INSEE },
    { valeur: '64,4 %', texte: 'des logements sont des maisons, 5 191 en 2023. Entre cellier, garage et étage, chacun peut avoir sa réserve à défendre.', source: INSEE },
    { valeur: '25 jours', texte: 'peuvent suffire à un cycle complet de mite alimentaire. Une dispute de trois semaines lui laisse presque le temps d’une génération.', source: UKY_612 },
    { valeur: '1,3 cm', texte: 'environ : la longueur maximale d’une larve de mite des vêtements. Un si petit animal ne mérite pas une si grande querelle.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Mitry-Mory : cinq désaccords, du Bourg à la Villette-aux-Aulnes',
    intro: 'Les zones habitées forment trois secteurs séparés par la plaine, la ligne à grande vitesse et la Francilienne. Voici, pour cinq d’entre eux, une dispute imaginée et la vérification qui y met fin.',
    zones: [
      {
        nom: 'Mitry-Bourg, entouré de champs',
        texte: '**« Elles viennent des champs de blé ! »** La culture du blé a longtemps fait vivre le village, et les parcelles s’étendent encore autour. Mais la mite alimentaire de votre cuisine cherche des denrées stockées, au sec et au chaud. Elle est bien plus probablement arrivée avec un paquet. Dans une maison ancienne du Bourg, nous contrôlons le cellier, la grange si elle sert de réserve, puis les bouquets d’épis conservés comme souvenir, qui peuvent réellement héberger des larves.',
        photo: photoVille('mitry-mory', 'bourg.jpg', 'Vue aérienne du Bourg de Mitry-Mory au milieu des champs dorés', 'Le **Bourg de Mitry-Mory** et ses champs : les mites alimentaires arrivent avec un paquet, plutôt qu’avec la moisson.', 'Marcofecit', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mitry-Mory,_le_bourg.JPG'),
      },
      {
        nom: 'Mory et la cité des Cheminots',
        texte: '**« Ce manteau est un souvenir, on n’y touche pas ! »** Un vêtement hérité peut finir au fond de l’armoire, et cette place est exactement celle que choisit la mite des vêtements : sombre, tranquille, pleine de laine. Le conserver n’oblige pas à le laisser sans soin. Nous l’examinons col ouvert, doublure retournée, puis il passe au nettoyage ou au froid. Il revient ensuite sous housse, une fois le traitement de l’armoire terminé.',
      },
      {
        nom: 'Les Acacias et la gare de Mitry - Claye',
        texte: '**« C’est le voisin ! »** Le secteur mêle résidences et pavillons autour du terminus du **RER B**. En immeuble, l’hypothèse du voisin existe, car la mite de cuisine vole. Elle vient toutefois en second. On commence par ses propres paquets, puis par la gamelle de l’animal. Si tout est sain et que des adultes entrent encore, un mot aimable sur le palier vaut mieux qu’une accusation, et un courrier au gestionnaire complète la démarche.',
        photo: photoVille('mitry-mory', 'gare.jpg', 'Les quais et le bâtiment clair de la gare de Mitry - Claye', 'La **gare de Mitry - Claye**, aux Acacias : avant de soupçonner le voisin, on ouvre ses propres paquets.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Mitry_Claye_Mitry_Mory_1.jpg'),
      },
      {
        nom: 'Mitry-le-Neuf',
        texte: '**« Tu devais ranger le garage ! »** Ce quartier né des lotissements de l’entre-deux-guerres compte des pavillons avec dépendances. Le reproche contient une part de vérité technique : un sac de graines ouvert ou un tapis posé contre un mur peuvent suffire. Nous proposons une trêve. Pendant que l’un vide l’étagère, l’autre tient la lampe, et l’on regarde le fond des sacs avant de discuter de l’ordre. Nous traitons ensuite les fentes utiles, au garage comme dans la cuisine.',
        photo: photoVille('mitry-mory', 'mitry-neuf.jpg', 'La mairie annexe de Mitry-le-Neuf, en pierre et en brique', 'La **mairie annexe de Mitry-le-Neuf** : dans les pavillons du quartier, un sac oublié au garage peut entretenir les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_Annexe_Mitry_Neuf_-_Mitry-Mory_(FR77)_-_2023-10-29_-_2.jpg'),
      },
      {
        nom: 'La Reneuse et la Villette-aux-Aulnes',
        texte: '**« Tout est neuf, c’est impossible ! »** Le quartier de la **Reneuse** a vu le jour au début des années 2010. Un mur récent n’intéresse aucune mite, ni en bien ni en mal. Ce qui compte est arrivé avec les cartons : couverture de laine, épices, riz, fauteuil d’occasion. Dans une cuisine équipée, nous démontons ce qui peut l’être, taquets et charnières, puisque les larves de la mite alimentaire vont se transformer hors du paquet.',
      },
    ],
  },
  especes: {
    titre: 'Mites à Mitry-Mory : quatre photos pour mettre tout le monde d’accord',
    intro: 'Posez le téléphone au milieu de la table. L’un décrit, l’autre compare. Si la discussion continue après la quatrième image, envoyez-nous la vôtre : nous donnons un avis sans frais.',
    items: [
      {
        nom: 'Pièce à conviction de la cuisine : l’aile en deux tons',
        texte: 'Une moitié gris pâle, une moitié cuivrée : c’est la **mite alimentaire**. Personne ne l’a invitée. Elle a pondu entre 100 et 300 œufs dans une denrée, et l’éclosion a commencé au bout de deux jours, ou de deux semaines. Le paquet choisi peut être celui de n’importe qui, des céréales du matin aux croquettes du chien.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos : deux tons sur l’aile, et la discussion se déplace vers le garde-manger.' },
      },
      {
        nom: 'La preuve ancienne : un papillon sec',
        texte: '« Il était là quand nous sommes arrivés. » Peut-être. Un insecte mort n’a pas de date. Ce qui permet de trancher, c’est l’activité autour : larves **blanchâtres ou rosées** de 12 à 14 mm, fils de soie, grumeaux dans la semoule. Photographiez l’ensemble avant de passer l’éponge, surtout si vous êtes locataire et que le bail est récent.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : seule, elle ne prouve pas grand-chose, d’où l’intérêt d’inspecter les paquets voisins.' },
      },
      {
        nom: 'Le suspect de la chambre : petit, doré, furtif',
        texte: 'De 7 à 10 mm, sans tache ni bande, la **mite des vêtements** se dérobe quand la lumière s’allume. Celui qui dit l’avoir vue et celui qui dit qu’elle n’existe pas sont tous deux sincères. Pour départager, ouvrez l’armoire sans bruit, lampe basse, et déplacez un lainage. L’adulte ne mange rien ; il annonce des larves dans la fibre.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : si discrète que l’un la voit et que l’autre n’y croit pas.' },
      },
      {
        nom: 'Le trou contesté',
        texte: '« C’est la machine à laver. » « C’est ton sac à dos. » Un accroc est net et isolé. Une attaque de larves forme des plages irrégulières près d’un **revers** ou d’une **couture**, avec de la soie et des crottes de la couleur du tissu. Une troisième possibilité existe : l’anthrène, qui laisse des mues poilues et ne file pas.',
        photo: { ...PH_DEGATS, legende: 'Des **traces de mites sur une laine claire** : les petites crottes prises dans la trame innocentent la machine à laver.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites divisent les foyers mitryens, et ce qui les réconcilie',
    paras: [
      '**« Il fallait fermer les paquets. »** Oui, et un emballage d’origine ne ferme pas vraiment. Une pince, un élastique ou un rabat laissent un passage. Avec un tiers des résidences principales comptant cinq pièces ou plus (34,9 %, Insee), les provisions peuvent se répartir entre cuisine, cellier et sous-sol, chacun croyant que l’autre surveille. Une seule liste, collée à l’intérieur d’une porte, suffit à savoir ce que l’on possède. La fermeture hermétique fait le reste.',
      '**« On devrait tout jeter. » « On ne va quand même pas gaspiller ! »** Les deux camps ont une moitié de la réponse. On jette ce qui contient des larves, des fils ou des amas, et ce qui était ouvert juste à côté. On conserve les boîtes métalliques et les bocaux à joint qui n’ont rien. Un vêtement troué se répare parfois, un tapis rongé jusqu’à la trame, non. La décision se prend objet par objet, à la lumière du jour.',
      '**« Baisse le chauffage ! »** La mite alimentaire donne des papillons à partir d’environ 20 °C, et la mite des vêtements se développe au mieux vers 28 °C. Baisser d’un ou deux degrés ne supprimerait rien, puisque les larves resteraient sur leur réserve. Gardez une température qui vous convient et retirez la nourriture. C’est plus efficace, et cela évite une seconde dispute sur le thermostat.',
      '**« Je t’avais prévenu au printemps. »** La mémoire est mauvaise juge, et le cycle de la mite des vêtements brouille les dates : d’un mois à deux ans. L’infestation découverte en octobre a pu commencer bien avant. En cuisine, la règle est plus simple, car plus on voit d’insectes, plus l’installation est ancienne. Au lieu de refaire l’histoire, notez ce que vous observez à partir d’aujourd’hui et confiez-le au technicien.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Mitry-Mory (77290) : quatre actes, une sortie sans dispute',
    etapes: [
      { t: 'Acte un, chacun expose les faits', x: 'Au téléphone, haut-parleur bienvenu. Nous écoutons les deux versions, nous demandons une photo et nous donnons le nom de l’insecte. Le prix suit : **dès 120 € TTC** pour une cuisine ou une penderie, sur devis gratuit pour la maison entière ([prix d’une intervention contre les mites](/tarifs/mites)).' },
      { t: 'Acte deux, on ouvre tout', x: 'Le technicien inspecte denrées, meubles, tapis et réserves sans commenter le rangement. Il montre ce qu’il trouve. Une larve posée sur une feuille blanche a le mérite de clore les hypothèses, et le foyer cesse d’être une affaire d’opinion.' },
      { t: 'Acte trois, le traitement', x: 'Les fentes sont vidées à l’**aspirateur**, les supports résistants passent à la **vapeur sèche**, les textiles délicats partent au **froid**. Un **insecticide professionnel** peut être placé derrière une plinthe ou un caisson. Il ne touche ni les vêtements, ni la literie, ni ce qui se mange.' },
      { t: 'Acte quatre, on se met d’accord sur la suite', x: 'Des **pièges à phéromones** fournissent un arbitre muet : ils prennent des mâles, ou n’en prennent plus. Vous recevez une attestation et des règles de rangement acceptables par tous. La garantie est d’**un an**, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Mitry-Mory (77290) : cinq scènes types et leur dénouement',
    cas: [
      { t: '« C’est ta collection de farines »', x: 'Situation type : six farines pour le pain maison, dont trois ouvertes. L’autre moitié du couple réclame leur disparition. Dénouement : une seule est infestée. Elle part, ses deux voisines ouvertes aussi, les paquets scellés sont vérifiés puis versés en bocal. Le traitement porte sur l’étagère et ses fentes, et le pain continue.' },
      { t: '« Ta mère nous a donné ce tapis »', x: 'Imaginons un tapis de laine offert, posé sous une table basse. Il porte des fils et des zones rasées sur un bord. Dénouement : personne ne pouvait le voir sans le retourner. Aspiration des deux faces, vapeur sèche si les teintures tiennent, contrôle des plinthes. On peut le garder et remercier la donatrice.' },
      { t: '« Les ados mangent dans leur chambre »', x: 'Cas imaginé dans un pavillon : des papillons cuivrés à l’étage, loin de la cuisine. Sous un lit, un paquet de céréales au chocolat entamé. Dénouement : la chambre est inspectée comme une cuisine, moquette et bureau compris, puis traitée. La seule règle ajoutée est une boîte à couvercle, sans sermon.' },
      { t: '« Le bailleur dit que c’est de notre faute »', x: 'Dans cette situation type, un couple découvre des cocons derrière une crédence trois jours après avoir reçu les clés. Dénouement : photos datées, courrier, attestation décrivant l’état des fentes. La chronologie parle d’elle-même. Le traitement commence dans une cuisine encore vide, ce qui facilite le travail.' },
      { t: '« La livraison était abîmée », « Non, c’est votre réserve »', x: 'Supposons un commerçant et son fournisseur devant un sac de riz infesté. Dénouement : le lot est isolé avec son étiquette, les sacs plus anciens sont ouverts, le rayonnage inspecté. Nous constatons l’état du local et le traitons. La responsabilité commerciale, elle, se règle entre eux, sur la base de faits.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Mitry-Mory : qui paie, sans que cela tourne à la dispute ?',
    paras: [
      'Entre conjoints, colocataires ou parents et enfants, la loi ne tranche pas. Une clé simple : le traitement protège tout le logement, il se partage donc. Celui qui a acheté la farine n’a commis aucune faute, et celui qui possède le tapis non plus. Un prix connu dès le départ aide à s’entendre avant l’intervention.',
      'Entre locataire et propriétaire, un texte existe. La **loi du 6 juillet 1989**, dans son article 6, met à la charge du bailleur la remise d’un logement sans espèces nuisibles ni parasites, et cette condition fait partie de la décence. Des mites arrivées avec vos affaires restent à votre charge ; des mites présentes à l’entrée relèvent de lui. Une photo du premier jour évite un long échange de courriers.',
      'Entre copropriétaires, on s’adresse au **syndic** quand la source se situe dans un comble, un local ou une gaine commune. Le bailleur d’un lot peut récupérer auprès de son locataire la désinsectisation de ces parties. Nous avons réuni les situations les plus discutées dans un article : [nuisibles, qui doit payer ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mon conjoint dit que ce sont des mites alimentaires, moi des mites des vêtements : comment trancher ?', a: 'Regardez la couleur et la pièce. Aile grise puis cuivrée près des provisions : votre conjoint a raison. Aile dorée unie près d’un lainage : c’est vous. Il arrive aussi que les deux soient présentes. Notre page [sept différences entre les mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) sert d’arbitre.' },
    { q: 'Combien demander à chacun pour un traitement à Mitry-Mory ?', a: 'Le montant total commence à **120 € TTC** pour une pièce. Libre à vous de le partager. Une maison avec garage et cellier fait l’objet d’un devis, gratuit lui aussi. Une intervention le samedi coûte le même prix qu’en semaine.' },
    { q: 'La mite prouve-t-elle que l’un de nous fait mal le ménage ?', a: 'Non. L’insecte arrive avec une denrée, un lainage ou un objet, et s’installe là où la nourriture reste accessible. Une maison très propre peut être concernée. Le ménage aide à découvrir le problème plus tôt, ce qui est déjà un bon argument pour le partager.' },
    { q: 'Au Bourg, les mites peuvent-elles venir de la moisson ?', a: 'Rien ne permet de le dire. La mite alimentaire de nos cuisines vit dans des denrées stockées, à l’abri. Un bouquet d’épis séchés rapporté à la maison, en revanche, peut lui servir de nourriture. Inspectez-le au-dessus d’une feuille blanche ou renoncez-y pendant le traitement.' },
    { q: 'Aux Acacias, mon voisin refuse d’ouvrir sa porte : que faire ?', a: 'Restez factuel. Écrivez au bailleur ou au syndic ce que vous avez observé, ce que vous avez trié et depuis quand. C’est à lui de proposer une visite. Pendant ce temps, vos denrées en boîtes à joint ne nourriront pas les papillons qui passeraient chez vous.' },
    { q: 'Mes enfants ont peur des vers du plafond : que leur répondre ?', a: 'La vérité, qui est rassurante : ce sont de petites chenilles sorties d’un paquet, elles ne piquent pas et cherchent un coin pour faire leur cocon. Aspirez-les avec eux si cela les amuse. Puis cherchez ensemble l’aliment d’où elles sont parties.' },
    { q: 'Qui doit trier les vêtements, celui qui les porte ou celui qui les lave ?', a: 'Les deux ensemble, cela va plus vite. L’un étale les lainages près d’une fenêtre, l’autre lit les étiquettes. Trois piles suffisent : lavage à chaud, nettoyage à sec, froid. Le coton et le synthétique sans garniture animale n’entrent pas dans le jeu.' },
    { q: 'Mon mari veut utiliser une bombe : est-ce une bonne idée ?', a: 'Pas dans un placard à provisions, ni au-dessus d’une armoire. Le produit atteindrait quelques adultes, pas les larves dans leur nourriture, et pourrait se déposer sur ce que vous mangez ou portez. Mettez-vous d’accord sur une autre dépense : un tri, des boîtes et un traitement ciblé.' },
    { q: 'Ma belle-mère jure par les boules antimites : a-t-elle raison ?', a: 'Les habitudes ont changé. Une substance courante dans les anciennes boules, le paradichlorobenzène, est interdite comme biocide dans l’Union européenne depuis 2008. Quant au bois de cèdre, l’université du Kentucky le considère rarement efficace. Vous pouvez lui citer nos sources, en bas de page.' },
    { q: 'Le chat est-il responsable des mites à Mitry-le-Neuf ?', a: 'Le chat, non. Ses croquettes, peut-être. Elles font partie des aliments appréciés de la mite alimentaire, surtout dans un sac ouvert au garage. Versez-les dans un bac étanche et lavez l’ancien contenant avant de l’utiliser de nouveau.' },
    { q: 'Je veux garder le manteau de mon grand-père, ma famille veut le jeter : qui écouter ?', a: 'Attendez l’inspection. Un manteau dont la trame tient peut être nettoyé à sec, ou emballé et refroidi entre −18 et −20 °C pendant deux semaines ou davantage. Si le tissu cède sous les doigts, une photo et un morceau de doublure font parfois un meilleur souvenir.' },
    { q: 'Mon colocataire a vu un papillon et dit que c’est l’invasion : exagère-t-il ?', a: 'Un seul individu ne permet pas de conclure. Vérifiez les denrées et les lainages, puis comptez pendant quelques jours. Si d’autres arrivent, son inquiétude devient fondée : un nombre croissant de papillons indique une installation déjà ancienne.' },
    { q: 'Faut-il quitter la maison pendant l’intervention ?', a: 'En général non, mais tout dépend du traitement retenu. Aspiration, vapeur et froid laissent la maison accessible, pièce traitée mise à part. Avec un produit, le technicien annonce un délai de retour. Prévenez-nous si une personne allergique ou un animal vit sur place.' },
    { q: 'Peut-on dormir dans une chambre où il y a des mites des vêtements ?', a: 'Oui, elles ne piquent pas. Seule une réaction allergique est possible chez certaines personnes. Si quelqu’un se réveille avec des boutons, ne condamnez pas l’armoire : demandez un avis médical et faites examiner le lit pour écarter un autre insecte.' },
    { q: 'Combien de temps attendre avant de se réjouir ?', a: 'Laissez passer plusieurs semaines sans larve ni fil, avec un piège vide. Un cycle ordinaire de mite alimentaire dure une cinquantaine de jours. La mite des vêtements réclame davantage de patience, parfois jusqu’à la saison suivante.' },
    { q: 'Qui a raison : congélateur quatre jours ou deux semaines ?', a: 'Tout le monde. Quatre jours à −18 °C concernent un petit sac de graines, selon l’université du Kentucky. Deux semaines au minimum concernent les textiles, selon English Heritage. Écrivez la nature de l’objet et la date sur le sachet, cela évite de rouvrir le débat.' },
    { q: 'Les pièges ne prennent rien, donc nous n’avons rien ?', a: 'Pas forcément. Ils attirent les mâles d’une seule espèce. Un piège pour mites alimentaires ignore la mite des vêtements, et inversement. Une absence de capture rassure lorsque l’on n’observe pas non plus de larve, de soie ou de trou.' },
    { q: 'Pouvez-vous venir quand nous sommes tous les deux là ?', a: 'Oui. Les rendez-vous en soirée, le samedi et le dimanche existent pour cela, sans supplément. Les deux versions sont utiles, car l’un connaît la cuisine et l’autre les combles. À défaut, laissez une note à celui qui ouvrira la porte.' },
    { q: 'Vos conseils valent-ils aussi pour ma sœur à Villeparisis ?', a: 'Bien sûr, et sa ville a sa page : [mites à Villeparisis](/mites/villeparisis). Même chose pour [Claye-Souilly](/mites/claye-souilly) et [Tremblay-en-France](/mites/tremblay-en-france). Pour une autre commune, passez par notre [service contre les mites](/services/mites).' },
    { q: 'Qui doit appeler, et que faut-il dire ?', a: 'Celui des deux qui a l’insecte sous les yeux. Composez le **07 68 07 72 19** ou envoyez une photo par WhatsApp, avec le quartier, la pièce et ce que vous avez déjà fait. Le devis est gratuit, l’arbitrage aussi.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Mitry-Mory', 'secteurs, quartiers, gare de Mitry - Claye, histoire agricole, manifestations'),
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
      titre: 'Se débarrasser des mites à Mitry-Mory (77290) : 7 points sur lesquels s’entendre',
      points: [
        '**Personne n’est fautif** : l’insecte entre avec un achat, un cadeau ou un vieux textile.',
        '**Deux espèces, deux lieux** : provisions pour l’une, matières animales pour l’autre.',
        '**On cherche ensemble**, une lampe et une feuille blanche en main.',
        '**On jette l’infesté**, on garde ce qui était vraiment fermé.',
        '**On connaît le prix avant** : dès 120 € TTC la pièce ([tarifs détaillés](/tarifs/mites)).',
        '**On appelle tôt** : 7j/7, même en urgence le dimanche, sans majoration.',
        '**On garde l’attestation** : un an de garantie, en cas de désaccord ultérieur.',
      ],
    },
    barometre: 'Les faits qui départagent ont tous une origine vérifiable : chaque nombre de cette page se retrouve dans les sources. Pour préparer une discussion calme, l’un peut lire [les mites de la cuisine](/blog/mites-alimentaires-cuisine) pendant que l’autre lit [les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Toujours pas d’accord sur l’insecte ? Faites défiler ensemble les photos de [notre outil d’identification](/identifier-nuisible). Celui qui trouve gagne le droit de ne pas vider le placard du bas.',
    methodes: {
      titre: 'Élimination des mites : cinq méthodes pour des familles aux avis partagés',
      intro: 'L’un ne veut aucun produit, l’autre veut que ce soit réglé. Ces deux souhaits se concilient plus facilement qu’on ne le pense. Le technicien explique ce que chaque outil peut faire dans votre logement.',
      items: [
        { t: 'Pour celui qui veut agir tout de suite : le tri', x: 'Il ne réclame qu’un sac et de la lumière. L’aspiration des rainures et des charnières le complète, puis le contenu du bac ou le sac est sorti de la maison.' },
        { t: 'Pour celui qui refuse les produits : la vapeur sèche', x: 'Une chaleur vive, sans ajout chimique, sur les étagères, les plinthes et les tapis assez robustes. Dans certains cas, le traitement s’arrête là ; il faut pour cela que tout le foyer soit accessible.' },
        { t: 'Pour celui qui tient à ses affaires : le froid', x: 'Il préserve les tissus délicats. En échange, il faut accepter de ne pas revoir l’étole avant plus de deux semaines.' },
        { t: 'Pour celui qui veut une solution au fond des fentes : l’insecticide', x: 'Son usage reste localisé, décidé par un technicien certifié et expliqué à tous les occupants. Les surfaces de cuisine et le linge en sont exclus.' },
        { t: 'Pour celui qui demande des preuves : le piège', x: 'Il se consulte en famille, toujours à la même date de la semaine. Son verdict porte sur la présence de mâles, pas sur les œufs ni sur les larves.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi faire entrer un tiers neutre dans une histoire de mites à Mitry-Mory',
      items: [
        { t: 'Il n’accuse personne', x: 'Nous parlons de paquets, de fibres et de fentes. Le reste ne nous regarde pas.' },
        { t: 'Il nomme l’insecte', x: 'Une identification professionnelle arrête les suppositions et évite un achat inutile.' },
        { t: 'Il annonce son prix', x: 'Le coût est posé sur la table avant la venue, donc avant la discussion.' },
        { t: 'Il explique ses choix', x: 'Vapeur, froid, aspiration ou insecticide : chacun peut poser ses questions et obtenir une réponse.' },
        { t: 'Il sait se faire oublier', x: 'Sur demande, un véhicule sans inscription se gare devant chez vous, et la rue n’en saura rien.' },
        { t: 'Il laisse un écrit', x: 'L’attestation mentionne l’espèce et le traitement, utile face à un bailleur ou à un syndic.' },
      ],
    },
    attente: {
      titre: 'Avant le rendez-vous à Mitry-Mory : la trêve en dix consignes',
      faire: [
        'Désigner **une seule personne** pour noter les observations.',
        'Rassembler les paquets douteux dans un **même sac noué**.',
        'Mettre l’insecte sous un **verre** pour la photo.',
        'Isoler le lainage contesté dans une **housse étanche**.',
        'Demander aux **enfants** où ils gardent leurs biscuits.',
      ],
      eviter: [
        'Jeter les affaires de l’**autre** sans les lui montrer.',
        'Nettoyer les **traces** avant de les avoir photographiées.',
        'Traiter la cuisine à l’**aérosol** pour clore le débat.',
        'Transporter un tapis suspect à travers **toute la maison**.',
        'Accuser le **voisin** avant d’avoir vérifié ses propres réserves.',
      ],
      note: 'Et si tout le monde avait tort ? Des mues velues près d’une laine trouée désignent plutôt un troisième suspect, que présente notre article sur [l’anthrène des tapis](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Rien n’envenime une discussion comme un prix découvert à la fin. À Mitry-Mory, vous l’avez avant la visite, d’après vos photos, l’insecte reconnu et le nombre de pièces.',
    garantie: {
      titre: '« Je te l’avais dit, elles sont revenues ! » : la garantie d’un an à Mitry-Mory',
      paras: [
        'Avant de donner raison au pessimiste, regardez ce qui est revenu. Un papillon seul, peu après le traitement, sort sans doute d’un cocon plus ancien. Des larves récentes, une denrée neuve voilée de soie ou un trou frais racontent autre chose.',
        'Dans cette seconde hypothèse, un appel suffit. Notre garantie couvre **douze mois** : le technicien revoit les endroits déjà traités et ceux qui avaient été écartés, puis engage un second traitement si besoin. Personne n’a à prouver qu’il avait bien fermé le bocal.',
      ],
    },
    pros: {
      titre: 'Mites en entreprise à Mitry-Mory : éviter que chacun se renvoie la responsabilité',
      intro: 'Avec la zone de Mitry-Compans et celle de la Villette-aux-Aulnes, la commune compte des entrepôts, des commerces et des services. Une infestation peut y impliquer un fournisseur, un transporteur et un gérant. Un constat clair aide tout le monde.',
      items: [
        { t: 'Entrepôts et logistique', x: 'Palettes de denrées sèches, textiles en attente : nous localisons le lot actif et son voisinage, puis nous traitons le sol et les rayonnages libérés.' },
        { t: 'Restauration collective', x: 'Le règlement (CE) n° 852/2004 attend des procédures contre les nuisibles. Nous contrôlons l’économat et rédigeons un compte rendu que l’équipe peut classer.' },
        { t: 'Commerces de proximité', x: 'Un client rapporte un paquet infesté ? Mettez le reste du lot à l’écart. La visite porte sur le rayon, la réserve et les sacs plus anciens.' },
        { t: 'Costumes, associations et ateliers', x: 'Un vestiaire partagé mélange laine, feutre et plumes. L’examen se fait portant par portant, et chaque responsable repart avec les mêmes consignes.' },
      ],
    },
    prevention: {
      titre: 'Cinq règles de vie commune pour ne plus avoir de mites à Mitry-Mory',
      items: [
        { t: 'Celui qui ouvre ferme', x: 'Un paquet entamé rejoint une boîte à joint dans la foulée. La règle s’applique aux adultes aussi.' },
        { t: 'Celui qui porte lave', x: 'Un lainage mis plusieurs fois se nettoie avant d’être rangé pour la saison, puis entre dans une housse zippée.' },
        { t: 'Celui qui rapporte montre', x: 'Meuble, coussin, tapis ou manteau d’occasion passe par une inspection près de la porte.' },
        { t: 'Celui qui aspire pense aux bords', x: 'Plinthes, dessous de tapis, dos du canapé : le milieu de la pièce est la partie la moins utile.' },
        { t: 'Celui qui voit le dit', x: 'Un papillon signalé le soir même vaut une photo et une recherche. Le silence, lui, laisse grandir le foyer.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Mitry-Mory (77290) : appelez avant la prochaine scène',
      paras: [
        'Un repas de famille dans quelques heures, des larves dans le riz, un costume de cérémonie percé : le ton monte vite. Signalez l’**urgence**, nous répondons 7 jours sur 7, le soir et le week-end, au même tarif. La première consigne, donnée au téléphone, évite les gestes que l’on regrette.',
        'Faites le **07 68 07 72 19**, ou envoyez la photo sur WhatsApp. Un **exterminateur** vous dit ce qu’il reconnaît, ce qui peut attendre et le prix du traitement. La date convenue à Mitry-Mory met tout le monde d’accord sur au moins un sujet.',
      ],
    },
    mairieNote: 'La **mairie de Mitry-Mory** n’arbitre pas les questions de mites dans un logement privé. Elle peut en revanche recevoir un signalement si un local insalubre gêne plusieurs foyers, lorsque les échanges avec le **bailleur** ou le **syndic** n’ont rien donné.',
  },
}

export default fiche
