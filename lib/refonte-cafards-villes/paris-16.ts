// Cafards à Paris 16e (75016, 75116) : page écrite pour l’arrondissement le 23/12/2026.
// Faits locaux : geo.api.gouv.fr, Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-16.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75116', 'Paris 16e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 16e Arrondissement (75116) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75116' }
const WIKI_P16 = wiki('16e arrondissement de Paris', 'quartiers, codes postaux, anciens villages, urbanisation')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un immeuble d’avant 1919 à Chaillot, un autre des années 1930 à Auteuil, une résidence d’après-guerre, une maison au fond d’un hameau : le 16e réunit des bâtiments d’âges très différents, et chacun offre ses propres cachettes aux cafards. Nous lisons d’abord les murs, puis nous traitons ce qui s’y cache, avec la retenue que vous attendez.',
  societe: {
    titre: 'Société de désinsectisation à Paris 16e (75016, 75116) : à chaque âge d’immeuble, ses cafards',
    paras: [
      'Il faut du temps pour traverser le 16e, étiré entre la Seine et le bois de Boulogne : **16,4 km²**, bois compris, et **159 386 habitants**. Ce territoire vient de trois villages, **Auteuil**, **Passy** et **Chaillot**, bâtis puis rebâtis à des rythmes différents. Pour qui cherche une colonie de blattes, cette histoire compte : on n’inspecte pas un coffrage du début du XXe siècle comme la gaine d’une résidence de 1965.',
      'Autre particularité, on reste longtemps dans cet arrondissement. **36 052 ménages** y occupent leur logement depuis dix ans ou plus (Insee). Une cuisine installée de longue date a ses habitudes, ses meubles fixés au mur, son réfrigérateur que l’on ne déplace plus. Notre **société de désinsectisation** commence par ces endroits que tout le monde a cessé de regarder, avant de parler de produit.',
      'Nous partons de **Saint-Maurice** et nous intervenons tous les jours de la semaine, en soirée comme le dimanche, sans changer de tarif. L’adresse porte 75016 ou 75116 ? Le service reste identique. D’autres soucis au même endroit se traitent à part : [punaises de lit à Paris 16e](/punaises-de-lit/paris-16), [anthrènes à Paris 16e](/anthrenes/paris-16), [puces à Paris 16e](/puces/paris-16), [rats et souris à Paris 16e](/deratisation/paris-16).',
    ],
  },
  chiffres: [
    { valeur: '44,6 %', texte: 'des ménages du 16e vivent dans le même logement depuis au moins dix ans, avec 3,5 pièces en moyenne. Une fuite lente derrière un meuble jamais bougé peut y passer inaperçue.', source: INSEE },
    { valeur: '1 258', texte: 'maisons figurent dans le parc de logements du 16e, à côté de 98 774 appartements. Dans une maison, la recherche inclut la cave, le garage et les regards d’évacuation.', source: INSEE },
    { valeur: '6 mm', texte: 'c’est à peu près la taille d’une oothèque de blatte germanique. Elle se glisse dans la rainure d’un tiroir ou l’onde d’un carton, sans attirer l’œil.', source: UC_IPM },
    { valeur: '18 à 29 mm', texte: 'la longueur d’une blatte orientale adulte, presque noire. Si vous en croisez une au sous-sol, le point de départ se trouve plutôt dans les évacuations que dans vos placards.', source: WIKI_ORIENTALE },
  ],
  quartiers: {
    titre: 'Cafards à Paris 16e : de Chaillot à Auteuil, les endroits que nous ouvrons',
    intro: 'Officiellement, l’arrondissement se partage entre **Auteuil**, **la Muette**, **Porte-Dauphine** et **Chaillot**. Nous y ajoutons un cinquième regard, tourné vers le fleuve. Voici, du nord au sud, ce qui oriente nos recherches.',
    zones: [
      {
        nom: 'Chaillot, le Trocadéro et l’avenue Kléber',
        texte: 'Musées, hôtels, restaurants et immeubles d’habitation se partagent les abords du **palais de Chaillot**. Le quartier a perdu des habitants au profit de bureaux et de sièges sociaux, relève Wikipédia. Conséquence pratique : une cuisine d’entreprise peut se trouver juste sous un salon. Nous demandons donc ce qui occupe l’étage inférieur, puis nous suivons les tuyaux de l’un à l’autre au lieu de supposer que la colonie s’arrête à votre plancher.',
        photo: photoVille('paris-16', 'palais-de-chaillot.jpg', 'L’aile courbe et la colonnade du palais de Chaillot au-dessus des allées plantées du Trocadéro', 'Le **palais de Chaillot** : dans les rues voisines, nous vérifions ce qui se trouve sous la cuisine, logement, bureau ou restaurant.', 'DiscoA340', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Palais_de_Chaillot_(July_2022).jpg'),
      },
      {
        nom: 'La Porte Dauphine et l’avenue Foch',
        texte: 'Le long de l’**avenue Foch** et de ses pelouses, immeubles cossus et hôtels particuliers disposent de grands sous-sols et de parkings. Un tel volume se visite avec méthode : local à déchets, pied des colonnes, siphons de sol, buanderie s’il y en a une. La blatte orientale se plaît dans ces espaces sombres. Nous posons des pièges numérotés, relevons les captures et laissons au gestionnaire un plan qu’il pourra ressortir l’année suivante.',
        photo: photoVille('paris-16', 'avenue-foch.jpg', 'Une contre-allée et ses pelouses devant une rangée d’immeubles en pierre de taille', 'L’**avenue Foch** : derrière les façades, l’inspection commence par le pied des colonnes et les siphons du sous-sol.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Foch,_Paris_16e_7.jpg'),
      },
      {
        nom: 'La Muette, Passy et la rue commerçante',
        texte: 'Autour de la **rue de Passy**, on achète son pain, son poisson et ses légumes en bas de chez soi. L’ancien village s’était transformé en petite ville dès le milieu du XIXe siècle, avant l’arrivée d’immeubles de rapport. Quand un commerce de bouche occupe le pied d’un bâtiment, nous proposons au syndic d’inclure sa réserve dans le contrôle. La cuisine du premier étage passe juste après, porte du dessous de l’évier grande ouverte.',
        photo: photoVille('paris-16', 'notre-dame-de-grace-de-passy.jpg', 'Le clocher d’ardoise et la façade claire de Notre-Dame-de-Grâce de Passy entre les feuillages', 'L’église **Notre-Dame-de-Grâce de Passy** : à proximité des commerces, réserve et premier étage se contrôlent ensemble.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre-Dame-de-Gr%C3%A2ce-de-Passy,_Paris_16e_2.jpg'),
      },
      {
        nom: 'Les bords de Seine, du pont de Bir-Hakeim au pont du Garigliano',
        texte: 'L’avenue du Président-Kennedy longe le fleuve jusqu’à la **Maison de la Radio**, puis les quais se prolongent vers le pont Mirabeau. La Seine n’envoie pas de blattes dans les appartements. En revanche, une cave humide, un regard fendu ou une pompe de relevage méritent un coup de lampe. Nous cherchons l’eau qui stagne à l’intérieur du bâtiment, car c’est elle, et non le paysage, qui permet à une colonie de durer.',
        photo: photoVille('paris-16', 'maison-de-la-radio.jpg', 'La couronne de la Maison de la Radio et les immeubles du bord de Seine vus d’en haut', 'La **Maison de la Radio** et les immeubles du quai : ici, on surveille l’humidité des sous-sols davantage que le fleuve.', 'Cyberjunkie', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:Maison_de_la_Radio.jpg'),
      },
      {
        nom: 'Auteuil, ses villas et ses hameaux',
        texte: 'Encore largement rural en 1860, **Auteuil** s’est couvert de lotissements jusqu’à l’entre-deux-guerres. Autour de la rue d’Auteuil, du **hameau Boileau** ou des voies privées, des maisons côtoient des immeubles. Chez un particulier, nous descendons à la cave, soulevons la grille du garage et contrôlons l’arrivée des tuyaux sous la cuisine. Le compost et les pots du jardin hébergent d’autres insectes : une photo suffit en général à lever l’ambiguïté.',
        photo: photoVille('paris-16', 'hameau-boileau.jpg', 'Maisons à colombages et auvents de tuiles derrière une grille couverte de lierre, le long d’une allée arborée du hameau Boileau', 'Le **hameau Boileau**, à Auteuil : dans une maison, la visite descend jusqu’au garage et aux regards d’évacuation.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1240184_Paris_XVI_hameau_Boileau_rwk.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Office, cave ou garage : mettre un nom sur le cafard aperçu à Paris 16e',
    intro: 'L’espèce commande presque tout le reste : l’étage à fouiller, le produit, la personne à prévenir. Comparez l’insecte à ces quatre images, idéalement avec une règle ou une pièce de monnaie à côté sur votre photo.',
    items: [
      {
        nom: 'La blatte germanique, au chaud près des appareils',
        texte: 'De teinte noisette, avec **deux traits sombres** juste derrière la tête, elle atteint **13 à 16 mm**. Elle s’installe à l’intérieur, près de l’eau et de la chaleur : moteur de réfrigérateur, joint de lave-vaisselle, tiroir chauffant, arrière d’un four encastré. Dans une cuisine équipée, le bandeau du bas forme pour elle un long couloir fermé. Nous le retirons quand il est clipsé.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : dans une cuisine équipée, cherchez-la derrière la plinthe clipsée et le four.' },
      },
      {
        nom: 'La blatte orientale, familière des sous-sols',
        texte: 'Sombre, brillante, plutôt lente et incapable de voler, elle mesure entre **18 et 29 mm**. Les caves, les égouts et les canalisations lui conviennent mieux que votre office. En voir une près d’une bouche de sol du parking doit conduire au réseau d’évacuation. Notre dossier [cafard noir dans la maison](/blog/cafard-noir-maison) explique ce qu’il faut regarder avant de vider les placards.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale**, adultes et jeunes : au garage ou à la cave, elle désigne une évacuation à contrôler.' },
      },
      {
        nom: 'L’oothèque, un étui que la mère garde avec elle',
        texte: 'Chez la blatte germanique, la femelle transporte son étui presque jusqu’à l’éclosion ; il contient le plus couramment une trentaine d’œufs, avec des écarts de **18 à 50**. La blatte orientale dépose le sien, garni de **12 à 18 œufs**, près de la nourriture. Un étui trouvé au fond d’un garde-manger n’a donc pas la même signification selon sa forme et l’endroit : gardez-le dans un sachet pour nous le montrer.',
        photo: { ...PH_OOTHEQUE, legende: 'Femelle de **blatte germanique** et son étui d’œufs : un étui déposé seul mérite d’être conservé pour identification.' },
      },
      {
        nom: 'Les jeunes, plus foncés et sans ailes',
        texte: 'À la sortie de l’œuf, une blatte germanique mesure environ **3 mm**. Elle paraît presque noire, ce qui la fait prendre pour une autre espèce ou pour un petit coléoptère du parquet. Son allure rapide et ses antennes très longues tranchent la question. Plusieurs jeunes au même endroit signifient qu’un refuge se trouve à portée de quelques mètres : inutile de commencer par la pièce opposée de l’appartement.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : leur point de rassemblement indique où commencer la recherche dans un grand logement.' },
      },
    ],
  },
  local: {
    titre: 'Avant 1919, années 1930, après-guerre, années 1980 : où se logent les cafards selon l’âge des murs du 16e',
    paras: [
      '**Immeubles d’avant 1919.** Ils abritent **24 504** résidences principales du 16e (Insee). Dans ces volumes, nous regardons si la cuisine a changé de place et si un conduit condamné subsiste derrière un placard. Un mur creux n’est pas un nid par principe, mais il peut relier deux pièces éloignées. Le gel se dépose alors aux deux extrémités du passage, et le trou se referme une fois l’activité éteinte.',
      '**Immeubles de 1919 à 1945.** Avec **20 680** résidences principales, cette période pèse lourd ici, puisqu’Auteuil et la Muette se lotissaient encore entre les deux guerres. Si votre cuisine possède un vide-ordures, un garde-manger ventilé ou un placard sous fenêtre, signalez-le en prenant rendez-vous. Ces équipements peuvent communiquer avec l’extérieur ou avec les voisins. Nous contrôlons leur trappe, leur joint et la propreté du conduit avec l’accord du syndic.',
      '**Immeubles de 1946 à 1970.** Ils rassemblent **20 510** résidences principales. Quand les cuisines se superposent, une gaine verticale peut desservir plusieurs foyers. Un seul point de gel au quatrième étage ne dit rien du troisième. La bonne question à poser au conseil syndical : qui, sur cette colonne, a vu des blattes ces six derniers mois ? Les réponses dessinent la carte avant même notre arrivée ([causes des cafards en appartement](/blog/cafards-appartement-causes-solutions)).',
      '**Constructions plus récentes.** De 1971 à 1990, l’Insee en dénombre **10 225** ; puis **3 366** jusqu’en 2005 et **1 408** entre 2006 et 2020. Faux plafonds, gaines techniques, parkings et locaux à vélos peuvent ajouter des recoins. Une construction propre et bien isolée n’exclut pas une blatte arrivée avec un appareil. Nous ouvrons la trappe technique, vérifions les fourreaux et demandons au gestionnaire quels lots ont récemment signalé un insecte.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 16e (75016, 75116) : le bâtiment d’abord, le produit ensuite',
    etapes: [
      { t: 'Présentez-nous les lieux', x: 'Appartement, maison, loge ou commerce ; époque approximative ; étage ; animaux. Joignez une photo de l’insecte. Pour un **T1 ou un T2, le traitement commence à 120 € TTC**. Une surface plus grande donne lieu à un devis gratuit, remis avant tout engagement ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'La lecture des passages', x: 'Lampe en main, le technicien suit l’eau : arrivée, évacuation, colonne, cave. Il note les traces, démonte seulement ce qui se remet en place et vous montre ce qu’il découvre. Si l’origine semble commune, il vous indique à qui s’adresser dans l’immeuble.' },
      { t: 'Une intervention retenue', x: 'Le **gel appât** est déposé près des refuges, jamais au milieu d’une pièce. Selon le cas s’ajoutent la **vapeur sèche** sur les joints et une **pulvérisation ciblée** réalisée par un technicien titulaire du **Certibiocide**. Parquets, pierres et tissus sont protégés au préalable.' },
      { t: 'Un dossier que l’on peut ressortir', x: 'Vous conservez l’**attestation**, l’emplacement des appâts, la liste des rebouchages conseillés et votre **garantie d’un an**. Quand le devis prévoit un contrôle, sa date tient compte du temps que mettent les œufs à éclore.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 16e (75016, 75116) : cinq situations types, de l’office au garage',
    cas: [
      { t: 'La cuisine que l’on n’a pas refaite depuis vingt ans', x: 'Situation type : une propriétaire aperçoit deux insectes bruns près de la cafetière. Le réfrigérateur n’a pas bougé depuis son installation et un joint suinte derrière. Nous écartons l’appareil avec précaution, traitons son moteur et la rainure du mur, puis lui conseillons de faire reprendre la fuite. Sans cette réparation, l’eau continuerait d’attirer d’autres visiteurs.' },
      { t: 'La maison avec garage en sous-sol', x: 'Imaginons une famille d’Auteuil qui trouve de grosses blattes noires au pied de la chaudière. Rien à l’étage. La grille du siphon est cassée et le regard mal fermé. Nous traitons le sous-sol, pas les chambres, et donnons la priorité à la remise en état de l’évacuation par un plombier.' },
      { t: 'L’appartement au-dessus d’un traiteur', x: 'Dans cet exemple, les insectes apparaissent toujours après la fermeture du commerce. Plutôt que d’accuser, nous proposons une inspection des deux côtés du plancher. Si des traces existent dans la réserve, le commerçant reçoit son propre compte rendu et le syndic décide du colmatage de la traversée commune.' },
      { t: 'Le parent âgé qui ne voit plus très bien', x: 'Une fille appelle pour son père : il pense à des fourmis, elle reconnaît des blattes. Nous fixons l’heure avec elle, en présence d’un proche si possible. Le gel évite de déplacer le mobilier, les boîtes de médicaments sont écartées et une feuille écrite en gros caractères résume les consignes.' },
      { t: 'La copropriété qui hésite depuis un an', x: 'Trois signalements, aucun lien établi, puis un quatrième. Pour ce cas d’école, nous plaçons des pièges numérotés dans les locaux communs et chez les occupants volontaires. Après relevé, le conseil syndical dispose de faits : tel escalier est actif, tel autre non. Il peut voter une intervention limitée à la bonne colonne.' },
    ],
  },
  quiPaie: {
    titre: 'Propriétaire occupant, bailleur ou syndic : qui prend en charge les cafards à Paris 16e ?',
    paras: [
      'Dans le 16e, **35 863** résidences principales sont habitées par leur propriétaire et **39 188** par un locataire (Insee). Le premier règle le traitement de ses pièces privatives. Pour le second, la loi du 6 juillet 1989 est claire à son article 6 : le bailleur remet un logement sans infestation de nuisibles ou de parasites. Un message écrit demandant un traitement, des photos et la date de découverte forment un bon point de départ.',
      'Restent **5 743** ménages logés gratuitement, par un parent ou un employeur par exemple. Leur accord d’occupation peut prévoir des règles particulières ; mieux vaut le relire avant de commander des travaux. Quant à la cave, au local à déchets ou à la colonne d’évacuation, ils relèvent du **syndic** lorsqu’ils sont communs. La désinsectisation de ces parties peut se retrouver ensuite dans les charges récupérables.',
      'Un désaccord persiste sur l’origine ? Évitez de retenir une partie du loyer ou d’avancer une somme pour quelqu’un d’autre. L’**ADIL** renseigne gratuitement sur votre situation, puis un **conciliateur de justice** peut faciliter la discussion, sans rendre de décision à votre place. Notre article sur [les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) détaille les situations courantes.',
    ],
  },
  faq: [
    { q: 'Quel est le tarif d’un traitement anti-cafards à Paris 16e ?', a: 'À partir de **120 € TTC** pour un T1 ou un T2. Un appartement familial, une maison ou des parties communes demandent un chiffrage particulier, toujours gratuit. Le devis précise les pièces concernées, la méthode et le suivi éventuel, afin que vous sachiez ce que vous acceptez avant notre venue.' },
    { q: 'J’habite en 75116 et non en 75016 : le prix ou le délai changent-ils ?', a: 'Non, ce sont deux codes postaux d’un même arrondissement. La limite passe au niveau de la rue de Passy, avec 75116 au nord et 75016 au sud. Indiquez tout de même le bon code avec votre adresse : il aide le technicien à ne pas se tromper de secteur dans un territoire aussi étiré.' },
    { q: 'Vivre en lisière du bois de Boulogne expose-t-il aux cafards ?', a: 'Pas aux blattes germaniques, qui vivent à l’intérieur des bâtiments. Près des arbres, d’autres insectes bruns peuvent entrer par une fenêtre éclairée et créer la confusion. Photographiez celui que vous avez trouvé avant d’acheter un produit : s’il ne s’agit pas d’un cafard, aucun traitement de cuisine n’est utile.' },
    { q: 'Ma maison se trouve dans une villa privée d’Auteuil : dois-je prévenir l’association de copropriétaires ?', a: 'Oui si l’origine touche un réseau partagé, un local commun ou la voie privée. Si tout se passe dans votre cuisine, le traitement peut rester chez vous. Après l’inspection, nous précisons par écrit laquelle des deux hypothèses paraît la plus solide, ce qui vous évite d’alerter tout le hameau sans raison.' },
    { q: 'Le gardien peut-il recevoir le technicien pendant que je travaille ?', a: 'Oui, si vous l’y autorisez et s’il accepte cette mission. Donnez-nous son nom, l’heure et la liste des pièces accessibles. Nous lui remettons les consignes puis vous appelons pour le bilan. Rangez au préalable papiers, bijoux et médicaments, afin que personne n’ait à les manipuler.' },
    { q: 'Je vois des blattes noires au parking de mon immeuble : est-ce à moi d’appeler ?', a: 'Prévenez d’abord le syndic, car un parking collectif fait partie des espaces qu’il administre. Joignez une photo et le numéro de la place la plus proche. Nous pouvons ensuite intervenir à sa demande sur les siphons, les regards et le pied des colonnes. Votre appartement n’est à inspecter que si des insectes y circulent aussi.' },
    { q: 'Les immeubles des années 1930 sont-ils plus infestés que les autres dans le 16e ?', a: 'Aucune donnée publique ne permet de l’affirmer. L’Insee compte les logements par période de construction, pas les blattes. Ce qui varie, ce sont les cachettes : garde-manger ventilé, vide-ordures, plafond suspendu, gaine technique. Nous adaptons donc la recherche et le traitement au bâtiment, sans en tirer de verdict sur son état.' },
    { q: 'Mon immeuble possède un ancien vide-ordures : faut-il le condamner ?', a: 'C’est une décision de copropriété, pas un préalable au traitement. Un conduit encrassé offre nourriture et abri, et ses trappes ouvrent sur plusieurs logements. On peut commencer par le nettoyer, contrôler les joints et le surveiller avec des pièges. Si les captures continuent, le syndic aura des éléments pour mettre sa fermeture à l’ordre du jour.' },
    { q: 'Dois-je refaire toute ma cuisine pour me débarrasser des blattes ?', a: 'Non. Un traitement bien placé agit dans une cuisine ancienne comme dans une neuve. Les seuls travaux utiles sont ciblés : arrêter une fuite, refixer une plinthe, fermer le pourtour d’un tuyau. Si une rénovation est déjà prévue, prévenez-nous avant la dépose des meubles afin d’éviter que les insectes ne se dispersent.' },
    { q: 'J’ai un aquarium ou des oiseaux près de la cuisine : que faut-il prévoir ?', a: 'Parlez-nous-en dès le premier message. Ni un bac ni une cage ne doivent se trouver sur le trajet d’un insecticide : nous orientons donc le traitement vers le gel, posé loin d’eux. Si une pulvérisation était nécessaire dans une autre pièce, nous conviendrions d’abord du déplacement de la cage ou de la protection du bac, avec les consignes du produit.' },
    { q: 'Un hôtel proche du Trocadéro peut-il faire contrôler ses chambres une par une ?', a: 'Oui. Nous travaillons à partir du planning, en priorité dans les chambres libres situées autour du signalement. L’office d’étage, la salle du petit déjeuner et la lingerie sont vérifiés en parallèle. La direction reçoit un relevé par numéro de chambre, ce qui permet de remettre en service celles où rien n’a été trouvé.' },
    { q: 'Je tiens une boutique alimentaire rue de Passy : comment préparer un contrôle ?', a: 'Rassemblez vos fiches de nettoyage, les comptes rendus de passage et un plan des pièges. Le règlement (CE) 852/2004 demande des procédures de lutte contre les nuisibles dans le secteur alimentaire. Nous vous fournissons les pièces relatives à notre travail ; notre guide [plan de lutte du restaurant](/blog/restaurant-plan-lutte-nuisibles) donne une base simple.' },
    { q: 'Qui appeler en urgence pour des cafards un dimanche dans le 16e ?', a: 'Vous pouvez nous joindre au **07 68 07 72 19**, dimanche compris. Expliquez ce qui presse : personne fragile, repas à servir, insectes visibles en plein après-midi. Notre exterminateur prend le premier créneau disponible et vous dit quoi laisser en place entre-temps, sans facturer le week-end plus cher.' },
    { q: 'Pourquoi trouve-t-on des cafards dans la salle de bains d’un appartement impeccable ?', a: 'Parce que l’eau les intéresse davantage que l’éclat du carrelage. Une trappe de baignoire, un siphon peu utilisé ou un joint humide suffit. La propreté limite la nourriture, elle ne ferme pas les passages. Pour savoir où regarder, consultez [cafards, salle de bains et canalisations](/blog/cafards-salle-de-bain-canalisations).' },
    { q: 'Les œufs résistent-ils au traitement ?', a: 'Ils sont protégés par leur étui et ne mangent évidemment pas d’appât. C’est après l’éclosion que les jeunes rencontrent le gel, à condition qu’il soit encore en place. Voilà pourquoi il ne faut pas nettoyer les points déposés. L’article [reconnaître les oothèques](/blog/oeufs-de-cafards-ootheques-reconnaitre) vous aidera à repérer les étuis vides.' },
    { q: 'En combien de temps verrai-je moins de blattes ?', a: 'Comptez **au moins sept jours** avant une diminution bien visible avec un appât, selon l’université de Californie. L’incubation dure environ trente jours chez la blatte germanique, ce qui peut entraîner quelques apparitions tardives. Des pièges datés montrent si la courbe descend, mieux qu’une impression de fin de soirée.' },
    { q: 'Une personne asthmatique doit-elle s’inquiéter des cafards ?', a: 'Oui, la question mérite d’être prise au sérieux : la blatte germanique produit des allergènes susceptibles d’aggraver l’asthme. Demandez un avis médical en cas de gêne. De notre côté, nous privilégions le gel et prévoyons l’aspiration des débris visibles. Mentionnez l’asthme avant la visite pour que nous adaptions les produits et le temps d’absence.' },
    { q: 'Je pars plusieurs semaines : mieux vaut traiter avant ou après ?', a: 'Avant, si vous avez déjà vu des insectes, à condition que quelqu’un puisse relever les pièges. Une cuisine fermée avec une fuite et des denrées ouvertes laisse le temps à la colonie de se développer. Videz le réfrigérateur s’il doit être arrêté, descendez les déchets et confiez les observations à une personne de confiance.' },
    { q: 'Traitez-vous aussi les cafards autour du 16e ?', a: 'Oui, dans tous les secteurs voisins : le [8e](/cafards/paris-8) et le [17e](/cafards/paris-17) par la terre, le [7e](/cafards/paris-7) et le [15e](/cafards/paris-15) de l’autre côté de la Seine. À l’ouest, voyez la page [Hauts-de-Seine](/cafards/hauts-de-seine). L’ensemble de la capitale figure sur [cafards à Paris](/cafards/paris).' },
    { q: 'Que faut-il vous transmettre pour un appartement de plusieurs pièces ?', a: 'Un croquis fait à la main convient très bien : cuisine, salles d’eau, cloison mitoyenne, points où vous avez vu l’insecte. Ajoutez deux photos et l’époque de l’immeuble si vous la connaissez. Par WhatsApp ou au **07 68 07 72 19**, nous répondons avec un devis gratuit et des questions précises.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P16,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Paris 16e (75016, 75116) : le carnet d’entretien en sept lignes',
      points: [
        '**Tarif d’entrée** : 120 € TTC pour un T1 ou un T2, [autres surfaces](/tarifs/cafards) sur devis gratuit.',
        '**Information utile** : l’époque de l’immeuble et la date de la dernière rénovation de la cuisine.',
        '**Appartement ancien** : anciens passages de tuyaux et meubles fixes à contrôler.',
        '**Maison ou garage** : grille, regard et chaudière avant les étages.',
        '**Parties communes** : le syndic commande, nous fournissons plan et relevés.',
        '**Traitement** : gel en premier choix, pulvérisation seulement là où elle se justifie.',
        '**Après** : attestation, conseils écrits et un an de garantie.',
      ],
    },
    barometre: 'L’âge des immeubles, le nombre de maisons et l’ancienneté des ménages sont tirés du recensement de l’Insee. L’histoire d’Auteuil, de Passy et de Chaillot vient de Wikipédia. Aucun de ces chiffres ne compte les blattes : ils nous servent à savoir où regarder. Les données sur l’insecte sont reliées à leurs sources au bas de cette page.',
    interventionNote: 'Plus bas, des clichés de vrais chantiers franciliens montrent notre façon de travailler. Vous avez déjà posé du gel sans succès ? Lisez [pourquoi un gel anti-cafard ne marche pas](/blog/gel-anti-cafard-ne-marche-pas) avant d’en ajouter.',
    methodes: {
      titre: 'Pierre, parquet, inox : le traitement anti-cafards qui respecte votre intérieur du 16e',
      intro: 'Une bonne méthode atteint la cachette sans abîmer ce qui l’entoure. Nous vous expliquons ici le rôle de chaque technique, ses limites et les surfaces que nous écartons.',
      items: [
        { t: 'Gel : une présence presque invisible', x: 'Quelques gouttes sous un rail, au dos d’une charnière ou près d’un compresseur. L’insecte s’en nourrit et l’effet s’étend au fil des jours. Selon l’université de Californie, l’appât donne de meilleurs résultats que la pulvérisation. Il ne laisse rien sur un plan en marbre, puisque nous ne l’y posons pas.' },
        { t: 'Vapeur sèche : pour les zones lavables', x: 'Charnière en métal, siphon, joint de carrelage : la chaleur agit immédiatement sur ce qu’elle touche. Nous l’éloignons des marqueteries, des papiers peints et des appareils électriques. Un essai discret peut être fait lorsque la matière nous laisse un doute.' },
        { t: 'Insecticide ciblé : en quantité comptée', x: 'Une colonie installée derrière plusieurs meubles peut imposer une application complémentaire. Elle vise la fente, pas l’air de la pièce. Le technicien certifié vous indique quand revenir et comment aérer ; les aliments, jouets et couverts sont rangés avant de commencer.' },
        { t: 'Colmatage : une finition qui compte', x: 'Refermer trop tôt pourrait déplacer les insectes. Nous agissons donc d’abord, puis nous bouchons les petits passages privatifs. Pour une colonne partagée ou un mur porteur, le rapport signale le défaut et laisse le syndic mandater l’entreprise compétente.' },
        { t: 'Aérosols et diffuseurs : à laisser de côté', x: 'Ils déposent un film sur les meubles sans atteindre le fond du coffrage. Les blattes changent alors de pièce, et l’appât pollué perd de son intérêt. Si vous en avez utilisé un, notez le nom du produit et la date au lieu de tout laver en urgence.' },
      ],
    },
    pourquoi: {
      titre: 'Cafards à Paris 16e : ce que notre société de désinsectisation met derrière le mot « soin »',
      items: [
        { t: 'Des gestes préparés', x: 'Protection au sol, appareils soulevés plutôt que traînés, plinthes remises en place : la cuisine doit rester la vôtre.' },
        { t: 'Un diagnostic argumenté', x: 'Nous montrons la trace ou le passage qui justifie l’intervention. Si nous n’avons pas de preuve, nous le disons.' },
        { t: 'Une parole mesurée', x: 'Les échanges ont lieu avec la personne désignée. Les voisins ne sont contactés qu’avec votre accord ou par le syndic.' },
        { t: 'Un technicien habilité', x: 'Le Certibiocide encadre l’usage des produits professionnels. Vous connaissez les précautions avant leur application.' },
        { t: 'Des écrits bien classés', x: 'Devis, attestation et emplacement des appâts peuvent rejoindre le carnet de l’immeuble ou le dossier du bailleur.' },
        { t: 'La même disponibilité toute la semaine', x: 'Soirée, samedi ou dimanche : nous convenons d’une heure compatible avec la maison, sans supplément.' },
      ],
    },
    attente: {
      titre: 'Avant notre visite dans le 16e : quelques gestes utiles, aucun démontage',
      faire: [
        'Retrouver, si possible, la date de la **dernière rénovation de cuisine**.',
        'Repérer les **fuites** : une feuille de papier sèche posée sous le siphon les révèle.',
        'Placer les **farines, thés et biscuits** dans des boîtes à couvercle.',
        'Prévoir la **clé de la cave** ou du local technique.',
        'Demander au **gardien** si d’autres étages se sont plaints.',
      ],
      eviter: [
        'Déplacer seul un **réfrigérateur lourd** ou un four encastré.',
        'Couler de la **javel** dans toutes les évacuations la veille.',
        'Reboucher un **trou actif** avant de nous l’avoir montré.',
        'Déposer des **cartons de cuisine** dans la cave commune.',
        'Vaporiser un **insecticide** sur les traces repérées.',
      ],
      note: 'Les étapes de croissance de l’insecte, utiles pour comprendre le suivi, sont présentées dans [le cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    },
    tarifsIntro: 'Dans le 16e, un studio, une maison et une colonne d’immeuble n’appellent pas le même devis. Nous chiffrons les pièces touchées, l’accès aux refuges et le suivi, plutôt que l’adresse ou le standing. L’étude à distance est gratuite, avec un prix de départ fixé pour les petites surfaces.',
    garantie: {
      titre: 'Un an de garantie contre les cafards à Paris 16e : le dossier reste ouvert',
      paras: [
        'Si une blatte se montre après notre passage, comparez l’endroit avec le plan remis le jour du traitement. Est-ce la même cloison, une autre pièce, le sous-sol ? Envoyez-nous cette précision avec une image. La **garantie d’un an** permet de reprendre la zone traitée et de vérifier l’état des appâts.',
        'Il arrive que l’enquête mène ailleurs : une fuite non réparée, un appareil livré depuis peu, une colonne qui n’a jamais été ouverte. Nous distinguons alors la reprise chez vous des travaux à demander au plombier ou au syndic. Cette séparation claire vaut mieux qu’une nouvelle couche de produit posée au hasard.',
      ],
    },
    pros: {
      titre: 'Hôtels, tables, bureaux et Ehpad du 16e : une vigilance anti-cafards inscrite dans la durée',
      intro: 'Dans un établissement, la discrétion ne dispense pas de garder des preuves. Nous organisons les visites avec un responsable, consignons les observations et adaptons le rythme à l’activité réelle.',
      items: [
        { t: 'Hôtels', x: 'L’arrondissement compte **73 hôtels** pour **3 417 chambres**, dont onze établissements cinq étoiles (Insee). Notre passage couvre l’office, la lingerie, le local à bagages et les chambres reliées au point signalé.' },
        { t: 'Restaurants et traiteurs', x: 'Réserve, plonge, chambre froide, arrivée des livraisons : le traitement des cafards se fait une fois la cuisine à l’arrêt. Vous recevez une fiche à joindre à vos procédures d’hygiène.' },
        { t: 'Bureaux', x: 'Machine à café, réfrigérateur collectif et poubelle du vendredi soir concentrent les risques. Un contrôle avant l’arrivée des équipes évite de transformer le coin repas en zone interdite.' },
        { t: 'Ehpad et foyers', x: 'Nous validons l’ordre des pièces avec la direction : cuisine, office, buanderie, puis chambres touchées. L’accord sur les déplacements des résidents est pris avant toute application.' },
      ],
    },
    prevention: {
      titre: 'Dans le 16e, prévenir les cafards avec cinq rendez-vous d’entretien',
      items: [
        { t: 'Une fois par an, déplacer un gros appareil', x: 'Faites-vous aider pour nettoyer derrière le réfrigérateur ou la cuisinière. C’est aussi l’occasion de regarder l’état du tuyau et de la prise.' },
        { t: 'Au changement de robinet, regarder le mur', x: 'Le plombier vient d’ouvrir le meuble ? Demandez-lui de reboucher le vide autour de la conduite avant de refermer.' },
        { t: 'Avant l’hiver, descendre à la cave', x: 'Un tour de lampe révèle une grille fendue, une flaque ou un sac oublié. Photographiez ce qui relève de la copropriété.' },
        { t: 'Après une réception, vider la cuisine', x: 'Bouteilles rincées, restes emballés, miettes retirées sous les dessertes : la nuit qui suit un dîner ne doit pas devenir un festin.' },
        { t: 'À la livraison d’un appareil, garder l’emballage dehors', x: 'Contrôlez les cartons sur le palier ou à l’entrée. Une capsule d’œufs se loge facilement dans une alvéole.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 16e (75016, 75116) : décrivez le lieu, nous fixons la priorité',
      paras: [
        'Un insecte noir dans un garage laisse le temps de prévenir le syndic. Des blattes brunes autour d’un biberon, d’un plateau-repas ou d’un poste de cuisine demandent une réponse plus prompte. Dites-nous qui est concerné et ce que vous avez vu : l’**urgence** se juge sur ces faits, pas sur le nombre exact d’insectes.',
        'Composez le **07 68 07 72 19**, puis préparez code, étage, accès de service et numéro de téléphone du gardien s’il doit nous ouvrir. Le 16e est long et une voie privée peut avoir plusieurs entrées. Une indication précise permet au technicien d’arriver directement au bon portail avec son matériel.',
      ],
    },
    mairieNote: 'La mairie du 16e, avenue Henri-Martin, ne traite pas les cuisines privées. Un appartement loué se règle d’abord avec le **bailleur**, un sous-sol commun avec le **syndic**. Quand un immeuble présente un problème d’hygiène durable et que les courriers restent sans suite, elle peut vous orienter vers le service parisien concerné.',
  },
}

export default fiche
