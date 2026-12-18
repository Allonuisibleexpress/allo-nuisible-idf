// Puces à Fontenay-sous-Bois : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/fontenay-sous-bois.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94033', 'Fontenay-sous-Bois')
const WIKI_F = wiki('Fontenay-sous-Bois', 'colline et plateau de Belleville, sources et fontaines, carrières, marais des Alouettes, quartiers, Larris et Val de Fontenay, logement en 2021, gares')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Maison à jardin en lisière du bois de Vincennes, appartement des Larris, immeuble ancien près du marché Moreau-David, studio du Val de Fontenay resté vide entre deux locataires : à Fontenay-sous-Bois, la colline sépare des logements très différents, et les puces s’y installent chacune à sa façon. Nous identifions la source, puis nous intervenons sur l’ensemble du logement.',
  societe: {
    titre: 'Puces à Fontenay-sous-Bois (94120) : notre société de désinsectisation, de la lisière du bois au Val',
    paras: [
      'Commune la plus au nord du Val-de-Marne, collée à Paris et à la Seine-Saint-Denis, Fontenay-sous-Bois s’étage sur la pointe du **plateau de Belleville**, entre le **bois de Vincennes** au sud-ouest et l’autoroute A86 à l’est. On y recense **53 757 habitants** pour **5,56 km²** (Insee). D’un versant à l’autre, Wikipédia décrit un contraste fort : de grandes maisons au bord du bois, le grand ensemble des **Larris**, « ville verticale », et le **Val de Fontenay**, pôle de bureaux et d’habitat dense.',
      'Partout, la même loi s’applique aux puces : le chien ou le chat n’en porte qu’une sur vingt environ. Le reste, quelque **95 %**, se présente en œufs, larves et cocons logés dans les tapis, les lattes, les coussins et le panier (Wikipédia, puce du chat). Notre **société de désinsectisation** s’occupe donc de l’habitat, main dans la main avec le vétérinaire qui soigne l’animal.',
      'Nos techniciens **Certibiocide** rejoignent Fontenay depuis **Saint-Maurice**, au sud du bois, tous les jours, y compris tard et le dimanche. Dans la commune, nous nous chargeons aussi des rongeurs qui installent leurs puces dans les caves humides ([souris à Fontenay-sous-Bois](/souris/fontenay-sous-bois), [dératisation à Fontenay-sous-Bois](/deratisation/fontenay-sous-bois)) et des [punaises de lit à Fontenay-sous-Bois](/punaises-de-lit/fontenay-sous-bois), avec lesquelles on mélange parfois les boutons.',
    ],
  },
  chiffres: [
    { valeur: '9 669 hab/km²', texte: 'pour 53 757 habitants et 5,56 km², selon l’Insee : avec trois logements sur quatre en appartement (Wikipédia), l’animal y passe l’année sur des sols chauffés.', source: GEO },
    { valeur: '7,6 %', texte: 'des logements de la ville étaient inoccupés en 2021, d’après Wikipédia : un appartement vide peut garder ses puces enfermées jusqu’à l’entrée des habitants suivants.', source: WIKI_F },
    { valeur: '33 cm', texte: 'en longueur et 18 cm en hauteur : c’est le bond d’une puce, juste assez pour atteindre une cheville depuis le tapis, d’où les boutons concentrés en bas des jambes.', source: WIKI_FLEA },
    { valeur: '9 sur 10', texte: 'au moins des puces prélevées sur chiens et chats appartiennent à l’espèce puce du chat : le chien de retour du bois porte la même que le chat resté au salon.', source: WIKI_CATFLEA },
  ],
  quartiers: {
    titre: 'Puces à Fontenay-sous-Bois : la colline, ses versants et ses cinq paysages',
    intro: 'Une colline structure la ville et juxtapose des quartiers que Wikipédia énumère : **Fontenay-Bois**, le **Plateau**, **Fontenay-Village**, les **Rigollots** et le **Val**, avec au nord les **Larris** et, au nord-est, les **Alouettes**. Les pentes descendent vers le bois de Vincennes d’un côté, vers l’A86 de l’autre. Pour les puces, cette géographie compte : jardins au bord du bois, grands ensembles, immeubles anciens à caves, logements récents du Val.',
    zones: [
      {
        nom: 'Au village : mairie, église, marché couvert',
        texte: 'Le cœur ancien de Fontenay rassemble la **mairie**, élevée là où se dressait le château seigneurial, l’église et le **marché Moreau-David**. Ses immeubles d’autrefois cachent des **caves** sous des parquets fatigués, tandis que des commerces alimentaires occupent les rez-de-chaussée. En étage, le compagnon à quatre pattes reste le suspect habituel ; plus bas, des souris logées dans les sous-sols communs peuvent aussi faire monter leurs puces (NPIC). Nous traitons l’appartement, puis informons le syndic de nos constats en cave.',
        photo: photoVille('fontenay-sous-bois', 'marche-moreau-david.jpg', 'Halle couverte d’un marché de centre ancien, à Fontenay-sous-Bois', 'Le **marché Moreau-David** : sous les immeubles anciens voisins, des caves où des rongeurs peuvent héberger des puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:March%C3%A9_Moreau_David_Fontenay_Bois_1.jpg'),
      },
      {
        nom: 'Habitat vertical : les Larris, le Val de Fontenay',
        texte: 'Partie nord du Val, les **Larris** composent une « ville verticale ». Le **Val de Fontenay** lui-même a poussé dans les décennies 1970 et 1980 sur le point bas de la commune, d’anciennes terres où l’on cultivait la pomme de terre « Belle de Fontenay » ; bureaux, centre commercial et logements très denses s’y côtoient. Les appartements y passent de main en main et se partagent caves, vide-ordures et locaux poubelles. Locataire précédent accompagné d’un chat, rongeurs en sous-sol : voilà nos deux hypothèses de départ.',
        photo: photoVille('fontenay-sous-bois', 'quartier-des-larris.jpg', 'Barres et tours d’un grand ensemble photographiées depuis une avenue de Fontenay', 'Les **Larris**, depuis l’avenue Victor-Hugo : dans une barre, des boutons au rez-de-chaussée orientent d’abord l’enquête vers le sous-sol.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Quartier_Larris_depuis_Avenue_Victor_Hugo_Fontenay_Bois_4.jpg'),
      },
      {
        nom: 'Côté ouest : RER A et lisière du bois de Vincennes',
        texte: 'La branche A2 du RER A s’arrête à l’ouest, en **gare de Fontenay-sous-Bois** ; au sud-ouest, de belles maisons dotées d’un jardin et d’un sous-sol bordent le **bois de Vincennes**. Là, rongeurs et animaux sauvages peuvent laisser des puces (NPIC), et les chiens y passent tous les jours. Herbe rase au soleil : peu de risques, la lumière desséchant les jeunes stades. Sous-bois, talus à l’ombre : davantage. De retour, l’animal sème des œufs sur le paillasson, le canapé, son coussin.',
        photo: photoVille('fontenay-sous-bois', 'gare-fontenay-sous-bois.jpg', 'Quais et voies d’une gare du RER A dans l’ouest de Fontenay', 'La **gare de Fontenay-sous-Bois**, sur le RER A : non loin, la lisière boisée où les chiens font leur tour quotidien.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Fontenay_Bois_-_Fontenay-sous-Bois_(FR94)_-_2023-02-23_-_1.jpg'),
      },
      {
        nom: 'Sous la ville : carrières anciennes et caves fraîches',
        texte: 'Un dixième du sous-sol communal, indique Wikipédia, correspond à des **carrières de gypse et de calcaire** abandonnées en 1928 ; à flanc de coteau, des couches d’**argile** imperméable faisaient jaillir les sources à l’origine du nom de Fontenay. Résultat : des caves fraîches et humides, que les rongeurs aiment. Une cave où ne passe aucun animal n’entretient pas de puces ; mais qu’une souris ou un chat errant s’y établisse, et elle sert de tremplin vers les appartements.',
        photo: photoVille('fontenay-sous-bois', 'eco-parc-des-carrieres.jpg', 'Allée bordée d’un muret de pierres empilées et d’herbes jaunies dans un parc de Fontenay', 'L’**éco-parc des Carrières** et son muret de pierres sèches : en plein soleil, sur ces herbes sèches, les jeunes puces ne tiennent pas.', 'Oladeniro', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:La_Vigne_-_EcoParc_des_Carrieres_Fontenay_sous_Bois_1.JPG'),
      },
      {
        nom: 'Pavillons, murs de clôture et sentiers',
        texte: 'Près d’un logement sur quatre est une maison (**23,5 %** en 2021, selon Wikipédia). Des sentiers étroits filent entre des murs de clôture, comme celui du Noyer-Baril, et derrière ces murs, les chats passent d’une cour à l’autre. Cabane à outils, dessous d’escalier extérieur, fauteuil oublié sous un auvent : chacun peut leur servir de lit, et de nid à leurs puces. Dedans, nous traitons sols et tissus ; dehors, nous vous désignons les coins à éclaircir.',
        photo: photoVille('fontenay-sous-bois', 'sentier-du-noyer-baril.jpg', 'Étroit passage piéton encadré de murs de clôture, à Fontenay-sous-Bois', 'Le **sentier du Noyer-Baril** : de chaque côté des murs, des cours et des jardins que les chats du voisinage traversent librement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Noyer_Baril_-_Fontenay-sous-Bois_(FR94)_-_2025-01-26_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Fontenay-sous-Bois : quatre clichés pour les identifier',
    intro: 'De l’insecte adulte aux marques sur la peau, voici ce que vous risquez de trouver. Un cliché sur WhatsApp, et nous confirmons l’espèce sans rien vous facturer.',
    items: [
      {
        nom: 'La puce adulte, brune et plate',
        texte: 'Entre **1 et 3 mm**, couleur brun foncé, corps **écrasé sur les côtés**, aucune aile : l’adulte glisse dans la fourrure comme une lame entre des fils, et change d’hôte d’un bond pouvant atteindre 18 cm de haut. Il ne forme que **5 %** de la colonie, dont la moitié est faite d’œufs, plus d’un tiers de larves et un dixième de cocons.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : identique sur le chien qui rentre du bois et sur le chat d’un appartement des Larris.' },
      },
      {
        nom: 'La larve, au fond des fibres',
        texte: 'Blanche, allongée, **dépourvue de pattes**, la larve craint la lumière et ne monte jamais sur l’animal. On la trouve enfouie dans un tapis, sous un coussin, au creux d’une rainure du plancher. L’aspirateur, qui enlève à peu près neuf œufs sur dix d’une moquette, ne capte que **15 à 27 %** des larves : le produit doit donc être déposé là où elles grouillent.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : à Fontenay comme ailleurs, elle se terre dans les fibres et les fentes du sol.' },
      },
      {
        nom: 'Les cocons, alignés contre la plinthe',
        texte: 'Vient ensuite le **cocon**, fixé au bas d’un mur, sous un meuble, dans un recoin. Résistant, il peut abriter l’adulte **un an** au frais (université de Californie) ; en logement inoccupé, l’éclosion peut se faire attendre jusqu’à ce que quelqu’un emménage (université du Kentucky). Voilà l’origine des puces encore visibles une quinzaine de jours après notre visite.',
        photo: { ...PH_COCONS, legende: 'Une rangée de **cocons** au pied d’un mur : dans un studio du Val resté vide, ils guettent le prochain locataire.' },
      },
      {
        nom: 'Les piqûres, sur le bas des jambes',
        texte: 'De petits boutons rouges qui grattent, réunis par endroits, sur les chevilles et les mollets. Si le chat dort sur le lit, d’autres zones peuvent être touchées. Pour faire la part entre puce, punaise de lit et moustique, lisez [comment reconnaître une piqûre de puce](/blog/piqures-punaise-puce-ou-moustique-difference). Infection ou réaction inquiétante : un médecin ou un pharmacien vous conseillera.',
        photo: { ...PH_PIQURES, legende: 'Boutons de puces rapprochés : à Fontenay, comme partout, les chevilles sont visées.' },
      },
    ],
  },
  local: {
    titre: 'Fontenay-sous-Bois au quotidien : bois, logements vacants, caves et saisons',
    paras: [
      'La première source, à Fontenay, c’est le **bois de Vincennes**. Pour les chiens de l’ouest de la ville, c’est le terrain de promenade tout trouvé, et d’après le NPIC, rongeurs et bêtes sauvages sont susceptibles de leur passer des puces. Le danger se niche dans les fourrés et les talus à l’ombre bien plus que sur l’herbe ensoleillée. Une pipette ou un comprimé prescrit et renouvelé par le vétérinaire protège le chien ; un oubli, et ses puces pondent dans le logement, qu’il faut alors traiter en même temps que lui.',
      'Deuxième source, le logement vacant. En 2021, **7,6 %** des logements de Fontenay étaient inoccupés, selon Wikipédia, et les studios du Val comme les appartements des Larris changent régulièrement de locataires. Une puce formée peut patienter au cocon jusqu’à ce que des habitants arrivent (université du Kentucky) : première soirée dans un appartement impeccable, chevilles piquées, et pas l’ombre d’un animal dans la famille. Cette piste et d’autres sont détaillées dans [d’où viennent des puces sans animal à la maison](/blog/puces-maison-sans-animal).',
      'Troisième source, les caves. Sur un sous-sol d’argile, de sources disparues et de carrières, elles restent humides et attirent les rongeurs, dont les puces finissent par atteindre les logements bas. Sans animal à la maison, des boutons au rez-de-chaussée nous envoient donc au sous-sol. Si des indices apparaissent, une [dératisation à Fontenay-sous-Bois](/deratisation/fontenay-sous-bois) des espaces communs s’organise avec le gestionnaire de l’immeuble.',
      'Reste la saison. Une génération de puces se boucle en **12 à 174 jours**, plus vite par temps chaud. Dans un logement chauffé, l’hiver n’interrompt rien : découverte en décembre ou en juillet, une infestation se traite de la même manière. À la rentrée, le scénario est connu : appartement clos deux mois, cocons qui s’ouvrent au retour, salon qui pique dès la première soirée ([puces au retour de congés](/blog/puces-retour-de-vacances-logement-vide)).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Fontenay-sous-Bois (94120) : notre intervention en quatre temps',
    etapes: [
      { t: 'L’appel et la photo', x: 'Nous commençons par l’histoire du logement : un animal y vit-il ? Êtes-vous arrivé récemment ? Revenez-vous de vacances ? Un meuble ou un tapis d’occasion est-il entré ? L’image d’un insecte ou de vos boutons permet de valider le diagnostic et d’annoncer un montant : **120 € TTC** minimum pour un appartement, devis pour une maison ou des locaux professionnels ([tarifs anti-puces](/tarifs/puces)).' },
      { t: 'La recherche des foyers', x: 'Point de départ : le lit de l’animal, puis ses habitudes, du canapé aux chambres en passant par les tapis, les rainures du plancher, les plinthes et le dessous des meubles. Dans une maison au bord du bois, le technicien inspecte le sous-sol, le garage et les combles accessibles ; dans un immeuble des Larris ou du village, il guette près des caves les traces de rongeurs.' },
      { t: 'Le traitement', x: 'Sols, bas des murs et tissus d’ameublement reçoivent un **insecticide professionnel muni d’un régulateur de croissance**, mortel pour les adultes et bloquant pour les œufs et les larves. Coussins, canapé et panier passent ensuite à la **vapeur sèche**. L’animal relève de son vétérinaire, pas de nous ; nous fixons simplement notre passage en fonction de sa consultation.' },
      { t: 'Les jours d’après', x: 'Une quinzaine de jours durant, les derniers adultes s’échappent des cocons. Aspirateur chaque jour, ou un jour sur deux, sac évacué hors de chez vous, et pas de seau d’eau sur les sols. Si les puces tiennent encore **un mois après**, un nouveau traitement peut s’avérer utile : nous revenons **si besoin**, sous **garantie 1 an**, et vous laissons une attestation destinée au bailleur ou au syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Fontenay-sous-Bois (94120) : cinq situations de terrain',
    cas: [
      { t: 'Le chien qui revient du bois de Vincennes', x: 'Balade sous les arbres matin et soir, rappel d’antiparasitaire oublié, puis des boutons pour toute la maisonnée. Le vétérinaire se charge du chien ; nous attaquons le logement par l’entrée, le coussin du chien et le canapé, avant les autres pièces qu’il occupe.' },
      { t: 'Le studio du Val de Fontenay repris entre deux locataires', x: 'Studio propre, pas d’animal, et les premières nuits ponctuées de piqûres. Le locataire d’avant avait un chat, dont les cocons restaient tapis dans la moquette. Une fois sols et tissus traités, l’attestation que nous laissons part chez le propriétaire, censé livrer un logement exempt de parasites.' },
      { t: 'L’appartement des Larris au rez-de-chaussée', x: 'Aucun animal, mais des boutons aux chevilles à deux pas des caves. Après l’inspection du logement, nous transmettons au bailleur les indices relevés en sous-sol. Traitement de l’appartement et action contre les [souris à Fontenay-sous-Bois](/souris/fontenay-sous-bois) dans les communs coupent la source.' },
      { t: 'La maison du coteau et le chat d’à côté', x: 'Votre chat sort la nuit et rentre avec des puces : le chat du voisin dort dans votre cabane, à l’ombre. Nous traitons l’intérieur, expliquons comment condamner la cabane et assainir les recoins humides, et suggérons une discussion avec le voisin pour que son animal soit soigné.' },
      { t: 'L’immeuble ancien du village après l’été', x: 'Fin août, chat repris à la pension, valises posées, et des boutons dès la première soirée. Les puces nées avant les vacances patientaient entre les lattes du vieux parquet. Chaque pièce où vivait le chat est traitée, joints du plancher compris.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Fontenay-sous-Bois : à qui revient le traitement, locataire, bailleur ou syndic ?',
    paras: [
      'D’après l’article 6 de la loi du 6 juillet 1989, un bailleur doit louer un bien **dénué de toute infestation d’espèces nuisibles et de parasites** ; pour service-public.fr, la présence d’animaux nuisibles prive le logement de son caractère décent. Quand les boutons apparaissent dès les premiers jours, dans un logement resté vide ou quitté par un locataire et son animal, le traitement revient donc normalement au **propriétaire**. Un courrier avec photos et date d’emménagement constitue la première étape.',
      'Des puces amenées par votre animal pendant la location restent, sauf exception, à votre charge. Une source commune change la donne : rongeurs en cave, chat abrité dans un local. Le **bailleur** ou le **syndic** doit alors faire désinsectiser les espaces collectifs, opération qu’il peut répercuter sur les locataires parmi les **charges récupérables**.',
      'Fontenay respecte l’obligation de la loi SRU d’au moins un quart de logements sociaux, rappelle Wikipédia : dans ces résidences, alertez vite le bailleur et vos voisins de palier pour que la source soit traitée en même temps que votre appartement. Notre attestation détaille les pièces traitées et l’origine présumée ([nuisibles en location et en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel est le tarif d’un traitement anti-puces à Fontenay-sous-Bois ?', a: 'Un appartement revient à **120 € TTC** au minimum, devis gratuit compris, avant toute visite. Maison avec jardin et sous-sol, local, infestation massive : un devis fixe le prix ([nos tarifs puces](/tarifs/puces)).' },
    { q: 'Venez-vous en urgence à Fontenay un soir ou un dimanche ?', a: 'Oui, sept jours sur sept et jusqu’en soirée, au départ de Saint-Maurice. Nourrisson couvert de boutons, parent âgé, remise de clés le lendemain : mentionnez-le au téléphone.' },
    { q: 'Mon chien se promène chaque jour dans le bois de Vincennes : comment éviter les puces ?', a: 'Le danger se cache dans les fourrés et les coins ombragés où circulent d’autres animaux ; au soleil, sur l’herbe rase, les jeunes puces se dessèchent (NPIC). Un antiparasitaire renouvelé sans retard, sur conseil du vétérinaire, et un brossage avant de rentrer réduisent les apports.' },
    { q: 'J’emménage dans un studio du Val de Fontenay et je suis piqué : que faire ?', a: 'Sans animal chez vous, soupçonnez le précédent occupant : un logement inoccupé peut retenir des puces au cocon jusqu’à l’arrivée de nouveaux habitants (université du Kentucky). Clichés datés, état des lieux, courrier au propriétaire : voilà les trois réflexes.' },
    { q: 'J’habite aux Larris, au rez-de-chaussée, sans animal : d’où viennent ces puces ?', a: 'Les caves, vide-ordures et locaux poubelles d’un grand ensemble peuvent loger des rongeurs, porteurs de puces. Écrivez au bailleur ; nous traitons votre logement et recommandons une action sur les communs si des indices sont trouvés.' },
    { q: 'Les caves humides de Fontenay favorisent-elles les puces ?', a: 'Pas directement : sans animal qui y passe, une cave n’entretient pas de puces. Mais l’humidité d’un sous-sol de sources et de carrières attire les rongeurs, eux-mêmes porteurs. Des crottes au sol ? Prévenez le syndic.' },
    { q: 'Ma maison est en lisière du bois : faut-il traiter le jardin ?', a: 'Notre traitement vise l’intérieur, où vivent œufs, larves et cocons. Au jardin, il s’agit plutôt de rendre les recoins inhospitaliers : dégagez le dessous de la terrasse, les pieds de haie, la cabane, et faites entrer la lumière, que les jeunes puces supportent mal.' },
    { q: 'Mon immeuble ancien près du marché Moreau-David a des parquets très disjoints : est-ce un problème ?', a: 'Les fentes larges offrent aux larves et aux cocons un refuge que la brosse n’atteint pas. Nous insistons sur ces joints, puis vous y passez le suceur plat pendant quinze jours. Les reboucher plus tard supprime ces cachettes.' },
    { q: 'Le chat du voisin passe par les murs du sentier et dort chez nous : risque-t-on des puces ?', a: 'Oui, s’il se couche dans votre cabane, sous un escalier extérieur ou sur un coussin de jardin : votre animal ramassera ses œufs. Fermez la cabane, rentrez les coussins, et proposez au voisin de faire soigner son chat.' },
    { q: 'Je travaille dans les bureaux du Val de Fontenay et j’ai des piqûres aux chevilles : est-ce possible ?', a: 'C’est possible : un collègue peut en transporter depuis chez lui, et des rongeurs installés dans les locaux techniques peuvent en porter. Une photo de l’insecte permet de confirmer ; les locaux professionnels sont traités sur devis, hors des heures d’ouverture.' },
    { q: 'Notre appartement est resté fermé pendant tout l’été : pourquoi des puces au retour ?', a: 'Au frais, une puce adulte attend parfois **un an** dans son cocon (université de Californie) et en sort à votre retour. Premier jour : aspirateur dans chaque pièce, sac jeté hors du logement ; si les boutons continuent, appelez-nous ([de l’œuf à l’adulte, le cycle de la puce](/blog/cycle-de-vie-puce)).' },
    { q: 'Faut-il traiter l’animal avant ou après le logement ?', a: 'Simultanément, ou à un ou deux jours d’écart. L’animal soigné seul repique des puces au sol ; le logement traité seul en reçoit de nouvelles par l’animal. Le produit pour votre compagnon, c’est le vétérinaire qui le choisit.' },
    { q: 'Combien de temps faut-il sortir après votre passage ?', a: 'Jusqu’au séchage des sols, dont le technicien vous donne la durée selon le produit. L’animal dehors, l’aquarium couvert pompe éteinte, et pas d’enfant à quatre pattes avant que tout soit sec.' },
    { q: 'Pourquoi aspirer tous les jours après le traitement ?', a: 'Parce que les cocons libèrent encore des adultes pendant une quinzaine de jours (université de Californie), et que l’aspirateur emporte l’essentiel des œufs pondus entre-temps. Videz ensuite sac ou bac dans une poubelle à l’extérieur.' },
    { q: 'Les puces de mon chien peuvent-elles lui donner des vers ?', a: 'Oui : avaler une puce peut infester le chien ou le chat du ténia **Dipylidium caninum**, qui atteint plus rarement les enfants. Vétérinaire pour l’animal ; médecin ou pharmacien pour un enfant.' },
    { q: 'Les bombes anti-puces du commerce sont-elles efficaces ?', a: 'L’université du Kentucky déconseille les fumigènes contre les puces. Un traitement orienté vers les fentes, les sols et les tissus, refuges des larves et des cocons, et les soins de l’animal forment la bonne combinaison.' },
    { q: 'Comment savoir si ce sont des puces ou des punaises de lit ?', a: 'La puce bondit du sol et vise le bas des jambes ; la punaise de lit se cache dans la literie et pique la nuit. Pour trancher, envoyez-nous une photo de l’insecte, sans frais ([punaises de lit à Fontenay-sous-Bois](/punaises-de-lit/fontenay-sous-bois)).' },
    { q: 'Votre exterminateur peut-il intervenir discrètement ?', a: 'Bien sûr : sur demande, notre **exterminateur** arrive dans une voiture sans marquage. Vous êtes seul destinataire de l’attestation, à transmettre ou non au bailleur ou au syndic.' },
    { q: 'Intervenez-vous dans les communes voisines de Fontenay-sous-Bois ?', a: 'Oui : à [Vincennes](/puces/vincennes), à [Nogent-sur-Marne](/puces/nogent-sur-marne) et au [Perreux](/puces/le-perreux-sur-marne), comme à Montreuil, Rosny-sous-Bois et Neuilly-Plaisance, côté [Seine-Saint-Denis](/puces/seine-saint-denis). Passé le bois, nous allons aussi à [Paris 12e](/puces/paris-12), et partout dans le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Que dois-je envoyer pour un devis rapide ?', a: 'La photo d’une puce si vous en tenez une, de quelques boutons et du panier ; ajoutez surface, revêtement de sol et quartier. WhatsApp ou téléphone au **07 68 07 72 19** : réponse et devis sans frais.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_F,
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
      titre: 'Puces à Fontenay-sous-Bois (94120) : l’essentiel avant d’appeler',
      points: [
        '**Coût** : 120 € TTC minimum pour un appartement, devis offert pour une maison ou un local ([grille tarifaire](/tarifs/puces)).',
        '**L’habitat avant le pelage** : sur vingt puces d’un foyer, dix-neuf vivent dans les sols et les tissus.',
        '**Les sources à Fontenay** : bois de Vincennes, logements vacants, caves humides, chats des cours.',
        '**Méthode** : régulateur de croissance au sol et sur les tissus, vapeur sèche pour canapé et panier.',
        '**Côté animal** : le vétérinaire le soigne dans les mêmes jours.',
        '**Ensuite** : aspirateur au quotidien quinze jours durant ; retour si besoin, sous garantie d’un an.',
        '**Urgence** : chaque jour, tard le soir et le week-end, depuis Saint-Maurice ; voiture sans logo possible.',
      ],
    },
    barometre: 'Dimensions, bond, ponte, durée d’une génération : toutes nos données sont référencées au bas de la page. Pour approfondir : [le cycle de vie de la puce](/blog/cycle-de-vie-puce), et notre page générale sur les [puces en Île-de-France](/services/puces).',
    interventionNote: 'Avant notre venue, un dossier complet sur l’insecte vous attend : [les puces, tout savoir](/blog/puces-tout-savoir). Un doute sur l’identification ? L’outil [identifier un nuisible](/identifier-nuisible) pose les bonnes questions.',
    methodes: {
      titre: 'Élimination des puces à Fontenay-sous-Bois : nos méthodes, stade par stade',
      intro: 'À chaque stade sa cachette, donc son outil : voici comment se compose notre traitement.',
      items: [
        { t: 'Insecticide à régulateur de croissance', x: 'Notre technicien Certibiocide en couvre les sols, le pied des murs et les tissus : les adultes meurent, les jeunes stades n’arrivent plus à maturité.' },
        { t: 'Vapeur sèche', x: 'Une chaleur forte et presque sans eau, qui assainit sans produit canapé, coussins et coussin de l’animal.' },
        { t: 'Aspiration', x: 'Utile avant et après notre passage pour enlever les œufs, elle laisse filer trois larves sur quatre au moins : un appui du produit, jamais un substitut.' },
        { t: 'Lavage à 60 °C', x: 'Avant notre arrivée, tout le linge de l’animal et vos housses passent en machine ; ce qui ne se lave pas reçoit la vapeur.' },
        { t: 'Pas de fumigène', x: 'Inadapté aux puces selon l’université du Kentucky : nous lui préférons un traitement ciblé des refuges larvaires.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de faire appel à notre société de désinsectisation à Fontenay-sous-Bois',
      items: [
        { t: 'Le prix d’abord', x: 'Un appartement à partir de 120 € TTC ; sinon, un devis gratuit établi avant de venir.' },
        { t: 'La cause recherchée', x: 'Bois, ancien locataire, caves, chat du voisin, meuble chiné : nous trouvons la source pour éviter la rechute.' },
        { t: 'Aucune pièce oubliée', x: 'Tous les espaces de vie de l’animal, linge et panier inclus.' },
        { t: 'Certibiocide', x: 'Des techniciens certifiés, des produits autorisés, des recommandations simples pour les enfants et les bêtes.' },
        { t: 'Discrétion', x: 'Véhicule banalisé sur demande, en maison comme en résidence.' },
        { t: 'Douze mois de garantie', x: 'Retour si nécessaire et document écrit pour votre propriétaire ou votre syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Fontenay-sous-Bois : la préparation du logement',
      faire: [
        'Un passage d’**aspirateur** sur sols, plinthes, canapé et sous les lits, sac fermé puis évacué.',
        'Une machine à **60 °C** pour le panier, les plaids et les housses.',
        'Un rendez-vous chez le **vétérinaire** à la même période.',
        'Un **sol dégagé** : rien qui traîne.',
        'Une **photo** d’une puce ou des boutons.',
      ],
      eviter: [
        'Les **fumigènes** et sprays de supermarché.',
        'Un **lavage à l’eau** des sols la veille.',
        'Un **panier** installé dans une nouvelle pièce.',
        'Un animal **non soigné**.',
        'Des tissus infestés descendus à la **cave**, où les puces patienteront.',
      ],
      note: 'Pas d’animal, mais des piqûres ? Lisez [d’où viennent des puces sans animal à la maison](/blog/puces-maison-sans-animal) avant de nous écrire.',
    },
    tarifsIntro: 'À Fontenay-sous-Bois, la surface, les pièces où vit l’animal et le revêtement de sol fixent le coût d’une désinsectisation contre les puces. Vous le connaissez avant notre venue, par photo ou par téléphone.',
    garantie: {
      titre: 'Encore des puces après notre traitement à Fontenay-sous-Bois ? La garantie',
      paras: [
        'Revoir une puce de temps en temps après notre passage est prévu : les derniers cocons s’ouvrent pendant une quinzaine de jours, et l’université du Kentucky admet qu’on en croise encore un peu plusieurs semaines durant.',
        'Passé **un mois**, une infestation qui résiste peut demander un second traitement. Douze mois durant, nous revenons constater, identifions ce qui l’entretient (animal sans soins, rongeurs, chat d’un voisin, pièce négligée) et traitons de nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics, hôtels et bureaux de Fontenay-sous-Bois : les puces côté professionnels',
      intro: 'Grands ensembles, résidences, hôtels et bureaux du Val : quand l’origine est collective, le traitement se pense à l’échelle du bâtiment. Rapport écrit à chaque passage.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Caves, vide-ordures, locaux poubelles : repérage des rongeurs ou des chats, désinsectisation des communs et des appartements piqués, dératisation coordonnée.' },
        { t: 'Propriétaires et gestion locative', x: 'Intervention dans un logement vide avant l’entrée d’un nouveau locataire, attestation remise.' },
        { t: 'Hôtels', x: 'Le Val de Fontenay compte un nombre élevé d’hôtels, selon Wikipédia : traitement des chambres où séjournent des animaux, sur devis et en toute discrétion.' },
        { t: 'Bureaux et locaux d’activité', x: 'Inspection, recherche de rongeurs dans les locaux techniques, traitement hors des heures d’ouverture.' },
      ],
    },
    prevention: {
      titre: 'Une fois traité : garder votre logement de Fontenay à l’abri des puces',
      items: [
        { t: 'Antiparasitaire', x: 'Sur prescription et sans retard de rappel, surtout pour un chien qui se promène au bois.' },
        { t: 'Aspirateur', x: 'Un tour hebdomadaire des sols, du pied des murs et du canapé.' },
        { t: 'Couchage', x: 'Linge de l’animal en machine à 60 °C à intervalles réguliers.' },
        { t: 'Jardin et cour', x: 'Faites la chasse aux recoins sombres et humides où dorment les chats du voisinage.' },
        { t: 'Caves', x: 'Le moindre indice de rongeur mérite un signalement au syndic, avant que leurs puces ne montent dans les étages.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Fontenay-sous-Bois (94120) : une société de désinsectisation disponible 7j/7',
      paras: [
        'Bébé piqué de partout, aîné qui ne ferme plus l’œil, emménagement suspendu : nous traitons ces **urgences** en priorité, en soirée comme le week-end.',
        'Photo par WhatsApp ou appel au **07 68 07 72 19**, et vous obtenez prix et rendez-vous. Pulvérisateur et appareil à vapeur sèche à bord, notre **exterminateur de puces** franchit le bois depuis Saint-Maurice et traite l’intégralité du logement lors du même passage.',
      ],
    },
    mairieNote: 'À Fontenay-sous-Bois, rongeurs ou chats installés dans les espaces communs relèvent d’abord du **syndic** ou du **bailleur**. Rats dans la rue ou un square : la **mairie de Fontenay-sous-Bois** est compétente ; dans le bois de Vincennes, c’est la **Ville de Paris**.',
  },
}

export default fiche
