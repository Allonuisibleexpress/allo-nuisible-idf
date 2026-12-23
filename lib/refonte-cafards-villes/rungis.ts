import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

// Rungis (94150) : faits tirés de infos_caf.py (geo.api.gouv.fr) et de l’article Wikipédia de la commune (repris dans
// maquettes/outils/derat-blocs/dossiers/rungis.txt). Le marché d’intérêt national est cité comme lieu public, sans y
// prétendre d’intervention. Écartés : nombre d’entreprises et d’emplois de la zone d’activités (absents de l’extrait
// Wikipédia), noms de sociétés, du gestionnaire de la zone et du centre commercial. Logements, ménages et hôtels : Insee RP 2023. Rédigé le 18/12/2026,
// corrigé le 23/12/2026.
const GEO = geo('94065', 'Rungis')
const WIKI = wiki('Rungis', 'MIN, logements collectifs et pavillons, plaine de Montjean, transports, aqueducs, parcs')
const INSEE = { label: 'Insee, dossier complet, Rungis (94065) : logements, ménages et hôtels, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94065' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Maisons du vieux village autour de la place Louis-XIII, immeubles des années 1960 et 1970, pavillons des années 1990, nouveau quartier de la plaine de Montjean, bureaux et hôtels de la zone d’activités : Rungis est petite mais très variée. Le cafard ne s’y cache pas au même endroit selon le bâtiment ; nous commençons donc par le reconnaître, puis par localiser son nid.',
  societe: {
    titre: 'Société de désinsectisation à Rungis (94150) : un village, des immeubles et une zone d’activités',
    paras: [
      'Rungis ne compte que **5 611 habitants** sur **4,20 km²** (Insee), environ **1 340 au km²**. Mais la commune est connue bien au-delà de l’Île-de-France grâce au **marché d’intérêt national**, que Wikipédia décrit comme le premier au monde pour les produits frais. Elle se trouve à sept kilomètres au sud de Paris, à deux kilomètres de l’aéroport d’Orly, au croisement de l’A6, de l’A86 et de la RN 7. Autour du village se sont installés une zone d’activités, des bureaux et une zone hôtelière : l’Insee y recense **11 hôtels** et **1 249 chambres**.',
      'Côté habitat, le parc est partagé : **1 726 appartements** (**62,6 %** des logements) et **1 011 maisons** en 2023, selon l’Insee. Wikipédia situe une vague d’immeubles dans les années 1960 et 1970, puis une vague de pavillons dans les années 1990. Pour les blattes, ce sont deux mondes : en immeuble, la **blatte germanique** peut suivre les conduites d’une cuisine à la suivante ; en maison, on regarde aussi le niveau bas, où la **blatte orientale** entre par les canalisations.',
      'Notre **société de désinsectisation** vient de **Saint-Maurice**, sept jours sur sept ; un passage le soir ou le dimanche coûte le prix d’un passage en journée. À Rungis, nous intervenons aussi contre les [punaises de lit](/punaises-de-lit/rungis), les [souris](/souris/rungis), les [rats](/deratisation/rungis) et les [fourmis](/fourmis/rungis).',
    ],
  },
  chiffres: [
    { valeur: '1 249', texte: 'chambres d’hôtel à Rungis, réparties dans 11 établissements (Insee) : pour une commune de 5 611 habitants, la question des cafards se pose aussi dans les offices, les réserves et les cuisines professionnelles.', source: INSEE },
    { valeur: '62,6 %', texte: 'des logements rungissois sont des appartements en 2023 (Insee). Ce chiffre décrit l’habitat, pas les cafards ; il rappelle qu’en immeuble, il faut aussi se demander ce qui se passe derrière la cloison.', source: INSEE },
    { valeur: '13 à 16 mm', texte: 'pour une blatte germanique adulte : à peine la largeur d’un ongle, de quoi se glisser derrière un joint de réfrigérateur ou sous la plinthe d’une cuisine de restaurant.', source: WIKI_GERMANIQUE },
    { valeur: '7 jours', texte: 'ou davantage : selon l’université de Californie, un gel appât a besoin de ce temps pour que la baisse devienne nette. Un traitement se juge donc sur plusieurs semaines.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Rungis : marché, village, pavillons et nouveau quartier',
    intro: 'Sur quatre kilomètres carrés, Rungis juxtapose le **marché d’intérêt national**, le vieux **village** et sa place Louis-XIII, des rues de **maisons**, le parc de la **Colline Cacao** et la **plaine de Montjean**, où un nouveau quartier sort de terre. Voici comment la question des cafards se pose dans chacun de ces secteurs.',
    zones: [
      {
        nom: 'Le marché d’intérêt national',
        texte: 'Créé lors du transfert des anciennes halles du centre de Paris, décidé dans les années 1960, le **MIN** est en majeure partie situé sur Rungis. On y vend en gros des produits frais, destinés notamment aux commerces et aux restaurants. Pour un restaurateur ou un commerçant, la règle ne dépend pas de l’origine de la marchandise : tout carton, toute cagette ou palette peut transporter une oothèque collée dans un recoin. Ouvrir les colis à la réception, ranger les denrées et sortir les emballages reste la base de la prévention en cuisine ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).',
        photo: photoVille('rungis', 'marche-interet-national.jpg', 'Étalage de fruits et légumes au marché d’intérêt national de Rungis', 'Le **marché d’intérêt national** : pour un commerce de bouche, chaque livraison se contrôle à l’arrivée, quelle que soit sa provenance.', 'Nick Saltmarsh', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Wholesale_display_Rungis.jpg'),
      },
      {
        nom: 'Le vieux village et la place Louis-XIII',
        texte: 'Connu depuis 1124, le village possède une source dont les eaux partaient vers Paris par les aqueducs ; le **regard Louis-XIII** et les regards de l’aqueduc Médicis en témoignent. Autour de la **place Louis-XIII**, les maisons anciennes et les commerces du centre forment le cœur historique. Dans ce bâti, nous regardons la cave, le cellier et les évacuations avant la cuisine, car c’est le domaine de la **blatte orientale**. Pour un commerce du centre, le passage se cale sur le rideau baissé.',
        photo: photoVille('rungis', 'place-louis-xiii-village.jpg', 'La place Louis-XIII au centre de Rungis', 'La **place Louis-XIII**, au centre du village : dans les maisons anciennes, la cave et les évacuations passent avant les placards.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Place_Louis_XIII_Rungis.jpg'),
      },
      {
        nom: 'Les rues de maisons, de la Pirouette aux pavillons récents',
        texte: 'Maisons mitoyennes de la **rue Pirouette**, pavillons des années 1990 : **36,7 %** des logements rungissois sont des maisons (Insee 2023). La blatte germanique peut y entrer avec les cartons d’un déménagement, les courses ou un appareil d’occasion, puis se fixer derrière le réfrigérateur et sous l’évier. Nous visitons toutes les pièces d’eau, y compris à l’étage, et le garage s’il communique avec la buanderie.',
        photo: photoVille('rungis', 'maisons-pirouette.jpg', 'Maisons mitoyennes à toits de tuiles, volets battants, murets et haies, rue Pirouette à Rungis', 'Les maisons de la **rue Pirouette** : un carton ou un appareil d’occasion peut suffire à introduire des blattes, d’où l’intérêt de regarder avant de ranger.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_17-19_Rue_Pirouette_-_Rungis_(FR94)_-_2022-05-25_-_1.jpg'),
      },
      {
        nom: 'La Colline Cacao et le ru de Rungis',
        texte: 'Le parc de la **Colline Cacao** occupe une ancienne carrière d’argile ; son nom viendrait de coques de cacao déposées là dans les années 1930, et la source du **ru de Rungis** s’y trouve, d’après Wikipédia. Un parc ne fabrique pas de cafards domestiques : la germanique ne vit qu’à l’intérieur. Les insectes bruns que les riverains photographient sur un balcon ou une terrasse peuvent être d’une tout autre espèce. Avant de traiter quoi que ce soit, envoyez-nous l’image ([insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)).',
        photo: photoVille('rungis', 'parc-colline-cacao.jpg', 'Le parc de la Colline Cacao à Rungis', 'Le parc de la **Colline Cacao** : les insectes des pelouses ne sont pas des blattes de cuisine, une photo suffit à les départager.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Parc_Colline_Cacao_Rungis.jpg'),
      },
      {
        nom: 'La plaine de Montjean et le nouveau quartier',
        texte: 'Au sud, du côté de Wissous, l’aménagement de la **plaine de Montjean** est le grand projet de la commune : un nouveau quartier y a été annoncé en 2016 et se construit le long de l’ancienne rigole gallo-romaine. Entre 2017 et 2023, la commune est passée de **2 446 à 2 756 logements** (Insee). Même entre des murs neufs, des blattes peuvent emménager avec vous, au fond d’un carton ou dans le moteur d’un réfrigérateur venu de l’ancien domicile. Vider les cartons dans la semaine et passer une lampe derrière chaque appareil : voilà les deux gestes utiles.',
        photo: photoVille('rungis', 'plaine-de-montjean.jpg', 'La rigole gallo-romaine dans la plaine de Montjean, avec le nouveau quartier en construction', 'La **plaine de Montjean** et son quartier en chantier : dans un logement neuf, les cartons du déménagement sont la première chose à contrôler.', 'Like tears in rain', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rigole_gallo-romaine_dans_la_plaine_de_Montjean_(3),_Rungis.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître un cafard à Rungis : 4 photos pour savoir lequel vous avez',
    intro: 'Le petit cafard clair d’une cuisine d’immeuble et le gros cafard noir d’une cave de maison n’appellent pas les mêmes gestes. Comparez votre insecte à ces photos ; si le doute persiste, montrez-le-nous en image, la réponse est gratuite.',
    items: [
      {
        nom: 'La blatte germanique, celle des cuisines',
        texte: 'Elle mesure **13 à 16 mm**, a une teinte brun clair et deux bandes foncées bien nettes sur le thorax. Sédentaire, elle vit à l’intérieur, au plus près des appareils qui chauffent et des points d’eau : réfrigérateur, four, lave-vaisselle, évier. Dans un immeuble des années 1960 ou 1970 comme dans un studio, c’est la première à envisager ([petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : le petit cafard clair des cuisines, reconnaissable à ses deux rayures.' },
      },
      {
        nom: 'La blatte orientale, grande et sombre',
        texte: 'Un corps verni, presque noir, de **18 à 29 mm**, une marche lente et aucun vol : difficile de la confondre avec la précédente. Son milieu, ce sont les réseaux d’égout, les caves, les tuyaux. Elle dépose ses capsules (**12 à 18 œufs** chacune) non loin de sa nourriture. À Rungis, nous y pensons devant une maison ancienne du village ou un rez-de-chaussée ouvert sur une cave ([gros cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale**, grande et foncée : quand elle paraît, on descend voir la cave.' },
      },
      {
        nom: 'L’oothèque de la germanique',
        texte: 'Un petit étui brun, strié, d’**environ 6 mm**. À l’intérieur, en moyenne une trentaine d’œufs (18 au moins, 50 au plus), et la femelle le garde sur elle jusqu’à l’approche de l’éclosion, qui survient au bout d’une trentaine de jours. C’est pour cette raison qu’un seul passage ne suffit pas toujours : les œufs protégés échappent au premier traitement ([oothèques : les reconnaître](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'L’étui brun que transporte cette **blatte germanique** contient la génération suivante.' },
      },
      {
        nom: 'Les nymphes, ou bébés cafards',
        texte: 'À la sortie de l’œuf, elles font **environ 3 mm** ; leur corps est sombre, sans aile. De loin, on croit voir une fourmi, voire une punaise de lit. En voir de plusieurs tailles révèle des éclosions successives : la colonie s’est installée et se renouvelle ([bébé cafard : le reconnaître](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes de blatte germanique** : minuscules, foncées, sans ailes.' },
      },
    ],
  },
  local: {
    titre: 'Rungis en pratique : immeubles, bureaux, hôtels et cartons',
    paras: [
      'Dans les **immeubles collectifs** construits dans les années 1960 et 1970, les cuisines peuvent être alignées d’un étage à l’autre, sur les mêmes conduites d’eau et d’évacuation. Une colonie installée chez un voisin ressort alors par un tuyau mal rebouché, sous votre évier. Nous traitons votre logement, comblons ce qui peut l’être et mettons par écrit ce que nous avons vu, pour que le syndic ou le gestionnaire puisse agir à l’échelle de l’immeuble.',
      'La **zone d’activités** et ses bureaux, les sièges d’entreprise et la **zone hôtelière** liée à l’aéroport d’Orly posent une autre question que les logements. Une salle de pause avec micro-ondes, une cafétéria, une cuisine d’hôtel ou un local de stockage offrent aux blattes chaleur, eau et miettes. Nous y passons quand les lieux sont vides, et le gestionnaire du site reçoit un rapport.',
      'La commune est très bien desservie : gare **Rungis - La Fraternelle** sur le RER C, ligne 14 du métro à **Thiais-Orly**, et six arrêts du **tramway T7**, de « Porte de Rungis » à « La Fraternelle », d’après Wikipédia. Ce ne sont pas les voyageurs qu’il faut regarder, mais ce qui entre chez vous : cartons, sacs de courses, appareils, meubles de récupération. C’est donc à l’arrivée des marchandises que se joue la prévention ([cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions)).',
      'Rungis bouge aussi côté habitants : en 2023, **360 ménages** (**14,4 %**) vivaient dans leur logement depuis moins de deux ans, selon l’Insee. Un emménagement est un bon moment pour regarder : avant de remplir les placards, passez une lampe sous l’évier, derrière la plinthe de la cuisine et autour des tuyaux. Des grains noirs, une petite capsule brune ou des peaux vides valent une photo datée, envoyée au propriétaire si vous louez, et à nous pour identifier l’insecte.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Rungis (94150) : notre méthode de la photo au contrôle',
    etapes: [
      { t: 'Une image pour commencer', x: 'Vous nous montrez l’insecte, ses déjections ou une capsule, par WhatsApp ou au téléphone. Nous en déduisons l’espèce et la zone à traiter, puis le prix. Le premier tarif, **120 € TTC**, vaut pour un T1 ou un T2 ; maison, commerce et bureau reçoivent un devis gratuit ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'La recherche du nid', x: 'Le technicien inspecte l’arrière et le dessous de l’électroménager, les charnières de placards, les passages de canalisations et les plinthes. En immeuble, il note les points de communication avec les logements voisins ; en maison, il descend à la cave ou au garage ; dans un local professionnel, il examine réserve, office et vestiaires.' },
      { t: 'Le traitement', x: 'Gel appât professionnel, posé point par point là où nous trouvons des traces ; **insecticide professionnel** pulvérisé dans les fissures par un technicien **Certibiocide** si la colonie est grande ou si l’orientale occupe une cave ; **vapeur sèche** pour les joints et les recoins proches des denrées, sans produit.' },
      { t: 'Le suivi', x: 'Les nymphes sorties des oothèques après notre passage peuvent relancer la colonie : un contrôle, avec complément si nécessaire, est réalisé selon ce que prévoit le devis. La **garantie** court sur un an, et l’attestation reste dans votre dossier, que vous soyez occupant, bailleur ou restaurateur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Rungis (94150) : cinq situations types',
    cas: [
      { t: 'L’appartement relié aux voisins', x: 'Imaginons des blattes qui reviennent malgré vos efforts : la colonie peut vivre dans les conduites ou chez un voisin. Vos pièces d’eau sont traitées, les passages de tuyaux accessibles comblés, et un constat vous permet de demander au syndic une action sur les logements reliés.' },
      { t: 'La maison du village et sa cave', x: 'De gros insectes noirs au rez-de-chaussée, surtout la nuit : la blatte orientale est la première hypothèse. Le technicien descend à la cave, vérifie chaque siphon, traite le niveau bas, puis vous montre les traversées de canalisations à boucher.' },
      { t: 'La salle de pause d’un bureau', x: 'Micro-ondes, machine à café, réfrigérateur partagé : l’espace détente d’un bureau peut abriter une colonie entière. Nous traitons hors des heures de travail, sans gêner les équipes, et laissons des consignes simples pour l’entretien du coin cuisine.' },
      { t: 'La cuisine d’un restaurant ou d’un hôtel', x: 'Plonge, moteurs de froid, dessous des fourneaux : une cuisine professionnelle reste chaude et humide en permanence. Nous écrivons un plan de lutte, fixons des passages réguliers et tenons le registre : de quoi répondre au règlement (CE) n° 852/2004.' },
      { t: 'L’emménagement à la plaine de Montjean', x: 'Exemple type : un logement neuf, et des blattes après quelques semaines. Elles ont pu voyager dans les cartons ou un appareil. Traitement au gel de la cuisine, cartons évacués, contrôle ensuite ; plus on agit tôt, moins il y a de pièces à traiter ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Rungis : qui doit payer le traitement ?',
    paras: [
      'En 2023, l’Insee compte à Rungis **60,4 %** de résidences principales occupées par leur propriétaire et **37,6 %** par un locataire. Dans une maison occupée par son propriétaire, c’est lui qui commande et paie le traitement. En appartement, tout dépend de l’endroit d’où viennent les blattes.',
      'Vous louez ? L’article 6 de la loi du 6 juillet 1989 demande au bailleur un logement « exempt de toute infestation d’espèces nuisibles et parasites ». Des cafards présents dès l’entrée dans les lieux relèvent donc, en principe, du **propriétaire**. Apparus bien plus tard et liés à l’usage du logement, ils peuvent être à votre charge. Dans tous les cas, commencez par lui écrire, avec la date et des photos.',
      'Local à poubelles, caves, gaines : dans les **parties communes**, l’initiative revient au syndic ou au bailleur, et la dépense figure parmi les **charges récupérables** (service-public.fr). Notre constat écrit appuie votre demande. Si la discussion bloque, l’**ADIL** vous informe sur vos droits et un **conciliateur de justice** aide à trouver un accord, sans trancher ([nuisibles en location : qui paie](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement contre les cafards à Rungis ?', a: 'Le tarif commence à **120 € TTC**, pour un appartement d’une ou deux pièces. Au-delà, ou pour un local professionnel, nous établissons un devis gratuit d’après la surface, l’espèce et l’ampleur. Vous avez le montant avant notre venue ([prix des traitements](/tarifs/cafards)).' },
    { q: 'Pouvez-vous intervenir en urgence à Rungis un soir ou un dimanche ?', a: 'Oui, soirs et dimanches compris, au tarif habituel. En cas d’urgence, composez le **07 68 07 72 19** : nous cherchons avec vous le premier créneau possible.' },
    { q: 'J’habite un immeuble des années 1960 ou 1970 : pourquoi les cafards reviennent-ils ?', a: 'Une explication possible : des cuisines superposées, reliées par les mêmes conduites. Traiter un seul logement laisse alors la colonie du voisin intacte. Prévenez le syndic ou le bailleur par écrit, faites reboucher le tour des tuyaux et demandez que les logements voisins soient vérifiés.' },
    { q: 'Je vis dans une maison du vieux village : par où entrent les gros cafards noirs ?', a: 'Regardez d’abord la cave, les regards et les évacuations peu utilisées, dont le siphon a pu sécher. La blatte orientale suit l’humidité des canalisations. Remettez de l’eau dans les siphons, bouchez les traversées de tuyaux, puis faites inspecter la cave.' },
    { q: 'Je viens d’emménager dans le nouveau quartier de la plaine de Montjean : est-ce normal de voir des blattes ?', a: 'Ce n’est pas normal, mais cela peut arriver : cartons, électroménager et meubles venus de l’ancien domicile peuvent en transporter. Videz et sortez les cartons, examinez l’arrière des appareils, et contactez-nous dès les premiers individus.' },
    { q: 'Les cafards peuvent-ils venir du marché d’intérêt national jusqu’à chez moi ?', a: 'Rien ne permet de le dire, et habiter près du marché ne suffit pas à avoir des blattes. Ce qui peut en introduire, ce sont des emballages et des objets (cartons, cagettes, appareils), quelle que soit leur provenance. Le bon réflexe est de contrôler ce qui entre dans la cuisine.' },
    { q: 'Traitez-vous les bureaux et salles de pause de la zone d’activités ?', a: 'Oui, tôt le matin, le soir ou le week-end, pour ne déranger personne. Nous commençons par le coin cuisine : micro-ondes, machine à café, réfrigérateur partagé, poubelle de tri. Le gestionnaire reçoit ensuite un compte rendu.' },
    { q: 'Je gère un restaurant ou un hôtel à Rungis : que dois-je prévoir ?', a: 'Des procédures écrites contre les nuisibles, que le règlement (CE) n° 852/2004 demande dès que l’on sert des repas. Nous préparons le plan, choisissons avec vous des horaires sans clientèle et laissons registre et attestation sur place. En hôtel, cuisine et office passent en premier, puis les chambres signalées.' },
    { q: 'Des insectes bruns près du parc de la Colline Cacao : sont-ce des cafards ?', a: 'Pas forcément. La petite blatte des cuisines vit à l’intérieur, et d’autres insectes bruns peuvent lui ressembler. Une image nette, de dessus, nous permet de vous répondre gratuitement et de vous dire s’il faut agir.' },
    { q: 'Quelle différence entre la blatte germanique et la blatte orientale ?', a: 'Trois critères suffisent. La taille : 13 à 16 mm pour la germanique, 18 à 29 mm pour l’orientale. La couleur : brun clair à deux rayures contre brun-noir verni. Le lieu : une cuisine ou une salle de bains d’un côté, une cave ou une évacuation de l’autre.' },
    { q: 'En combien de temps le gel fait-il effet ?', a: 'Il faut compter **une semaine, parfois plus**, pour une baisse franche (université de Californie). Ne concluez donc pas à un échec si des insectes sortent encore au début : ils viennent se nourrir du gel. Notez où vous les voyez, cela aide le technicien au contrôle.' },
    { q: 'Puis-je utiliser un spray ou un fumigène en attendant ?', a: 'Mieux vaut éviter. Le produit pousse les insectes vers les cloisons ou l’appartement d’à côté, et contamine l’appât que nous poserons ensuite. Si c’est déjà fait, dites-nous dans quelle pièce et quel jour ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'J’ai trouvé une capsule brune derrière le micro-ondes : que faire ?', a: 'C’est probablement une **oothèque**, l’enveloppe des œufs. Photographiez-la, enfermez-la dans un sac que vous jetez à l’extérieur, et signalez-la-nous : elle peut indiquer que des blattes se reproduisent dans la pièce, ou qu’un appareil en a apporté.' },
    { q: 'Quels risques les cafards font-ils courir à la santé ?', a: 'Le risque documenté tient aux **allergènes** des blattes, qui peuvent aggraver un asthme (Wikipédia). Un insecte passé par une évacuation peut aussi souiller un plan de travail. Lavez la surface avant de cuisiner et gardez les aliments sous couvercle.' },
    { q: 'Doit-on quitter le logement pendant le traitement ?', a: 'Non pour un traitement au gel. En cas de pulvérisation, comptez quelques heures dehors, puis ouvrez les fenêtres au retour ; signalez-nous à l’avance un bébé, une grossesse ou un animal. La durée d’absence dépend du produit et vous est donnée avant le passage.' },
    { q: 'Avez-vous une méthode sans insecticide ?', a: 'Oui, la **vapeur sèche** : sa chaleur tue les insectes et les œufs qu’elle atteint, sans laisser de produit près des denrées. Une colonie logée dans une conduite est hors de sa portée ; dans ce cas, nous vous proposons le gel.' },
    { q: 'Comment préparer mon appartement avant votre venue ?', a: 'Trois choses : libérez le meuble sous l’évier, écartez du mur ce qui peut l’être, mettez la nourriture sous couvercle. Et deux à ne pas faire : pulvériser un insecticide, ou lessiver les plinthes la veille, car les traces nous guident.' },
    { q: 'Que prévoit votre garantie à Rungis ?', a: 'Un nouveau passage si des blattes reviennent dans une pièce traitée au cours de l’**année** qui suit. Appelez dès le premier insecte, sans rien pulvériser. Si la source se trouve chez un voisin, nous l’écrivons, et ce document appuie votre courrier au syndic.' },
    { q: 'Intervenez-vous dans les communes voisines de Rungis ?', a: 'Oui, dans les communes du Val-de-Marne qui la touchent, à savoir [Chevilly-Larue](/cafards/chevilly-larue), [Thiais](/cafards/thiais) et [Fresnes](/cafards/fresnes), et plus largement dans le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment obtenir un devis à Rungis ?', a: 'Le plus rapide est une photo sur WhatsApp, avec le type de lieu (appartement, maison, hôtel, bureau) et le nombre de pièces. Par téléphone, c’est le **07 68 07 72 19**. Le devis écrit est gratuit, et vous restez libre de l’accepter ou non.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI,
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
      titre: 'Traitement des cafards à Rungis (94150) : les 7 points à retenir',
      points: [
        '**Prix** : 120 € TTC au départ, en T1 ou T2 ; devis gratuit pour le reste, de la maison à l’hôtel ([tarifs](/tarifs/cafards)).',
        '**Immeuble ou maison** : en appartement, les blattes passent par les conduites ; en maison, elles restent dans le logement ou montent de la cave.',
        '**Identification d’abord** : le petit cafard clair se cherche en cuisine, le gros noir à la cave et près des évacuations.',
        '**Gel appât** en priorité, **pulvérisation ciblée** si besoin, **vapeur sèche** près des denrées.',
        '**Professionnels** : les hôtels, restaurants et bureaux reçoivent un plan écrit et un registre de suivi.',
        '**Garantie d’un an**, avec un constat écrit à garder.',
        '**Sept jours sur sept**, sans majoration le soir ni le dimanche.',
      ],
    },
    barometre: 'Les données sur les blattes reprises ici (taille, ponte, délai d’action du gel) viennent de l’université de Californie et de Wikipédia, les chiffres de logement et d’hôtellerie de l’Insee, les règles juridiques de Légifrance, d’EUR-Lex et de service-public.fr. À lire ensuite : [les limites du gel vendu en magasin](/blog/gel-anti-cafard-ne-marche-pas) et notre présentation des [traitements contre les cafards et les blattes](/services/cafards-blattes).',
    interventionNote: 'Des photos de nos chantiers figurent plus bas. Pour savoir si l’insecte observé est bien une jeune blatte : [bébé cafard, le reconnaître](/blog/bebe-cafard-reconnaitre).',
    methodes: {
      titre: 'Logement, bureau, hôtel : quel traitement des cafards choisir à Rungis ?',
      intro: 'Un appartement d’immeuble, une maison du village et l’office d’un hôtel n’ont pas les mêmes contraintes d’horaires, de surface ni d’aliments. Voici nos outils, et ce qui nous fait choisir l’un plutôt que l’autre.',
      items: [
        { t: 'Le gel appât', x: 'Un appât que les blattes mangent, puis transmettent à leurs congénères au fond de l’abri. Il se pose sans vider la pièce, ce qui convient à un logement occupé comme à une cuisine d’hôtel. L’université de Californie lui attribue de meilleurs résultats qu’aux pulvérisations.' },
        { t: 'La pulvérisation ciblée', x: 'Utilisée contre les colonies importantes ou la blatte orientale en cave : le technicien **Certibiocide** dépose un produit à effet rémanent au ras des murs et autour des canalisations. Aucune surface où l’on prépare à manger n’est traitée.' },
        { t: 'La vapeur sèche', x: 'De la chaleur, très peu d’eau, aucun produit : elle détruit insectes et œufs là où la buse passe, joint de carrelage ou dos d’un four. Elle trouve sa place dans les cuisines professionnelles et près des denrées.' },
        { t: 'Le colmatage', x: 'En immeuble surtout, un tour de tuyau ouvert ou un coffrage mal fermé peut relier deux logements. Le technicien les note pendant la visite et vous dit lesquels combler en priorité.' },
        { t: 'Les produits à éviter', x: 'Un fumigène déplace la colonie ; une poudre maison ne touche pas les œufs protégés par leur capsule ([remèdes maison : ce qu’ils valent](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
      ],
    },
    pourquoi: {
      titre: 'Ce que vous pouvez attendre de notre société de désinsectisation à Rungis',
      items: [
        { t: 'Un prix fixé avant la visite', x: '120 € TTC au départ pour un petit appartement ; pour le reste, un devis écrit d’après vos photos.' },
        { t: 'Des logements et des locaux variés', x: 'Appartements, maisons, bureaux, hôtels, restaurants : nous adaptons l’intervention au bâtiment.' },
        { t: 'Une identification précise', x: 'Germanique ou orientale : l’espèce détermine où chercher et comment traiter.' },
        { t: 'Des techniciens certifiés', x: 'Le **Certibiocide** est leur certification ; les produits employés sont autorisés en France et posés à l’écart des enfants et des animaux.' },
        { t: 'Un document utile', x: 'Un constat écrit dit ce qui a été traité et par où les insectes ont pu passer. Un syndic comme un inspecteur peut le lire.' },
        { t: 'Des horaires souples', x: 'Soirées, samedis et dimanches sans majoration, et passages hors activité pour les professionnels.' },
      ],
    },
    attente: {
      titre: 'En attendant notre passage à Rungis : ce qui aide, ce qui nuit',
      faire: [
        'Mettre sous couvercle ce qui se mange, **croquettes** du chat comprises.',
        'Laisser l’**évier** sec avant d’aller se coucher.',
        'Sortir la **poubelle** tous les jours, couvercle fermé.',
        'Vider et évacuer les **cartons** dès qu’ils sont déballés.',
        'Photographier un **insecte** ou une capsule pour le devis.',
      ],
      eviter: [
        'Pulvériser un **spray** ou lancer un **fumigène**.',
        'Effacer les traces en lessivant les **plinthes** la veille.',
        'Descendre à la cave un **appareil infesté**.',
        'Laisser une **gamelle** pleine la nuit.',
        'Attendre que **l’hiver** règle le problème : le logement est chauffé.',
      ],
      note: 'Des blattes autour d’une bonde ou d’un lavabo ? Notre article sur [les cafards des canalisations](/blog/cafards-salle-de-bain-canalisations) explique par où elles passent.',
    },
    tarifsIntro: 'À Rungis, un T2 du village et la cuisine d’un hôtel ne demandent pas le même travail : type de lieu, pièces atteintes et espèce font le prix, donné avant la visite.',
    garantie: {
      titre: 'Des cafards à nouveau à Rungis ? Notre garantie',
      paras: [
        'Si des blattes reviennent, la première visite sert à comprendre pourquoi. En immeuble, nous pensons à un **voisin** non traité ou à une conduite commune ; en maison, à une cave ou à un siphon sec. D’autres causes existent : capsules écloses après notre passage, denrées laissées accessibles, spray appliqué sur le gel.',
        'La garantie dure **un an** et porte sur les pièces traitées : nous revenons constater, puis traiter de nouveau. Quand la source est extérieure à votre logement, notre rapport vous aide à obtenir du syndic ou du bailleur un traitement plus large.',
      ],
    },
    pros: {
      titre: 'Bureaux, hôtels, restaurants et commerces de Rungis : un suivi contre les cafards',
      intro: 'Dès que l’on prépare ou vend des aliments, le règlement (CE) n° 852/2004 demande des procédures contre les nuisibles. Pour les autres locaux, un suivi régulier évite qu’une salle de pause devienne un foyer.',
      items: [
        { t: 'Restaurants et cuisines d’hôtel', x: 'Avec 11 hôtels sur la commune (Insee), l’enjeu est concret : plonge, fourneaux et moteurs de froid se traitent quand le service est terminé, puis chaque passage est consigné.' },
        { t: 'Bureaux de la zone d’activités', x: 'Salles de pause et cafétérias : passages hors des heures de travail, rapport écrit pour le gestionnaire.' },
        { t: 'Commerces du village', x: 'Réserves, vitrines réfrigérées, livraisons : contrôle régulier et gel dans les zones chaudes.' },
        { t: 'Syndics et bailleurs', x: 'Les logements reliés entre eux sont vus dans la même campagne, avec le local à poubelles, et chaque visite laisse un compte rendu.' },
      ],
    },
    prevention: {
      titre: 'Prévention : garder un logement ou un bureau sans cafards à Rungis',
      items: [
        { t: 'L’humidité', x: 'Une fuite sous l’évier se répare sans attendre ; un siphon oublié se remplit d’un verre d’eau par semaine.' },
        { t: 'Les denrées', x: 'Boîtes fermées, gamelle rangée la nuit, miettes ramassées sous les appareils.' },
        { t: 'Les passages', x: 'En immeuble surtout, combler au mastic le tour des tuyaux, sous l’évier et derrière les toilettes.' },
        { t: 'Les cartons', x: 'Ne pas les stocker : déballer, plier, sortir.' },
        { t: 'La surveillance', x: 'Un piège collant près de la machine à café du bureau, un autre derrière le réfrigérateur de la maison : on les relève une fois par mois.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Rungis (94150) : notre exterminateur joignable 7 jours sur 7',
      paras: [
        'Une cuisine d’hôtel la veille d’une inspection, des insectes en plein jour près d’un biberon, une salle de pause fermée aux salariés : dites-nous le degré d’**urgence** dès l’appel, nous organisons le planning en conséquence, week-end compris.',
        'Le numéro est le **07 68 07 72 19**, et WhatsApp reçoit vos photos. L’**exterminateur de cafards** charge à Saint-Maurice de quoi traiter tout de suite : appât, pulvérisateur, vapeur.',
      ],
    },
    mairieNote: 'À Rungis, prévenez d’abord le syndic ou le bailleur, par écrit, quand des blattes occupent un local à poubelles ou une cage d’escalier. Si l’immeuble devient insalubre et que personne ne bouge, un courrier à la mairie est possible.',
  },
}

export default fiche
