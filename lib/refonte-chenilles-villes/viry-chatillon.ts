// Chenilles processionnaires à Viry-Châtillon : refonte des pages chenilles par ville (23/12/2026).
// Angle : une ville d’eau et de grands espaces ouverts (lac, Seine, Orge, Morte Rivière), où le vent compte. Faits sur la ville :
// geo.api.gouv.fr (91170 : 30 838 habitants, 6,12 km², 5 040 hab/km²), Insee RP 2023 (10 443 appartements, 69,4 % ; 4 396 maisons ;
// 5 985 locataires ; 3 485 HLM), dossier maquettes/outils/derat-blocs/dossiers/viry-chatillon.txt (Wikipédia : forme de triangle,
// lac partagé avec Grigny, Seine 1,4 km, Orge et Morte Rivière 2,3 km chacune, relief, quartiers, Port-Aviation, parc industriel du
// Président-Kennedy), OpenStreetMap via infos.py (parcs, square), IGN BD Forêt V2 (0 ha). Aucune essence d’arbre connue dans un lieu.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('91687', 'Viry-Châtillon')
const WIKI_VIRY = wiki('Viry-Châtillon', 'localisation, hydrographie, relief, quartiers')
const INSEE = { label: 'Insee, dossier complet, Viry-Châtillon (91687) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91687' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un lac, un fleuve, une rivière et son bras mort : à Viry-Châtillon, l’air circule sur de grands plans d’eau, et les poils des chenilles processionnaires voyagent avec lui. Ce n’est donc pas seulement l’arbre qu’il faut regarder, mais aussi ce qui se trouve sous le vent : une terrasse, un balcon, une aire de jeux. Nous localisons les nids, les retirons, les détruisons et protégeons les troncs avant la descente.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Viry-Châtillon (91170), entre lac, Seine et plateau',
    paras: [
      'Viry-Châtillon dessine un triangle sur la carte, **6,12 km²** pour **30 838 habitants** (Insee). La pointe regarde le plateau du Hurepoix ; le grand côté s’appuie sur la vallée de la Seine. Wikipédia note que les trois quarts du territoire étaient déjà construits en 2003, et que les seuls espaces considérés comme ruraux étaient aquatiques, autour du **lac**. Les Castelvirois vivent donc entourés d’eau davantage que de forêt.',
      'Faut-il pour cela écarter les chenilles ? Non. Une rive plantée, un parc ou une allée de résidence forment une limite nette entre arbres et espace ouvert, et ces lisières sont recherchées par la processionnaire du pin, d’après le ministère de l’Agriculture. L’IGN ne recense pas de forêt de pins dans la commune : les nids éventuels se trouvent sur des sujets dispersés. Quant à la processionnaire du chêne, elle dépend d’un seul arbre, le chêne, et ses poils sont portés par l’air bien au-delà du tronc.',
      'Notre **société de lutte contre les chenilles processionnaires** part de Saint-Maurice (94) pour intervenir à Viry-Châtillon tous les jours de la semaine. Le **traitement** d’un nid accessible commence à **89 € TTC**. La page [service chenilles processionnaires](/services/chenilles-processionnaires) en précise le contenu. Au bord de l’eau, d’autres nids se cachent dans les arbres : si vous voyez sortir de gros insectes rayés, lisez plutôt [nid de frelons à Viry-Châtillon](/destruction-nid-frelon/viry-chatillon).',
    ],
  },
  chiffres: [
    { valeur: '69,4 %', texte: 'des logements castelvirois sont des appartements, soit 10 443. Ce chiffre parle d’habitat, pas d’espaces verts ; il indique surtout qui décide : un syndic ou un bailleur, pour l’arbre commun.', source: INSEE },
    { valeur: '4 396', texte: 'maisons, soit 29,2 % du parc de logements. Leurs propriétaires choisissent eux-mêmes la date et la méthode du traitement.', source: INSEE },
    { valeur: '77 ha', texte: 'pour l’ensemble de plans d’eau partagé avec Grigny, dont un tiers à Viry-Châtillon. Rien n’y freine le vent, et les poils urticants sont assez légers pour le suivre.', source: WIKI_VIRY },
    { valeur: '10 à 18 jours', texte: 'c’est la durée que peuvent atteindre les symptômes de la peau après un contact, selon l’ARS d’Auvergne-Rhône-Alpes.', source: ARS_ARA },
  ],
  quartiers: {
    titre: 'Rives, parc, lotissement, plateau : observer les arbres de Viry-Châtillon face aux chenilles processionnaires',
    intro: 'Les conseils de quartier découpent la commune en cinq : Centre-ville, Plateau, Coteaux de l’Orge, Port-Aviation et Châtillon. Nous suivons ici les paysages plutôt que les limites administratives. Ces lignes ne signalent aucun foyer : elles aident à regarder le bon arbre, au bon moment.',
    zones: [
      {
        nom: 'Le lac et le chemin de la base nautique',
        texte: 'Chemin de sable, rambarde, bateaux bâchés : au sud-est, le **lac** donne envie de s’attarder. Un arbre de rive reçoit la lumière de tous côtés, y compris celle que renvoie l’eau, ce qui rend les nids du pin plus faciles à voir en hiver. Le jour où souffle un vent sec, restez du côté d’où il vient lorsque vous passez près d’un tronc couvert de soie : vous aurez les poils devant vous, et non dans les yeux.',
        photo: photoVille('viry-chatillon', 'ev3-base.jpg', 'Chemin de sable longeant une rambarde et des bateaux bâchés sur le lac de la base nautique, à Viry-Châtillon', 'Le **chemin de la base nautique** à Viry-Châtillon : près d’un arbre porteur d’un nid, passez du côté d’où vient le vent.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:EuroVelo_3_le_long_de_la_base_nautique_de_Viry-Châtillon.jpg'),
      },
      {
        nom: 'Le parc de Piedefer, son canal et ses grands arbres',
        texte: 'Un canal bordé de pelouses, une orangerie, de hauts sujets : le **parc de Piedefer** garde l’allure d’un domaine ancien. Dans ce type de décor, les arbres sont si hauts que l’on oublie de les regarder jusqu’en haut. Une paire de jumelles suffit pour contrôler les rameaux depuis l’allée. Si une masse blanche ou un feutrage vous intrigue, prévenez la mairie, qui vous dira qui entretient les arbres.',
        photo: photoVille('viry-chatillon', 'parc-piedefer-1.jpg', 'Le canal et les grands arbres du parc de Piedefer à Viry-Châtillon', 'Le **canal du parc de Piedefer** et ses grands arbres : depuis l’allée, des jumelles évitent de s’approcher d’un nid supposé.', 'Stclementader', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Viry_Chatillon_-_Parc_du_Piedefer_-_01.jpg'),
      },
      {
        nom: 'Port-Aviation et les rues pavillonnaires',
        texte: 'Le premier aérodrome organisé du monde a ouvert ici en 1909. Loti entre les deux guerres, **Port-Aviation** est devenu un vaste quartier de pavillons. Terrain plat, parcelles côte à côte : le travail à la perche y est plus simple que sur une pente, à condition de disposer d’un espace dégagé sous l’arbre. Dans ces jardins, le contrôle revient à chaque propriétaire, en décembre pour les résineux et dès avril pour les chênes.',
        photo: photoVille('viry-chatillon', 'allee-lilas.jpg', 'Petite rue en courbe bordée d’une haie de thuyas et de pavillons aux toits de tuiles, à Viry-Châtillon', 'Une **rue de pavillons** à Viry-Châtillon : une haie de thuyas n’est pas ce que recherchent les processionnaires, mais elle peut masquer le tronc du pin placé derrière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Allée_Lilas_-_Viry-Châtillon_(FR91)_-_2024-04-20_-_1.jpg'),
      },
      {
        nom: 'Le Plateau, l’aqueduc et les Coteaux de l’Orge',
        texte: 'De l’autre côté de l’autoroute A6, la ville change d’échelle. L’**aqueduc** longe des pelouses et des rangées d’arbres, le parc industriel du Président-Kennedy s’étire à côté, puis viennent les barres et les tours des **Coteaux de l’Orge**. Une rangée d’arbres se contrôle en entier : si un seul est occupé, on examine les autres le même jour. Bailleurs, syndics et entreprises peuvent demander un devis d’ensemble.',
        photo: photoVille('viry-chatillon', 'aqueduc-5.jpg', 'Tour de pierre de l’aqueduc de la Vanne au milieu d’une pelouse, avec une rangée d’arbres, à Viry-Châtillon', 'L’**aqueduc de la Vanne**, sa pelouse et sa rangée d’arbres : un alignement se vérifie du premier au dernier sujet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Aqueduc_Vanne_-_Viry-Châtillon_(FR91)_-_2024-04-20_-_5.jpg'),
      },
      {
        nom: 'Châtillon, la Seine et la Morte Rivière',
        texte: 'À l’extrême nord, l’ancien village de **Châtillon** mêle pavillons et résidences au bord du fleuve. La **Morte Rivière d’Orge** traverse le centre avant de rejoindre la Seine près du port. Sur ces berges, les arbres peuvent relever de la commune, d’une copropriété ou d’un gestionnaire de rivière. La question du responsable se pose donc avant celle du matériel : décrivez l’emplacement à la mairie, elle vous orientera.',
        photo: photoVille('viry-chatillon', 'seine-2.jpg', 'La Seine sous un ciel nuageux avec un arbre penché sur la berge et une rive boisée, à Viry-Châtillon', 'La **Seine à Viry-Châtillon** et un arbre penché sur la berge : ici, il faut d’abord savoir qui entretient l’arbre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fleuve_Seine_-_Viry-Châtillon_(FR91)_-_2024-04-20_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Processionnaire du pin ou du chêne : les signes à connaître à Viry-Châtillon',
    intro: 'Oubliez un instant la chenille et regardez son logement. C’est lui qui renseigne le mieux, même de loin, même hors saison. Les quatre photos qui suivent montrent ce que l’on voit au sol, dans un pin, puis sur un chêne. Pour d’autres insectes du jardin, consultez [le guide d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'Au sol : un cordon de chenilles brunes',
        texte: 'Chacune touche la précédente, et le cordon avance d’un seul mouvement. Il s’agit de la processionnaire du pin, qui a fini de grandir et part s’enfouir à quelques centimètres sous terre. En Île-de-France, l’ARS situe la période à risque sous les pins entre janvier et mai. Ne coupez pas la route au cordon, ne le dispersez pas avec un bâton : chaque choc libère des poils.',
        photo: { ...PH_PROCESSION, legende: 'Un **cordon de processionnaires du pin** : sur une allée de Viry-Châtillon, on attend à distance et on fait le tour.' },
      },
      {
        nom: 'Dans le pin : l’abri d’hiver',
        texte: 'Dès les premiers froids, la colonie s’enferme dans une bourre de soie épaisse au bout d’une branche. Le ministère de l’Agriculture la compare à un radiateur solaire : tournée vers la lumière, elle garde la chaleur. Les pins noirs sont les plus recherchés, puis les pins maritimes et sylvestres. Une branche brunie à côté de la boule est un indice de plus, car les chenilles se nourrissent d’aiguilles.',
        photo: { ...PH_NID_PIN, legende: 'Un **abri d’hiver** de processionnaires du pin : avec la lumière rasante de janvier, il brille dans l’arbre.' },
      },
      {
        nom: 'Sur le chêne : une croûte de soie habitée',
        texte: 'Ni boule ni rameau : tout se passe sur le bois. La soie forme une croûte plaquée sur les grosses branches charpentières ou sur le tronc, et des centaines de chenilles s’y abritent, écrit Wikipédia. Au toucher, ce serait un désastre pour la peau. À l’œil, cela ressemble à une boursouflure de l’écorce. Notez la hauteur approximative, en étages, pour nous aider à prévoir le bon matériel.',
        photo: { ...PH_CHENE_NID, legende: 'Une **croûte de soie sur un chêne**, avec ses chenilles : à Viry-Châtillon comme ailleurs, on la signale sans s’en approcher.' },
      },
      {
        nom: 'Le long du tronc : une troupe en marche',
        texte: 'Les chenilles du chêne circulent sur leur arbre et y terminent leur vie de chenille. L’espèce peut pulluler quatre ou cinq années de suite, selon Wikipédia, d’où l’intérêt de revoir un arbre déjà atteint. À Paris, la Ville la localise seulement dans les bois de Boulogne et de Vincennes. Pour en savoir plus sur son mode de vie, voyez [notre article sur la processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **troupe de chenilles du chêne** sur le tronc : l’année suivante, ce même arbre mérite un nouveau contrôle.' },
      },
    ],
  },
  local: {
    titre: 'Vent, eau et grands espaces : vivre près d’un arbre à chenilles à Viry-Châtillon',
    paras: [
      'Le vent est le grand oublié du sujet. Wikipédia indique que les poils de la processionnaire du chêne peuvent être transportés sur plusieurs dizaines à centaines de mètres. Or Viry-Châtillon possède de larges couloirs dégagés : le lac, la Seine sur 1,4 kilomètre, l’avenue du Général-de-Gaulle toute droite sur deux kilomètres. Une gêne ressentie dans une cour peut donc venir d’un arbre que l’on ne voit pas. Cherchez dans la direction d’où souffle l’air avant d’accuser la haie la plus proche.',
      'L’eau, elle, n’a pas d’influence directe sur ces insectes. Ce qu’elle change, c’est la lumière. Une berge dégagée laisse le soleil atteindre les branches, et la colonie du pin aime la chaleur. En revanche, un sol gorgé d’eau ne correspond pas à la terre chaude et meuble que les chenilles recherchent pour s’enterrer. Dans un jardin proche de l’Orge, observez donc surtout les massifs, les buttes et les bords d’allée bien drainés.',
      'Côté habitudes, pensez aux trajets quotidiens. Les Castelvirois rejoignent la gare du RER D à pied, promènent leur chien, accompagnent des enfants ; l’Insee compte **6 471 habitants de moins de quinze ans**. Un arbre infesté au-dessus d’un trottoir expose tous les passants, alors qu’au fond d’un parc il gêne moins de monde. C’est l’emplacement, plus que le nombre de nids, qui doit guider l’ordre dans lequel on fait traiter les arbres.',
      'Pour les animaux enfin, la prudence est de mise. L’ARS Île-de-France cite les chiens, les chats et les chevaux. Un museau posé sur une file, une patte léchée ensuite, et la langue gonfle. Les signes à connaître : salive abondante, gonflement, respiration difficile. Le vétérinaire se consulte aussitôt. Au retour d’une balade au printemps, contrôlez les pattes avec des gants, surtout si votre chien a creusé au pied d’un arbre.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Viry-Châtillon (91170) : les étapes, du signalement au dernier nid',
    etapes: [
      { t: 'Situer l’arbre et son entourage', x: 'Envoyez une vue large où l’on reconnaît ce qui se trouve dessous et autour : allée, balcons, parking, jeux. Ajoutez une photo du nid. Nous évaluons la hauteur et l’accès, puis annonçons le prix : à partir de **89 € TTC** pour un nid accessible, **149 € TTC** à la perche, devis gratuit pour un grand arbre ou une résidence.' },
      { t: 'Choisir le bon moment', x: 'L’espèce fixe la saison : hiver pour le pin, printemps et été pour le chêne. La météo compte aussi. Un vent fort complique le retrait des nids, surtout au bord d’un espace ouvert ; si les conditions sont mauvaises, mieux vaut convenir d’une autre date.' },
      { t: 'Retirer et détruire', x: 'En combinaison, gants, masque et lunettes, le technicien détache les nids à la main ou à la perche télescopique. Ils sont ensuite détruits de façon sécurisée. Personne ne reste sous le vent pendant le **traitement**, ni aux fenêtres les plus proches.' },
      { t: 'Protéger l’année suivante', x: 'Collier sur le tronc contre les descentes, pièges à phéromones contre les papillons, nichoirs pour les mésanges : nous vous conseillons ce qui convient à votre arbre. Le traitement est garanti **un an**, et une attestation peut être établie pour le gestionnaire.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Viry-Châtillon (91170) : cinq exemples de situations types',
    cas: [
      { t: 'Le balcon qui gratte', x: 'Au deuxième étage d’une résidence, les occupants se plaignent de démangeaisons après avoir ouvert leur fenêtre. Aucun arbre infesté sous l’immeuble. Dans une telle situation type, on élargit la recherche du côté du vent dominant, jusqu’à trouver le chêne concerné. Le syndic reçoit la photo et demande le **traitement**.' },
      { t: 'Une rangée de pins le long d’un parking d’entreprise', x: 'Trois arbres sur huit portent des boules de soie en janvier. Le responsable du site ferme les places situées dessous, puis fait établir un devis pour l’ensemble. Les huit troncs sont contrôlés, les nids retirés, et des colliers sont posés avant la descente si un nid reste hors d’atteinte.' },
      { t: 'Un pavillon, un cèdre, une surprise', x: 'Les propriétaires pensaient que seuls les pins étaient concernés. L’ARS Île-de-France mentionne pourtant les cèdres, parfois colonisés eux aussi. Le nid pend à une branche large ; il se retire à la perche. C’est d’ailleurs dans des cèdres, après un pin, que nous avons travaillé à Versailles.' },
      { t: 'Un nid tombé après un coup de vent', x: 'Il gît sur la pelouse, et la tentation est grande de le mettre à la poubelle. Ne le touchez pas. Tenez les enfants et les animaux à distance, photographiez-le de loin et appelez. Même vide, un nid garde des poils actifs : la zone doit être évitée jusqu’à son retrait.' },
      { t: 'Un arbre de berge dont personne ne veut', x: 'Le riverain pense à la commune, la copropriété pense au syndicat de rivière. Le plus simple est de demander à la mairie qui entretient la parcelle. Une fois le responsable connu, nous pouvons lui adresser un devis. Jusque-là, chacun peut au moins avertir les passants et retenir son chien.' },
    ],
  },
  quiPaie: {
    titre: 'Copropriété, bailleur, commune : la responsabilité d’un nid de chenilles à Viry-Châtillon',
    paras: [
      'Dans une ville où l’appartement domine, l’arbre est rarement « à quelqu’un ». Celui de la pelouse commune appartient à la copropriété : le syndic commande, les copropriétaires partagent la dépense. Celui d’une résidence locative dépend du bailleur. L’Insee recense **5 985 ménages locataires**, dont 3 485 en HLM loué vide. Leur rôle est de signaler, par un message daté et illustré, puis de conserver une copie.',
      'Si le bailleur tarde, évitez toute décision unilatérale sur le loyer ou sur les frais. L’**ADIL** vous dira ce que prévoit votre situation, et le conciliateur de justice peut réunir les deux parties sans frais. Dans une maison louée avec jardin, relisez aussi le bail : il précise parfois ce qui est attendu de l’occupant pour l’entretien des arbres.',
      'Pour les rues, squares et parcs communaux, la mairie est compétente. L’ARS Île-de-France rappelle que le maire fait appliquer la réglementation sanitaire et peut désigner des référents. Le cadre national date du décret n° 2022-686 du 25 avril 2022. Dans une réponse publiée au Sénat, le ministère de la Santé précise que la destruction peut être imposée en cas d’impact sanitaire manifeste, et qu’un lieu très infesté peut être fermé provisoirement. L’objectif affiché est de réduire le risque, pas de faire disparaître ces espèces indigènes.',
    ],
  },
  faq: [
    { q: 'Le vent du lac peut-il amener des poils de chenilles jusqu’à mon balcon ?', a: 'C’est possible si un arbre infesté se trouve dans la bonne direction. Pour la processionnaire du chêne, Wikipédia parle de plusieurs dizaines à centaines de mètres. Fermez les fenêtres de ce côté, rentrez le linge et cherchez l’arbre avec des jumelles, sans oublier les résidences voisines.' },
    { q: 'Peut-on pratiquer ses activités au bord du lac de Viry-Châtillon au printemps ?', a: 'Oui, en choisissant bien l’endroit où l’on se pose. Évitez de laisser vos affaires au pied d’un pin de janvier à mai, ou d’un chêne d’avril à juillet. Si un arbre porte un nid, prévenez les responsables du site et installez-vous plus loin, du côté d’où vient le vent.' },
    { q: 'À qui signaler un nid au parc de Piedefer ?', a: 'À la mairie de Viry-Châtillon. Décrivez l’arbre par rapport au canal ou à l’orangerie, et joignez une photo prise depuis l’allée. Ne franchissez pas une pelouse pour obtenir un meilleur cliché : l’emplacement exact est plus utile que la netteté.' },
    { q: 'J’habite Port-Aviation : quand contrôler les arbres de mon jardin ?', a: 'Deux fois par an. En décembre, regardez l’extrémité des branches de vos pins et de vos cèdres. À partir d’avril, examinez l’écorce de vos chênes. Si vous n’avez aucun de ces arbres, jetez un œil à ceux des parcelles voisines depuis une fenêtre d’étage.' },
    { q: 'Combien prenez-vous pour un nid de chenilles à Viry-Châtillon ?', a: 'Le tarif débute à **89 € TTC** pour un nid accessible, retrait et destruction compris. Il est de **149 € TTC** avec la perche télescopique. Pour une nacelle, une résidence ou un site d’entreprise, le devis est gratuit. Plus de détails : [tarif chenilles processionnaires](/tarifs/chenilles-processionnaires).' },
    { q: 'Le syndic doit-il faire traiter tous les arbres si un seul est touché ?', a: 'Pas forcément, mais il a intérêt à les faire tous contrôler. La femelle du pin choisit un arbre, pas une résidence, et les sujets voisins de la même essence sont exposés. Un contrôle complet permet de limiter le devis aux arbres réellement occupés.' },
    { q: 'Les Coteaux de l’Orge ou le Plateau : qui appeler si l’arbre est au pied de ma tour ?', a: 'Votre bailleur ou votre syndic, par écrit, en indiquant le numéro du bâtiment. Si une file de chenilles se trouve sur le passage, prévenez aussi le gardien pour qu’il écarte les enfants. Le gestionnaire peut ensuite nous transmettre vos photos.' },
    { q: 'Mon jardin longe la Morte Rivière : le sol humide protège-t-il des chenilles du pin ?', a: 'Non, il ne protège pas l’arbre. Les nids se forment en hauteur, quel que soit le sol. L’humidité peut seulement rendre certains endroits moins adaptés à l’enfouissement, puisque les chenilles cherchent une terre chaude et meuble. Contrôlez donc le pin lui-même.' },
    { q: 'L’IGN signale-t-il des pins à Viry-Châtillon ?', a: 'Sa BD Forêt ne recense pas de forêt de pins dans la commune. Elle ne dit rien des arbres isolés, qui sont trop petits pour y figurer. Pour ceux-là, le seul inventaire fiable est votre propre tour de jardin ou de résidence.' },
    { q: 'Un thuya ou un cyprès peut-il porter un nid de processionnaires ?', a: 'Ce ne sont pas les arbres recherchés. La processionnaire du pin choisit les pins, parfois les cèdres et plus rarement d’autres conifères, selon le ministère de l’Agriculture. Une toile dans une haie de thuyas a donc probablement une autre origine : montrez-la-nous en photo.' },
    { q: 'Faut-il annuler l’intervention s’il y a du vent ?', a: 'Un vent modéré n’empêche pas toujours de travailler, mais un vent fort disperse les poils et gêne la perche. Si la météo s’annonce mauvaise, prévenez-nous que le site est exposé, par exemple au bord de l’eau : nous choisirons le créneau avec vous.' },
    { q: 'Que risque-t-on si l’on respire ces poils ?', a: 'Une irritation, de la toux, une gêne respiratoire. Les personnes allergiques peuvent réagir plus fortement. En cas de difficulté à respirer ou de gonflement, appelez le **15** ou le **112**, ou le **114** par message si vous êtes sourd ou malentendant.' },
    { q: 'Ma peau démange depuis plusieurs jours : est-ce encore lié aux chenilles ?', a: 'C’est possible : l’ARS d’Auvergne-Rhône-Alpes mentionne des symptômes pouvant durer de 10 à 18 jours. Montrez l’éruption à un médecin et parlez-lui de l’arbre. Le centre antipoison répond aussi au **01 40 05 48 48**.' },
    { q: 'Comment transporter un chat ou un chien exposé jusqu’au vétérinaire ?', a: 'Avec des gants, dans une caisse ou sur une vieille serviette que vous laverez ensuite. Empêchez-le de se lécher et ne frottez pas sa gueule. Prévenez le cabinet par téléphone pendant que quelqu’un d’autre prépare l’animal.' },
    { q: 'Un collier autour du tronc suffit-il, sans retirer les nids ?', a: 'Il arrête les chenilles qui descendent, pas les poils qui s’envolent du nid. Nous le conseillons en complément du retrait, ou quand un nid est vraiment hors de portée. Il se pose avant les processions et doit rester en place pendant toute la descente.' },
    { q: 'Les pièges à phéromones attirent-ils davantage de papillons chez moi ?', a: 'Ils visent les mâles de la processionnaire du pin présents aux alentours, afin de réduire les accouplements. On les réserve aux jardins qui possèdent un pin ou un cèdre, ou dont les voisins immédiats en ont. Nous vous disons franchement si ce piège est utile dans votre cas.' },
    { q: 'Mon pin ne sera-t-il pas affaibli par le retrait des nids ?', a: 'Le retrait concerne des extrémités de branches, et l’arbre profite de la disparition des chenilles qui mangeaient ses aiguilles. Le ministère de l’Agriculture précise qu’un pin survit même à une défoliation totale. Aucun produit n’est pulvérisé pendant notre traitement.' },
    { q: 'Combien de chenilles contient un seul nid de pin ?', a: 'Une colonie compte en moyenne 200 individus à l’éclosion, selon le ministère de l’Agriculture. Sur le chêne, Wikipédia évoque des centaines de chenilles par nid. Un unique nid au-dessus d’un passage justifie donc une intervention.' },
    { q: 'Dans quelles villes voisines de Viry-Châtillon intervenez-vous ?', a: 'De l’autre côté de l’Orge, à [Savigny-sur-Orge](/chenilles-processionnaires/savigny-sur-orge), mais aussi à Juvisy-sur-Orge, Grigny, Morsang-sur-Orge et Draveil, sur la rive opposée de la Seine. Nous couvrons toute l’Île-de-France : si votre commune n’est pas citée, un simple message suffit pour vérifier.' },
    { q: 'Que faire en urgence si une file de chenilles se trouve à l’entrée de l’immeuble ?', a: 'Fermez cet accès, affichez un mot dans le hall et faites passer les résidents par une autre porte. Pour cette **urgence**, appelez ensuite le gestionnaire et nous, au 07 68 07 72 19, sept jours sur sept. Ne balayez pas les chenilles vers la pelouse.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_VIRY, IGN_BDFORET, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, WIKI_PIN, WIKI_CHENE, PARIS_CHENILLES, SENAT_DECRET],
  blocs: {
    essentiel: {
      titre: 'Viry-Châtillon et les chenilles processionnaires : sept repères avant d’agir',
      points: [
        '**Le vent** transporte les poils : regardez aussi les arbres qui ne sont pas les vôtres.',
        '**Le nid** dit l’espèce : boule au bout d’un rameau de pin, croûte sur un tronc de chêne.',
        '**Janvier à mai** pour les pins, **avril à juillet** pour les chênes : les mois à risque.',
        '**Résidence** : c’est le syndic ou le bailleur qui commande le traitement.',
        '**Prix** : à partir de 89 € TTC, 149 € TTC avec la perche, devis gratuit pour les ensembles d’arbres.',
        '**Méthode** : retrait et destruction des nids, colliers, pièges à phéromones, sans insecticide.',
        '**Garantie d’un an** et attestation possible pour les gestionnaires.',
      ],
    },
    barometre: 'Cette page s’appuie sur des documents publics : deux agences régionales de santé, Santé.fr, le ministère de l’Agriculture, la Ville de Paris, l’Insee et l’IGN, complétés par Wikipédia pour la géographie. Vous pouvez tout vérifier grâce aux liens en fin de page. Sur le danger des poils au fil des stades : [les processionnaires, cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Un vrai retrait vaut mieux qu’un long discours. Sur la vidéo de notre chantier de **Versailles**, le technicien travaille à la perche télescopique dans un pin, puis dans des cèdres, sans faire venir de nacelle. À Viry-Châtillon, vos photos nous diront si la même méthode convient.',
    methodes: {
      titre: 'Quel traitement contre les chenilles processionnaires à Viry-Châtillon, selon l’arbre et le lieu ?',
      intro: 'Un pin de pavillon, un alignement de résidence et un chêne au bord de l’eau ne demandent pas la même organisation. Voici ce que nous proposons dans chaque situation.',
      items: [
        { t: 'Pin de jardin : le retrait des nids en hiver', x: 'Le **traitement** se fait en une intervention lorsque tous les nids sont accessibles. Le technicien les détache, les détruit et contrôle le reste de la ramure depuis le sol.' },
        { t: 'Alignement ou groupe d’arbres : l’échenillage d’ensemble', x: 'Tous les sujets sont examinés, seuls les arbres occupés sont traités. Le devis les distingue, ce qui aide le gestionnaire à comprendre la dépense.' },
        { t: 'Chêne : l’élimination des nids sur l’écorce', x: 'Au printemps ou en été, la soie est détachée du bois avec soin. Le déroulement est décrit dans [retirer un nid de processionnaires du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).' },
        { t: 'Nid hors d’atteinte : l’écopiège', x: 'Un collier fermé autour du tronc guide les chenilles du pin vers un sac. Il évite la procession sur la pelouse, mais pas la chute de poils : on tient la zone à l’écart.' },
        { t: 'Site déjà touché : phéromones et nichoirs', x: 'Ces deux moyens se préparent après le traitement. Les phéromones visent les papillons mâles en été ; les nichoirs invitent les mésanges, consommatrices de chenilles.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de nous appeler pour un nid de chenilles à Viry-Châtillon',
      items: [
        { t: 'Nous regardons autour de l’arbre', x: 'Balcons, allées, sens du vent : la zone à protéger est définie avec vous.' },
        { t: 'Le prix est connu tôt', x: 'Une photo, un montant ou un devis gratuit, avant tout déplacement.' },
        { t: 'Le matériel suit la hauteur', x: 'Main, perche ou nacelle : nous proposons la solution la plus simple qui fonctionne.' },
        { t: 'La protection est complète', x: 'Combinaison, gants, masque et lunettes portés pendant tout le retrait.' },
        { t: 'Le gestionnaire a son document', x: 'Une attestation peut accompagner le traitement d’une résidence ou d’un site professionnel.' },
        { t: 'La garantie dure un an', x: 'Vous savez à qui vous adresser si un nid réapparaît.' },
      ],
    },
    attente: {
      titre: 'Un nid repéré à Viry-Châtillon ? Les bons gestes avant le traitement',
      faire: [
        'Repérer d’où vient le **vent** et fermer ce côté du logement.',
        'Signaler la zone aux **voisins de palier** et au gardien.',
        'Garder le chien en **laisse courte** près des arbres.',
        'Photographier l’**emplacement** avec un repère visible.',
        'Se **laver les mains** après être passé près de l’arbre.',
      ],
      eviter: [
        'S’installer **sous le vent** d’un chêne infesté.',
        'Ramasser un **nid tombé**, même sec.',
        'Lancer un **ballon** ou un bâton dans la branche.',
        'Laisser une **poussette** ouverte sous l’arbre.',
        'Se **frotter les yeux** en cas de picotement.',
      ],
      note: 'Pour un animal, les centres antipoison vétérinaires cités par l’ARS Île-de-France sont joignables au 02 40 68 77 40 et au 04 78 87 10 40, sept jours sur sept, de 8 h 30 à minuit. Ils ne remplacent pas la consultation si la langue gonfle.',
    },
    tarifsIntro: 'Le tarif dépend de l’arbre et de son accès : une allée carrossable au pied d’un pin ou une berge étroite n’appellent pas le même matériel. À Viry-Châtillon, envoyez une vue large et une photo du nid. Nous vous répondons avec un prix, ou avec un devis gratuit si plusieurs arbres sont concernés.',
    garantie: {
      titre: 'Notre garantie d’un an sur le traitement des chenilles à Viry-Châtillon',
      paras: [
        'Pendant **un an** après notre passage, vous pouvez nous recontacter si un nid réapparaît sur l’arbre traité. Une photo comparée à celle de départ permet de comprendre ce qui s’est passé : nid oublié en hauteur, ou nouvelle ponte arrivée pendant l’été.',
        'Cette seconde possibilité existe toujours. Les papillons du pin se dispersent jusqu’à cinq ou six kilomètres en terrain ouvert, selon Wikipédia, et une ville bordée d’un lac et d’un fleuve n’est pas fermée. La meilleure habitude reste un contrôle chaque hiver, même après un **traitement** réussi.',
      ],
    },
    pros: {
      titre: 'Résidences, entreprises et hôtels de Viry-Châtillon : protéger les occupants des chenilles processionnaires',
      intro: 'Du parc industriel du Président-Kennedy aux résidences du bord de Seine, un même arbre peut être côtoyé par des salariés, des clients et des riverains. Nous aidons le gestionnaire à décider quoi traiter et quand.',
      items: [
        { t: 'Syndics de copropriété', x: 'Un nid photographié par un résident, un contrôle des arbres de même essence, un devis à soumettre au conseil syndical.' },
        { t: 'Bailleurs', x: 'Des arbres regroupés par résidence et par saison : pins l’hiver, chênes au printemps. L’attestation est jointe au dossier.' },
        { t: 'Entreprises, bureaux et hôtels', x: 'Parkings, entrées et terrasses sont examinés avec le responsable du site. Prévoyez de fermer la zone au public pendant le traitement.' },
        { t: 'Foyers, Ehpad, gestionnaires d’écoles', x: 'Un jardin partagé par des personnes fragiles ou des enfants mérite un contrôle avant les premiers beaux jours, puis un second en avril si des chênes y poussent.' },
      ],
    },
    prevention: {
      titre: 'Limiter les chenilles processionnaires à Viry-Châtillon, année après année',
      items: [
        { t: 'Photographier l’arbre sous le même angle', x: 'Un cliché chaque hiver, au même endroit : la moindre boule nouvelle saute aux yeux.' },
        { t: 'Contrôler après une tempête', x: 'Une branche cassée peut faire tomber un nid. Regardez le sol avant de laisser sortir les enfants.' },
        { t: 'Équiper le tronc à temps', x: 'Le collier n’a d’intérêt que s’il est en place avant la première procession du pin.' },
        { t: 'Partager l’information', x: 'Dans une résidence, une affiche en janvier et une autre en avril suffisent pour rappeler les règles.' },
        { t: 'Varier les plantations', x: 'Un alignement composé d’une seule essence offre le même repas à toute une colonie. Pensez-y lors du prochain remplacement ; notre guide [prévention et traitement](/blog/chenilles-processionnaires-traitement-prevention) donne d’autres pistes.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles à Viry-Châtillon (91170) : intervention rapide, sept jours sur sept',
      paras: [
        'Certaines situations ne supportent pas l’attente : un nid tombé dans une aire de jeux, une file devant une porte, un chien qui bave après une promenade. Pour les personnes en détresse, faites le **15** ou le **112** ; pour l’animal, joignez votre vétérinaire. L’arbre passe après.',
        'Quand la zone est évacuée, contactez-nous au **07 68 07 72 19** ou sur WhatsApp. Un **exterminateur de chenilles processionnaires** se déplace rapidement, avec le matériel adapté à la hauteur indiquée. Précisez dans votre message **urgence**, le nom de la résidence ou de la rue, et si le site est très exposé au vent.',
      ],
    },
    mairieNote: 'La mairie de Viry-Châtillon reçoit les signalements pour les arbres des rues, des squares et des parcs communaux. Pour une berge, elle vous aidera à trouver le bon gestionnaire. Selon l’ARS Île-de-France, un dispositif national de signalement existe également.',
  },
}
export default fiche
