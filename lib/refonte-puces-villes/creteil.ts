// Puces à Créteil : page modèle de la refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/creteil.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94028', 'Créteil')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Chat qui se gratte au Mont-Mesly, studio repris près de l’université, maison avec jardin sur les îles de la Marne, appartement rouvert après l’été : à Créteil, les puces arrivent par des chemins très différents. Nous trouvons d’abord la source, puis nous traitons tout le logement, sols et textiles compris.',
  societe: {
    titre: 'Société de désinsectisation à Créteil (94000) : des puces qui vivent dans le logement, pas sur le chat',
    paras: [
      'Quand on découvre des puces, on pense d’abord à l’animal. C’est se tromper de cible : dans un foyer infesté, environ **95 % des puces** se trouvent dans l’habitat (œufs, larves, cocons) et **5 %** seulement sur le chien ou le chat. Le reste attend dans les fentes du parquet, la moquette, le canapé ou le panier, et c’est ce reste que notre **société de désinsectisation** vient chercher à Créteil.',
      'Les **93 397 habitants** de la ville vivent sur **11,42 km²** (Insee) : résidences du **Mont-Mesly**, immeubles du « Nouveau Créteil » autour de la préfecture, studios proches de l’**université** et de l’**hôpital Henri-Mondor**, maisons du **Vieux Créteil** et des îles de la **Marne**. Un appartement chauffé au cinquième étage et un pavillon au bord du bras du Chapitre n’ont ni les mêmes cachettes ni les mêmes sources d’infestation.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice**, à quelques kilomètres au nord, 7 jours sur 7, soirs et week-ends compris. À Créteil, nous traitons aussi les rongeurs qui amènent des puces dans les sous-sols ([souris à Créteil](/souris/creteil), [dératisation à Créteil](/deratisation/creteil)) et les [punaises de lit à Créteil](/punaises-de-lit/creteil), dont les piqûres se confondent parfois avec celles des puces.',
    ],
  },
  chiffres: [
    { valeur: '8 179 hab/km²', texte: 'à Créteil (93 397 habitants sur 11,42 km²) : des logements serrés, où chiens et chats vivent toute l’année au chaud, sur des sols qui abritent œufs et larves.', source: GEO },
    { valeur: '95 %', texte: 'des puces d’un foyer infesté vivent dans le logement (œufs, larves, cocons), 5 % seulement sur l’animal : traiter le chien ou le chat sans traiter les sols ne suffit pas.', source: WIKI_FELIS },
    { valeur: '25 œufs', texte: 'par jour pour une femelle de puce du chat, et 1 000 à 2 000 au cours de sa vie : quelques puces ramenées d’une cour suffisent à lancer une infestation.', source: WIKI_FELIS },
    { valeur: '12 mois', texte: 'c’est le temps qu’une puce formée peut attendre dans son cocon quand il fait frais (université de Californie) : un logement fermé pendant l’été peut piquer dès le retour.', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces à Créteil : cinq secteurs, cinq façons d’être infesté',
    intro: 'Créteil se découpe en **vingt quartiers**, du **Mont-Mesly** au **Front de Lac**, des **Bords de Marne** à l’**Échat**. Pour les puces, l’adresse compte moins que le type de logement : immeuble avec caves, studio qui change d’occupant, maison avec jardin, parquet ancien. Voici ce que nous regardons en priorité dans chaque secteur.',
    zones: [
      {
        nom: 'Le Mont-Mesly, ses résidences et ses caves',
        texte: 'Bâti à partir de **1955** sur la colline du **Mont-Mesly**, point culminant de la ville et ancien site de carrières de pierre à plâtre, ce secteur aligne des résidences collectives avec caves et parties communes. Deux sources de puces y reviennent : l’**animal de compagnie** en appartement, et les **rongeurs** des sous-sols, qui laissent leurs puces près des caves et des logements bas. Sans animal, des piqûres aux chevilles au premier étage font penser aux caves : nous vérifions la présence de [souris à Créteil](/souris/creteil) avant de traiter.',
        photo: photoVille('creteil', 'mont-mesly-place-abbaye.jpg', 'La place de l’Abbaye au Mont-Mesly, une sculpture en pierre et des immeubles', 'La **place de l’Abbaye**, au Mont-Mesly : en résidence, des puces sans animal mènent d’abord aux caves et aux rongeurs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Abbaye_-_Cr%C3%A9teil_(FR94)_-_2021-03-26_-_2.jpg'),
      },
      {
        nom: 'L’Échat, l’université et les logements qui changent de mains',
        texte: 'Autour de l’**université Paris-Est Créteil**, du **CHU Henri-Mondor** et des stations **L’Échat** et **Université** de la ligne 8, studios et chambres passent d’un occupant à l’autre au rythme des années d’études. L’ancien locataire avait un chat, il part, le logement reste vide quelques semaines ; les cocons patientent sous la moquette, et les puces sortent quand le nouvel arrivant pose ses cartons (l’université du Kentucky décrit ce réveil des logements vacants).',
        photo: photoVille('creteil', 'campus-upec.jpg', 'Un bâtiment vitré du campus universitaire de Créteil derrière des arbres', 'Le **campus de l’université** : dans un studio repris, les puces de l’ancien occupant peuvent attendre le suivant dans leurs cocons.', 'Benro94', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Campus_droit_depuis_l%27avenue_du_G%C3%A9n%C3%A9ral_de_Gaulle_1.jpg'),
      },
      {
        nom: 'Les îles et les bords de Marne : jardins, cabanons et chats',
        texte: 'Le long de la **Marne** et de ses bras (bras du **Chapitre**, bras **Sainte-Catherine**), sur l’**île Brise-Pain** et l’**île Sainte-Catherine**, Créteil prend des airs de bourg de rivière : haies, maisons et **jardins familiaux** aux cabanons de bois. Les **chats du voisinage** dorment sous les terrasses et dans les abris. Le soleil dessèche les jeunes puces, mais les coins **ombragés et humides** leur conviennent : dessous de terrasse, pied de haie, niche. C’est là que le chien se charge avant de rentrer au salon.',
        photo: photoVille('creteil', 'jardins-familiaux-brise-pain.jpg', 'Cabanons en bois et parcelles des jardins familiaux de l’île Brise-Pain à Créteil', 'Les **jardins familiaux de l’île Brise-Pain** : sous un cabanon ou une haie, à l’ombre, les chats du quartier laissent des œufs de puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardins_Familiaux_%C3%8Ele_Brise_Pain_-_Cr%C3%A9teil_(FR94)_-_2021-03-04_-_3.jpg'),
      },
      {
        nom: 'Le Vieux Créteil et les rues de maisons',
        texte: 'Le **Vieux Créteil**, né d’un village médiéval en étoile autour de l’**église Saint-Christophe** et du **colombier**, et les rues pavillonnaires qui l’entourent gardent des maisons anciennes, parfois jumelées, avec des **parquets** aux lattes disjointes, des escaliers en bois et des **caves**. Les jeunes puces s’y développent à l’abri, dans les interstices du plancher : le traitement anti-puces vise d’abord ces joints, les plinthes et le coin de l’animal. La cave se contrôle aussi, surtout près de la Marne, dont les crues (1910, 1955, 1970 parmi d’autres) ont marqué la commune : rongeurs et chats errants y trouvent un abri.',
        photo: photoVille('creteil', 'rue-octave-du-mesnil.jpg', 'Deux maisons jumelées à toit de tuiles et volets verts rue Octave-du-Mesnil à Créteil', 'Des **maisons jumelées rue Octave-du-Mesnil** : dans une maison ancienne, larves et cocons de puces se logent entre les lattes du parquet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Jumel%C3%A9es_1-3_Rue_Octave_Mesnil_-_Cr%C3%A9teil_(FR94)_-_2021-02-25_-_1.jpg'),
      },
      {
        nom: 'Le lac, le Front de Lac et la Pointe du Lac',
        texte: 'Au sud-ouest, le **lac de Créteil**, ancienne sablière devenue plan d’eau au milieu des années 1970, est bordé par les résidences du **Front de Lac** et par **Pointe du Lac**, terminus de la ligne 8 relié depuis décembre 2025 au téléphérique **Câble 1**. Pour un chien promené dans le secteur, les pelouses en plein soleil sont peu favorables aux puces ; les buissons et les talus humides le sont davantage. Au retour, le panier, le tapis de l’entrée et le canapé recueillent les œufs : nous les traitons en premier.',
        photo: photoVille('creteil', 'lac-ile-de-loisirs.jpg', 'Prairie de l’île de loisirs du lac de Créteil', 'La **prairie de l’île de loisirs** du lac : le plein soleil dessèche les jeunes puces, qui préfèrent les coins ombragés et humides.', 'Sebfun', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Cr%C3%A9teil_parc_du_lac.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Créteil : quatre photos pour reconnaître ce que vous voyez',
    intro: 'Petites et rapides, les puces se montrent rarement avant leurs traces. Comparez ces photos avec ce que vous trouvez sur le pelage, le parquet ou vos chevilles ; en cas de doute, envoyez-nous la vôtre sur WhatsApp, l’identification est gratuite.',
    items: [
      {
        nom: 'La puce adulte, de 1 à 3 mm',
        texte: 'Brun foncé, **aplatie sur les côtés**, sans ailes, elle se faufile entre les poils et saute jusqu’à **18 cm de haut** et **33 cm de long**. Plus de **90 %** des puces trouvées sur les chiens et les chats sont des **puces du chat**. Les adultes ne forment que **5 %** d’une population : si vous en voyez plusieurs, le logement en abrite bien davantage aux autres stades.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : celle qui saute sur les chevilles dans un appartement de Créteil, que l’on ait un chat ou un chien.' },
      },
      {
        nom: 'La larve, cachée dans les sols',
        texte: 'Blanche, allongée, **sans pattes**, la larve ne vit pas sur l’animal : elle reste dans la moquette, le panier et les fentes du parquet. Les larves forment **35 %** d’une population. L’aspirateur retire environ **90 % des œufs** d’une moquette, mais seulement **15 à 27 % des larves** : d’où le traitement des sols en plus de l’aspiration.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un studio de Créteil, elle vit dans la moquette ou sous le lit, pas sur l’animal.' },
      },
      {
        nom: 'Les cocons, le long des plinthes',
        texte: 'La larve s’enferme ensuite dans un **cocon** discret, difficile à repérer, le long des plinthes, sous les meubles et dans les angles. C’est le stade le plus tenace : la puce formée peut y attendre **jusqu’à 12 mois** quand il fait frais. D’où les puces qui apparaissent encore pendant environ **deux semaines** après un traitement avec régulateur de croissance : elles sortent de cocons formés avant notre passage.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** le long d’une plinthe : dans un logement cristolien resté vide, ils attendent le retour des occupants.' },
      },
      {
        nom: 'Les piqûres, aux chevilles et aux mollets',
        texte: 'Petits boutons rouges, groupés, qui démangent, surtout sur le bas des jambes : la puce saute depuis le sol, et ses 18 cm de saut la mènent aux chevilles et aux mollets. Punaises de lit et moustiques laissent d’autres marques ([puce, punaise ou moustique : les différences](/blog/piqures-punaise-puce-ou-moustique-difference)). Si une piqûre s’infecte, demandez conseil à un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** groupées : à Créteil comme ailleurs, elles se concentrent sur le bas des jambes.' },
      },
    ],
  },
  local: {
    titre: 'Créteil au quotidien : emménagements, vacances, caves et chats des cours',
    paras: [
      'Premier piège : le logement repris après un locataire qui avait un animal. Entre les résidences étudiantes, les immeubles du Mont-Mesly et des Bleuets et les appartements du centre, les états des lieux se suivent à Créteil. Des cocons peuvent rester dans le parquet ou la moquette, même après un ménage de sortie soigné, et dans un logement vide la sortie des adultes peut attendre l’arrivée de nouveaux occupants (université du Kentucky). Prenez des photos datées et prévenez le propriétaire par écrit ([puces dans un logement vide ou au retour de vacances](/blog/puces-retour-de-vacances-logement-vide)).',
      'Deuxième scénario : le retour de congés. L’appartement est resté fermé tout l’été, l’animal était en pension, et les puces déjà formées sont restées dans leurs cocons. À la réouverture, ce sont les chevilles des premiers rentrés qui en font les frais. Une puce pouvant attendre jusqu’à 12 mois dans son cocon au frais, deux mois d’absence ne suffisent pas à vider un logement. Le bon réflexe : aspirer toutes les pièces dès le retour, jeter le sac dehors, et nous appeler si les piqûres continuent.',
      'Troisième source, propre aux villes de résidences : les **rongeurs** et les **chats errants**, qui peuvent apporter des puces dans un bâtiment (NPIC). Une colonie de souris en cave, un chat qui dort sous un escalier de service, et les logements du rez-de-chaussée se retrouvent piqués sans avoir d’animal. Traiter l’appartement sans régler la source ne tient pas : nous organisons si besoin une [dératisation à Créteil](/deratisation/creteil) des parties communes avec le syndic ou le bailleur. Notre article [des puces à la maison sans animal](/blog/puces-maison-sans-animal) passe en revue les autres pistes, comme le fauteuil d’occasion.',
      'Reste la saison. Le cycle complet de la puce dure de **12 à 174 jours** selon la température et l’humidité. Dehors, la belle saison est la plus propice, quand les chiens passent plus de temps dehors, dans les jardins des bords de Marne. Mais dans un immeuble chauffé, les sols restent tièdes et le cycle continue : une infestation commencée en septembre n’attend pas le printemps pour s’étendre.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Créteil (94000) : comment se déroule notre passage',
    etapes: [
      { t: 'Des questions avant le prix', x: 'Avez-vous un animal ? Depuis quand habitez-vous le logement ? Rentrez-vous de vacances ? Avez-vous acheté un meuble d’occasion ? Ces questions orientent tout le traitement. Avec une photo de l’insecte ou des piqûres, nous confirmons qu’il s’agit de puces et donnons le prix : **dès 120 € TTC** pour un appartement, sur devis pour une maison ou un local ([prix d’un traitement anti-puces](/tarifs/puces)).' },
      { t: 'L’inspection des cachettes', x: 'Le technicien commence par le couchage de l’animal, puis suit ses trajets : canapé, tapis, fentes du parquet, plinthes, dessous des lits. Dans une maison des bords de Marne, il descend à la cave et jette un œil aux combles ; en résidence, il relève les signes de rongeurs près des caves. Sans animal, c’est elle qui révèle la source.' },
      { t: 'Le traitement des sols et des textiles', x: 'Pulvérisation d’un **insecticide professionnel associé à un régulateur de croissance**, qui empêche œufs et larves de devenir adultes, sur les sols et les textiles d’ameublement ; **vapeur sèche** sur le canapé et le couchage. Nous ne traitons pas l’animal : votre vétérinaire s’en charge, et nous calons notre passage sur son rendez-vous pour couper le cycle des deux côtés.' },
      { t: 'Les semaines qui suivent', x: 'Des puces sortent encore des cocons pendant environ **deux semaines**. Aspirez tous les jours ou tous les deux jours, sans laver les sols à grande eau, et jetez le sac dehors. Au-delà de **4 semaines**, un nouveau traitement peut être nécessaire : nous revenons alors, **si besoin**, dans le cadre de la **garantie 1 an**. Attestation remise pour le bailleur ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Créteil (94000) : cinq situations que nous connaissons bien',
    cas: [
      { t: 'Piqué dès l’emménagement dans un studio près de l’université', x: 'Logement propre, aucun animal, et malgré tout des piqûres aux chevilles dès les premières nuits. Le locataire précédent avait un chat ; les cocons attendaient dans la moquette. Nous traitons sols et textiles, remettons une attestation, et le nouvel occupant écrit au propriétaire, qui devait livrer un logement sans parasites.' },
      { t: 'Le chat d’appartement qui se gratte au Mont-Mesly', x: 'Un chat qui ne sort jamais peut avoir des puces, venues des caves où passent des rongeurs, d’un ancien occupant ou d’un meuble d’occasion. Le vétérinaire traite le chat ; nous traitons le logement au même moment, panier, griffoir, canapé et dessous des lits compris. Sinon, les puces restées au sol recontaminent l’animal.' },
      { t: 'L’appartement rouvert après l’été', x: 'Fermé en juillet et en août, l’appartement semble sain ; dès le premier soir, les piqûres s’enchaînent au salon. Les puces formées attendaient dans leurs cocons. Nous traitons toutes les pièces où l’animal passait avant le départ, pas seulement celle où l’on se fait piquer.' },
      { t: 'Des puces sans animal au rez-de-chaussée', x: 'Dans une résidence du Mont-Mesly ou du centre, des puces dans un logement bas sans chien ni chat font chercher un rongeur ou un chat errant dans les caves et les cours. Nous traitons l’appartement et signalons au syndic les traces relevées ; une intervention contre les [souris à Créteil](/souris/creteil) dans les sous-sols évite la rechute.' },
      { t: 'La maison avec jardin le long de la Marne', x: 'Le chien rentre du jardin avec des puces malgré son antiparasitaire : sous la terrasse, dans la niche ou derrière l’abri, les chats du voisinage ont laissé des œufs dans un coin d’ombre. Nous traitons la maison et vous indiquons comment rendre ces recoins moins accueillants : dégager, laisser entrer la lumière, rentrer les vieux coussins.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Créteil : qui paie le traitement, du locataire au syndic ?',
    paras: [
      'La loi du 6 juillet 1989 (article 6) impose au bailleur de remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites**, et les règles du logement décent excluent les animaux nuisibles (service-public.fr). Si les puces se manifestent dès l’entrée dans les lieux, dans un studio repris ou un appartement resté vide, la charge revient en principe au **propriétaire**. Écrivez-lui vite, photos et date d’emménagement à l’appui.',
      'Si les puces viennent de votre propre animal, en cours de bail, le traitement reste en général à votre charge. Tout change quand la source est commune : rongeurs dans les caves, chats installés dans un local ou une cour. Le **bailleur** ou le **syndic** doit alors faire traiter les parties communes, dont la désinsectisation figure parmi les **charges récupérables** sur les locataires.',
      'Dans une résidence cristolienne, prévenir à la fois le gestionnaire et les voisins de palier évite de traiter un logement pendant que la source reste active au sous-sol. Notre attestation indique les pièces traitées et l’origine probable des puces ([nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour se débarrasser des puces dans un appartement à Créteil ?', a: 'Le traitement anti-puces d’un appartement commence à **120 € TTC**, devis gratuit avant tout déplacement. Pour une maison avec jardin, un logement très infesté ou un local professionnel, le prix est fixé sur devis ([tarifs du traitement des puces](/tarifs/puces)).' },
    { q: 'Pouvez-vous venir en urgence à Créteil, un soir ou un dimanche ?', a: 'Oui, 7 jours sur 7, soirs et week-ends compris, depuis Saint-Maurice. Un bébé piqué ou un emménagement prévu le lendemain : signalez-le dès l’appel, nous en tenons compte pour le créneau.' },
    { q: 'Je viens d’emménager près de l’Échat et je me fais piquer aux chevilles : est-ce l’ancien locataire ?', a: 'C’est l’hypothèse la plus probable si vous n’avez pas d’animal : dans un logement resté vide, les puces peuvent rester au cocon jusqu’à l’arrivée de nouveaux occupants (université du Kentucky). Photographiez les piqûres et prévenez le propriétaire par écrit.' },
    { q: 'Je loge en résidence étudiante à Créteil : à qui signaler des puces ?', a: 'Au gestionnaire de la résidence, par écrit, avec des photos et le numéro de la chambre. Il doit faire traiter la chambre et vérifier les voisines si plusieurs étudiants sont piqués. En attendant, aspirez chaque jour et lavez les draps à 60 °C.' },
    { q: 'Au Mont-Mesly, j’ai des puces sans avoir d’animal : d’où viennent-elles ?', a: 'Dans une résidence avec caves, pensez d’abord aux **rongeurs** et aux **chats errants**, qui laissent leurs puces près des sous-sols et des logements bas. Un meuble d’occasion est l’autre piste. Si des souris sont en cause, nous vous orientons vers une [dératisation à Créteil](/deratisation/creteil).' },
    { q: 'J’habite une maison sur l’île Brise-Pain ou près du bras du Chapitre : les chats du quartier peuvent-ils m’apporter des puces ?', a: 'Oui. Un chat qui dort sous votre terrasse ou dans votre abri y laisse des œufs, que votre chien ou votre chat ramène ensuite à l’intérieur. Les coins ombragés et humides sont les plus favorables aux jeunes puces : dégagez-les, et faites traiter votre animal par le vétérinaire.' },
    { q: 'Des puces dans un cabanon des jardins familiaux : faut-il s’inquiéter pour la maison ?', a: 'Un cabanon fermé où un chat ou un rongeur a dormi peut garder des puces au cocon pendant des mois, surtout au frais. Le risque concerne l’animal qui vous accompagne et les coussins que l’on rapporte chez soi. Aérez, aspirez le sol du cabanon et sortez les vieux tissus.' },
    { q: 'Notre appartement de Créteil est resté fermé tout l’été : pourquoi des puces au retour ?', a: 'Parce qu’une puce formée peut attendre jusqu’à **12 mois** dans son cocon au frais (université de Californie) et sortir quand les occupants reviennent. Aspirez tout le logement le premier jour et appelez-nous si les piqûres continuent ([les puces, tout savoir](/blog/puces-tout-savoir)).' },
    { q: 'Mon chien se promène autour du lac de Créteil : peut-il y attraper des puces ?', a: 'Les pelouses en plein soleil leur sont peu favorables, car le soleil dessèche les jeunes puces. Le risque se situe plutôt dans les buissons, les talus humides et au contact d’autres animaux. Un antiparasitaire prescrit par le vétérinaire reste la meilleure protection.' },
    { q: 'Ma maison du Vieux Créteil a un vieux parquet : les puces s’y cachent-elles ?', a: 'Oui : les fentes entre les lattes abritent œufs, larves et cocons, hors de portée de la brosse de l’aspirateur. Nous traitons donc le parquet en insistant sur les joints et le pied des plinthes. Ensuite, passez l’embout fin de l’aspirateur dans les interstices tous les jours ou tous les deux jours.' },
    { q: 'Puces dans les caves d’une résidence du Front de Lac : qui doit agir ?', a: 'Le syndic ou le bailleur, puisque les caves sont des parties communes. Signalez-le par écrit, avec photos, et demandez que l’on recherche la source (rongeurs, chat installé). Votre logement, lui, se traite à part si les puces y sont montées.' },
    { q: 'Des chats errants vivent dans la cour de mon immeuble : peuvent-ils infester les appartements ?', a: 'Ils peuvent laisser des puces là où ils dorment : local à vélos, dessous d’escalier, haies de la cour. Les logements du rez-de-chaussée sont les plus exposés. Prévenez le gestionnaire et, si des piqûres apparaissent, faites traiter vite, avant que les puces ne s’installent dans le parquet.' },
    { q: 'Faut-il traiter le chat et l’appartement le même jour ?', a: 'Idéalement oui, ou à un ou deux jours d’écart. Si l’animal est traité seul, les puces du sol le recontaminent ; si seul le logement est traité, l’animal ramène des puces vivantes. Le vétérinaire choisit le produit adapté à votre animal.' },
    { q: 'Combien de temps faut-il rester dehors après le traitement, avec un bébé ou un chat ?', a: 'Le temps que le produit sèche sur les sols : le technicien vous donne l’heure de retour selon le produit employé. Sortez l’animal, couvrez l’aquarium et coupez sa pompe à air, et ne laissez pas un bébé jouer par terre avant le séchage complet.' },
    { q: 'Pourquoi passer l’aspirateur tous les jours après votre passage ?', a: 'Parce que des puces sortent encore de leurs cocons pendant environ deux semaines après un traitement avec régulateur de croissance (université de Californie), et que l’aspiration retire environ 90 % des œufs d’une moquette. Videz ensuite le sac ou le bac dans une poubelle extérieure.' },
    { q: 'Les puces peuvent-elles donner des vers à mon chat ou à mon enfant ?', a: 'Oui, de façon indirecte : le ténia **Dipylidium caninum** se transmet quand un animal avale une puce, et plus rarement un enfant. Si vous soupçonnez des vers, consultez le vétérinaire ou le médecin. Éliminer les puces du logement coupe la transmission.' },
    { q: 'Les puces disparaissent-elles en hiver dans un appartement de Créteil ?', a: 'Non. Dehors, le froid freine leur développement, mais un appartement chauffé garde des sols tièdes toute l’année, et le cycle (12 à 174 jours selon la température et l’humidité) ne s’arrête pas. Une infestation de novembre se traite comme une infestation d’août.' },
    { q: 'Mes piqûres sont seulement sur les chevilles : est-ce forcément des puces ?', a: 'C’est un indice fort, puisque la puce saute jusqu’à 18 cm de haut, mais d’autres insectes piquent aussi. Si vous en attrapez un, prenez-le en photo : nous l’identifions gratuitement ([puce, punaise ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference)). Votre **exterminateur** saura alors quel traitement prévoir.' },
    { q: 'Intervenez-vous contre les puces dans les communes voisines de Créteil ?', a: 'Oui, dans toutes les communes limitrophes : [Maisons-Alfort](/puces/maisons-alfort), [Alfortville](/puces/alfortville), [Saint-Maur-des-Fossés](/puces/saint-maur-des-fosses), [Bonneuil-sur-Marne](/puces/bonneuil-sur-marne), [Limeil-Brévannes](/puces/limeil-brevannes), [Valenton](/puces/valenton) et [Choisy-le-Roi](/puces/choisy-le-roi), ainsi que dans tout le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Que faut-il photographier pour obtenir un devis rapide ?', a: 'Une puce si vous en attrapez une, les piqûres, le couchage de l’animal et les sols (parquet, moquette, carrelage). Indiquez la surface, la présence d’un animal et votre quartier, puis envoyez le tout sur WhatsApp ou appelez le **07 68 07 72 19** : le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Créteil', 'quartiers, Mont-Mesly, Marne et crues, lac, transports'),
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Créteil (94000) : l’essentiel en 7 points',
      points: [
        '**Prix** : traitement anti-puces dès 120 € TTC pour un appartement, sur devis pour une maison ou un local ([tarifs](/tarifs/puces)).',
        '**Le logement avant l’animal** : 95 % des puces vivent dans les sols et les textiles, pas sur le chat.',
        '**La source d’abord** : animal, ancien occupant, retour de vacances, rongeurs des caves ou chats des cours.',
        '**Sols et textiles traités** avec un insecticide professionnel et un régulateur de croissance, vapeur sèche sur le canapé et le couchage.',
        '**Coordination avec le vétérinaire**, qui traite l’animal au même moment.',
        '**Aspiration quotidienne** pendant deux semaines, second passage si besoin, garantie 1 an.',
        '**Urgence** ? 7j/7, soirs et week-ends, depuis Saint-Maurice ; véhicule banalisé sur demande.',
      ],
    },
    barometre: 'Taille, saut, nombre d’œufs, durée du cycle : chaque chiffre de cette page vient d’une source publique citée en bas. Pour aller plus loin : [les puces, tout savoir](/blog/puces-tout-savoir) et notre page [traitement contre les puces en Île-de-France](/services/puces).',
    interventionNote: 'Pour comprendre chaque stade et ce que vise le traitement, lisez [le cycle de vie de la puce](/blog/cycle-de-vie-puce) ; si vous hésitez encore sur l’insecte, notre outil [identifier un nuisible](/identifier-nuisible) vous guide en quelques questions.',
    methodes: {
      titre: 'Insecticide, vapeur, aspirateur : les outils de l’élimination des puces à Créteil',
      intro: 'Aucun outil ne suffit seul, parce que chaque stade de la puce se cache à un endroit différent : nous combinons les méthodes et vous expliquons le rôle de chacune.',
      items: [
        { t: 'L’insecticide avec régulateur de croissance', x: 'Appliqué par un technicien Certibiocide sur les sols, les plinthes et les textiles, il tue les adultes et empêche œufs et larves d’atteindre l’âge adulte : c’est la base du traitement, car il atteint les stades que l’on ne voit pas.' },
        { t: 'La vapeur sèche', x: 'Très chaude et peu humide, elle traite sans produit le canapé, les coussins et le matelas de l’animal, en complément de l’insecticide.' },
        { t: 'L’aspiration, avant et après', x: 'Elle retire environ 90 % des œufs d’une moquette, mais seulement 15 à 27 % des larves : indispensable avant et après notre passage, elle ne remplace pas le traitement.' },
        { t: 'Le lavage à 60 °C', x: 'Couchage de l’animal, plaids, housses, draps : tout ce qui passe en machine se lave à 60 °C avant notre arrivée ; le reste reçoit la vapeur sèche.' },
        { t: 'Ce qu’il vaut mieux éviter', x: 'Les fumigènes du commerce ne sont pas recommandés contre les puces (université du Kentucky) : mieux vaut un traitement ciblé des sols et des textiles, là où vivent larves et cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Six bonnes raisons de choisir notre société de désinsectisation à Créteil contre les puces',
      items: [
        { t: 'Le prix avant le déplacement', x: 'Dès 120 € TTC pour un appartement, devis gratuit sur photo pour le reste, connu avant d’ouvrir la porte.' },
        { t: 'L’origine recherchée', x: 'Animal, ancien occupant, vacances, rongeurs, meuble d’occasion : sans source identifiée, les puces reviennent. Nous la cherchons à chaque visite.' },
        { t: 'Tout le logement traité', x: 'Pas seulement la pièce où l’on se fait piquer : tous les sols où passe l’animal, les textiles et le couchage.' },
        { t: 'Des techniciens Certibiocide', x: 'Des produits professionnels autorisés, appliqués par des techniciens certifiés, avec des consignes claires pour enfants et animaux.' },
        { t: 'La discrétion', x: 'Véhicule banalisé sur demande : vos voisins de palier n’ont pas à savoir pourquoi nous sommes là.' },
        { t: 'Une garantie et une attestation', x: 'Garantie 1 an, second passage si besoin, attestation pour le bailleur ou le syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Créteil : préparer le logement contre les puces',
      faire: [
        'Passer l’**aspirateur** partout (sols, plinthes, canapé, dessous des lits), puis jeter le **sac dehors**, fermé.',
        'Laver à **60 °C** le couchage de l’animal, les plaids, les draps et les housses.',
        'Prendre rendez-vous chez le **vétérinaire** pour traiter l’animal au même moment.',
        'Dégager les **sols** : jouets, cartons, vêtements et chaussures posés par terre.',
        'Photographier une **puce**, les **piqûres** ou le panier pour le devis.',
      ],
      eviter: [
        'Les **fumigènes** et les bombes achetés en grande surface.',
        'Laver les sols à **grande eau** juste avant le passage.',
        'Déplacer le panier de l’animal dans une **autre pièce**, ce qui agrandit la zone à traiter.',
        'Laisser l’animal **sans traitement** en comptant sur celui du logement.',
        'Descendre les textiles infestés à la **cave** ou dans un box : les puces y attendront votre retour.',
      ],
      note: 'Vous n’avez pas d’animal et vous êtes piqué ? Lisez d’abord [des puces à la maison sans animal](/blog/puces-maison-sans-animal), puis envoyez-nous une photo.',
    },
    tarifsIntro: 'À Créteil, le prix d’un traitement anti-puces dépend de la surface, du nombre de pièces où vit l’animal et du type de sol. Il est donné sur photo ou par téléphone, avant tout déplacement.',
    garantie: {
      titre: 'Encore des puces après le traitement à Créteil ? Ce que couvre la garantie',
      paras: [
        'Quelques puces dans les semaines qui suivent, c’est normal : des adultes sortent encore des cocons pendant environ deux semaines, et l’université du Kentucky précise qu’il peut en rester quelques-unes plusieurs semaines. Continuez d’aspirer et laissez le produit agir.',
        'Si des puces sont toujours là **au-delà de 4 semaines**, un nouveau traitement peut être nécessaire. Pendant **un an**, nous revenons constater et traiter de nouveau si besoin, après avoir cherché la cause : animal non traité, rongeurs, chat errant, pièce oubliée.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics et résidences de Créteil : traiter les puces à l’échelle d’un immeuble',
      intro: 'Dans une ville de résidences, une infestation dépasse vite un seul logement quand la source est commune. Compte rendu et attestation à chaque passage.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Caves, locaux et cours : recherche de la source (rongeurs, chats installés), traitement des parties communes et des logements touchés, lien avec la dératisation.' },
        { t: 'Résidences étudiantes et foyers', x: 'Traitement des chambres entre deux occupants ou en cours d’année, avec un compte rendu par logement.' },
        { t: 'Propriétaires bailleurs et gestion locative', x: 'Traitement d’un logement vacant avant l’arrivée d’un locataire, quand le précédent avait un animal, avec attestation pour le dossier.' },
        { t: 'Locaux qui accueillent des animaux', x: 'Toilettage, pension, refuge : un suivi régulier des sols et des textiles, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter que les puces reviennent à Créteil',
      items: [
        { t: 'L’animal', x: 'Un antiparasitaire régulier, choisi avec le vétérinaire, protège à la fois l’animal et le logement.' },
        { t: 'L’aspirateur', x: 'Une aspiration régulière des sols, des plinthes et du canapé retire les œufs avant qu’ils ne deviennent des larves.' },
        { t: 'Le couchage', x: 'Le panier et les plaids de l’animal passent régulièrement à 60 °C.' },
        { t: 'Les recoins du jardin', x: 'Dégagez le dessous des terrasses, les pieds de haies et les abris où se couchent les chats du voisinage : le soleil dessèche les jeunes puces.' },
        { t: 'Les caves et les rongeurs', x: 'Signalez au gestionnaire toute trace de souris ou de rat : une colonie au sous-sol peut ramener des puces dans les étages.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Créteil (94000) : une société de désinsectisation joignable 7j/7',
      paras: [
        'Un nourrisson couvert de piqûres, un emménagement bloqué par une infestation, une personne âgée qui ne dort plus : ce sont des **urgences**, et nous les traitons en priorité, soirs et week-ends compris.',
        'Envoyez une photo sur WhatsApp ou appelez le **07 68 07 72 19** : nous vous donnons le prix et un créneau. Notre **exterminateur de puces** arrive de Saint-Maurice avec le pulvérisateur, le générateur de vapeur sèche, pour traiter tout le logement dès sa venue.',
      ],
    },
    mairieNote: 'À Créteil, des puces liées à des rongeurs ou à des chats errants dans les parties communes se signalent d’abord au **syndic** ou au **bailleur**. Si rien ne bouge et que la salubrité de l’immeuble est en cause, la mairie, garante des règles d’hygiène sur la commune, peut être saisie.',
  },
}

export default fiche
