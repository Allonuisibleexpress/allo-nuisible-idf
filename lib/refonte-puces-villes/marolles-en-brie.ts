// Puces à Marolles-en-Brie : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/marolles-en-brie.txt (extrait Wikipédia), article Wikipédia complet
// (maquettes/outils/derat-blocs/wiki/marolles-en-brie.txt : communes limitrophes Sucy-en-Brie, Boissy-Saint-Léger, Santeny, Villecresnes)
// et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
// Écarté : la donation de 1097 (référence souhaitée sur Wikipédia), les personnes citées par Wikipédia (résidence liée à l’impératrice,
// propriétaires successifs), le nom du centre équestre, les revenus, toute donnée de logement (absente de l’article).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94048', 'Marolles-en-Brie')
const WIKI = wiki('Marolles-en-Brie', 'domaine de Grosbois, forêt de Notre-Dame, vallée du Réveillon, communes limitrophes, rue Pierre-Bezançon et ses fermes, château du Buisson, population')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Ancienne grange rue Pierre-Bezançon, maison de ville autour d’une cour partagée, jardin ombragé de grands arbres ou terrain qui bute sur les bois : à Marolles-en-Brie, chaque adresse a sa façon d’accueillir des puces. Nous démêlons l’origine, puis notre traitement atteint œufs, larves et cocons là où ils se cachent, sous vos pieds.',
  societe: {
    titre: 'Société de désinsectisation à Marolles-en-Brie (94440) : des puces à déloger du sol avant tout',
    paras: [
      'Une puce que l’on aperçoit, c’est la partie émergée d’un iceberg. Les données de Wikipédia sont nettes : dans une population installée, la moitié des individus (**50 %**) sont des œufs, un gros tiers (**35 %**) des larves, un dixième (**10 %**) des cocons, et les adultes ferment la marche avec **5 %**. Notre **société de désinsectisation** ne se contente donc pas de tuer ce qui saute ; elle vise les trois stades immobiles qui garnissent tapis, parquets et paniers.',
      'Marolles-en-Brie réunit **4 781 habitants** sur **4,60 km²** (Insee). Wikipédia la présente comme une commune périurbaine à dominante résidentielle et forestière, dont la partie bâtie est enserrée par le domaine de Grosbois à l’ouest et la forêt de Notre-Dame sur ses flancs nord et est, tandis que la vallée du Réveillon ferme le territoire au sud. Des maisons au contact des bois, des chats qui circulent, une faune sauvage toute proche : un décor propice aux changements d’hôte des puces.',
      'Nos techniciens **Certibiocide**, installés à **Saint-Maurice**, viennent à Marolles du lundi au dimanche, tard dans la journée s’il le faut. Quand un rongeur se révèle à l’origine des piqûres, nous enchaînons avec la [dératisation à Marolles-en-Brie](/deratisation/marolles-en-brie) ou la page [souris à Marolles-en-Brie](/souris/marolles-en-brie). Des piqûres en ligne sur les bras au réveil ? Comparez avec les [punaises de lit à Marolles-en-Brie](/punaises-de-lit/marolles-en-brie).',
    ],
  },
  chiffres: [
    { valeur: '1 040 hab/km²', texte: 'à Marolles-en-Brie (4 781 habitants, 4,60 km²) : une densité modeste, où un chat parcourt plusieurs jardins en une seule soirée.', source: GEO },
    { valeur: '3 côtés', texte: 'de la partie urbaine sont bordés de bois, d’après Wikipédia : Grosbois à l’ouest, Notre-Dame côté nord et côté est. Le long de ces lisières vit une faune capable de transporter des puces.', source: WIKI },
    { valeur: '50 %', texte: 'des puces d’un foyer sont encore à l’état d’œuf, quand les adultes plafonnent à 5 % : les sauteuses visibles cachent une réserve bien plus importante au sol.', source: WIKI_FLEA },
    { valeur: '12 mois', texte: 'au maximum dans son cocon, au frais, pour une puce déjà formée (université de Californie) : une maison fermée longtemps peut se réveiller avec ses puces.', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces à Marolles-en-Brie : fermes anciennes, grandes propriétés, lisières et cours, cinq décors à part',
    intro: 'Marolles-en-Brie tient dans un écrin de verdure : trois lisières boisées, puis la vallée du Réveillon et son golf au sud. À l’intérieur, le bâti va des fermes du prieuré aux maisons de ville groupées autour de cours. Chaque cadre pose ses propres questions quand des puces s’invitent.',
    zones: [
      {
        nom: 'Rue Pierre-Bezançon, les fermes de l’ancien prieuré',
        texte: 'La **rue Pierre-Bezançon** concentre le patrimoine relevé par Wikipédia : le presbytère de 1771, qui accueillit la mairie en 1844, le prieuré devenu château avec canal et abreuvoir, un puits, et deux fermes rattachées jadis au prieuré. À la **ferme de Combault**, Wikipédia date d’avant 1770 la grange et l’étable, et le logis conserve un escalier du début du XVIIIe siècle ; la **ferme de Veaurichard** a laissé place à une école. Dans une dépendance agricole transformée en logement, les vieux planchers, les marches de bois et les recoins de pierre offrent aux larves des cachettes que l’aspirateur n’atteint pas.',
        photo: photoVille('marolles-en-brie', 'ferme-de-combault.jpg', 'Maison de moellons de la ferme de Combault à Marolles-en-Brie, chevrons apparents et jardinières', 'La **ferme de Combault** : entre vieilles pierres et poutres, une larve de puce ne manque jamais de cachette.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_Combault_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_2.jpg'),
      },
      {
        nom: 'Route de Santeny, autour de la grille du Buisson',
        texte: 'Au 2-4 de la **route de Santeny**, la grille d’honneur de l’ancien **château du Buisson**, datée de la fin du XVIIe et du XVIIIe siècle, signale un domaine dont il ne reste que deux pavillons. La même route accueille le monument aux morts érigé en 1922. Les grandes parcelles anciennes, avec leurs murs, leurs remises et leurs arbres, plaisent aux chats du voisinage comme aux petits rongeurs. Une remise, un appentis contre un mur, un tas de bûches à l’ombre : c’est là que les puces d’un animal de passage trouvent la fraîcheur qui leur convient.',
        photo: photoVille('marolles-en-brie', 'grille-chateau-du-buisson.jpg', 'La grille d’honneur de l’ancien château du Buisson à Marolles-en-Brie', 'La **grille du château du Buisson** : derrière les hauts murs, remises et appentis accueillent chats et rongeurs, avec leurs puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Portail_Ch%C3%A2teau_Buisson_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Lisière ouest, côté domaine de Grosbois',
        texte: 'Un cerf sculpté veille sur le **portail d’accès au domaine de Grosbois**, qui borde la commune à l’ouest selon Wikipédia. Ce grand ensemble boisé héberge une faune sauvage, et le NPIC rappelle que les animaux sauvages comptent parmi les apporteurs possibles de puces. Un jardin voisin du domaine peut recevoir, la nuit, la visite de ces animaux, qui se reposent parfois sous une haie ou contre une clôture. Pour un chien qui renifle chaque recoin du terrain le matin, l’exposition existe : un antiparasitaire tenu à jour suffit en général à la neutraliser.',
        photo: photoVille('marolles-en-brie', 'derat-cerf-portail-grosbois.jpg', 'Sculpture de cerf sur le portail d’accès au domaine de Grosbois à Marolles-en-Brie', 'Le **portail de Grosbois** et son cerf : près des grands domaines boisés, la faune sauvage peut déposer des puces au fond des jardins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sculpture_Cerf_Portail_Acc%C3%A8s_Domaine_Grosbois_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Square du Héron-Cendré, des maisons autour d’une cour',
        texte: 'Au **square du Héron-Cendré**, des maisons de ville se partagent une cour agrémentée d’un bac de brique planté. Ce type d’ensemble rapproche les foyers : un chat qui fait le tour des seuils, une souris qui passe d’un garage à l’autre, et plusieurs familles peuvent se gratter en même temps. Les puces ne voyagent guère seules sur de longues distances, mais un animal les transporte sans peine. Quand deux voisins nous appellent pour les mêmes symptômes, nous cherchons une source commune avant de traiter chaque maison.',
        photo: photoVille('marolles-en-brie', 'square-du-heron-cendre.jpg', 'Cour entre maisons de ville avec bac de brique planté à Marolles-en-Brie', 'Le **square du Héron-Cendré** : autour d’une cour commune, un seul chat porteur de puces peut toucher plusieurs foyers.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_H%C3%A9ron_Cendr%C3%A9_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Rue des Vergers, l’ombre des grands arbres',
        texte: 'Dans la **rue des Vergers**, de grands arbres laissent retomber leur feuillage sur les pelouses. Cette ombre généreuse a son revers : les jeunes puces, que le soleil dessèche sur un gazon dégagé, survivent sans difficulté dans un sol frais et ombragé (NPIC). Si votre chien ou votre chat a son coin de sieste sous un arbre, au pied d’une haie ou contre le mur nord, c’est ce coin qu’il faut surveiller, et éclaircir au besoin. Ailleurs, le gazon ensoleillé reste peu accueillant pour elles.',
        photo: photoVille('marolles-en-brie', 'rue-des-vergers.jpg', 'Rue des Vergers à Marolles-en-Brie, grands arbres au feuillage retombant sur une pelouse', 'La **rue des Vergers** : sous un feuillage épais, le sol garde une fraîcheur que les jeunes puces apprécient.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Vergers_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Marolles-en-Brie : savoir ce que l’on a sous les yeux',
    intro: 'Ce qui alerte, ce sont rarement les puces elles-mêmes : un chat qui se lèche sans arrêt, un point sombre qui bondit sur le carrelage, des boutons qui grattent aux jambes. Ces quatre photos vous aident à faire le lien. Une image envoyée par WhatsApp nous permet ensuite de confirmer, gratuitement.',
    items: [
      {
        nom: 'La puce adulte, une sauteuse aplatie',
        texte: 'Mesurant 1 à 3 mm, sans ailes et de teinte brun foncé, elle est comprimée de profil, ce qui l’aide à progresser dans la fourrure (NPIC). Un bond l’emmène à **18 cm** de hauteur et **33 cm** plus loin. Sur nos compagnons à quatre pattes, la puce du chat règne sans partage : plus de 90 % des individus prélevés. Comme les adultes pèsent **5 %** de l’effectif, en apercevoir trois ou quatre signale déjà une installation sérieuse.',
        photo: { ...PH_PUCE, legende: 'Une **puce adulte** : dans une maison de Marolles-en-Brie, elle passe du couchage du chien aux chevilles de la famille.' },
      },
      {
        nom: 'La larve, au fond des fibres',
        texte: 'Pâle, vermiforme, privée de pattes, elle évite la lumière et ne grimpe jamais sur l’animal ; tapis, dessous de meubles et rainures du bois sont son territoire. Elle pèse **35 %** de la population. L’aspirateur ôte autour de 90 % des œufs d’une moquette, mais à peine **15 à 27 %** des larves, cramponnées aux fibres : c’est pour elles que le produit doit être appliqué au sol.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : chez un Marollais, elle se faufile entre les lames et sous les meubles bas.' },
      },
      {
        nom: 'Le cocon, l’étape cachée',
        texte: 'La larve se change en nymphe à l’intérieur d’un **cocon** qui se couvre de poussière et passe inaperçu le long des plinthes ou sous un lit. L’adulte qui s’y forme peut y demeurer **jusqu’à 12 mois** au frais ; d’après l’université du Kentucky, dans une habitation vide, il peut attendre l’arrivée d’occupants pour en sortir. Le retour des habitants donne alors le signal des sorties.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** contre une plinthe : à Marolles-en-Brie, une maison fermée pendant les vacances peut en receler.' },
      },
      {
        nom: 'Les piqûres, en bas des jambes',
        texte: 'Des boutons rouges réunis par petits paquets, très prurigineux, sur le bas des jambes : la puce, avec ses 18 cm de saut, atteint rarement plus haut chez un adulte debout. Un enfant assis par terre ou une personne allongée sur le canapé peuvent en avoir ailleurs. Pour lever le doute, consultez [comment distinguer piqûre de puce, de punaise et de moustique](/blog/piqures-punaise-puce-ou-moustique-difference) ; une peau qui s’enflamme se montre au pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : à Marolles-en-Brie aussi, ce sont les chevilles qui trinquent les premières.' },
      },
    ],
  },
  local: {
    titre: 'Puces à Marolles-en-Brie : bois, vallée, vieilles bâtisses et maisons fermées',
    paras: [
      'Les bois d’abord. Selon Wikipédia, la partie urbaine est prise entre Grosbois et Notre-Dame, sur trois côtés. Promener son chien dans ces allées n’a rien de risqué en soi ; ce sont les fourrés humides et les terriers qui abritent la faune sauvage, que le NPIC cite parmi les sources de puces. Le soir, cette faune peut s’aventurer dans les jardins voisins, se reposer sous un abri ou une terrasse, et y laisser des œufs que les animaux domestiques ramassent ensuite.',
      'La vallée ensuite. Au sud coule le Réveillon, qui rejoint l’Yerres puis la Seine ; sa vallée, qui accueille un golf de 18 trous, ferme le territoire, que borde aussi la ligne TGV. Près de l’eau, les recoins ombragés et frais offrent aux larves de puces ce qu’elles recherchent : ombre, fraîcheur, abri. Un terrain en pente vers la vallée, avec un abri de jardin peu ouvert ou un tas de bois au fond, se surveille avec attention si un animal y passe ses journées.',
      'Les vieilles bâtisses enfin. Fermes du prieuré, pavillons d’anciens châteaux, maisons comme la Belle Image, rue du Pressoir, que Wikipédia date du XVIIe et du XVIIIe siècle : ces murs ont leurs caves, leurs greniers, leurs dépendances. Une souris installée dans une remise ou un grenier peut y introduire des puces, et les occupants se font piquer sans avoir d’animal. Ces cas sont développés dans [puces à la maison sans chien ni chat](/blog/puces-maison-sans-animal) ; si un rongeur se confirme, la [dératisation à Marolles-en-Brie](/deratisation/marolles-en-brie) complète notre traitement.',
      'Reste la maison qui dort. Départ en vacances avec le chien en pension, séjour prolongé chez des proches, logement en attente de vente : la maison fermée garde ses cocons au chaud ou au frais, et les puces adultes patientent jusqu’au retour. La conduite à tenir figure dans [retour de congés, logement vide : que faire contre les puces](/blog/puces-retour-de-vacances-logement-vide). Quant aux saisons, elles pèsent surtout dehors : selon la chaleur et l’hygrométrie, une génération met entre **12 et 174 jours** à se former, et la maison chauffée l’entretient toute l’année.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Marolles-en-Brie (94440) : comment se déroule notre venue',
    etapes: [
      { t: 'Le premier échange', x: 'Par téléphone ou sur WhatsApp, nous retraçons l’histoire : animal à la maison ou non, emménagement récent, vacances, chat du voisinage, meuble d’occasion, bruits dans les combles. Une photo de l’insecte, des piqûres ou du couchage suffit à identifier le coupable et à fixer le tarif du traitement : **dès 120 € TTC** en appartement, chiffrage gratuit pour une maison ([prix du traitement anti-puces](/tarifs/puces)).' },
      { t: 'L’inspection pièce par pièce', x: 'Premier arrêt : là où dort l’animal. Ensuite, le technicien suit ses circuits, canapé, lits, tapis, escalier. Dans une maison marollaise, il inclut le garage, la cave, l’abri de jardin et, s’il est accessible, le grenier. Il relève au passage tout indice de rongeur. Plinthes, lames de parquet et dessous des meubles passent sous sa lampe.' },
      { t: 'Le traitement des sols et des textiles', x: 'Nous couvrons l’ensemble des sols, plinthes, tapis et tissus d’un **insecticide professionnel muni d’un régulateur de croissance** : les adultes y succombent, les œufs et les larves cessent de se développer. La **vapeur sèche** vient compléter sur les textiles épais. Votre animal reçoit son soin chez le vétérinaire, jamais de notre main ; nous coordonnons simplement les calendriers.' },
      { t: 'Après notre départ', x: 'Les deux semaines suivantes, des puces vont encore sortir de leurs cocons : c’est prévu. Aspirer chaque jour, ou un jour sur deux, puis vider le sac à l’extérieur hâte la fin. Toujours des puces actives au bout de **4 semaines** ? Un retour **si besoin** est couvert par la **garantie 1 an**. Une attestation de traitement vous est remise pour votre bailleur ou votre syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Marolles-en-Brie (94440) : cinq situations, cinq réponses',
    cas: [
      { t: 'Le retour de vacances piquant', x: 'Trois semaines au bord de la mer, le chat confié à une voisine. Au retour, la famille se fait piquer dès le premier soir dans le salon. Des cocons formés avant le départ attendaient les occupants. Chaque pièce où vivait le chat reçoit le produit, et deux semaines d’aspiration régulière achèvent le travail.' },
      { t: 'Le chien et les fourrés de la lisière', x: 'Le terrain touche presque le bois. Le chien gratte sous la haie du fond, où un animal sauvage a pris ses habitudes, et rapporte des puces. Le chien part chez le vétérinaire ; la maison et l’abri de jardin reçoivent notre traitement ; nous conseillons ensuite de dégager la base de la haie.' },
      { t: 'La souris du grenier d’une maison ancienne', x: 'Aucun animal, mais des piqûres dans la chambre sous les combles. Des crottes de souris dans le grenier livrent l’explication. Nous désinsectisons la chambre et le grenier, puis nos collègues prennent le relais avec la lutte contre les [souris à Marolles-en-Brie](/souris/marolles-en-brie).' },
      { t: 'Deux maisons voisines autour d’une cour', x: 'Deux familles d’un même ensemble se plaignent de piqûres la même semaine. Un chat errant dort dans un local commun. Nous traitons les deux maisons et le local, et conseillons de fermer l’accès pour supprimer la source.' },
      { t: 'L’acheteur d’une maison restée vide', x: 'La vente a pris plusieurs mois ; l’ancien propriétaire avait un chien. À l’emménagement, les piqûres commencent. Nous traitons l’ensemble des sols avant l’installation des meubles, ce qui facilite l’accès à chaque recoin, et remettons une attestation.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Marolles-en-Brie : qui prend le traitement en charge ?',
    paras: [
      'Pour un propriétaire occupant, le sujet est vite réglé : c’est lui qui commande et paie l’intervention. En location, le cadre change. Le bailleur doit fournir un logement indemne de nuisibles et de parasites, comme le prévoit la loi du 6 juillet 1989 (article 6) ; Service-public.fr fait d’ailleurs de l’absence d’animaux nuisibles un critère de décence.',
      'Un locataire qui découvre des puces juste après son arrivée peut donc solliciter son **propriétaire**. Envoyez-lui un courrier ou un courriel rapide, en joignant photos et date d’entrée. Si les puces apparaissent plus tard et viennent manifestement de votre animal, l’intervention reste à votre charge.',
      'Dans un ensemble de maisons avec parties communes, une source située dans un local partagé relève du **syndic**, qui fait désinsectiser ces espaces ; la dépense rejoint les **charges récupérables**. Notre attestation détaille les lieux traités et l’origine relevée, et la répartition des frais est détaillée dans [location, copropriété : qui règle la note des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est votre tarif contre les puces à Marolles-en-Brie ?', a: 'Le traitement d’un appartement commence à **120 € TTC**. Pour une maison, garage et dépendances inclus si besoin, nous chiffrons gratuitement sur photos ou au téléphone ([tarifs puces](/tarifs/puces)).' },
    { q: 'Un samedi soir, puis-je vous appeler en urgence depuis Marolles ?', a: 'Oui. Notre équipe de Saint-Maurice tourne 7j/7, y compris les soirs et les samedis et dimanches. Précisez si un bébé, une femme enceinte ou une personne âgée est piqué : nous en tenons compte pour fixer l’heure.' },
    { q: 'Notre jardin borde la forêt de Notre-Dame : mon chien peut-il ramener des puces du bois ?', a: 'C’est possible si sa protection a expiré. Les fourrés et les terriers abritent une faune sauvage qui peut porter des puces (NPIC). Gardez l’antiparasitaire à jour, inspectez le pelage après la promenade et lavez régulièrement son couchage.' },
    { q: 'Nous vivons près du domaine de Grosbois : la faune du domaine est-elle une source de puces ?', a: 'Elle peut l’être pour les jardins voisins, la nuit, quand un animal sauvage se repose sous une haie ou un abri. Fermez les dessous de terrasse et d’abri, rangez le bois de chauffage surélevé, et surveillez les coins où votre animal dort dehors.' },
    { q: 'Nous habitons une ancienne dépendance de ferme rue Pierre-Bezançon : comment traitez-vous ces vieux sols ?', a: 'Avec patience : planchers anciens, marches usées et jointures entre pierres retiennent larves et cocons. Le technicien applique le produit au plus près de ces fentes. Ensuite, un embout fin d’aspirateur passé quotidiennement, ou presque, fait le reste.' },
    { q: 'Dans une cour partagée comme celle du square du Héron-Cendré, un chat peut-il infester plusieurs maisons ?', a: 'Oui, s’il dort sur les seuils ou dans un local commun. Les puces se déplacent peu seules, mais l’animal les dissémine. Prévenez vos voisins et, s’il existe un syndic, demandez-lui de faire traiter les parties communes en même temps que les logements.' },
    { q: 'Mon terrain descend vers la vallée du Réveillon : faut-il craindre davantage les puces ?', a: 'Les jeunes puces préfèrent l’ombre et la fraîcheur au soleil, qui les dessèche (NPIC). Un fond de jardin humide, un abri jamais ouvert ou un tas de bois au sol leur conviennent. Aérez ces zones et empêchez votre animal d’y installer son coin de sieste.' },
    { q: 'Sous les grands arbres de mon jardin, la pelouse reste à l’ombre : est-ce un problème ?', a: 'Seulement si un animal s’y couche. Le sol frais protège les jeunes stades, alors qu’une pelouse au soleil ne les retient pas. Déplacez le coin de repos du chien vers une zone plus lumineuse et dégagez la base des haies.' },
    { q: 'Nous avons acheté une vieille maison du côté de l’église Saint-Julien-de-Brioude : contrôler les puces avant d’emménager est-il utile ?', a: 'Si l’ancien occupant avait un animal, oui. Des cocons peuvent attendre plusieurs mois dans une maison vide. Le traitement est plus simple avant l’arrivée des meubles : appelez-nous dès la remise des clés.' },
    { q: 'Des souris au garage, une maison proche des bois : ces rongeurs expliquent-ils nos piqûres ?', a: 'Probablement. Le NPIC compte les rongeurs parmi les porteurs possibles de puces. Nous traitons les pièces où vous êtes piqués et le garage, puis la [dératisation à Marolles-en-Brie](/deratisation/marolles-en-brie) supprime les souris.' },
    { q: 'Mon chat dort dans l’abri de jardin : faut-il l’inclure ?', a: 'Oui. Son couchage y concentre œufs et larves, et l’abri réinfesterait la maison après notre passage. Videz-le des vieux coussins et cartons, lavez ce qui peut l’être à 60 °C, et laissez-nous l’accès le jour venu.' },
    { q: 'Devons-nous sortir de chez nous pendant le traitement ?', a: 'Oui, pendant l’application et jusqu’au séchage complet ; la durée dépend du produit et vous est précisée sur place. Chien et chat patientent chez un proche, on recouvre l’aquarium après avoir arrêté sa pompe, et les petits ne retournent jouer par terre qu’une fois les sols secs.' },
    { q: 'J’ai traité mon chien et vaporisé un spray : pourquoi les puces continuent-elles ?', a: 'Parce que les puces adultes ne sont qu’une avant-garde : près de **95 %** de la population se cache dans la maison, à l’état d’œufs, de larves ou de cocons, là où un spray de surface ne descend pas. Sans traitement des sols avec un régulateur de croissance, de nouvelles générations remplacent celles que vous avez tuées.' },
    { q: 'Combien de temps verrai-je encore des puces après votre intervention ?', a: 'Quelques-unes pendant environ deux semaines, le temps que les cocons existants s’ouvrent (université de Californie). Selon l’université du Kentucky, en croiser pendant quelques semaines reste dans l’ordre des choses ; passé **4 semaines**, téléphonez-nous, car la **garantie 1 an** inclut un retour si besoin.' },
    { q: 'Mon enfant a avalé une puce en jouant avec le chat : est-ce grave ?', a: 'Rarement, mais la puce peut transmettre le ténia **Dipylidium caninum**, que l’animal attrape lui aussi en avalant une puce pendant sa toilette. Parlez-en à votre médecin ou au vétérinaire, qui vous indiqueront la conduite à tenir.' },
    { q: 'Faut-il jeter le panier, les tapis ou le canapé ?', a: 'Non. Panier, plaids et housses passent à 60 °C ; tapis et canapé reçoivent le produit et la vapeur sèche. Jeter un meuble ne résout rien si le reste du logement n’est pas traité, et le transport peut disperser des œufs.' },
    { q: 'Le froid de l’hiver ou la chaleur de l’été changent-ils quelque chose ?', a: 'Dehors, oui : il faut entre 12 et 174 jours pour qu’un œuf devienne adulte, vite en été, lentement en hiver. À l’intérieur, le chauffage maintient des conditions favorables douze mois sur douze.' },
    { q: 'Un insecticide en fumigène acheté en magasin peut-il suffire ?', a: 'L’université du Kentucky ne le conseille pas contre les puces : la brume retombe sur les surfaces sans atteindre le fond des fibres ni les fentes. Votre **exterminateur** applique le produit là où se trouvent réellement larves et cocons.' },
    { q: 'Travaillez-vous dans les communes autour de Marolles-en-Brie ?', a: 'Oui : à [Sucy-en-Brie](/puces/sucy-en-brie) au nord, à [Boissy-Saint-Léger](/puces/boissy-saint-leger) à l’ouest, à [Santeny](/puces/santeny) à l’est et à [Villecresnes](/puces/villecresnes) au sud. Le reste du secteur figure sur notre page [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Comment se passe la prise de rendez-vous ?', a: 'Adressez par WhatsApp (ou annoncez au **07 68 07 72 19**) la photo d’une puce (collée sur du ruban adhésif), de vos piqûres et du couchage de l’animal, avec la surface et le nombre de niveaux. Nous vous répondons avec un prix et des créneaux, sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_FLEA,
    WIKI_FELIS,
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
      titre: 'Se débarrasser des puces à Marolles-en-Brie (94440) : les points clés',
      points: [
        '**Coût** : appartement à partir de 120 € TTC ; maison et dépendances chiffrées gratuitement ([voir les tarifs](/tarifs/puces)).',
        '**Où agir** : sur les sols et les textiles, qui abritent 95 % de la population de puces.',
        '**Sources à Marolles** : faune des bois, chats des cours et des jardins, rongeurs des dépendances, maison fermée.',
        '**Méthode** : produit professionnel à régulateur de croissance sur les sols, vapeur sèche sur les textiles.',
        '**Animal** : soigné par son vétérinaire, en coordination avec notre passage.',
        '**Suivi** : deux semaines d’aspiration ; nouveau passage si besoin, couvert douze mois par notre garantie 1 an.',
        '**Urgence** : du lundi au dimanche, soirées incluses ; voiture sans logo à la demande.',
      ],
    },
    barometre: 'Taille, saut, ponte, durée de développement : les données chiffrées de cette page proviennent des sources publiques listées en bas. Pour la démarche détaillée, rendez-vous sur notre page [traitement anti-puces](/services/puces).',
    interventionNote: 'Comprendre la succession œuf, larve, cocon, adulte explique tout notre protocole : voyez [comment vit et se reproduit une puce](/blog/cycle-de-vie-puce). Si l’insecte vous laisse perplexe, passez par [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des puces à Marolles-en-Brie : nos outils, stade par stade',
      intro: 'Pas de solution unique contre un insecte qui vit sous quatre formes. Nous associons plusieurs moyens, chacun choisi pour un stade précis.',
      items: [
        { t: 'Insecticide à régulateur de croissance', x: 'Nos techniciens Certibiocide le déposent sur sols, plinthes et tissus ; les adultes meurent et la relève reste bloquée au stade d’œuf ou de larve. Rien ne le remplace dans le traitement.' },
        { t: 'La vapeur sèche', x: 'Elle pénètre les textiles épais (canapé, fauteuils, coussin du chien) sans les détremper, en complément du produit.' },
        { t: 'L’aspirateur, avant et après', x: 'Redoutable sur les œufs, décevant sur les larves (15 à 27 % seulement retirées d’une moquette) : un allié de préparation et de suivi, pas une solution.' },
        { t: 'Le lave-linge à 60 °C', x: 'Le linge de maison et le coussin de l’animal y tournent avant notre venue.' },
        { t: 'Le fumigène, écarté', x: 'Les entomologistes du Kentucky le jugent inadapté aux puces : nous lui préférons une application ciblée là où vivent les jeunes stades.' },
      ],
    },
    pourquoi: {
      titre: 'Marolles-en-Brie : les atouts de notre société de désinsectisation face aux puces',
      items: [
        { t: 'Un tarif clair', x: 'Appartement à partir de 120 € TTC, maison chiffrée gratuitement, montant connu avant la visite.' },
        { t: 'Une enquête sur l’origine', x: 'Faune du bois, chat du voisinage, rongeur, maison fermée : nous traitons la cause autant que les puces.' },
        { t: 'La maison entière', x: 'Pièces de vie, chambres, garage, abri, grenier si besoin : pas d’oubli qui relancerait l’infestation.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, produits professionnels, précautions écrites remises à la famille.' },
        { t: 'Pas de logo devant chez vous', x: 'Un véhicule banalisé si vous le souhaitez : la visite passe inaperçue dans la rue.' },
        { t: 'Douze mois de suivi', x: 'Retour si besoin couvert par la garantie 1 an, attestation fournie pour un bailleur ou un syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Marolles-en-Brie : préparer la maison',
      faire: [
        'Passer l’aspirateur dans toutes les pièces, sous les meubles et le long des plinthes, puis sortir le **sac** de la maison.',
        'Faire tourner à **60 °C** le linge de lit, les plaids et le panier.',
        'Fixer avec le **vétérinaire** le soin de l’animal à la même période.',
        'Ramasser tout ce qui encombre les **sols** : jouets, chaussures, cartons.',
        'Ouvrir l’accès au **garage**, à la cave, à l’abri et au grenier.',
      ],
      eviter: [
        'Les **fumigènes** et bombes insecticides du commerce.',
        'Un nettoyage des sols à la **serpillière** très humide juste avant.',
        'Le déplacement du **couchage** de l’animal.',
        'Une intervention sans **soin vétérinaire** en parallèle.',
        'Le stockage des textiles à traiter dans la **cave** ou l’abri.',
      ],
      note: 'Toutes les bases sur cet insecte se trouvent dans notre dossier [les puces, tout savoir](/blog/puces-tout-savoir). Une photo de vos piqûres nous permettra ensuite de confirmer.',
    },
    tarifsIntro: 'À Marolles-en-Brie, nous calculons le coût d’un traitement anti-puces selon la surface, les niveaux, les pièces où circule l’animal et les annexes à traiter (garage, cave, abri, grenier). Vous le recevez par écrit après envoi de photos ou un appel.',
    garantie: {
      titre: 'Marolles-en-Brie : que faire si des puces réapparaissent après notre visite ?',
      paras: [
        'Une quinzaine de jours de sorties tardives est normale : les cocons tissés avant notre arrivée s’ouvrent un à un, et l’université du Kentucky admet que des puces isolées se montrent plusieurs semaines. Pendant cette période, l’aspirateur reste votre allié principal.',
        'Passé **4 semaines**, une activité persistante peut justifier un nouveau traitement. Notre garantie d’un an couvre ce retour : nous identifions d’abord ce qui relance les puces (animal sans soin, rongeur, faune du jardin, pièce oubliée) avant d’intervenir de nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics et professionnels de Marolles-en-Brie : traiter les puces avec méthode',
      intro: 'Maisons louées, ensembles avec parties communes, activités liées aux animaux : nous intervenons sur devis, avec compte rendu et attestation.',
      items: [
        { t: 'Propriétaires bailleurs', x: 'Désinsectisation à la relocation si le sortant vivait avec un animal, justificatif à l’appui.' },
        { t: 'Syndics et ensembles de maisons', x: 'Recherche de la source dans les locaux communs, désinsectisation coordonnée des logements touchés.' },
        { t: 'Activités équestres et animalières', x: 'Centres équestres, pensions, toiletteurs : interventions sur les locaux de vie et de repos des animaux, hors des heures d’accueil.' },
        { t: 'Écoles et équipements publics', x: 'Établissements scolaires et salles communales : traitement planifié pendant les périodes de fermeture.' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des puces à Marolles-en-Brie',
      items: [
        { t: 'Un animal protégé toute l’année', x: 'Le soin prescrit par le vétérinaire, renouvelé à la bonne date, y compris en hiver.' },
        { t: 'Des abris fermés', x: 'Dessous de terrasse, d’abri et de cabane grillagés : la faune des bois et les chats errants ne s’y installent plus.' },
        { t: 'Des coins d’ombre surveillés', x: 'Base des haies dégagée, bois de chauffage surélevé, vieux coussins rentrés : moins de refuges pour les jeunes puces.' },
        { t: 'Des dépendances étanches', x: 'Garage, cave et grenier bien fermés tiennent les rongeurs, et leurs puces, à distance.' },
        { t: 'Une aspiration régulière', x: 'Un passage hebdomadaire sur les sols, les plinthes et le canapé retire les œufs avant l’éclosion.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Marolles-en-Brie (94440) : votre société de désinsectisation joignable 7j/7',
      paras: [
        'Enfant couvert de boutons, nuit blanche à cause des démangeaisons, emménagement bloqué : ces **urgences** remontent en tête de liste, soirées et week-ends compris.',
        'Un appel au **07 68 07 72 19**, ou une photo via WhatsApp, et vous obtenez vite un prix et une heure de passage. Votre **exterminateur de puces** part de Saint-Maurice avec de quoi traiter toute la maison, sols et textiles, en une seule visite.',
      ],
    },
    mairieNote: 'À Marolles-en-Brie, si des rongeurs ou des chats errants s’installent dans un local commun, le **syndic** est le premier à alerter. Pour un terrain ou une maison laissés à l’abandon qui nourrissent le problème dans le quartier, la **mairie** peut être sollicitée, puisqu’elle veille à la salubrité sur la commune.',
  },
}

export default fiche
