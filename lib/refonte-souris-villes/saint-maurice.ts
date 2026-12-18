import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Saint-Maurice : refonte du 18/12/2026. Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/saint-maurice.txt et infos.py ; faits sur la souris : sources de lib/refonte-souris-commun.ts.
const GEO = geo('94069', 'Saint-Maurice')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Immeubles serrés entre la Marne et l’A4, maisons du Plateau face au bois de Vincennes, cuisines d’un grand domaine hospitalier : à Saint-Maurice, la ville où notre entreprise a sa base, la souris trouve des abris sur chacun des 1,45 km² de la commune. Nous remontons jusqu’à son nid, la piégeons, puis fermons les trous par lesquels elle circule.',
  societe: {
    titre: 'Société de dératisation à Saint-Maurice (94410) : nos techniciens partent d’ici',
    paras: [
      'Saint-Maurice est notre ville : c’est ici que se trouve la base d’Allo Nuisible IDF. La commune compte **14 506 habitants** sur **1,45 km²** (Insee), soit au-delà de **10 000 habitants par km²**. Elle occupe la rive droite de la **Marne**, en amont immédiat du confluent avec la Seine, puis grimpe vers le **plateau de Gravelle** et le **bois de Vincennes**. Au milieu, l’**A4** la traverse dans le sens de la longueur. Pour une souris, cela fait quatre milieux collés les uns aux autres : les berges, les talus de l’autoroute, les immeubles et les jardins.',
      'La souris domestique pèse de **11 à 30 g** (Wikipédia) et se contente d’un trou de **6 mm** pour entrer dans un bâtiment (université de Californie). Elle peut même se passer de point d’eau, l’humidité de ce qu’elle mange lui suffit. Dans une commune aussi resserrée, où les immeubles se touchent et partagent caves, colonnes et vides techniques, elle change de logement sans jamais mettre le nez dehors. Notre **société de dératisation** se pose donc toujours la même question avant tout traitement : d’où vient-elle, et par où passe-t-elle ?',
      'Nos techniciens **Certibiocide** interviennent tous les jours de la semaine, y compris le soir et le week-end, et la proximité facilite les visites de contrôle. Les rats des berges et des regards ont leur propre page : [dératisation à Saint-Maurice](/deratisation/saint-maurice). Si ce sont de petits insectes qui sautent sur le chat, lisez plutôt [puces à Saint-Maurice](/puces/saint-maurice) ; pour les insectes des cuisines, [cafards à Saint-Maurice](/cafards/saint-maurice).',
    ],
  },
  chiffres: [
    { valeur: '10 019 hab/km²', texte: 'à Saint-Maurice selon les données Insee. Immeubles mitoyens, caves voisines, colonnes communes : pour un rongeur de 20 grammes, ce sont des liaisons discrètes d’un logement à l’autre.', source: GEO },
    { valeur: '3 km', texte: 'et un peu plus : la longueur de Marne que borde la commune, d’après Wikipédia. Berges, chemin de halage et talus dessinent une bande verte au pied des immeubles du quai.', source: wiki('Saint-Maurice (Val-de-Marne)', 'Marne, bras de Gravelle, A4, plateau, quartiers, hôpitaux') },
    { valeur: '40 sorties', texte: 'par jour au plus pour une souris, surtout avant l’aube et après la tombée de la nuit, selon l’université du Nebraska : c’est le soir qu’on l’entend gratter dans les doublages.', source: NEBRASKA_G1105 },
    { valeur: '5 à 10', texte: 'portées annuelles possibles, de 5 ou 6 souriceaux en moyenne, d’après l’université de Californie : un couple qui passe l’hiver dans une cave chauffée devient vite une colonie.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Saint-Maurice : sept quartiers, cinq façons d’entrer chez vous',
    intro: 'Wikipédia recense sept quartiers : l’**Écluse**, **Gravelle**, le **Plateau**, le **Centre**, le **Val d’Osne**, l’**Ancienne gendarmerie** et le **Panoramis**. Nous les regroupons ici en cinq secteurs, parce que les souris n’y entrent pas par les mêmes portes et que le traitement change d’un secteur à l’autre.',
    zones: [
      {
        nom: 'Les bords de Marne : l’Écluse, le quai et le chemin de halage',
        texte: 'Le **chemin du Moulin des Corbeaux**, ouvert aux piétons et aux cyclistes, suit la Marne en partie sous les ouvrages de l’**A4**. Entre la rivière et l’autoroute, la végétation des berges et les talus abritent des rongeurs toute l’année. Le surmulot y est chez lui ; la souris domestique, elle, recherche la chaleur des immeubles riverains, de l’**Écluse** jusqu’au quai. Elle se glisse par un soupirail mal grillagé, une gaine de câble ou un bas de porte de cave, puis remonte le long des colonnes. Avant de poser quoi que ce soit, nous mesurons les crottes : une souris laisse des grains de 3 à 6 mm, un rat des crottes nettement plus longues.',
        photo: photoVille('saint-maurice', 'chemin-du-moulin-des-corbeaux.jpg', 'Le chemin du Moulin des Corbeaux le long de la Marne à Saint-Maurice, sous l’A4', 'Le **chemin du Moulin des Corbeaux**, sous l’A4 : talus et berges abritent des rongeurs, et les caves des immeubles voisins ne sont qu’à quelques pas.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Moulin_Corbeaux_-_Saint-Maurice_(FR94)_-_2020-08-24_-_4.jpg'),
      },
      {
        nom: 'Gravelle et son bras de Marne, le long de la rue du Maréchal-Leclerc',
        texte: 'Au nord de l’autoroute, le **bras de Gravelle**, bras secondaire de la Marne, longe la **rue du Maréchal-Leclerc**. Là où l’eau, les arbres des rives et les jardins se rejoignent, la souris vit à la frontière du dehors et du dedans : une pile de bûches, un abri de jardin, un garage resté ouvert le soir, puis la cuisine. Dans une maison avec **cave**, chaque fissure au pied de la façade compte. Ici, notre traitement commence par le tour extérieur : grilles d’aération, seuils, passages de tuyaux et de câbles.',
        photo: photoVille('saint-maurice', 'bras-de-gravelle-hiver.jpg', 'Le bras de Gravelle en hiver, avec l’église des Saints-Anges-Gardiens derrière les arbres', 'Le **bras de Gravelle** en hiver : quand le froid s’installe, les souris des jardins riverains cherchent un garage ou une cave tempérée.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bras_de_Gravelle_%C3%A9glise_des_Sts-_Anges_gardiens.jpg'),
      },
      {
        nom: 'Le Plateau, face au bois de Vincennes',
        texte: 'En haut de la ville, le **plateau calcaire de Gravelle** domine la vallée et touche le **bois de Vincennes**. Au XVIIe siècle, une partie de ces terres a été prise pour agrandir le domaine royal du bois (Wikipédia). Aujourd’hui, l’**avenue de Gravelle** aligne maisons et petites résidences face aux arbres. La souris n’a qu’une rue à traverser : feuilles mortes, haies, compost, puis un sous-sol de maison ou un local à vélos. **Garages**, **vides sanitaires** et cabanons sont les premiers visités. Le traitement passe par des pièges contre les murs, puis par la fermeture des ouvertures au grillage à mailles de 6 mm.',
        photo: photoVille('saint-maurice', 'avenue-de-gravelle.jpg', 'Deux maisons jumelées en brique, toit d’ardoise et lucarnes, sur l’avenue de Gravelle', 'Ces **maisons jumelées de l’avenue de Gravelle** regardent le bois : soupiraux, seuils de garage et lucarnes sont chacun une porte possible pour une souris venue des sous-bois.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Jumel%C3%A9es_118-119_Avenue_Gravelle_-_Saint-Maurice_(FR94)_-_2021-02-16_-_1.jpg'),
      },
      {
        nom: 'Le domaine hospitalier et l’hôpital Esquirol',
        texte: 'Un vaste domaine de la commune est occupé par les **Hôpitaux Paris Est Val-de-Marne**, issus du regroupement de l’hôpital national de Saint-Maurice et de l’hôpital **Esquirol**, héritier de la « Maison royale de Charenton » fondée pour accueillir malades et aliénés. Soins de suite et de réadaptation, psychiatrie, maternité : un tel ensemble réunit cuisines, réserves, locaux techniques et espaces verts. Sur ce genre de site, le traitement se prépare avec les services techniques : postes sécurisés et numérotés, plan de pose, registre des relevés, attestation à chaque visite.',
        photo: photoVille('saint-maurice', 'chapelle-hopital-esquirol.jpg', 'Façade de la chapelle de l’hôpital Esquirol', 'Autour de la **chapelle d’Esquirol**, les cuisines et les réserves d’un grand domaine demandent un suivi des souris planifié et tracé.', '74laprune', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chapelle_hopital_St-Maurice.jpg'),
      },
      {
        nom: 'Le Centre, le Val d’Osne, l’Ancienne gendarmerie et le Panoramis',
        texte: 'Le **Centre** et le **Val d’Osne**, dont le nom rappelle les religieuses bénédictines installées après la démolition du temple protestant en 1685, rassemblent immeubles, commerces et écoles. À l’**Ancienne gendarmerie**, résidences et maisons partagent caves, parkings et jardins. Au **Panoramis**, près de la gare RER A de Joinville-le-Pont, pavillons et bureaux ont été démolis à partir de 2017 pour faire place à des immeubles : ce type de chantier déloge les rongeurs, qui se réfugient chez les voisins. Dans ces copropriétés, la souris emprunte les gaines, et c’est avec le syndic que se décide le traitement des caves et des colonnes.',
        photo: photoVille('saint-maurice', 'square-du-val-d-osne.jpg', 'Pelouse, massifs, cèdre et bancs du square du Val-d’Osne à Saint-Maurice', 'Le **square du Val-d’Osne** : pelouse et massifs au pied des immeubles, d’où une souris attend la nuit pour rejoindre le local poubelles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Val_Osne_-_Saint-Maurice_(FR94)_-_2021-02-16_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris ou pas souris ? Identifier l’intrus à Saint-Maurice en 4 photos',
    intro: 'La souris domestique se montre peu : elle est surtout active au crépuscule et dans les heures qui précèdent le lever du jour (université du Nebraska). À Saint-Maurice, on la découvre plutôt par ses traces, dans un placard d’immeuble du quai ou au fond d’un garage du Plateau. Quatre indices à vérifier, avant de nous envoyer une photo :',
    items: [
      {
        nom: 'Mus musculus, la souris grise',
        texte: 'Corps et queue réunis, elle mesure **13 à 18 cm**, la queue comptant à elle seule **7,5 à 10 cm** (université de Californie). Elle saute à **25 cm** environ et peut sortir de son abri une **quarantaine de fois par jour** au maximum (université du Nebraska). Un jeune rat peut prêter à confusion : une photo nette permet de trancher sans se déplacer ([rat ou souris : comment trancher](/blog/rat-ou-souris-comment-reconnaitre)).',
        photo: { ...PH_SOURIS, legende: 'La **souris grise**, telle qu’on l’aperçoit filer le long d’une plinthe, à l’Écluse comme sur le Plateau.' },
      },
      {
        nom: 'Des crottes en grains de riz',
        texte: 'Une seule souris en dépose entre **50 et 75** chaque jour, longues de **3 à 6 mm** (université du Nebraska), le long des parois et dans les tiroirs. Surtout, pas de balai : Santé publique France range la souris parmi les rongeurs réservoirs de la **leptospirose**, et la **salmonellose** figure aussi parmi les maladies citées par l’université de Californie. Pour les comparer à celles d’un rat : [notre guide des crottes](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à côté de pièces de monnaie : la photo à reproduire chez vous pour que nous identifiions le rongeur à distance.' },
      },
      {
        nom: 'Un placard visité, un nid caché',
        texte: 'Emballages grignotés, carton effrité, odeur **musquée** à l’ouverture de la porte : la souris fait ses provisions. Pour son nid, elle déchiquette papier, isolant ou tissu et l’installe derrière un tiroir, dans le doublage d’une cloison ou au fond d’un carton de cave. Les premiers gestes à adopter : [souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Des **crottes au fond d’un placard**, contre la cloison : dans une cuisine de Saint-Maurice, nous regardons aussi derrière le lave-vaisselle et sous l’évier.' },
      },
      {
        nom: 'La fente par où elle passe',
        texte: 'Dès qu’une ouverture atteint **6 mm**, la souris passe (université de Californie) : pourtour d’un tuyau d’évier, dessous de porte de cave, joint creusé au pied d’un mur ancien, grille d’aération cassée. Pour boucher durablement, l’université du Nebraska recommande le **treillis de cuivre**, la **fibre d’inox**, un **grillage de 6 mm** de maille ou le **mortier**. La paille de fer, elle, rouille vite.',
        photo: { ...PH_FENTE, legende: 'Une **souris cachée entre une pierre et un mur** : sur une maison de Gravelle ou du Plateau, chaque joint de façade abîmé mérite un coup d’œil.' },
      },
    ],
  },
  local: {
    titre: 'Saint-Maurice vu par une souris : rivière, autoroute, plateau et vieux murs',
    paras: [
      'L’histoire de la ville explique une partie de ses passages. L’**A4** a été construite en 1974-1975 sur un tronçon de route nationale, lui-même posé sur le tracé du **canal de Saint-Maurice**, comblé au début des années 1950 (Wikipédia). Le long de cette saignée, talus plantés, murs de soutènement et ouvrages de béton servent d’abri aux rongeurs. Quand le froid arrive, une souris cherche plus chaud, et la cave d’un immeuble riverain n’est qu’à quelques mètres. Sur les résidences qui bordent l’autoroute, nous inspectons donc d’abord les sous-sols.',
      'Le climat local, classé par Météo-France en océanique altéré aux hivers froids, pousse les souris vers l’intérieur à la mauvaise saison. Dehors, elles vivent moins d’un an ; à l’abri, deux à trois ans (Wikipédia). Une femelle peut avoir **5 à 10 portées par an**, de 5 ou 6 petits environ, après 18 à 21 jours de gestation, et ses jeunes peuvent se reproduire à **5 ou 6 semaines** (université de Californie). Deux souris arrivées dans une cave à l’automne auront donc eu plusieurs portées avant les beaux jours.',
      'Appelée Charenton-Saint-Maurice jusqu’en 1843 (Wikipédia), la commune mêle les époques : maisons anciennes avec cave, immeubles anciens et récents sur le quai de la République, constructions neuves au Panoramis. Ces bâtis posent des problèmes différents. Dans l’ancien, la souris circule par les planchers, les doublages et les fissures ; dans le récent, par les gaines techniques, les plafonds des parkings et les trappes de visite. Notre traitement s’adapte au bâtiment, et non l’inverse.',
      'Petite par la surface, Saint-Maurice vit tournée vers ses voisines : le métro 8 à Charenton-Écoles, à l’ouest, la gare RER A de Joinville-le-Pont côté Panoramis, et deux passerelles piétonnes, celle de Saint-Maurice et celle du Charentonneau, qui enjambent l’autoroute et la rivière jusqu’à Maisons-Alfort. L’A86, elle, traverse la ville sans la desservir. Un carton de livraison laissé des semaines contre un mur de cave devient un nid tout prêt : mieux vaut le défaire à l’arrivée et le sortir au tri le soir même.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Saint-Maurice (94410) : quatre temps, de la photo au rebouchage',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez sur WhatsApp une photo des crottes, d’un emballage rongé ou de la souris elle-même, ou téléphonez au **07 68 07 72 19** : nous identifions souris ou rat, puis annonçons le tarif. Il démarre à **120 € TTC** en appartement ; une maison, un commerce ou des parties communes se chiffrent sur devis ([le détail des tarifs](/tarifs/deratisation)).' },
      { t: 'L’enquête sur place', x: 'Le technicien remonte la piste à la lampe : crottes, papier déchiqueté, emballages percés. Il ouvre les caissons sous l’évier, regarde derrière l’électroménager, descend à la cave ou au garage, soulève une dalle de faux plafond si besoin. Chaque trou de 6 mm et plus est noté : cette liste servira au rebouchage.' },
      { t: 'Le dispositif sur les trajets', x: 'Pièges mécaniques ou connectés installés **par deux**, à **3 mètres** d’intervalle au plus sur les trajets (université de Californie) ; plaques engluées à plat contre les murs, là où ni enfants ni animaux ne peuvent les atteindre ; **postes d’appâtage** verrouillés, qui renferment un appât biocide à usage professionnel dont l’effet se fait sentir en plusieurs jours. Sans raticide : le [piège multicapture Ekomille](/services/deratisation-ecologique).' },
      { t: 'Fermer, puis vérifier', x: 'Une fois les souris capturées, nous fermons les passages au treillis métallique, à la fibre d’inox, au grillage fin ou au mortier. Un contrôle suit ; un second passage a lieu si besoin, ou selon ce que prévoit le devis. L’attestation remise sert auprès du bailleur ou du syndic, et la **garantie d’un an** couvre les lieux traités.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Saint-Maurice (94410) : les cinq cas qui reviennent dans notre ville',
    cas: [
      { t: 'Un appartement dans un immeuble du quai', x: 'Grattements derrière le meuble de cuisine, crottes près de la poubelle : la souris est montée de la cave par la colonne d’eau. Le traitement porte sur le logement : pièges, rebouchage du pourtour des tuyaux, puis un constat à transmettre au syndic, pour que la cave soit traitée à son tour.' },
      { t: 'Le garage d’une maison du Plateau', x: 'Sac de terreau éventré, graines pour oiseaux entamées, crottes sur l’établi : en lisière du bois, la souris entre par le bas de la porte du garage. Traitement en deux temps : pièges au garage et contrôle du sous-sol et du vide sanitaire, puis fermeture du bas de porte et grillage de 6 mm sur les aérations.' },
      { t: 'Une cuisine collective sur un grand site', x: 'Dans une cuisine d’établissement de santé ou de restauration collective, le règlement (CE) 852/2004 exige des procédures contre les nuisibles. Notre réponse : des postes numérotés et reportés sur un plan, relevés à chaque visite, avec registre et attestation laissés sur place.' },
      { t: 'Des bruits dans un faux plafond ou une cloison', x: 'Le soir, quelque chose trotte au-dessus des dalles ou derrière la plaque de plâtre : une souris niche sans doute dans l’isolant. Nous cherchons ses sorties, posons les pièges au bon endroit et vérifions les câbles, car des fils rongés peuvent provoquer un incendie, rappelle l’université de Californie ([souris dans les murs et cloisons](/blog/souris-dans-les-murs-cloisons)).' },
      { t: 'Après un chantier voisin', x: 'Démolition, terrassement, réhabilitation : les rongeurs délogés cherchent un nouvel abri, et la première cave ouverte fait l’affaire. Prévenez le syndic dès les premières crottes. Quand c’est possible, nous traitons le même jour les parties communes et les logements touchés, pour ne laisser aucun refuge.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Saint-Maurice : bailleur, syndic ou occupant, à qui revient le traitement ?',
    paras: [
      'Locataire, vous n’avez pas à cohabiter avec des souris : l’article 6 de la loi du 6 juillet 1989 oblige le propriétaire à louer un logement sans infestation de nuisibles ni de parasites, et service-public.fr inclut l’absence d’animaux nuisibles dans la définition du logement décent. Signalez le problème par écrit, avec photos et dates, dès les premières traces, et gardez une copie de votre courrier.',
      'Quand les souris montent des caves, du local à ordures ou des gaines, le foyer se situe dans les parties communes : l’organisation de la dératisation revient alors au syndic ou au bailleur, et son coût entre dans les charges que le bailleur peut récupérer auprès des locataires (service-public.fr). Dans une petite ville d’immeubles mitoyens comme Saint-Maurice, le plus efficace reste de traiter tout le bâtiment en même temps.',
      'Propriétaire d’une maison, vous décidez seul ; commerçant ou gestionnaire d’un lieu qui sert des repas, vous devez pouvoir prouver vos mesures de lutte. Notre attestation indique les pièces traitées, les passages trouvés et le dispositif posé. Pour aller plus loin : [qui paie les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Votre entreprise est-elle vraiment installée à Saint-Maurice ?', a: 'Oui, notre base est à Saint-Maurice. Nos techniciens partent d’ici pour leurs interventions, dans la commune comme dans le reste du Val-de-Marne, chaque jour, dimanche et soirées compris.' },
    { q: 'Quel prix pour se débarrasser des souris dans un appartement à Saint-Maurice ?', a: '**Dès 120 € TTC** pour un appartement, que vous louiez un studio à l’Écluse ou un grand logement dans le Centre. Pour une maison du Plateau, un commerce ou les parties communes d’une résidence, le prix est établi sur devis gratuit, après photo ou visite, et toujours annoncé avant l’intervention ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'J’habite au bord de l’eau, dans un immeuble du quai : la Marne amène-t-elle les souris ?', a: 'Pas vraiment. La souris domestique peut se passer de point d’eau, l’humidité de sa nourriture lui suffit (université de Californie). Ce qui l’attire près du quai, ce sont les caves, les locaux poubelles et la chaleur du bâtiment. Sur les berges, c’est surtout le surmulot qu’on rencontre ; s’il s’agit de lui, voyez la [dératisation à Saint-Maurice](/deratisation/saint-maurice).' },
    { q: 'Notre maison du Plateau borde le bois de Vincennes : faut-il s’attendre à des souris chaque hiver ?', a: 'Le bois abrite des rongeurs, et les maisons qui le longent sont les premières visitées quand il fait froid. Ce n’est pas une fatalité : grillagez les aérations à 6 mm, posez un bas de porte au garage, rangez graines et croquettes dans des bidons fermés. Un piège de surveillance au garage vous alerte dès le premier passage ([où poser un piège à souris](/blog/ou-poser-piege-a-souris)).' },
    { q: 'L’A4 qui traverse la ville favorise-t-elle les souris ?', a: 'Ses talus et ses ouvrages offrent des abris aux rongeurs, à quelques mètres des immeubles qui la longent. Pour une souris, l’essentiel reste la porte d’entrée du bâtiment : soupirail, gaine, bas de porte de cave. C’est là que nous concentrons le rebouchage dans les résidences riveraines.' },
    { q: 'Intervenez-vous dans les établissements de santé et les grands domaines de Saint-Maurice ?', a: 'Oui, en lien avec les services techniques : postes d’appâtage numérotés et fermés à clé, plan de localisation, registre des relevés, attestation à chaque passage. Cuisines et réserves alimentaires bénéficient d’un suivi rapproché.' },
    { q: 'Ma résidence du Panoramis est récente : comment une souris a-t-elle pu entrer ?', a: 'Un bâtiment neuf a aussi ses failles : fourreaux de câbles mal calfeutrés, trappes de visite, porte de parking qui reste ouverte, chantier voisin. La souris passe par 6 mm. Le traitement consiste à chercher ces jours dans le parking et les gaines, puis à les fermer au mortier ou au treillis métallique.' },
    { q: 'Nous avons un jardin près du bras de Gravelle : comment empêcher les souris de passer du jardin à la maison ?', a: 'Rangez le bois de chauffage loin de la façade, surélevez les sacs posés au sol dans l’abri, fermez le composteur et ramassez les fruits tombés. Côté maison, vérifiez les grilles de vide sanitaire et les passages de tuyaux. Une souris s’éloigne rarement de plus de 9 mètres de son nid (université de Californie) : si elle niche contre votre mur, elle finira par entrer.' },
    { q: 'Une maison ancienne avec cave dans le Centre : par où les souris entrent-elles ?', a: 'Par les points bas : soupirail sans grillage, porte de cave déformée, joints creusés, tuyau qui traverse le mur. À l’intérieur, elles montent par les planchers et les doublages. Nous faisons le tour complet, de la cave aux combles, et bouchons chaque passage au mortier ou à la fibre d’inox.' },
    { q: 'Je tiens un commerce alimentaire à Saint-Maurice : que dois-je prévoir contre les souris ?', a: 'Le règlement (CE) 852/2004 exige du secteur alimentaire des procédures de lutte contre les nuisibles : un dispositif posé par un professionnel, des contrôles réguliers consignés dans un registre, des preuves à montrer en cas d’inspection. Nos passages se font hors des heures d’ouverture, avec un véhicule banalisé si vous le souhaitez.' },
    { q: 'Des souris dans le local à vélos ou le parking de ma résidence près de l’Écluse : que faire ?', a: 'Prévenez le syndic par écrit, photos à l’appui : ces locaux sont des parties communes. Évitez d’y laisser cartons, sacs ou nourriture pour animaux. Le traitement d’un parking se fait avec des postes fermés à clé, fixés et numérotés, hors de portée des enfants.' },
    { q: 'Une souris capturée vivante peut-elle être relâchée au bord de la Marne ?', a: 'Ce n’est pas une bonne idée : l’université de Californie indique qu’une souris lâchée à 800 mètres environ peut retrouver son chemin, et les immeubles du quai sont bien plus près que cela. Si vous utilisez un piège vivant, bouchez aussi l’entrée qu’elle a empruntée.' },
    { q: 'Comment distinguer des crottes de souris de celles d’un rat ?', a: 'Par la taille et le nombre : 3 à 6 mm pour la souris, qui en produit de 50 à 75 chaque jour selon l’université du Nebraska, nettement plus grandes chez le rat. Photographiez-les à côté d’une pièce de monnaie et envoyez-nous l’image : l’identification est gratuite.' },
    { q: 'Une souris court dans la chambre de notre enfant à la nuit tombée : venez-vous en urgence ?', a: 'Oui. Nous intervenons tous les jours, en soirée comme le week-end, et ce cas passe en priorité. D’ici là, fermez la porte et ne touchez pas aux crottes à mains nues.' },
    { q: 'Comment nettoyer un placard souillé par des souris ?', a: 'Ouvrez les fenêtres une demi-heure, enfilez des gants, humidifiez les crottes avec un mélange d’eau de Javel (1 volume) et d’eau (9 volumes), attendez 5 minutes, puis ramassez avec du papier absorbant à jeter dans un sac noué. C’est la méthode des centres américains de contrôle des maladies, qui proscrivent balai et aspirateur ([leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Les souris peuvent-elles abîmer l’installation électrique ?', a: 'Oui : elles rongent les gaines des fils, et l’université de Californie cite le risque d’incendie qui en découle. Pendant l’inspection, nous relevons les câbles abîmés dans les combles, les faux plafonds et les placards techniques, et un électricien devra contrôler ceux que nous vous signalons.' },
    { q: 'Un répulsif à ultrasons peut-il suffire contre les souris ?', a: 'Non : l’université de Californie juge leur utilité très limitée ([notre article sur les ultrasons](/blog/ultrasons-anti-rongeurs-efficaces)). La recherche du nid, le piégeage et le rebouchage restent la seule voie durable.' },
    { q: 'En combien de temps les souris disparaissent-elles après le traitement ?', a: 'Le délai varie selon la population de souris et le nombre d’accès. Les captures commencent dans les premières nuits ; les appâts, eux, agissent en plusieurs jours (université de Californie). Au contrôle, nous vérifions qu’il n’y a plus ni capture ni consommation, et un second passage est prévu si besoin. Le rebouchage ferme la porte aux suivantes.' },
    { q: 'Travaillez-vous aussi dans les communes autour de Saint-Maurice ?', a: 'Bien sûr, à commencer par les quatre voisines : [Charenton-le-Pont](/souris/charenton-le-pont) à l’ouest, [Joinville-le-Pont](/souris/joinville-le-pont) à l’est, [Maisons-Alfort](/souris/maisons-alfort) au sud, de l’autre côté des passerelles, et [Paris 12e](/souris/paris-12) au nord avec le bois de Vincennes. Toutes nos villes : [souris dans le Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Et si les souris reviennent après votre passage ?', a: 'La **garantie d’un an** couvre les lieux traités : nous revenons constater, chercher le passage resté ouvert et traiter à nouveau. Pour un devis gratuit : **07 68 07 72 19**, ou une photo envoyée par WhatsApp.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Saint-Maurice (Val-de-Marne)', 'Marne, bras de Gravelle, A4, plateau, quartiers, hôpitaux'),
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Saint-Maurice (94410) : 7 repères avant d’appeler',
      points: [
        '**Dès 120 € TTC** pour un appartement ; devis gratuit pour une maison, une boutique ou des parties communes ([tarifs](/tarifs/deratisation)).',
        '**Notre base est à Saint-Maurice** : techniciens Certibiocide, 7j/7, soirs et week-ends.',
        '**6 mm** : la taille de trou qui laisse passer une souris ; les passages trouvés sont rebouchés après les captures.',
        '**Moins de 9 mètres** : la distance habituelle entre une souris et son nid.',
        '**Immeubles du quai et du Centre** : caves, gaines et locaux poubelles se traitent avec le syndic.',
        '**Maisons du Plateau et de Gravelle** : garage, vide sanitaire, aérations et abri de jardin en priorité.',
        '**Garantie d’un an**, et une attestation remise après chaque intervention.',
      ],
    },
    barometre: 'Les chiffres de cette page sur la souris (taille, crottes, portées, distance au nid) viennent des universités de Californie et du Nebraska, de Santé publique France et de Wikipédia ; ceux de la ville, de l’Insee. Nos méthodes détaillées : [la page souris](/services/souris).',
    interventionNote: 'Pour voir une capture réelle, étape par étape : [notre chantier à la plaque engluée à Paris 11e](/blog/souris-plaque-engluee-paris-11). Et pour surveiller vous-même un éventuel retour : [où placer un piège à souris](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Comment nous éliminons les souris à Saint-Maurice : cinq outils, choisis selon le lieu',
      intro: 'Une cave d’immeuble du quai, un garage du Plateau et une cuisine collective demandent chacun un dispositif différent. Voici les outils de notre traitement et de l’élimination des souris, et le cas où chacun sert.',
      items: [
        { t: 'Pièges mécaniques ou connectés', x: 'Disposés par deux sur les trajets, espacés de 3 mètres maximum. Un modèle connecté envoie une alerte à chaque capture : pratique pour un parking ou une réserve où personne ne passe.' },
        { t: 'Plaques engluées', x: 'Collées au sol contre la plinthe, sur le chemin que suit la souris, et contrôlées à chaque passage ; uniquement là où ni enfant ni animal ne peut y toucher.' },
        { t: 'Postes d’appâtage sécurisés', x: 'Un technicien **Certibiocide** y place un appât biocide professionnel, sous clé ; l’effet vient au bout de plusieurs jours. Pour les grands sous-sols, les parkings et les domaines étendus.' },
        { t: 'Piège multicapture sans raticide', x: 'Avec le [piège Ekomille](/services/deratisation-ecologique), aucun produit : les rongeurs sont capturés mécaniquement. Utile dans une école, un jardin potager ou un foyer avec des animaux.' },
        { t: 'Rebouchage des passages', x: 'Ce qui fait tenir le résultat : les matériaux conseillés par l’université du Nebraska (cuivre en treillis, inox en fibre, grillage de 6 mm ou mortier), mis en place une fois les captures faites.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de choisir une société de dératisation installée à Saint-Maurice',
      items: [
        { t: 'Une base dans la ville', x: 'Installés à Saint-Maurice, nous calons sans peine les contrôles, les retours sous garantie et les demandes en urgence.' },
        { t: 'Un prix annoncé d’avance', x: 'Envoyez une photo : vous connaissez le tarif, à partir de 120 € TTC en appartement, avant notre arrivée.' },
        { t: 'Un dératiseur qui cherche le nid', x: 'Le traitement part du diagnostic : nid, trajets et nourriture disponible.' },
        { t: 'Des techniciens Certibiocide', x: 'La certification obligatoire pour employer les produits biocides professionnels.' },
        { t: 'Des trous refermés', x: 'Sans rebouchage, d’autres souris prennent la place des premières.' },
        { t: 'Des papiers en règle', x: 'Une attestation précise, à remettre au syndic, au propriétaire ou à l’inspecteur.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Saint-Maurice : à faire, à éviter',
      faire: [
        'Transvaser pâtes, riz, biscuits et croquettes dans des **bocaux en verre ou des boîtes métalliques**.',
        'Descendre la **poubelle** tous les soirs, couvercle fermé.',
        'Photographier les **crottes** près d’une pièce, pour l’échelle.',
        'Noter **les heures et les pièces** où la souris se manifeste.',
        'Dégager **le meuble sous l’évier**, le garage et la cave.',
      ],
      eviter: [
        'Passer l’**aspirateur** ou le balai sur les crottes.',
        'Boucher les trous **avant notre visite** : ils nous montrent le chemin.',
        'Disperser des **granulés achetés en magasin** à portée des enfants.',
        'Laisser **la gamelle du chat ou du chien** remplie la nuit.',
        'Miser sur un **boîtier à ultrasons**.',
      ],
      note: 'Vous venez de voir une souris ? Commencez par lire [souris dans la cuisine : que faire](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'À Saint-Maurice, le prix tient au type de lieu (appartement, maison avec sous-sol, commerce, parties communes), au nombre de pièces touchées et à la quantité de trous à fermer. Comptez à partir de 120 € TTC pour un appartement ; le reste se chiffre sur devis gratuit.',
    garantie: {
      titre: 'Retour des souris à Saint-Maurice : comment joue la garantie d’un an',
      paras: [
        'Quand une souris réapparaît, un passage est en général resté ouvert : trou derrière un meuble scellé, gaine commune, aération de vide sanitaire, cave voisine jamais traitée.',
        'Durant l’**année** qui suit, nous repassons pour constater, localiser l’entrée et refaire le traitement des lieux inscrits au devis. Quand la source se trouve dans les parties communes, notre constat écrit vous aide face au syndic ou au bailleur.',
      ],
    },
    pros: {
      titre: 'Établissements de santé, commerces, écoles et syndics de Saint-Maurice : la surveillance des souris au long cours',
      intro: 'Denrées jetées, câbles rongés, contrôle d’hygiène défavorable : chez un professionnel, une seule souris coûte cher. Nous réglons le suivi sur le rythme de votre activité.',
      items: [
        { t: 'Santé et médico-social', x: 'Postes numérotés, plan de pose, registre et attestation, en lien avec les services techniques.' },
        { t: 'Commerces de bouche et restauration', x: 'Dispositif conforme aux attentes du règlement 852/2004, passages hors service.' },
        { t: 'Syndics et bailleurs', x: 'Caves, parkings et locaux poubelles traités ensemble, compte rendu par zone.' },
        { t: 'Écoles et centres de formation', x: 'Interventions pendant les vacances ou hors des heures de cours, méthode sans raticide possible.' },
      ],
    },
    prevention: {
      titre: 'Garder les souris dehors à Saint-Maurice, une fois le traitement terminé',
      items: [
        { t: 'Les ouvertures', x: 'Faites le tour des passages de tuyaux, des aérations et du bas des portes deux fois par an ; bouchez tout ce qui dépasse 6 mm.' },
        { t: 'Les provisions', x: 'Boîtes hermétiques, mangeoires à oiseaux loin de la façade, gamelles vidées le soir.' },
        { t: 'Les déchets', x: 'Sacs fermés, composteur clos, local poubelles propre : signalez au gestionnaire un bac cassé.' },
        { t: 'La cave et le garage', x: 'Des étagères et des bacs fermés plutôt que des cartons et du linge posés au sol.' },
        { t: 'Un piège témoin', x: 'Un piège placé contre le mur au garage ou derrière le réfrigérateur signale aussitôt une nouvelle visite.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Saint-Maurice (94410) : un exterminateur basé dans la commune',
      paras: [
        'Souris dans une chambre d’enfant, crottes dans la réserve d’un commerce la veille d’une inspection, câbles rongés derrière un tableau électrique : ces **urgences** sont traitées avant le reste, y compris le soir et le week-end.',
        'Un appel au **07 68 07 72 19** ou une photo par WhatsApp, et nous fixons ensemble le prix et l’horaire. Le technicien quitte notre base équipé de pièges, de postes sécurisés et de quoi reboucher : l’élimination commence dès cette première visite.',
      ],
    },
    mairieNote: 'Dans un immeuble de Saint-Maurice, le premier interlocuteur reste le syndic ou le bailleur. Lorsqu’un logement voisin, une cour ou une parcelle délaissée nourrit le problème et que les démarches restent sans effet, il est possible d’alerter la mairie, compétente en matière d’hygiène et de salubrité.',
  },
}
export default fiche
