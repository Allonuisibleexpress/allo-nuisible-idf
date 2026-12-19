// Fourmis à Villeneuve-le-Roi (94290) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94077) et extrait Wikipédia du dossier maquettes/outils/derat-blocs/dossiers/villeneuve-le-roi.txt ;
// l’extrait étant vide sur les transports, la desserte (gare du RER C, bus) vient de l’article Wikipédia de la commune.
// Voisines retenues : Orly et Villeneuve-Saint-Georges (« ses voisins », extrait de Villeneuve-le-Roi), Ablon-sur-Seine
// (« communes limitrophes : Villeneuve-le-Roi, Athis-Mons… », extrait d’Ablon). Athis-Mons n’est pas dite voisine (seule la D5 l’évoque).
// Photos : cinq jamais utilisées sur la page cafards de Villeneuve-le-Roi (darse, kiosque, lavoir, pont, vue aérienne des pavillons écartés).
// Écartés par prudence : date du kiosque (1907 ou 1910 selon le passage), noms de personnes (seigneurs, rois, élus, propriétaire du
// château devenu mairie), noms des enseignes et des entreprises citées, superficie du Parc en Seine (absente de l’extrait), sol argileux
// (simple note de travail dans l’article), climat (chiffres manquants), comparaison avec Orly et Villeneuve-Saint-Georges sur le bâti.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94077', 'Villeneuve-le-Roi')
const WIKI_VILLE = wiki('Villeneuve-le-Roi', 'coteau entre l’aéroport d’Orly et la Seine, habitat pavillonnaire, Haut-Pays, lotissement de la Faisanderie, bas de la ville, darses, monuments, desserte')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'À Villeneuve-le-Roi, la ville descend du plateau des pistes d’Orly jusqu’aux berges de la Seine. Sur cette pente se serrent des pavillons et leurs jardins, les vieilles maisons du Haut-Pays, quelques copropriétés récentes en bas de la ville. Une file de fourmis sur la terrasse, des ailées qui sortent d’un plancher, de la sciure sous une fenêtre : trois histoires qui n’appellent pas la même réponse. Nous commençons toujours par nommer l’insecte.',
  societe: {
    titre: 'Fourmis à Villeneuve-le-Roi (94290) : une société de désinsectisation pour une ville en pente, entre Orly et la Seine',
    paras: [
      'Les chiffres Insee diffusés par geo.api.gouv.fr comptent **21 000 Villeneuvois**, qui se partagent **8,44 km²**, soit **2 489 habitants au km²**. Wikipédia situe la commune entre deux limites franches : la **Seine** à l’est, l’**aéroport d’Orly** à l’ouest. Depuis le plateau qui porte les pistes, les rues dévalent à flanc de coteau vers le fleuve. L’encyclopédie note aussi un fort taux de logements pavillonnaires, et un quartier, le **Haut-Pays**, qui conserve des maisons typiques de l’ancien village agricole.',
      'Pour les fourmis, ce paysage signifie d’abord de la terre : potagers, pelouses, bordures, dallages de terrasse, pieds de haie. Les colonies y vivent dehors et rendent service au sol. Le souci naît le jour où une piste trouve le seuil d’une cuisine, la fente d’une véranda ou une poutre restée humide. Notre **société de désinsectisation** remonte cette piste avant de choisir quoi que ce soit, parce que le nid, et non la fourmi qui passe, décide du résultat.',
      'Nos techniciens partent de **Saint-Maurice** et travaillent sept jours sur sept, tard le soir aussi. À Villeneuve-le-Roi, ils prennent aussi en charge les [nids de frelons](/destruction-nid-frelon/villeneuve-le-roi), les [acariens](/acariens/villeneuve-le-roi), les [souris](/souris/villeneuve-le-roi), les [punaises de lit](/punaises-de-lit/villeneuve-le-roi), les logements très encombrés ([nettoyage Diogène](/nettoyage-diogene/villeneuve-le-roi)) et les rats, sur notre page [dératisation à Villeneuve-le-Roi](/deratisation/villeneuve-le-roi).',
    ],
  },
  chiffres: [
    { valeur: '2 489 hab/km²', texte: 'à Villeneuve-le-Roi selon geo.api.gouv.fr : une densité de ville pavillonnaire, où chaque maison a son bout de terrain. Une colonie peut alors loger à quelques mètres d’une porte-fenêtre, et le traitement se joue autour de la maison autant qu’à l’intérieur.', source: GEO },
    { valeur: '102 hectares', texte: 'de terrains : la surface du parc de la Faisanderie que l’on commence à lotir dès 1898, d’après Wikipédia. Plus d’un siècle plus tard, les premières maisons peuvent présenter des seuils usés et des joints fatigués : des ouvertures toutes trouvées pour une colonne d’ouvrières.', source: WIKI_VILLE },
    { valeur: '5 000 à 15 000', texte: 'individus : l’effectif d’une fourmilière de Lasius niger, qui varie avec les saisons (Wikipédia). Les vingt fourmis écrasées sur le carrelage ne pèsent rien face à celles qui attendent sous la pelouse.', source: WIKI_LASIUS },
    { valeur: '7 à 15 mm', texte: 'pour une ouvrière charpentière, et autour de 19 mm pour sa reine (Wikipédia). Dans une maison ancienne du Haut-Pays, une fourmi aussi grosse près d’une boiserie mérite qu’on cherche l’eau qui a ramolli le bois.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Villeneuve-le-Roi : du Haut-Pays au quai de halage, cinq décors photographiés',
    intro: 'D’après Wikipédia, la ville se lit en étages : le plateau d’Orly en haut, le flanc de coteau et ses pavillons, le Haut-Pays et ses maisons de village, le centre et son kiosque Art nouveau, place Amédée-Soupault, puis le bas de la ville, réaménagé entre 2008 et 2012, et les rives de la Seine. Ces cinq photos montrent des terrains que les fourmis n’occupent pas de la même manière.',
    zones: [
      {
        nom: 'L’église Saint-Pierre-Saint-Paul, au cœur du Haut-Pays',
        texte: 'Classée monument historique, l’**église Saint-Pierre-Saint-Paul** se dresse dans le **Haut-Pays**, le quartier qui, selon Wikipédia, garde les maisons du village agricole d’autrefois. Pierre, mortier, bois : dans le bâti ancien, aucun de ces matériaux n’attire une fourmi par principe. Ce qui compte, c’est l’état. Un joint creusé au ras du trottoir laisse passer une file venue d’un jardin ; un linteau de bois qui boit l’eau d’une gouttière percée devient, lui, une adresse possible pour la charpentière.',
        photo: photoVille('villeneuve-le-roi', 'eglise-saint-pierre-saint-paul.jpg', 'L’église Saint-Pierre-Saint-Paul, dans le Haut-Pays de Villeneuve-le-Roi', 'L’**église Saint-Pierre-Saint-Paul**, dans le Haut-Pays : autour des vieilles pierres, ce sont les joints abîmés et les bois mouillés qui ouvrent la voie aux fourmis.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saints_Pierre_Paul_-_Villeneuve-le-Roi_(FR94)_-_2022-06-05_-_3.jpg'),
      },
      {
        nom: 'Le menhir de la Pierre-Fitte, dans le parc de la Mairie',
        texte: 'Wikipédia place le **menhir dit de la Pierre-Fitte**, classé lui aussi, dans le **parc de la Mairie** ; sa présence témoigne d’une occupation humaine dès le néolithique. Soulevez une pierre plate dans une plate-bande : galeries, larves blanches et ouvrières affolées apparaissent sans doute. Dans un parc public, nous n’y touchons pas ; chez vous, une dalle collée au mur de la maison mérite d’être déplacée.',
        photo: photoVille('villeneuve-le-roi', 'menhir.jpg', 'Le menhir de la Pierre-Fitte à Villeneuve-le-Roi', 'Le **menhir de la Pierre-Fitte**, dans le parc de la Mairie : sur une pelouse comme au jardin, une pierre posée au sol peut couvrir une fourmilière.', 'Erwmat', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Menhir_de_La_Pierreffite_%C3%A0_Villeneuve-le-Roi.JPG'),
      },
      {
        nom: 'La Seine au quai de halage, en contrebas du coteau',
        texte: 'Au pied de la pente, la ville rejoint la **Seine**. Wikipédia évoque une longue promenade de berge en cours de requalification paysagère. Sur une berge, l’herbe et la terre meuble forment un domaine de plein air où les colonies travaillent sans gêner personne. Pour les maisons du bas de la ville, la vraie question est ailleurs. Un sous-sol qui reste humide, une lame de parquet posée sur un vide sanitaire mal ventilé, une porte de garage dont le bas pourrit : c’est le bois détrempé, pas la rivière, qui peut inviter la charpentière.',
        photo: photoVille('villeneuve-le-roi', 'quai-halage.jpg', 'La Seine près du quai de halage à Villeneuve-le-Roi', 'La **Seine** au quai de halage : sur la berge, les fourmis restent dehors ; dans les maisons voisines, surveillez plutôt les bois qui prennent l’humidité.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fleuve_Seine_pr%C3%A8s_Quai_Halage_-_Villeneuve-le-Roi_(FR94)_-_2022-06-04_-_1.jpg'),
      },
      {
        nom: 'Gare de Villeneuve-le-Roi : moellons, brique et RER C',
        texte: 'La **gare de Villeneuve-le-Roi** dessert la ligne C du RER, et la voie ferrée de Paris à Bordeaux traverse la commune (Wikipédia). Sur la photo, le haut de la façade associe moellons et brique. Le long des rails, les talus forment une bande verte continue où les fourmis de plein air prospèrent. Les jardins qui bordent ces talus voient parfois arriver des pistes par la clôture : nous regardons alors le pied du mur de la maison et la terrasse, jamais l’emprise ferroviaire.',
        photo: photoVille('villeneuve-le-roi', 'gare-rer-c-facade.jpg', 'Le haut de la façade en moellons et brique de la gare de Villeneuve-le-Roi', 'La **gare du RER C** : le long des voies, les talus abritent des fourmilières qui ne regardent les jardins voisins que si une porte reste ouverte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Villeneuve_Roi_-_Villeneuve-le-Roi_(FR94)_-_2022-06-04_-_1.jpg'),
      },
      {
        nom: 'Castel Joli, une villa de brique sous un grand arbre',
        texte: 'Brique et pierre, et tout près un grand arbre : la **villa Castel Joli** illustre l’habitat individuel ancien de la commune. Pour un exterminateur, une branche qui frôle une façade est un accès à part entière, au même titre qu’une fissure. L’université de Californie conseille d’écarter la végétation et le paillage des murs, car les ouvrières s’en servent comme passerelle vers une fenêtre de l’étage ou une gouttière.',
        photo: photoVille('villeneuve-le-roi', 'castel-joli.jpg', 'La villa Castel Joli en brique et pierre sous un grand arbre à Villeneuve-le-Roi', 'La **villa Castel Joli** : quand le feuillage touche la façade, les fourmis disposent d’un pont direct jusqu’aux ouvertures de l’étage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Castel_Joli_-_Villeneuve-le-Roi_(FR94)_-_2022-06-05_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Villeneuve-le-Roi : quelle fourmi traverse votre cuisine ?',
    intro: 'Taille, couleur, lieu de passage : trois indices suffisent en général à séparer les quatre fourmis que l’on croise en Île-de-France. Posez une règle ou une pièce à côté de l’insecte, prenez la photo, puis une seconde de la piste entière. Avec ces deux images, nous savons s’il faut chercher le nid sous la pelouse, dans une cloison chauffée ou dans un bois abîmé.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Trois à cinq millimètres, une robe brun sombre : l’ouvrière passe inaperçue jusqu’à ce qu’elle vienne en cortège. Derrière elle, une société de **5 000 à 15 000** membres selon les mois, autour d’une reine qui vit une vingtaine d’années ; en élevage, l’une d’elles a atteint **28 ans et 8 mois**. Le nid se cache dans la terre du potager, sous une pierre plate ou contre un muret. Au printemps, c’est typiquement elle qui monte d’une pelouse vers une terrasse, attirée par une miette ou un pot de confiture ouvert.',
        photo: { ...PH_LASIUS, legende: 'Lasius niger, la **fourmi noire des jardins** : dans un jardin villeneuvois, elle peut un jour découvrir le chemin du placard à sucre.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Couleur de paille, longue de **1,5 à 2,5 mm**, la pharaon ne met jamais le nez dehors : elle passe l’année entière dans des **bâtiments chauffés**, immeubles, hôpitaux ou résidences, et se faufile par les gaines et les doublages. Une copropriété ou une résidence collective peut l’héberger, même dans une commune de maisons. Petites fourmis claires actives en janvier le long d’un carrelage : photographiez-les, ne les arrosez pas.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : pâle et minuscule, elle ne quitte pas les bâtiments chauffés et ne se traite jamais au spray.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Elle se remarque de loin : l’ouvrière fait **7 à 15 mm** et la reine frôle les **19 mm**. Son nom trompe, car elle ne mange pas le bois ; elle y aménage ses chambres, et seulement dans un bois **mouillé ou abîmé**. Les sexués s’envolent de **mai à juin** surtout, quelquefois jusqu’en août. Un dépôt de poussière de bois sous un appui ou une poutre doit faire réagir.',
        photo: { ...PH_CAMPONOTUS, legende: 'Camponotus ligniperda : quand elle s’installe dans une boiserie villeneuvoise, c’est que l’eau y est entrée avant elle.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Brun foncé, très menue, cette fourmi vit sous l’**herbe**, sous les **dalles** et dans les interstices des **pavés**. Les monticules de sable fin qu’elle repousse entre deux pierres d’allée la trahissent. Elle ne détruit rien ; on s’en occupe le jour où la terrasse qui l’abrite touche une porte-fenêtre mal jointe.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium : allées, pavés et dallages des pavillons lui conviennent ; elle n’inquiète qu’au voisinage d’un seuil disjoint.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Villeneuve-le-Roi : un village agricole devenu ville de lotissements',
    paras: [
      'L’histoire de la commune explique ses jardins. Au XIIe siècle, rapporte Wikipédia, des moines défricheurs s’installent sur un site très boisé et fondent un village, Villa Nova ; la vigne y occupe longtemps les serfs. Le menhir et un hameau gaulois mis au jour en 1860 rappellent une présence humaine bien antérieure. Le **Haut-Pays** porte encore la trace de ce passé rural. Aujourd’hui, potagers et pelouses abritent des fourmis de jardin, ce qui ne pose aucun problème tant qu’elles restent dehors.',
      'La fin du XIXe siècle change tout : la commune cherche à attirer les Parisiens, et le **lotissement du parc de la Faisanderie**, sur 102 hectares, démarre dès 1898. Le kiosque de la place Amédée-Soupault accueillait alors des concerts le dimanche, à la belle saison, pour séduire les acheteurs de terrains. Ces maisons ont aujourd’hui plus de cent ans pour les premières ; leurs seuils de pierre, leurs appuis de fenêtre et leurs planchers ont eu le temps de vieillir, et chaque raccord mal fait est un passage potentiel pour une colonne d’ouvrières.',
      'Plus bas, près du fleuve, Wikipédia décrit un secteur de **8 hectares** longtemps à l’abandon, transformé entre 2008 et 2012 : pavillons, copropriétés, une crèche et une résidence pour seniors y ont été construits. D’autres projets doivent suivre le long de la Seine, avec la mise en valeur des anciennes **darses** des chantiers, redevenues sauvages et peuplées d’oiseaux nicheurs, à côté de la cité Paul Bert, concernée par un programme de rénovation urbaine. Un bâtiment récent n’est pas à l’abri : gaines techniques, passages de tuyaux et joints de baies neuves offrent eux aussi des fentes.',
      'La ville est traversée par la D136, qui longe les pistes de l’aéroport, et par la D5, la D266 et la D249, ces deux dernières rejoignant Ablon-sur-Seine. Elle a obtenu deux fleurs au concours des villes et villages fleuris : massifs, jardinières et pelouses font partie du décor. Pour comprendre comment une fourmilière s’organise et pourquoi la reine en est le cœur, lisez notre dossier [comment vit et se reproduit une fourmilière](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Villeneuve-le-Roi (94290) : de la photo au contrôle, quatre temps',
    etapes: [
      { t: 'Tout commence par une image', x: 'Un cliché net d’une ouvrière (une pièce de monnaie à côté donne l’échelle) et un autre de la colonne suffisent, par WhatsApp ou au **07 68 07 72 19**. Sur cette base, l’espèce se reconnaît en général et le tarif vous est donné avant tout trajet. Appartement : **dès 120 € TTC**. Pavillon et jardin, boutique, immeuble : devis offert ([la grille](/tarifs/fourmis)).' },
      { t: 'À rebours de la colonne', x: 'Chez vous, le technicien part du point où les fourmis se montrent et remonte leur itinéraire : bas de porte-fenêtre, interstice derrière une plinthe, gaine électrique, cadre de soupirail. Au jardin, il retourne les pots, inspecte la terrasse, les bordures et le soubassement de la maison.' },
      { t: 'Un appât que la colonie partage', x: 'Le **gel appât professionnel**, retenu en fonction de l’espèce, se dépose en gouttelettes le long du chemin. Chaque ouvrière qui y goûte en rapporte au nid et le distribue aux larves comme à la reine : l’élimination de la colonie passe par ce partage. Si la fourmilière se laisse atteindre (dalle, poutre, jardinière), notre technicien **Certibiocide** y ajoute un traitement localisé.' },
      { t: 'Colmater, revenir, garantir', x: 'Quand l’appât a fait son chemin, les accès trouvés sont bouchés, ou notés si leur réparation vous revient. On observe en général un recul sous **48 h**, mais l’extinction complète du nid peut prendre des semaines. Nous repassons contrôler (second passage si besoin) ; le traitement est garanti **un an**, avec attestation sur demande pour votre bailleur, votre syndic ou un inspecteur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Villeneuve-le-Roi (94290) : cinq appels types',
    cas: [
      { t: 'Une terrasse dallée qui mène les fourmis au salon', x: 'Dans un pavillon, des fourmis brunes minuscules émergent des joints du dallage et se glissent sous la baie vitrée. Traitement au gel sur leur trajet, seuil refait, et conseil de regarnir les joints contre la façade.' },
      { t: 'De la sciure sous la fenêtre d’une maison ancienne', x: 'Grosses fourmis noires, poussière de bois sous un appui : le tableau d’une charpentière. Le technicien traite les galeries et cherche ce qui mouille le bois (gouttière, descente fuyarde, remontée par le mur), sans quoi d’autres reines viendraient s’y installer.' },
      { t: 'Des fourmis pâles dans une copropriété récente', x: 'Une résidente voit de minuscules fourmis jaunes au troisième étage, même en hiver : le profil évoque la pharaon. Pas de spray : un traitement au gel seulement, et une note pour le syndic, car les logements voisins doivent être visités dans la même période.' },
      { t: 'Une boulangerie ou un restaurant de la commune', x: 'Une file dans un fournil, sous une vitrine ou au fond d’une réserve. Nous venons hors des heures d’ouverture, en voiture sans inscription si vous le souhaitez, posons les appâts à l’écart de toute marchandise et laissons un justificatif utile en cas de contrôle (règlement (CE) 852/2004).' },
      { t: 'Des fourmis ailées qui jaillissent d’un plancher au printemps', x: 'Une nuée sort d’une lame de parquet ou d’une plinthe un après-midi chaud. C’est le signe que la colonie vit dans la maison, et non au jardin. Nous localisons le nid, appliquons le traitement, puis vérifions l’humidité du plancher.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Villeneuve-le-Roi : qui finance le traitement, de la maison individuelle à la copropriété ?',
    paras: [
      'Dans une ville de pavillons, la situation type est simple : celui qui possède et habite la maison paie l’intervention, jardin compris. Gardez notre attestation (espèce, pièces, extérieurs traités) : elle sert si les fourmis reviennent ou si vous vendez.',
      'Côté location, service-public.fr rappelle que la loi de 1989 (article 6) impose au bailleur un logement **décent**, sans animaux nuisibles. Si la colonie était déjà là quand vous êtes arrivé, ou si un défaut du bâtiment la nourrit (seuil disjoint, bois pourri, fissure), c’est à lui d’agir : prévenez-le par courrier, photos datées jointes. Une invasion survenue ensuite, dans un logement bien tenu, reste plutôt pour l’occupant.',
      'En copropriété comme en résidence, une piste issue des parties communes concerne le **syndic** ou le **bailleur**, et le traitement de ces parties figure parmi les charges récupérables. Tous les cas de figure sont passés en revue dans notre article [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement anti-fourmis pour un appartement à Villeneuve-le-Roi ?', a: 'Pour un appartement, comptez **120 € TTC** au minimum. Maison avec terrain, boutique ou immeuble : le devis est gratuit et se fait sur photos ([tarifs détaillés](/tarifs/fourmis)).' },
    { q: 'Ma maison du Haut-Pays a des murs de pierre et des poutres anciennes : faut-il craindre les fourmis ?', a: 'Pas si le bâti est sain. La charpentière ne s’attaque qu’au bois humide ou déjà dégradé. Surveillez les linteaux sous une gouttière, les pieds de poteau et les planchers de rez-de-chaussée. Un petit tas de sciure claire est l’indice à nous signaler.' },
    { q: 'Notre pavillon fait partie de l’ancien lotissement de la Faisanderie : par où entrent les fourmis ?', a: 'Sur des maisons de cet âge, on retrouve les mêmes faiblesses : pierre de seuil érodée, mortier de façade qui se creuse, soupirail sans grille, tuyau passé dans le mur sans finition. Le technicien remonte la file jusqu’à l’une de ces brèches, applique le traitement au gel, puis la referme.' },
    { q: 'J’habite en bas de la ville, près de la Seine : le fleuve attire-t-il les fourmis ?', a: 'L’eau courante n’attire pas les fourmis. Sur les berges vivent des fourmilières qui ne quittent pas l’herbe. Ce qui peut changer la donne chez vous, c’est un sous-sol humide ou une boiserie qui pourrit : la charpentière peut s’y installer sans qu’aucune rivière soit en cause.' },
    { q: 'Mon jardin borde le talus de la voie ferrée : dois-je m’occuper des fourmis du talus ?', a: 'Inutile. Selon l’université du Kentucky, ces insectes ameublissent le sol et décomposent les débris végétaux ; une intervention ne se justifie qu’en cas d’intrusion ou de dégât. Nous agissons sur leur passage côté maison, pas sur l’emprise ferroviaire.' },
    { q: 'Des fourmis montent sur mes tomates et mes rosiers au potager : est-ce grave ?', a: 'En général non. Elles patrouillent sur les plantes à la recherche de sucre et repartent au nid. Le traitement anti-fourmis ne se justifie qu’à partir du moment où une piste gagne la cuisine, la véranda ou un abri où vous stockez des aliments.' },
    { q: 'Mon commerce donne sur la place Amédée-Soupault : venez-vous après la fermeture ?', a: 'Oui : à l’aube, le soir rideau tiré ou pendant votre jour de repos. Le règlement (CE) 852/2004 impose à tout exploitant alimentaire de tenir les nuisibles à distance ; nos appâts restent éloignés des produits et une attestation rejoint votre registre.' },
    { q: 'Nous venons d’emménager dans une copropriété neuve du bas de la ville et des fourmis apparaissent : est-ce normal ?', a: 'Cela arrive : la terre remuée par le chantier et les espaces verts jeunes déplacent des colonies, qui explorent les nouvelles façades. Nous traitons au gel, repérons les fentes laissées par les travaux et vous aidons à les signaler au syndic si un défaut de finition est en cause.' },
    { q: 'Mon abri de jardin en bois est envahi de grosses fourmis noires : que faire ?', a: 'Regardez si une planche est molle ou noircie au contact du sol : c’est le terrain de la charpentière. Nous traitons les galeries, puis vous conseillons de changer la pièce abîmée et d’isoler l’abri de la terre humide.' },
    { q: 'Des fourmis volantes sortent de ma plinthe en mai : la colonie est-elle chez moi ?', a: 'Si les ailées surgissent d’un mur, d’un plancher ou d’une plinthe, oui, le nid se trouve dans le bâtiment. Ne les aspergez pas et envoyez une photo. Notre article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) aide à faire la différence avec des ailées entrées par une fenêtre ouverte.' },
    { q: 'Une bombe insecticide peut-elle suffire ?', a: 'Non : d’après l’université de Californie, le jet abat les ouvrières qu’il touche et laisse le nid intact, reine comprise. Quant aux diffuseurs automatiques, leur brouillard n’atteint pas les insectes cachés, d’après l’université du Kentucky. Enfin, le produit déposé repousse les fourmis qui auraient emporté le gel.' },
    { q: 'Au bout de combien de jours ne verrai-je plus de fourmis ?', a: 'Un premier recul se voit en général sous **48 h**. Selon l’université de Californie, il faut cinq à dix jours pour une baisse nette et plusieurs semaines pour venir à bout de la colonie. Des fourmis rassemblées autour des gouttes au début ? Elles se servent : c’est ce qu’on attend.' },
    { q: 'Que faire, et ne pas faire, une fois le gel posé ?', a: 'Laissez les gouttes en place : pas d’éponge, pas de serpillière, pas de spray dessus. Rangez le sucre, le miel, les fruits mûrs et les croquettes dans des boîtes fermées, pour que l’appât reste la première nourriture à portée des ouvrières.' },
    { q: 'Le gel est-il compatible avec un jeune enfant, un chien ou un chat ?', a: 'Les quantités sont infimes et posées hors de portée : fentes, arrière d’appareils, coins de placard. Prévenez-nous à la prise de rendez-vous qu’un bébé ou un animal vit sous votre toit ; les points de pose sont choisis en conséquence et vous sont montrés à la fin de la visite.' },
    { q: 'Et si les fourmis reviennent l’été suivant ?', a: 'Ce n’est pas exclu, si une autre colonie se fraie un passage. Pendant **un an**, la garantie joue pour l’espèce traitée : nous revenons constater, chercher le passage et compléter le traitement. Appelez-nous dès les premières fourmis, sans rien pulvériser en attendant.' },
    { q: 'Faut-il boucher tout de suite la fente par laquelle elles arrivent ?', a: 'Attendez notre visite : privées de leur porte, les ouvrières en ouvriraient une autre, introuvable. L’appât doit d’abord circuler. Après seulement, nous calfeutrons seuils, menuiseries, traversées de canalisations et gaines, selon la méthode de l’université du Kentucky.' },
    { q: 'Une invasion un dimanche soir dans la cuisine : venez-vous en urgence à Villeneuve-le-Roi ?', a: 'Oui, notre planning couvre toute la semaine, y compris le soir. Cuisine professionnelle, crèche, chambre d’un nourrisson : ces demandes sont traitées d’abord. Envoyez une image sur WhatsApp ou composez le **07 68 07 72 19**, nous vous rappelons avec un horaire.' },
    { q: 'Des fourmis dans l’école de mon enfant : qui intervient et quand ?', a: 'La demande vient de la commune ou de la direction de l’établissement. Nous passons sans enfants (vacances, mercredi, fin de journée), sans aucune pulvérisation, avec un gel placé dans des fentes hors d’atteinte, puis remettons un rapport.' },
    { q: 'Travaillez-vous aussi autour de Villeneuve-le-Roi ?', a: 'Oui : [Orly](/fourmis/orly) et [Villeneuve-Saint-Georges](/fourmis/villeneuve-saint-georges), que Wikipédia cite comme ses voisines, ainsi qu’[Ablon-sur-Seine](/fourmis/ablon-sur-seine), commune limitrophe reliée par la D266 et la D249.' },
    { q: 'Comment recevoir un prix pour des fourmis à Villeneuve-le-Roi ?', a: 'Deux images (la fourmi, son chemin) sur WhatsApp, ou un appel au **07 68 07 72 19** : en retour, l’espèce probable, l’étendue estimée de l’infestation et un devis écrit, sans engagement.' },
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
      titre: 'Se débarrasser des fourmis à Villeneuve-le-Roi (94290) : sept repères avant d’agir',
      points: [
        '**Tarif** : appartement dès 120 € TTC ; pavillon, terrain, boutique ou immeuble sur devis gratuit ([grille](/tarifs/fourmis)).',
        '**Quatre suspectes** : la noire des potagers, la pharaon des logements chauffés, la charpentière des bois mouillés, la petite fourmi des allées dallées.',
        '**Remonter la colonne** jusqu’à sa porte d’entrée, puis seulement traiter.',
        '**Viser la reine** : le gel appât rapporté au nid permet l’élimination de la colonie.',
        '**Ranger le spray** : il tue les porteuses et laisse le nid intact.',
        '**Garantie d’un an** et attestation fournie sur demande.',
        '**Tous les jours**, soirées comprises, depuis notre base de Saint-Maurice.',
      ],
    },
    barometre: 'Tailles, effectifs des colonies, longévité des reines, vitesse d’action des appâts : chaque donnée de cette page renvoie à une université ou à l’encyclopédie, voir la liste en pied de page. Une piste autour de l’évier ? Les premiers gestes figurent dans notre guide [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    interventionNote: 'Un doute sur l’insecte ? Essayez notre [outil d’identification](/identifier-nuisible), consultez [les fiches espèces de fourmis](/fourmis) ou lisez la présentation complète de [notre traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'À Villeneuve-le-Roi, nos méthodes de traitement contre les fourmis',
      intro: 'Pavillon du coteau, maison de village du Haut-Pays, copropriété neuve près de la Seine, commerce de bouche : chaque lieu a sa fourmi, donc sa méthode.',
      items: [
        { t: 'Un gel choisi pour la colonie', x: 'Selon l’espèce et la saison, une fourmilière recherche du sucre ou des protéines. Le technicien choisit la formule en conséquence et la dépose en gouttes sur la piste ; de jabot en jabot, elle atteint le couvain et la reine.' },
        { t: 'Le nid visé directement', x: 'Une fourmilière logée sous une pierre, dans un bac à fleurs ou dans une poutre est traitée sur place par notre technicien **Certibiocide**, en complément du gel. Chez la charpentière, le traitement est injecté au cœur des galeries.' },
        { t: 'Entrées closes', x: 'La colonne une fois remontée, son accès est fermé : seuil, coulisse de baie, percement de canalisation, boîtier électrique. L’université du Kentucky préconise exactement cet enchaînement.' },
        { t: 'Le bois au sec, les massifs à distance', x: 'Nous vous signalons les gouttières fuyardes, les bois en contact avec la terre et les plantes collées à la façade. L’université de Californie recommande de garder un espace dégagé au pied des murs.' },
        { t: 'Ce que nous n’utilisons pas', x: 'Ni bombe sur la file pendant que le gel agit, ni diffuseur fumigène : ces produits donnent l’illusion d’un résultat, alors que la reine continue de pondre.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Villeneuve-le-Roi : six bonnes raisons d’appeler notre société de désinsectisation',
      items: [
        { t: 'Le tarif avant la visite', x: 'Appartement dès 120 € TTC ; maison, local ou résidence : devis écrit offert.' },
        { t: 'L’espèce identifiée', x: 'Un appât mal adapté reste intact : nous nommons la fourmi avant de choisir le produit.' },
        { t: 'La reine pour cible', x: 'Tuer les ouvrières visibles ne sert à rien si la pondeuse survit.' },
        { t: 'Des produits professionnels encadrés', x: 'Techniciens certifiés Certibiocide, doses minimes, emplacements hors de portée.' },
        { t: 'Un œil sur la maison', x: 'Nous montrons les seuils, joints et bois à reprendre pour fermer la route aux fourmis.' },
        { t: 'Un suivi assuré', x: 'Nos techniciens reviennent contrôler, du Haut-Pays aux quais de Seine.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Villeneuve-le-Roi : bons gestes et faux pas en attendant le technicien',
      faire: [
        'Mettre **sucre, miel, biscuits et céréales** sous couvercle.',
        'Ramasser la **gamelle du chien ou du chat** après chaque repas.',
        'Observer où la **file** entre et où elle disparaît.',
        'Photographier une fourmi avec une **pièce** pour l’échelle.',
        'Noter toute **sciure** ou toute **fourmi ailée** aperçue.',
      ],
      eviter: [
        'Vaporiser un **insecticide** du commerce sur la piste.',
        'Déclencher un **fumigène** dans la pièce.',
        'Nettoyer la piste à la **Javel** ou au vinaigre.',
        'Multiplier les **boîtes-appâts** achetées en grande surface.',
        'Reboucher la **fente** d’arrivée avant notre venue.',
      ],
      note: 'Des ailées surgies d’une plinthe ou d’un parquet ? Lisez [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) : vous saurez si la colonie habite vos murs.',
    },
    tarifsIntro: 'À Villeneuve-le-Roi, trois éléments fixent le prix du traitement anti-fourmis : l’espèce en cause, la surface concernée et les abords à couvrir (terrasse, jardin, cour, abri). Le chiffrage se fait sur photos, sans visite.',
    garantie: {
      titre: 'Villeneuve-le-Roi : la garantie d’un an si les fourmis reviennent',
      paras: [
        'Un retour s’explique en général par l’une de ces raisons : une colonie du jardin voisin qui trouve une autre fente, une poutre toujours humide qui attire une nouvelle charpentière, ou un spray utilisé trop vite, qui a supprimé en chemin les ouvrières chargées d’appât.',
        'Durant **un an**, toute réapparition de l’espèce traitée dans les pièces couvertes nous fait revenir : vérification, puis nouveau traitement. Quand la source se trouve dans les parties communes ou chez un voisin, le rapport laissé à l’issue de la visite appuie votre démarche auprès du syndic ou du bailleur.',
      ],
    },
    pros: {
      titre: 'Commerces, écoles, résidences de Villeneuve-le-Roi : la lutte contre les fourmis chez les professionnels',
      intro: 'Restaurants et boulangeries de la commune, établissements scolaires, résidences pour seniors ou copropriétés du bas de la ville : chaque intervention donne lieu à un rapport écrit.',
      items: [
        { t: 'Métiers de bouche', x: 'Intervention boutique fermée, gel placé à l’écart des produits, justificatif pour l’inspection sanitaire (règlement (CE) 852/2004).' },
        { t: 'Établissements scolaires', x: 'Passage en l’absence des élèves, points de pose hors d’atteinte, rapport adressé à la direction ou à la mairie.' },
        { t: 'Résidences et copropriétés', x: 'Visite des logements signalés, puis des circulations et des locaux techniques, pour ne laisser aucun foyer non traité.' },
        { t: 'Garages et entreprises', x: 'Bureaux, salle de pause, stock : l’espèce est identifiée, puis le gel est posé discrètement, hors des horaires de travail.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement des fourmis à Villeneuve-le-Roi : garder la maison fermée',
      items: [
        { t: 'Refaire les joints', x: 'Seuil fendu, tour de tuyau, plinthe décollée : un mastic suffit à fermer la route.' },
        { t: 'Dégager le pied des murs', x: 'Écartez paillis, pots et grimpantes de la façade, et taillez la branche qui touche le toit.' },
        { t: 'Garder le bois sec', x: 'Gouttière réparée, abri de jardin surélevé, pièce humide aérée : la charpentière perd ses raisons de venir.' },
        { t: 'Ne rien laisser à portée', x: 'Plan de travail essuyé le soir, fruits couverts, poubelle fermée.' },
        { t: 'Guetter le printemps', x: 'Dès les premiers jours doux, jetez un œil aux seuils, à la terrasse et au bas des baies.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Villeneuve-le-Roi (94290) : notre société de désinsectisation répond chaque jour',
      paras: [
        'Cuisine de restaurant envahie avant une inspection, chambre de bébé traversée par une file, essaim d’ailées sorti d’un plancher : ces **urgences** sont placées avant les autres demandes, y compris le soir et le week-end.',
        'Une photo sur WhatsApp ou un appel au **07 68 07 72 19**, et nous revenons vers vous avec un tarif et une heure de passage. Notre **exterminateur** part de Saint-Maurice équipé des gels qui conviennent aux quatre espèces décrites plus haut.',
      ],
    },
    mairieNote: 'Dans une résidence de Villeneuve-le-Roi, des fourmis issues des caves, des gaines techniques ou des couloirs doivent d’abord être signalées au syndic ou au bailleur, par courrier. En l’absence de réaction, et si la salubrité de l’immeuble se dégrade, les services municipaux peuvent être prévenus.',
  },
}

export default fiche
