import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94017', 'Champigny-sur-Marne')
const WIKI_CHAMPIGNY = wiki('Champigny-sur-Marne', 'quartiers, logement, Marne, économie')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Tours du Bois-l’Abbé et des Mordacs, cités-jardins de l’entre-deux-guerres, pavillons de Cœuilly, maisons des bords de Marne : à Champigny-sur-Marne, chaque quartier a ses cafards. Nous nommons l’espèce, remontons jusqu’au nid, puis traitons au gel, en pulvérisation ciblée ou à la vapeur.',
  societe: {
    titre: 'Société de désinsectisation à Champigny-sur-Marne (94500) : une ville partagée entre tours et pavillons',
    paras: [
      'Champigny-sur-Marne compte **78 072 habitants** sur **11,30 km²** (Insee), soit près de **6 900 habitants au km²**. Son parc de logements est coupé en deux : **67,8 % d’appartements** et **30,9 % de maisons individuelles** d’après Wikipédia, avec **37 % de logements sociaux** parmi les résidences principales. Pour un cafard, ce sont deux mondes : la tour où les cuisines communiquent par les gaines, et la maison où il remonte de la cave.',
      'Dans les immeubles, l’insecte à soupçonner en premier est la **blatte germanique**, petite, brun clair, incapable de survivre dehors, qui recherche la tiédeur des moteurs d’électroménager. Dans les maisons anciennes et le long de la Marne, qui longe la commune au nord comme au sud, la **blatte orientale**, plus grosse et sombre, s’accommode très bien des sous-sols humides. Notre **société de désinsectisation** met donc un nom sur l’insecte avant de proposer quoi que ce soit : on ne les combat pas de la même manière.',
      'Notre base de **Saint-Maurice** se trouve à environ 6 km : nous passons à Champigny tous les jours, le soir et le week-end compris, sans hausse de tarif. Pour les autres nuisibles de la ville, voyez nos pages [dératisation à Champigny-sur-Marne](/deratisation/champigny-sur-marne), [punaises de lit à Champigny-sur-Marne](/punaises-de-lit/champigny-sur-marne), [souris à Champigny-sur-Marne](/souris/champigny-sur-marne) et [acariens à Champigny-sur-Marne](/acariens/champigny-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '30,9 %', texte: 'des logements campinois sont des maisons individuelles (Wikipédia). Caves, sous-sols et buanderies y offrent à la blatte orientale la fraîcheur humide qu’elle apprécie.', source: WIKI_CHAMPIGNY },
    { valeur: '37 %', texte: 'de logements sociaux parmi les résidences principales de Champigny. Dans un immeuble collectif, la blatte germanique peut voyager d’un foyer à l’autre en suivant les canalisations.', source: WIKI_CHAMPIGNY },
    { valeur: '6 mm', texte: 'c’est la longueur de l’oothèque de la blatte germanique. Ce minuscule étui abrite une trentaine d’œufs (de 18 à 50), qui éclosent au bout d’environ 30 jours d’incubation.', source: WIKI_GERMANIQUE },
    { valeur: '30 000', texte: 'descendants et plus en une année pour une seule femelle de blatte germanique, d’après l’université de Californie. Voilà pourquoi quelques individus aperçus ce mois-ci justifient d’agir sans tarder.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Champigny-sur-Marne : ce que nous vérifions selon le quartier',
    intro: 'La ville compte **huit conseils de quartier**, des bords de Marne au Plateau : Tremblay-Polangis-Plant, Maroc, Centre-Ville-Coteaux, Quatre-Cités-Simonettes, Plateau-VDO, Cœuilly-Village Parisien, les Mordacs et le Bois-l’Abbé. Nous les regroupons ici en cinq secteurs, selon le type de bâti et les abris qu’il procure aux blattes.',
    zones: [
      {
        nom: 'Le Bois-l’Abbé, les Mordacs et les tours',
        texte: 'Au centre du Bois-l’Abbé se dresse la **tour Rodin**, construite en 1968 ; autour d’elle, comme aux Mordacs, barres et tours d’habitat social rassemblent un grand nombre de logements. La blatte germanique y emprunte les **gaines techniques**, les **colonnes d’évacuation** et les **locaux à déchets** pour changer d’étage. Désinsectiser un appartement isolé ne suffit pas si le voisin du dessous reste infesté : nous relevons les points d’entrée et, avec l’accord du locataire, les signalons au bailleur.',
        photo: photoVille('champigny-sur-marne', 'tour-rodin-bois-l-abbe.jpg', 'La tour Rodin et les immeubles du quartier du Bois-l’Abbé à Champigny-sur-Marne', 'La **tour Rodin**, au Bois-l’Abbé : dans un immeuble de grande hauteur, la blatte germanique circule par les gaines entre les étages.', 'Siciliathisma', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tour_Rodin.png'),
      },
      {
        nom: 'Les bords de Marne : Tremblay, Polangis et le Plant',
        texte: 'Le long de la rivière, entre le **parc du Tremblay** et le pont de Champigny, maisons et petits immeubles côtoient l’eau. Caves enterrées, regards d’eaux pluviales, sous-sols qui suintent après la pluie : la **blatte orientale** s’y plaît bien plus que dans les étages. Elle se faufile par un siphon qui ne sert plus ou par le jour laissé autour d’un tuyau. Nous traitons le sous-sol et les pièces d’eau, puis vous montrons ce qu’il faut reboucher.',
        photo: photoVille('champigny-sur-marne', 'berges-de-la-marne.jpg', 'Les arbres des berges de la Marne à Champigny-sur-Marne au début du printemps', 'Les **berges de la Marne** à Champigny : dans les sous-sols humides proches de la rivière, on rencontre surtout la blatte orientale.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Champigny_-_Champigny-sur-Marne_(FR94)_-_2021-03-24_-_1.jpg'),
      },
      {
        nom: 'Le centre-ville, les Coteaux et la place du Marché',
        texte: 'Autour de l’**église Saint-Saturnin**, de la mairie et de la **place du Marché**, que la municipalité réaménage pour y attirer davantage de commerces, se regroupent boulangeries, restaurants et épiceries. Chaleur des fours, réserves de denrées, cartons de livraison : la blatte germanique y prend ses quartiers dès qu’on la laisse faire. Nous intervenons en dehors des heures d’ouverture, avec un plan de lutte et une **attestation** destinée aux contrôles d’hygiène.',
        photo: photoVille('champigny-sur-marne', 'eglise-saint-saturnin.jpg', 'L’église Saint-Saturnin au centre du vieux Champigny', 'L’**église Saint-Saturnin**, au cœur du vieux Champigny : aux alentours, commerces de bouche et immeubles anciens à surveiller.', 'Gabriel y Galan', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Champigny-sur-Marne_(94)_%C3%89glise_Saint-Saturnin.jpg'),
      },
      {
        nom: 'Cœuilly, le Village Parisien et le Maroc',
        texte: 'Ici dominent les **pavillons** : rues résidentielles de Cœuilly et du Village Parisien, terrains bas du **Maroc**, dont le nom viendrait des marécages travaillés jadis par les maraîchers. Dans une maison, les blattes arrivent rarement par hasard : un siphon de sous-sol à sec, un vide sanitaire humide, un carton remonté du garage. Nous passons en revue la cuisine, la buanderie, la cave et le garage avant de choisir la méthode.',
        photo: photoVille('champigny-sur-marne', 'chateau-de-coeuilly.jpg', 'Le château de Cœuilly, ses toits d’ardoise et ses cheminées de brique derrière une grille', 'Le **château de Cœuilly** : dans les rues pavillonnaires du quartier, les cafards se cachent aussi au sous-sol et au garage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_C%C5%93uilly_-_Champigny-sur-Marne_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'Le Plateau, les Quatre-Cités et les zones d’activités',
        texte: 'Sur le Plateau, près du **parc départemental du Plateau**, la zone industrielle réunit les parcs d’activités de la ville, dont la **ZAC des Nations** (7,3 hectares) et les **Grands Godets**. Ateliers, entrepôts et entreprises du bâtiment disposent de vestiaires, de coins repas et de piles de cartons, où la blatte germanique trouve refuge. Dans les quartiers voisins des Quatre-Cités et des Simonettes, petits collectifs et maisons se côtoient : nous ajustons la méthode au bâti.',
        photo: photoVille('champigny-sur-marne', 'parc-du-plateau.jpg', 'Les allées arborées du parc départemental du Plateau à Champigny-sur-Marne', 'Le **parc départemental du Plateau** : à proximité, les zones d’activités de Champigny demandent un suivi des locaux du personnel.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Plateau_-_Champigny-sur-Marne_(FR94)_-_2021-05-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cafards à Champigny-sur-Marne : quatre photos pour identifier l’intrus',
    intro: 'Dans la cuisine d’une tour du Bois-l’Abbé, attendez-vous plutôt à la blatte germanique ; dans la cave d’une maison de Polangis, la blatte orientale a toutes ses chances. Rapprochez votre insecte de ces images, ou envoyez-nous la vôtre : nous vous répondons avec le nom de l’espèce et la parade qui convient.',
    items: [
      {
        nom: 'La blatte germanique, petite et claire',
        texte: 'De **13 à 16 mm**, couleur brun clair, avec deux **bandes sombres** bien nettes juste derrière la tête. Elle n’existe qu’à l’intérieur des bâtiments et choisit les recoins chauds et humides : arrière du frigo, dessous de l’évier, lave-vaisselle, coffrages de salle de bains. Ses allergènes peuvent aggraver l’asthme. C’est la cible principale de notre **gel appât**.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : l’espèce des cuisines campinoises, en appartement comme en maison.' },
      },
      {
        nom: 'La blatte orientale, grosse et sombre',
        texte: 'Elle atteint **18 à 29 mm**, d’un marron si foncé qu’il paraît noir, avec un léger reflet brillant. Lente et privée de vol, elle aime le frais et l’humide : **caves**, égouts, regards, vides sanitaires. Plutôt que de la transporter, elle abandonne sa capsule de 12 à 18 œufs près d’une source de nourriture. On la croise surtout au rez-de-chaussée et au sous-sol ([le cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** : le gros cafard noir des sous-sols et des canalisations.' },
      },
      {
        nom: 'L’oothèque, la preuve d’une colonie',
        texte: 'Brune, en forme de petit haricot, elle protège la ponte. Celle de la germanique mesure **environ 6 mm** pour une trentaine d’œufs, et la femelle la garde accrochée à l’arrière de son corps presque jusqu’à l’éclosion, une trentaine de jours plus tard. Un étui trouvé derrière un meuble montre que la reproduction a lieu chez vous ([le cycle de vie du cafard](/blog/cycle-de-vie-cafard)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **oothèque** accrochée à une femelle de blatte germanique : une trentaine d’œufs à l’abri.' },
      },
      {
        nom: 'Les bébés cafards',
        texte: 'À la sortie de l’oothèque, ils mesurent **environ 3 mm**, sont foncés et n’ont **pas d’ailes**. On les confond facilement avec des fourmis ou de petites punaises. Apercevoir à la fois des jeunes et des adultes de gabarits différents, c’est le signe que plusieurs générations vivent déjà sous votre toit ([bébé cafard : comment le reconnaître](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques**, sombres et sans ailes, à peine quelques millimètres.' },
      },
    ],
  },
  local: {
    titre: 'Champigny-sur-Marne en pratique : la Marne, les cités-jardins et les grands ensembles',
    paras: [
      'L’histoire de Champigny éclaire en partie ses cafards. Entre les deux guerres, la population triple et la ville se couvre de **cités-jardins**, où maisons et petits collectifs se mêlent ; viennent ensuite les immeubles de grande hauteur, comme la tour Rodin, élevée en 1968 au Bois-l’Abbé. Le bâti ancien a ses **caves** et ses canalisations fatiguées, propices à la blatte orientale ; le collectif plus récent a ses **gaines** et son chauffage, que la germanique adore.',
      'La **Marne** borde la ville des deux côtés, face à Nogent et au Perreux au nord, face à Saint-Maur au sud. Près de la rivière, l’humidité des sous-sols et les réseaux d’eaux usées ouvrent un chemin à la blatte orientale. Le réflexe le plus simple : remettre de l’eau chaque semaine dans les **siphons** de sol, de douche ou de lavabo peu utilisés, et boucher les évacuations de cave qui ne servent pas. Un siphon sec, c’est un tuyau ouvert sur l’égout ([cafards dans la salle de bains et les canalisations](/blog/cafards-salle-de-bain-canalisations)).',
      'Champigny vit aussi au rythme de ses rendez-vous : la **foire aux cochons** chaque début novembre, dont la tradition remonte à 1563, ou le festival Champigny Plage en juillet. Pour les commerçants et restaurateurs, ces temps forts riment avec livraisons plus rapprochées, déchets plus abondants et réserves mieux garnies. C’est le moment de vérifier les arrière-boutiques et les locaux poubelles, et de programmer un passage préventif si nécessaire.',
      'Enfin, la ville change : réaménagement du centre autour de la place du Marché, future gare Champigny Centre sur la ligne 15, créations d’entreprises passées de 902 en 2016 à 1 873 en 2025 d’après Wikipédia. Qui dit emménagements et nouveaux locaux dit cartons et meubles en circulation, et les blattes voyagent avec eux. Inspectez l’électroménager récupéré et ne laissez pas les emballages de livraison traîner dans la cuisine.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Champigny-sur-Marne (94500) : le déroulé de notre intervention',
    etapes: [
      { t: 'Photo et devis', x: 'Vous nous adressez un cliché de l’insecte, de ses crottes ou d’un étui d’œufs. Nous reconnaissons l’espèce et vous communiquons le prix avant tout rendez-vous : à partir de **120 € TTC** pour un T1 ou un T2, sur devis gratuit pour une maison ou un local ([voir nos prix](/tarifs/cafards)).' },
      { t: 'Le repérage', x: 'Le technicien procède avec méthode : moteurs de l’électroménager, dessous d’évier, rails de tiroirs, plinthes, coffrages. En tour, il examine les **gaines** et les traversées de canalisations ; en pavillon, il descend à la **cave**, au garage et à la buanderie, repaires habituels de la blatte orientale.' },
      { t: 'L’application', x: 'Des gouttes de **gel appât** sur les itinéraires des blattes en première intention ; face à une colonie forte, pulvérisation localisée d’un **insecticide professionnel** à effet durable par un technicien **Certibiocide**. Dans les recoins proches de la nourriture, la **vapeur sèche** détruit insectes et œufs sans produit.' },
      { t: 'Le contrôle', x: 'Les jeunes qui sortent des oothèques après notre visite doivent disparaître à leur tour : un passage de contrôle est organisé selon ce que prévoit le devis. Vous conservez une **garantie d’un an** et une attestation pour le bailleur, le syndic ou un contrôle d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Champigny-sur-Marne (94500) : cinq exemples types',
    cas: [
      { t: 'Une cuisine de tour au Bois-l’Abbé', x: 'Les cafards réapparaissent malgré les produits achetés en grande surface. La colonie loge dans la **gaine** qui dessert toutes les cuisines de la colonne. Nous traitons à fond, repérons les points d’entrée et remettons un constat pour demander au bailleur d’agir sur l’ensemble de la colonne.' },
      { t: 'La maison de Polangis et sa cave humide', x: 'De gros insectes noirs et lents se montrent le soir au rez-de-chaussée. C’est la **blatte orientale**, montée de la cave ou d’un regard. Traitement du sous-sol et des pièces d’eau, vérification des siphons, colmatage des jours autour des tuyaux.' },
      { t: 'Le restaurant ou le traiteur du centre', x: 'Moteurs de vitrines, plonge, dessous des fours : chaleur et humidité sans interruption. Nous traitons en dehors du service et organisons un suivi, avec registre et attestation. Le règlement (CE) 852/2004 impose aux exploitants du secteur alimentaire des procédures contre les nuisibles ([plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'L’atelier ou l’entreprise du Plateau', x: 'Un réfectoire, une machine à café, des palettes et des cartons : la blatte germanique s’installe dans les locaux du personnel. Traitement ciblé des zones de pause, conseils sur le stockage, et suivi calé sur votre activité.' },
      { t: 'La maison louée à Cœuilly', x: 'Vous emménagez et découvrez des blattes sous l’évier dès la première semaine ? Elles étaient sans doute là avant vous. Conservez des photos datées et prévenez le propriétaire par courrier : la loi lui impose de louer un logement sans nuisibles. Notre attestation détaille ce que nous avons constaté.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Champigny-sur-Marne : qui prend en charge le traitement ?',
    paras: [
      'Tout part de l’article 6 de la loi du 6 juillet 1989 : le propriétaire doit remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites**. À Champigny, où seuls 44,9 % des habitants possèdent leur logement (Wikipédia), la question se pose pour plus d’un habitant sur deux, dès l’entrée dans les lieux. Des cafards présents au départ : le traitement revient en principe au bailleur.',
      'Une fois installé, si les blattes ne touchent que votre logement et proviennent d’un manque d’entretien, la facture est en général pour vous. Si elles gagnent plusieurs appartements, ou sortent des **parties communes** (gaines, caves, local à déchets), c’est au bailleur ou au syndic de faire désinsectiser l’immeuble ; la dépense figure parmi les **charges récupérables** (service-public.fr).',
      'Dans un grand ensemble comme aux Mordacs ou au Bois-l’Abbé, la stratégie gagnante est collective : avertir les voisins de la même colonne et écrire ensemble au gestionnaire. Traiter en même temps tous les logements touchés donne de bien meilleurs résultats que des interventions éparpillées. Notre attestation liste les pièces traitées et les passages repérés ([qui paie les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte la désinsectisation contre les cafards à Champigny ?', a: 'Le point de départ est fixé à **120 € TTC** pour un T1 ou un T2. Maison avec sous-sol, grand appartement, commerce : le montant passe par un devis gratuit, communiqué avant la visite, sur photo ou au téléphone ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'Venez-vous en urgence à Champigny le soir ou le week-end ?', a: 'Oui, du lundi au dimanche, soirées comprises, sans majoration. Notre base de Saint-Maurice n’est qu’à 6 km environ. Pour un commerce, nous passons avant l’ouverture du rideau ou après la fermeture.' },
    { q: 'J’habite une tour au Bois-l’Abbé : pourquoi les cafards reviennent-ils ?', a: 'Les cuisines d’une même colonne communiquent par les gaines et les canalisations. Tant qu’un appartement voisin reste infesté, la blatte germanique repasse. Faites traiter le vôtre, colmatez les traversées de tuyaux et réclamez au bailleur un traitement de la colonne.' },
    { q: 'Ma maison est près de la Marne et j’ai de gros cafards noirs : est-ce lié ?', a: 'C’est possible. La **blatte orientale** affectionne les sous-sols humides et les réseaux d’eaux usées ; une maison proche de la rivière, avec cave et regards, lui offre ce qu’elle cherche. Remplissez les siphons peu utilisés, bouchez les trous autour des tuyaux et envoyez-nous une photo.' },
    { q: 'Traitez-vous les commerces de la place du Marché et du centre ?', a: 'Oui : boulangeries, restaurants, épiceries, traiteurs. Intervention hors service, plan de lutte écrit, registre et attestation à montrer lors d’un contrôle. La fréquence des passages dépend du type d’activité.' },
    { q: 'Intervenez-vous dans les entreprises de la zone industrielle du Plateau ?', a: 'Oui, dans les réfectoires, vestiaires, bureaux et zones de stockage. Les blattes peuvent arriver cachées dans les cartons et les palettes : nous donnons aussi des conseils pour la réception des marchandises et proposons un suivi selon votre activité.' },
    { q: 'Le local à déchets de ma résidence aux Mordacs grouille de cafards : à qui m’adresser ?', a: 'Au bailleur ou au syndic, par écrit, photos et date à l’appui. Local à déchets et gaines font partie des parties communes : leur traitement incombe au gestionnaire et entre dans les charges récupérables. Gardez un double de votre courrier.' },
    { q: 'Les cités-jardins et les maisons anciennes sont-elles plus touchées ?', a: 'Pas forcément, mais les cafards n’y entrent pas de la même manière. Caves, vieilles canalisations et traversées de tuyaux mal rebouchées favorisent la blatte orientale ; un carton ou un meuble d’occasion peut aussi amener la germanique. Un sous-sol rangé et sec réduit nettement le risque.' },
    { q: 'J’ai vu un cafard dans un pavillon de Cœuilly : faut-il s’inquiéter ?', a: 'Un individu isolé peut venir d’un carton ou d’une canalisation. Posez un piège collant sous l’évier et un autre derrière le frigo pendant quelques jours : s’ils en attrapent plusieurs, ou des jeunes, une colonie est installée et un traitement s’impose. Une photo nous permet d’identifier l’espèce.' },
    { q: 'Faut-il quitter la maison pendant le traitement ?', a: 'Pas avec le gel seul. Après une pulvérisation, il faut sortir quelques heures et aérer avant de rentrer, a fortiori avec de jeunes enfants, une grossesse ou des animaux. Le technicien vous donne la durée adaptée au produit employé.' },
    { q: 'Combien de temps faut-il pour ne plus voir de cafards ?', a: 'L’université de Californie indique qu’un gel appât fait nettement reculer les populations en **7 jours ou plus**. Prévoyez deux à trois semaines pour venir à bout des jeunes nés après le passage. Quelques cafards visibles au début n’ont donc rien d’anormal.' },
    { q: 'Pourquoi éviter bombes et fumigènes avant votre venue ?', a: 'Ils chassent les blattes dans les murs et chez les voisins, et rendent le gel moins attirant : le traitement s’allonge. Si vous en avez déjà utilisé, signalez-le au technicien ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Petit cafard clair ou gros cafard noir : comment les distinguer ?', a: 'La blatte germanique est brun clair, 13 à 16 mm, marquée de deux bandes sombres derrière la tête ; elle vit en cuisine et en salle de bains. La blatte orientale est sombre, luisante, 18 à 29 mm, et vit dans les caves et les canalisations. La première se combat surtout au gel en cuisine, la seconde au sous-sol et autour des évacuations ([petit cafard marron clair](/blog/petit-cafard-marron-clair)).' },
    { q: 'Les cafards sont-ils un risque pour la santé des enfants ?', a: 'Ils transportent des saletés des poubelles et des égouts jusqu’aux plans de travail. Leurs déjections et débris contiennent des **allergènes** susceptibles d’aggraver l’asthme, notamment chez l’enfant. Dans un logement où vit un bébé, mieux vaut traiter sans attendre.' },
    { q: 'Un traitement sans insecticide est-il possible ?', a: 'Pour les recoins accessibles, oui : la **vapeur sèche** détruit cafards et oothèques sans produit. Sur une colonie logée dans une gaine ou un coffrage, elle ne suffit pas toujours : nous vous le disons honnêtement et proposons alors le gel ou une pulvérisation ciblée.' },
    { q: 'Comment préparer le logement ?', a: 'Videz le meuble sous l’évier et les placards bas, rangez la nourriture dans des boîtes fermées, rendez accessibles l’arrière du frigo et de la cuisinière. Un coup d’aspirateur suffit : pas de lavage à grande eau des plinthes, et aucun produit dans les jours qui précèdent.' },
    { q: 'Que couvre votre garantie ?', a: 'Douze mois sur les pièces traitées : si les blattes refont surface, nous revenons constater et retraiter. Elle suppose d’avoir respecté nos consignes (nourriture rangée, aucun insecticide en bombe, passages bouchés) et de nous alerter rapidement.' },
    { q: 'Les remèdes maison peuvent-ils suffire ?', a: 'Bicarbonate ou acide borique agissent lentement, sur une partie des adultes seulement, et pas sur les œufs protégés dans leur étui. Ils aident à surveiller, pas à éliminer une colonie installée ([remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Intervenez-vous dans les communes voisines de Champigny ?', a: 'Oui : [Saint-Maur-des-Fossés](/cafards/saint-maur-des-fosses) de l’autre côté de la Marne au sud, [Nogent-sur-Marne](/cafards/nogent-sur-marne) et [Le Perreux-sur-Marne](/cafards/le-perreux-sur-marne) sur l’autre rive au nord, [Joinville-le-Pont](/cafards/joinville-le-pont) à l’ouest, [Bry-sur-Marne](/cafards/bry-sur-marne), [Villiers-sur-Marne](/cafards/villiers-sur-marne) et [Chennevières-sur-Marne](/cafards/chennevieres-sur-marne) à l’est et au sud-est, et partout dans le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment demander un devis à Champigny ?', a: 'Un appel au **07 68 07 72 19** ou un message WhatsApp avec la photo d’un cafard, de ses déjections ou d’une oothèque. En retour, vous recevez le nom de l’espèce, l’ampleur probable du problème et un prix écrit. Ni frais ni engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_CHAMPIGNY,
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
      titre: 'Traitement des cafards à Champigny-sur-Marne (94500) : 7 points à connaître',
      points: [
        '**Prix de départ** : 120 € TTC pour un T1 ou un T2 ; maison, local ou grand logement sur devis gratuit ([détail des prix](/tarifs/cafards)).',
        '**Identifier d’abord** : germanique dans les cuisines des immeubles, orientale dans les sous-sols des maisons et près de la Marne.',
        '**Trouver le nid** : moteurs, gaines, coffrages, siphons, caves et locaux à déchets.',
        '**Trois méthodes** : gel appât, pulvérisation ciblée si besoin, vapeur sèche sans produit.',
        '**Garantie d’un an** et attestation remise après chaque intervention.',
        '**Locataire en résidence** ? Gaines et parties communes relèvent du bailleur ou du syndic.',
        '**Tous les jours**, y compris en urgence le soir et le week-end, sans majoration.',
      ],
    },
    barometre: 'Les chiffres de cette page (taille des blattes, œufs par oothèque, délai du gel, part de maisons et de logements sociaux) viennent de sources publiques citées en bas de page. Pour tout savoir sur leur ponte, lisez [les œufs de cafards et les oothèques](/blog/oeufs-de-cafards-ootheques-reconnaitre) ; pour notre méthode, voyez la page [cafards et blattes](/services/cafards-blattes).',
    interventionNote: 'Les photos de nos traitements en cuisine, un peu plus bas, montrent les cachettes habituelles des blattes ; en cas de doute sur l’insecte, consultez [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards).',
    methodes: {
      titre: 'Quel traitement contre les cafards à Champigny-sur-Marne : gel, pulvérisation ou vapeur ?',
      intro: 'Une cuisine de tour au Bois-l’Abbé, une cave de pavillon à Polangis, un réfectoire d’entreprise sur le Plateau : la méthode varie selon le lieu et l’espèce, et le technicien vous en donne les raisons.',
      items: [
        { t: 'Le gel appât', x: 'Il se pose en gouttelettes sur les chemins des blattes. Celles qui en mangent meurent dans leur cachette et empoisonnent leurs congénères. D’après l’université de Californie, les appâts font mieux que les pulvérisations ([pourquoi le gel du commerce déçoit](/blog/gel-anti-cafard-ne-marche-pas)).' },
        { t: 'La pulvérisation localisée', x: 'Réservée aux fortes infestations, elle est confiée à un technicien **Certibiocide** qui applique un insecticide professionnel rémanent dans les fentes, plinthes, gaines et dessous de meubles, à distance des plans de travail.' },
        { t: 'La vapeur sèche', x: 'Brûlante et peu chargée en eau, elle tue cafards et oothèques dans les joints, derrière la plaque de cuisson ou dans les glissières de tiroirs, sans aucun produit. Un atout près des aliments.' },
        { t: 'Le rebouchage', x: 'Un trou autour d’un tuyau, un coffrage béant, une plinthe décollée : voilà les portes d’entrée. Nous vous les montrons et vous expliquons comment les fermer durablement, ou nous les traitons pendant la visite.' },
        { t: 'Ce qui aggrave la situation', x: 'Les sprays et diffuseurs en vente libre éparpillent les blattes et contaminent le gel. En immeuble, ils les envoient chez les voisins, qui vous les renverront plus tard.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation vous apporte à Champigny',
      items: [
        { t: 'Un tarif connu à l’avance', x: 'À partir de 120 € TTC en T1 ou T2, devis gratuit pour le reste, adressé sur photo avant le déplacement.' },
        { t: 'Le bon diagnostic', x: 'Germanique ou orientale : nous identifions l’espèce, car l’une vit derrière le frigo et l’autre au sous-sol.' },
        { t: 'Une recherche minutieuse', x: 'Lampe, miroir, dépose des plinthes et des caches : nous débusquons les nids que les sprays du commerce n’atteignent jamais.' },
        { t: 'Des produits encadrés', x: 'Techniciens **Certibiocide**, produits autorisés, appliqués hors d’atteinte des enfants et des animaux.' },
        { t: 'Une attestation détaillée', x: 'Pièces traitées, passages repérés : un document précieux face au bailleur, au syndic ou lors d’un contrôle d’hygiène.' },
        { t: 'Une équipe toute proche', x: 'Basés à Saint-Maurice, nous revenons sans difficulté à Champigny pour un contrôle, du Tremblay au Bois-l’Abbé.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Champigny : les gestes utiles',
      faire: [
        'Ranger **sucre, pâtes, biscuits et croquettes** dans des contenants fermés.',
        'Ne laisser **aucune vaisselle** dans l’évier le soir.',
        'Fermer la **poubelle** et la sortir chaque soir.',
        'Remettre de l’eau dans les **siphons** de cave et de salle d’eau peu utilisés.',
        'Prendre une **photo** d’un cafard ou de ses traces pour le devis.',
      ],
      eviter: [
        'Les **insecticides en bombe** et les **fumigènes**.',
        'Lessiver le dessous d’évier et les plinthes **juste avant** notre passage.',
        'Garder des **cartons** empilés dans la cuisine ou à la cave.',
        'Changer de place l’**électroménager** où se cachent les blattes.',
        'Croire que **le froid de l’hiver** suffira : les logements restent chauffés.',
      ],
      note: 'Pour comprendre comment elles sont arrivées chez vous : [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'À Champigny, le prix tient compte du nombre de pièces à traiter, de l’espèce, de l’importance de l’infestation et du lieu (appartement, maison avec cave, commerce). Vous le connaissez avant que nous venions.',
    garantie: {
      titre: 'Des cafards de retour à Champigny ? Comment fonctionne la garantie',
      paras: [
        'Avant de retraiter, nous cherchons l’origine du retour. En tour ou en barre, nous pensons d’abord à un **appartement voisin** ou à une **gaine** encore infestés ; en pavillon, à un siphon sec ou à une cave oubliée ; parfois, à des oothèques écloses après notre passage ou à un spray vaporisé sur le gel.',
        'Durant **un an**, une réapparition dans les pièces traitées déclenche une nouvelle visite : constat, puis traitement. Si la source se trouve chez un voisin ou dans les parties communes, notre rapport vous aide à obtenir du bailleur ou du syndic une intervention d’ensemble.',
      ],
    },
    pros: {
      titre: 'Professionnels et gestionnaires à Champigny : un suivi contre les cafards',
      intro: 'Pour les métiers de l’alimentation, la lutte contre les nuisibles est une obligation : le règlement européen sur l’hygiène des denrées alimentaires exige des procédures adaptées. Nous les mettons en place avec vous.',
      items: [
        { t: 'Restaurants, traiteurs et boulangeries', x: 'Fours, plonges, réserves : interventions hors service, plan de lutte, registre et attestation pour les contrôles.' },
        { t: 'Entreprises des zones d’activités', x: 'Réfectoires, vestiaires, stockage : contrôle des livraisons et passages calés sur l’activité.' },
        { t: 'Bailleurs et syndics', x: 'Traitements par colonne ou par bâtiment, gaines et locaux à déchets compris, avec un relevé logement par logement.' },
        { t: 'Structures d’accueil et cuisines collectives', x: 'Passages coordonnés et adaptés aux horaires d’ouverture, pour ne laisser aucune pièce infestée entre deux pièces traitées.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : éviter le retour des cafards à Champigny',
      items: [
        { t: 'Moins d’humidité', x: 'Réparez les fuites, ventilez la salle d’eau et la cave, essuyez l’évier le soir : la blatte doit boire chaque jour.' },
        { t: 'Rien à manger', x: 'Denrées en boîtes, miettes aspirées sous les appareils, gamelles retirées la nuit.' },
        { t: 'Des passages fermés', x: 'Mastic autour des tuyaux, coffrages refermés, plinthes recollées : la meilleure barrière contre les blattes d’à côté.' },
        { t: 'Des siphons pleins', x: 'En maison, faites couler l’eau régulièrement dans les évacuations peu utilisées de la cave et de la buanderie.' },
        { t: 'Une surveillance simple', x: 'Des pièges collants sous l’évier et derrière le frigo signalent tout retour avant qu’il ne prenne de l’ampleur.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Champigny-sur-Marne (94500) : un exterminateur rapidement chez vous',
      paras: [
        'Cafards qui circulent en plein jour, restaurant à la veille d’une visite sanitaire, logement avec un nouveau-né ou une personne allergique : ces situations d’**urgence** passent avant les autres, tous les jours de la semaine.',
        'Un appel au **07 68 07 72 19** ou une photo sur WhatsApp, et vous obtenez un tarif et un rendez-vous. Notre **exterminateur de cafards** part de Saint-Maurice avec gel, pulvérisateur et vapeur, pour traiter dès la première visite, en appartement comme en pavillon.',
      ],
    },
    mairieNote: 'À Champigny, des cafards dans les parties communes se signalent d’abord par écrit au **bailleur** ou au **syndic**. Si la situation dure et que la salubrité de l’immeuble est en jeu, la mairie, compétente pour faire respecter les règles d’hygiène sur la commune, peut être alertée.',
  },
}
export default fiche
