// Mites au Bourget (25/12/2026). Angle : la liste de contrôle. Dans la ville du premier aéroport d’affaires d’Europe, on ne décolle pas sans avoir coché chaque point : même rigueur pour la cuisine et la penderie, avant, pendant et après le traitement.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/le-bourget.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93013', 'Le Bourget')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Farine : vérifiée. Croquettes : vérifiées. Dessous du tapis : personne n’y a pensé. Au Bourget, ville d’aviation, une liste de contrôle vaut mieux qu’un grand ménage au hasard. Envoyez une photo : nous nommons la mite, nous cochons chaque cachette, et nous traitons ce qui n’est pas conforme.',
  societe: {
    titre: 'Société de désinsectisation au Bourget (93350) : les mites, point de contrôle après point de contrôle',
    paras: [
      'Avant un vol, on ne se demande pas si l’on « croit » que tout va bien : on vérifie, dans l’ordre, et l’on coche. **Le Bourget**, qui vit à côté de son aéroport depuis 1919, connaît cette discipline. Nous l’avons adoptée contre les mites, parce que l’échec classique vient d’une case sautée : un paquet non ouvert, un tapis non soulevé, un carton que l’on s’est promis de regarder plus tard.',
      'Deux listes existent, une par insecte. **Liste cuisine** pour la mite alimentaire : farines, fruits secs, chocolat, légumineuses, croquettes, puis les angles où se fixent les cocons. **Liste textiles** pour la mite des vêtements : lainages, soie, fourrure, plumes, feutre, puis les bords de tapis. Confondre les deux documents fait perdre des semaines. Notre **société de désinsectisation** commence donc par vous dire laquelle prendre.',
      'Le reste est affaire de terrain. Sur **2,08 km²**, l’Insee compte **15 925 habitants**, partagés entre le Haut-Bourget à l’ouest et la Molette à l’est. Nos techniciens titulaires du **Certibiocide** rejoignent la ville depuis Saint-Maurice, la semaine comme le week-end. Et si l’insecte se cache dans le matelas plutôt que dans l’armoire, changez de dossier : voici la page [punaises de lit au Bourget](/punaises-de-lit/le-bourget).',
    ],
  },
  chiffres: [
    { valeur: '7 660', texte: 'habitants au km² au Bourget : dans un immeuble, la liste s’étend parfois au palier et à la cave.', source: GEO },
    { valeur: '10 %', texte: 'des logements de la ville étaient vacants en 2020 : un logement resté fermé se contrôle avant d’y ranger quoi que ce soit.', source: wiki('Le Bourget', 'habitat et logement') },
    { valeur: '50 jours', texte: 'en valeur typique pour un cycle complet de mite alimentaire : une case oubliée se rappelle à vous moins de deux mois plus tard.', source: WIKI_EN_PLODIA },
    { valeur: '4 jours', texte: 'au congélateur à −18 °C pour un petit sac de graines suspect : un contrôle simple, à noter sur la porte.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites au Bourget : la case à cocher en premier selon votre adresse',
    intro: 'L’ancienne nationale 2 coupe la commune en deux. De part et d’autre, on trouve des immeubles, quelques rues de maisons, des zones d’activité et un quartier neuf. La liste reste la même, mais elle ne commence pas partout par la même ligne.',
    zones: [
      {
        nom: 'Le Haut-Bourget, côté hôtel de ville',
        texte: 'À l’ouest de l’avenue de la Division-Leclerc, les logements collectifs occupent une bonne place. **Première case : la cuisine et ses voisines.** Un papillon peut entrer par une porte palière laissée ouverte. Nous examinons vos denrées, puis la gaine technique et le dessus des meubles hauts. Rien chez vous, des pyrales chaque soir ? Il faut alors étendre la liste à l’étage, et le gestionnaire de l’immeuble devient un partenaire utile.',
        photo: photoVille('le-bourget', 'hotel-de-ville.jpg', 'L’hôtel de ville en brique du Bourget et ses bacs de plantes rouges', 'L’**hôtel de ville du Bourget** : dans les immeubles voisins, la première case à cocher contre les mites est la réserve de la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Le_Bourget_(FR93)_-_2022-08-01_-_1.jpg'),
      },
      {
        nom: 'La place du Marché et ses commerces',
        texte: '**Première case : ce qui vient d’être acheté.** Riz au poids, amandes, épices, farine complète : une mite alimentaire peut se trouver dans n’importe lequel de ces produits, sans que le vendeur le sache. Au retour, on ne range pas, on contrôle. Les commerçants, eux, inscrivent sur la liste les sacs entamés, les fonds de bacs et la réserve. Nous intervenons hors des heures de vente pour ne pas immobiliser l’étal.',
        photo: photoVille('le-bourget', 'place-du-marche.jpg', 'Des magnolias et une halle en lames de bois sur la place du Marché, au Bourget', 'La **place du Marché** : contrôler ses achats avant de les ranger est le premier point de la liste contre les mites alimentaires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_March%C3%A9_-_Le_Bourget_(FR93)_-_2022-08-01_-_1.jpg'),
      },
      {
        nom: 'La gare, la Molette et le quartier neuf',
        texte: 'Autour de la gare du RER B et du T11, un quartier est sorti de terre entre **2003 et 2008**. Un bâtiment récent n’arrive pas avec des mites, mais ses habitants, eux, arrivent avec des affaires. **Première case : les cartons.** Celui de la cuisine, avec son paquet de semoule de l’ancien logement ; celui des pulls, jamais rouvert. Un carton d’emménagement encore fermé un an après mérite une croix rouge.',
        photo: photoVille('le-bourget', 'gare.jpg', 'La façade claire de la gare du Bourget, dans le quartier de la Molette', 'La **gare du Bourget** : près des logements récents de la Molette, les cartons d’emménagement sont la première case à vérifier.', 'Hegor', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:RER-LB-Ext.jpg'),
      },
      {
        nom: 'Les rues de maisons et les villas de meulière',
        texte: 'Les maisons représentent **16 %** des logements, selon Wikipédia. Certaines, en pierre meulière, ont une charpente ancienne et une cave. **Première case : le haut et le bas**, avant les pièces à vivre. Un nid abandonné sous le débord du toit, un tapis de laine plié à la cave et la mite des vêtements a deux adresses de rechange. Tant qu’elles ne sont pas vérifiées, traiter la chambre reste un pari.',
        photo: photoVille('le-bourget', 'meuliere-rn2.jpg', 'Une villa de meulière à toit de tuiles et cheminées de brique, près de l’ancienne nationale 2', 'Une **villa de meulière** près de l’ancienne RN 2 : toiture et cave s’inspectent avant la penderie.', 'Ykmyks', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Le_Bourget_-_Meuli%C3%A8re_pr%C3%A8s_de_la_RN2.jpg'),
      },
      {
        nom: 'Le musée de l’Air, les expositions et les zones d’activité',
        texte: 'Hôtels, traiteurs, stands, entrepôts : autour du **parc des expositions** et du **musée de l’Air**, les métiers varient et les listes aussi. **Première case : le stock dormant.** Une moquette roulée, des nappages, un carton de biscuits d’accueil, un lot de feutre publicitaire. Entre deux événements, personne ne passe devant. Nous établissons un relevé pour chaque local, puis nous chiffrons.',
        photo: photoVille('le-bourget', 'musee-air.jpg', 'L’entrée du musée de l’Air et de l’Espace au Bourget, avec ses avions et une fusée', 'Le **musée de l’Air et de l’Espace** : un pays de procédures, dont nous reprenons le principe pour contrôler un logement infesté.', 'ignis', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_de_l%27Air_et_de_l%27Espace_Le_Bourget_FRA_001.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier les mites au Bourget : la fiche signalétique en quatre vues',
    intro: 'Cochez ce que vous voyez. Deux couleurs sur l’aile ? Lisez les deux premières vues. Un seul ton doré ? Passez à la troisième. Aucun insecte, mais un vêtement abîmé ? Allez droit à la dernière.',
    items: [
      {
        nom: 'Vue 1 : ailes au repos, deux teintes',
        texte: 'Base **gris clair** : cochée. Extrémité **cuivrée** : cochée. Vol dans la cuisine ou le cellier : coché. Trois réponses positives désignent la **pyrale des fruits secs**, alias mite alimentaire. Il lui faut environ **20 °C** pour donner des adultes, ce qu’un appartement chauffé lui fournit en décembre comme en juin.',
        photo: { ...PH_PYRALE, legende: 'Vue 1, la **pyrale au repos** : base grise, bout cuivré, deux cases cochées pour la mite alimentaire.' },
      },
      {
        nom: 'Vue 2 : le même insecte, sans vie',
        texte: 'Trouvé sur une tablette ou dans un plafonnier, il se vérifie à la loupe d’un téléphone : la frontière entre les deux couleurs ne disparaît pas. Ajoutez alors trois contrôles : des **fils** dans la farine, des **grains soudés**, une **larve pâle ou rosée** en route vers le plafond. Un seul suffit pour déclarer le placard non conforme.',
        photo: { ...PH_PLODIA, legende: 'Vue 2, une **pyrale morte** : la frontière entre les deux teintes de l’aile permet encore de cocher la bonne espèce.' },
      },
      {
        nom: 'Vue 3 : petit, doré, pressé de disparaître',
        texte: 'Entre **7 et 10 mm**, un reflet de paille, aucun motif : c’est la **mite des vêtements**. Elle évite les lampes et se glisse entre deux cintres. Chaque femelle dépose **40 à 50 œufs**. Ne cherchez pas ce qu’elle mange, l’adulte ne se nourrit pas ; cherchez ce que mangeront ses larves.',
        photo: { ...PH_TINEOLA, legende: 'Vue 3, la **mite des vêtements** : un seul ton doré, et l’habitude de filer vers l’ombre.' },
      },
      {
        nom: 'Vue 4 : le textile abîmé',
        texte: 'Contrôlez le col, le revers, la couture d’épaule. Des poils manquants, un trou, un **tube de soie** collé au tissu, des grains de la **même couleur que le vêtement** : quatre cases qui accusent les larves de mites. Si seules des enveloppes velues restent sur place, changez de fiche et prenez celle de l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Vue 4, une **laine rongée** : trou, grains et soie sont les trois contrôles qui confirment les mites.' },
      },
    ],
  },
  local: {
    titre: 'Les cases que l’on oublie, et par où les mites reviennent au Bourget',
    paras: [
      'La case **« animaux »**. On inspecte la farine des humains, jamais celle du chat. Les croquettes et les graines pour oiseaux figurent pourtant en bonne place parmi les denrées attaquées. Un sac ouvert, posé sur un balcon ou dans un débarras, entretient des larves pendant des mois. Même oubli avec le lait en poudre d’un enfant qui a grandi, ou avec les épices achetées pour une seule recette.',
      'La case **« décoration »**. Un épi de blé dans un vase, une couronne séchée sur la porte, un tapis mural de laine : ces objets passent pour du mobilier. Pour une mite, ce sont des repas. La différence avec un paquet de riz, c’est que personne ne les ouvre et que personne ne les finit.',
      'La case **« logement vide »**. Selon Wikipédia, un logement bourgetin sur dix environ était vacant en 2020. Si vous reprenez un appartement resté fermé, ses placards peuvent garder des cocons, et ses moquettes de la laine infestée. Ouvrir, éclairer, aspirer, attendre la réponse, puis emménager : dans cet ordre, l’affaire reste petite.',
      'La case **« après »**, enfin. Le tri a été fait, plus un papillon en vue, on ferme le dossier. Or une larve nourrie peut s’être retirée dans une fente avant le tri, et la mite des vêtements boucle son cycle en un mois ou en **deux ans**, selon la nourriture et la chaleur. Une infestation se clôt avec un contrôle, pas avec une impression.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites au Bourget (93350) : quatre feux verts avant de clore le dossier',
    etapes: [
      { t: 'Feu vert n° 1 : l’espèce est nommée', x: 'Vos photos nous parviennent par WhatsApp. Nous répondons par un nom, un premier conseil et un montant : **120 € TTC au minimum, pour une pièce**. Les surfaces plus grandes et les sites professionnels passent par un devis, sans engagement ni frais. Voir [les prix du traitement anti-mites](/tarifs/mites).' },
      { t: 'Feu vert n° 2 : le foyer est localisé', x: 'Le technicien déroule sa liste pièce après pièce et vous donne le résultat au fur et à mesure. Paquet conforme, étagère à revoir, tapis à isoler. Quand une ligne coince, on s’y arrête. Aucun produit ne sort de la mallette tant que le foyer n’est pas délimité.' },
      { t: 'Feu vert n° 3 : le traitement est terminé', x: 'Retrait du support infesté, **aspiration** des refuges, **vapeur sèche** là où la matière l’autorise, **mise au froid** des textiles fragiles, puis **insecticide** en points précis si les larves se sont éparpillées. Une dernière relecture vérifie que nulle denrée, nul vêtement, nulle literie n’a été exposé.' },
      { t: 'Feu vert n° 4 : le contrôle est bon', x: 'Les pièges à phéromones restent quelque temps. Ils ne concernent que les mâles et ne valent que comme indicateurs. La **garantie de douze mois** couvre un retour des insectes, et l’attestation est établie si vous en avez besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites au Bourget : cinq dossiers fictifs, passés à la liste',
    cas: [
      { t: 'Dossier A : la cuisine « impeccable »', x: 'Tout est lavé, tout brille, et un papillon passe chaque soir. Dans cet exemple inventé, dix-neuf cases sont vertes. La vingtième, le sac de croquettes derrière la porte, est rouge. Il part dehors dans un emballage fermé, puis les fentes autour reçoivent un traitement mécanique.' },
      { t: 'Dossier B : l’uniforme de laine', x: 'Une veste de cérémonie, portée deux fois l’an, sort de sa housse avec des trous au revers. La housse n’était pas fermée jusqu’en haut. Nous examinerions la penderie entière et le tapis dessous, car un vêtement isolé n’est peut-être pas le seul à avoir servi de table.' },
      { t: 'Dossier C : l’appartement rouvert', x: 'Supposons un logement vide depuis des mois, repris par une jeune famille. Des ailes sèches jonchent le rebord d’une fenêtre. Le bon moment pour traiter est maintenant, avant les meubles : placards nus, sols dégagés, aucune denrée. Des photos partent chez le propriétaire en parallèle.' },
      { t: 'Dossier D : la chambre d’hôtel près des expositions', x: 'Une couverture de laine rangée au-dessus de la penderie présente des zones claires. Cas type d’un textile de rechange dont personne ne vérifie l’état. Inspection de la lingerie, tri des couvertures, vapeur sur les moquettes : la chambre rouvre après le délai donné par le technicien.' },
      { t: 'Dossier E : le tri refait deux fois', x: 'Imaginons une cliente qui a jeté pour rien des paquets sains, faute d’avoir identifié l’insecte. Ses « mites de cuisine » étaient dorées : elles venaient d’un coussin de plumes posé sur la chaise. La liste cuisine était parfaite, simplement ce n’était pas la bonne.' },
    ],
  },
  quiPaie: {
    titre: 'Facture d’un traitement contre les mites au Bourget : trois cas à distinguer',
    paras: [
      '**Cas 1, l’insecte est venu après vous.** Il est arrivé dans un achat, un vêtement ou un tapis. Locataire ou propriétaire, l’occupant prend alors le traitement en charge, comme pour l’entretien courant de son logement.',
      '**Cas 2, l’insecte était là avant vous.** Un bailleur doit délivrer un logement décent, sans infestation d’espèces nuisibles ou parasites : c’est la loi du 6 juillet 1989, article 6. Un appartement longtemps vacant mérite, à ce titre, un examen attentif le jour de l’état des lieux. Toute remarque se fait par écrit et avec photos.',
      '**Cas 3, l’insecte vient des communs.** Cave collective, local de rangement, toiture : c’est au syndic ou au bailleur social d’agir. La dépense de désinsectisation peut ensuite figurer dans les charges récupérables. Pour rédiger votre demande, appuyez-vous sur notre article [nuisibles en location : qui règle quoi](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Par quel placard commencer quand des papillons volent dans ma cuisine ?', a: 'Par celui qui contient les produits ouverts les plus anciens. Contrôlez farine, semoule, céréales, fruits secs et chocolat, puis les épices et le thé. Passez ensuite aux croquettes. Notez chaque paquet vérifié : cela évite de refaire deux fois la même étagère en oubliant sa voisine.' },
    { q: 'Quel tarif prévoir au Bourget pour une élimination de mites ?', a: 'Le premier prix est de **120 € TTC** et correspond à une pièce. Au-delà, un devis gratuit précise le montant avant la visite. Pour comprendre ce qui le fait varier, consultez la page [tarif mites](/tarifs/mites).' },
    { q: 'J’emménage à la Molette dans un immeuble récent : suis-je à l’abri ?', a: 'Un bâtiment récent a moins de fentes, mais les mites arrivent dans les affaires. Ouvrez les cartons de cuisine le premier jour, jetez les paquets déjà entamés dont vous doutez et contrôlez vos lainages avant de les suspendre.' },
    { q: 'Les immeubles du Haut-Bourget se transmettent-ils les mites d’un étage à l’autre ?', a: 'La mite alimentaire peut voler jusqu’à une cuisine voisine. Elle ne traverse pas une dalle, elle profite d’une porte, d’une fenêtre ou d’un conduit. Si plusieurs logements sont concernés, un signalement commun au gestionnaire accélère les choses.' },
    { q: 'Ma maison en meulière a une cave humide : est-ce ce qui attire les mites ?', a: 'Ce n’est pas l’humidité que nous regardons en premier, c’est la nourriture. Une cave sans laine, sans plumes et sans denrées n’a rien à offrir à une mite. Avec un tapis, des coussins ou un sac de graines, elle devient une ligne prioritaire de la liste.' },
    { q: 'Vous déplacez-vous dans les hôtels et sur les stands du parc des expositions ?', a: 'Oui, sur devis. Nous nous calons entre deux séjours ou deux événements, y compris le dimanche. Moquettes, tentures, réserves de boissons chaudes et de biscuits se vérifient chacune avec leur propre méthode.' },
    { q: 'Je loue un appartement resté longtemps inoccupé : que dois-je vérifier le premier jour ?', a: 'L’intérieur des meubles hauts, les trous de tablettes, les angles du plafond, le bord des moquettes et le placard d’entrée. Cherchez des ailes sèches, de la soie, de petits étuis. Photographiez avant de nettoyer, sinon la preuve disparaît avec la poussière.' },
    { q: 'Le bruit et les vibrations des avions gênent-ils les mites ?', a: 'Rien dans les sources que nous utilisons ne permet de le dire. Ce qui les fait partir, c’est la disparition de leur nourriture et le traitement de leurs cachettes. Mieux vaut compter là-dessus.' },
    { q: 'Comment distinguer une mite d’un anthrène sans être spécialiste ?', a: 'Cherchez la soie. Présente, sous forme de tube ou de voile, elle indique une mite. Absente, avec des mues couvertes de poils, elle oriente vers l’anthrène. Une page explique [son origine et son traitement](/blog/anthrenes-origine-traitement).' },
    { q: 'Le lave-linge suffit-il pour un pull troué ?', a: 'Pour ce pull-là, un lavage à chaud détruit les larves si l’étiquette le permet. Il ne fait rien pour le reste de l’armoire, le tapis ou les fentes. Un vêtement propre remis dans un meuble encore habité sera de nouveau exposé.' },
    { q: 'Que faire d’un manteau que l’on ne peut ni laver ni chauffer ?', a: 'Deux solutions : le nettoyage à sec, ou le froid. Dans le second cas, emballez-le hermétiquement et laissez-le **quinze jours au minimum entre −18 et −20 °C**. À la sortie, attendez qu’il ait repris la température de la pièce pour ouvrir le sac.' },
    { q: 'Combien de papillons faut-il voir avant de s’inquiéter ?', a: 'Un seul justifie un contrôle des denrées. Plus on en voit, plus l’installation est ancienne, observe l’université du Kentucky. Ne tenez pas un décompte pendant des mois : ouvrez les paquets dès le premier signalement.' },
    { q: 'Les pièges à phéromones vendus en rayon peuvent-ils me dépanner ?', a: 'Ils renseignent, sans régler l’affaire. Seuls les mâles s’y collent, jamais les larves, ni les femelles. Le danger est de croire le problème contenu parce que le carton se remplit. Un vrai traitement passe par le foyer.' },
    { q: 'Faut-il mettre les épices au réfrigérateur ?', a: 'Ce n’est pas nécessaire. Un pot bien fermé, daté, fini avant d’en ouvrir un second fait déjà le travail. Les épices achetées en grand sachet se transvasent après contrôle. Un doute sur un petit volume ? Le congélateur, quatre jours à −18 °C.' },
    { q: 'Ma fille est asthmatique : quelle méthode proposez-vous ?', a: 'Dites-le nous dès le premier appel. Aspiration, tri, vapeur sèche et froid se passent de tout produit et couvrent une grande partie des situations. Demandez aussi l’avis de son médecin, car la mite des vêtements peut provoquer des réactions allergiques.' },
    { q: 'Les larves peuvent-elles vivre dans un canapé en tissu synthétique ?', a: 'Elles digèrent les matières animales, pas le polyester. Mais un canapé peut cacher un garnissage de plumes, une doublure de laine ou un vieux plaid glissé sous l’assise. C’est le dessous qu’il faut inspecter, pas le dessus.' },
    { q: 'Combien de temps faut-il pour savoir si le traitement a marché ?', a: 'Les captures et les observations doivent décroître au fil des semaines. Un cycle de mite alimentaire tourne autour de cinquante jours, ce qui donne un premier repère. Pour les textiles, on reste attentif plus longtemps, l’insecte étant plus lent.' },
    { q: 'Peut-on obtenir une intervention discrète au Bourget ?', a: 'Oui. Demandez un véhicule banalisé au moment de la réservation. Avoir des mites ne dit rien de votre façon de tenir la maison, mais vous n’avez pas à l’expliquer au voisinage.' },
    { q: 'Couvrez-vous les villes autour du Bourget ?', a: 'Oui : les pages [mites à Drancy](/mites/drancy), [mites à Dugny](/mites/dugny), [mites à La Courneuve](/mites/la-courneuve) et [mites au Blanc-Mesnil](/mites/le-blanc-mesnil) décrivent notre travail chez les voisins directs. Pour une vue d’ensemble : [le service contre les mites](/services/mites).' },
    { q: 'En cas d’urgence, quelles informations vous donner d’emblée ?', a: 'Une image nette, le nombre de pièces, votre étage, et la liste de ce que vous avez déjà jeté. Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp. Plus la première description est précise, plus le devis l’est aussi, et plus le traitement peut démarrer tôt.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Le Bourget', 'aéroport, quartiers du Haut-Bourget et de la Molette, logement'),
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
      titre: 'Se débarrasser des mites au Bourget (93350) : la fiche réflexe en 7 lignes',
      points: [
        '**Espèce** : deux teintes sur l’aile, cuisine ; un ton doré, textiles.',
        '**Foyer** : à trouver avant tout traitement, sinon l’insecte revient.',
        '**Cases oubliées** : croquettes, décorations séchées, cartons, dessous de tapis.',
        '**Moyens** : aspirateur, vapeur sèche, froid, insecticide ciblé, pièges témoins.',
        '**Interdits** : aucun produit sur la nourriture, le linge porté ou le lit.',
        '**Budget** : une pièce dès 120 € TTC, le reste sur devis ([voir la grille](/tarifs/mites)).',
        '**Joignable** : tous les jours en urgence, week-end au même tarif, garantie 1 an.',
      ],
    },
    barometre: 'Chaque durée et chaque température inscrites sur cette page renvoient à une référence publique. Pour préparer votre propre liste, ouvrez aussi [le guide des mites de cuisine](/blog/mites-alimentaires-cuisine) ou [celui des mites de penderie](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'La fiche signalétique ne colle pas avec votre insecte ? Il s’agit peut-être d’autre chose. L’outil [identification des nuisibles](/identifier-nuisible) permet d’écarter les sosies un par un.',
    methodes: {
      titre: 'Les cinq instruments du technicien contre les mites au Bourget',
      intro: 'Chacun a une fonction et une limite. Les connaître permet de comprendre pourquoi le technicien prend l’un et laisse l’autre dans le véhicule.',
      items: [
        { t: 'Aspirateur à embout fin', x: 'Fonction : retirer œufs, larves, toiles et cocons des endroits étroits. Limite : ne pénètre pas dans un paquet ni dans une doublure. Le sac usagé est fermé et sorti du logement.' },
        { t: 'Générateur de vapeur sèche', x: 'Fonction : détruire par la chaleur, sans produit, sur bois, joints, tapis et sièges résistants. Limite : ne laisse aucune protection derrière lui, et abîmerait certaines soies.' },
        { t: 'Congélation des textiles', x: 'Fonction : sauver laine fine, plume et fourrure. Limite : le temps, au moins deux semaines sous une enveloppe étanche.' },
        { t: 'Insecticide professionnel', x: 'Fonction : atteindre des larves dispersées derrière un meuble fixe ou sous une plinthe. Limite : réservé aux fentes, appliqué uniquement par un technicien certifié, avec un délai à observer ensuite.' },
        { t: 'Piège à phéromones', x: 'Fonction : mesurer. Limite : ne capture que des mâles, et ne fait donc pas disparaître une population. C’est un voyant, pas un moteur.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi cocher notre société de désinsectisation au Bourget',
      items: [
        { t: 'Certification : oui', x: 'Nos techniciens possèdent le Certibiocide, exigé pour manier les produits professionnels.' },
        { t: 'Prix annoncé : oui', x: 'Le montant est donné avant le déplacement, et rien ne s’y ajoute parce que c’est dimanche.' },
        { t: 'Recherche complète : oui', x: 'Cuisine, penderie, cave, grenier, balcon : la liste va jusqu’au bout, même si un foyer apparaît dès la première ligne.' },
        { t: 'Choix de la méthode : oui', x: 'Avec ou sans insecticide, nous présentons ce qui est possible dans votre situation et ce qui ne l’est pas.' },
        { t: 'Preuve écrite : oui', x: 'Une attestation peut accompagner votre dossier de location, de copropriété ou d’hygiène.' },
        { t: 'Et si elles reviennent ? Oui aussi', x: 'La garantie court pendant un an. Nous rouvrons la liste et reprenons le traitement si besoin.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien au Bourget : votre liste, cases vertes et cases rouges',
      faire: [
        'Photographier **avant** de toucher : insecte, soie, trou.',
        'Enfermer les **denrées douteuses** dans un sac à double nœud.',
        'Noter les **paquets déjà jetés**, avec leur emplacement.',
        'Suspendre à part les **lainages sains** et ne plus les mélanger.',
        'Contrôler l’**alimentation des animaux**, sac compris.',
      ],
      eviter: [
        'Brûler un **fumigène** en laissant la nourriture sur place.',
        'Remettre un paquet **« presque bon »** dans le placard.',
        'Laisser un tapis suspect sur le **balcon** en espérant que cela passe.',
        'Passer d’une pièce atteinte à une autre avec la **même valise**.',
        'Cocher « réglé » dès que les **papillons** se font rares.',
      ],
      note: 'Si la case « soie » reste vide malgré des trous évidents, lisez la fiche de [l’anthrène](/blog/anthrenes-origine-traitement) : même appétit pour la laine, autre insecte, autre recherche.',
    },
    tarifsIntro: 'Trois lignes déterminent le prix au Bourget : l’espèce, le nombre de pièces, la présence de textiles délicats ou d’un stock. Nous les remplissons ensemble par téléphone ou sur photo, et vous avez le montant avant toute décision.',
    garantie: {
      titre: 'Garantie un an au Bourget : que faire si une case repasse au rouge ?',
      paras: [
        'Un adulte isolé qui sort d’un ancien cocon n’est pas un défaut : c’est la queue de l’infestation. Inscrivez la date, gardez le piège en service, attendez de voir si d’autres suivent.',
        'Deux signaux appellent une reprise : des larves dans une denrée achetée après le traitement, ou un nouveau trou sur un lainage propre. Un coup de fil et nous revenons vérifier, puis traiter à nouveau si besoin. Entre-temps, gardez les provisions en boîtes closes et nettoyez les textiles avant de les stocker.',
      ],
    },
    pros: {
      titre: 'Professionnels du Bourget : un contrôle anti-mites adapté à chaque métier',
      intro: 'Entre l’aéroport d’affaires, le parc des expositions, les zones d’activité et les rues commerçantes, les besoins diffèrent. Le point commun est l’exigence de preuve : le devis et l’attestation décrivent ce qui a été vérifié. Voir aussi [nos services aux entreprises](/professionnels).',
      items: [
        { t: 'Hôtels et résidences', x: 'Couvertures de réserve, moquettes, rideaux, petits déjeuners : deux listes à mener ensemble, l’une pour les textiles, l’autre pour les denrées.' },
        { t: 'Traiteurs et restaurants', x: 'Le règlement européen n° 852/2004 oblige à maîtriser les organismes nuisibles. Nous relevons les points faibles de la réserve et traitons sans contact avec les aliments.' },
        { t: 'Entrepôts et logisticiens', x: 'Un lot de fruits secs, de graines ou de lainage qui stationne longtemps mérite un contrôle à l’entrée et un second avant expédition.' },
        { t: 'Standistes et loueurs de mobilier', x: 'Tapis, feutrines et assises garnies voyagent d’un site à l’autre. Un traitement au dépôt évite d’emporter des larves sur le salon suivant.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : cinq vérifications à garder au Bourget',
      items: [
        { t: 'À chaque retour de courses', x: 'Inspecter l’emballage, transvaser, dater. Une denrée sèche ne rejoint l’étagère qu’en récipient fermé.' },
        { t: 'À chaque changement de garde-robe', x: 'Laver ou faire nettoyer la laine, la laisser sécher entièrement, puis fermer la housse jusqu’au dernier centimètre.' },
        { t: 'À chaque grand ménage', x: 'Déplacer un meuble que l’on ne bouge jamais et passer l’aspirateur derrière. Changer de meuble la fois suivante.' },
        { t: 'À chaque objet d’occasion', x: 'Coussin, tapis, fauteuil : examen des coutures et du dessous avant d’entrer dans la chambre.' },
        { t: 'À chaque départ prolongé', x: 'Finir ou jeter les paquets ouverts, vider les gamelles, ne pas laisser de lainage sale dans un panier.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites au Bourget : une réponse sept jours sur sept',
      paras: [
        'Certaines cases ne peuvent pas attendre lundi : le lait en poudre d’un nouveau-né, les denrées d’un traiteur à la veille d’un salon, une tenue indispensable qui s’effiloche. Nous prenons ces appels le soir, le week-end et les jours fériés, sans majoration.',
        'Votre contact : **07 68 07 72 19**, voix ou WhatsApp. Un **exterminateur de mites** confirmé vous guide pour isoler le support atteint, fixe le prix, puis rejoint Le Bourget depuis notre base de Saint-Maurice.',
      ],
    },
    mairieNote: 'Une infestation de mites chez un particulier ne figure pas sur la liste des missions de la **mairie du Bourget**. Écrivez plutôt à votre **bailleur**, au **syndic** ou au gestionnaire. Pour un local délaissé qui nuit à tout un immeuble, un signalement en mairie garde son sens.',
  },
}

export default fiche
