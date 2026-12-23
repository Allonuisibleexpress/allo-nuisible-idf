import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Chelles, refonte du 23/12/2026. Fil de la page : ce que l’on garde (cartons, linge, graines, meubles) dans une ville où un
// ménage sur deux est installé depuis dix ans ou plus. Faits : infos.py (Insee 77108 : 54 620 habitants, 16,00 km²), tableaux Insee
// RP 2023 (types de logements, ancienneté d’emménagement, statut, périodes d’achèvement, logements vacants, hôtels) et dossier
// derat-blocs (article Wikipédia : Marne, canal, ru de Chantereine, mont Châlats, mont Guichet, occupation des sols, marché de Noël).
// Limitrophe avec page souris : Champs-sur-Marne (dossier de Champs-sur-Marne).
// Écartés : bâti de la Grande Prairie, établissements de santé, emplacement des ruelles photographiées, eau de source, personnes.
const GEO = geo('77108', 'Chelles')
const WIKI_VILLE = wiki('Chelles', 'Marne et canal, ru de Chantereine, mont Châlats, mont Guichet, occupation des sols, quartier Gambetta, établissements scolaires, marché de Noël')
const INSEE_CHE = { label: 'Insee, dossier complet, Chelles (77108) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77108' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Le berceau du petit dernier, les cartons du déménagement, trois sacs de graines et les nappes de grand-mère : on garde tout, surtout quand on ne déménage plus. À Chelles, un ménage sur deux occupe son logement depuis dix ans au moins. Pour une souris, ce qui dort au garage est une literie toute prête. Nous trouvons son nid, nous la capturons et nous fermons la brèche qui l’a laissée entrer.',
  societe: {
    titre: 'Société de dératisation à Chelles (77500) : chercher la souris là où plus rien ne bouge',
    paras: [
      'Chelles rassemble **54 620 habitants** sur **16 km²** (Insee), ce qui en fait la deuxième commune de Seine-et-Marne derrière Meaux, d’après Wikipédia. On s’y enracine : **50,7 %** des ménages ont emménagé il y a dix ans ou davantage, et les propriétaires sont là depuis **18,6 ans** en moyenne (Insee, 2023). Vingt années dans la même maison, cela fait du monde sur les étagères. Or une souris fuit l’agitation et s’installe précisément derrière ce que l’on ne déplace jamais.',
      'Voilà pourquoi notre **société de dératisation** pose toujours une question un peu indiscrète : « qu’est-ce que vous n’avez pas ouvert depuis longtemps ? » La réponse mène à une penderie d’appoint, à un dessous d’escalier, à une remise. Le technicien y cherche des fibres déchirées, des grains noirs, une odeur de musc. Ensuite seulement, il remonte jusqu’à l’ouverture. Un traitement qui commence par la cuisine, parce que c’est là qu’on a vu l’animal, manque parfois la pièce où se trouve le nid.',
      'Nos intervenants, tous titulaires du **Certibiocide**, viennent de **Saint-Maurice**, sept jours sur sept, soirée comprise. Si l’animal aperçu est gros comme la main, la page [dératisation à Chelles](/deratisation/chelles) sera plus utile que celle-ci. Des boutons aux chevilles après avoir remué de vieux tapis ? Regardez plutôt du côté des [puces à Chelles](/puces/chelles).',
    ],
  },
  chiffres: [
    { valeur: '50,7 %', texte: 'des ménages chellois vivent au même endroit depuis dix ans ou plus (Insee, 2023). Ce chiffre parle de fidélité au logement, pas de souris ; il nous rappelle seulement de demander ce que cachent les étagères du fond.', source: INSEE_CHE },
    { valeur: '1 384', texte: 'logements étaient vacants à Chelles au recensement de 2023. Derrière une porte que personne ne pousse, une souris peut nicher longtemps avant que le voisin ne l’entende.', source: INSEE_CHE },
    { valeur: '9 mètres', texte: 'c’est la distance que la souris dépasse rarement autour de son nid, selon l’université de Californie. Une crotte au garage oriente donc vers le garage, et non vers le bout du jardin.', source: UC_IPM_SOURIS },
    { valeur: '2 à 3 ans', texte: 'voilà ce que peut vivre une souris à l’abri, contre moins d’une année dehors (Wikipédia). Un carton de vêtements au sec change réellement son existence.', source: WIKI_HOUSE_MOUSE },
  ],
  quartiers: {
    titre: 'Souris à Chelles : cinq secteurs, et ce que l’on y range sans plus y penser',
    intro: 'La ville s’étend entre la Marne et deux hauteurs, le mont Châlats et le mont Guichet. D’un secteur à l’autre, la place disponible n’est pas la même, donc les cachettes non plus. Voici, pour chacun, l’objet ou le recoin que nous demandons à voir.',
    zones: [
      {
        nom: 'Gambetta et le vieux bourg : la malle de famille',
        texte: 'Wikipédia présente **Gambetta** comme le plus ancien quartier de la ville, celui de l’ancienne mairie-école devenue musée ; l’église **Saint-André** marque l’autre noyau historique. Une maison qui se transmet arrive avec ses meubles : bahut, malle, piles de draps. Nous soulevons ce linge avec précaution, car un drap grignoté en bordure trahit la fabrication d’un nid. Puis nous examinons le mur derrière le bahut, là où un enduit ancien a pu se décoller au ras du plancher. Une plinthe disjointe se rebouche ; une malle bien fermée se garde.',
        photo: photoVille('chelles', 'ancienne-mairie.jpg', 'L’ancienne mairie de Chelles, aujourd’hui musée Alfred-Bonno', 'L’**ancienne mairie**, quartier Gambetta : dans une maison transmise, on regarde le linge et les meubles de famille avant la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancienne_mairie_Chelles_Seine_Marne_7.jpg'),
      },
      {
        nom: 'La gare et l’avenue de la Résistance : le placard de l’entrée',
        texte: 'Entre la **gare de Chelles-Gournay**, le marché et les commerces de l’avenue, tout le monde n’a pas de garage. Dans la commune, **1 835** résidences principales n’ont qu’une pièce et **3 356** en ont deux (Insee, 2023). On empile alors dans l’unique placard : aspirateur, valise, réserves de pâtes, chaussures. C’est dense, sombre et tranquille, tout ce que cherche une souris. Nous le vidons avec vous, nous regardons l’angle bas et le passage des tuyaux, puis nous vérifions le palier et le local à poubelles s’il est accessible.',
        photo: photoVille('chelles', 'gare.jpg', 'Le bâtiment de la gare de Chelles-Gournay', 'La **gare de Chelles-Gournay** : dans un petit logement, l’unique placard sert de réserve, et parfois de refuge à une souris.', 'Eole99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:GareChelles.jpg'),
      },
      {
        nom: 'Les Coudreaux, les Abbesses et le mont Chalâts : le garage qui déborde',
        texte: 'Ici, ce sont des maisons, des haies hautes et des allées étroites. La voiture couche dehors depuis que le garage a changé de métier : congélateur, vélos trop petits, coussins de terrasse, sapin en plastique. Une seule porte mal ajustée relie ce bazar au jardin. Nous éclairons le bas de cette porte, puis la limite entre le mur et la dalle, enfin les cartons posés directement au sol. Un conseil revient à chaque fois : gardez vos souvenirs, mais surélevez-les et laissez quinze centimètres de vide contre la paroi.',
        photo: photoVille('chelles', 'allee-roitelets.jpg', 'Passage étroit entre une haie à grandes feuilles et une haute haie de thuyas, avec des pylônes au fond, dans un quartier pavillonnaire de Chelles', 'Une **allée entre deux haies** à Chelles : la souris y circule à couvert, et le premier garage encombré lui offre de quoi s’installer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Roitelets_-_Chelles_(FR77)_-_2025-02-22_-_1.jpg'),
      },
      {
        nom: 'La montagne de Chelles et le mont Guichet : la cabane du fond',
        texte: 'Autour du **fort**, le mont Châlats garde ses prairies ; au nord, le **mont Guichet** associe un coteau boisé et une terrasse agricole (Wikipédia). Les petits rongeurs des champs y sont chez eux. Près de ces hauteurs, la cabane de jardin devient l’étape intermédiaire : semences, terreau, vieux coussin de chaise longue. Nous demandons une photo avant tout, car un mulot se confond facilement avec une souris domestique. La différence compte, puisque le traitement et les emplacements ne seront pas les mêmes.',
        photo: photoVille('chelles', 'montagne-fort.jpg', 'Large chemin de terre entre deux prairies, avec un mur de pierre à meurtrières adossé à un bois, sur la montagne de Chelles', 'Les prairies de la **montagne de Chelles** : à leur approche, c’est la cabane de jardin et ses sacs de semences que nous ouvrons d’abord.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Montagne_Chelles_-_Chelles_(FR77)_-_2025-02-22_-_1.jpg'),
      },
      {
        nom: 'La Marne et le canal : le mobilier d’été',
        texte: 'Au sud, la commune longe la **Marne**, ses îles protégées et le **canal de Chelles**. Dans une maison proche de l’eau, le salon de jardin, les gilets et la toile du parasol passent l’hiver quelque part : auvent, buanderie, sous-sol. Une housse pliée en octobre peut contenir un nid en février. La rivière, elle, n’a rien à offrir à la souris, qui se contente de l’eau contenue dans ses aliments. Si vous voyez de larges trous dans une berge, pensez au rat et changez de page.',
        photo: photoVille('chelles', 'villa-1881.jpg', 'Une villa de 1881 au long mur rosé près de la Marne à Chelles', 'Une **villa de 1881** près de la Marne : dans une maison de ce type, les housses et coussins remisés pour l’hiver méritent un coup d’œil.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Villa_en_bord_de_Marne_1881.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Une souris dans vos affaires à Chelles ? Quatre traces à lire carton par carton',
    intro: 'Inutile de guetter toute la nuit. L’animal sort surtout quand la maison s’est tue, après la tombée du jour puis avant l’aube (université du Nebraska). Ouvrez plutôt ce que vous n’avez pas touché depuis des mois, sous une bonne lampe.',
    items: [
      {
        nom: 'Le petit corps gris entre deux boîtes',
        texte: 'Déplacer une pile et voir filer une ombre : c’est la rencontre classique. La souris domestique pèse de **11 à 30 g** et mesure, queue comprise, **13 à 18 cm** ; cette queue fine représente plus de la moitié du total. Une silhouette lourde et une queue épaisse font plutôt penser à un jeune rat, qui appelle un autre traitement. Avant d’acheter quoi que ce soit, comparez avec [notre guide rat ou souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** à découvert sur du béton : dans un garage chellois, elle ne traverse ainsi que si l’on vient de bouger sa cachette.' },
      },
      {
        nom: 'Des grains sombres au fond du carton',
        texte: 'Une souris laisse **50 à 75 crottes** en vingt-quatre heures, longues de **3 à 6 mm** (université du Nebraska). Éparpillées au centre d’une pièce, elles disent peu. Tassées sous un carton, elles signalent un poste fixe. Notez l’étage, l’étagère, le côté du mur : ce relevé maison nous épargne une heure de recherche. Pour écarter les autres suspects, notre article compare [les crottes de rat et celles de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre), photos à l’appui.',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à côté de deux pièces : glissez un objet du même genre sur votre photo, l’échelle nous évite une erreur.' },
      },
      {
        nom: 'La réserve de provisions visitée',
        texte: 'Conserves en haut, paquets en bas : l’animal a choisi le bas. Un coin de sachet rongé, de la semoule en traînée, un biscuit entamé sur un seul bord. Tirez le tout et regardez la jonction entre la cloison et l’étagère. L’**odeur musquée** relevée par l’université de Californie se remarque mieux dans un endroit clos ; si elle vous saisit à l’ouverture, la souris est sans doute passée plus d’une fois. Les premiers gestes figurent dans [souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Un **fond de placard sali au pied d’une cloison** : dans un cellier de Chelles, videz l’étagère du bas en premier, c’est la plus accessible.' },
      },
      {
        nom: 'Le jour sous la porte ou derrière la pierre',
        texte: 'Entre votre bric-à-brac et la rue, il a bien fallu un passage. Environ **6 mm** suffisent. Éteignez le garage en plein après-midi et cherchez la lumière qui filtre : angle de porte, tuyau, grille cassée. L’université du Nebraska recommande de garnir ces trous de **treillis de cuivre**, de **fibre d’inox**, d’un **grillage** serré ou de **mortier**. Un bouchon de chiffon, lui, finira dans le nid. Tous les accès possibles sont décrits dans [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris blottie entre une pierre et une façade** : ce qui paraît un simple décalage devient, vu d’en bas, un porche d’entrée.' },
      },
    ],
  },
  local: {
    titre: 'Chelles, ses maisons fidèles et ses souris : quatre situations que le temps installe',
    paras: [
      'Commençons par les volumes. L’Insee dénombre **10 152 maisons** et **14 069 appartements** à Chelles en 2023, et **6 282** résidences principales de cinq pièces ou plus. Une grande surface se vit rarement en entier : la chambre de l’aîné parti étudier, le bureau transformé en débarras, la salle de jeux silencieuse. La souris, elle, repère très bien ces pièces endormies. Un tour mensuel, volets ouverts, vaut mieux qu’un piège oublié sous un lit.',
      'Vient la succession, ou la vente qui traîne. La maison reste meublée, le chauffage baisse, personne ne passe. Une femelle peut mener **5 à 10 portées** par an, de cinq ou six petits chacune, d’après l’université de Californie. Trois mois d’absence suffisent donc à changer l’échelle du problème. Avant de vider les lieux, faites contrôler les pièces : emporter les cartons tels quels reviendrait à offrir le transport aux occupantes.',
      'Troisième cas, les travaux. **7 251** résidences principales de Chelles ont été achevées entre 1971 et 1990, davantage que sur toute autre période du tableau de l’Insee. Une isolation refaite, une chaudière changée, une prise ajoutée : à chaque chantier, un artisan perce. Le trou autour du nouveau tuyau est parfois rebouché avec une mousse que des incisives traversent. Quand un client nous dit « ça a commencé après les travaux », nous allons voir ce percement-là d’abord.',
      'Reste le dehors. En 2018, les terres arables couvraient encore **9,4 %** de la commune et les espaces verts aménagés **9,3 %** (Wikipédia). Le ru de **Chantereine** borde la ville à l’est ; plusieurs autres ruisseaux coulent aujourd’hui sous terre. Rien de tout cela ne condamne une maison à recevoir des souris. Ce décor explique simplement qu’il y en ait dehors, et qu’un logement bien fermé reste la meilleure réponse, avant même le traitement.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Chelles (77500) : trier, capturer, fermer, vérifier',
    etapes: [
      { t: 'Un message, une photo, un devis', x: 'Montrez-nous la trace et la pièce, par WhatsApp ou au **07 68 07 72 19**. Nous vous disons s’il s’agit bien d’une souris et ce que coûtera le traitement : **dès 120 € TTC** pour un appartement, sur devis gratuit pour une maison, un commerce ou une copropriété. Les postes de dépense sont expliqués dans [nos tarifs](/tarifs/deratisation).' },
      { t: 'On ouvre ce qui est fermé', x: 'Le technicien inspecte avec vous garage, cellier, dessous d’escalier et combles accessibles. Les objets suspects sont soulevés un par un, sans secousse. Il distingue ce qui est propre, ce qui est souillé et ce qui sert de nid, puis repère les ouvertures vers l’extérieur ou le logement voisin.' },
      { t: 'On installe les captures au bon endroit', x: 'Pièges mécaniques ou connectés, disposés par paires le long des murs et séparés de trois mètres au maximum ; plaques engluées dans les couloirs étroits et propres ; appât professionnel dans un **poste fermé à clé** lorsque la situation l’exige. La solution [sans raticide, avec l’Ekomille](/services/deratisation-ecologique), se décide au même moment.' },
      { t: 'On referme, puis on vous rend la pièce', x: 'Une fois l’activité retombée, les passages sont bouchés avec un matériau dur. Un nouveau passage a lieu si besoin, selon ce que prévoit le devis. Vous recevez une attestation, la **garantie d’un an** débute, et vos cartons peuvent reprendre leur place, en hauteur cette fois.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Chelles (77500) : cinq situations types liées au rangement',
    cas: [
      { t: 'Le garage que l’on ne traverse plus', x: 'Situation type : un pavillon, vingt ans d’objets, une odeur nouvelle. Le tri se fait par bandes, du mur vers le centre, en laissant libre la ligne où sont posés les pièges. Tout débarrasser en un week-end ferait fuir l’animal vers la cuisine ; mieux vaut capturer d’abord, trier ensuite.' },
      { t: 'La maison des parents à vider', x: 'Plusieurs héritiers, des clés qui circulent, des sacs déjà prêts pour le don. Nous conseillons de suspendre les départs d’objets, de contrôler les textiles, puis de traiter les pièces atteintes. L’attestation remise ensuite servira de preuve du traitement auprès d’un acquéreur.' },
      { t: 'Le box ou la cave de résidence', x: 'Des grains noirs sous une étagère, derrière une cloison ajourée. Traiter un seul box laisse la porte ouverte aux autres. Le bon réflexe consiste à prévenir le syndic avec une photo et le numéro du lot, afin que le traitement couvre l’ensemble du sous-sol concerné.' },
      { t: 'Le studio près de la gare', x: 'Une pièce, un placard, des bruits vers cinq heures du matin. Peu d’affaires à déplacer, mais une gaine partagée avec le palier. Le traitement du studio ne suffit pas : le colmatage autour des tuyaux compte davantage, et le gardien doit savoir qu’un étage est touché.' },
      { t: 'La réserve d’une boutique', x: 'Invendus, cartons de la saison passée, présentoirs démontés : l’arrière-boutique ressemble à un grenier. Pour une denrée alimentaire, le règlement (CE) 852/2004 demande des procédures de lutte contre les nuisibles. Nous intervenons hors ouverture et remettons une attestation après le traitement.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Chelles : qui paie, le propriétaire, le locataire ou l’immeuble ?',
    paras: [
      'Vous possédez votre logement, comme **55,7 %** des ménages de la ville (Insee, 2023) ? La dépense vous revient, avec un avantage : personne à convaincre avant de reboucher un mur ou de changer un bas de porte. En maison mitoyenne, parlez-en au voisin ; un accès situé sur le mur commun se répare mieux à deux.',
      'Vous louez ? L’article 6 de la loi du 6 juillet 1989 impose au bailleur de remettre un logement exempt de nuisibles et de parasites. Signalez la présence de souris par un écrit daté, photos jointes, et conservez-en la copie. Cela vaut aussi pour les **21,2 %** de ménages logés en HLM : l’organisme est votre interlocuteur. Si l’échange se bloque, l’ADIL renseigne gratuitement et un conciliateur de justice peut intervenir. L’état du logement entre en ligne de compte : une pièce encombrée au point de gêner les travaux complique la discussion.',
      'Pour les caves, halls et locaux à vélos, l’immeuble agit par son syndic. La dératisation des parties communes compte parmi les charges que le bailleur peut récupérer (service-public.fr). Chaque configuration est reprise dans notre article sur [les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Avant le traitement, faut-il jeter les cartons où une souris a fait son nid ?', a: 'Le carton lui-même, oui : il absorbe l’urine et se nettoie mal. Son contenu se trie. Vaisselle, outils et jouets en plastique se lavent ; un textile lavable passe en machine ; un document précieux s’aère dehors, manipulé avec des gants et sans être secoué. Attendez les captures avant de tout sortir, pour ne pas disperser les animaux.' },
    { q: 'Quel est le prix d’un traitement contre les souris à Chelles ?', a: 'Un appartement se traite **dès 120 € TTC**. Pour une maison, le prix dépend des annexes, de l’encombrement et des ouvertures à fermer ; le devis est gratuit et peut partir de vos photos. La page [tarifs de la dératisation](/tarifs/deratisation) détaille chaque cas.' },
    { q: 'Mon garage de Chelles est plein à craquer : pouvez-vous intervenir quand même ?', a: 'Oui. Il nous faut seulement un couloir le long des murs et l’accès à la porte. Le technicien choisit les emplacements selon ce qui est atteignable, puis vous dit quoi déplacer et dans quel ordre. Ne remuez pas tout la veille : vous effaceriez les traces.' },
    { q: 'Je vide la maison de mes parents, dois-je faire venir quelqu’un avant le débarras ?', a: 'C’est préférable si vous voyez des crottes, un nid ou du tissu déchiqueté. Un contrôle préalable dit quelles pièces sont touchées et ce qui peut partir sans précaution. Prévenez aussi l’association ou la personne qui récupère les meubles : elle doit pouvoir les vérifier.' },
    { q: 'La montagne de Chelles envoie-t-elle des souris dans les maisons voisines ?', a: 'Des rongeurs vivent dans ses prairies, comme dans toute prairie, mais ils n’ont aucune raison d’entrer chez vous si rien ne les y invite. Fermez la cabane, stockez les semences dans un bidon et contrôlez le bas des portes à la fin de l’été. Une photo permettra de distinguer mulot et souris domestique.' },
    { q: 'J’habite au bord du canal : une souris dans l’abri, est-ce normal ?', a: 'L’eau n’est pas en cause. L’abri l’attire par ses coussins, son bois et ses graines. En revanche, des terriers dans la berge et des crottes de plus d’un centimètre évoquent le rat ; dans ce cas, suivez la page [dératisation à Chelles](/deratisation/chelles).' },
    { q: 'Peut-on attraper une maladie en rangeant un placard souillé ?', a: 'Le risque existe, d’où la méthode. Santé publique France classe la souris parmi les rongeurs qui peuvent porter la **leptospirose**, et l’université de Californie cite aussi la **salmonellose**. Portez des gants, protégez une plaie, lavez-vous les mains et consultez un médecin en cas de fièvre après une exposition. Plus de détails sur [la leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention).' },
    { q: 'Quelle est la bonne façon de nettoyer après une souris ?', a: 'Laissez la pièce s’aérer trente minutes. Gants enfilés, imbibez les crottes d’eau de Javel diluée (une part pour neuf parts d’eau) et attendez cinq minutes. Ramassez avec de l’essuie-tout, jetez dans un sac noué. L’aspirateur et la balayette sont à proscrire, rappellent les CDC américains, puisqu’ils soulèvent la poussière.' },
    { q: 'Les boîtes en plastique arrêtent-elles une souris ?', a: 'Elles la découragent si le couvercle ferme bien et si le plastique est épais. Une boîte entrouverte ne sert à rien. Pour la nourriture, le verre et le métal restent plus sûrs. Rangez aussi les graines d’oiseaux ainsi : un sac de tournesol ouvert suffit à fixer une souris au garage et à ralentir le traitement.' },
    { q: 'Ma souris vient-elle du marché ou des commerces de l’avenue de la Résistance ?', a: 'Impossible de l’affirmer. Une souris reste d’ordinaire à quelques mètres de son nid ; il est donc plus probable que le vôtre se trouve dans l’immeuble que de l’autre côté de la place. Cherchez du côté des gaines, du local à déchets et du palier avant d’accuser une vitrine.' },
    { q: 'Un logement vide sur mon palier peut-il héberger des souris ?', a: 'Oui, puisque rien n’y dérange l’animal, qui passe ensuite chez vous par une gaine ou un plancher. Informez par écrit le syndic ou le bailleur. De votre côté, faites poser des captures et boucher vos propres passages, sans attendre que la porte d’en face s’ouvre.' },
    { q: 'Mon grenier est isolé en laine : la souris peut-elle y vivre ?', a: 'Oui, elle peut s’y creuser des galeries et prélever des fibres pour son nid. Le signe : des tunnels, des crottes et une zone tassée près d’une tuyauterie. On capture, on repère l’accès sous la toiture, puis on remplace seulement les parties souillées. L’article [souris dans les murs](/blog/souris-dans-les-murs-cloisons) aide à suivre le trajet jusqu’au rez-de-chaussée.' },
    { q: 'Est-ce utile de relâcher une souris au mont Guichet ?', a: 'Non. L’université de Californie signale qu’une souris libérée jusqu’à 800 mètres environ peut retrouver son point de départ. Plus loin, elle risque surtout d’entrer dans une autre maison. La capture n’a de sens qu’avec la fermeture du passage.' },
    { q: 'La souris a grignoté le câble du congélateur, que faire ?', a: 'Coupez d’abord le circuit au tableau, débranchez ensuite l’appareil sans toucher la partie abîmée et faites remplacer le cordon. Des fils mis à nu peuvent provoquer un incendie, avertit l’université de Californie. Transférez les denrées, puis appelez-nous : cette situation relève de l’**urgence**, même si l’animal ne se montre plus.' },
    { q: 'Combien de pièges prévoir dans un sous-sol encombré ?', a: 'Plus que l’on ne croit. Deux pièges côte à côte, puis deux autres trois mètres plus loin, sur chaque mur où il y a des traces. Un exemplaire unique au milieu de la pièce a peu de chances de se trouver sur le trajet. Les bons emplacements sont montrés dans [où poser un piège à souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'Combien de semaines faut-il pour se débarrasser des souris dans une grande maison ?', a: 'Cela varie avec le nombre de nids et l’encombrement. Un piège peut fonctionner dès la première nuit, un appât met plusieurs jours. Le point décisif du traitement est la fermeture de l’accès : tant qu’il reste ouvert, de nouvelles venues prennent la suite. Nous vous donnons notre estimation après la visite.' },
    { q: 'Le bruit des ultrasons fera-t-il sortir la souris du grenier ?', a: 'Ne comptez pas dessus : les universitaires californiens jugent l’intérêt de ces boîtiers très limité. Dans une pièce remplie d’objets, l’effet annoncé est encore plus incertain. Notre avis complet se trouve dans [ultrasons contre les rongeurs](/blog/ultrasons-anti-rongeurs-efficaces).' },
    { q: 'Je loue une chambre à Chelles à des voyageurs : comment réagir à une souris ?', a: 'Bloquez les réservations de la pièce, prenez des photos et programmez le traitement avant le prochain séjour. Contrôlez aussi le placard où vous stockez le petit-déjeuner et le linge de rechange. Nous avons décrit une affaire comparable dans [souris et location meublée](/blog/souris-airbnb-saint-maur-des-fosses).' },
    { q: 'De l’autre côté de la Marne, intervenez-vous également contre les souris ?', a: 'Oui, à [Champs-sur-Marne](/souris/champs-sur-marne), que les îles séparent de Chelles au sud. Pour les autres communes du département, partez de [souris en Seine-et-Marne](/souris/seine-et-marne) ; pour celles situées à l’ouest, de [souris en Seine-Saint-Denis](/souris/seine-saint-denis).' },
    { q: 'La garantie tient-elle si je remets mes cartons au même endroit ?', a: 'Oui, elle dure **un an** sur les pièces traitées et ne dépend pas de votre façon de ranger. Nous vous conseillerons tout de même des étagères, des bacs fermés et un mur dégagé. Si une souris réapparaît, appelez : nous revenons voir ce qui a bougé.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_CHE,
    WIKI_VILLE,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Chelles (77500) : sept repères avant de déplacer le moindre carton',
      points: [
        '**Où chercher** : dans ce que vous n’avez pas ouvert depuis l’hiver dernier.',
        '**Quoi chercher** : des grains de 3 à 6 mm, du tissu effiloché, une odeur de musc.',
        '**Quand agir** : dès la première trace, car une portée devient adulte en cinq ou six semaines.',
        '**Combien** : traitement dès 120 € TTC pour un appartement, devis gratuit pour une maison ([voir les tarifs](/tarifs/deratisation)).',
        '**Comment** : un traitement par captures le long des murs, appât sous clé si nécessaire, ou méthode sans raticide.',
        '**Et après** : trous de 6 mm et plus comblés en matériau dur, attestation, garantie d’un an.',
        '**Qui appeler** : le 07 68 07 72 19, tous les jours, y compris le soir.',
      ],
    },
    barometre: 'D’où viennent les chiffres de cette page ? De l’Insee et de Wikipédia pour Chelles, des universités de Californie et du Nebraska pour l’animal, de Santé publique France et des CDC pour l’hygiène. Le déroulé complet de notre prestation, valable dans toute la région, est présenté sur [le service souris](/services/souris).',
    interventionNote: 'Vous préférez voir plutôt que lire ? Ce compte rendu en photos montre [une souris capturée sur plaque dans un appartement du 11e arrondissement de Paris](/blog/souris-plaque-engluee-paris-11), du repérage à la prise.',
    methodes: {
      titre: 'Souris à Chelles : quel dispositif pour un garage plein, un grenier ou un cellier ?',
      intro: 'L’encombrement change tout : une plaque se couvre de poussière, une tapette disparaît sous une bâche, un poste devient introuvable. Pour chaque traitement, nous choisissons donc le matériel selon ce que la pièce contient.',
      items: [
        { t: 'Entre deux rangées d’étagères', x: 'Le piège mécanique, perpendiculaire à la paroi, avec une marque visible pour que personne n’y mette la main en cherchant une guirlande.' },
        { t: 'Au grenier, difficile d’accès', x: 'Le piège connecté : il prévient lorsqu’il se déclenche. On évite ainsi de monter l’échelle pour rien et de laisser une capture sur place.' },
        { t: 'Dans le cellier des provisions', x: 'La plaque engluée, glissée au ras du mur sous l’étagère basse. Sol sec et propre exigé, sinon la colle perd son effet.' },
        { t: 'Quand plusieurs pièces sont occupées', x: 'Le poste d’appâtage verrouillé. Le produit, destiné aux professionnels, agit au bout de plusieurs jours et demeure hors d’atteinte des enfants et des animaux.' },
        { t: 'Autour de l’abri de jardin', x: 'L’Ekomille, qui capture plusieurs rongeurs à la suite sans raticide. Il convient aux familles qui cultivent un potager ou élèvent des poules.' },
      ],
    },
    pourquoi: {
      titre: 'Un dératiseur à Chelles qui ouvre les placards avant d’ouvrir sa mallette',
      items: [
        { t: 'Aucun jugement sur le désordre', x: 'Un garage comble ne nous arrête pas. Votre rangement ne regarde que vous ; seule la piste nous occupe.' },
        { t: 'Des objets respectés', x: 'Rien n’est jeté sans votre accord. Nous signalons ce qui est souillé, vous décidez.' },
        { t: 'Une cause, pas seulement une capture', x: 'Le travail s’arrête quand on sait par où la souris est entrée, et que cet endroit est fermé.' },
        { t: 'Un professionnel titré', x: 'Le Certibiocide est exigé pour manier les produits réservés au métier. Nos techniciens l’ont tous.' },
        { t: 'Un devis lisible', x: 'Il est gratuit, établi sur vos images ou lors d’une visite, et précise ce qui est prévu.' },
        { t: 'Un passage discret', x: 'Dans une allée où chacun connaît la voiture de l’autre, demandez notre véhicule banalisé.' },
      ],
    },
    attente: {
      titre: 'Souris découverte à Chelles : ce que vous pouvez faire dès maintenant',
      faire: [
        'Prendre en photo le **nid ou les crottes**, avec un objet pour l’échelle.',
        'Transvaser **graines, farine et croquettes** dans des bocaux ou des bidons.',
        'Fermer la **porte du garage** et poser une serviette roulée au pied.',
        'Dégager un **couloir d’un pas** le long du mur concerné.',
        'Demander à la famille **qui a entendu quoi**, et à quelle heure.',
      ],
      eviter: [
        'Vider **toute la pièce** d’un coup : l’animal changerait simplement d’étage.',
        'Monter à l’étage un **carton non vérifié**.',
        'Secouer un **tapis ou une couverture** souillés à l’intérieur.',
        'Éparpiller des **sachets de poison** derrière les meubles.',
        'Boucher le trou **avant la capture**, au risque d’enfermer la souris dans le mur.',
      ],
      note: 'Un piège posé le soir même peut aider, à condition d’être au contact du mur et loin des mains curieuses. Dites au technicien où vous l’avez placé et ce qu’il a pris.',
    },
    tarifsIntro: 'À Chelles, un appartement se traite dès 120 € TTC. Pour une maison, le devis gratuit tient compte du garage, du grenier, de l’abri et de la place dont dispose le technicien pour travailler. Envoyez une vue large de chaque pièce à traiter : elle en dit davantage qu’une longue description.',
    garantie: {
      titre: 'Garantie souris à Chelles : un an, y compris quand les affaires changent de place',
      paras: [
        'Une année, c’est le temps d’un cycle complet : le salon de jardin rentre, le sapin ressort, les vélos descendent. À chaque mouvement, une souris peut trouver un nouvel angle. Si elle revient dans une pièce que nous avons traitée, vous nous prévenez et nous reprenons la recherche, sans repartir de zéro.',
        'Conservez l’attestation avec les papiers de la maison. Lors d’une vente, d’une location ou d’un échange avec le syndic, elle atteste la date et le lieu de l’intervention.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels, syndics et bureaux de Chelles : la réserve, premier suspect',
      intro: 'Chez un professionnel aussi, la souris se loge dans le stock dormant. Une visite préventive de l’arrière-boutique ou des archives évite la mauvaise surprise devant un client ou un contrôleur.',
      items: [
        { t: 'Commerces de l’avenue et du marché', x: 'Contrôle des livraisons, des cartons repliés et du bas de rideau. Les denrées quittent le sol, la réserve se lit d’un regard. Attestation fournie pour votre plan d’hygiène.' },
        { t: 'Hôtels et résidences de tourisme', x: 'L’Insee recense trois hôtels et 155 chambres à Chelles, plus une résidence de tourisme de 156 lits. Lingerie, bagagerie et réserve du petit-déjeuner sont les pièces que nous proposons d’ouvrir.' },
        { t: 'Syndics et bailleurs', x: 'Caves encombrées, encombrants abandonnés, logement entre deux occupants : nous traitons les parties communes et remettons un document daté.' },
        { t: 'Bureaux, écoles et foyers', x: 'La commune compte quarante et un établissements scolaires, publics ou privés (Wikipédia). Pour un gestionnaire, le local d’archives et la remise de fournitures passent avant les salles.' },
      ],
    },
    prevention: {
      titre: 'Garder ses souvenirs à Chelles sans loger de souris : cinq habitudes de rangement',
      items: [
        { t: 'Décoller du sol', x: 'Une étagère à vingt centimètres du sol suffit pour voir dessous et passer la lampe. Les cartons posés à même la dalle sont les premiers habités.' },
        { t: 'Préférer le bac au carton', x: 'Un couvercle clipsé protège mieux le linge que du papier. Écrivez le contenu et la date du dernier contrôle.' },
        { t: 'Choisir deux dates par an', x: 'Le jour où l’on rentre les meubles de jardin et celui où on les ressort. On profite du mouvement pour regarder les angles.' },
        { t: 'Séparer nourriture et souvenirs', x: 'Croquettes et graines ne partagent pas l’étagère des couvertures : le gîte d’un côté, le couvert de l’autre, c’est déjà moins tentant.' },
        { t: 'Reprendre les percements', x: 'Après chaque artisan, faites le tour des tuyaux avec un crayon. S’il entre, le mortier ou le cuivre doit prendre sa place.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Chelles (77500) : quand le tri peut attendre, mais pas l’appel',
      paras: [
        'Un câble dénudé, une souris dans la chambre d’un bébé, un état des lieux le lendemain, une réserve alimentaire visitée : ces cas-là relèvent de l’**urgence**. Isolez la pièce, coupez le circuit électrique en cause, mettez la nourriture hors d’atteinte, puis composez le **07 68 07 72 19**.',
        'Nous répondons tous les jours, fins de semaine comprises, et WhatsApp reçoit vos photos à toute heure. Indiquez le quartier, le type de logement, l’étage et ce qui encombre l’accès. L’exterminateur saura quoi emporter et par quel mur commencer son traitement.',
      ],
    },
    mairieNote: 'Une maison abandonnée ou un terrain couvert de dépôts attire des rongeurs près de chez vous à Chelles ? Écrivez au propriétaire si vous le connaissez, avec des photos datées. Vous pouvez ensuite saisir la mairie, compétente en matière de salubrité. À l’intérieur d’un logement privé, le traitement reste à la charge de son propriétaire ou de son bailleur.',
  },
}
export default fiche
