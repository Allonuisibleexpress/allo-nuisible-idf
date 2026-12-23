import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94067', 'Saint-Mandé')
const WIKI_SM = wiki('Saint-Mandé', 'superficie, logement, voies, transports, monuments')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Moins d’un kilomètre carré, plus de 23 000 habitants au km², presque uniquement des appartements : à Saint-Mandé, une blatte installée dans une cuisine a toujours un voisin à portée de patte. Nous partons du logement touché, remontons la colonne d’eau et traitons là où la colonie vit vraiment.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Mandé (94160) : l’une des villes les plus denses d’Europe face aux cafards',
    paras: [
      'Saint-Mandé, c’est **21 071 habitants** sur **0,91 km²** (Insee), soit environ **23 300 habitants au km²**. D’après Wikipédia, c’est la **cinquième plus petite commune d’Île-de-France** par la superficie, et sa densité compte parmi les plus élevées d’Europe. La ville a perdu le quartier du Bel-Air au XIXe siècle puis le bois de Vincennes, rattaché à Paris en 1929 : il reste un territoire minuscule, couvert d’immeubles accolés les uns aux autres. Pour un cafard, une ville pareille est une suite continue de cuisines chauffées.',
      'En 2022, **95,7 % des logements** saint-mandéens étaient des appartements, contre **2,8 %** de maisons individuelles (Wikipédia). Le suspect numéro un est donc ici la **blatte germanique**, le petit cafard brun clair qui ne sort jamais des bâtiments et circule le long des tuyaux. Le rôle d’une **société de désinsectisation** dans une telle ville n’est pas seulement de poser un produit : il faut comprendre comment votre appartement communique avec ceux du dessus, du dessous et de l’immeuble mitoyen.',
      'Nos techniciens rayonnent depuis **Saint-Maurice**, à l’opposé du bois de Vincennes : rejoindre Saint-Mandé est un trajet que nous faisons sans cesse, tard le soir comme le dimanche, au tarif habituel. Pour la même adresse, rongeurs, punaises de lit, puces ou fourmis se traitent aussi : [dératisation à Saint-Mandé](/deratisation/saint-mande), [souris à Saint-Mandé](/souris/saint-mande), [punaises de lit à Saint-Mandé](/punaises-de-lit/saint-mande), [puces à Saint-Mandé](/puces/saint-mande) et [fourmis à Saint-Mandé](/fourmis/saint-mande).',
    ],
  },
  chiffres: [
    { valeur: '23 300 hab/km²', texte: 'environ à Saint-Mandé (21 071 habitants sur 0,91 km²). Sur un territoire aussi petit, les immeubles se touchent et partagent murs, caves et réseaux : un foyer de blattes ne reste jamais isolé longtemps.', source: GEO },
    { valeur: '95,7 %', texte: 'des logements de la commune étaient des appartements en 2022, d’après Wikipédia. Le cafard saint-mandéen type vit donc dans une cuisine d’immeuble, pas dans un jardin.', source: WIKI_SM },
    { valeur: '15 °C', texte: 'c’est le seuil thermique que mesure l’université Rutgers : plus froid, la nymphe de blatte germanique reste bloquée avant l’âge adulte. Les appartements saint-mandéens, chauffés tout l’hiver, ne descendent jamais aussi bas.', source: RUTGERS_1322 },
    { valeur: '18 à 50', texte: 'œufs logés par la femelle germanique dans chaque capsule, une trentaine en moyenne. Si l’une d’elles échappe au technicien derrière un buffet, la colonie repart quelques semaines plus tard.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Cafards à Saint-Mandé : cinq secteurs, cinq façons de chercher le foyer',
    intro: 'Entre la **ligne 1** au centre, la **chaussée de l’Étang** le long du bois, l’**avenue de Paris** et l’hôpital Bégin, les voies privées de la **Tourelle** et la tranchée ferroviaire au nord, Saint-Mandé tient dans une promenade. Pourtant, d’un secteur à l’autre, les blattes ne se cachent pas au même endroit. Voici ce que nos techniciens vérifient d’abord.',
    zones: [
      {
        nom: 'Le centre, la ligne 1 et l’avenue du Général-de-Gaulle',
        texte: 'L’**avenue du Général-de-Gaulle** traverse la ville du nord au sud et passe près des stations **Saint-Mandé** et **Bérault** de la ligne 1. Là où une boutique ou un restaurant occupe le rez-de-chaussée d’un immeuble d’habitation, on retrouve le schéma qui fait monter les blattes d’une cuisine professionnelle vers les appartements, par les colonnes d’évacuation et les gaines. Quand un locataire du premier étage nous appelle, nous demandons toujours ce qu’il y a sous ses pieds.',
        photo: photoVille('saint-mande', 'station-metro-saint-mande.jpg', 'La station de métro Saint-Mandé et les immeubles voisins', 'La station **Saint-Mandé** de la ligne 1 : quand un commerce occupe le bas d’un immeuble, les blattes suivent ses évacuations vers les logements.', 'Contributeur Wikimedia Commons', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:St-mande_13.JPG'),
      },
      {
        nom: 'La chaussée de l’Étang, face au bois et au lac',
        texte: 'La **chaussée de l’Étang** longe le bois de Vincennes à hauteur du **lac de Saint-Mandé**. On y trouve une **maison à colombages** du XIXe siècle et un immeuble **Art déco** (Wikipédia). On entend dire que les cafards « viennent du bois ». Ce n’est pas le cas de la blatte germanique, qui ne survit pas dehors en hiver ; en revanche, dans les sous-sols, une **blatte orientale** peut remonter des réseaux d’eaux usées. Nous distinguons les deux avant tout traitement.',
        photo: photoVille('saint-mande', 'chaussee-de-l-etang.jpg', 'La chaussée de l’Étang à Saint-Mandé, entre immeubles et bois de Vincennes', 'La **chaussée de l’Étang**, entre immeubles et bois : le cafard des cuisines n’arrive pas des arbres, mais des gaines de l’immeuble.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chauss%C3%A9e_%C3%89tang_-_Saint-Mand%C3%A9_(FR94)_-_2023-03-23_-_1.jpg'),
      },
      {
        nom: 'L’avenue de Paris, l’hôpital Bégin et les logements récents',
        texte: 'L’**avenue de Paris** (RN 34) est l’axe est-ouest de la ville. L’**hôpital Bégin**, construit de 1855 à 1858, s’y élève, et une partie de son terrain a accueilli **120 logements sociaux** livrés en 2021 (Wikipédia). Un immeuble neuf n’est pas à l’abri : les blattes arrivent dans les cartons d’emménagement, l’électroménager d’occasion ou les meubles de cuisine montés à la hâte. Dans un bâtiment récent, nous vérifions d’abord s’il n’existe qu’un seul foyer : il est plus simple à éteindre tant qu’il n’a pas gagné la colonne.',
        photo: photoVille('saint-mande', 'hopital-begin.jpg', 'La façade à dôme de l’hôpital Bégin derrière une grille et des arbres à Saint-Mandé', 'L’**hôpital Bégin**, avenue de Paris : sur une partie de son terrain, des logements livrés en 2021, où les blattes arrivent surtout avec les déménagements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4pital_B%C3%A9gin_-_Saint-Mand%C3%A9_(FR94)_-_2021-12-02_-_1.jpg'),
      },
      {
        nom: 'La Tourelle et les voies privées',
        texte: 'Le quartier de la **Tourelle** doit son nom à une défense avancée du château de Vincennes (Wikipédia). La ville compte aussi plusieurs **villas**, ces voies privées étroites bordées d’immeubles, comme la villa de la Tourelle ou la villa Carnot. Dans ces impasses, plusieurs petites copropriétés se partagent parfois un local à poubelles ou des réseaux. Si un seul immeuble traite, la colonie se replie chez le voisin : nous conseillons de prévenir les autres syndics de la voie.',
        photo: photoVille('saint-mande', 'villa-de-la-tourelle.jpg', 'La villa de la Tourelle, voie privée bordée d’immeubles à Saint-Mandé', 'La **villa de la Tourelle** : dans une voie privée, plusieurs immeubles mitoyens doivent se coordonner pour que les blattes ne passent pas de l’un à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Tourelle_-_Saint-Mand%C3%A9_(FR94)_-_2021-01-23_-_1.jpg'),
      },
      {
        nom: 'Le nord de la ville, le long de la tranchée ferroviaire',
        texte: 'Au nord, la ligne de chemin de fer de Vincennes a creusé un **profond sillon** dans la commune (Wikipédia) ; on la voit en tranchée depuis l’avenue Foch. La commune est limitrophe de Vincennes, de Montreuil et de Paris (Wikipédia), et rien ne marque la frontière d’un immeuble à l’autre. Pour les cafards, la limite communale n’existe pas : une infestation dans un immeuble mitoyen côté Vincennes ou côté Paris se traite exactement comme chez vous, en repérant les passages de tuyaux et de câbles qui traversent les murs communs.',
        photo: photoVille('saint-mande', 'voie-ferree-avenue-foch.jpg', 'Les voies ferrées en tranchée entre deux talus végétalisés vues depuis l’avenue Foch à Saint-Mandé', 'La **tranchée ferroviaire** vue de l’avenue Foch : de chaque côté, des immeubles mitoyens où les blattes circulent par les murs communs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ligne_Paris_Bastille_Marles_Brie_vue_depuis_Avenue_Foch_-_Saint-Mand%C3%A9_(FR94)_-_2023-12-19_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel cafard avez-vous à Saint-Mandé ? Quatre photos pour l’identifier',
    intro: 'Dans une ville composée à 95,7 % d’appartements, la blatte germanique arrive en tête des suspects, sans être la seule possible. Un gros insecte noir dans la cave d’un immeuble de la chaussée de l’Étang n’appelle pas le même traitement qu’un petit cafard clair derrière le micro-ondes. Comparez, ou envoyez-nous une photo sur WhatsApp.',
    items: [
      {
        nom: 'La blatte germanique, l’habitante des cuisines saint-mandéennes',
        texte: 'Longue de **13 à 16 mm** une fois adulte, couleur caramel, elle porte sur le thorax deux **bandes sombres parallèles**. Incapable de passer l’hiver dehors, elle reste dans les logements : moteur du réfrigérateur, dessous de l’évier, joint de la hotte, intérieur du lave-vaisselle. Dans les immeubles de Saint-Mandé, c’est elle que nous cherchons en premier dans les cuisines, et nous la traitons d’abord au gel appât.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : petite, brun clair, deux bandes sombres. Le cafard des appartements de Saint-Mandé.' },
      },
      {
        nom: 'La blatte orientale, la grosse noire des sous-sols',
        texte: 'Elle atteint **18 à 29 mm**, a une teinte presque noire et brillante, se déplace sans hâte et ne vole pas. Son domaine : réseaux d’eaux usées, regards, sous-sols humides. Elle gagne un logement quand un siphon s’assèche ou qu’un fourreau de tuyau reste ouvert. À Saint-Mandé, on la croise surtout au sous-sol et au rez-de-chaussée, rarement dans les étages.',
        photo: { ...PH_ORIENTALE, legende: '**Blattes orientales** de plusieurs âges : on les trouve dans les sous-sols saint-mandéens plutôt que dans les étages.' },
      },
      {
        nom: 'L’oothèque, ou capsule à œufs',
        texte: 'Imaginez un grain de riz brun et côtelé d’**environ 6 mm** : c’est l’étui où la blatte germanique range de **18 à 50 œufs**. Il reste accroché à l’abdomen de la femelle presque jusqu’à l’éclosion. L’incubation dure **environ 30 jours**. Une oothèque vide trouvée au fond d’un tiroir dit une chose simple : une génération est déjà née chez vous ([comment reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: '**Oothèque** fixée à l’arrière d’une femelle germanique : tant qu’elle la porte, aucun produit n’atteint les œufs.' },
      },
      {
        nom: 'Les nymphes, ces bébés cafards qu’on prend pour autre chose',
        texte: 'À la naissance, une nymphe fait **environ 3 mm** ; foncée et dépourvue d’ailes, elle se confond facilement avec une fourmi ou une punaise. Des nymphes de tailles variées au même endroit trahissent plusieurs générations réunies : il faut programmer le traitement maintenant ([les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)).',
        photo: { ...PH_JEUNES, legende: '**Nymphes** de blatte germanique : minuscules et noires, on les prendrait pour des fourmis égarées.' },
      },
    ],
  },
  local: {
    titre: 'Saint-Mandé au quotidien : murs mitoyens, logements vides et pieds-à-terre',
    paras: [
      'Ce qui distingue Saint-Mandé, c’est la **mitoyenneté**. Sur moins d’un kilomètre carré, les immeubles se touchent par leurs murs, leurs cours et parfois leurs caves. Les blattes germaniques profitent de chaque traversée de mur : fourreau de tuyau de chauffage, gaine électrique, conduit de ventilation. Un traitement bien fait commence donc par une inspection des **points de passage** autour de la cuisine et de la salle de bains, puis par leur colmatage, sinon les insectes de l’immeuble voisin reviennent combler la place.',
      'D’après Wikipédia, **9,1 % des logements** de la commune étaient vacants en 2022 et **3,7 %** étaient des résidences secondaires ou occasionnelles. Un appartement inoccupé est un point faible discret : personne ne voit les blattes s’y installer, les siphons y sèchent et laissent passer les odeurs comme les insectes des réseaux. Si vous possédez un pied-à-terre à Saint-Mandé, faites couler l’eau dans chaque siphon à chaque passage et ne laissez aucune denrée ouverte dans les placards.',
      'Les immeubles chauffés gardent leurs cuisines au-dessus de **15 °C** tout l’hiver : or c’est le seuil sous lequel les jeunes blattes germaniques n’arrivent plus à l’âge adulte, selon l’université Rutgers. À Saint-Mandé, il n’y a donc pas de « saison des cafards » : une colonie se développe en janvier comme en juillet, et un cafard aperçu en plein hiver mérite la même attention qu’en été ([le cycle de vie du cafard](/blog/cycle-de-vie-cafard)).',
      'Enfin, la ville touche Paris par la porte de Vincennes et la porte de Saint-Mandé, avec la ligne 1, le tramway T3a (station Alexandra-David-Néel) et plusieurs lignes de bus. D’où que l’on arrive, c’est le jour de l’emménagement qu’il faut ouvrir l’œil, car une colonie voyage avec les affaires : femelles cachées entre deux rabats de **carton**, oothèques collées sous un tiroir, nymphes logées contre le **compresseur** d’un frigo acheté d’occasion. Une lampe torche passée sur chaque appareil avant de le brancher évite bien des soucis.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Saint-Mandé (94160) : comment se passe notre visite',
    etapes: [
      { t: 'La photo avant le déplacement', x: 'Une photo de l’insecte, de ses déjections (de petits points noirs) ou d’une capsule nous suffit pour savoir s’il s’agit de la blatte germanique ou de l’orientale, et pour chiffrer. Pour un studio ou un deux-pièces, le traitement démarre **à 120 € TTC** ; au-delà, devis gratuit ([nos tarifs cafards](/tarifs/cafards)).' },
      { t: 'L’enquête dans l’appartement et autour', x: 'Lampe frontale et miroir, le technicien inspecte l’électroménager, l’évier, les charnières des placards, le bas des plinthes et surtout les **traversées de murs**. À Saint-Mandé, il regarde aussi d’où pourrait venir l’infestation : commerce au rez-de-chaussée, colonne commune, logement mitoyen.' },
      { t: 'Le traitement adapté à l’espèce', x: 'Pour la blatte germanique, **gel appât** professionnel en fines gouttes là où les insectes passent ; si la colonie est importante, **pulvérisation ciblée** d’un insecticide professionnel par un technicien **Certibiocide**. Pour l’orientale, traitement de la cave, des siphons et des passages de canalisations. La **vapeur sèche** complète dans les joints, sans produit.' },
      { t: 'Le suivi, la garantie, l’attestation', x: 'Comme l’étui des œufs résiste aux produits, de nouvelles nymphes sortent parfois après la visite. Le devis précise s’il comprend un contrôle ; les pièces traitées restent sous **garantie un an**. Une attestation vous est remise : elle intéresse votre propriétaire, votre syndic ou un inspecteur d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Saint-Mandé (94160) : cinq situations types',
    cas: [
      { t: 'L’appartement au-dessus d’un restaurant', x: 'Les blattes apparaissent d’abord sous l’évier, puis dans la salle de bains. La cuisine professionnelle du rez-de-chaussée et la colonne d’évacuation commune sont les deux premières pistes à vérifier. Nous traitons votre logement, notons les passages de tuyaux et vous remettons un constat que le syndic peut transmettre au commerce pour qu’il traite de son côté.' },
      { t: 'Le pied-à-terre retrouvé après des mois d’absence', x: 'De retour dans un logement fermé longtemps, vous trouvez des cafards morts près des siphons, parfois des vivants. Un siphon sec laisse passer les blattes orientales des réseaux, et une colonie germanique a pu s’installer depuis le voisin. Remise en eau des siphons, identification, traitement ciblé.' },
      { t: 'La copropriété d’une voie privée', x: 'Trois petits immeubles d’une même villa, un local à poubelles partagé, et des cafards qui passent d’une cage d’escalier à l’autre. Traiter un seul bâtiment ne sert à rien. Nous proposons un passage coordonné, avec un compte rendu par immeuble pour chaque syndic.' },
      { t: 'Le nouvel arrivant et son électroménager', x: 'Quelques semaines après l’emménagement, de petits cafards clairs sortent du lave-vaisselle ou du four. L’appareil et les cartons sont les premiers à inspecter. Un foyer récent se règle bien : gel dans l’appareil et autour, nettoyage des graisses, contrôle selon le devis ([cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions)).' },
      { t: 'La cave d’un immeuble ancien près du bois', x: 'Des insectes noirs et lents dans la cave ou le hall, rarement plus haut. C’est la signature de la **blatte orientale**, qui vit dans les réseaux humides. Traitement des sous-sols, des regards et des pieds de colonne, et vérification des siphons de sol ([le cafard noir dans la maison](/blog/cafard-noir-maison)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Saint-Mandé : locataire, propriétaire ou syndic, qui règle la facture ?',
    paras: [
      'Un propriétaire qui loue doit fournir un logement **exempt de toute infestation d’espèces nuisibles et parasites** : c’est la loi de 1989 sur les rapports locatifs, en son article 6. À Saint-Mandé, où 95,7 % des logements sont des appartements, la question se pose dès l’entrée dans les lieux : si les blattes sont là dans les premières semaines, le traitement incombe en principe au propriétaire. Photographiez-les, datez vos photos et écrivez-lui sans tarder.',
      'Quand l’infestation se limite à votre appartement et apparaît en cours de bail, le locataire paie en général le traitement. Mais dans une commune aussi dense, l’origine peut se trouver ailleurs : commerce du rez-de-chaussée, cave, colonne, logement voisin vacant. Dans ces cas, c’est au **syndic** d’organiser une désinsectisation des **parties communes**, dont le coût peut être récupéré sur les locataires au titre des charges (service-public.fr).',
      'Dans les petites copropriétés des villas et des rues étroites, un immeuble seul n’arrive à rien si son voisin attend. Le document que nous remettons mentionne chaque pièce visitée et chaque passage noté : de quoi convaincre le syndic, et ceux des bâtiments accolés, d’agir ensemble ([nuisibles : qui paie en location et en copropriété ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel prix pour se débarrasser des cafards à Saint-Mandé ?', a: 'Le traitement d’un T1 ou d’un T2 commence à **120 € TTC**. Pour un appartement plus grand, une infestation étendue ou un commerce, le prix est établi sur devis gratuit, sur photo ou par téléphone, avant tout déplacement ([le détail de nos prix](/tarifs/cafards)).' },
    { q: 'Pouvez-vous venir en urgence à Saint-Mandé, un soir ou un dimanche ?', a: 'Oui, toute la semaine, en soirée comme le week-end, sans majoration : une urgence n’est pas facturée davantage. Depuis Saint-Maurice, on rejoint Saint-Mandé en traversant le bois de Vincennes. Les commerçants nous reçoivent plutôt tôt le matin ou une fois le rideau baissé.' },
    { q: 'J’habite chaussée de l’Étang : les cafards viennent-ils du bois de Vincennes ?', a: 'Pas ceux des cuisines. La blatte germanique, le petit cafard clair, ne vit qu’à l’intérieur des bâtiments et ne passe pas l’hiver dehors. Si vous voyez de grosses blattes noires au rez-de-chaussée ou à la cave, il s’agit plutôt de la blatte orientale, qui remonte des réseaux d’eaux usées, pas des arbres.' },
    { q: 'Mon immeuble de l’avenue du Général-de-Gaulle a des commerces en bas : est-ce un problème ?', a: 'Cela peut l’être. Une cuisine professionnelle offre chaleur, eau et nourriture en permanence, et elle est parfois raccordée à la même colonne d’évacuation que les étages. Si les blattes apparaissent d’abord aux premiers niveaux, signalez-le au syndic : un traitement du commerce et des parties communes évite que le problème remonte.' },
    { q: 'Nous sommes trois immeubles dans une villa privée : faut-il traiter ensemble ?', a: 'C’est fortement conseillé. Dans une voie privée comme on en trouve à Saint-Mandé, les bâtiments sont mitoyens et partagent parfois les poubelles ou les réseaux. Un passage coordonné, avec un compte rendu par immeuble, coûte moins cher qu’une succession de traitements isolés qui se renvoient les blattes.' },
    { q: 'L’appartement voisin est vide depuis des mois : peut-il être la source des cafards ?', a: 'Oui. Un logement vacant n’est surveillé par personne : une colonie peut s’y développer, et ses siphons secs laissent passer les insectes des canalisations. Prévenez le syndic, qui peut joindre le propriétaire, et demandez qu’un contrôle soit fait en même temps que votre traitement.' },
    { q: 'Mon immeuble est récent : pourquoi y a-t-il des cafards ?', a: 'Un bâtiment neuf n’a pas d’immunité. Les blattes arrivent avec les cartons, les meubles de cuisine montés, l’électroménager d’occasion. Si l’immeuble vient d’être livré, la colonie n’a pas eu des années pour s’étendre : c’est le meilleur moment pour agir, avant qu’elle trouve les gaines.' },
    { q: 'Je tiens un commerce près des stations Saint-Mandé ou Bérault : comment se passe le suivi ?', a: 'Nos visites se font quand la boutique est fermée. Vous disposez ensuite d’un plan de lutte écrit, d’un cahier où chaque passage est consigné et d’une attestation à montrer à l’inspecteur. Le règlement européen 852/2004 sur l’hygiène alimentaire exige de tout exploitant une organisation contre les nuisibles ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
    { q: 'J’habite à la limite de Paris : les cafards de l’immeuble d’en face peuvent-ils venir chez moi ?', a: 'D’un immeuble à l’autre de part et d’autre d’une rue, c’est rare : les blattes germaniques circulent surtout à l’intérieur des bâtiments et entre bâtiments mitoyens. En revanche, un immeuble accolé au vôtre, qu’il soit à Saint-Mandé, à Vincennes ou à Paris, peut tout à fait vous envoyer ses cafards par un mur commun.' },
    { q: 'J’ai un pied-à-terre à Saint-Mandé que j’occupe peu : comment éviter les cafards ?', a: 'Faites couler l’eau dans tous les siphons à chaque visite, ne laissez ni denrées ouvertes ni cartons, débranchez et nettoyez le réfrigérateur si vous partez longtemps. Un piège collant derrière l’évier vous dira dès votre retour si des insectes sont passés.' },
    { q: 'Mon appartement est petit : où vais-je aller pendant le traitement ?', a: 'Si nous posons uniquement du gel, nulle part : vous restez chez vous, les gouttes sont placées là où ni enfant ni animal ne les atteint. Une pulvérisation impose en revanche de sortir quelques heures, puis d’ouvrir les fenêtres en rentrant. Dans un studio saint-mandéen où tout tient dans une pièce, prévoyez une promenade au bois pendant ce temps ; le technicien vous dit combien d’heures selon le produit.' },
    { q: 'J’en vois encore trois jours après votre passage : est-ce normal ?', a: 'Oui. D’après l’université de Californie, un gel appât demande **une semaine au moins** avant que la population chute clairement. Les blattes affaiblies sortent davantage, parfois en journée, avant de mourir. Il faut ensuite que les nymphes nées des capsules goûtent à leur tour l’appât : jugez le résultat au bout de deux ou trois semaines.' },
    { q: 'J’ai déjà vidé une bombe insecticide dans la cuisine : est-ce gênant ?', a: 'Prévenez simplement le technicien. Un aérosol chasse une partie des insectes vers les cloisons ou l’appartement d’à côté, et s’il retombe là où le gel sera posé, les blattes boudent l’appât. Rangez la bombe jusqu’à notre venue ([pourquoi le gel du commerce échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Une capsule brune trouvée dans un tiroir : qu’est-ce que c’est ?', a: 'Sans doute un étui à œufs, l’**oothèque**. Pour la blatte germanique, il ne dépasse guère 6 mm et abrite autour de trente futurs cafards. Enfermez-le dans un sachet avant de le jeter et photographiez-le d’abord : il montre que les blattes pondent chez vous, pas seulement qu’elles passent.' },
    { q: 'Ma fille est asthmatique : les cafards peuvent-ils jouer un rôle ?', a: 'C’est possible. Wikipédia rappelle que les excréments et les fragments de mue de la blatte germanique renferment des **allergènes** qui peuvent aggraver l’asthme. Dans un appartement où la cuisine ouvre sur le séjour, comme dans un studio ou un petit deux-pièces, ces particules circulent partout : mieux vaut agir tôt et aspirer soigneusement après le traitement.' },
    { q: 'Peut-on se passer d’insecticide ?', a: 'Partiellement. Notre appareil à **vapeur sèche** tue insectes et capsules dans les endroits que la buse atteint : joints, glissières, arrière du four. Mais une colonie retranchée dans une gaine de l’immeuble reste hors de portée de la vapeur. Le technicien vous dira honnêtement si un gel est indispensable dans votre cas.' },
    { q: 'Que couvre la garantie d’un an ?', a: 'Elle porte sur les pièces où nous sommes intervenus. Une réapparition dans les douze mois nous fait revenir, vérifier et reprendre le traitement. En échange, on vous demande de respecter nos conseils (denrées enfermées, poubelle close, pas d’aérosol sur l’appât) et d’appeler dès les premiers signes. Si la source est chez le voisin, nos constatations appuient votre demande auprès du syndic.' },
    { q: 'Que faire si le traitement n’a pas réglé le problème après plusieurs semaines ?', a: 'Rappelez-nous. Dans une ville aussi dense, la cause la plus courante est une source extérieure à votre logement : colonne, commerce, appartement mitoyen. Nous revenons chercher le passage manquant et vous aidons à obtenir une action collective ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
    { q: 'Intervenez-vous dans les communes autour de Saint-Mandé ?', a: 'Oui, dans toutes les communes limitrophes qui disposent d’une page : [Vincennes](/cafards/vincennes), le [12e arrondissement](/cafards/paris-12) et le [20e arrondissement](/cafards/paris-20) de Paris, ainsi que dans l’ensemble du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment obtenir un prix pour mon appartement à Saint-Mandé ?', a: 'Appelez le **07 68 07 72 19**, ou envoyez sur WhatsApp une image de l’insecte, de ses traces ou d’un étui à œufs, avec le nombre de pièces. Vous recevez un chiffrage écrit avant tout rendez-vous ; il est gratuit et ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_SM,
    RUTGERS_1322,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Saint-Mandé (94160) : ce qu’il faut retenir',
      points: [
        '**Une ville d’appartements** : 95,7 % des logements, donc d’abord la blatte germanique, celle des cuisines.',
        '**Prix connu d’avance** : à partir de 120 € TTC pour un T1 ou un T2, devis gratuit au-delà ([tarifs](/tarifs/cafards)).',
        '**Murs mitoyens** : nous repérons et faisons colmater les traversées de tuyaux et de gaines.',
        '**Gel appât** d’abord, **pulvérisation ciblée** si la colonie est forte, **vapeur sèche** dans les joints.',
        '**Commerces en pied d’immeuble** : un traitement coordonné avec le syndic évite que les blattes remontent.',
        '**Garantie 1 an** sur les pièces traitées, attestation pour propriétaire, syndic ou contrôle d’hygiène.',
        '**7 jours sur 7**, soirs et week-ends au même prix, depuis notre base de Saint-Maurice.',
      ],
    },
    barometre: 'Aucun chiffre de cette page n’est de nous : les tailles, les pontes, le seuil de 15 °C et le délai du gel sont repris d’universités américaines, de Wikipédia ou de textes de loi. Pour approfondir, consultez la page [cafards et blattes](/services/cafards-blattes) et l’article [petit cafard marron clair](/blog/petit-cafard-marron-clair).',
    interventionNote: 'Nos photos de chantier figurent un peu plus bas. Un doute sur l’insecte que vous avez vu ? Lisez [bébé cafard : le reconnaître](/blog/bebe-cafard-reconnaitre) ou [cafard dans la chambre](/blog/cafard-dans-la-chambre).',
    methodes: {
      titre: 'Quel traitement des cafards choisir dans un appartement de Saint-Mandé ?',
      intro: 'Un studio au-dessus d’une boulangerie, un grand appartement familial près de l’église Notre-Dame et une cave d’immeuble ancien n’appellent pas la même réponse. Voici les outils de notre technicien, et quand il s’en sert.',
      items: [
        { t: 'Le gel appât', x: 'De minuscules points de gel sont placés sur les chemins qu’empruntent les blattes : charnières, angles de plinthes, arrière des appareils. L’insecte s’en nourrit, retourne dans sa fente et y meurt, et ses congénères s’intoxiquent à leur tour à son contact. L’université de Californie juge les appâts plus efficaces que les sprays contre la blatte germanique : c’est donc notre premier choix dans les cuisines saint-mandéennes.' },
        { t: 'La pulvérisation ciblée', x: 'Quand la colonie déborde de partout, un technicien **Certibiocide** applique un insecticide professionnel à action durable au fond des fissures, des coffrages et des gaines. Rien n’est projeté sur le plan de travail ni dans la vaisselle. Une fois le gros de la population abattu, le gel termine le travail.' },
        { t: 'La vapeur sèche', x: 'L’appareil projette une vapeur à très haute température, presque sans eau, qui tue adultes, nymphes et capsules dans les endroits qu’on ne peut pas traiter au gel : joints, glissières, dessous de plaque. Pratique près des denrées, puisqu’elle ne laisse aucun résidu.' },
        { t: 'Le colmatage des traversées', x: 'Dans une ville faite de murs mitoyens, c’est un point qui pèse lourd dans le résultat. Fourreaux de tuyaux sous l’évier, gaines électriques ouvertes, coffrages mal fermés : nous montrons ce qu’il faut reboucher, ou nous le faisons sur place.' },
        { t: 'Ce que nous déconseillons', x: 'Les diffuseurs fumigènes et les aérosols vendus en grande surface : l’insecte fuit au lieu de mourir, parfois jusque chez le voisin du dessus, et revient quand l’odeur est partie ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos cafards à notre société de désinsectisation à Saint-Mandé',
      items: [
        { t: 'Un tarif annoncé à distance', x: 'Sur simple photo, vous savez ce que vous paierez : 120 € TTC au départ pour un T1 ou un T2, devis gratuit pour les surfaces plus grandes. Le montant ne change pas une fois le technicien chez vous.' },
        { t: 'Une lecture de l’immeuble', x: 'Nous ne regardons pas seulement votre cuisine : commerce en bas, colonne, voisin mitoyen, cave. C’est là que se joue la réussite à Saint-Mandé.' },
        { t: 'L’espèce identifiée', x: 'Germanique dans les étages, orientale dans les sous-sols : deux comportements, deux traitements.' },
        { t: 'Une qualification exigée', x: 'Chaque technicien détient le **Certibiocide**, le certificat obligatoire pour employer des biocides professionnels. Les produits sont autorisés en France et toujours posés hors de portée des enfants comme des animaux.' },
        { t: 'Un document qui sert', x: 'Notre rapport détaille où nous avons traité et par où les insectes entrent : il vous servira face au bailleur, au conseil syndical ou lors d’une inspection.' },
        { t: 'La proximité', x: 'Notre base de Saint-Maurice n’est séparée de Saint-Mandé que par le bois : revenir vérifier un traitement ne pose aucune difficulté.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Saint-Mandé : quoi faire, quoi éviter',
      faire: [
        'Transvaser **pâtes, riz, biscuits et nourriture animale** dans des bocaux qui ferment.',
        'Ne rien laisser tremper dans l’**évier** la nuit et le sécher avant d’aller dormir.',
        'Sortir les **déchets** chaque soir dans un sac noué.',
        'Remettre un verre d’eau dans les **siphons** de la douche ou de la buanderie si vous ne les utilisez pas.',
        'Garder sur votre téléphone une **photo** de l’insecte ou de ses traces pour le chiffrage.',
      ],
      eviter: [
        'Pulvériser un **aérosol** ou lancer un **fumigène** : la colonie part chez les voisins et revient.',
        'Récurer à l’eau savonneuse le **bas des meubles** la veille de la visite.',
        'Garder des **cartons** d’emménagement empilés dans la cuisine.',
        'Changer de pièce un **frigo ou un micro-ondes** habité par les blattes.',
        'Attendre que **l’hiver** règle le problème : les cuisines restent chauffées.',
      ],
      note: 'Pour mieux comprendre les causes : [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'À Saint-Mandé, le montant varie selon la taille de l’appartement, le nombre de pièces concernées, l’espèce en cause et l’ampleur de la colonie. Nous le communiquons à distance, d’après vos photos ou un appel, avant toute visite.',
    garantie: {
      titre: 'Cafards revenus à Saint-Mandé : ce que prévoit notre garantie',
      paras: [
        'Quand les blattes reviennent, nous cherchons une raison précise. Dans une commune aussi dense que Saint-Mandé, nous commençons par la piste d’une **source voisine** : commerce du rez-de-chaussée, logement mitoyen, colonne non traitée. Nous regardons ensuite les autres causes possibles : œufs éclos après le passage, une poubelle restée ouverte ou un insecticide en bombe pulvérisé sur le gel.',
        'Pendant **douze mois**, toute réapparition dans une pièce couverte nous fait revenir sur place, observer et traiter à nouveau. Si la cause se trouve hors de votre logement, notre rapport écrit vous aide à obtenir du **syndic** une action dans les parties communes ou chez les occupants concernés.',
      ],
    },
    pros: {
      titre: 'Commerces, copropriétés et établissements de Saint-Mandé : un suivi anti-cafards',
      intro: 'Dans une ville où presque chaque commerce a des logements au-dessus de lui, une cuisine professionnelle infestée devient vite l’affaire de tout l’immeuble. Le règlement (CE) 852/2004 impose d’ailleurs à quiconque manipule des denrées une organisation de la lutte contre les nuisibles.',
      items: [
        { t: 'Restaurants et cafés', x: 'Arrière des fourneaux, plonge, compresseurs des vitrines réfrigérées : nous passons quand la salle est vide, avec un plan écrit, un cahier de suivi et une attestation pour l’inspection.' },
        { t: 'Boulangeries et épiceries', x: 'Fournil tiède, réserve, cartons de fournisseurs : appât dans les recoins chauds, vérification des colis à la réception, fréquence des visites calée sur l’activité.' },
        { t: 'Syndics et copropriétés', x: 'Traitement des parties communes, des caves et des colonnes, coordonné avec les logements, compte rendu par lot.' },
        { t: 'Établissements et bureaux', x: 'Offices, cafétérias, locaux techniques : un suivi adapté à l’activité, avec des passages en dehors des heures de travail.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des cafards dans votre appartement de Saint-Mandé',
      items: [
        { t: 'Fermer les passages', x: 'Mastic autour des tuyaux, cache sur les gaines, plinthes recollées : dans une ville de murs mitoyens, c’est la meilleure protection.' },
        { t: 'Priver d’eau', x: 'Une goutte qui tombe sous l’évier suffit à abreuver une colonie : faites réparer, séchez la cuve le soir, et n’oubliez pas les écoulements rarement utilisés.' },
        { t: 'Ranger la nourriture', x: 'Bocaux fermés, écuelle du chat vidée avant la nuit, plateau du grille-pain secoué au-dessus de la poubelle.' },
        { t: 'Contrôler ce qui entre', x: 'Électroménager d’occasion, meubles de cuisine, cartons de livraison : un coup de lampe avant de les installer.' },
        { t: 'Surveiller', x: 'Deux plaques engluées, l’une contre le mur derrière le frigo, l’autre au fond du meuble d’évier : si une blatte repasse, elle s’y colle et vous êtes prévenu.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Saint-Mandé (94160) : notre société de désinsectisation se déplace vite',
      paras: [
        'Des blattes qui circulent à midi sur le plan de travail, une cuisine de restaurant à remettre en état avant une inspection, des insectes près du lit d’un nourrisson : nous considérons ces cas comme des **urgences** et les plaçons en tête du planning, y compris le soir et le dimanche, sans majoration.',
        'Une photo par WhatsApp ou un appel au **07 68 07 72 19**, et vous obtenez un prix annoncé à l’avance et un créneau de passage. Notre **exterminateur de cafards** arrive de Saint-Maurice par le bois, équipé pour poser le gel, pulvériser si besoin et passer la vapeur, afin de traiter dès cette première visite.',
      ],
    },
    mairieNote: 'À Saint-Mandé, une infestation des parties communes se signale d’abord par écrit au **syndic** ou au propriétaire. Si le problème persiste malgré vos courriers et que l’hygiène de l’immeuble se dégrade, la mairie, garante de la salubrité sur le territoire communal, peut être alertée.',
  },
}
export default fiche
