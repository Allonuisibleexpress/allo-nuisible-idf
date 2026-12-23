// Cafards à Paris 7e (75007) : page refondue le 23/12/2026, écrite pour l’arrondissement.
// Faits : geo.api.gouv.fr et dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-7.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75107', 'Paris 7e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 7e Arrondissement (75107) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75107' }
const WIKI_P7 = wiki('7e arrondissement de Paris', 'quartiers, habitat, marché, établissements pour personnes âgées')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Dans le 7e, le recensement compte presque un même nombre de logements d’une pièce et de logements de cinq pièces ou plus. Un cafard ne s’y cherche donc pas de la même manière d’une porte à l’autre. Rue Cler, rue du Bac, avenue de Breteuil ou sur les berges, nous mesurons d’abord l’étendue du problème, puis nous proposons le traitement qui lui correspond, sans tapage.',
  societe: {
    titre: 'Société de désinsectisation à Paris 7e (75007) : de la pièce unique au très grand appartement',
    paras: [
      'L’arrondissement du Palais-Bourbon s’étend sur **4,08 km²**, de la rue des Saints-Pères à l’avenue de Suffren, et réunit **48 015 habitants** (Insee). Son habitat a deux visages. D’un côté, **5 773 résidences principales** d’une seule pièce ; de l’autre, **5 647** qui en comptent cinq ou davantage. Entre ces extrêmes, la recherche d’une colonie passe de quelques meubles à une véritable enquête, pièce après pièce.',
      'Dans un grand appartement, la famille signale un insecte dans le couloir alors que la **blatte germanique** se tient peut-être près d’une buanderie ou d’un second évier. Dans une chambre indépendante, tout se passe derrière un petit réfrigérateur. Notre **société de désinsectisation** pose les mêmes questions aux deux : où se trouve l’eau, quel appareil chauffe, qui entre avec des provisions ? Les réponses font gagner plus de temps qu’une pulvérisation générale.',
      'L’équipe est basée à **Saint-Maurice**, à l’est de Paris, et se déplace aussi le soir, le samedi et le dimanche sans changer son tarif. Le textile vous préoccupe davantage que la cuisine ? Voyez notre page [anthrènes à Paris 7e](/anthrenes/paris-7). Nous traitons également [les punaises de lit à Paris 7e](/punaises-de-lit/paris-7) et [les rongeurs à Paris 7e](/deratisation/paris-7).',
    ],
  },
  chiffres: [
    { valeur: '21,7 %', texte: 'des résidences principales du 7e ont cinq pièces ou plus (5 647 sur 26 038). Plus les points d’eau sont éloignés, plus le relevé des indices doit être méthodique.', source: INSEE },
    { valeur: '3 831', texte: 'habitants ont 80 ans ou plus, soit 8 % de la population de l’arrondissement. Un traitement chez une personne âgée se prépare avec elle, et avec ceux qui l’aident au quotidien.', source: INSEE },
    { valeur: '18 à 50', texte: 'œufs dans la capsule d’une blatte germanique, une trentaine en règle générale. Voilà pourquoi l’on surveille encore après la disparition des adultes.', source: WIKI_GERMANIQUE },
    { valeur: '7 jours', texte: 'ou davantage : le délai donné par l’université de Californie avant une diminution nette avec un appât. Une cuisine calme dès le lendemain ne prouve rien.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Paris 7e : ce que nous vérifions du Gros-Caillou à Saint-Thomas-d’Aquin',
    intro: 'Quatre quartiers administratifs découpent le 7e : **Saint-Thomas-d’Aquin**, **Invalides**, **École-Militaire** et **Gros-Caillou**. Ministères, ambassades, musées, commerces et logements y sont voisins. Nous avons retenu cinq secteurs, avec la première question à poser dans chacun.',
    zones: [
      {
        nom: 'La rue Cler : à quelle heure la réserve se remplit-elle ?',
        texte: 'Primeurs, fromagers, boulangeries et restaurants animent la **rue Cler**, au pied d’immeubles anciens. Une colonie de commerce se nourrit des heures creuses : fond de caisse oublié, eau de vitrine, farine sous un pied de table. Nous prenons rendez-vous après le dernier client, suivons le trajet d’une livraison depuis la porte et regardons ce qui reste au sol une fois tout rangé.',
        photo: photoVille('paris-7', 'rue-cler.jpg', 'Une rue commerçante et ses immeubles dans le quartier du Gros-Caillou', 'La **rue Cler** : chez un commerçant, le trajet des livraisons guide la recherche des blattes.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1200290_Paris_VII_rue_Cler_rwk.jpg'),
      },
      {
        nom: 'La rue du Bac : combien de points d’eau dans le logement ?',
        texte: 'Autour de la **rue du Bac** et de la rue de Grenelle, le faubourg Saint-Germain réunit hôtels particuliers, ministères et grands immeubles. Avant de nous déplacer, nous faisons la liste des éviers, douches et machines du logement. S’il y a une seconde cuisine, une lingerie ou une chambre séparée, elle est incluse dans la visite. Un seul oubli suffit pour chercher l’abri au mauvais bout de l’appartement.',
        photo: photoVille('paris-7', 'rue-du-bac.jpg', 'La rue du Bac et ses immeubles en pierre de taille', 'La **rue du Bac** : avant de traiter un grand logement, on dresse la liste de ses points d’eau.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Bac_-_Paris_VII_(FR75)_-_2021-08-07_-_1.jpg'),
      },
      {
        nom: 'Breteuil et l’avenue de Saxe : que rapportez-vous du marché ?',
        texte: 'Le marché de Breteuil se tient le jeudi et le samedi sur l’avenue de Saxe. Une cagette pratique pour transporter ses légumes finit facilement au bas d’un placard. Gardez les légumes, laissez la cagette. En cas de blattes, nous contrôlons le coin où s’empilent les sacs et cartons, puis l’appareil le plus proche, avant d’élargir au reste de la cuisine.',
        photo: photoVille('paris-7', 'promenade-avenue-de-breteuil.jpg', 'La double rangée d’arbres taillés de l’avenue de Breteuil, un monument blanc au centre de la place et le dôme doré des Invalides au fond, entre des immeubles mansardés', 'L’**avenue de Breteuil** : au retour du marché voisin, la cagette n’a pas besoin d’entrer dans la cuisine.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1030335_Paris_VII-XV_Avenue_de_Breteuil-jardin_rwk.JPG'),
      },
      {
        nom: 'L’ancien hôpital Laennec : un logement récent est-il épargné ?',
        texte: 'Rue de Sèvres, une partie de l’**ancien hôpital Laennec** a été démolie pour construire des logements, tandis que la chapelle était conservée. Un bâtiment plus jeune ne ferme pas la porte aux cafards : un carton ou un four d’occasion suffit pour les introduire. Dans ce type d’adresse, nous examinons les gaines, le local à déchets et le parking s’il existe, avec l’accord du gestionnaire.',
        photo: photoVille('paris-7', 'chapelle-laennec.jpg', 'La façade à fronton, la rosace, l’horloge et le lanternon de la chapelle de l’ancien hôpital Laennec, devant une pelouse', 'La **chapelle Laennec** : même dans un logement plus récent, une blatte peut arriver avec un appareil.', 'Siren-Com', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Chapelle_de_l%27ancien_h%C3%B4pital_Laennec_Paris.jpg'),
      },
      {
        nom: 'Les berges et le port de Suffren : êtes-vous à quai ou à l’étage ?',
        texte: 'Entre le **Champ-de-Mars** et la Seine, l’adresse peut être un immeuble ou un bateau. Nous intervenons aussi dans les **péniches habitées**. La méthode change alors : volumes bas, planchers mobiles, cuisine proche des machines. En immeuble, nous descendons voir la cave si une blatte noire a été aperçue. Dans les deux cas, l’eau du fleuve n’est pas le foyer : on le recherche à bord ou dans le bâti.',
        photo: photoVille('paris-7', 'port-de-suffren.jpg', 'Les berges de Seine et des bateaux amarrés, au pied de la tour Eiffel', 'Le **port de Suffren** : une péniche habitée se traite avec des accès et une aération pensés pour elle.', 'Victor Grigas', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_75007_Port_de_Suffren_Vedettes_de_Paris_20140624.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cafard, capsule ou larve à Paris 7e : quatre portraits pour ne pas se tromper',
    intro: 'Un seul insecte vu au fond d’un long couloir ne permet guère de conclure. Avec sa taille, sa teinte et l’endroit exact, l’identification devient possible. Placez une pièce de monnaie à côté lorsque vous le photographiez : elle nous sert d’échelle.',
    items: [
      {
        nom: 'La germanique, discrète et domestique',
        texte: 'Adulte, elle atteint **13 à 16 mm**. Sa teinte tire vers le miel et deux bandes foncées courent sur l’avant du corps. Elle passe toute sa vie dans nos bâtiments. Cherchez-la là où deux conditions se rencontrent : une chaleur régulière et de l’eau à portée, comme sous un lave-vaisselle ou contre un chauffe-eau ([le portrait détaillé](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : couleur miel, deux bandes foncées à l’avant.' },
      },
      {
        nom: 'L’orientale, massive et sombre',
        texte: 'Avec **18 à 29 mm** de long, elle paraît énorme sur un carrelage clair. Presque noire, brillante, elle ne vole pas et progresse sans précipitation. On la rencontre dans les caves, les canalisations et les égouts. Si une personne dit avoir vu « un gros scarabée » au sous-sol, une photo de près permet de vérifier ([cafard noir : que faire](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** : le corps sombre et luisant évoque parfois un scarabée.' },
      },
      {
        nom: 'La capsule, à ne pas balayer trop vite',
        texte: 'Une oothèque de blatte germanique tient sur l’ongle : **environ 6 mm**. L’orientale en produit une plus petite portée, de 12 à 18 œufs. L’important est de noter où elle se trouvait avant de la jeter dans un sachet fermé. Dans un appartement de plusieurs pièces, cette simple note peut raccourcir toute la recherche.',
        photo: { ...PH_OOTHEQUE, legende: 'La femelle et son **oothèque** : l’endroit de la découverte compte autant que l’objet.' },
      },
      {
        nom: 'La larve, minuscule mais parlante',
        texte: 'À la naissance, elle mesure **3 mm** environ, reste sombre et ne porte pas d’ailes. Une vue fatiguée la confond avec une poussière. C’est une raison de demander à un proche ou à une aide à domicile de regarder les pièges avec une lampe. Trouver des larves en série signale une reproduction installée ([les bébés cafards](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **larves de blattes** : une bonne lampe aide à les distinguer d’une poussière.' },
      },
    ],
  },
  local: {
    titre: 'Habiter le 7e avec des cafards : quatre profils de logement, quatre stratégies',
    paras: [
      'Le **grand appartement** demande une chronologie. Qui a vu quoi, dans quelle pièce, à quelle heure ? Nous plaçons des pièges de part et d’autre d’un couloir pour départager les pistes. Une cuisine nette et une buanderie active ne reçoivent pas le même traitement. Cette étape évite de déposer du produit dans des chambres où aucune activité n’a été constatée, tout en laissant un moyen de contrôle si la situation évolue. Dans une famille, confiez le carnet à une seule personne : trois récits différents du même insecte peuvent faire croire à trois foyers, alors qu’une liste datée montre un trajet.',
      'La **petite surface** exige de la précision. Le recensement dénombre 6 609 deux-pièces en plus des 5 773 logements d’une pièce. Quand la table, le lit et l’évier partagent quelques mètres, il faut garder un passage pour travailler et un coin propre pour les affaires. Le rangement utile se limite au nécessaire : appareils accessibles, nourriture couverte, linge éloigné du mur technique. Le technicien travaille par petites séquences, libère un côté, puis l’autre, pour que l’occupant ne se retrouve pas avec tout son logement sur le palier.',
      'Le **logement prêté ou de fonction** pose une question d’organisation. L’Insee recense **2 676 ménages** logés gratuitement dans l’arrondissement, soit 10,3 %. L’occupant voit les insectes, un autre prend la décision, un troisième détient la clé. Nous conseillons de réunir ces trois informations dans un seul message, afin que le rendez-vous ne soit pas reporté devant une porte fermée.',
      'L’**hébergement de personnes âgées** réclame du tact. Wikipédia mentionne trois maisons de retraite médicalisées et trois foyers-logements dans le 7e. Nous intervenons en Ehpad comme en foyer : repérage avec l’équipe, repas et soins respectés, chambre par chambre si besoin. Un résident n’a pas à découvrir un inconnu à genoux derrière son réfrigérateur ; la visite s’annonce et s’explique. Après le passage, l’équipe sait où sont les pièges, qui les relève et quel signe doit déclencher un nouvel appel.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 7e (75007) : quatre décisions prises dans le bon ordre',
    etapes: [
      { t: 'Décider s’il faut venir', x: 'Votre photo peut montrer une blatte, un coléoptère ou un grillon. Nous répondons avant de parler tarif. S’il s’agit bien d’un cafard, le devis gratuit suit, **dès 120 € TTC** pour un T1 ou un T2 ([ce que comprend le tarif](/tarifs/cafards)). Pour une plus grande surface, un plan sommaire des points d’eau nous aide.' },
      { t: 'Décider où chercher', x: 'Cuisine, buanderie, salle d’eau, réserve : le technicien classe les pièces selon les indices, pas selon leur taille. Il regarde les moteurs, les fentes et les tuyaux. Si rien ne correspond, il vérifie ce qui touche le logement, palier ou cave, avec les accords nécessaires.' },
      { t: 'Décider avec quoi traiter', x: 'Le **gel appât** convient aux cuisines occupées. La **vapeur sèche** nettoie un joint où l’on ne veut rien déposer. Une pulvérisation localisée, réalisée par un professionnel **Certibiocide**, se discute lorsque le foyer dépasse quelques cachettes. Vous savez ce qui est employé, et dans quelle pièce.' },
      { t: 'Décider quand arrêter', x: 'On ne clôt pas sur une impression. Les pièges sont relus, les dernières observations comparées et le contrôle prévu au devis effectué. L’attestation récapitule le travail ; la **garantie d’un an** vous permet de nous rappeler si une blatte revient dans une zone traitée.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 7e (75007) : cinq cas imaginés pour comprendre la méthode',
    cas: [
      { t: 'Cas imaginé : six pièces, un seul insecte', x: 'Il a été vu dans l’entrée. Nous plaçons des pièges près de la cuisine, de la buanderie et du couloir. Trois soirs plus tard, un seul a capturé des jeunes, celui de la buanderie. Le traitement se resserre alors autour du lave-linge et du ballon, et les salons restent intacts.' },
      { t: 'Cas imaginé : une dame âgée et son aide à domicile', x: 'La cuisine sert peu, mais des sachets ouverts s’accumulent en haut d’un meuble. Avec l’accord de la dame, l’aide regroupe les denrées et libère l’évier. Nous posons un gel hors de portée et laissons une fiche en gros caractères : quoi nettoyer, quoi ne pas toucher, qui appeler.' },
      { t: 'Cas imaginé : la péniche où l’on vit toute l’année', x: 'Les blattes se montrent près du coin cuisine, au-dessus d’un plancher démontable. L’espace est inspecté avec l’occupant, qui connaît les circuits d’eau et d’électricité. La vapeur et l’appât sont préférés tant que l’aération limite l’emploi d’une pulvérisation.' },
      { t: 'Cas imaginé : la chambre indépendante d’une étudiante', x: 'Un réfrigérateur cube, une bouilloire, des provisions sous le lit. Le propriétaire reçoit les photos et organise l’accès. Nous traitons le bloc cuisine et vérifions la chambre voisine si elle partage un mur ou une gaine. La jeune femme garde un compartiment hermétique pour ses aliments.' },
      { t: 'Cas imaginé : la fromagerie avant la réouverture', x: 'Une blatte traverse le laboratoire pendant le nettoyage. Les fromages sont mis à l’abri, la vitrine froide est inspectée et l’appât placé dans ses parties techniques. Le responsable note la date et revoit avec son fournisseur la façon dont les caisses sont empilées. Au contrôle, les pièges de la vitrine diront si le foyer était bien là.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Paris 7e : bail, logement de fonction, copropriété, qui doit intervenir ?',
    paras: [
      '**Vous louez.** Le bailleur est tenu de délivrer un logement **exempt de toute infestation d’espèces nuisibles et parasites** : c’est l’article 6 de la loi du 6 juillet 1989. Prévenez-le par un message daté qui mentionne la pièce, l’appareil concerné et la première observation. Ne cessez pas de verser le loyer, même en attendant une réponse, et ne commandez pas de travaux dans les murs sans accord.',
      '**Vous êtes logé sans loyer ou par votre employeur.** Relisez la convention ou le contrat qui fixe l’occupation : la réponse n’est pas forcément celle d’un bail classique. L’**ADIL** peut vous aider à lire votre situation. En cas de désaccord sur une location, le **conciliateur de justice** propose un échange pour trouver une solution, mais il ne prononce pas de condamnation.',
      '**Vous êtes propriétaire.** Les travaux dans votre lot sont à votre charge ; les caves, couloirs et gaines communes passent par le **syndic**. La désinsectisation de ces espaces fait partie des **charges récupérables** (service-public.fr). Joignez notre relevé si le problème dépasse votre appartement. Il expose des constats, sans établir une faute à la place d’un juge ([location ou copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel tarif prévoir contre les cafards à Paris 7e ?', a: 'Le minimum est de **120 € TTC** pour un T1 ou un T2. Un appartement de cinq pièces, une boutique ou un établissement pour personnes âgées demandent un devis gratuit, car le nombre de points d’eau pèse autant que la surface ([page tarifs](/tarifs/cafards)).' },
    { q: 'J’ai un très grand appartement dans le 7e : devrez-vous traiter toutes les pièces ?', a: 'Non, pas par principe. Nous contrôlons les endroits plausibles, puis traitons ceux qui montrent des indices et leurs abords. Une chambre sans trace peut recevoir un simple piège de surveillance. Si la répartition est plus large que prévu, nous vous l’expliquons avant de modifier le devis.' },
    { q: 'Intervenez-vous dans les Ehpad et les foyers du 7e ?', a: 'Oui, les Ehpad et les foyers font partie de nos prestations. La direction nous indique les horaires de soins, les accès et les précautions pour les résidents. Le traitement avance par zones, avec information des équipes, et une attestation est remise à la fin.' },
    { q: 'Une personne âgée doit-elle quitter son logement pour un traitement anti-cafards ?', a: 'Pas pour un gel placé hors de portée. S’il faut une pulvérisation, une absence et une aération sont nécessaires selon les consignes du produit. Dites-nous si la personne respire difficilement, se déplace peu ou reçoit des soins : la méthode et l’horaire seront discutés avant le rendez-vous.' },
    { q: 'J’habite une péniche près du port de Suffren : pouvez-vous intervenir à bord ?', a: 'Oui, dans une péniche habitée. Envoyez des photos de la cuisine, des trappes et de l’accès au quai. Nous vérifions ensemble l’aération, l’eau et l’électricité avant de choisir le traitement. Le devis tient compte de cette configuration, qui ne ressemble pas à celle d’un appartement.' },
    { q: 'Mes cafards viennent-ils des pelouses du Champ-de-Mars ?', a: 'Pour une blatte germanique, non : cette espèce vit dans les bâtiments. Regardez ce qui est entré récemment, puis les logements et commerces voisins. Un insecte trouvé près d’une fenêtre peut aussi appartenir à une autre famille ; mieux vaut une photo qu’une accusation contre le parc.' },
    { q: 'Le marché de Breteuil peut-il apporter des cafards chez moi ?', a: 'Un emballage peut transporter un insecte, quel que soit le marché. Transférez vos achats dans un sac propre, secouez les cartons dehors et ne stockez pas les cagettes. Un cas de blattes à la maison ne prouve pas qu’un étal soit infesté.' },
    { q: 'La cuisine est équipée sur mesure : allez-vous tout démonter ?', a: 'Non. Le technicien commence par les socles, les trappes et les grilles prévues pour l’entretien. Il évite de forcer un meuble intégré. Si un appareil doit être sorti par un installateur, vous en êtes informé et la suite est organisée avec lui.' },
    { q: 'Nous partageons une buanderie dans l’immeuble : que faut-il contrôler ?', a: 'Les pieds des machines, l’évacuation, le bac à peluches et les paniers restés sur place. Prévenez le syndic si des insectes y sont vus. Le linge ne se jette pas : secouez-le, vérifiez-le et rangez-le dans un sac propre, à distance de la zone inspectée.' },
    { q: 'Pouvez-vous traiter un commerce de la rue Cler un dimanche ?', a: 'Oui, si l’accès et la préparation du local le permettent. Le tarif n’augmente pas le dimanche. Nous fixons une heure sans clientèle et indiquons ce qui doit être couvert, débranché ou déplacé, en particulier autour des vitrines froides.' },
    { q: 'Un cafard dans mon logement neuf vient-il forcément du voisin ?', a: 'Non. Il peut être arrivé avec un appareil, un colis ou un déménagement. L’âge du bâtiment ne permet pas de trancher. Nous examinons vos équipements et les passages techniques, puis nous demandons un contrôle voisin uniquement si les indices vont dans cette direction.' },
    { q: 'Faut-il jeter les aliments après avoir vu une blatte ?', a: 'Jetez ce qui était ouvert ou porte des traces, comme une farine mal fermée ou des fruits touchés. Un bocal intact peut être lavé puis conservé. Nettoyez l’étagère et transférez les aliments secs dans des boîtes, sans déplacer un appareil suspect vers une autre cuisine.' },
    { q: 'Comment calculer le nombre de cafards à partir d’un piège ?', a: 'C’est impossible avec précision. Un piège donne une tendance à un endroit précis, pas un recensement. Conservez le même emplacement et notez les captures par date : le premier chiffre sert de point de départ, puis la baisse montre si le traitement avance.' },
    { q: 'Quelle est la durée d’une intervention dans le 7e ?', a: 'Elle dépend de l’accès, des appareils et du nombre de zones actives. Une pièce préparée se visite plus vite qu’un appartement avec plusieurs cuisines. Nous vous donnons une estimation lors du devis, puis la confirmons sur place, sans vous promettre une disparition instantanée.' },
    { q: 'Pouvez-vous intervenir pendant l’absence du propriétaire ?', a: 'Oui, s’il a donné son accord et prévu une personne pour ouvrir. Un gardien, un proche ou un intendant peut être mandaté. Nous lui envoyons les consignes de préparation et rendons compte au propriétaire avec des photos, après la visite.' },
    { q: 'Mes cafards ont résisté à plusieurs produits : est-ce une fatalité ?', a: 'Non. Avant de parler de résistance, nous vérifions l’emplacement, l’âge du gel, la nourriture disponible et l’usage d’aérosols. Le problème vient peut-être d’un foyer jamais atteint. Gardez les emballages des produits utilisés, ils nous éviteront de travailler à l’aveugle ([gel sans résultat](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Les cafards présentent-ils un danger pour une personne asthmatique ?', a: 'Oui, ils peuvent aggraver un asthme par les **allergènes** qu’ils laissent. En cas de gêne, il faut demander conseil à un médecin. De notre côté, nous réduisons l’infestation et indiquons les surfaces à nettoyer, sans prétendre soigner la personne.' },
    { q: 'Que faire en urgence si je vois plusieurs cafards en plein jour ?', a: 'Couvrez la nourriture, photographiez sans déplacer tous les meubles et notez la pièce. Signalez l’**urgence** en appelant : nous recherchons un créneau, y compris le soir. Plusieurs insectes visibles justifient une inspection rapide, mais ne donnent pas à eux seuls la taille de la colonie.' },
    { q: 'Dans quels arrondissements autour du 7e traitez-vous les cafards ?', a: 'Nous travaillons chez ses voisins de la rive gauche, [Paris 6e](/cafards/paris-6) et [Paris 15e](/cafards/paris-15), ainsi qu’en face, dans [Paris 1er](/cafards/paris-1), [Paris 8e](/cafards/paris-8) et [Paris 16e](/cafards/paris-16). Toutes les pages sont réunies sous [cafards à Paris](/cafards/paris).' },
    { q: 'Comment préparer une demande de devis pour un parent âgé ?', a: 'Avec son accord, envoyez-nous des photos, l’étage, les contraintes de santé utiles et le nom de la personne présente. Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp. Nous pouvons adresser le devis gratuit au proche qui coordonne, puis expliquer le traitement à votre parent.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P7,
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
      titre: 'Cafards à Paris 7e (75007) : sept réponses courtes avant le traitement',
      points: [
        '**Combien ?** Dès 120 € TTC pour un T1 ou un T2, sur devis gratuit au-delà ([tarif cafards](/tarifs/cafards)).',
        '**Où commencer ?** Par les points d’eau et les moteurs, même dans un appartement de cinq pièces.',
        '**Avec quel produit ?** Un gel appât en premier choix, la vapeur près des aliments, une pulvérisation si le foyer le demande.',
        '**Chez une personne âgée ?** Avec son accord, un proche informé et des consignes lisibles.',
        '**En Ehpad ou en foyer ?** Par zones, selon les horaires de l’équipe et des résidents.',
        '**Sur une péniche habitée ?** Oui, après vérification des accès et de l’aération.',
        '**Et ensuite ?** Des pièges à relire, une attestation et un an de garantie.',
      ],
    },
    barometre: 'La taille des logements, l’âge des habitants et le statut d’occupation viennent du recensement. Ils nous aident à parler du 7e, mais ne permettent aucun classement des immeubles selon la présence de blattes. Les établissements pour personnes âgées sont cités d’après Wikipédia. Côté traitement, les recommandations s’appuient sur des sources universitaires ; retrouvez aussi [notre service contre les blattes](/services/cafards-blattes).',
    interventionNote: 'Nos photos d’Île-de-France se trouvent plus bas. Pour comprendre pourquoi un contrôle reste utile après les premières disparitions, notre article sur le [cycle de vie du cafard](/blog/cycle-de-vie-cafard) retrace le passage de l’œuf à l’adulte.',
    methodes: {
      titre: 'Choisir un traitement contre les cafards à Paris 7e selon les personnes et les pièces',
      intro: 'La bonne méthode ne dépend pas du prestige d’une adresse. Elle dépend de l’insecte, de la surface réellement touchée et de ceux qui occupent les lieux.',
      items: [
        { t: 'Un appât pour une cuisine que l’on continue d’utiliser', x: 'Le gel se loge dans les parties cachées des meubles et des appareils. Les blattes viennent à lui. L’université de Californie le juge plus efficace qu’une pulvérisation, mais son action se mesure sur plusieurs jours.' },
        { t: 'Une vapeur pour un joint ou un angle difficile', x: 'Très chaude et peu mouillante, elle agit au contact des insectes et des capsules. Nous vérifions que le support la tolère. Elle ne remplace pas une recherche derrière un mur ou dans un moteur fermé.' },
        { t: 'Une pulvérisation pour un foyer étendu', x: 'Un titulaire du **Certibiocide** peut appliquer un insecticide dans des fentes déterminées. Le périmètre et le délai d’absence sont expliqués. Une table à manger, un lit ou une chambre sans trace n’entrent pas dans la zone par habitude.' },
        { t: 'Un bouchon pour une communication confirmée', x: 'Quand une ouverture autour d’un tuyau relie deux espaces, elle peut être fermée au bon moment. Nous distinguons le petit colmatage que nous réalisons du chantier à confier au plombier ou à la copropriété.' },
        { t: 'Un refus pour l’aérosol à tout faire', x: 'Une brume au milieu du salon ne vise pas un abri sous l’évier. Elle disperse les blattes et rend l’appât moins utile. Nous préférons une matinée de recherche à une bombe vidée dans six pièces.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Paris 7e : une méthode qui s’adapte aux occupants',
      items: [
        { t: 'Nous posons peu de questions, mais les bonnes', x: 'Eau, chaleur, nourriture, dates : un échange clair remplace un questionnaire sans fin.' },
        { t: 'Nous délimitons le travail', x: 'Le devis montre les pièces concernées et celles que l’on surveille. Chacun comprend ce qui sera fait.' },
        { t: 'Nous parlons aux aidants', x: 'Avec l’accord de la personne, un proche ou une aide reçoit les consignes et peut signaler l’évolution.' },
        { t: 'Nous respectons les établissements', x: 'Un Ehpad, un foyer ou un hôtel garde son rythme. Les passages se préparent avec le responsable.' },
        { t: 'Nous montrons les emplacements', x: 'Gel et pièges sont signalés aux occupants, afin que personne ne les nettoie ou ne les déplace par erreur.' },
        { t: 'Nous donnons un repère de fin', x: 'Moins de captures, plus de traces nouvelles, contrôle effectué : la décision d’arrêter repose sur des éléments précis.' },
      ],
    },
    attente: {
      titre: 'Cafards à Paris 7e : gestes utiles pour un grand logement, une chambre ou un proche',
      faire: [
        'Dessiner les **points d’eau** sur une feuille, avec le numéro des pièces.',
        'Mettre une **lampe** et des pièges à disposition, sans faire porter de meuble à une personne fragile.',
        'Couvrir les **aliments secs** et retirer les fruits trop mûrs.',
        'Laisser les **grilles d’appareils** visibles.',
        'Avertir la **personne présente** de l’heure et du nom du technicien.',
      ],
      eviter: [
        'Vider toutes les **bibliothèques** ou les penderies sans indice.',
        'Envoyer une **personne asthmatique** nettoyer une cuisine infestée.',
        'Déposer un appareil suspect sur le **quai** ou le trottoir.',
        'Ouvrir un **moteur** ou une trappe électrique sans compétence.',
        'Répartir des **poudres** dans les chambres par précaution.',
      ],
      note: 'Vous hésitez entre un cafard et un autre insecte ? Le [guide des ressemblances](/blog/insectes-qui-ressemblent-aux-cafards) vous aide avant l’appel.',
    },
    tarifsIntro: 'Dans le 7e, nous ne chiffrons pas un cinq-pièces comme cinq studios. Le devis gratuit regarde les zones actives, les appareils, l’aide nécessaire et le contrôle. Il peut aussi regrouper deux logements d’un même propriétaire si leur gaine ou leur mur technique est en cause.',
    garantie: {
      titre: 'Après le traitement des cafards à Paris 7e : que faire si vous avez un doute ?',
      paras: [
        'Ne nettoyez pas tout avant de nous écrire. Une photo du nouvel insecte, celle du piège et le nom de la pièce suffisent pour un premier tri. Pendant **un an**, si une réapparition concerne une zone traitée, nous revenons la contrôler et reprendre le traitement nécessaire.',
        'Un insecte peut aussi venir d’une pièce sans trace lors du premier passage ou d’un appareil installé ensuite. Nous comparons alors les notes. Une autre buanderie, une chambre extérieure au devis ou le logement d’un voisin peuvent nécessiter un devis séparé, expliqué avant toute dépense.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels, foyers et Ehpad de Paris 7e : contrôler les cafards sans désorganiser les lieux',
      intro: 'L’Insee recense **65 hôtels et 2 359 chambres** dans le 7e. Pour une cuisine professionnelle, le règlement (CE) 852/2004 prévoit une lutte contre les nuisibles. Dans un établissement de résidence, nous adaptons ce contrôle aux personnes accueillies.',
      items: [
        { t: 'Ehpad et foyers', x: 'Office, chambres signalées, local à déchets : planning validé par la direction, information des résidents et consignes à l’équipe.' },
        { t: 'Commerces alimentaires', x: 'Laboratoire, vitrine et arrière-boutique contrôlés hors vente. Le [plan de lutte](/blog/restaurant-plan-lutte-nuisibles) rassemble dates et actions.' },
        { t: 'Hôtels', x: 'Inspection de la chambre signalée et de ses voisines, puis du petit déjeuner si les indices y conduisent.' },
        { t: 'Bureaux et institutions', x: 'Cuisine de pause, distributeur ou réserve : accès planifié avec le gestionnaire, badge et accompagnement prévus à l’avance.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les cafards à Paris 7e : adapter l’entretien au logement',
      items: [
        { t: 'Dans un grand appartement', x: 'Nommez un point d’eau à vérifier chaque semaine, à tour de rôle. Sous-sol, buanderie et seconde cuisine ne doivent pas rester sans visite.' },
        { t: 'Dans une pièce unique', x: 'Suspendez ou fermez les denrées, gardez le sol lisible et ne calez pas de cartons derrière le réfrigérateur.' },
        { t: 'Chez un proche âgé', x: 'Profitez de la préparation d’un repas pour regarder la lampe à la main, sans fouiller ses affaires ni l’inquiéter. Un sachet refermé et un évier essuyé valent mieux qu’un grand ménage imposé.' },
        { t: 'Dans une buanderie partagée', x: 'Un panier oublié et une fuite se signalent vite. Le dessous des machines doit rester accessible au contrôle.' },
        { t: 'Sur une péniche habitée', x: 'Vérifiez les provisions avant l’embarquement et gardez les trappes dégagées. Une fuite intérieure se répare avant de ranger, et le coin cuisine se vérifie à la lampe au retour de chaque marché.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 7e (75007) : protéger les occupants, puis trouver le foyer',
      paras: [
        'Une personne fragile seule, une cuisine de foyer à remettre en service, des blattes qui sortent en nombre : ces **urgences** ne se résument pas à une adresse. Dites-nous qui est présent, ce qui doit fonctionner et ce qui a déjà été utilisé comme produit.',
        'Le **07 68 07 72 19** est joignable sept jours sur sept ; WhatsApp permet d’ajouter les photos. Notre **exterminateur** arrive avec les moyens d’inspecter et de traiter, mais il commence par écouter la personne qui l’accueille. L’efficacité n’oblige pas à inquiéter tout l’étage.',
      ],
    },
    mairieNote: 'La mairie du **7e arrondissement** peut vous orienter si une situation d’hygiène dans un immeuble persiste malgré les démarches. Pour un logement ou une cave infestés, écrivez d’abord au **bailleur** ou au **syndic**. En établissement, le premier interlocuteur est la direction, qui doit être informée avec des faits datés.',
  },
}

export default fiche
