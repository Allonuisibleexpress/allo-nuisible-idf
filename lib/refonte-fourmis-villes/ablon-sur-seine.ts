// Fourmis à Ablon-sur-Seine (94480) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94001) et extrait Wikipédia du dossier maquettes/outils/derat-blocs/dossiers/ablon-sur-seine.txt.
// Voisines retenues : Villeneuve-le-Roi, Athis-Mons et Vigneux-sur-Seine (« Les communes limitrophes sont… », extrait d’Ablon).
// Photos : cinq jamais utilisées sur la page cafards d’Ablon (écluse, gare, maison rue Simon, quai Magne, Grande Ceinture écartés) ;
// la tour du chatel est prise sous un autre angle que la photo du quai Magne (fichier Commons différent, « - 2 »).
// Écartés par prudence : noms de personnes (seigneurs, pasteur, maires, personnalités), noms d’établissements et d’hôpitaux de 1914-1918,
// légendes sur la reine Blanche, étymologie par un nom de personne, obligations de la loi SRU (jugement), « seule écluse » et « dernier
// point de franchissement » (formules superlatives), navettes fluviales du quai de la Baronnie (légende de photo de l’article complet),
// emplacement du parc des Sœurs et de la rue du Bac (absent de l’extrait), climat (chiffres manquants).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94001', 'Ablon-sur-Seine')
const WIKI_VILLE = wiki('Ablon-sur-Seine', 'rive gauche de la Seine, communes limitrophes, écluse de la Saussaie des Gobelins, logement en 2019, gare du RER C, temple du XVIIe siècle, tour du chatel de 1348, sols limoneux')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Ablon-sur-Seine tient sur un peu plus d’un kilomètre carré, posée sur la rive gauche du fleuve, face à l’Essonne. Une écluse, une tour médiévale au bord de l’eau, une gare du RER C, des rues de maisons et de petits immeubles : à cette échelle, une colonie de fourmis n’est jamais loin d’une cuisine. Avant de poser le moindre produit, nous découvrons laquelle vient chez vous, et d’où.',
  societe: {
    titre: 'Fourmis à Ablon-sur-Seine (94480) : une société de désinsectisation pour une commune entre quais et jardins',
    paras: [
      'Les données Insee reprises par geo.api.gouv.fr font état de **5 988 Ablonais** sur **1,14 km²**, ce qui revient à **5 245 habitants au km²**. Wikipédia situe la commune au sud du Val-de-Marne, **sur la rive gauche de la Seine** : le fleuve la sépare de l’Essonne vers le sud, et elle touche ce même département à l’ouest par Athis-Mons. Ses autres limitrophes sont Villeneuve-le-Roi et, sur la rive opposée, Vigneux-sur-Seine.',
      'L’encyclopédie la décrit comme une commune traditionnellement résidentielle, à dominante pavillonnaire, dont l’économie a toujours suivi le fleuve : cultures sur des **sols limoneux**, commerce par l’eau. Les chiffres de 2019 nuancent l’image : deux logements sur trois étaient des appartements, un sur trois une maison. Côté fourmis, cela fait deux terrains : le sol des jardins, où les colonies vivent sans nous, et les bâtiments, où une piste doit être prise au sérieux. Notre **société de désinsectisation** fait le tri entre les deux avant tout traitement.',
      'Basée à **Saint-Maurice**, notre équipe se déplace tous les jours, soirées incluses. À Ablon, elle s’occupe aussi des [anthrènes](/anthrenes/ablon-sur-seine), des [guêpes](/destruction-nid-guepes/ablon-sur-seine), des [punaises de lit](/punaises-de-lit/ablon-sur-seine), des [puces](/puces/ablon-sur-seine), des intérieurs à vider ([nettoyage Diogène](/nettoyage-diogene/ablon-sur-seine)) et des rongeurs, présentés sur la page [dératisation à Ablon-sur-Seine](/deratisation/ablon-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '5 245 hab/km²', texte: 'd’après geo.api.gouv.fr : sur un territoire aussi resserré, jardins, immeubles et quais se touchent. Une fourmilière installée sous une allée peut alimenter les pistes de plusieurs maisons mitoyennes.', source: GEO },
    { valeur: '62,4 %', texte: 'des habitants d’Ablon possèdent leur logement, contre 65 % en 2014, d’après Wikipédia. Pour eux, le traitement de la maison et du jardin se décide et se règle sans intermédiaire.', source: WIKI_VILLE },
    { valeur: '28 ans et 8 mois', texte: 'de vie : le record noté en laboratoire pour une reine de fourmi noire des jardins, qui vit sinon une vingtaine d’années (Wikipédia). Elle pond sans relâche : chaque ouvrière tuée est vite relayée.', source: WIKI_LASIUS },
    { valeur: '5 à 10 jours', texte: 'c’est le délai qu’indique l’université de Californie pour voir reculer nettement les fourmis après la pose d’un appât ; venir à bout de toute la colonie réclame parfois plusieurs semaines. Une raison de ne pas juger le résultat au lendemain de la visite.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Ablon-sur-Seine : de l’écluse au cimetière, cinq coins de la commune',
    intro: 'Sur 1,14 km², Ablon déroule sa rive de Seine avec l’écluse de la Saussaie des Gobelins, le quai Magne et sa tour médiévale, puis des rues de maisons, des jardins, un parc et le cimetière. Voici cinq vues, et ce qu’elles enseignent sur la façon dont les fourmis s’approchent d’une habitation.',
    zones: [
      {
        nom: 'Le barrage éclusé de la Saussaie des Gobelins',
        texte: 'Wikipédia décrit l’**écluse d’Ablon**, à hauteur de la **Saussaie des Gobelins** : deux sas latéraux, un barrage central coiffé d’une passerelle et une station qui mesure le débit du fleuve. Autour, des berges plantées et des talus où les fourmis de plein air creusent à leur guise. Rien à traiter là : ces fourmilières entretiennent le sol en le creusant et en dégradant les déchets végétaux. Elles ne concernent les riverains qu’à partir du moment où une file franchit un seuil.',
        photo: photoVille('ablon-sur-seine', 'barrage.jpg', 'Le barrage éclusé d’Ablon-sur-Seine sur la Seine', 'Le **barrage éclusé** de la Saussaie des Gobelins : sur les berges, les fourmilières font partie du paysage et ne réclament aucune intervention.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Barrage_%C3%A9clus%C3%A9_d%27Ablon-sur-Seine.jpg'),
      },
      {
        nom: 'La tour du chatel, sur le quai Magne',
        texte: 'Au bord de l’eau, accolée à une grande bâtisse du **quai Magne**, la **tour du chatel** marque ce qui subsiste du castel médiéval bâti en 1348 (Wikipédia). Remanié au fil des siècles, l’ensemble fut pillé de ses décors à la Révolution. Pour notre sujet, ces vieilles maçonneries rappellent une règle : la pierre ne craint pas les fourmis, mais les bois qui s’y appuient (solives, linteaux, huisseries) peuvent héberger une charpentière s’ils boivent l’humidité d’un mur.',
        photo: photoVille('ablon-sur-seine', 'tour-du-chatel-quai.jpg', 'La tour du chatel d’Ablon, au quai Magne, face à la Seine', 'La **tour du chatel**, quai Magne : dans le bâti ancien des bords de Seine, ce sont les bois humides qu’une charpentière peut choisir pour nicher.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Ablon_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_2.jpg'),
      },
      {
        nom: 'Sous les grands arbres du parc des Sœurs',
        texte: 'Une allée de terre battue file sous de hautes frondaisons, bordée de pelouse : le **parc des Sœurs** offre aux fourmis un sol meuble, de l’ombre et une litière de feuilles à recycler. Dans un tel décor, la fourmi noire des jardins peut bâtir ses chambres sous terre et la fourmi des gazons s’installer sous l’herbe rase. Dans un parc public, nous laissons ces colonies tranquilles ; ce sont les maisons dont le jardin touche une haie ou un massif qui doivent surveiller leurs seuils.',
        photo: photoVille('ablon-sur-seine', 'parc-soeurs.jpg', 'Allée de terre sous de grands arbres et pelouse dans le parc des Sœurs à Ablon-sur-Seine', 'Le **parc des Sœurs** : terre meuble et feuilles mortes, un terrain où les fourmis travaillent sans gêner quiconque.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_S%C5%93urs_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'Cimetière : une allée dallée entre deux murs de pierre',
        texte: 'Un portail de fer forgé s’ouvre sur une **allée dallée** que bordent des murs de pierre : la photo du **cimetière** montre l’habitat type de la petite fourmi des gazons. Elle loge sous les dalles et dans les joints, d’où sortent de minuscules tas de sable. Aucun dégât pour la pierre. Chez un particulier, le même décor (allée de jardin, terrasse pavée) ne pose question que si les dalles viennent buter contre une porte ou une baie mal calfeutrée.',
        photo: photoVille('ablon-sur-seine', 'portail-cimetiere.jpg', 'Portail de fer forgé ouvrant sur une allée dallée entre des murs de pierre, cimetière d’Ablon-sur-Seine', 'L’**allée dallée du cimetière** : sous ce type de dallage, la fourmi des gazons trouve son nid ; chez vous, elle n’ennuie qu’au contact d’un seuil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Portail_Cimeti%C3%A8re_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'Rue du Bac, une façade rose à persiennes',
        texte: 'Moulures claires, persiennes métalliques, enduit rose : cette maison de la **rue du Bac** illustre l’habitat individuel ancien de la commune. Sur ce genre de façade, l’exterminateur regarde le bas : l’enduit qui se décolle au ras du trottoir, le seuil de pierre fendu, le soupirail sans grille. Ces petites ouvertures suffisent à une colonne d’ouvrières venues d’une plate-bande voisine pour gagner un cellier ou une cuisine.',
        photo: photoVille('ablon-sur-seine', 'maison-rue-du-bac.jpg', 'Façade rose à moulures et persiennes métalliques, rue du Bac à Ablon-sur-Seine', 'Une maison de la **rue du Bac** : au pied des façades anciennes, enduit décollé et seuil fendu ouvrent la voie aux files de fourmis.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_16_Rue_Bac_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Ablon-sur-Seine : reconnaître la fourmi avant de choisir le traitement',
    intro: 'Les fourmis qu’on rencontre en Île-de-France se distinguent assez bien à l’œil, à condition de les regarder de près. Posez une ouvrière sur une feuille blanche, mettez une pièce à côté, photographiez, puis cadrez la file entière dans une seconde image. Nous saurons alors s’il faut chercher sous un dallage, dans un mur chauffé ou au cœur d’un bois humide.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'C’est la fourmi brun-noir de **3 à 5 mm** qui défile sur les rebords de fenêtre en mai. Sa société compte, d’une saison à l’autre, entre **5 000 et 15 000** ouvrières ; sa reine vit une vingtaine d’années (le laboratoire a vu l’une d’elles tenir **28 ans et 8 mois**) et pond tant qu’on ne l’atteint pas. Le nid se trouve dans la terre, sous un pot, une pierre, une bordure. Dans les jardins d’Ablon, elle a tout ce qu’il lui faut, et ne pose souci qu’en franchissant le seuil.',
        photo: { ...PH_LASIUS, legende: 'Lasius niger, la **fourmi noire des jardins** : dans un jardin ablonais, elle peut nicher sous une bordure et s’inviter chez vous par le premier interstice venu.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Teinte de miel clair, **1,5 à 2,5 mm** au plus : la pharaon passe sa vie dans des **bâtiments chauffés**, immeubles, résidences ou hôpitaux, et emprunte cloisons et canalisations pour aller d’un logement à l’autre. Dans une commune où les appartements représentaient près des deux tiers des logements en 2019, une file très fine et jaunâtre en plein hiver justifie une photo immédiate, sans aucun spray.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : fine et pâle, elle reste à l’abri des bâtiments chauffés ; un insecticide abat quelques ouvrières sans toucher au nid.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Grande fourmi, elle mesure **7 à 15 mm** (sa reine approche **19 mm**). Elle creuse des loges dans le bois sans s’en nourrir, et ne s’attaque qu’à un bois **humide ou dégradé**. Ses ailés sortent principalement en **mai et en juin**, plus rarement en août. Une fine sciure au pied d’une huisserie, d’une solive ou d’un abri trahit sa présence.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : près du fleuve, elle n’est pas attirée par l’eau elle-même, mais par un bois de maison resté mouillé.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Brune presque noire et de petite taille, elle habite le dessous des **pelouses**, des **dalles** et des **pavés**. Les petits cratères de sable qui apparaissent dans les joints d’une terrasse sont sa signature. Elle ne nuit pas aux matériaux ; une colonie sous la terrasse peut toutefois profiter d’un bas de porte usé pour entrer.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : une allée dallée ou une terrasse pavée peut l’abriter ; elle reste dehors si les seuils sont étanches.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Ablon-sur-Seine : un bourg de rive, ses jardins et ses logements',
    paras: [
      'Le fleuve a façonné Ablon bien avant les lotissements. Wikipédia rapporte que des armes de l’âge du bronze ont été retirées de la Seine lors d’un dragage, en 1863. Au début du XVIIe siècle, le hameau ne comptait guère qu’une trentaine de feux, des maisons rangées le long de la rive gauche près du châtel, quand un temple protestant y fut construit vers 1601-1603 ; il accueillit pendant quelques années les réformés de Paris, avant que le culte ne gagne Charenton en 1606. De ce passé riverain subsiste notamment la tour du chatel, sur le quai Magne.',
      'Les terres limoneuses déposées par le fleuve ont longtemps porté des cultures, d’après l’encyclopédie. Elles portent aujourd’hui des potagers et des jardins d’agrément. La fourmi noire y creuse ses galeries, et c’est une bonne chose pour le sol : selon l’université du Kentucky, ces insectes ameublissent la terre et aident à recycler feuilles et débris. On ne traite donc pas un jardin pour quelques fourmilières ; on intervient quand elles entrent, et c’est alors leur trajet vers la maison qui nous intéresse.',
      'Le logement ablonais de 2019, tel que Wikipédia le présente : **89,9 %** de résidences principales, **8,8 %** de logements vacants, **32,9 %** de maisons individuelles et **65,5 %** d’appartements. Deux situations en découlent. Dans une maison, la colonie vient en général du jardin et le traitement se règle autour des seuils. Dans un immeuble, une fourmi pâle installée dans les cloisons chauffées oblige à raisonner à l’échelle du bâtiment, syndic compris. Un logement resté vide plusieurs mois, enfin, peut avoir laissé une piste s’installer sans témoin.',
      'La **gare d’Ablon** relie la commune à la ligne C du RER. Elle dispose de deux écoles maternelles et d’une école élémentaire publiques, d’un collège privé, d’un stade et d’un gymnase. Écoles, commerces de bouche et locaux sportifs ont chacun leurs contraintes, présentées plus bas. Pour comprendre la vie d’une fourmilière, son essaimage et le rôle de la reine, lisez notre article sur [la biologie des fourmis et leur reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Ablon-sur-Seine (94480) : notre déroulé en quatre étapes',
    etapes: [
      { t: 'Identifier sans se déplacer', x: 'Deux images nous suffisent : une ouvrière en gros plan, une pièce de monnaie posée à côté, puis le trajet de la file. Envoyez-les sur WhatsApp ou racontez-nous la situation au **07 68 07 72 19**. L’espèce se devine en général sur la photo, et le prix suit. Pour un appartement, le tarif part de **120 € TTC** ; maison, jardin, local professionnel ou immeuble font l’objet d’un devis sans frais ([voir les tarifs](/tarifs/fourmis)).' },
      { t: 'Chercher la porte d’entrée', x: 'Arrivé chez vous, le technicien observe où les fourmis apparaissent et suit leur colonne en sens inverse : joint de carrelage, bas de cloison, passage de l’évacuation, cadre de fenêtre, soupirail. Dans le jardin, il déplace les bacs, lève une dalle, examine le pied des murs et la jonction entre terrasse et façade.' },
      { t: 'Faire porter l’appât au nid', x: 'Sur le chemin des fourmis, le technicien dépose de petites touches d’un **gel appât professionnel** sélectionné pour l’espèce reconnue. Les ouvrières le prélèvent et le redistribuent dans la fourmilière, au couvain comme à la reine : voilà comment s’obtient l’élimination de la colonie. Quand le nid est à portée (terre, dalle, boiserie), un traitement direct vient en renfort, appliqué par un technicien **Certibiocide**.' },
      { t: 'Refermer, contrôler, garantir', x: 'Les brèches trouvées sont colmatées une fois l’appât consommé, ou indiquées si la réparation relève de vous. Les fourmis se raréfient en général dans les **48 h**, même si le nid peut mettre des semaines à s’éteindre. Nous revenons contrôler, et repassons si besoin ; la garantie court sur **un an** et une attestation est fournie à la demande (propriétaire, copropriété, contrôle d’hygiène).' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Ablon-sur-Seine (94480) : cinq demandes concrètes',
    cas: [
      { t: 'Une colonne qui traverse la cuisine d’une maison avec jardin', x: 'Les fourmis noires arrivent par la porte du cellier et montent jusqu’au placard à sucre. Gel déposé sur leur parcours, joint du seuil repris, et conseil d’éloigner les jardinières collées au mur, que les ouvrières utilisent comme marchepied.' },
      { t: 'De petites fourmis claires dans un appartement', x: 'Une locataire les voit sortir d’une prise et d’un joint de baignoire, même en hiver. Tout indique la pharaon : traitement au gel uniquement, puis un mot au bailleur et au syndic, puisque les appartements mitoyens devront être visités sur la même période.' },
      { t: 'Une poussière de bois sous l’escalier d’une maison ancienne', x: 'Un propriétaire découvre de la sciure au pied d’une marche et quelques grosses fourmis noires. Signe d’une charpentière : traitement des galeries, puis enquête sur l’eau qui imbibe le bois (descente fuyarde, remontée dans le mur, pièce mal aérée).' },
      { t: 'Un commerce alimentaire de la commune', x: 'Fourmis dans une réserve ou autour d’un présentoir. Intervention en dehors de l’ouverture, appâts à distance des produits, voiture sans marquage si vous le demandez, et un rapport à joindre à votre plan de maîtrise sanitaire (règlement (CE) 852/2004).' },
      { t: 'Une maison reprise après des mois sans occupant', x: 'Les nouveaux habitants trouvent des pistes installées dans la cuisine et la buanderie. Nous identifions l’espèce, posons le gel, puis faisons le tour des seuils et des passages de tuyaux qu’aucun occupant n’a surveillés pendant la vacance.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Ablon-sur-Seine : la facture revient-elle au propriétaire, au locataire ou au syndic ?',
    paras: [
      'Six habitants d’Ablon sur dix sont propriétaires de leur logement selon Wikipédia. Quand le propriétaire habite sa maison, l’affaire est simple : il commande et paie l’intervention, extérieurs compris. Conservez l’attestation remise en fin de visite, avec l’espèce, les pièces et les abords traités.',
      'Les locataires s’appuient sur la loi du 6 juillet 1989 (article 6), expliquée par service-public.fr : le logement remis doit être **décent**, sans animaux nuisibles ni parasites. Une colonie déjà présente à l’emménagement, ou maintenue par un vice du bâtiment (menuiserie pourrie, façade fissurée, seuil disjoint), engage donc le bailleur ; avertissez-le par courrier en joignant des photos datées. Si les fourmis se sont montrées plus tard dans un logement correctement tenu, le coût reste en principe au locataire.',
      'Dans un immeuble, quand la piste touche plusieurs appartements ou sort des caves et des couloirs, c’est au **syndic** ou au **bailleur** de commander l’intervention ; le coût du traitement des parties communes peut ensuite être réparti dans les charges récupérables. Les différents cas sont détaillés dans [notre article sur la prise en charge des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À Ablon-sur-Seine, que coûte le traitement anti-fourmis d’un appartement ?', a: 'Comptez **120 € TTC** minimum en appartement. Maison et jardin, boutique ou immeuble : vos photos nous suffisent pour envoyer un devis sans frais ([nos prix](/tarifs/fourmis)).' },
    { q: 'Ma maison donne sur les quais de Seine : la proximité du fleuve fait-elle venir les fourmis ?', a: 'Le fleuve en lui-même n’attire pas les fourmis. Les berges hébergent des colonies qui restent dans l’herbe. Ce qui compte chez vous, c’est un bois qui reste humide (huisserie, solive, plancher de rez-de-chaussée) : là, une charpentière peut s’installer. Une sciure claire au pied d’un bois est l’indice à nous montrer.' },
    { q: 'J’habite une maison ancienne près de la tour du chatel : quels sont les points à surveiller ?', a: 'Les seuils de pierre usés, les enduits qui se décollent au pied des murs, les soupiraux et les bois au contact de la maçonnerie. Le technicien remonte la piste jusqu’à l’un de ces passages, applique le gel, puis bouche l’accès une fois l’appât emporté.' },
    { q: 'Dans notre immeuble, plusieurs voisins voient de toutes petites fourmis jaunâtres : quelle conduite tenir ?', a: 'La description correspond à la pharaon, une fourmi d’intérieur qui profite du chauffage et voyage dans les cloisons. Évitez tout insecticide et prévenez ensemble le syndic ou le bailleur, avec la liste des logements touchés. Le traitement doit couvrir tous les appartements concernés dans la même période.' },
    { q: 'Les terres d’Ablon sont limoneuses, rappelle Wikipédia : mon potager risque-t-il une invasion ?', a: 'La fourmi noire des jardins niche dans toutes sortes de terres, et elle est utile au potager : elle aère le sol et recycle les débris. Aucune raison de traiter tant qu’elle reste dehors. Nous n’intervenons que si une piste gagne la maison, une véranda ou un abri où vous stockez de la nourriture.' },
    { q: 'Mon commerce alimentaire est proche de la gare d’Ablon : à quelle heure venez-vous ?', a: 'À l’heure qui vous arrange : tôt le matin, une fois le rideau baissé ou pendant la fermeture hebdomadaire. Le règlement (CE) 852/2004 oblige les établissements alimentaires à maîtriser les nuisibles : nos appâts sont placés loin des aliments et vous recevez un rapport pour votre dossier.' },
    { q: 'Des fourmis dans une école ou au gymnase d’Ablon : qui les fait traiter ?', a: 'Le gestionnaire du lieu, en général la commune. Nous venons sans public (vacances, mercredi, soirée), sans pulvérisation, avec un gel glissé dans des fentes hors d’atteinte des enfants, et laissons un compte rendu écrit.' },
    { q: 'Entre les dalles de ma terrasse, je vois de petits monticules de sable : faut-il s’inquiéter ?', a: 'C’est la marque de la fourmi des gazons, qui niche sous les dallages. Elle n’abîme pas la pierre. Le problème commence si la terrasse touche une porte-fenêtre dont le seuil est fendu : nous traitons alors la colonie au gel et refaisons l’étanchéité du bas de porte.' },
    { q: 'Nous emménageons dans une maison restée vide longtemps et trouvons des fourmis : pourquoi ?', a: 'Pendant la vacance, personne n’a vu la piste s’installer ni les joints s’ouvrir. Nous identifions l’espèce, posons le gel, puis faisons le point sur les seuils, les passages de tuyaux et les bois humides à reprendre.' },
    { q: 'Des fourmis ailées sortent d’une plinthe au printemps : que signifie cet essaimage ?', a: 'Si les ailées surgissent de l’intérieur (plinthe, mur, plancher), la colonie loge dans le bâtiment ; si elles tournent autour d’une fenêtre ouverte, elles viennent sans doute du dehors. Photographiez-les, puis consultez notre dossier [fourmis volantes à la maison](/blog/fourmis-volantes-maison).' },
    { q: 'Fourmis ou blattes : quel insecte trotte sur mon plan de travail ?', a: 'Une fourmi présente une taille étroite entre thorax et abdomen, des antennes coudées, et progresse en file. Une jeune blatte est trapue, d’un seul bloc, et fuit vers l’ombre dès qu’on allume. Si c’est une blatte, consultez notre page [cafards à Ablon-sur-Seine](/cafards/ablon-sur-seine).' },
    { q: 'Pourquoi déconseillez-vous l’insecticide en aérosol ?', a: 'L’université de Californie l’explique : la pulvérisation tue les fourmis atteintes mais n’atteint pas le nid. Les diffuseurs fumigènes ne touchent pas non plus les insectes à l’abri, selon l’université du Kentucky. Et le produit resté au sol éloigne les ouvrières du gel qui, lui, aurait atteint la reine.' },
    { q: 'En combien de temps les fourmis disparaissent-elles après votre visite ?', a: 'En général, l’activité recule sous **48 h**. L’université de Californie parle de cinq à dix jours pour une nette diminution et de plusieurs semaines pour éteindre une colonie entière. Une petite foule autour des points de gel au départ prouve qu’elles l’ont trouvé.' },
    { q: 'Quelles précautions prendre une fois le gel en place ?', a: 'Ne pas l’essuyer, ne pas laver les zones traitées, ne rien vaporiser dessus. Mettre sous clé sucre, confitures, gâteaux, croquettes : privées d’autres ressources, les ouvrières se tournent vers l’appât.' },
    { q: 'Le gel convient-il à une maison avec un bébé ou des animaux ?', a: 'Les gouttes sont minuscules et glissées dans des recoins hors d’atteinte : fentes, dessous d’électroménager, boîtiers. Signalez-nous la présence d’un nourrisson, d’un chien ou d’un chat ; nous en tenons compte et vous indiquons chaque emplacement à la fin de l’intervention.' },
    { q: 'Et si de nouvelles fourmis se montrent au printemps suivant ?', a: 'Une colonie voisine peut trouver un autre passage. La garantie d’**un an** s’applique à l’espèce traitée : nous revenons voir, trouvons l’accès et complétons le traitement. Prévenez-nous aux premiers signes, et rangez l’aérosol.' },
    { q: 'Un samedi soir, la cuisine est envahie : intervenez-vous en urgence à Ablon ?', a: 'Oui, nous travaillons chaque jour, soirées comprises. Les cuisines professionnelles, les crèches et les chambres de nourrisson sont prioritaires. Envoyez une image sur WhatsApp ou téléphonez au **07 68 07 72 19** : un créneau vous est proposé dans la foulée.' },
    { q: 'Puis-je reboucher la fente d’où sortent les fourmis avant votre venue ?', a: 'Patientez : une colonie privée de son entrée en perce une autre, parfois introuvable. Nous laissons l’appât circuler, puis rendons étanches seuils, menuiseries, traversées de câbles et de canalisations, selon la démarche de l’université du Kentucky.' },
    { q: 'Travaillez-vous dans les communes qui bordent Ablon-sur-Seine ?', a: 'Oui : [Villeneuve-le-Roi](/fourmis/villeneuve-le-roi), limitrophe côté Val-de-Marne, [Athis-Mons](/fourmis/athis-mons), par où Ablon touche l’Essonne à l’ouest, et [Vigneux-sur-Seine](/fourmis/vigneux-sur-seine), limitrophe sur l’autre rive du fleuve.' },
    { q: 'Par quel moyen obtenir un devis fourmis à Ablon-sur-Seine ?', a: 'Rien de compliqué : une photo de l’insecte et une de son trajet, envoyées sur WhatsApp, ou un appel au **07 68 07 72 19**. Vous recevez en retour notre avis sur l’espèce, une estimation de l’infestation et un prix écrit, gratuit, sans obligation.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Ablon-sur-Seine (94480) : sept points à retenir',
      points: [
        '**Coût** : un appartement se traite à partir de 120 € TTC ; maison, jardin, commerce ou immeuble sur devis offert ([tarifs](/tarifs/fourmis)).',
        '**Quelle fourmi ?** La noire des massifs, la pharaon d’appartement, la charpentière des boiseries humides ou la petite fourmi des terrasses.',
        '**D’abord la piste**, ensuite le produit : on trouve l’entrée avant d’agir.',
        '**Le gel pour la reine** : emporté au nid, il assure l’élimination de la colonie.',
        '**Pas d’aérosol** ni de fumigène en attendant : ils tuent ce qu’on voit, pas le nid.',
        '**Un an de garantie**, attestation remise sur demande.',
        '**Sept jours sur sept**, en soirée aussi, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Les données de cette page (taille des ouvrières, effectif des colonies, durée de vie d’une reine, rapidité des appâts) viennent de sources universitaires et de l’encyclopédie, citées en fin de page. Pour agir dès maintenant contre une file autour de l’évier, suivez notre guide [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    interventionNote: 'Pas certain de l’insecte ? Essayez notre [outil pour identifier un nuisible](/identifier-nuisible), parcourez [notre page sur les espèces de fourmis](/fourmis) ou découvrez en détail [le traitement des fourmis](/services/fourmis) tel que nous le pratiquons.',
    methodes: {
      titre: 'À Ablon-sur-Seine, nos méthodes de traitement contre les fourmis',
      intro: 'Maison ancienne près des quais, pavillon avec potager, appartement chauffé, commerce de bouche : la fourmi change d’un lieu à l’autre, la méthode aussi.',
      items: [
        { t: 'Un appât adapté au régime', x: 'Une colonie peut préférer le sucré ou les protéines, et ses besoins évoluent au fil de l’année. Nous choisissons le gel en fonction ; déposé en gouttelettes, il passe d’une ouvrière à l’autre jusqu’à la reine.' },
        { t: 'Atteindre le nid', x: 'Si la fourmilière se cache sous un pavé, dans une jardinière ou au creux d’une solive, notre technicien **Certibiocide** la traite directement, en appui de l’appât. Pour la charpentière, le produit est porté dans les galeries mêmes.' },
        { t: 'Le colmatage des accès', x: 'La file remontée, nous fermons son passage : seuil, bas de porte, traversée d’évacuation, gaine. L’université du Kentucky recommande cette suite logique, piste puis calfeutrement.' },
        { t: 'Humidité et abords', x: 'Chéneau qui déborde, bois posé à même le sol, massif contre la façade : nous vous les signalons. L’université de Californie insiste sur un pied de mur dégagé et des bois secs.' },
        { t: 'Aucun brouillard insecticide', x: 'Tant que le gel travaille, ni bombe sur les files, ni fumigène : ils tuent ce qu’on voit et épargnent la reine.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Ablon-sur-Seine : six engagements de notre société de désinsectisation',
      items: [
        { t: 'Un tarif annoncé', x: 'Un appartement à partir de 120 € TTC ; ailleurs, un devis offert.' },
        { t: 'Une espèce nommée', x: 'Le gel retenu correspond à la fourmi identifiée, pas à une recette unique.' },
        { t: 'Une colonie visée', x: 'Ce qui compte, c’est la reine, pas les ouvrières aperçues.' },
        { t: 'Des produits encadrés', x: 'Gels professionnels autorisés, techniciens Certibiocide, doses infimes hors de portée.' },
        { t: 'Un diagnostic du bâti', x: 'Nous vous montrons seuils, enduits et bois à reprendre.' },
        { t: 'Un suivi jusqu’au bout', x: 'Contrôle après la pose et retour sous garantie, des quais à la gare.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Ablon-sur-Seine : quoi faire et quoi éviter avant notre arrivée',
      faire: [
        'Garder **sucre, sirop, gâteaux et céréales** en bocaux fermés.',
        'Ne pas laisser la **nourriture des animaux** en libre accès.',
        'Repérer le point où la **file** disparaît.',
        'Photographier une **ouvrière** à côté d’une pièce.',
        'Signaler une **sciure** ou des **ailées** aperçues.',
      ],
      eviter: [
        'Pulvériser un **aérosol** sur les fourmis.',
        'Allumer un **fumigène** insecticide.',
        'Laver le passage à l’**eau de Javel** ou au vinaigre.',
        'Semer des **pièges de grande surface** dans chaque pièce.',
        'Mastiquer la **fente** d’arrivée avant notre visite.',
      ],
      note: 'Vous voulez comprendre ce qui se passe sous la terre du jardin ? Notre article sur [la vie d’une fourmilière](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) explique comment la colonie s’organise.',
    },
    tarifsIntro: 'À Ablon-sur-Seine, nous chiffrons le traitement anti-fourmis selon la fourmi en cause, la surface à couvrir et les abords éventuels (jardin, terrasse, cour). Le devis vous parvient sur simple envoi de photos.',
    garantie: {
      titre: 'Ablon-sur-Seine : si les fourmis réapparaissent pendant l’année',
      paras: [
        'Trois explications possibles : une colonie du jardin d’à côté qui découvre un nouvel interstice, un bois toujours humide qui attire une autre charpentière, ou un insecticide utilisé trop tôt, qui a supprimé les porteuses de gel en route vers le nid.',
        'Pendant **douze mois**, si l’espèce traitée revient dans les pièces couvertes, nous repassons constater et reprendre le traitement. Si la source se situe dans une partie commune ou chez un voisin, notre rapport vous permet d’en saisir le syndic ou le bailleur.',
      ],
    },
    pros: {
      titre: 'Commerces, écoles, immeubles d’Ablon-sur-Seine : la lutte contre les fourmis côté professionnels',
      intro: 'Dans une commune où les appartements dominent le parc de logements, une colonie installée dans un immeuble touche vite plusieurs foyers. Toute intervention professionnelle donne lieu à un rapport.',
      items: [
        { t: 'Syndics et bailleurs', x: 'Traitement de chaque appartement signalé, puis des couloirs, caves et locaux techniques : face à la pharaon, une action partielle échoue.' },
        { t: 'Commerces de bouche', x: 'Passage hors service, appâts loin des denrées, rapport utile face aux exigences du règlement (CE) 852/2004.' },
        { t: 'Écoles et équipements sportifs', x: 'Créneau sans public, gel inaccessible aux enfants, compte rendu pour la commune.' },
        { t: 'Bureaux et petites entreprises', x: 'Coins repas et locaux chauffés : identification de l’espèce, pose discrète hors des horaires.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement des fourmis à Ablon-sur-Seine : fermer la porte pour de bon',
      items: [
        { t: 'Reprendre les joints', x: 'Un mastic autour du tuyau, un seuil rejointoyé, une plinthe recollée.' },
        { t: 'Écarter la végétation', x: 'Pots, paillis et grimpantes à distance de la façade ; une branche qui touche le toit se taille.' },
        { t: 'Sécher les bois', x: 'Descente d’eau réparée, bois du jardin surélevés, pièces humides ventilées.' },
        { t: 'Ranger la cuisine', x: 'Miettes balayées, fruits couverts, sac poubelle descendu chaque soir.' },
        { t: 'Ouvrir l’œil en avril', x: 'Les premières chaleurs réveillent les colonies : inspectez seuils et terrasses.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Ablon-sur-Seine (94480) : une société de désinsectisation disponible tous les jours',
      paras: [
        'Cuisine de restaurant avant un contrôle, chambre de bébé envahie, essaim d’ailées sorti d’une cloison : nous traitons ces **urgences** en premier, le soir et le week-end également.',
        'Une image sur WhatsApp ou un coup de fil au **07 68 07 72 19** : vous obtenez un tarif et un rendez-vous. Notre **exterminateur** quitte Saint-Maurice avec les gels qui conviennent aux quatre fourmis présentées sur cette page.',
      ],
    },
    mairieNote: 'À Ablon-sur-Seine, quand des fourmis proviennent des caves, des couloirs ou des gaines d’un immeuble, prévenez en premier lieu le syndic ou le bailleur, par écrit. Sans suite, et si l’hygiène du bâtiment se détériore, la mairie peut être informée.',
  },
}

export default fiche
