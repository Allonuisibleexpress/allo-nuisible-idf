// Mites à Jouy-le-Moutier (25/12/2026). Angle : les pionniers, une génération plus tard. On a surnommé ainsi les premiers habitants de la ville nouvelle ; la page suit une maison familiale, de l’emménagement au retour des petits-enfants, et ce que chaque âge laisse aux mites.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/jouy-le-moutier.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95323', 'Jouy-le-Moutier')
const INSEE = { label: 'Insee, comparateur de territoires, Jouy-le-Moutier (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95323' }
const WIKI = wiki('Jouy-le-Moutier', 'hameaux, ville nouvelle, maisons, transports')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'À Jouy-le-Moutier, on a surnommé « pionniers » les premiers arrivés de la ville nouvelle. Une génération a passé dans ces maisons, et chaque époque y a laissé quelque chose : une layette, un manteau, un paquet de semoule. Quand des mites sortent d’une de ces couches, nous cherchons laquelle, puis nous la traitons.',
  societe: {
    titre: 'Société de désinsectisation à Jouy-le-Moutier (95280) : des mites dans la maison d’une vie',
    paras: [
      'En 1975, Jouy-le-Moutier comptait **383 résidences principales**. L’Insee en dénombre **6 376** en 2023. Entre les deux, une ville est sortie des champs, avec ses pavillons, ses garages et ses chambres d’enfants. Le temps a passé, et une maison habitée longtemps finit par contenir plusieurs maisons à la fois : celle du bébé, celle de l’adolescent, celle du couple qui se retrouve seul. Les **mites** n’ont pas besoin de davantage.',
      'Deux insectes se partagent cet héritage. La **mite alimentaire** pond dans les provisions sèches : farine, noix, chocolat, croquettes. La **mite des vêtements** confie ses œufs à la laine, à la soie, au feutre ou à la plume. Notre **société de désinsectisation** commence donc par une question simple : ce qui est attaqué date-t-il de la semaine dernière ou d’il y a vingt ans ? La réponse envoie vers la cuisine ou vers l’armoire du fond.',
      'Nos techniciens titulaires du **Certibiocide** partent de **Saint-Maurice** et rejoignent les bords de l’Oise tous les jours, dimanche compris. Si c’est la charpente ou le jardin qui vous inquiète, nous avons aussi des pages sur la [dératisation à Jouy-le-Moutier](/deratisation/jouy-le-moutier) et sur la [destruction d’un nid de guêpes à Jouy-le-Moutier](/destruction-nid-guepes/jouy-le-moutier).',
    ],
  },
  chiffres: [
    { valeur: '63,6 %', texte: 'des résidences principales de Jouy-le-Moutier ont été achevées entre 1971 et 1990. Leurs cuisines, leurs placards et leurs moquettes ont eu le temps d’accumuler des oubliés.', source: INSEE },
    { valeur: '53,9 %', texte: 'des ménages jocassiens occupent leur logement depuis dix ans au moins : assez pour ne plus savoir ce que contient le carton du haut.', source: INSEE },
    { valeur: '50 jours', texte: 'c’est la durée typique du cycle d’une mite alimentaire, qui peut aller de 30 à 300 jours selon les conditions.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'c’est la longueur que peut atteindre la larve de la mite des vêtements, blanc crème. C’est elle qui mange la laine, le papillon adulte ne se nourrit pas.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Jouy-le-Moutier : du vieux village à la ville nouvelle, cinq maisons, cinq histoires',
    intro: 'La commune est passée de quelques hameaux à **17 854 habitants**. Une ferme en pierre et un pavillon de 1985 n’ont pas les mêmes recoins, et une mite des vêtements n’y trouve pas la même garde-robe.',
    zones: [
      {
        nom: 'Les quartiers de la ville nouvelle',
        texte: 'Allées plantées, écoles, pavillons : c’est ici que les **pionniers** ont posé leurs cartons. Un pavillon de cette époque peut avoir un cellier, un garage, des placards encastrés dans les chambres. Nous ouvrons d’abord ceux des pièces devenues libres. Un placard mural de chambre d’enfant peut garder des étagères percées de petits trous, et c’est là, autant que dans la laine, que l’embout de l’aspirateur doit passer.',
        photo: photoVille('jouy-le-moutier', 'vaux-labours.jpg', 'Le chemin des Vaux Labours à Jouy-le-Moutier, une allée entre un talus herbeux et de jeunes arbres, une école à l’arrière-plan', 'Le **chemin des Vaux Labours** : autour des allées de la ville nouvelle, les placards des chambres d’enfants sont à ouvrir en premier.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chemin_des_Vaux_labours_et_%C3%A9cole.jpg'),
      },
      {
        nom: 'La Grande-Rue et le vieux village',
        texte: 'Avant la ville nouvelle, il y avait ce village serré le long de l’**Oise**, aux jardins clos de murs. Dans une villa de meulière, plusieurs générations ont pu se succéder sous le même toit. Une malle de linge, un tapis de laine hérité avec les murs, une fourrure sous papier de soie : si vous en possédez, ce sont les premières pièces que nous examinons, avant même les vêtements de l’année.',
        photo: photoVille('jouy-le-moutier', 'grande-rue.jpg', 'Villa de meulière et de brique au toit débordant, derrière un portail vert, sur la Grande-Rue de Jouy-le-Moutier', 'Une villa de la **Grande-Rue** : le linge transmis avec la maison peut nourrir des larves de mites depuis longtemps.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Jouy-le-Moutier_(95),_Grande-rue_01.jpg'),
      },
      {
        nom: 'Jouy-la-Fontaine',
        texte: 'Le hameau a gardé son lavoir, ses pignons de pierre et ses portes de grange. Une grange aménagée en réserve fait un bon rangement et une mauvaise garde-robe : ce qui y attend n’est ni aéré ni regardé. Graines pour les oiseaux, sac de croquettes, fleurs séchées, vieille couverture posée sur un meuble : les deux espèces peuvent y vivre à quelques pas l’une de l’autre, chacune sur son menu.',
        photo: photoVille('jouy-le-moutier', 'rue-blanchards.jpg', 'Maisons de pierre à volets blancs et porte de grange rouge sous un auvent, à Jouy-la-Fontaine', 'Une grange de **Jouy-la-Fontaine** : graines d’un côté, couverture de laine de l’autre, deux menus pour deux mites.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Jouy-le-Moutier_(95),_rue_des_Blanchards.jpg'),
      },
      {
        nom: 'Vincourt et le bas du coteau',
        texte: 'Vincourt fut une halte de chemin de fer ; la voie est devenue une promenade. Les maisons proches ont pu être agrandies, cloisonnées, reliées à une ancienne dépendance. Ces ajouts créent des endroits sans fonction claire, un réduit sous l’escalier, un passage vers l’appentis. Nous demandons à les voir, car une larve de mite des vêtements prospère là où personne ne pose la main.',
        photo: photoVille('jouy-le-moutier', 'gare-cgb.jpg', 'L’ancienne gare de Vincourt à Jouy-le-Moutier, en meulière, avec sa halle accolée et ses volets clairs', 'L’**ancienne gare de Vincourt** : dans une maison agrandie au fil du temps, les réduits se visitent un par un.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Jouy-le-Moutier_(95),_ancienne_gare_CGB,_chemin_des_Miettes.jpg'),
      },
      {
        nom: 'Écancourt et la lisière de l’Hautil',
        texte: 'Du côté de l’Hautil, des bâtiments de ferme, des prés, puis le bois. Une maison d’ici peut loger un cheval, des poules ou un chien, et donc des réserves d’aliments en gros sacs. Peut-être aussi un nid vide sous une tuile : ses plumes nourrissent des larves de mites des vêtements. Avant de soupçonner la penderie du couple, nous levons les yeux vers le toit et nous ouvrons la remise.',
        photo: photoVille('jouy-le-moutier', 'ecancourt.jpg', 'Longue maison de moellons à volets verts sur la cour de la ferme d’Écancourt, à Jouy-le-Moutier', 'La **ferme d’Écancourt** : près des bois, aliments pour animaux et nids abandonnés entrent dans la recherche.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Jouy-le-Mo%C3%BBtier_(95),_ferme_d%27%C3%89cancourt_15.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Jouy-le-Moutier : reconnaître l’insecte avant de rouvrir l’album de famille',
    intro: 'Un papillon beige est vite accusé de tous les trous de la maison. Comparez-le à ces quatre images : elles suffisent à savoir si l’histoire commence dans la cuisine ou dans une armoire.',
    items: [
      {
        nom: 'La mite des provisions, posée',
        texte: 'Deux couleurs, une frontière nette : **gris clair** près de la tête, **cuivre** vers l’arrière. C’est la **pyrale des fruits secs**. Elle ne s’intéresse ni à vos pulls ni à vos rideaux. Une femelle laisse de 100 à 300 œufs près d’un aliment sec, et la suite se déroule sans elle.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : si elle vole dans votre cuisine jocassienne, laissez les armoires de côté et ouvrez les paquets.' },
      },
      {
        nom: 'La mite des provisions, retrouvée morte',
        texte: 'Sur un rebord de fenêtre, au fond d’une boîte à gâteaux, sous une grille de four. Un cadavre isolé ne dit pas quand la bête a vécu. Il dit en revanche où regarder : autour de lui, cherchez une toile fine, des grains agglutinés ou une **larve blanchâtre à rosée** qui s’éloigne de la nourriture en grimpant.',
        photo: { ...PH_PLODIA, legende: 'Un **papillon de cuisine mort** : l’espèce se lit encore sur l’aile, l’âge de l’infestation non.' },
      },
      {
        nom: 'La mite de l’armoire, dorée',
        texte: 'Quelques millimètres, de 7 à 10, une teinte de paille, aucune tache. Elle ne tourne pas autour des lampes : dérangée, elle file vers un pli. Ne vous fiez pas à sa discrétion, car chaque femelle dépose **40 à 50 œufs** et ses larves peuvent mettre jusqu’à deux ans à devenir adultes.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dans une chambre restée vide, elle peut passer longtemps inaperçue.' },
      },
      {
        nom: 'Ce qu’elle laisse sur la laine',
        texte: 'Une usure en plaques, un trou près d’une couture, des grains minuscules teintés comme l’étoffe, un étui de soie collé au revers. Sur une layette ou un gilet tricoté, l’accident fend le cœur ; il renseigne aussi. La présence de **soie** accuse la mite. Des peaux velues, sans soie, accusent plutôt l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Une **laine attaquée** : trous, fibres rasées et crottes de la couleur du tissu, à photographier avant tout lavage.' },
      },
    ],
  },
  local: {
    titre: 'Jouy-le-Moutier, trente ans dans les mêmes murs : ce que chaque âge laisse aux mites',
    paras: [
      '**L’âge des petits.** Boîtes de céréales, biscuits, lait en poudre, farine pour les gâteaux du mercredi : une cuisine de famille avance vite et stocke large. L’Insee compte 22,9 % de moins de 15 ans dans la commune. À cette période, le foyer probable est alimentaire. Un sachet glissé derrière les autres, un fond de chocolat à pâtisser, et la **mite alimentaire** a de quoi tenir plusieurs générations. La layette, elle, descend déjà dans un carton.',
      '**L’âge des grands.** Le manteau de l’an dernier est trop court, l’écharpe tricotée ne plaît plus, le chapeau de feutre a servi une fois. Rien n’est jeté, tout est poussé. L’université du Kentucky cite justement l’écharpe et le chapeau oubliés parmi les points de départ des mites des vêtements. Elle ajoute un détail utile : la **transpiration** attire les larves. Un pull rangé sale a donc plus à craindre qu’un pull lavé.',
      '**L’âge des chambres libres.** À Jouy-le-Moutier, **44,1 %** des résidences principales ont cinq pièces ou davantage. Quand un enfant s’en va, sa chambre peut devenir un bureau, un atelier de couture, un lieu où l’on dépose. Le lit reste, avec sa couette en plumes ; la descente de lit aussi. Personne n’y marche, personne n’y allume. Voilà pourquoi une infestation découverte dans la chambre des parents peut avoir commencé de l’autre côté du couloir.',
      '**L’âge des retours.** Des petits-enfants viennent dormir, on rouvre l’armoire, on sort la couverture. Ou bien l’on prépare une vente, et vingt cartons descendent du grenier d’un coup. Ce jour-là, les mites deviennent visibles alors qu’elles étaient là depuis des mois. Mieux vaut ne pas tout étaler dans le salon : ouvrez un carton à la fois, dehors ou dans le garage, et arrêtez-vous au premier fil de soie.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Jouy-le-Moutier (95280) : remonter le temps, puis traiter',
    etapes: [
      { t: 'Le récit et la photo', x: 'Racontez-nous la maison : depuis quand vous y vivez, quelles pièces ne servent plus, où vous avez vu l’insecte. Joignez une image sur WhatsApp. Nous nommons l’espèce et chiffrons : **dès 120 € TTC** pour une pièce, sur devis pour une maison entière. Les repères sont sur la page [tarif d’un traitement anti-mites](/tarifs/mites).' },
      { t: 'La remontée des couches', x: 'Sur place, le technicien va du plus récent au plus ancien. D’abord les courses et les vêtements portés, ensuite les réserves de l’année, enfin ce que l’on n’a pas ouvert depuis le dernier déménagement. Le foyer se reconnaît à la soie, aux larves vivantes et aux crottes, pas au papillon.' },
      { t: 'Le traitement de la bonne couche', x: 'Les fentes et les trous d’étagère sont aspirés, les supports solides passent à la **vapeur sèche**, les lainages délicats partent au **froid**. Si des larves se sont dispersées, un **insecticide professionnel** est déposé dans les interstices. Provisions, habits et literie n’en reçoivent pas.' },
      { t: 'La maison remise au présent', x: 'Avant de partir, nous laissons des **pièges à phéromones** comme témoins et une liste courte : quoi laver, quoi enfermer, quoi garder à l’œil. La garantie dure **un an** et permet un nouveau passage si besoin. Une attestation est rédigée sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Jouy-le-Moutier (95280) : cinq situations types d’une maison de famille',
    cas: [
      { t: 'La layette que l’on voulait offrir', x: 'Imaginons un carton de brassières en laine gardé pour une naissance. À l’ouverture, des trous et des fourreaux. Nous vérifions pièce par pièce ce qui peut être lavé à chaud ou placé au froid, nous écartons ce qui part en miettes, puis nous traitons l’armoire d’où vient le carton.' },
      { t: 'La chambre d’étudiant abandonnée en l’état', x: 'Situation type : une couette en plumes, un tapis bouclé et des paquets de nouilles entamés dans le même placard. Deux régimes, peut-être deux espèces. Le technicien les sépare avant toute chose, parce que l’on ne soigne pas une étagère de cuisine et une descente de lit avec le même geste.' },
      { t: 'Les croquettes du chien au garage', x: 'Des papillons apparaissent près de la porte de communication entre la cuisine et le garage. La cuisine est nette. Dans ce scénario, le sac d’aliment ouvert, posé contre le mur, sert de nurserie. Il sort de la maison, bien fermé ; le mur, le rayonnage et le plafond au-dessus sont ensuite traités.' },
      { t: 'Le tapis de la salle à manger, jamais retourné', x: 'Même place depuis l’emménagement, buffet par-dessus. Le centre est intact, la bordure se dégarnit. Les larves mangent là où aucun pied ne passe. Nous dégageons le meuble, aspirons les deux faces, puis choisissons entre vapeur et froid selon la fibre.' },
      { t: 'La maison que l’on vide pour la vendre', x: 'Trois greniers en un, des couvertures, un manteau de fourrure, des bocaux de haricots secs. Avant que tout parte chez les enfants, un contrôle s’impose : un carton infesté emporte les mites avec lui. Nous intervenons avant la répartition, pas après.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Jouy-le-Moutier : propriétaire de longue date, bailleur social ou syndic, qui règle ?',
    paras: [
      'Près de deux ménages jocassiens sur trois, **64,8 %** exactement, possèdent leur logement (Insee, 2023). Pour eux, la question se tranche vite : le traitement de leur cuisine ou de leur dressing leur revient. C’est aussi le cas d’un locataire dont les mites sont arrivées avec un achat ou un vieux lainage.',
      'Un quart des ménages environ, 24,3 %, loue un logement HLM vide. Si les papillons étaient là à l’entrée dans les lieux, le bailleur doit être averti par écrit : l’**article 6 de la loi du 6 juillet 1989** lui demande de délivrer un logement sans infestation de nuisibles. Service-public.fr rappelle la même exigence dans sa définition du logement décent. Des photos prises le jour de l’arrivée valent mieux qu’un long récit.',
      'Dans une copropriété, un local commun infesté regarde le **syndic**, et sa désinsectisation entre dans les charges récupérables auprès des occupants. Nous indiquons sur l’attestation l’espèce trouvée et l’endroit du foyer, ce qui aide à désigner le bon payeur. Le sujet est développé dans [nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Nous vivons à Jouy-le-Moutier depuis les débuts de la ville nouvelle : des mites peuvent-elles être là depuis des années ?', a: 'Oui, si quelque chose les nourrit sans interruption. Une couverture de laine dans une chambre inutilisée peut entretenir plusieurs générations de mites des vêtements, dont le cycle va d’un mois à deux ans. Côté cuisine, plus on compte de papillons, plus l’histoire est ancienne.' },
    { q: 'Combien faut-il prévoir pour un traitement anti-mites à Jouy-le-Moutier ?', a: '**120 € TTC** pour une pièce, cuisine ou penderie : c’est notre tarif de départ. Un pavillon entier, avec garage et combles, fait l’objet d’un devis gratuit établi sur photos. Tout est expliqué sur la page [prix du traitement des mites](/tarifs/mites).' },
    { q: 'Les chambres de nos enfants sont vides : laquelle contrôler d’abord ?', a: 'Celle qui réunit de la laine ou des plumes et le moins de passage. Soulevez le tapis, passez la main derrière les vêtements, regardez les cols. Un fourreau de soie ou des grains de la couleur du tissu suffisent à désigner la pièce.' },
    { q: 'Peut-on encore donner une layette en laine trouée par des mites ?', a: 'Pas avant d’avoir éliminé les larves. Un lavage à chaud, si l’étiquette l’accepte, ou deux semaines au moins de congélation entre −18 et −20 °C dans un sac étanche règlent la question pour la pièce concernée. Le meuble où elle attendait doit lui aussi être traité.' },
    { q: 'Notre pavillon a un garage attenant : les mites de la cuisine peuvent-elles en venir ?', a: 'Tout à fait. Les croquettes, les graines pour oiseaux et le stock de farine rangés là-bas conviennent à la mite alimentaire, qui entre ensuite par la porte de communication. Inspectez le garage avant de vider une deuxième fois les placards.' },
    { q: 'Une ferme d’Écancourt et un appartement se traitent-ils pareil ?', a: 'L’espèce est la même, pas l’étendue. En appartement, le foyer se trouve en général dans une seule pièce. Dans une ferme, il faut compter la remise, les combles, la sellerie et les réserves d’aliments. Le devis du traitement en tient compte, et nous le fixons avant de venir.' },
    { q: 'Le voisinage des bois de l’Hautil explique-t-il mes pulls troués ?', a: 'Le bois en lui-même, non. Un nid abandonné sous la toiture, oui, peut l’expliquer : les plumes nourrissent les larves, qui rejoignent ensuite les pièces. Nous regardons la charpente quand elle est accessible, et nous laissons en paix un nid encore habité.' },
    { q: 'Jouy-le-Moutier n’a pas de gare : vos techniciens viennent-ils quand même le soir ?', a: 'Bien sûr, ils se déplacent en véhicule depuis Saint-Maurice. Les soirées et les week-ends sont possibles sans supplément, et le véhicule peut être banalisé si vous le demandez.' },
    { q: 'Quelle différence entre le ver de la farine de mes placards et la larve de mon pull ?', a: 'Le menu et la cachette. La larve de la cuisine, blanchâtre ou rosée, mange du sec et file vers le plafond pour se transformer. Celle de l’armoire, blanc crème, reste sur sa laine dans un étui. Notre article sur [les deux mites comparées](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les montre côte à côte.' },
    { q: 'Faut-il vider toute la cuisine pour éliminer les mites alimentaires ?', a: 'Il faut tout ouvrir, ce qui n’oblige pas à tout perdre. Partent les paquets où l’on voit des fils, des grumeaux ou des larves. Restent les conserves, les bocaux à joint et ce qui est sain après examen. Un petit sac de graines douteux passe quatre jours à −18 °C.' },
    { q: 'Mon bébé a touché un paquet infesté : dois-je m’inquiéter ?', a: 'Les mites ne piquent pas et ne sont liées à aucune maladie connue. Lavez-lui les mains, retirez le paquet et ne donnez plus de cet aliment. Si une réaction apparaît, ou en cas de terrain allergique, votre médecin reste la bonne personne à appeler.' },
    { q: 'Les papillons reviennent chaque hiver, comment est-ce possible ?', a: 'Le chauffage efface les saisons. À environ 20 °C, la mite alimentaire devient adulte en décembre comme en juillet. Si elle reparaît tous les ans, un aliment reste en place d’une année sur l’autre : c’est lui qu’il faut débusquer.' },
    { q: 'Un parfum de cèdre protège-t-il l’armoire d’une maison de famille ?', a: 'L’université du Kentucky juge le cèdre rarement efficace. Un bloc parfumé ne tue pas des larves installées dans un col. Ce qui protège une armoire, c’est un linge propre, des housses closes et une porte que l’on ouvre régulièrement.' },
    { q: 'J’ai retrouvé des boules blanches au grenier avec les couvertures : que faire ?', a: 'Ne les replacez pas dans une armoire. Les anciennes boules pouvaient contenir du paradichlorobenzène, interdit comme biocide dans l’Union européenne depuis 2008. Laissez-les dans leur sac fermé, à l’écart du linge, et parlez-en au technicien.' },
    { q: 'La vapeur abîme-t-elle un tapis de laine ?', a: 'Cela dépend de la teinture et du tissage. Le technicien examine les deux avant de choisir. En cas de doute sur la teinture, le tapis passe au froid, dans un emballage étanche, au lieu de recevoir de la chaleur.' },
    { q: 'Mes habits de tous les jours risquent-ils d’être mangés ?', a: 'Peu. Ce que l’on porte et lave régulièrement est rarement atteint. Les larves préfèrent le costume d’une seule cérémonie, le manteau trop petit ou la couverture d’appoint. Commencez l’inspection par ce que vous n’avez pas touché depuis un an.' },
    { q: 'Combien de temps garder les pièges après le traitement ?', a: 'Le technicien vous donne une durée selon l’espèce et la saison. Ces pièges n’attrapent que des mâles : ils ne font pas le travail à notre place, ils servent de thermomètre. Des captures qui s’éteignent sont bon signe ; des captures qui remontent justifient un appel.' },
    { q: 'Puis-je rester chez moi pendant le traitement ?', a: 'Pour l’aspiration et la vapeur, oui. Si un insecticide est appliqué dans les fentes, le technicien indique la pièce à laisser libre et le moment du retour. Signalez-nous un nourrisson, une personne asthmatique, un oiseau ou un aquarium dès le premier échange.' },
    { q: 'Traitez-vous aussi les mites à Vauréal et dans l’agglomération ?', a: 'Oui, Vauréal touche Jouy-le-Moutier et a sa page : [mites à Vauréal](/mites/vaureal). Pour les autres communes, la page [notre traitement contre les mites](/services/mites) rassemble les secteurs couverts en Île-de-France.' },
    { q: 'Comment obtenir une réponse sans attendre une visite ?', a: 'Par une photo nette de l’insecte ou du trou, envoyée sur WhatsApp, ou au **07 68 07 72 19**. Ajoutez une vue de la pièce et l’âge approximatif de ce qui est abîmé. L’identification et le devis ne coûtent rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI,
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Jouy-le-Moutier (95280) : sept repères pour une maison de famille',
      points: [
        '**Datez ce qui est touché** : achat récent, la cuisine ; affaire ancienne, l’armoire.',
        '**Commencez par les pièces vides** : chambre d’enfant, bureau, chambre d’amis.',
        '**Une espèce, un traitement** : on ne confond pas la pyrale des fruits secs et la mite de la laine.',
        '**Tarif de départ : 120 € TTC** pour une pièce, devis gratuit au-delà ([voir les prix](/tarifs/mites)).',
        '**Rien sur les aliments, les habits ni les lits** : l’insecticide reste dans les fentes.',
        '**Un an de garantie**, avec un retour du technicien si besoin.',
        '**Urgence** possible sept jours sur sept, au même prix le dimanche.',
      ],
    },
    barometre: 'Les données sur la ville viennent de l’Insee et de Wikipédia, celles sur les insectes d’universités et d’encyclopédies citées plus bas. Deux lectures complètent cette page : [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous avez trouvé une bête et pas de papillon ? L’outil [identifier un nuisible](/identifier-nuisible) aide à écarter le charançon ou l’anthrène avant de nous contacter.',
    methodes: {
      titre: 'Élimination des mites à Jouy-le-Moutier : choisir la méthode selon l’âge de l’objet',
      intro: 'Un paquet acheté lundi se remplace. Un gilet tricoté par une grand-mère, non. Nous réglons la force du traitement sur ce que vous tenez à garder.',
      items: [
        { t: 'Trier par époque', x: 'On étale peu, on regarde bien : cette année, les années précédentes, avant l’emménagement. Chaque pile est jugée séparément, et les objets sains quittent la pièce avant que le nettoyage commence.' },
        { t: 'Aspirer les creux', x: 'Rainures de tiroir, perçages d’étagère, dessous de plinthe, lisière de moquette. Œufs, larves et cocons partent dans un sac que l’on sort du pavillon à la fin du passage, sans le laisser au garage.' },
        { t: 'Chauffer ce qui le supporte', x: 'La vapeur sèche convient à une tablette, à un sommier de bois, à un canapé solide. Elle agit pendant le passage et s’arrête là : aucun effet ne demeure sur le tissu, donc aucun coin ne doit être sauté.' },
        { t: 'Refroidir ce qui est fragile', x: 'Fourrure, soie, dentelle de laine, plume : il faut au moins deux semaines entre −18 et −20 °C, avec un sac étanche autour de l’objet. Le froid demande du calendrier, il épargne en échange les fibres anciennes.' },
        { t: 'Traiter les fentes, puis observer', x: 'Quand les larves ont quitté l’objet, un insecticide professionnel est posé en filet dans les joints. Les pièges à phéromones prennent la suite et montrent si des mâles circulent encore.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi les familles de Jouy-le-Moutier peuvent nous confier leurs mites',
      items: [
        { t: 'Nous écoutons l’histoire de la maison', x: 'Une date d’emménagement, un départ d’enfant, un héritage : ces détails raccourcissent la recherche.' },
        { t: 'Nous respectons ce qui a une valeur', x: 'Avant de jeter un lainage, nous vous disons ce qui peut être sauvé et par quel moyen.' },
        { t: 'Le tarif précède la visite', x: 'Vous connaissez le montant sur photo. Un samedi soir coûte autant qu’un mardi matin.' },
        { t: 'Des techniciens formés', x: 'Le Certibiocide encadre l’usage professionnel des biocides, et chacun des nôtres en est titulaire.' },
        { t: 'Une recherche jusqu’au fond de la maison', x: 'Combles, remise, cellier, réduit : nous n’arrêtons pas l’enquête à la porte de la chambre.' },
        { t: 'Un papier qui sert', x: 'Attestation pour un bailleur, un acquéreur ou un syndic, avec l’espèce et les pièces traitées.' },
      ],
    },
    attente: {
      titre: 'Des mites ce soir à Jouy-le-Moutier : que faire avant notre passage',
      faire: [
        'Fermer la porte de la **pièce suspecte** et la garder comme elle est.',
        'Prendre en photo le **papillon**, puis l’objet ou le paquet le plus abîmé.',
        'Mettre chaque lainage troué dans **son propre sac** fermé.',
        'Vérifier le **cellier** et le garage avec une lampe.',
        'Relever la **date d’achat** des paquets où vous voyez des fils.',
      ],
      eviter: [
        'Ouvrir vingt cartons dans le **salon** le même après-midi.',
        'Envoyer un sac d’affaires de bébé à un **proche** sans l’avoir contrôlé.',
        'Pulvériser un aérosol sur une **couette** ou une peluche.',
        'Reposer la réserve de farine sur une étagère **seulement essuyée**.',
        'Compter sur un **sachet parfumé** pour finir le travail.',
      ],
      note: 'Des trous, des peaux velues, pas un fil de soie ? Lisez d’abord [comment vivent les anthrènes et comment on les traite](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Jouy-le-Moutier, la surface ne fait pas tout : ce qui pèse sur le devis, c’est le nombre de pièces où l’insecte s’est installé et la fragilité de ce qu’elles contiennent. Vous recevez le montant avant de vous engager.',
    garantie: {
      titre: 'Garantie d’un an contre les mites à Jouy-le-Moutier : douze mois pour rouvrir les armoires',
      paras: [
        'Un an, c’est le temps de voir passer toutes les saisons d’une maison : les gâteaux d’hiver, le changement de garde-robe, les vacances, la rentrée. Pendant ces douze mois, une larve vivante ou une série de captures nous fait revenir, si besoin, pour reprendre la recherche là où elle s’est arrêtée.',
        'Ne vous alarmez pas d’un papillon solitaire peu après le traitement : un cocon formé auparavant a pu s’ouvrir. Photographiez-le et dites-nous où il se trouvait. C’est la répétition qui compte, dans la même pièce ou dans une autre, et elle nous indique vers quelle couche de la maison retourner.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels de Jouy-le-Moutier : écoles, commerces, associations',
      intro: 'Une ville qui a grandi avec ses enfants a des cantines, des accueils, des vestiaires. Le devis se fait sur visite ou sur photos, le traitement se cale en dehors de la présence du public.',
      items: [
        { t: 'Restauration collective et commerces de bouche', x: 'Farines, légumes secs, fruits secs : nous contrôlons la réserve sac par sac et traitons les murs et les rayonnages. Le règlement (CE) n° 852/2004 attend des exploitants une vraie maîtrise des nuisibles.' },
        { t: 'Accueils de jeunes enfants', x: 'Tapis d’éveil, coussins, déguisements : la vapeur sèche ou le froid passent en premier dans ces lieux, avant d’envisager autre chose.' },
        { t: 'Troupes, chorales et associations', x: 'Costumes de feutre et de laine gardés d’un spectacle à l’autre : un examen des malles évite de découvrir les trous la veille de la représentation.' },
        { t: 'Hébergeurs et loueurs de meublés', x: 'Plaids, tapis et couettes en plumes sont vérifiés entre deux locations, avec une [attestation pour les professionnels](/professionnels) si le client la réclame.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : cinq rendez-vous pour une maison jocassienne sans mites',
      items: [
        { t: 'À chaque retour de courses', x: 'Farine, semoule, noix et chocolat passent du sachet au bocal à joint. Le contenant fermé protège le reste de l’étagère si l’un des paquets était déjà touché.' },
        { t: 'À chaque fin de saison', x: 'Lavage ou nettoyage à sec, séchage complet, puis housse fermée. Un lainage qui a été porté ne remonte jamais tel quel.' },
        { t: 'À chaque départ d’un enfant', x: 'On décide tout de suite : ce qui part avec lui, ce qui se donne propre, ce qui reste sous housse. Une chambre n’est pas un entrepôt.' },
        { t: 'À chaque grand ménage', x: 'Les meubles avancent, l’aspirateur suit le bord et l’envers des tapis, y compris dans les pièces où l’on ne dort plus.' },
        { t: 'À chaque hiver', x: 'Un tour dans les combles pour repérer un nid vide, un tour au garage pour jeter les fonds de sacs. Dix minutes qui évitent une longue recherche.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Jouy-le-Moutier (95280) : quand la maison doit être prête',
      paras: [
        'Un baptême samedi, un acquéreur qui visite, une chambre à préparer pour un nourrisson : certaines dates n’attendent pas. Signalez l’**urgence** dès le premier message et nous organisons le traitement en conséquence, soir et week-end compris, au tarif habituel.',
        'Le numéro est le **07 68 07 72 19**, avec WhatsApp pour les photos. Un **exterminateur de mites** vous répond, vous dit quelle pièce fermer et ce qu’il ne faut surtout pas secouer, puis fixe avec vous le rendez-vous à Jouy-le-Moutier.',
      ],
    },
    mairieNote: 'Pour des mites dans un pavillon ou un appartement, inutile de solliciter la **mairie** de Jouy-le-Moutier : l’intérieur d’un logement regarde son occupant, son bailleur ou son **syndic**. La commune peut en revanche être saisie d’un logement qui se dégrade au point de menacer la santé de ceux qui y vivent.',
  },
}

export default fiche
