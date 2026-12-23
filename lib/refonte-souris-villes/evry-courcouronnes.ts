import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Évry-Courcouronnes, refonte du 23/12/2026. Fil de la page : une ville assemblée (modules, dalles, réseaux), où la souris
// passe par les raccords ; petits logements et kitchenettes. Faits : infos.py (Insee 91228), Insee RP 2023 (29 377 logements, 83,2 %
// d’appartements, 4 260 maisons, 59,1 % de 1971 à 1990, 3 768 résidences principales d’une pièce contre 2 696 en 2012, 41,1 % de
// ménages d’une personne, 34,7 % de HLM, 4 hôtels et 489 chambres) et dossier derat-blocs (article Wikipédia).
// Limitrophes avec page souris : Ris-Orangis et Corbeil-Essonnes.
// Écartés : réputation du quartier des Pyramides, noms de sociétés et du centre commercial, marché public de 2024, hôpital,
// « caves voûtées » du village, quartier exact de l’allée des Bateliers (non précisé).
const GEO = geo('91228', 'Évry-Courcouronnes')
const WIKI_VILLE = wiki('Évry-Courcouronnes', 'commune nouvelle, Pyramides, projet du centre-ville, gares, tramway, enseignement supérieur, climat')
const INSEE_EVR = { label: 'Insee, dossier complet, Évry-Courcouronnes (91228) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91228' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Évry-Courcouronnes s’est construite par morceaux : des modules posés sur des poteaux, des dalles, des pavillons, deux anciens villages. Entre deux morceaux, il y a toujours un raccord, et c’est là que la souris se glisse. Nous retrouvons le joint ouvert, nous la capturons sur son trajet et nous refermons derrière elle.',
  societe: {
    titre: 'Société de dératisation à Évry-Courcouronnes (91000) : chercher le raccord qui laisse passer la souris',
    paras: [
      'La préfecture de l’Essonne compte **66 919 habitants** sur **13,09 km²** (Insee). Son paysage tient d’un jeu de construction : au quartier des **Pyramides**, Wikipédia décrit des immeubles faits de modules préconstruits, empilés sur des poteaux et des dalles. Là où deux éléments se rejoignent, on trouve un joint, un calfeutrement, un trou réservé aux tuyaux. Ces détails de chantier ne se remarquent pas. Une souris, elle, n’a besoin que d’une ouverture de **6 mm** environ.',
      'Notre **société de dératisation** lit donc un logement par ses raccords. Où l’eau arrive-t-elle ? Où part la hotte ? Qu’y a-t-il derrière le tableau électrique ? Le technicien passe ces points à la lampe avant de sortir le moindre piège, car un traitement posé au hasard dans un salon ne rencontre jamais l’animal. Dans une maison du côté de Courcouronnes, la logique est la même, avec d’autres coutures : la porte du garage, le pied des cloisons, la jonction entre la maison et sa véranda.',
      'Nos dératiseurs partent de **Saint-Maurice** et sont titulaires du **Certibiocide**. Ils se déplacent tous les jours, y compris en soirée et le week-end. Pour des rongeurs plus gros, aperçus dehors ou près d’un regard, voyez la [dératisation à Évry-Courcouronnes](/deratisation/evry-courcouronnes). Si ce sont des insectes qui sortent la nuit de sous l’évier, la page [cafards à Évry-Courcouronnes](/cafards/evry-courcouronnes) vous sera plus utile.',
    ],
  },
  chiffres: [
    { valeur: '59,1 %', texte: 'des résidences principales de la commune ont été achevées entre 1971 et 1990 (Insee, 2023). Cela n’indique pas où sont les souris, mais quel âge ont les joints, les gaines et les bas de porte que nous vérifions.', source: INSEE_EVR },
    { valeur: '3 768', texte: 'résidences principales d’une seule pièce en 2023, contre 2 696 en 2012 (Insee). Dans un studio, la réserve de nourriture, le lit et la poubelle partagent quelques mètres carrés.', source: INSEE_EVR },
    { valeur: '6 mm', texte: 'suffisent à une souris pour entrer (université de Californie). Un tuyau qui traverse une cloison laisse un jour de cette taille dès que son calfeutrement a rétréci.', source: UC_IPM_SOURIS },
    { valeur: '50 à 75', texte: 'crottes par souris et par jour (université du Nebraska). Même dans un logement bien tenu, une occupante laisse donc de quoi reconstituer son parcours.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Évry-Courcouronnes : cinq décors, cinq sortes de jonctions à surveiller',
    intro: 'Deux communes réunies, des quartiers sortis de terre à la fin du XXe siècle, des rues bien plus anciennes : ici, l’adresse ne suffit pas à deviner le bâti. Voici cinq lieux connus des habitants et, pour chacun, le type de passage que nous regardons d’abord dans les logements qui y ressemblent.',
    zones: [
      {
        nom: 'Le centre-ville, sa gare et sa dalle',
        texte: 'Hôtel de ville, cathédrale de brique, université, gare du RER D et terminus du tramway T12 : tout se concentre au centre. Wikipédia y signale un vaste projet de rénovation, engagé en **2020** pour une vingtaine d’années, avec la démolition d’une partie de la dalle. Quand un sol s’ouvre, les rongeurs qui y nichent cherchent ailleurs. Si votre immeuble voisine avec un chantier, profitez-en pour faire contrôler les arrivées de réseaux, la porte du local à déchets et le bas des portes de service.',
        photo: photoVille('evry-courcouronnes', 'hdv-3.jpg', 'L’hôtel de ville d’Évry-Courcouronnes, bâtiment de brique et de verre au bord d’une esplanade', 'L’**hôtel de ville** et son esplanade : autour, dans les immeubles du centre, nous commençons par les portes de service et les arrivées de réseaux.', 'poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Evry-Courcouronnes_-_2021-09-14_%288971%29.jpg'),
      },
      {
        nom: 'Les Pyramides, des modules empilés',
        texte: 'Terrasses en gradins, poteaux, dalles : le quartier emblématique d’Évry multiplie les angles et les décrochés. Quand les niveaux ne se superposent pas, la cuisine de l’un peut se trouver au-dessus de la chambre de l’autre, et les conduits changent de direction. Nous dessinons donc le trajet des tuyaux avant d’interpréter les bruits. Un grattement entendu dans le mur de gauche peut provenir d’un appartement situé en biais.',
        photo: photoVille('evry-courcouronnes', 'pyramides.jpg', 'Les immeubles en gradins du quartier des Pyramides autour de leur place', 'Les **Pyramides** et leurs gradins : quand les étages se décalent, il faut suivre les conduits plutôt que la ligne droite pour comprendre d’où vient une souris.', 'Mecduhood', 'CC0', 'https://commons.wikimedia.org/wiki/File:La_tour_embl%C3%A9matique_du_quartier_des_Pyramides_%C3%A0_%C3%89vry-Courcouronnes.jpg'),
      },
      {
        nom: 'Évry-Village, du lavoir à la gare du Val-de-Seine',
        texte: 'Changement complet d’échelle : Wikipédia parle d’un quartier **pavillonnaire et ancien**, desservi par la gare d’Évry-Val-de-Seine. L’église, le lavoir couvert et le château d’eau rappellent le village d’avant la ville nouvelle. Dans une maison de cette époque, les raccords à risque sont ceux que les propriétaires successifs ont créés : un chauffage central passé à travers la pierre, une salle de bains ajoutée, un appentis relié à la cuisine. Nous cherchons l’endroit où le neuf rejoint l’ancien.',
        photo: photoVille('evry-courcouronnes', 'lavoir.jpg', 'Le lavoir couvert du vieux village d’Évry', 'Le **lavoir** d’Évry-Village : dans les maisons anciennes, regardez chaque endroit où un tuyau récent traverse un mur d’autrefois.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:EvryLavoir.JPG'),
      },
      {
        nom: 'L’allée des Bateliers et les logements en rez-de-jardin',
        texte: 'Un plan d’eau rectiligne, un chemin rouge, des bancs, une haie de laurier : l’allée des Bateliers a l’allure d’un petit canal. On pense à l’eau dès qu’un rongeur se montre. Pour la souris, le détail intéressant serait plutôt la haie : un feuillage dense offre un couvert au ras du sol. En rez-de-jardin, vérifiez les grilles d’aération, le rail de la baie vitrée et le percement du robinet extérieur : ce sont les trois entrées que l’on oublie le plus facilement.',
        photo: photoVille('evry-courcouronnes', 'canal-bateliers.jpg', 'Plan d’eau rectiligne bordé de pierre, chemin rouge, banc et haie de laurier le long de l’allée des Bateliers à Évry-Courcouronnes', 'L’**allée des Bateliers** : l’eau n’attire pas la souris, mais une haie dense au pied d’une façade lui permet d’approcher sans être vue.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Plan_Eau_All%C3%A9e_Bateliers_-_%C3%89vry-Courcouronnes_(FR91)_-_2026-01-11_-_1.jpg'),
      },
      {
        nom: 'Courcouronnes, l’église et les rues de maisons',
        texte: 'Avant la fusion, Courcouronnes était une commune à part entière. Son église de la Nativité, avec pignon de pierre et toit de tuiles, garde l’air d’un clocher de campagne derrière sa haie. La ville entière compte **4 260 maisons** (Insee, 2023). Pour l’une d’elles, le contrôle se fait par l’extérieur : angles de la porte de garage, soupiraux, sortie du sèche-linge, bas du portillon qui mène à la buanderie. Une lampe allumée dans le garage, porte fermée, la nuit : les jours se voient depuis la rue.',
        photo: photoVille('evry-courcouronnes', 'eglise-nativite.jpg', 'Église Notre-Dame-de-la-Nativité de Courcouronnes avec pignon de pierre, toit de tuiles et clocher d’ardoise derrière une haie et un vieux mur', 'L’**église de la Nativité** à Courcouronnes : pour une maison, l’inspection commence dehors, du soupirail à la porte de garage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre_Dame_Nativit%C3%A9_Courcouronnes_-_%C3%89vry-Courcouronnes_(FR91)_-_2026-08-15_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris dans un appartement d’Évry-Courcouronnes : les quatre pièces à conviction',
    intro: 'Un bruit dans un immeuble récent peut venir d’une tuyauterie qui se dilate, d’un voisin, d’un volet. Avant d’appeler, rassemblez des preuves matérielles. Le traitement en dépend. Quatre suffisent à trancher, et une seule photo nette nous permet déjà de vous répondre.',
    items: [
      {
        nom: 'La silhouette, aperçue une seconde',
        texte: 'Ce que vous avez vu tenait-il dans une main d’enfant ? La souris domestique pèse **11 à 30 g** (Wikipédia) et mesure **13 à 18 cm** avec la queue, laquelle en représente **7,5 à 10** (université de Californie). Grandes oreilles, museau fin, course le long du mur. Un animal lourd qui traverse la pièce sans se presser fait plutôt penser au rat : notre [comparatif rat ou souris](/blog/rat-ou-souris-comment-reconnaitre) lève le doute.',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** vue du dessus : dans un studio ou un local technique, elle longe la paroi et ne coupe guère par le milieu.' },
      },
      {
        nom: 'Les grains sombres derrière la plaque de cuisson',
        texte: 'Dans une kitchenette, tirez le petit four et la bouilloire. Des grains noirs de **3 à 6 mm**, effilés, trahissent la souris (université du Nebraska). Leur répartition compte : regroupés, ils signalent un lieu de repas ; en file, un trajet. Ne les balayez pas, et comparez-les avec nos photos de [crottes de rat et de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre). La souris fait partie des rongeurs réservoirs de la **leptospirose** (Santé publique France).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de pièces de monnaie : posez un centime à côté des vôtres avant la photo, nous saurons tout de suite à quelle échelle nous regardons.' },
      },
      {
        nom: 'Le meuble bas qui garde une odeur',
        texte: 'Une **odeur musquée** persiste malgré le ménage, le coin d’un paquet de riz est grignoté, le sac d’ampoules a été déchiqueté : la souris s’est installée près de l’évier. Son nid est fait de papier, de tissu ou d’isolant en charpie. Cherchez-le derrière la plinthe démontable des meubles, pièce que l’on retire sans outil et que personne n’ouvre. Le reste des vérifications figure dans [souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Le **fond d’un placard** au pied d’une cloison : c’est l’endroit où les tuyaux traversent, donc le premier que nous éclairons dans une cuisine d’Évry.' },
      },
      {
        nom: 'Le jour autour du tuyau',
        texte: 'Passez la main derrière le siphon : si vous sentez un filet d’air, le trou communique. La mousse et le silicone se découpent sous la dent. L’université du Nebraska recommande plutôt un **mortier**, un **treillis de cuivre**, une **fibre d’inox** ou un **grillage** à mailles de 6 mm. Attendez cependant l’avis du technicien : bouché trop tôt, ce passage nous manquera pour capturer. En attendant, lisez [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris coincée entre une pierre et un mur** : un espace de cette largeur existe aussi derrière une descente d’eau ou un caisson de cuisine.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des souris à Évry-Courcouronnes ? Studios, dalles, pelouses et vie étudiante',
    paras: [
      'Premier facteur, la taille des logements. En 2023, **41,1 %** des ménages de la commune sont composés d’une seule personne (Insee). Vivre seul dans une pièce, c’est cuisiner à côté du lit et stocker les pâtes sous le bureau. La souris n’a alors que quelques pas à faire entre son refuge et son repas, et reste facilement dans le rayon de **9 mètres** que l’université de Californie lui attribue autour du nid. Un petit logement se traite vite, à condition de vider ses deux ou trois recoins.',
      'Deuxième facteur, la vie étudiante. Université, écoles d’ingénieurs, école de commerce, faculté des métiers : Wikipédia recense plusieurs établissements supérieurs dans la ville. Une chambre fermée tout l’été, un frigo débranché, un carton de vivres laissé pour la rentrée, et la première souris venue dispose de semaines tranquilles. Si vous rendez ou retrouvez un logement, ouvrez la plinthe de cuisine avant de ranger vos affaires.',
      'Troisième facteur, les réseaux partagés. Dans un immeuble collectif, l’eau, l’électricité et la ventilation montent en général par des gaines communes à plusieurs logements. Traiter un seul appartement capture ses souris, pas celles qui vivent dans la gaine. Nous le disons franchement au client et, si les indices mènent hors de chez lui, nous lui expliquons ce qu’il peut demander au syndic ou au bailleur, photos à l’appui.',
      'Reste le dehors : les bords de Seine, le lac de Courcouronnes, les pelouses au pied des immeubles. La souris y vit mal et peu longtemps, moins d’un an d’après Wikipédia, contre deux à trois ans à l’abri. Quand l’hiver, décrit comme froid par Météo-France pour ce climat, s’installe, le local à vélos chauffé par les canalisations devient un palace. Du pain jeté pour les oiseaux près d’un hall suffit à l’y conduire.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Évry-Courcouronnes (91000) : quatre temps, un seul fil',
    etapes: [
      { t: 'Décrire le lieu avant le problème', x: 'Au **07 68 07 72 19** ou sur WhatsApp, dites-nous d’abord où vous habitez : studio, duplex, rez-de-jardin, pavillon. Ajoutez la photo des crottes ou du trou. Un appartement est traité **dès 120 € TTC**. Pour une maison, un commerce ou une copropriété, le devis est gratuit ([voir les tarifs](/tarifs/deratisation)).' },
      { t: 'Ouvrir les endroits démontables', x: 'Plinthe de cuisine, trappe de baignoire, façade de gaine quand elle est accessible, dessous de lavabo : le technicien ouvre ce qui s’ouvre sans dégrader. Il marque les crottes, teste les jours avec un calibre et relie les indices entre eux jusqu’au passage principal.' },
      { t: 'Capturer sur la ligne trouvée', x: 'Les pièges, mécaniques ou connectés, vont par paires contre la paroi, à trois mètres d’intervalle au plus. Une plaque engluée complète un couloir étroit derrière un meuble. Si un raticide professionnel se justifie, il est enfermé dans un poste à clé et n’agit qu’en plusieurs jours. Il existe aussi une [solution sans raticide](/services/deratisation-ecologique).' },
      { t: 'Sceller le raccord', x: 'Quand plus rien ne bouge, nous comblons les ouvertures recensées avec un matériau adapté au support, béton, plâtre ou brique. Un contrôle suit, puis un second passage si besoin, selon le devis. Vous recevez une attestation et la **garantie d’un an** prend effet.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Évry-Courcouronnes (91000) : cinq situations types, du studio au restaurant',
    cas: [
      { t: 'Situation type 1 : le studio et sa kitchenette', x: 'Les crottes sont derrière le réfrigérateur table-top, le trou derrière l’évier, le nid dans une valise sous le lit. Tout tient dans une pièce : on vide, on isole la nourriture, on place le dispositif contre deux murs et on remet le logement en ordre une fois les prises terminées.' },
      { t: 'Situation type 2 : l’appartement dont le voisin a aussi des souris', x: 'Les deux cuisines sont dos à dos. Le traitement gagne à être mené des deux côtés de la cloison, au même moment. Nous proposons d’en parler au voisin et au gestionnaire ; chacun garde son devis, mais les dispositifs se répondent.' },
      { t: 'Situation type 3 : le pavillon avec extension', x: 'La véranda a été posée contre l’ancienne façade, et le joint s’est ouvert au sol. La souris arrive par là, traverse sous le canapé et file vers la cuisine. Piégeage de part et d’autre du seuil, puis reprise du joint avec un grillage noyé dans le mortier.' },
      { t: 'Situation type 4 : le restaurant ou la vente à emporter', x: 'Réception de marchandises le matin, sacs de farine et sauces en réserve, porte arrière calée par un seau. Nous intervenons hors service, en postes fermés, et nous revoyons avec l’exploitant les points que le règlement (CE) 852/2004 lui demande de maîtriser contre les nuisibles.' },
      { t: 'Situation type 5 : le bureau et son coin repas', x: 'Des biscuits dans un tiroir, un faux plancher rempli de câbles, une poubelle vidée le vendredi soir : la souris a deux jours de calme chaque semaine. Les pièges se posent sous le mobilier fixe, et le technicien vérifie les gaines, car des **fils rongés** peuvent provoquer un incendie selon l’université de Californie.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, HLM ou copropriétaire à Évry-Courcouronnes : qui règle le traitement des souris ?',
    paras: [
      'La location domine nettement : **60,5 %** des ménages de la commune sont locataires, et **34,7 %** habitent un logement HLM loué vide (Insee, 2023). Pour eux, le texte à connaître est l’article 6 de la loi du 6 juillet 1989 : le bailleur doit remettre un logement exempt de toute infestation d’espèces nuisibles et parasites. Service-public.fr reprend la même idée dans sa définition du logement décent.',
      'Concrètement, signalez les souris par un courrier ou un courriel daté, avec photos, et conservez une copie. Précisez si le problème touche aussi les parties communes. En cas de silence ou de désaccord sur l’origine, l’**ADIL** de l’Essonne ou un conciliateur de justice peuvent vous éclairer. Notre article [location ou copropriété : qui paie](/blog/nuisibles-location-copropriete-qui-paie) passe les cas en revue.',
      'En copropriété, chacun s’occupe de son lot et le syndic des locaux communs. La dératisation des parties communes compte parmi les charges que le propriétaire peut récupérer auprès du locataire (service-public.fr). Dans tous les cas, demandez l’attestation après le passage de l’exterminateur : elle date les constats et facilite la discussion.',
    ],
  },
  faq: [
    { q: 'J’habite un duplex des Pyramides : à quel niveau la souris se cache-t-elle ?', a: 'Au niveau de la cuisine dans un premier temps, car c’est là qu’elle mange. Vérifiez ensuite l’escalier intérieur : le vide sous les marches et le pied du limon servent de passage entre les deux étages. Nous équipons d’ordinaire les deux niveaux avant de juger que l’un est tranquille.' },
    { q: 'Les travaux du centre-ville d’Évry peuvent-ils amener des souris chez moi ?', a: 'C’est possible, sans être automatique. Démolir une dalle ou ouvrir une tranchée dérange les rongeurs qui s’y trouvent, et certains cherchent un nouvel abri. Contrôlez les bas de porte et les passages de tuyaux de votre rez-de-chaussée, et signalez au syndic toute ouverture laissée dans un local commun.' },
    { q: 'Je loue une chambre près de l’université : que faire avant de partir pour l’été ?', a: 'Ne laissez aucune denrée, même fermée. Videz et entrouvrez le réfrigérateur, descendez la poubelle, retirez le carton posé sous le lit. Regardez derrière la plinthe de la kitchenette et photographiez-la : à la rentrée, vous saurez si une trace est nouvelle.' },
    { q: 'Mon rez-de-jardin donne sur une pelouse d’immeuble : comment le protéger ?', a: 'Occupez-vous de la baie vitrée en premier : rail nettoyé, joint brosse en bon état, volet qui descend jusqu’au sol. Posez une grille fine sur les aérations basses. Évitez de laisser gamelle et graines sur la terrasse. Côté pelouse, la bande contre la façade doit rester dégagée.' },
    { q: 'Le tramway T12 et le RER D amènent-ils des souris dans les immeubles voisins ?', a: 'Rien ne permet de l’affirmer pour une adresse donnée. Une souris vit dans un rayon de quelques mètres et change surtout de logement par les murs. Si vous habitez près d’une gare, contrôlez votre immeuble comme un autre : cuisine, gaine, local à déchets, porte de service.' },
    { q: 'Le lac de Courcouronnes attire-t-il les souris vers les maisons ?', a: 'L’eau n’est pas ce qui les guide, puisqu’elles s’en passent grâce à leur nourriture. Autour d’un plan d’eau, un gros rongeur aperçu en plein jour sera plutôt un rat ou une autre espèce. Dans la maison, en revanche, des crottes de quelques millimètres désignent bien la souris.' },
    { q: 'Ma maison d’Évry-Village a été rénovée plusieurs fois : où regarder ?', a: 'Suivez les époques. Là où une cloison en plaques rejoint un mur de pierre, là où le chauffage traverse un plancher, là où l’appentis touche la façade, il reste facilement un vide. Donnez-nous la liste des travaux que vous connaissez : elle oriente la visite.' },
    { q: 'Combien coûte un exterminateur de souris à Évry-Courcouronnes ?', a: 'Pour un appartement, le traitement est proposé **dès 120 € TTC**. Un pavillon, un commerce ou des parties communes reçoivent un devis gratuit, établi sur photos ou après visite. Le détail figure sur la page [tarifs de dératisation](/tarifs/deratisation), et le montant vous est annoncé avant le début du travail.' },
    { q: 'J’entends gratter dans le faux plafond du couloir : est-ce une souris ?', a: 'Peut-être. Le bruit d’une souris est sec, irrégulier, et se déplace le long d’une paroi, surtout après la tombée de la nuit. Un bruit régulier évoque plutôt une ventilation. Pour comprendre ce qui se passe derrière une paroi : [souris dans les murs et cloisons](/blog/souris-dans-les-murs-cloisons).' },
    { q: 'Mon bailleur envoie déjà une entreprise dans les caves : dois-je quand même traiter ?', a: 'Signalez-lui d’abord que vous avez des traces chez vous, car son intervention peut être étendue à votre logement. Le traitement des caves ne règle pas à lui seul une souris installée dans une cuisine. Ne posez pas vos propres appâts en parallèle : cela brouille la lecture des consommations.' },
    { q: 'Je suis assistante maternelle : quel dispositif chez moi ?', a: 'Aucun appât accessible, aucune plaque à portée de main. Nous privilégions des pièges enfermés dans un boîtier, derrière un meuble fixe ou une plinthe refermée, et nous vous montrons chaque emplacement. Les jouets qui ont traîné au sol près de crottes se lavent avant de resservir.' },
    { q: 'Une souris peut-elle passer par la bouche de ventilation de la salle de bains ?', a: 'Oui, si la grille est cassée ou si le conduit est mal raccordé derrière elle. N’obstruez jamais une ventilation : l’humidité s’accumulerait. On remplace la bouche et on referme le pourtour avec un matériau résistant, ce qui laisse l’air circuler et arrête l’animal.' },
    { q: 'Peut-on relâcher une souris au bord de la Seine ?', a: 'C’est inutile si le lieu est proche, car elle peut revenir depuis environ 800 mètres (université de Californie). C’est aussi un déplacement de problème vers d’autres logements. Mieux vaut empêcher la suivante d’entrer : la capture n’est que la moitié du traitement, le scellement fait l’autre.' },
    { q: 'Faut-il prévenir les voisins de palier ?', a: 'Oui, simplement et sans gêne. Une souris ne dit rien de la propreté d’un foyer, et votre voisin a peut-être entendu la même chose. En comparant l’heure et l’endroit des bruits, vous nous faites gagner du temps et vous évitez que l’animal se réfugie de l’autre côté du mur.' },
    { q: 'Comment désinfecter une kitchenette où une souris est passée ?', a: 'Aérez une demi-heure, mettez des gants, imbibez les crottes d’eau de Javel diluée (une part pour neuf parts d’eau) et laissez agir cinq minutes. Essuyez au papier jetable, puis lavez le plan de travail. Les CDC américains demandent de ne pas balayer ni aspirer à sec.' },
    { q: 'Avez-vous une solution pour un hôtel ou une résidence de tourisme d’Évry ?', a: 'Oui. Nous intervenons chambre par chambre ou par étage, dans un véhicule banalisé si vous le demandez. La ville compte quatre hôtels et 489 chambres (Insee, 2023) : mieux vaut traiter au premier indice, avant qu’un client ne croise l’animal. Le devis du traitement dépend du plan des locaux.' },
    { q: 'Un gros rongeur est sorti près des poubelles de la résidence : souris ou rat ?', a: 'Gros et dehors, il y a de fortes chances que ce soit un rat. Le gestionnaire doit être prévenu, car le local à déchets et les réseaux relèvent de lui. La page [dératisation à Évry-Courcouronnes](/deratisation/evry-courcouronnes) décrit ce traitement, différent de celui des souris.' },
    { q: 'Que se passe-t-il pendant les jours qui suivent la pose ?', a: 'Vous vivez normalement, en gardant la nourriture enfermée. Ne déplacez ni les pièges ni les postes, même pour le ménage. Si une souris est prise, prévenez-nous. Des crottes peuvent encore apparaître au début ; c’est leur disparition, constatée sur une surface propre, qui nous permet de conclure.' },
    { q: 'Quelles villes proches d’Évry-Courcouronnes traitez-vous pour les souris ?', a: 'Au nord, [Ris-Orangis](/souris/ris-orangis) ; au sud, [Corbeil-Essonnes](/souris/corbeil-essonnes). Pour les autres communes, la page [souris dans l’Essonne](/souris/essonne) présente notre zone d’intervention. Précisez votre adresse exacte à l’appel, les limites communales étant parfois au milieu d’une rue.' },
    { q: 'La garantie d’un an vaut-elle dans un immeuble où les voisins ne traitent pas ?', a: 'Oui, pour les pièces que nous avons traitées. Si une souris y réapparaît, nous revenons chercher le passage. Nous vous dirons aussi honnêtement si l’origine est hors de votre logement : dans ce cas, le traitement des parties communes devient l’étape suivante.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_EVR, WIKI_VILLE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à Évry-Courcouronnes (91000) : l’essentiel avant d’appeler',
      points: [
        '**Budget** : dès 120 € TTC pour un appartement ; maison, commerce et immeuble sur devis gratuit ([grille](/tarifs/deratisation)).',
        '**Où regarder** : derrière la plinthe de cuisine, sous l’évier, autour des tuyaux.',
        '**Taille du passage** : 6 mm environ, moins que la largeur d’un stylo.',
        '**Preuve la plus fiable** : des crottes de 3 à 6 mm, photographiées avec un repère.',
        '**En immeuble** : prévenir le voisin et le gestionnaire, car les gaines sont partagées.',
        '**Matériel** : pièges, plaques ou postes verrouillés ; version sans raticide possible.',
        '**Après** : passages scellés, attestation, garantie d’un an.',
      ],
    },
    barometre: 'Population, logements et ménages d’Évry-Courcouronnes : Insee, recensement 2023. Quartiers, gares et projet du centre : Wikipédia. Biologie et comportement : universités de Californie et du Nebraska. Notre méthode complète, valable dans toute la région, est décrite sur la page du [service souris](/services/souris).',
    interventionNote: 'Pour voir à quoi ressemble une intervention réelle dans un immeuble, lisez notre récit d’une [souris capturée à Paris 11e](/blog/souris-plaque-engluee-paris-11). Et si vous hésitez sur l’emplacement d’un premier piège, [ce guide de pose](/blog/ou-poser-piege-a-souris) montre les bons angles.',
    methodes: {
      titre: 'Pièges, plaques, postes : quel traitement pour quel logement à Évry-Courcouronnes ?',
      intro: 'Un studio de vingt mètres carrés et une réserve de restaurant ne reçoivent pas le même matériel. Le choix tient à trois questions : qui vit là, combien de place y a-t-il au sol, et peut-on accéder au passage ?',
      items: [
        { t: 'Le piège sous boîtier, pour les petites surfaces', x: 'Il se glisse derrière un meuble et protège les doigts comme les pattes du chat. On sait si quelque chose a été pris sans avoir à regarder l’animal.' },
        { t: 'La plaque engluée, pour les couloirs étroits', x: 'Vingt centimètres entre le mur et le caisson suffisent. Posée à plat contre la paroi, elle montre aussi dans quel sens la souris circule.' },
        { t: 'Le piège connecté, pour les locaux fermés', x: 'Bureau désert le week-end, chambre entre deux locataires : une alerte prévient de la capture sans ouvrir la porte chaque matin.' },
        { t: 'Le poste verrouillé, pour les foyers installés', x: 'Réservé au technicien, il contient un biocide destiné aux professionnels et se place hors de portée, dans une gaine accessible ou un local technique.' },
        { t: 'L’Ekomille, pour se passer de raticide', x: 'Ce [piège multicapture](/services/deratisation-ecologique) enchaîne les prises. Il demande un peu de place, donc plutôt un local commun ou un garage qu’une salle de bains.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des souris à Évry-Courcouronnes avec Allo Nuisible IDF : nos engagements concrets',
      items: [
        { t: 'Lire le bâtiment', x: 'Module, dalle, pierre ou parpaing : la technique de rebouchage dépend du mur, et le technicien vient avec plusieurs matériaux.' },
        { t: 'Dire ce qui dépasse votre porte', x: 'Si la source est dans la gaine ou chez un voisin, vous le saurez, avec les photos pour l’expliquer.' },
        { t: 'Un certificat obligatoire, détenu par chacun', x: 'Nos techniciens possèdent le Certibiocide, exigé pour manier les biocides professionnels.' },
        { t: 'Une estimation sans déplacement', x: 'Trois photos envoyées par WhatsApp permettent en général de chiffrer un appartement.' },
        { t: 'Des horaires de gens qui travaillent', x: 'Soirs, samedis et dimanches sont ouverts à la prise de rendez-vous.' },
        { t: 'Un document à transmettre', x: 'L’attestation d’intervention sert au bailleur, au syndic ou lors d’un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'En attendant le dératiseur à Évry-Courcouronnes : cinq gestes utiles, cinq erreurs',
      faire: [
        'Transférer **riz, pâtes et céréales** dans des boîtes rigides.',
        'Sortir la **poubelle chaque soir**, même à moitié pleine.',
        'Retirer la **plinthe de cuisine** et photographier ce qui s’y trouve.',
        'Noter **l’heure et la pièce** de chaque bruit.',
        'Libérer l’accès au **dessous de l’évier** et à la trappe de baignoire.',
      ],
      eviter: [
        'Boucher la **bouche d’aération** pour couper la route.',
        'Vaporiser un **insecticide**, sans effet sur un rongeur.',
        'Poser des **sachets d’appât** au sol sans boîtier.',
        'Laver à grande eau **avant d’avoir pris des photos**.',
        'Compter sur un **appareil à ultrasons** ([notre avis](/blog/ultrasons-anti-rongeurs-efficaces)).',
      ],
      note: 'Si la souris est encore dans la pièce, fermez la porte, glissez un linge roulé dessous et laissez-la tranquille. La poursuivre la pousse vers un autre recoin et peut la faire passer chez le voisin.',
    },
    tarifsIntro: 'À Évry-Courcouronnes, plus de huit logements sur dix sont des appartements : leur traitement commence à 120 € TTC. Pour un pavillon, une réserve de commerce ou un immeuble entier, nous établissons un devis gratuit après avoir vu les photos ou les lieux. Une urgence le soir ou le week-end se signale par le même numéro.',
    garantie: {
      titre: 'Un an de garantie contre les souris à Évry-Courcouronnes : comment elle s’applique',
      paras: [
        'Dans un immeuble, tout continue de bouger après notre départ : un plombier change une colonne, un voisin emménage, un chantier s’ouvre en face. Si une souris réapparaît dans les pièces traitées au cours des douze mois, appelez-nous. Nous revenons vérifier les scellements et chercher le passage nouveau.',
        'Pour que tout reste clair, prévenez-nous si vous faites percer un mur ou remplacer la cuisine après le traitement. Et ne retirez pas le treillis posé autour d’un tuyau : c’est lui, plus que le piège, qui tient la souris dehors.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux, foyers et syndics d’Évry-Courcouronnes : agir avant que la souris soit vue',
      intro: 'Une ville-préfecture reçoit chaque jour des usagers, des salariés, des étudiants et des voyageurs. Pour un gestionnaire de locaux, l’enjeu est double : traiter vite, et pouvoir montrer que le nécessaire a été fait.',
      items: [
        { t: 'Restaurants et commerces alimentaires', x: 'Inspection de la réserve, de l’arrière-cuisine et de la porte de livraison ; dispositif posé en dehors du service et attestation à présenter en cas de contrôle.' },
        { t: 'Hôtels et résidences', x: 'Traitement de la chambre concernée, des pièces mitoyennes et de l’office où l’on range les petits déjeuners, avec un véhicule discret sur demande.' },
        { t: 'Foyers et Ehpad', x: 'Postes fermés et pièges sous boîtier, hors de portée des résidents, à des horaires convenus avec la direction.' },
        { t: 'Syndics et bailleurs', x: 'Locaux à déchets, caves et gaines accessibles, sur devis, avec une attestation pour informer les occupants.' },
      ],
    },
    prevention: {
      titre: 'Empêcher les souris de revenir : la prévention adaptée aux logements d’Évry-Courcouronnes',
      items: [
        { t: 'Après chaque passage d’artisan', x: 'Fibre, chaudière, robinetterie : demandez que le percement soit refermé au mortier, pas seulement caché par une rosace.' },
        { t: 'Dans un studio', x: 'Gardez le dessous du lit dégagé et la nourriture en hauteur, dans des boîtes à couvercle dur.' },
        { t: 'Au rez-de-chaussée', x: 'Changez la brosse du bas de porte dès qu’elle laisse voir la lumière.' },
        { t: 'Dans les parties communes', x: 'Signalez une porte de local à déchets qui ne ferme plus : c’est un défaut banal, vite réparé, qui change tout.' },
        { t: 'Sur le balcon ou la terrasse', x: 'Pas de graines en libre-service ni de sac de terreau ouvert contre le mur pendant l’hiver.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Évry-Courcouronnes (91000) : un numéro, tous les jours de la semaine',
      paras: [
        'Une souris dans le lit d’un enfant, des crottes dans la réserve la veille d’une ouverture, un câble dénudé : ces situations méritent un appel immédiat au **07 68 07 72 19**. S’il y a un doute électrique, coupez le circuit au tableau et ne touchez pas au fil. Pour une **urgence**, le premier conseil est donné au téléphone.',
        'Précisez votre quartier, l’étage, la présence d’animaux ou de jeunes enfants et ce que vous avez déjà posé. Avec ces informations, l’exterminateur prépare le matériel qui convient et peut commencer le traitement dès sa venue. WhatsApp fonctionne aussi le soir et le dimanche.',
      ],
    },
    mairieNote: 'Souris ou rats dans un espace public d’Évry-Courcouronnes, terrain laissé sans entretien, dépôt de déchets : signalez-le aux services municipaux, avec l’adresse et une photo. Pour l’intérieur d’un logement ou d’un immeuble privé, c’est au propriétaire, au bailleur ou au syndic de faire intervenir une entreprise.',
  },
}
export default fiche
