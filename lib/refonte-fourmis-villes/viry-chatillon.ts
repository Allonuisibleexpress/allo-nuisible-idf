// Fourmis à Viry-Châtillon (91170), refonte du 23/12/2026. Fil de la page : les fourmis ailées, dans la ville de Port-Aviation (dehors, un
// vol n’appelle rien ; dedans, il signale une colonie). La page souris de la ville suit un autre fil (la nourriture).
// Faits sur la ville : geo.api (91687 : 30 838 habitants, 6,12 km²), Insee RP 2023 (15 053 logements, 10 443 appartements, 4 396 maisons,
// 1 676 logements vacants, 4 897 ménages d’une personne soit 37,1 %, 3 485 HLM soit 26,6 %, 3 hôtels et 166 chambres) et article Wikipédia
// du dossier derat-blocs (aérodrome de 1909, lotissement de Port-Aviation, Coteaux de l’Orge, aqueduc, Plateau, Orge, lac, climat).
// Limitrophe avec page fourmis : Savigny-sur-Orge. Grigny, Juvisy-sur-Orge, Draveil et Morsang-sur-Orge n’en ont pas.
// Écartés : lien entre le pavillon à redans et l’aérodrome (non établi dans le dossier), société de sport automobile, ouvrages sportifs,
// différences anatomiques entre fourmi ailée et termite (hors de la liste des faits autorisés).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('91687', 'Viry-Châtillon')
const INSEE_VIR = { label: 'Insee, dossier complet, Viry-Châtillon (91687) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91687' }
const WIKI_VILLE = wiki('Viry-Châtillon', 'aérodrome de 1909, lotissement de Port-Aviation, cinq quartiers, coteau et plateau, Coteaux de l’Orge, aqueduc, Orge et Morte Rivière, lac, zones d’activités, climat, communes voisines')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'En 1909, Viry-Châtillon accueillait le premier aérodrome organisé du monde. Les avions sont partis, les petites ailes sont restées : un soir de beau temps, des fourmis volantes s’élèvent d’une pelouse et tout le quartier ferme ses fenêtres. Dehors, il n’y a rien à faire. Si elles décollent de votre plinthe, en revanche, une colonie vit chez vous, et nous venons la chercher.',
  societe: {
    titre: 'Société de désinsectisation à Viry-Châtillon (91170) : des fourmis ailées au pays de Port-Aviation',
    paras: [
      'Une fourmi avec des ailes n’est pas une espèce à part. C’est un membre de la colonie, futur mâle reproducteur ou future reine, qui quitte le nid pour en fonder d’autres. Notre **société de désinsectisation** pose donc une question avant toutes les autres : d’où sont-elles parties ? D’une pelouse, l’affaire s’arrête là. D’un mur, d’un plancher ou d’un cadre de fenêtre, la fourmilière est dans le bâtiment et les ouvrières sans ailes ne sont pas loin.',
      'La question du point de départ se pose différemment selon le logement. Viry-Châtillon regroupe **30 838 habitants** sur **6,12 km²**, avec **10 443 appartements** et **4 396 maisons** (Insee, 2023). Au rez-de-jardin, une nuée voisine peut simplement entrer par la baie ouverte. Au cinquième étage, quelques ailées au plafond sont peut-être venues de la lampe allumée, ou bien d’un nid plus proche qu’on ne croit. Le lieu exact où elles apparaissent vaut mieux qu’un long discours.',
      'Nos techniciens, titulaires du **Certibiocide**, rejoignent la ville depuis Saint-Maurice 7 jours sur 7, soirées et week-ends compris. L’insecte est rayé de jaune et bourdonne ? Consultez [nids de guêpes à Viry-Châtillon](/destruction-nid-guepes/viry-chatillon). Il est plus gros, brun, et patrouille autour d’un arbre ? Voyez [nids de frelons à Viry-Châtillon](/destruction-nid-frelon/viry-chatillon). Pour tout ce qui ressemble à une fourmi avec des ailes, vous êtes sur la bonne page.',
    ],
  },
  chiffres: [
    { valeur: '1909', texte: 'c’est l’année où la commune a accueilli le premier aérodrome organisé du monde (Wikipédia). Son terrain a été loti ensuite : les jardins de Port-Aviation couvrent aujourd’hui l’ancien champ d’envol.', source: WIKI_VILLE },
    { valeur: '4 897', texte: 'ménages de Viry-Châtillon comptent une seule personne, soit 37,1 % (Insee, 2023). Seul devant un nuage d’ailes au plafond, on imagine le pire : une photo envoyée tout de suite remet les choses à leur taille.', source: INSEE_VIR },
    { valeur: 'Mai et juin', texte: 'sont les deux mois où la fourmi charpentière essaime surtout, avec des sorties possibles jusqu’en août. De grandes ailées près d’un bois mouillé, à cette période, justifient un contrôle.', source: WIKI_CAMPONOTUS },
    { valeur: 'Environ 19 mm', texte: 'pour la reine de la fourmi charpentière, contre 7 à 15 mm pour ses ouvrières. C’est la plus grande des fourmis que nous cherchons, et celle qui impressionne le plus quand elle se pose sur un rideau.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Viry-Châtillon : cinq terrains, des jardins de l’aérodrome aux hauteurs du Plateau',
    intro: 'La commune se partage en cinq quartiers : Centre-ville, Plateau, Coteaux de l’Orge, Port-Aviation et Châtillon (Wikipédia). Un vol de fourmis peut avoir lieu au-dessus de n’importe lequel. Nous n’avons donc pas dressé de carte des risques. Voici plutôt cinq décors, avec ce que nous vérifions quand des ailées sont vues à l’intérieur.',
    zones: [
      {
        nom: 'Port-Aviation : des pavillons sur un ancien terrain d’envol',
        texte: 'L’aérodrome n’a pas survécu à la Première Guerre mondiale. Son terrain a été loti pendant l’entre-deux-guerres et forme aujourd’hui un vaste quartier de pavillons (Wikipédia). Chacun y possède sa haie, sa dalle et son carré d’herbe, et une nuée qui monte de la pelouse n’a rien d’anormal. Fermez la baie pendant une heure. Ensuite seulement, regardez le rail, le seuil et le bas des murs : si des fourmis sans ailes y circulent aussi, l’accès mérite d’être traité.',
        photo: photoVille('viry-chatillon', 'pavillon-gothique.jpg', 'Un pavillon ancien au pignon rouge à gradins derrière une haie taillée à Viry-Châtillon', 'Un **pavillon ancien de Viry-Châtillon** derrière sa haie : un vol qui part du jardin reste une affaire de jardin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pavillon_Gothique_-_Viry-Ch%C3%A2tillon_%28FR91%29_-_2023-10-21_-_1.jpg'),
      },
      {
        nom: 'Le Centre-ville : fenêtres hautes et façades anciennes',
        texte: 'L’hôtel de ville occupe un ancien château du XIXe siècle, aux grandes fenêtres surmontées de corniches. Dans un appartement du centre, le cadre d’une fenêtre est le premier endroit à examiner quand des ailées se rassemblent contre la vitre. Si cette fenêtre était fermée, une question s’impose : par où sont-elles entrées ? Nous sondons l’appui, le joint et le bas du bâti, puis la plinthe qui se trouve juste en dessous.',
        photo: photoVille('viry-chatillon', 'hdv-2023.jpg', 'La façade de l’hôtel de ville de Viry-Châtillon, ancien château du XIXe siècle', 'Les **fenêtres de l’hôtel de ville** : chez vous, des ailées contre une vitre fermée posent la question du point de départ.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Viry-Ch%C3%A2tillon_%28FR91%29_-_2023-10-21_-_1.jpg'),
      },
      {
        nom: 'Les rives de l’Orge : du bois au contact de l’humidité',
        texte: 'L’**Orge** borde la commune sur **2,3 kilomètres** et se divise à un barrage qui donne naissance à la Morte Rivière (Wikipédia). Entre ses parois de béton, haies et clôtures dominent l’eau. Une rivière n’envoie pas de fourmis dans les cuisines. Un poteau, un cabanon ou un platelage qui ne sèche jamais peut en revanche intéresser une charpentière. De grandes ailées qui sortent d’une planche, avec un peu de sciure dessous, valent alors une inspection.',
        photo: photoVille('viry-chatillon', 'orge-4.jpg', 'L’Orge canalisée entre deux murs de béton, sous une passerelle métallique, entre des haies, à Viry-Châtillon', 'L’**Orge entre ses parois** : près de l’eau, ce sont les bois mal séchés que nous regardons, pas la rivière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Orge_-_Viry-Ch%C3%A2tillon_(FR91)_-_2024-04-20_-_4.jpg'),
      },
      {
        nom: 'Les Coteaux de l’Orge et l’aqueduc : barres, tours et vieux murs',
        texte: 'Au nord du parc industriel, coincé entre l’autoroute et l’aqueduc, s’étend le grand ensemble des **Coteaux de l’Orge**, où se mêlent barres et tours (Wikipédia). Un ouvrage de pierre et un immeuble chauffé ne reçoivent pas les mêmes fourmis. Dans les joints d’un vieux mur, une colonie peut vivre dehors sans importuner quiconque. Dans une gaine tiède, une fourmi pharaon peut circuler d’un logement à l’autre. Si plusieurs voisins voient des ailées à l’intérieur, dites-le-nous : le traitement ne se limite plus à une cuisine.',
        photo: photoVille('viry-chatillon', 'aqueduc-2.jpg', 'Ouvrage maçonné en pierre de l’aqueduc de la Vanne bordé d’herbes et d’un chemin de terre, à Viry-Châtillon', 'Un **ouvrage de l’aqueduc de la Vanne** : une colonie logée dans un vieux joint, dehors, ne demande aucun traitement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Aqueduc_Vanne_-_Viry-Ch%C3%A2tillon_(FR91)_-_2024-04-20_-_2.jpg'),
      },
      {
        nom: 'Le Plateau : voir loin, surveiller près',
        texte: 'Près du moulin, l’altitude approche **85 mètres** ; au bord du fleuve, elle tombe à **32 mètres** (Wikipédia). Depuis les hauteurs, on aperçoit le lac par-dessus les arbres, et une nuée d’insectes un soir d’été ne surprend personne. L’étage ne met pas à l’abri pour autant. Un balcon garni de pots offre de la terre à une petite colonie, et un vol peut partir d’une jardinière. Soulevez le bac avant de soupçonner le mur.',
        photo: photoVille('viry-chatillon', 'lac-vue.jpg', 'Le lac de Viry-Châtillon vu depuis les hauteurs, au-dessus des arbres', 'Le **lac vu depuis les hauteurs** : on admire l’horizon, puis on vérifie la jardinière posée à ses pieds.', 'Mariegdb25', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Voici_une_superbe_vu_du_lac_de_-Viry-Ch%C3%A2tillon-_2013-09-18_19-12.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Avec ou sans ailes, quatre fourmis à identifier à Viry-Châtillon',
    intro: 'Les ailes changent la silhouette, pas l’espèce. Pour nommer une ailée, il est plus simple de trouver les ouvrières qui l’accompagnent. Cherchez-les à moins d’un mètre du lieu d’envol, photographiez les deux et comparez avec les quatre fiches ci-dessous.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'L’ouvrière, brun noir, mesure **3 à 5 mm** et marche en file. Une colonie en réunit **5 000 à 15 000** selon la saison, et ses sexués s’envolent depuis une pelouse, un joint de dalle ou un muret. La reine peut vivre une vingtaine d’années : après le départ des ailées, elle est toujours là, et la file de la cuisine aussi. C’est cette file que notre appât utilise, puisque les insectes volants ne le rapporteront à personne.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Port-Aviation comme ailleurs, l’ouvrière à pied renseigne mieux que l’ailée en vol.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'N’attendez pas une nuée pour penser à elle. Jaune pâle, **1,5 à 2,5 mm**, elle vit toute l’année dans les bâtiments chauffés : immeubles, résidences, hôpitaux. On remarque plutôt ses ouvrières autour d’une canalisation, d’un évier ou d’une plaque de cuisson. Si vous voyez de petites fourmis claires en hiver, oubliez les ailes et notez les pièces : la carte des observations guidera le traitement, parfois au-delà de votre porte.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble chauffé de Viry-Châtillon, elle se repère au ras du sol et en toute saison.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'La plus imposante : **7 à 15 mm** pour l’ouvrière, environ **19 mm** pour la reine. Son essaimage a lieu surtout en mai et juin, parfois jusqu’en août. De grandes ailées sorties d’un plafond, d’une poutre ou d’un cadre de porte font penser à un nid dans le bois, que cette espèce creuse quand il est humide ou abîmé. La sciure tombée au pied de la pièce confirme la piste. Nous traitons les galeries, puis la fuite doit être réparée.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : si de grandes ailées sortent d’une boiserie, cherchez l’eau qui l’a ramollie.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Brun foncé, elle habite les pelouses, les dalles et les pavés. Quand des ailées jaillissent entre deux dalles de l’allée, elle fait partie des suspectes avec la noire des jardins, et la distinction demande une photo nette des ouvrières. Pour vos soirées dehors, cela ne change rien : une nappe secouée suffit. Pour la maison, seule compte la présence d’un passage sous la porte ou au bas d’une baie.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : elle peut essaimer depuis une allée castelviroise sans jamais franchir le seuil.' },
      },
    ],
  },
  local: {
    titre: 'Un vol de fourmis sur Viry-Châtillon : quatre choses à comprendre avant de fermer les volets',
    paras: [
      '**Un vol n’est pas une attaque.** Les ailées ne viennent ni pour vos réserves ni pour vous. Elles quittent leur colonie afin de se reproduire et d’en créer de nouvelles, ce qui explique leur soudaine abondance, puis leur disparition. Un climat océanique altéré, avec un hiver froid et un printemps peu arrosé (Wikipédia), marque ici les saisons. Aux beaux jours, éteignez la lampe près de la fenêtre, tirez le rideau et patientez : le spectacle se termine sans vous.',
      '**La même scène, dedans, ne se lit pas pareil.** Cinq ou six égarées entrées par la baie se ramassent à l’aspirateur. Une sortie continue depuis une fente, une plinthe ou une prise raconte autre chose : le nid est là. N’obstruez pas le trou, ne vaporisez rien et filmez vingt secondes. Notre article sur les [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) détaille ces deux situations.',
      '**Un logement vide peut cacher un envol.** L’Insee recense **1 676 logements vacants** à Viry-Châtillon en 2023, soit 11,1 % du parc. Nous ne disons pas qu’ils abritent des fourmis ; nous disons que personne n’y regarde les fenêtres. Si vous rouvrez un bien resté fermé et que des ailes jonchent le sol, examinez les boiseries et les arrivées d’eau avant de passer le balai, puis avant de relouer.',
      '**Une ailée posée n’est pas encore une colonie.** Voir des fourmis volantes se disperser au-dessus du jardin ne signifie pas que votre maison sera occupée l’an prochain. Au sol, ces insectes aèrent la terre et recyclent les débris, rappelle l’université du Kentucky, qui invite à traiter seulement en cas d’intrusion ou de dégâts. Profitez plutôt de l’événement pour faire le tour des seuils et des bois extérieurs. Ce contrôle, lui, prépare vraiment l’année suivante.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Viry-Châtillon (91170) : un plan de vol en quatre étapes',
    etapes: [
      { t: 'Le point de départ', x: 'Dites-nous d’où les fourmis sont sorties, à quelle heure et pendant combien de temps. Une photo ou une vidéo sur WhatsApp complète le récit ; sinon, le **07 68 07 72 19** fait très bien l’affaire. Le traitement d’un appartement est proposé **dès 120 € TTC**. Maison, local ou hôtel : devis gratuit. Les critères sont exposés sur la page [combien coûte un traitement des fourmis](/tarifs/fourmis).' },
      { t: 'La recherche au sol', x: 'Les ailées s’en vont, les ouvrières restent. Le technicien détermine l’espèce, repère le trajet de celles qui marchent et remonte vers la fente, le bois ou la gaine. Il compare avec l’endroit de l’envol. Lorsque les deux coïncident, le nid est tout proche ; lorsqu’ils diffèrent, il cherche ce qui les relie.' },
      { t: 'Le ravitaillement de la colonie', x: 'Sur le passage des ouvrières, il dépose un **gel appât professionnel** adapté à l’espèce. Elles l’emportent, le partagent et la reine finit par en recevoir : l’élimination de la colonie se joue là, loin des regards. Un nid visible dans une boiserie, un muret ou sous une dalle accessible fait l’objet d’un traitement ciblé supplémentaire.' },
      { t: 'La piste refermée', x: 'La circulation diminue en général sous **48 h**. Nous contrôlons, repassons si besoin, puis calfeutrons l’accès ou désignons la réparation à prévoir. L’attestation remise convient à un bailleur, à un syndic ou à un contrôle d’hygiène. La garantie couvre les zones traitées pendant **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Viry-Châtillon (91170) : cinq cas types, des ailes au plafond aux files sans ailes',
    cas: [
      { t: 'Une nuée contre la baie, un dimanche de juin', x: 'Cas type d’un pavillon : la pelouse frémit, la vitre se couvre d’insectes, on appelle en pensant à une invasion. La baie était fermée et rien ne bouge à l’intérieur. Nous le disons au téléphone : aucun traitement n’est utile. Le lendemain, un tour du seuil à la lampe vérifie qu’aucune file ne s’est glissée sous le rail.' },
      { t: 'Des ailées qui sortent d’un plancher', x: 'Elles apparaissent une par une entre deux lames, dans une chambre, porte et fenêtre closes. Personne n’avait remarqué de file. Ici, l’origine est intérieure. Le technicien soulève ce qui peut l’être sans casse, suit les ouvrières jusqu’à la plinthe voisine et pose l’appât. Le lit s’écarte du mur quelques jours, le parquet reste en place.' },
      { t: 'De grandes ailes sur un appui de fenêtre', x: 'Quatre ailes longues, une pincée de sciure, une peinture cloquée. La taille oriente vers la charpentière. On découvre un appui de bois qui prend la pluie depuis plusieurs hivers. Les galeries sont traitées, puis un menuisier remplace la partie molle. Sans cette seconde étape, une autre reine trouverait le logis à son goût.' },
      { t: 'Un vol dans la cage d’escalier', x: 'Au premier et au troisième étage, les habitants balaient des insectes le même matin. Chacun accuse la fenêtre du palier. Le syndic fait ouvrir la gaine et la file s’y trouve, avec ses ouvrières. Le traitement concerne la partie commune et les logements reliés, pas seulement la porte de celui qui a appelé le premier.' },
      { t: 'Pas une aile, mais une file jaune pâle', x: 'Dans un appartement chauffé, de minuscules fourmis contournent le robinet en février. L’occupant attendait des ailées pour s’inquiéter. Avec la fourmi pharaon, ce signal n’est pas nécessaire. Nous posons l’appât sans pulvériser, demandons ce que voient les voisins et prévenons le gestionnaire si la colonie déborde du logement.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Viry-Châtillon : qui paie quand la colonie décolle de votre plinthe ?',
    paras: [
      'Une nuée venue de la rue n’engage personne. Une fourmilière logée dans un mur, si. La **loi du 6 juillet 1989** oblige le propriétaire à remettre un logement décent, et service-public.fr mentionne l’absence de nuisibles et de parasites parmi les critères. À Viry-Châtillon, **45,7 %** des ménages sont locataires, dont **3 485** en HLM loué vide (Insee, 2023). Si c’est votre cas, signalez l’endroit de la sortie par lettre ou par courriel, vidéo à l’appui.',
      'Votre bailleur peut répondre que la fenêtre était ouverte. D’où l’intérêt d’avoir noté le point de départ, l’heure et la durée. Un bois abîmé, une fissure ou une gaine béante concernent le bâtiment ; un défaut de rangement concerne plutôt l’occupant. Quand chacun campe sur sa position, l’ADIL informe sans frais et le conciliateur de justice aide à trouver un accord.',
      'Pour une cage d’escalier, un local commun ou une façade, le **syndic** est le bon interlocuteur. La désinsectisation des parties communes figure parmi les charges que service-public.fr présente comme récupérables. Les **52,6 %** de ménages propriétaires de leur résidence règlent eux-mêmes ce qui se passe dans leurs murs. L’article [nuisibles : qui doit payer l’intervention ?](/blog/nuisibles-location-copropriete-qui-paie) reprend ces situations une à une.',
    ],
  },
  faq: [
    { q: 'Que faire quand des fourmis volantes envahissent mon jardin de Viry-Châtillon ?', a: 'Fermez portes et fenêtres, puis laissez faire. Il s’agit d’un vol de reproduction, limité dans le temps, et un insecticide répandu sur la pelouse n’apporterait rien. Quand le calme revient, vérifiez les seuils avec une lampe. Vous nous appellerez seulement si des fourmis circulent à l’intérieur.' },
    { q: 'Comment savoir si des fourmis ailées viennent du dehors ou de ma maison ?', a: 'Observez leur point de sortie. Fermez les ouvertures et attendez un quart d’heure : si de nouvelles ailées apparaissent dans une pièce close, l’origine est probablement intérieure. Regardez alors le bas des murs, les prises, le plancher, les boiseries. La présence d’ouvrières sans ailes au même endroit renforce cette hypothèse.' },
    { q: 'J’habite une maison à Port-Aviation : l’ancien aérodrome y est-il pour quelque chose ?', a: 'Non, l’histoire de l’aviation n’attire aucune fourmi. Le lotissement a simplement remplacé un terrain ouvert par des jardins, des allées et des maisons. Ce sont ces éléments que nous regardons : dalle, haie, muret, seuil. Le clin d’œil des ailes est charmant, mais il ne sert pas au diagnostic.' },
    { q: 'Le lac de Viry-Châtillon provoque-t-il davantage d’essaimages ?', a: 'Nous n’avons aucun chiffre qui permette de l’affirmer. Autour de l’eau volent d’ailleurs toutes sortes de petits insectes qui ne sont pas des fourmis. Attrapez-en un dans un verre, photographiez-le de près et envoyez l’image. Si ce n’est pas une fourmi, vous éviterez un traitement sans objet.' },
    { q: 'Quel prix prévoir pour des fourmis dans un appartement de Viry-Châtillon ?', a: 'À partir de **120 € TTC**. Le montant exact dépend de l’espèce, des pièces concernées et de l’accès au nid ; il vous est communiqué avant le déplacement. Les maisons et les locaux font l’objet d’un devis gratuit. Reportez-vous à la page [tarifs des fourmis](/tarifs/fourmis) pour préparer vos questions.' },
    { q: 'Je suis au sixième étage aux Coteaux de l’Orge : comment des ailées ont-elles pu monter ?', a: 'En volant, tout simplement, ou depuis un nid installé à votre hauteur. Une jardinière, une gaine ou un cadre de fenêtre peuvent en abriter un en hauteur. Regardez d’abord vos pots, puis demandez aux voisins du dessus et du dessous. Une observation partagée oriente vers le bâtiment et vers son gestionnaire.' },
    { q: 'Notre immeuble du Plateau a des ailées dans le hall : qui doit réagir ?', a: 'Le syndic ou le bailleur, car le hall est une partie commune. Signalez l’endroit précis de la sortie, avec une vidéo si possible, et demandez que la gaine et les locaux voisins soient contrôlés. Inutile de vaporiser chacun son étage : cela disperse les efforts et complique la recherche du nid.' },
    { q: 'Je vis près de la Morte Rivière : faut-il surveiller le bois de ma terrasse ?', a: 'Oui, comme partout où une terrasse reste humide. Contrôlez la face inférieure des lames, les lambourdes et les pieds de poteaux après l’hiver. Une planche qui s’enfonce sous le pouce ou une sciure fine au sol justifie une photo. Un bois sec et sain, même au bord de l’eau, n’intéresse pas la charpentière.' },
    { q: 'Dans le quartier de Châtillon, les résidences récentes sont-elles concernées ?', a: 'Elles peuvent l’être, puisque l’ouverture d’une baie suffit à laisser entrer des ailées un soir de vol. Pour une installation durable, il faut un abri : un bac de terrasse, un joint resté ouvert, un doublage. L’âge de l’immeuble ne décide pas tout. Montrez-nous le lieu, nous vous dirons si cela ressemble à un simple passage.' },
    { q: 'Je rouvre un appartement vide depuis un an et je trouve des ailes par terre : que faire ?', a: 'Gardez-en quelques-unes dans une enveloppe, prenez la pièce en photo, puis inspectez les bois et les tuyauteries. Des ailes sèches ne datent pas l’événement et ne prouvent pas un nid actif. Laissez passer quelques jours avec un peu de lumière et revenez voir : des ouvrières en marche seraient, elles, un signe présent.' },
    { q: 'Est-ce que je risque de confondre une fourmi ailée avec un termite ?', a: 'Oui, la confusion existe, et elle mérite d’être levée par un professionnel. Ne vous fiez pas à la couleur ni à une image trouvée au hasard. Conservez deux ou trois insectes intacts et envoyez des vues de profil et de dessus. Notre page [identifier un nuisible](/identifier-nuisible) vous aide à préparer cet envoi.' },
    { q: 'Puis-je aspirer les fourmis volantes tombées dans le salon ?', a: 'Oui, une fois l’endroit de leur sortie photographié. Videz ensuite l’aspirateur dehors. En revanche, n’aspirez pas la file d’ouvrières si nous devons poser un appât : elles seules peuvent le livrer au nid. Le ménage peut donc concerner les ailées et le milieu de la pièce, pas le bas du mur.' },
    { q: 'Faut-il éteindre les lumières pour éviter les ailées ?', a: 'C’est un geste simple à essayer un soir de vol, avec les volets ou les rideaux fermés. Il limite l’envie d’ouvrir la fenêtre et vous fera patienter. Il ne règle rien si les insectes sortent d’une cloison. Dans ce cas, une lampe dirigée vers la plinthe servira au contraire à trouver la fente.' },
    { q: 'Les ailées ont disparu le lendemain : le problème est-il réglé ?', a: 'Si elles venaient du dehors, oui, il n’y avait d’ailleurs pas de problème. Si elles sortaient de chez vous, non : leur départ n’emporte ni la reine ni les ouvrières. Cherchez une file au cours des jours suivants, le matin et le soir, puis contactez-nous avec ce que vous avez vu.' },
    { q: 'Un fumigène avant l’été empêchera-t-il les fourmis de voler chez moi ?', a: 'Non. L’université du Kentucky explique que ces diffuseurs automatiques ne parviennent pas aux insectes cachés, et la fourmilière l’est par définition. Vous auriez l’odeur, la vaisselle à relaver et la même colonie. Un appât posé sur le trajet des ouvrières travaille plus lentement, mais au bon endroit.' },
    { q: 'Combien de temps le gel met-il à agir sur une colonie qui a déjà essaimé ?', a: 'Comme pour une autre : une baisse se remarque en général sous **48 h**. L’université de Californie indique 5 à 10 jours pour un recul net avec un appât, et plusieurs semaines pour venir à bout de la colonie entière. Le vol n’a pas épuisé le nid, il faut donc laisser l’appât en place jusqu’au contrôle.' },
    { q: 'Des ailées sortent du mur au-dessus du lit de ma fille : pouvez-vous intervenir en urgence ?', a: 'Oui, appelez le **07 68 07 72 19**, tous les jours, soirée et week-end compris. Écartez le lit, changez l’enfant de chambre pour la nuit et fermez la porte sans rien vaporiser. Nous regardons votre vidéo pendant l’appel et vous proposons le créneau libre, en vous indiquant le prix avant de venir.' },
    { q: 'Je tiens un restaurant en bordure de la nationale 7 : que faire si des ailées volent en salle ?', a: 'Couvrez les plats, fermez la porte extérieure et repérez d’où elles arrivent. Une entrée depuis la rue se règle par la porte et l’éclairage. Une sortie depuis un faux plafond ou une plinthe appelle un traitement, prévu hors service, avec des appâts éloignés des denrées et une attestation pour votre dossier.' },
    { q: 'Votre garantie joue-t-elle si une nouvelle nuée traverse mon jardin ?', a: 'Non, car un vol à l’extérieur ne signifie pas que le traitement a échoué. La garantie d’un an concerne les zones que nous avons traitées chez vous. Si la même fourmi y circule de nouveau, avec ou sans ailes, prévenez-nous en décrivant l’endroit et nous reprenons l’intervention.' },
    { q: 'Jusqu’où vous déplacez-vous autour de Viry-Châtillon ?', a: 'Dans toute l’Île-de-France. De l’autre côté de l’Orge, une page est consacrée aux [fourmis à Savigny-sur-Orge](/fourmis/savigny-sur-orge). Juvisy-sur-Orge, Morsang-sur-Orge, Grigny et Draveil complètent le voisinage direct. Notre manière de travailler est présentée dans le [service de traitement des fourmis](/services/fourmis).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_VIR, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Viry-Châtillon (91170) : les 7 instruments du tableau de bord',
      points: [
        '**Le point d’envol** : la pelouse, on attend ; la plinthe, on nous appelle.',
        '**Les ouvrières** : ce sont elles, sans ailes, qui mènent à la reine et portent l’appât.',
        '**Le calendrier de la charpentière** : grandes ailées surtout en mai et juin, parfois jusqu’en août.',
        '**La sciure** : au pied d’un bois humide, elle compte plus que l’insecte lui-même.',
        '**Le prix** : dès 120 € TTC en appartement, devis gratuit pour les maisons et les locaux ([voir les tarifs](/tarifs/fourmis)).',
        '**La garantie** : un an sur les zones traitées, attestation comprise.',
        '**La tour de contrôle** : 07 68 07 72 19 ou WhatsApp, 7j/7.',
      ],
    },
    barometre: 'Les périodes d’essaimage, les tailles et la durée de vie des reines proviennent d’une encyclopédie, les effets des appâts et des fumigènes de deux universités, les données de logement de l’Insee. Aucune de ces sources ne compte les vols de fourmis au-dessus de Viry-Châtillon. Les espèces sont illustrées sur la page [reconnaître les fourmis](/fourmis).',
    interventionNote: 'Votre insecte ne vole pas, ne marche pas en file et détale quand la lumière s’allume ? La page [cafards à Viry-Châtillon](/cafards/viry-chatillon) vous concerne peut-être davantage. En cas d’hésitation, passez par notre [outil d’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Traitement anti-fourmis à Viry-Châtillon : agir sur la colonie, pas sur les passagères ailées',
      intro: 'Viser les insectes en vol donne l’impression d’agir. Quatre moyens utiles s’intéressent à ce qui reste au sol ; le cinquième est à laisser de côté.',
      items: [
        { t: 'L’appât, pour la colonie', x: 'Déposé en gouttes ou en boîte sur la route des ouvrières, il voyage jusqu’à la reine. Les ailées n’y participent pas, et leur départ ne change rien à la pose.' },
        { t: 'Le traitement du bois, pour la charpentière', x: 'Quand un nid occupe une poutre ou une planche humide, un technicien Certibiocide traite les galeries. Vient ensuite la réparation de l’élément et de la fuite.' },
        { t: 'La lampe, pour l’enquête', x: 'Rasante, le long d’une plinthe ou d’un appui, elle révèle la fente d’envol. C’est l’outil le moins cher de la mallette, et l’un des plus utiles.' },
        { t: 'Le mastic, pour finir', x: 'Seuils, contours de fenêtres, passages de tuyaux et de câbles : l’université du Kentucky recommande de les calfeutrer. Nous le faisons quand l’appât a terminé son travail.' },
        { t: 'La raquette et l’aérosol, pour rien', x: 'Une pulvérisation supprime les insectes visibles sans toucher le nid. Contre une nuée de passage, une fenêtre fermée fait mieux, et elle ne laisse aucun produit.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Viry-Châtillon : pourquoi nous confier la recherche du point de départ',
      items: [
        { t: 'Nous savons dire « ce n’est rien »', x: 'Une nuée de jardin ne donne pas lieu à une visite. Vous l’apprenez par message, sans facture.' },
        { t: 'Nous cherchons derrière le spectacle', x: 'Les ailes attirent l’œil. Notre société de désinsectisation, elle, suit les insectes discrets qui restent.' },
        { t: 'Nous nommons l’espèce', x: 'Une noire des jardins et une charpentière n’appellent ni le même traitement ni la même réparation.' },
        { t: 'Nous intervenons avec des professionnels certifiés', x: 'Chaque technicien détient le Certibiocide et vous explique le produit employé.' },
        { t: 'Nous fermons la piste', x: 'La fente d’où elles sortaient est calfeutrée, ou signalée à qui doit la réparer.' },
        { t: 'Nous atterrissons sans bruit', x: 'Un véhicule banalisé est possible sur demande, y compris pour un hôtel ou un commerce.' },
      ],
    },
    attente: {
      titre: 'Fourmis volantes à Viry-Châtillon : les bons réflexes avant l’arrivée du technicien',
      faire: [
        'Filmez la **sortie** pendant quelques secondes, avec le mur entier.',
        'Gardez deux **insectes intacts** dans un petit pot.',
        'Notez la **pièce, l’heure et la durée** du vol.',
        'Couvrez la **nourriture** et les biberons.',
        'Cherchez des **ouvrières sans ailes** au même endroit.',
      ],
      eviter: [
        'Boucher la **fente** pendant que des fourmis en sortent.',
        'Vaporiser un **aérosol** dans une prise ou une gaine.',
        'Arracher une **lame de parquet** pour voir dessous.',
        'Balayer les **ailes et la sciure** sans les avoir photographiées.',
        'Traiter toute la **pelouse** parce qu’elle a frémi une heure.',
      ],
      note: 'Et si, après le vol, une file s’organise vers le placard ? Suivez les conseils de l’article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) en attendant notre passage.',
    },
    tarifsIntro: 'Pour une maison de Viry-Châtillon, le devis gratuit tient compte de l’espèce, du lieu de sortie et de l’accès au nid. Une terrasse que l’on peut soulever, un plancher fermé ou une charpente haute ne demandent ni le même temps ni le même matériel.',
    garantie: {
      titre: 'Garantie fourmis à Viry-Châtillon : un an, même si d’autres ailes passent dans le ciel',
      paras: [
        'Les zones traitées sont garanties **un an**. Concrètement, si des ouvrières de la même espèce reprennent leur ronde dans la cuisine traitée, ou si des ailées sortent à nouveau de la même plinthe, vous nous le signalez et nous complétons le traitement à cet endroit.',
        'Un essaim qui survole le jardin, une autre espèce ou une pièce que nous n’avons pas inspectée n’entrent pas dans ce cadre. Une photo permet de faire le tri rapidement. De votre côté, respectez les emplacements d’appât, faites réparer le bois mouillé et gardez l’attestation : elle rappelle la date, l’espèce et les endroits couverts.',
      ],
    },
    pros: {
      titre: 'Hôtels, restaurants, entreprises et résidences de Viry-Châtillon : gérer les fourmis ailées sans affoler personne',
      intro: 'Devant des clients ou des résidents, dix insectes ailés font plus de bruit qu’une file entière. Il faut une réponse calme et une cause identifiée.',
      items: [
        { t: 'Hôtels', x: 'La commune en compte trois, soit 166 chambres (Insee, 2023). Pour ce type d’établissement, nous contrôlons la chambre signalée, ses voisines et les gaines, puis nous plaçons des appâts discrets.' },
        { t: 'Restaurants et commerces alimentaires', x: 'Le règlement (CE) 852/2004 demande des procédures pour lutter contre les nuisibles. Le traitement a lieu hors service et l’attestation rejoint vos documents d’hygiène.' },
        { t: 'Parc industriel et bureaux', x: 'Baies vitrées, faux plafonds, salle de pause : nous cherchons d’où les insectes sortent, aux heures qui gênent le moins vos équipes.' },
        { t: 'Copropriétés, foyers et Ehpad', x: 'Une consigne simple circule d’abord : ne pas vaporiser, noter le lieu. Nous traitons ensuite les locaux communs et les logements reliés entre eux.' },
      ],
    },
    prevention: {
      titre: 'Avant le prochain envol à Viry-Châtillon : cinq vérifications au sol',
      items: [
        { t: 'Le bas des baies', x: 'Nettoyez le rail, cherchez le jour sous le seuil et remplacez le joint durci. Une moustiquaire retient aussi les curieuses des soirs de vol.' },
        { t: 'Les bois exposés', x: 'Appuis, volets, poteaux, abri : appuyez avec le pouce. Ce qui s’enfonce doit être séché, réparé ou remplacé.' },
        { t: 'Les bacs du balcon', x: 'Soulevez-les une fois par mois, videz la soucoupe et laissez un espace entre le pot et le mur.' },
        { t: 'La végétation contre la façade', x: 'L’université de Californie conseille d’éloigner plantes et paillage des murs. Une bande nue facilite aussi l’observation.' },
        { t: 'Le placard à sucre', x: 'Des couvercles qui ferment et une étagère essuyée ôtent leur récompense aux ouvrières envoyées en reconnaissance.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Viry-Châtillon (91170) : quand elles décollent à l’intérieur',
      paras: [
        'Un jaillissement d’ailées depuis une cloison, une chambre d’enfant envahie, une salle de restaurant à l’heure du service : voilà les trois **urgences** les plus parlantes. Fermez la porte de la pièce, protégez les aliments et prenez une vidéo. Le reste peut attendre notre arrivée, y compris le ménage.',
        'Un appel au **07 68 07 72 19** ou un message WhatsApp, et notre **exterminateur** vous aide à distinguer un passage d’une installation. Nous répondons 7 jours sur 7, soir et week-end compris. S’il s’agit d’un simple vol de jardin, nous vous le dirons et vous pourrez rouvrir les volets.',
      ],
    },
    mairieNote: 'Un vol de fourmis au-dessus d’un parc ou d’un trottoir de Viry-Châtillon ne demande pas de signalement. Pour une école ou un bâtiment public touché à l’intérieur, contactez la mairie ; pour un hall ou une gaine, le syndic ou le bailleur, par écrit.',
  },
}

export default fiche
