// Fourmis à Saint-Mandé : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/saint-mande.txt (Wikipédia).
// Voisines : Vincennes, Montreuil, Paris 12e et 20e, bois de Vincennes (section « Communes limitrophes » du dossier).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94067', 'Saint-Mandé')
const WIKI_VILLE = wiki('Saint-Mandé', 'superficie, communes limitrophes, bois de Vincennes et lac, logement en 2022, voies et transports, climat, hôpital Bégin, IGN et Météo-France, patrimoine')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Saint-Mandé tient sur moins d’un kilomètre carré, presque entièrement en appartements, adossée au bois de Vincennes. Les fourmis y arrivent par deux voies : depuis la terre des squares, des haies et de la lisière boisée, ou depuis l’intérieur même des immeubles chauffés. Avant de poser le moindre appât, nous établissons laquelle des deux vous concerne.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Mandé (94160) : fourmis d’immeuble et fourmis du dehors sur 0,91 km²',
    paras: [
      'Avec **21 071 habitants** sur **0,91 km²**, Saint-Mandé compte **23 283 habitants au km²** d’après les données Insee publiées par geo.api.gouv.fr. Selon Wikipédia, seules quatre communes franciliennes sont moins étendues : Paris lui a pris le Bel-Air au XIXe siècle, puis le **bois de Vincennes** en 1929. Le bois et le **lac de Saint-Mandé** restent juste à sa limite. En 2022, les appartements représentaient **95,7 %** des logements, les maisons individuelles **2,8 %**.',
      'Ce tissu d’immeubles mitoyens décide du trajet des fourmis. Une colonie logée dans un square ou un bac de cour envoie ses ouvrières vers les rez-de-chaussée, en longeant les façades. Une colonie installée dans un bâtiment chauffé circule dans les gaines, les cloisons et le long des colonnes d’eau, d’un palier à l’autre. Les fourmis du plan de travail ne sont qu’une avant-garde ; la reine pond hors de vue. Notre **société de désinsectisation** part donc de deux questions : d’où arrivent-elles, et à quelle espèce appartiennent-elles ?',
      'Le bois de Vincennes sépare Saint-Mandé de notre base de **Saint-Maurice** : nous intervenons dans la commune tous les jours, en soirée et le dimanche compris. Sur place, nous prenons aussi en charge les [cafards](/cafards/saint-mande), les [punaises de lit](/punaises-de-lit/saint-mande), les [acariens](/acariens/saint-mande), les [anthrènes](/anthrenes/saint-mande), les [chenilles processionnaires](/chenilles-processionnaires/saint-mande) et les rongeurs ([dératisation à Saint-Mandé](/deratisation/saint-mande)).',
    ],
  },
  chiffres: [
    { valeur: '23 283 hab/km²', texte: 'à Saint-Mandé selon l’Insee : sur une surface aussi réduite, chaque immeuble s’appuie sur le suivant, et une piste de fourmis gagne le logement d’à côté par un mur commun ou une gaine partagée.', source: GEO },
    { valeur: '95,7 %', texte: 'des logements saint-mandéens étaient des appartements en 2022 (Wikipédia). La vraie question n’est donc pas « jardin ou maison », mais « fourmi venue du dehors ou fourmi installée dans l’immeuble ».', source: WIKI_VILLE },
    { valeur: '28 ans et 8 mois', texte: 'le record de longévité, en laboratoire, d’une reine de fourmi noire des jardins ; dans la nature, elle vit une vingtaine d’années. Une colonie dont la reine survit reforme ses ouvrières, d’où notre appât conçu pour remonter jusqu’à elle.', source: WIKI_LASIUS },
    { valeur: '7 à 15 mm', texte: 'pour une ouvrière de fourmi charpentière. Une fourmi de cette taille autour d’une fenêtre en bois ou d’un parquet ancien indique un bois humide ou abîmé quelque part, et pas une simple visite.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Saint-Mandé : de la lisière du bois aux parvis pavés, cinq lieux examinés',
    intro: 'Une commune aussi petite n’a pas de grands espaces verts à elle, plutôt une mosaïque : lisière boisée, squares de poche, cours dallées, haies, jardinières de balcon, grands établissements. D’après Wikipédia, deux axes la structurent, l’**avenue du Général-de-Gaulle** du nord au sud et l’**avenue de Paris** d’est en ouest, tandis que la **chaussée de l’Étang** longe le bois au niveau du lac. Voici cinq lieux photographiés et ce que chacun nous apprend sur les fourmis.',
    zones: [
      {
        nom: 'La lisière du bois de Vincennes, près du lac',
        texte: 'Le **lac de Saint-Mandé** et ses allées de terre appartiennent au bois de Vincennes, territoire parisien, en limite immédiate de la commune. Feuilles mortes, souches, sol ombragé : la forêt abrite ses propres colonies, sans conséquence aussi longtemps qu’elles restent sous les arbres. Pour les immeubles qui font face au bois, le point sensible est le premier mètre : pied de façade, soupirail, porte de cave, local à vélos. Si des fourmis noires suivent cette ligne jusqu’à une loge ou une cuisine de rez-de-chaussée, c’est à cet endroit que nous posons l’appât.',
        photo: photoVille('saint-mande', 'route-du-lac-bois.jpg', 'Allée de terre sous de grands arbres du bois de Vincennes, à proximité du lac de Saint-Mandé', 'Une **allée du bois près du lac** : ici, les fourmis sont chez elles, et elles ne deviennent notre affaire qu’en franchissant le seuil d’un immeuble.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_Lac_Saint_Mand%C3%A9_-_Paris_XII_(FR75)_-_2021-01-22_-_6.jpg'),
      },
      {
        nom: 'Le square des Catalpas, au milieu des immeubles',
        texte: 'Au **square des Catalpas**, une allée rouge contourne une pelouse plantée de jeunes arbres, le tout cerné d’immeubles et fermé par une **bordure en bois**. Ce type de petit square peut abriter des colonies de fourmis noires des jardins, à quelques mètres des halls. Deux points à surveiller : les ouvrières qui traversent l’allée vers une façade, et le bois des bordures, qui peut pourrir au contact d’une terre humide et devenir un site possible pour la charpentière.',
        photo: photoVille('saint-mande', 'square-des-catalpas.jpg', 'Allée rouge, pelouse, jeunes arbres et bordure en bois du square des Catalpas, au pied d’immeubles de Saint-Mandé', 'Le **square des Catalpas** : une colonie de fourmis noires peut y nicher tout près des halls, et une bordure en bois qui pourrit attire la charpentière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Catalpas_-_Saint-Mand%C3%A9_(FR94)_-_2021-05-26_-_1.jpg'),
      },
      {
        nom: 'Le square Pierre-Grach : pavés, bancs et façade de pierre',
        texte: 'Le **square Pierre-Grach** prend la forme d’un parvis pavé, avec des bancs et des conifères taillés devant une façade de pierre. Les joints des pavés et le lit de sable sur lequel ils reposent conviennent à la petite fourmi des gazons, brun foncé, qui y creuse ses galeries et rejette en surface de minuscules tas de sable. Même décor dans les cours pavées des immeubles anciens. Une colonie qui reste dehors se gère au balai ; celle qui trouve la fissure d’un seuil de rez-de-chaussée se traite à l’appât, posé juste devant ce seuil.',
        photo: photoVille('saint-mande', 'square-pierre-grach.jpg', 'Parvis pavé avec bancs et conifères taillés devant une façade en pierre, square Pierre-Grach à Saint-Mandé', 'Le **square Pierre-Grach** : sous des pavés posés sur sable, la fourmi des gazons creuse ses galeries et se trahit par de petits cônes de sable.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Pierre_Grach_-_Saint-Mand%C3%A9_(FR94)_-_2025-06-23_-_1.jpg'),
      },
      {
        nom: 'Le jardin Alexandra-David-Néel : dalles et haies taillées',
        texte: 'Au **jardin Alexandra-David-Néel**, une allée dallée file entre des haies taillées. Le pied d’une haie dense garde la terre ombragée, fraîche et à l’abri du piétinement ; les dalles posées sur sable laissent des joints où une colonie peut s’installer juste en dessous. Le conseil de l’université de Californie s’applique tel quel : ne laissez ni haie, ni paillage, ni bac planté toucher la façade, car la végétation sert de passerelle jusqu’aux fenêtres basses.',
        photo: photoVille('saint-mande', 'jardin-alexandra-david-neel.jpg', 'Allée dallée bordée de haies taillées dans le jardin Alexandra-David-Néel à Saint-Mandé', 'Le **jardin Alexandra-David-Néel** : pied de haie et joints de dalles, deux abris pour les colonies, à garder à distance des murs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Alexandra_David_N%C3%A9el_-_Saint-Mand%C3%A9_(FR94)_-_2021-01-23_-_1.jpg'),
      },
      {
        nom: 'L’avenue de Paris et l’hôpital Bégin : un grand bâtiment chauffé',
        texte: 'D’après Wikipédia, l’**hôpital Bégin** a été construit entre 1855 et 1858 au 69, avenue de Paris, et une partie du site accueille depuis 2021 des logements sociaux, 120 au total. La commune héberge aussi les sièges de l’**IGN** et de **Météo-France**. Hôpitaux, logements collectifs, bureaux chauffés en permanence : c’est dans ce type de bâtiment qu’il faut savoir reconnaître la fourmi pharaon. Minuscule, blonde, active en plein hiver, elle n’arrive pas du bois : elle vit dans les murs.',
        photo: photoVille('saint-mande', 'hopital-begin.jpg', 'Façade à dôme de l’hôpital Bégin vue à travers une grille et des arbres, avenue de Paris à Saint-Mandé', 'L’**hôpital Bégin**, avenue de Paris : dans un grand bâtiment chauffé, la fourmi à savoir reconnaître est la pharaon, blonde et minuscule.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4pital_B%C3%A9gin_-_Saint-Mand%C3%A9_(FR94)_-_2021-12-02_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Saint-Mandé : les 4 espèces à reconnaître avant tout traitement',
    intro: 'Dehors ou dedans, tout part de l’espèce. Nid, nourriture préférée, point faible : rien n’est commun entre ces quatre fourmis, et le gel qui séduit la première ne tente pas forcément la deuxième. Une pièce de monnaie à côté de l’insecte, un cliché net, et la comparaison se fait en un coup d’œil.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Sombre, longue de **3 à 5 mm**, elle vit en colonies de **5 000 à 15 000 ouvrières** suivant la saison, autour d’une reine qui dépasse en général les vingt ans. Elle niche en terre : square, pied de haie, bac de cour, jardinière de balcon. En appartement, elle arrive en général par le rez-de-chaussée ou par un balcon fleuri, puis trace une file régulière vers le sucre, les fruits ou les miettes.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : celle des squares et des jardinières de Saint-Mandé, qui gagne les cuisines en file indienne.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'À peine **1,5 à 2,5 mm**, couleur **paille**, translucide sur un carrelage clair. Rien à voir avec le bois : on la trouve en toute saison dans les **bâtiments chauffés** (immeubles, résidences, hôpitaux), nichée dans les cloisons, les gaines et près des canalisations. Dans une ville faite à plus de 95 % d’appartements, c’est l’espèce à vérifier en premier quand une piste persiste l’hiver. Une bombe ne tue que les ouvrières touchées et laisse le nid intact : elle se traite au gel.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : blonde et minuscule, à soupçonner dès qu’une piste reste active en hiver dans un immeuble chauffé de Saint-Mandé.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Grande fourmi sombre, dont les ouvrières mesurent **7 à 15 mm** et la reine près de **19 mm**. Le bois ne la nourrit pas : elle l’évide pour loger sa colonie, et uniquement dans un **bois humide ou abîmé** : appui de fenêtre qui prend la pluie, parquet sous une fuite, poutre de cave mal ventilée. Les vols de reproducteurs ont lieu surtout en **mai et juin**, plus rarement jusqu’en août. Son indice : de la sciure claire sous une boiserie.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans un immeuble ancien de Saint-Mandé, elle conduit tout droit à une boiserie qui a pris l’eau.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Menue et **brun foncé**, elle vit sous les **pavés**, sous les **dalles** et en bordure des pelouses, et signale ses galeries par de minuscules tas de sable fin. Elle ne rentre que quand un joint de seuil ouvert ou une fissure lui donne accès à une loge, une boutique ou un appartement de plain-pied sur cour.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : brun foncé, elle s’installe sous les parvis pavés et les cours dallées de la commune.' },
      },
    ],
  },
  local: {
    titre: 'Saint-Mandé côté fourmis : hiver chauffé, balcons fleuris, bois ancien et vols de printemps',
    paras: [
      'Météo-France range Saint-Mandé dans un climat **océanique altéré**, avec un hiver froid et une faible pluviométrie au printemps. Dehors, les colonies ralentissent à la mauvaise saison et ne se montrent plus guère. Dans un immeuble chauffé, aucune pause : une file active en janvier au quatrième étage oriente vers une espèce qui vit dans le bâtiment, la pharaon en tête, plutôt que vers la fourmi du square voisin. Ce repère de calendrier guide le choix du traitement avant même notre visite.',
      'Dans une commune où l’on vit surtout en étage, le balcon joue le rôle du jardin. Une jardinière pleine de terre, un olivier en pot ou un bac de fleurs peut héberger une colonie de fourmis noires, qui descend ensuite le long du garde-corps et passe sous la porte-fenêtre. Le traitement porte alors sur le contenant et la piste, sans rien jeter. Le réflexe utile, recommandé par l’université de Californie : décoller les bacs de la façade et de la porte-fenêtre, pour que les plantes cessent de servir de pont.',
      'Le bâti ancien compte aussi. Wikipédia cite l’église Notre-Dame, élevée entre 1883 et 1885 avenue du Général-de-Gaulle, la **maison de garde à colombages** du XIXe siècle au 44 de la chaussée de l’Étang ou un immeuble Art déco au 90 bis de la même chaussée. Colombages, parquets, appuis, volets, escaliers : dans le bâti ancien, une boiserie qui reste humide (joint de vitrage fatigué, descente qui fuit, condensation) peut attirer la charpentière, qui ne creuse que ce bois-là.',
      'Au printemps et en été, des fourmis ailées apparaissent : reines et mâles quittent leur colonie pour essaimer, surtout en mai et juin chez la charpentière. Un essaim sur un balcon peut venir d’un square, du bois ou d’une cour voisine. Des ailés qui sortent d’une plinthe, d’un placard ou d’un encadrement de fenêtre, plusieurs jours de suite, montrent en revanche que le nid est dans le logement. Gardez-en deux ou trois dans un bocal ([fourmis volantes dans la maison](/blog/fourmis-volantes-maison)).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Saint-Mandé (94160) : quatre temps, de la photo au contrôle',
    etapes: [
      { t: 'Une photo avant le déplacement', x: 'Un cliché de l’ouvrière près d’une pièce et un autre de son passage suffisent en général à départager fourmi des jardins, pharaon et charpentière. Vous connaissez aussitôt le coût du traitement : **dès 120 € TTC** en appartement ; cour, maison ou local sur devis ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Remonter la file', x: 'À rebours de la file, notre technicien cherche le point où elle s’engouffre : plinthe décollée, colonne d’eau, boîtier électrique, bas de porte palière, appui de fenêtre. Côté cour, il examine dalles, bacs et pieds de murs.' },
      { t: 'Le gel qui remonte au nid', x: 'Le **gel appât professionnel, choisi pour l’espèce**, est posé en points minuscules sur le trajet ; les ouvrières l’emportent et le distribuent jusqu’à la reine. Si le nid est accessible, dans une boiserie ou sous une dalle de cour, il est traité directement. Nos interventions sont confiées à des techniciens **Certibiocide**.' },
      { t: 'Fermer, vérifier, garantir', x: 'Les entrées trouvées sont bouchées, ou notées pour le syndic. Le traitement montre en général son effet sous **48 h**, même si la colonie entière met parfois plusieurs semaines à disparaître. Visite de contrôle et second passage si besoin, **garantie 1 an**, attestation pour le bailleur ou la copropriété.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Saint-Mandé (94160) : cinq cas d’appartement, de cour et de boutique',
    cas: [
      { t: 'Une file noire au rez-de-chaussée sur cour', x: 'La colonie loge sous les pavés de la cour ou dans un bac planté, et entre par le bas de la porte. Gel devant le seuil et sur la piste, joint à reprendre, et nous vous désignons le bac ou la bordure qui sert de relais.' },
      { t: 'De minuscules fourmis blondes au cinquième étage, en février', x: 'La saison et la couleur orientent vers la pharaon, installée dans l’immeuble. Aucune pulvérisation : gel aux points de passage (prises, plinthes, pourtour de l’évier), et une note écrite pour le syndic si des voisins en voient aussi.' },
      { t: 'Un balcon fleuri qui alimente la cuisine', x: 'En étage, une jardinière peut héberger une colonie de fourmis noires qui descend jusqu’au plan de travail. Nous traitons la terre du pot et la piste, puis vous conseillons d’écarter les bacs de la porte-fenêtre.' },
      { t: 'De grosses fourmis sombres près d’une fenêtre ancienne', x: 'Sciure sur l’appui, fourmis de plus d’un centimètre : la charpentière occupe une menuiserie mouillée. Le nid y est traité, puis nous cherchons avec vous l’origine de l’eau (joint de vitrage, condensation, descente pluviale).' },
      { t: 'Une boutique alimentaire avant un contrôle d’hygiène', x: 'Le règlement (CE) 852/2004 exige la maîtrise des nuisibles. Nous traitons rideau baissé, gardons le gel à distance des marchandises et laissons une attestation pour l’inspecteur.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis dans un logement de Saint-Mandé : bailleur, locataire ou syndic, qui règle ?',
    paras: [
      'Un logement loué doit être **décent** (loi du 6 juillet 1989, article 6), et service-public.fr précise qu’il doit être exempt d’animaux nuisibles comme de parasites. Fourmis présentes dès l’emménagement, ou installées grâce à un défaut de l’immeuble (menuiserie pourrie, joints béants, fuite jamais réparée) : le traitement incombe alors en principe au **bailleur**, à qui vous écrivez en joignant des photos datées.',
      'Des fourmis apparues après l’entrée dans les lieux et cantonnées à votre cuisine restent en général à votre charge, comme l’entretien courant. Si plusieurs logements sont concernés, cas typique de la pharaon, ou si la file part d’un hall, d’une cave ou d’une gaine, le **syndic** ou le bailleur commande une opération globale, dont la part liée aux parties communes peut figurer parmi les charges récupérables.',
      'Copropriétaire occupant, vous payez votre lot, le syndicat les parties communes. Notre attestation mentionne l’espèce, les pièces traitées et les entrées trouvées, de quoi appuyer une demande en assemblée générale ou auprès d’un bailleur (voir notre article [location et copropriété : qui paie les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Saint-Mandé : combien coûte le traitement anti-fourmis d’un appartement ?', a: 'Le tarif démarre à **120 € TTC** pour un appartement. Pour une maison, une cour, des parties communes ou une boutique, nous établissons un devis gratuit sur photos, avant de nous déplacer ([grille des tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Mon immeuble fait face au bois de Vincennes : les fourmis viennent-elles de la forêt ?', a: 'C’est possible au rez-de-chaussée, si des fourmis noires longent la façade depuis la lisière. En étage, et surtout en hiver, une fourmi minuscule et blonde ne vient pas du bois : c’est une pharaon installée dans l’immeuble. Une photo nous permet de trancher.' },
    { q: 'Le lac de Saint-Mandé rend-il les immeubles voisins plus exposés aux fourmis ?', a: 'Aucune donnée ne le montre. Une fourmi cherche un endroit où nicher et de quoi manger. Près du lac comme ailleurs, le traitement commence par les seuils, les soupiraux et les pieds de façade.' },
    { q: 'J’habite un immeuble ancien de l’avenue du Général-de-Gaulle : pourquoi des fourmis en plein hiver ?', a: 'Parce que le bâtiment est chauffé. Dehors, les colonies tournent au ralenti ; une piste active en janvier pointe vers une espèce d’intérieur, comme la pharaon, dont le traitement se coordonne avec les voisins touchés.' },
    { q: 'La cour pavée de notre copropriété se couvre de petits tas de sable : est-ce grave ?', a: 'Il s’agit en général de la fourmi des gazons, qui évacue en surface le sable de ses galeries. À l’extérieur, elle n’abîme rien : balayez. Si elle entre par la porte d’un rez-de-chaussée ou d’une loge, nous posons l’appât devant ce seuil et faisons reprendre les joints.' },
    { q: 'Des fourmis sortent d’une prise électrique dans mon studio de Saint-Mandé : faut-il prévenir les voisins ?', a: 'Oui, surtout si elles sont minuscules et jaune pâle. La pharaon circule dans les gaines d’un logement à l’autre : traiter un seul studio la repousse chez le voisin. Prévenez le syndic par écrit ; nous pouvons traiter plusieurs logements le même jour.' },
    { q: 'Mes jardinières de balcon grouillent de fourmis : faut-il tout jeter ?', a: 'Non. La terre d’un pot peut abriter une colonie de fourmis noires, mais elle se traite. Nous posons l’appât dans le contenant et sur la piste, puis vous conseillons de décoller les bacs de la façade et de la porte-fenêtre.' },
    { q: 'Le square au pied de mon immeuble est-il à l’origine de mes fourmis ?', a: 'Il peut l’être pour la fourmi noire des jardins. Un espace public ne se traite pas sans l’accord de la mairie, mais notre exterminateur protège votre bâtiment : appât sur la piste, seuils et pieds de façade calfeutrés, végétation écartée.' },
    { q: 'Intervenez-vous dans les grands établissements et bureaux de Saint-Mandé ?', a: 'Oui. Dans un bâtiment chauffé en continu, l’identification passe avant tout traitement, car la pharaon s’y plaît. Nous venons hors des heures d’activité, en véhicule banalisé sur demande, et laissons un compte rendu écrit.' },
    { q: 'Mon commerce de bouche peut-il être traité sans fermer ?', a: 'Oui, en arrivant avant l’ouverture ou après la fermeture, avec un gel placé à l’écart des produits. Le règlement européen 852/2004 oblige l’exploitant à tenir les nuisibles en échec ; notre attestation le prouve en cas d’inspection.' },
    { q: 'Une maison ancienne à colombages risque-t-elle la fourmi charpentière ?', a: 'Seulement si une partie du bois est humide ou déjà abîmée : c’est le seul bois qu’elle creuse. Surveillez les pièces exposées à la pluie, les appuis et les pieds de poteaux. Une sciure fine au pied d’une boiserie, avec de grosses fourmis sombres, justifie un appel.' },
    { q: 'Pouvez-vous venir en urgence un soir de semaine ou un dimanche ?', a: 'Oui : notre planning couvre les sept jours, y compris les fins de journée. Une **urgence** (chambre d’enfant envahie, commerce avant une inspection) passe en tête de la liste. Appelez le **07 68 07 72 19** ou envoyez une photo par WhatsApp.' },
    { q: 'J’ai vidé une bombe insecticide, et les fourmis sont revenues : pourquoi ?', a: 'Une pulvérisation ne frappe que les ouvrières à découvert ; le nid n’est pas touché (université de Californie). Les fumigènes à déclenchement automatique ne pénètrent pas non plus jusqu’aux insectes abrités (université du Kentucky). La reine pond toujours, et le produit déposé sur la piste détourne ensuite les fourmis du gel.' },
    { q: 'Au bout de combien de jours le traitement fait-il effet ?', a: 'Une amélioration nette apparaît en général sous **48 h**. D’après l’université de Californie, un appât fait reculer les fourmis en 5 à 10 jours, mais une colonie complète peut résister plusieurs semaines. Voir des ouvrières attroupées sur le gel au début n’a rien d’inquiétant : elles le rapportent chez elles.' },
    { q: 'Puis-je faire le ménage pendant que le gel agit ?', a: 'Oui, sauf aux endroits où le gel est posé et le long de la file : là, ni éponge, ni vinaigre, ni aérosol. Mettez plutôt à l’abri sucre, fruits et croquettes ; le gel doit rester le repas le plus accessible.' },
    { q: 'Des fourmis ailées sur mon balcon en juin : le nid est-il chez moi ?', a: 'Rien ne le prouve. Ces ailés sont des reines et des mâles en vol d’essaimage, qui peuvent venir d’un square, d’une cour ou de la lisière du bois. Le nid est chez vous s’ils sortent de l’intérieur, d’une plinthe ou d’un encadrement, plusieurs jours de suite.' },
    { q: 'Le gel pose-t-il problème avec un chat qui passe ses journées sur le balcon ?', a: 'Les points de gel sont minuscules et logés dans des interstices, sous les appareils ou dans des boîtiers fermés, hors d’atteinte de l’animal. Parlez-nous du chat au téléphone : le technicien choisit ses emplacements en conséquence et vous les montre à la fin.' },
    { q: 'Que couvre la garantie après un traitement anti-fourmis ?', a: 'Douze mois durant, un retour de la même espèce dans les pièces traitées nous fait revenir, constater et reprendre le traitement. Deux conditions : aucun insecticide vaporisé sur le gel, et un appel dès que les premières fourmis se remontrent.' },
    { q: 'Travaillez-vous dans les communes qui touchent Saint-Mandé ?', a: 'Oui, dans toutes : [Vincennes](/fourmis/vincennes) et [Montreuil](/fourmis/montreuil), le [12e arrondissement de Paris](/fourmis/paris-12), dont fait partie le bois de Vincennes, ainsi que le 20e arrondissement. Pour l’ensemble des espèces, voir aussi notre page [fourmis : les espèces à connaître](/fourmis).' },
    { q: 'Par quel moyen obtenir un devis fourmis à Saint-Mandé ?', a: 'Le plus rapide : deux photos sur WhatsApp, l’insecte et l’endroit où il circule. Vous pouvez aussi téléphoner au **07 68 07 72 19**. Nous reconnaissons l’espèce, jaugeons la colonie et vous répondons par un prix écrit, sans frais ni obligation.' },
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
      titre: 'Se débarrasser des fourmis à Saint-Mandé (94160) : sept repères',
      points: [
        '**Prix** : à partir de 120 € TTC en appartement ; cour, maison ou activité professionnelle sur devis offert ([tarifs](/tarifs/fourmis)).',
        '**Dehors ou dedans** : la première question, dans une ville à 95,7 % d’appartements, est de savoir si la colonie vient d’un square ou vit dans l’immeuble.',
        '**Quatre espèces** : fourmi noire des jardins, pharaon des bâtiments chauffés, charpentière du bois humide, fourmi des gazons sous les pavés.',
        '**La reine visée** : un gel professionnel que les ouvrières transportent elles-mêmes jusqu’au nid.',
        '**Pas d’aérosol** avant notre visite : le nid n’en souffre pas, et l’appât devient moins attirant.',
        '**Un an de garantie**, avec un document écrit à remettre au bailleur, au syndic ou à un inspecteur.',
        '**Sept jours sur sept**, soirées comprises, depuis Saint-Maurice, de l’autre côté du bois.',
      ],
    },
    barometre: 'Les mesures d’ouvrières, la longévité des reines et le délai d’action des appâts proviennent de publications universitaires et encyclopédiques ; densité et logement à Saint-Mandé, de l’Insee et de Wikipédia. La liste complète figure plus bas. Comment naît et grandit une colonie ? Réponse dans notre article [mode de vie et reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Fourmi, jeune cafard ou autre insecte ? Répondez à quelques questions dans notre [outil pour identifier un nuisible](/identifier-nuisible) ; notre méthode complète est décrite sur la page [désinsectisation des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Gel, nid, joints : nos méthodes contre les fourmis à Saint-Mandé',
      intro: 'Une piste de fourmis noires depuis une cour pavée, une colonie de pharaon dans un immeuble chauffé, des charpentières dans une menuiserie ancienne : trois problèmes qui n’appellent pas la même réponse.',
      items: [
        { t: 'Un gel choisi pour l’espèce', x: 'Sucre, protéines ou matières grasses : l’attirance des ouvrières varie avec l’espèce et le moment de l’année. Nous adaptons la formule, puis la colonie se charge elle-même de la diffuser jusqu’aux larves et à la reine.' },
        { t: 'Le nid traité quand on peut l’atteindre', x: 'Colonie logée sous une dalle de cour, dans un bac ou dans une menuiserie : notre technicien **Certibiocide** applique un traitement localisé à cet endroit, en complément du gel. Face à la charpentière, il vise les galeries creusées dans le bois.' },
        { t: 'Les passages refermés', x: 'Une fois la file remontée, l’université du Kentucky recommande d’obturer les seuils, les bas de fenêtres et les traversées de tuyaux ou de gaines électriques. Nous vous les montrons un par un.' },
        { t: 'Humidité et végétation', x: 'Une menuiserie saine ne tente pas la charpentière, et un mur sans plantes collées contre lui laisse moins d’accès. Fuites, descentes d’eau et bacs plaqués aux façades sont donc notés, suivant les conseils de l’université de Californie.' },
        { t: 'Ce que nous évitons', x: 'Ni aérosol sur les files tant que le gel travaille, ni fumigène : l’effet est spectaculaire quarante-huit heures, puis la colonie ressort ailleurs.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Saint-Mandé : pourquoi choisir notre société de désinsectisation',
      items: [
        { t: 'Un tarif annoncé avant la visite', x: 'À partir de 120 € TTC en appartement, et pour tout autre lieu un devis écrit offert, établi sur photo.' },
        { t: 'L’espèce d’abord', x: 'Chaque espèce a ses préférences alimentaires : identifier, c’est déjà choisir le bon traitement.' },
        { t: 'La colonie comme cible', x: 'Le but est l’élimination de la colonie entière, reine comprise, et non un carrelage propre deux jours durant.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, produits professionnels autorisés, quantités minimes posées hors de portée.' },
        { t: 'Un œil sur l’immeuble', x: 'Gaines, joints, menuiseries humides : nous expliquons par où les fourmis entrent, pour éviter leur retour.' },
        { t: 'Une équipe à côté', x: 'Depuis Saint-Maurice, nous revenons contrôler sans délai, du lac à l’avenue de Paris.' },
      ],
    },
    attente: {
      titre: 'En attendant notre technicien à Saint-Mandé : bons gestes et erreurs',
      faire: [
        'Mettre **sucre, miel, confitures** et biscuits à l’abri, dans des bocaux étanches.',
        'Retirer la **gamelle** de l’animal dès qu’il a mangé.',
        'Repérer le **chemin** suivi par la file et le trou où elle s’enfonce.',
        'Prendre en photo une fourmi posée près d’une **pièce**.',
        'Nous parler de toute **sciure** ou de tout insecte ailé vu à l’intérieur.',
      ],
      eviter: [
        'Vaporiser un **insecticide** sur la piste.',
        'Déclencher un **diffuseur automatique** dans la pièce.',
        'Laver la piste à l’**eau de Javel** juste avant notre arrivée.',
        'Disperser des **pièges du commerce** dans tout l’appartement.',
        'Boucher le passage avant notre visite : la colonie en ouvrirait un autre.',
      ],
      note: 'Plan de travail, évier, placards : nos conseils pièce par pièce dans l’article [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'Espèce en cause, pièces concernées, balcon, cour ou parties communes à inclure : voilà ce qui fait varier le coût d’un traitement anti-fourmis à Saint-Mandé. Le montant vous est communiqué sur photo, avant notre venue.',
    garantie: {
      titre: 'Des fourmis réapparaissent à Saint-Mandé ? Notre garantie d’un an',
      paras: [
        'Quand des fourmis reviennent, nous cherchons d’abord pourquoi : colonie d’à côté entrée par un autre passage (gaine, balcon, cour), menuiserie toujours humide dans le cas de la charpentière, ou aérosol utilisé sur la file, qui a tué les porteuses avant qu’elles livrent le gel au nid.',
        'Sur **douze mois**, toute réapparition de la même espèce dans les pièces traitées entraîne une nouvelle visite et un complément de traitement. Et si l’origine est un palier, une colonne technique ou l’appartement voisin, notre rapport écrit vous sert auprès du syndic ou du bailleur.',
      ],
    },
    pros: {
      titre: 'Commerces, établissements et syndics de Saint-Mandé : un plan contre les fourmis',
      intro: 'Dans une commune aussi dense, une piste partie d’un local en dépasse vite les murs. Chaque passage donne lieu à un document.',
      items: [
        { t: 'Restaurants et commerces de bouche', x: 'Passage hors service, gel tenu loin des aliments, document conforme aux exigences du règlement (CE) 852/2004 lors d’une inspection.' },
        { t: 'Syndics et gestionnaires', x: 'Tous les logements touchés le même jour, puis halls, caves et gaines : avec la pharaon, c’est la seule façon d’aboutir. Un rapport par lot.' },
        { t: 'Établissements de soins et bureaux', x: 'Locaux tempérés en permanence : espèce confirmée avant de traiter, gel invisible, passages aux heures creuses, voiture sans marquage si vous le souhaitez.' },
        { t: 'Écoles et crèches', x: 'Passage hors des heures d’accueil, emplacements hors de portée des enfants, conseils pour les cuisines et les offices.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder son logement de Saint-Mandé sans fourmis',
      items: [
        { t: 'Les joints', x: 'Seuils, plinthes, carrelage fendu, tuyaux sous l’évier : chaque fente refermée est un passage de moins.' },
        { t: 'Le balcon', x: 'Écartez jardinières et pots de la façade et de la porte-fenêtre ; inspectez la terre au printemps.' },
        { t: 'Les menuiseries', x: 'Réparez les joints de vitrage, les fuites et les descentes pluviales : la charpentière ne s’installe que dans un bois humide ou abîmé.' },
        { t: 'La cuisine', x: 'Plan de travail essuyé, corbeille de fruits couverte, sac poubelle descendu chaque soir.' },
        { t: 'L’œil du printemps', x: 'En avril et mai, un regard sur les seuils et les appuis permet d’arrêter une nouvelle file à ses débuts.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Saint-Mandé (94160) : une intervention rapide, sept jours sur sept',
      paras: [
        'Inspection sanitaire annoncée pour le lendemain, berceau visité par une file, essaim d’ailés jaillissant d’un encadrement de porte : nous traitons ces **urgences** avant le reste, dimanche et soir compris.',
        'Écrivez-nous sur WhatsApp avec une photo, ou composez le **07 68 07 72 19** : vous recevez un prix et un créneau. Notre **exterminateur** part de Saint-Maurice, équipé pour chacune des quatre espèces décrites sur cette page.',
      ],
    },
    mairieNote: 'Fourmis venues des parties communes d’un immeuble saint-mandéen : écrivez d’abord au syndic ou au bailleur. Faute de réaction, et si la salubrité du bâtiment est en cause, la mairie peut être saisie dans un second temps.',
  },
}

export default fiche
