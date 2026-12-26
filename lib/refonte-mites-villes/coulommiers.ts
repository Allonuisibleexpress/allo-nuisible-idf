// Mites à Coulommiers (25/12/2026). Angle : la reconversion. Dans la ville dont la prison est devenue bibliothèque, on s’intéresse à ce qui a changé d’emploi (pièce, meuble, bocal, couverture) et à ce que les mites y ont gardé de l’usage précédent.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/coulommiers.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77131', 'Coulommiers')
const INSEE = { label: 'Insee, dossier complet, Coulommiers (77131) : logements par type, époque de construction, statut d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77131' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une chambre d’enfant devenue dressing, un cellier transformé en bureau, une couverture de laine qui finit dans le panier du chien : chez vous aussi, les choses changent de métier. À Coulommiers, où la prison abrite aujourd’hui des livres, nous posons une question simple avant de traiter des mites. À quoi servait cet endroit, avant ?',
  societe: {
    titre: 'Société de désinsectisation à Coulommiers (77120) : chercher les mites dans l’ancien usage des lieux',
    paras: [
      'Coulommiers sait donner une seconde vie à ses murs. L’ancienne prison prête des livres, la commanderie a servi de ferme après la Révolution, le domaine d’un château détruit est un parc. Dans un logement, le même mouvement se produit en plus petit, et il profite aux **mites**. On change la fonction d’une pièce sans vider tout à fait ce qui s’y trouvait : une étagère de cellier garde un fond de lentilles sous un classeur, une armoire à manteaux reçoit la vaisselle avec, au fond, une vieille étole.',
      'Le travail d’une **société de désinsectisation** ressemble alors à une petite enquête d’archives. Où étaient les provisions il y a cinq ans ? Où pendait le manteau de votre mère ? Pour les **16 374 Columériens** (Insee), répartis entre immeubles anciens, résidences et pavillons, la réponse mène parfois à un endroit où l’on n’aurait pas cherché. Le traitement vient après, sur un foyer connu.',
      'L’équipe est basée à Saint-Maurice et prend l’A4 puis l’ancienne nationale 34, sept jours par semaine ; chaque technicien possède le **Certibiocide**. Les mites ne sont d’ailleurs pas les seules à occuper un local délaissé. Bruits de pattes dans une grange : c’est l’affaire de la page [rats et souris à Coulommiers](/deratisation/coulommiers). Piqûres après l’arrivée d’un lit d’occasion : consultez [punaises de lit à Coulommiers](/punaises-de-lit/coulommiers).',
    ],
  },
  chiffres: [
    { valeur: '8 162', texte: 'logements à Coulommiers : 64,3 % d’appartements, 34,8 % de maisons, et des pièces qui peuvent un jour changer de fonction.', source: INSEE },
    { valeur: '554', texte: 'résidences principales de la ville datent d’avant 1919. En un siècle, la même pièce a pu être cuisine, atelier puis chambre.', source: INSEE },
    { valeur: '2 ans', texte: 'au plus pour un cycle de la mite des vêtements, contre un mois au plus court : une penderie transformée en placard à jouets peut donc rester habitée.', source: UKY_609 },
    { valeur: '20 °C', texte: 'environ, la chaleur nécessaire pour que la mite alimentaire devienne papillon. Un cellier froid que l’on chauffe pour en faire un bureau peut ainsi révéler des larves.', source: WIKI_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Coulommiers : cinq lieux qui ont changé de rôle, cinq façons de chercher',
    intro: 'La ville entoure le **Grand Morin** et ses bras, puis s’étend vers d’anciens hameaux devenus quartiers. Pour chaque secteur, voici un changement d’usage plausible, et ce qu’il peut cacher.',
    zones: [
      {
        nom: 'L’ancienne prison et les immeubles anciens',
        texte: 'Derrière un mur d’enceinte arrondi, la **prison** est devenue bibliothèque. Aux alentours, des logements ont pu, eux aussi, être redécoupés : une grande cuisine partagée en deux, un placard mural condamné par une cloison. Le vieux placard existe toujours, et la larve n’a que faire du nouveau plan. Si les papillons sortent d’une plinthe sans aliment à proximité, nous sondons ce qui se trouve derrière.',
        photo: photoVille('coulommiers', 'ancienne-prison.jpg', 'L’ancienne prison de Coulommiers et son mur d’enceinte, devenue bibliothèque', 'L’**ancienne prison devenue bibliothèque** : un logement redécoupé garde aussi des placards oubliés où vivent parfois des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancienne_prison_Coulommiers_10.jpg'),
      },
      {
        nom: 'Le théâtre et les bras du Grand Morin',
        texte: 'Le **théâtre municipal** et l’hôtel de ville se tiennent près de la rivière, au milieu des commerces. Une réserve de boutique devenue studio, une arrière-cuisine reprise comme débarras : au rez-de-chaussée, les fonctions tournent. Nous demandons quel commerce occupait les lieux. Une ancienne épicerie n’a pas les mêmes fentes à inspecter qu’un atelier de retouche, et le traitement s’en déduit.',
        photo: photoVille('coulommiers', 'theatre.jpg', 'La façade du théâtre municipal de Coulommiers', 'Le **théâtre de Coulommiers** : au centre, une réserve de commerce transformée en logement mérite un contrôle des fentes contre les mites.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Coulommiers_theatre.jpg'),
      },
      {
        nom: 'La commanderie et les pavillons voisins',
        texte: 'Fondée au XIIe siècle, la **commanderie** a été exploitée comme ferme après la Révolution, d’après Wikipédia. Des lotissements l’entourent. Dans un pavillon, la reconversion peut être celle du garage : une moitié devient cuisine d’été, atelier ou salle de jeux. Reste, le long du mur, l’étagère des croquettes et des graines. C’est elle que nous vidons en premier si des mites alimentaires volent dans la nouvelle pièce.',
        photo: photoVille('coulommiers', 'commanderie.jpg', 'Le logis de la commanderie de Coulommiers et sa tourelle de brique et de pierre', 'Le **logis de la commanderie**, longtemps ferme : un garage transformé garde lui aussi ses réserves de graines et leurs mites.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Commanderie_Coulommiers_logis.jpg'),
      },
      {
        nom: 'Le parc des Capucins',
        texte: 'Deux **pavillons de gardes** se reflètent dans l’eau : ils précédaient un château qui n’existe plus. Eux seuls ont survécu, et l’on oublie ce qu’ils gardaient. Chez vous, ce rôle peut revenir à une malle, dernier témoin d’un grenier vidé. Si elle contient de la laine, du feutre ou des plumes, elle peut nourrir des larves pendant que tout le reste de la maison a été refait. Ouvrez-la dehors, un jour sec.',
        photo: photoVille('coulommiers', 'capucins.jpg', 'Les deux pavillons des gardes de l’ancien château, au bord de l’eau dans le parc des Capucins', 'Les **pavillons des gardes** dans le parc des Capucins : une malle rescapée d’un grenier vidé peut entretenir des mites des vêtements.', 'MOSSOT', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Coulommiers_-_Parc_des_Capucins_-979.jpg'),
      },
      {
        nom: 'Les Templiers, le Theil, Vaux et Pontmoulin',
        texte: 'Le quartier des **Templiers**, né dans les années 1960, est chauffé par géothermie depuis une opération menée en 1979 et 1980. Le Theil, Vaux et Pontmoulin étaient des hameaux. Un appartement bien chauffé convient toute l’année à la mite alimentaire ; une ancienne maison de hameau lui offre plutôt des dépendances. Dans le premier cas nous ouvrons les placards, dans le second nous commençons par le tour des annexes.',
      },
    ],
  },
  especes: {
    titre: 'Mites à Coulommiers : reconnaître l’occupant avant de reconvertir la pièce',
    intro: 'Vous videz un placard pour lui donner un nouvel emploi ? Ces quatre indices disent s’il est encore occupé, et par qui.',
    items: [
      {
        nom: 'L’aile en deux morceaux',
        texte: 'Une partie claire, presque grise, puis une partie couleur de cuivre, comme si l’on avait collé deux ailes différentes. La **mite alimentaire** se pose à plat sur le mur, près de l’ancien garde-manger. Si la pièce ne contient plus de nourriture depuis longtemps, c’est qu’il en reste sous un meuble, dans une boîte décorative ou chez la voisine.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos : dans une pièce qui n’est plus une cuisine, elle trahit une réserve oubliée.' },
      },
      {
        nom: 'Le papillon desséché de l’étagère du haut',
        texte: 'Démonter un vieux placard fait tomber des insectes secs. La séparation entre la zone pâle et la zone foncée de l’aile suffit à nommer l’espèce. Cherchez à côté des **fourreaux de soie** vides, des grains collés entre eux, ou une chenille claire tirant sur le rose, longue d’un peu plus d’un centimètre : si elle bouge, le placard ne se reconvertit pas tout de suite.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sans vie** : sa présence dans un placard à démonter invite à examiner les trous et les joints.' },
      },
      {
        nom: 'La paillette qui n’aime pas le jour',
        texte: 'Dans l’armoire que vous destinez aux dossiers, un insecte couleur d’or, plus petit qu’un ongle, court se cacher. La **mite des vêtements** mesure 7 à 10 mm ; adulte, elle ne se nourrit pas. Ses larves, elles, mangent ce qui vient d’un animal. Un dossier en papier ne les intéresse pas, le vieux feutre du tiroir oui.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : elle habite encore l’armoire quand les lainages n’y sont plus tous.' },
      },
      {
        nom: 'Les traces sur la vieille étoffe',
        texte: 'Avant de transformer une couverture en coussin ou un manteau en doublure, tendez le tissu devant la fenêtre. Points de lumière, bande sans poil, minuscules **billes teintées comme la laine**, tubes blancs le long d’une couture : des larves y ont vécu. Des dépouilles brunes et hérissées, sans soie, désigneraient l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Une **étoffe de laine abîmée par des mites** : on la contrôle à contre-jour avant de lui donner un second usage.' },
      },
    ],
  },
  local: {
    titre: 'Quand un objet change d’emploi à Coulommiers, les mites peuvent suivre',
    paras: [
      '**La pièce.** Transformer un cellier en bureau, c’est ajouter du chauffage. Or la mite alimentaire ne donne un papillon qu’aux alentours de 20 °C. Des larves venues d’un ancien sac de farine peuvent donc se manifester après les travaux, au point que l’on accuse le parquet neuf. Avant de peindre et de poser les plinthes, aspirez chaque fente, chaque trou de cheville. Une fois la plinthe fixée, le même traitement demandera plus de temps.',
      '**Le meuble.** Un buffet de cuisine devient meuble de télévision, une bonnetière sert de vaisselier. La farine tassée dans la rainure n’a pas bougé. Le tissu qui tapisse le tiroir, s’il est en laine ou en feutre, non plus. Retournez les tiroirs, regardez le dos, passez l’embout plat dans les glissières. Ce contrôle vaut aussi pour un meuble que l’on vous donne : vous ignorez à quoi il servait.',
      '**Le textile.** Le pull usé devient chiffon, la couverture part dans la niche, le vieux tapis protège le sol du garage. À partir de ce moment, plus personne ne les lave ni ne les surveille. L’université du Kentucky compte précisément un vieux tapis relégué à la cave parmi les sources d’une infestation. Un lainage qui prend sa retraite a donc besoin d’un lavage avant, et d’une date de fin.',
      '**La boîte.** Un bocal de confiture reçoit de la semoule, une boîte à gâteaux en fer garde des boutons et des chutes de laine. Tout dépend du couvercle. Un pot en verre à joint protège bien des farines ; une boîte dont le couvercle joue laisse entrer une larve. Et si vous retrouvez des pastilles antimites d’une autre époque dans une boîte à couture, ne les utilisez pas.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Coulommiers (77120) : de l’histoire du lieu à sa remise en service',
    etapes: [
      { t: 'L’entretien, avant la lampe', x: 'Quelle pièce, quel usage aujourd’hui, quel usage hier ? Vous répondez par téléphone ou sur WhatsApp, avec une image de l’insecte ou du dégât. Nous nommons l’espèce et le prix suit : **dès 120 € TTC** pour une cuisine ou une penderie, un devis sans frais pour un logement complet ou un local d’activité ([tarif du traitement des mites](/tarifs/mites)).' },
      { t: 'La visite des deux époques', x: 'Le technicien inspecte ce qui se voit, puis ce qui a servi : ancien garde-manger, placard condamné, malle, dépendance. Il soulève les fonds, éclaire les joints, relève soies et cocons. En fin de visite, le foyer est situé, ou réduit à une ou deux zones.' },
      { t: 'Le nettoyage du passé', x: 'L’**aspiration** retire la poudre, les œufs et les cocons. La **vapeur sèche** traite bois, joints et tapis quand la matière la supporte. Le **froid** est réservé aux textiles que l’on veut garder. Un **insecticide** professionnel peut être déposé au creux des fentes ; les provisions, les habits et le lit restent hors de sa portée.' },
      { t: 'La remise en service', x: 'Le lieu peut prendre son nouvel emploi. Un **piège à phéromones** y surveille les mâles, l’attestation vous est remise et la **garantie d’un an** commence. Si besoin, un autre passage est programmé.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Coulommiers (77120) : cinq reconversions imaginées, cinq foyers',
    cas: [
      { t: 'Le cellier devenu bureau', x: 'Imaginons une pièce repeinte où des papillons tournent autour de l’écran. Aucun aliment en vue. Sous l’ancienne étagère, conservée pour les livres, des larves ont vécu dans une couche de farine tassée. On retire les livres, on aspire, on chauffe le bois à la vapeur, on traite les trous de fixation, et la bibliothèque reprend sa place.' },
      { t: 'La couverture du chien', x: 'Situation type : un vieux plaid de laine garnit le panier de l’animal, dans l’entrée. Les manteaux accrochés au-dessus se trouent. Le plaid est jeté ou lavé à chaud, le panier est aspiré, puis le traitement porte sur la plinthe et le bas du placard, l’animal étant tenu à l’écart.' },
      { t: 'La grange aménagée', x: 'Un ancien bâtiment agricole transformé en logement pourrait garder, sous sa toiture, les restes d’un nid. Plumes et débris y nourrissent des larves qui descendent vers les chambres. Après le départ des oiseaux, le nid s’enlève ; nous nettoyons le comble, puis les penderies situées dessous.' },
      { t: 'La commode aux nappes', x: 'Prenons une commode de famille qui rangeait des nappes et sert désormais de table à langer. Les tiroirs étaient doublés de feutre, et l’on y trouve des fils blancs. Le feutre s’arrache, les rainures s’aspirent, le bois reçoit la vapeur. Aucun produit n’est mis dans un tiroir destiné au linge du bébé.' },
      { t: 'La boutique transformée', x: 'Supposons un local où l’on vendait des graines et où l’on vend maintenant des vêtements. Les deux mites peuvent s’y succéder. Nous contrôlons les fentes laissées par l’ancien commerce et les portants du nouveau. Un devis fixe le traitement de la réserve et des cabines, en dehors des heures de vente.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Coulommiers : à qui la facture quand le problème date d’un usage ancien ?',
    paras: [
      'À Coulommiers, 57 % des ménages sont locataires (Insee, 2023), et la question revient donc vite. Un premier repère : ce que vous avez apporté vous revient. Un sac de croquettes, un tapis de famille, une provision de noix relèvent de l’occupant, qui règle le traitement.',
      'Un second repère : ce qui existait avant vous revient au propriétaire. La **loi du 6 juillet 1989**, à son article 6, veut qu’un logement soit loué sans espèces nuisibles ni parasites, et la règle du logement décent va dans le même sens, selon Service-public.fr. Si l’on vous loue un studio tiré d’une ancienne réserve et que des larves sortent des murs, faites des photos dès les premiers jours et adressez un courrier daté au bailleur.',
      'Dernier repère : une cave commune, un grenier partagé ou un local reconverti par la copropriété se gèrent collectivement. Le syndic commande l’intervention ; dans un immeuble loué, la désinsectisation des parties communes peut être récupérée dans les charges. Notre article sur [les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) détaille chaque situation.',
    ],
  },
  faq: [
    { q: 'Je transforme mon cellier en bureau : quand faut-il traiter les mites ?', a: 'Avant les finitions. Une fente ouverte s’aspire et se traite aisément, une plinthe neuve complique tout. Envoyez une photo de la pièce vide : nous vous dirons si un traitement est utile ou si un nettoyage soigné convient.' },
    { q: 'Quel est le prix d’une intervention contre les mites à Coulommiers ?', a: 'Le point de départ est de **120 € TTC**, pour une pièce. Une maison avec dépendances ou un commerce font l’objet d’un devis gratuit, que nous préparons d’après vos photos et vos réponses.' },
    { q: 'J’ai acheté une ancienne grange aménagée près de Coulommiers : par où une mite peut-elle arriver ?', a: 'Par la toiture si un nid y a été abandonné, par une réserve de grain oubliée, ou simplement avec vos propres cartons. Commencez par le comble et les placards sous pente. Un nid occupé se laisse en paix jusqu’au départ des oiseaux.' },
    { q: 'Mon appartement des Templiers est chauffé tout l’hiver : est-ce que cela change quelque chose ?', a: 'Oui. La mite alimentaire se développe et devient papillon à partir de 20 °C environ, quel que soit le mois. Le mode de chauffage n’y est pour rien, c’est la température de la cuisine qui compte.' },
    { q: 'Je veux faire un coussin avec un vieux manteau : comment m’assurer qu’il n’a pas de mites ?', a: 'Examinez-le à contre-jour, ouvrez la doublure, puis lavez-le à chaud si l’étiquette l’autorise. Sinon, congelez-le au moins deux semaines entre −18 et −20 °C dans un sac étanche. Vous couperez ensuite dans un tissu sûr.' },
    { q: 'Puis-je réutiliser un placard à provisions où j’ai trouvé des larves ?', a: 'Oui, une fois l’aliment infesté jeté, les étagères démontées, les trous aspirés et les surfaces sèches. Attendez de ne plus voir de papillon pendant plusieurs semaines avant d’y remettre des farines, et mettez-les en bocal.' },
    { q: 'Une armoire à vêtements devenue vaisselier peut-elle encore abriter des mites ?', a: 'C’est possible si elle contient un fond de feutre, un ruban de laine ou quelques plumes. La vaisselle ne les nourrit pas. Aspirez les angles et cherchez des fils blancs : sans nourriture ni soie, l’armoire est tranquille.' },
    { q: 'Mon chien dort sur une couverture en laine : dois-je la remplacer ?', a: 'Pas forcément. Une couverture lavée régulièrement attire peu les mites. C’est celle que l’on laisse des mois dans un panier inutilisé qui pose problème. Pensez aussi au coussin de plumes et au sac de croquettes voisin.' },
    { q: 'Le vieux tapis posé dans mon garage peut-il infester la maison ?', a: 'Oui, s’il contient de la laine. Les larves s’y nourrissent, et les adultes peuvent gagner une penderie. Déroulez-le dehors, regardez les bords et l’envers. S’il ne sert plus à rien, emballez-le avant de l’évacuer.' },
    { q: 'J’ai trouvé un sachet de lentilles dans un meuble chiné en Brie : est-ce grave ?', a: 'Le sachet part dans un sac noué. Cherchez ensuite des fils ou des cocons dans les tiroirs, avec une lampe. Si vous n’en voyez pas, aspirez et observez. Si vous en voyez, gardez le meuble hors de la cuisine et appelez-nous.' },
    { q: 'Les pots de confiture lavés protègent-ils la farine des mites ?', a: 'Oui si le couvercle ferme hermétiquement et n’est pas voilé. Versez-y une farine contrôlée, pas un reste douteux. Un bocal enferme aussi bien le problème que la solution : tout dépend de ce que l’on met dedans.' },
    { q: 'Peut-on garder un aliment après l’avoir mis au congélateur ?', a: 'Pour un petit sac de graines ou de noix, quatre jours à −18 °C tuent les insectes, d’après l’université du Kentucky. S’il contient déjà des fils, des mues ou des crottes, on ne le mange pas : il se jette.' },
    { q: 'La nuit, quelque chose me pique : est-ce une mite ?', a: 'Non, ni l’une ni l’autre ne pique. La mite des vêtements peut provoquer des réactions allergiques chez certaines personnes. Pour des piqûres, il faut chercher du côté de la literie, des animaux ou des moustiques.' },
    { q: 'Pourquoi voit-on des chenilles sur le mur plutôt que dans le paquet ?', a: 'Parce qu’elles ont fini de manger. La larve de la mite alimentaire quitte alors sa nourriture et monte chercher un coin de plafond où tisser son cocon. Le paquet d’où elle vient peut se trouver dans la pièce d’à côté.' },
    { q: 'Mettre du cèdre dans l’ancienne penderie, est-ce une bonne idée ?', a: 'Le cèdre donne rarement un résultat, selon l’université du Kentucky, et il ne tue pas des larves installées. Consacrez ce temps à l’aspirateur : bas du meuble, coins, dessous de la tringle, plinthe.' },
    { q: 'Que faire des boules antimites trouvées dans une boîte à couture ?', a: 'Ne les remettez pas dans une armoire. Les anciennes peuvent contenir du paradichlorobenzène, qui n’est plus autorisé comme biocide dans l’Union européenne depuis 2008. Refermez la boîte et ne vous en servez pas.' },
    { q: 'Faut-il vider toute la pièce avant l’arrivée du technicien ?', a: 'Non, dégagez seulement l’accès aux murs et au bas des meubles. Laissez les objets suspects là où ils sont, dans un sac fermé si vous le pouvez. Leur place nous aide à comprendre d’où viennent les larves.' },
    { q: 'Combien de temps les papillons continuent-ils à sortir après le traitement ?', a: 'Cela varie selon la chaleur et le nombre de cocons cachés. Quelques sorties sont possibles les premières semaines, puis elles doivent s’espacer. Si elles augmentent, prévenez-nous : la garantie couvre un an.' },
    { q: 'Vous déplacez-vous dans les villages autour de Coulommiers ?', a: 'Oui, dans tout le pays de Coulommiers et la Seine-et-Marne. La page [traitement des mites en Île-de-France](/services/mites) présente notre façon de travailler et la liste des villes déjà décrites ; pour un village qui n’y figure pas, un appel suffit.' },
    { q: 'Quelles informations donner pour obtenir un devis ?', a: 'La pièce, son ancien usage, ce que vous avez vu et depuis quand. Joignez deux photos, une de près et une de loin, au **07 68 07 72 19** sur WhatsApp, ou appelez ce même numéro. Le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Coulommiers', 'anciens hameaux, Grand Morin, commanderie, géothermie des Templiers, gare terminus'),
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
      titre: 'Se débarrasser des mites à Coulommiers (77120) : l’essentiel, avant de donner une nouvelle vie à un lieu',
      points: [
        '**Demander l’ancien usage** d’une pièce ou d’un meuble : le foyer s’y trouve peut-être.',
        '**Nourriture ou laine** : sans l’une ni l’autre, aucune larve ne se développe.',
        '**Traiter avant les travaux**, tant que fentes et trous sont accessibles.',
        '**Laver tout lainage** qui devient chiffon, coussin ou couverture d’animal.',
        '**Un prix clair** : 120 € TTC au départ pour une pièce, devis pour le reste ([tarifs](/tarifs/mites)).',
        '**Trois voies sans produit**, aspiration, vapeur et froid, avant l’insecticide ciblé.',
        '**Une urgence** se traite aussi le soir et le dimanche ; la garantie dure un an.',
      ],
    },
    barometre: 'Températures, durées et mesures sont tirées de publications universitaires, d’English Heritage, de l’Insee et de Wikipédia ; vous trouverez les liens sous les questions. Côté penderie, l’article [mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention) complète cette page.',
    interventionNote: 'Le placard que vous démontez abrite un insecte que vous ne reconnaissez pas ? Passez par [l’identification en photos](/identifier-nuisible). Pour séparer les deux papillons, lisez [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    methodes: {
      titre: 'Quelle méthode d’élimination des mites pour quel support, à Coulommiers ?',
      intro: 'Un même objet change de traitement quand il change d’emploi. Une couverture de lit et une couverture de garage n’ont pas la même valeur, et nous en tenons compte.',
      items: [
        { t: 'Bois ancien, rainures, planchers', x: 'Aspiration lente à l’embout plat, puis vapeur sèche après essai sur une partie cachée. Un bois ciré ou fendu nous fait préférer d’autres moyens.' },
        { t: 'Tapis et sièges que l’on garde', x: 'La vapeur traverse la trame et tue œufs et larves sur son passage. Les deux faces sont traitées, bords compris, puis le tapis sèche à plat.' },
        { t: 'Lainages fins, soie, plume, fourrure', x: 'Froid prolongé en sac étanche. C’est long, et cela convient bien à une pièce que l’on ne porte pas tous les jours. Un nettoyage à sec est l’autre possibilité.' },
        { t: 'Fentes, doublages, dos de meubles fixes', x: 'Un insecticide réservé aux professionnels, en quantité mesurée, là où rien d’autre ne pénètre. La pièce est vidée de ses denrées et de son linge auparavant.' },
        { t: 'La surveillance d’une pièce rénovée', x: 'Un piège à phéromones discret, posé à l’écart des courants d’air, capte les mâles et aide à vérifier que l’ancien foyer ne donne plus rien.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation pour des mites à Coulommiers',
      items: [
        { t: 'Nous écoutons l’histoire du logement', x: 'Quelques questions bien posées évitent de traiter la mauvaise pièce.' },
        { t: 'Nous nommons l’insecte', x: 'Mite de cuisine, mite de penderie, anthrène : trois noms, trois recherches.' },
        { t: 'Nous annonçons le prix', x: 'Il est fixé d’après vos photos. Le jour et l’heure ne le modifient pas.' },
        { t: 'Nous respectons vos projets', x: 'Peinture à venir, parquet à poser, chambre à préparer : le traitement s’insère dans votre calendrier.' },
        { t: 'Nous restons discrets', x: 'Un véhicule sans marquage est possible si vous le demandez.' },
        { t: 'Nous laissons une trace écrite', x: 'Attestation pour le propriétaire, le syndic ou un contrôle, et garantie d’un an.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Coulommiers : ne pas brouiller l’histoire du lieu',
      faire: [
        'Dresser un **petit plan** : pièce, usage actuel, usage passé.',
        'Fermer dans un sac **chaque aliment suspect** et l’étiqueter.',
        'Mettre les **étoffes trouées** à part, sans les secouer.',
        'Reporter la **pose des plinthes** ou la peinture de quelques jours.',
        'Prendre en photo **le dessous et le dos** des meubles concernés.',
      ],
      eviter: [
        'Condamner un placard au **ruban adhésif** en espérant affamer les larves.',
        'Offrir le meuble à un **voisin** pour s’en débarrasser.',
        'Traîner un vieux **tapis infesté** à travers les chambres.',
        'Diffuser un **aérosol** dans une pièce où l’on range à manger.',
        'Mélanger **chiffons de laine** et linge propre dans la même corbeille.',
      ],
      note: 'La couverture reconvertie perd ses poils mais ne montre aucune soie ? Il peut s’agir d’un coléoptère : notre article sur [les anthrènes et leur traitement](/blog/anthrenes-origine-traitement) vous aidera à trancher.',
    },
    tarifsIntro: 'Une penderie à Coulommiers ne demande pas le même travail qu’une grange aménagée. L’espèce, le nombre de pièces et l’accès aux fentes fixent le prix, que nous vous communiquons avant de nous déplacer.',
    garantie: {
      titre: 'Mites de retour à Coulommiers : la garantie suit le lieu, même s’il a encore changé',
      paras: [
        'Vous avez réaménagé la pièce après notre passage ? La garantie reste valable. Elle dure **un an** et concerne les mites du premier traitement, pas la disposition des meubles.',
        'Prévenez-nous dès que des larves apparaissent ou que le piège se remplit de nouveau. Nous comparons avec les notes du premier traitement, nous regardons ce qui est arrivé depuis, et nous revenons traiter si besoin.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels de Coulommiers : locaux repris, réserves transformées',
      intro: 'Ville-centre de son bassin de vie, Coulommiers réunit commerces, établissements scolaires et services. Un bail commercial change de titulaire, et la réserve garde ce que le précédent y a laissé.',
      items: [
        { t: 'Restaurants, crémeries, boulangeries', x: 'Avant l’ouverture, nous contrôlons plinthes, étagères et faux plafond de la réserve. L’hygiène des denrées, règlement (CE) n° 852/2004, suppose des locaux protégés contre les nuisibles.' },
        { t: 'Salles de spectacle et associations', x: 'Costumes de laine, chapeaux, rideaux épais : une malle à la fois, en commençant par celles que l’on n’ouvre plus.' },
        { t: 'Hébergements et gîtes', x: 'Une dépendance devenue chambre d’hôtes se vérifie entre deux séjours, tapis et couvertures compris. Le traitement est fixé sur devis.' },
        { t: 'Agences et bailleurs', x: 'Au changement de locataire, un contrôle des placards évite une réclamation. Notre offre aux [professionnels](/professionnels) précise les documents remis.' },
      ],
    },
    prevention: {
      titre: 'Cinq réflexes après l’élimination des mites, quand un objet change de fonction',
      items: [
        { t: 'Vider entièrement avant d’affecter', x: 'Une pièce reçoit son nouvel usage quand la dernière étagère a été vidée et aspirée.' },
        { t: 'Donner une fin aux chiffons', x: 'Un lainage usé sert un temps, se lave, puis part. Il ne s’accumule pas dans un seau au garage.' },
        { t: 'Garder l’alimentaire au même endroit', x: 'Plus les réserves se dispersent, plus elles s’oublient. Bocaux et boîtes à joint, dans une seule zone, sous vos yeux.' },
        { t: 'Étiqueter ce qui dort', x: 'Une date et un contenu sur chaque malle disent s’il y a de la laine, et depuis quand elle attend.' },
        { t: 'Aérer les tapis retirés du salon', x: 'S’ils servent encore, on les aspire dessus et dessous. S’ils ne servent plus, on ne les descend pas à la cave.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Coulommiers (77120) : quand la pièce doit servir demain',
      paras: [
        'Un local à livrer, une chambre à préparer avant une naissance, un costume de scène attaqué avant une représentation : l’**urgence** se comprend sans long discours. Nous sommes joignables tous les jours, soirs et fêtes inclus, sans supplément.',
        'Appelez le **07 68 07 72 19** ou envoyez l’image par WhatsApp. Votre **exterminateur** prend la route depuis Saint-Maurice : il vous dit ce qu’il faut isoler, propose une date et confirme le prix du traitement.',
      ],
    },
    mairieNote: 'Des mites dans un appartement ou une maison ne sont pas du ressort de la **mairie** de Coulommiers. Elle peut en revanche recevoir le signalement d’un logement indigne ou d’un bâtiment à l’abandon. Pour le reste, écrivez au **propriétaire** ou au **syndic**.',
  },
}

export default fiche
