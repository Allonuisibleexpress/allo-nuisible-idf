// Mites à Saint-Gratien (25/12/2026). Angle : décor ou protection ? La place Gambetta a son cèdre du Liban, entouré d’une légende. Dans une armoire, le bois de cèdre rassure et protège rarement : pour chaque objet, chaque geste, chaque pièce, on se demande s’il décore ou s’il protège.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-gratien.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95555', 'Saint-Gratien')
const INSEE = { label: 'Insee, comparateur de territoires, Saint-Gratien (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95555' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le grand cèdre de la place Gambetta fait la fierté de Saint-Gratien. Une planchette du même bois dans votre armoire, elle, n’arrêtera sans doute pas une mite : l’université du Kentucky la juge rarement efficace. Entre ce qui décore un placard et ce qui le protège, la différence se paie en pulls et en farine. Nous vous aidons à la faire, puis vient le traitement.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Gratien (95210) : ce qui rassure face aux mites, et ce qui agit',
    paras: [
      'Une jolie boîte en carton, un sachet qui sent la lavande, un papillon écrasé d’un coup de torchon : tout cela donne l’impression d’avoir repris la main. Pendant ce temps, une larve de **mite alimentaire** poursuit son repas dans la semoule, une larve de **mite des vêtements** le sien sous un col. Le rôle d’une **société de désinsectisation** est de remplacer l’impression par un résultat : nommer l’espèce, trouver ce qu’elle mange, l’en priver, puis conduire le traitement jusque dans ses cachettes.',
      'La question se pose avec force dans une ville aussi dense. Saint-Gratien rassemble **21 336 habitants** sur **2,72 km²** (Insee), soit plus de 7 800 au kilomètre carré, et **74,6 %** de ses logements sont des appartements. Entre deux cuisines, il n’y a parfois qu’une cloison ou une gaine. Un placard protégé pour de bon rend service à toute la cage d’escalier ; un placard seulement parfumé n’aide personne.',
      'Nos techniciens **Certibiocide** rejoignent la ville depuis **Saint-Maurice** par l’A86, sept jours sur sept, soirées comprises. Ils font aussi le tri entre les nuisibles : pour des rongeurs dans une cave ou un local à poubelles, consultez [dératisation à Saint-Gratien](/deratisation/saint-gratien) ; pour des piqûres alignées au réveil, voyez [punaises de lit à Saint-Gratien](/punaises-de-lit/saint-gratien).',
    ],
  },
  chiffres: [
    { valeur: '74,6 %', texte: 'des logements gratiennois sont des appartements (Insee, 2023) : une mite alimentaire y trouve une autre cuisine à quelques mètres.', source: INSEE },
    { valeur: '38,2 %', texte: 'des ménages se composent d’une seule personne. Un paquet familial y reste ouvert longtemps, dans un placard qui paraît pourtant bien rangé.', source: INSEE },
    { valeur: '14 jours', texte: 'au moins de congélation, entre −18 et −20 °C, pour un textile emballé : un froid qui protège, à la différence d’un parfum.', source: EH_FROID },
    { valeur: '100 à 300 œufs', texte: 'par femelle de mite alimentaire. Écraser le papillon ne sert à rien si la ponte a déjà eu lieu.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Saint-Gratien : cinq décors, cinq vraies protections',
    intro: 'Tours du centre, cité du sud, pavillons du nord, ancien parc loti : la façade ne dit rien de ce qui se passe dans le placard. Voici ce que nous regardons derrière.',
    zones: [
      {
        nom: 'Le forum et ses tours des années 1970',
        texte: 'Au centre, des **immeubles de grande hauteur** entourent la place que l’on appelle le **forum**. Les cuisines y sont empilées et le chauffage régulier, ce qui convient à la mite alimentaire toute l’année. Le décor trompeur, ici, c’est le meuble intégré : belle façade, intérieur percé de trous de réglage où une larve se loge. La protection, c’est un joint propre, une denrée enfermée, et un traitement qui n’oublie pas le vide au-dessus des caissons.',
        photo: photoVille('saint-gratien', 'vue-generale.jpg', 'Tours et arbres de Saint-Gratien vus de loin', 'Les **tours de Saint-Gratien** : dans une cuisine intégrée, les trous de réglage des étagères peuvent abriter des cocons de mites.', 'Clicsouris', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Gratien_-_Vue_generale_01.jpg'),
      },
      {
        nom: 'La gare de 1908 et les Raguenets, au sud des voies',
        texte: 'La gare en meulière date de **1908** ; au-delà des rails s’étend le grand ensemble des **Raguenets**. Les logements y sont proches, les paliers partagés. Si des papillons entrent alors que tout est déjà en bocal chez vous, le bocal fait son travail, mais il ne peut rien pour l’appartement voisin. Prévenez le bailleur. Notre attestation décrit ce qui a été contrôlé et permet de proposer un examen aux logements contigus.',
        photo: photoVille('saint-gratien', 'gare-meuliere.jpg', 'Gare de Saint-Gratien en meulière et brique, pignons décorés et portes rouges', 'La **gare de Saint-Gratien**, sur le RER C : de l’autre côté des voies, les cuisines voisines partagent parfois leurs mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Saint_Gratien_-_Saint-Gratien_(FR95)_-_2024-10-26_-_1.jpg'),
      },
      {
        nom: 'Le bassin de l’Ouest et les pavillons du nord',
        texte: 'Creusé pour compenser la perte du grand lac, le **bassin de l’Ouest** donne au nord de la ville un air de villégiature. Les **pavillons** alentour peuvent disposer d’un garage, d’un abri, d’un grenier. On y range parfois des graines dans un joli seau en zinc. Le seau décore, son couvercle posé de travers ne protège rien. Nous vérifions ces contenants un par un avant de conclure que la cuisine est seule en cause.',
        photo: photoVille('saint-gratien', 'bassin-ouest.jpg', 'Eau calme et grands arbres du bassin de l’Ouest à Saint-Gratien', 'Le **bassin de l’Ouest** : dans un pavillon proche de l’eau, un seau de graines mal couvert peut entretenir des mites alimentaires.', 'Helena Bourdelle', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bassin_de_l%27Ouest_%C3%A0_Saint-Gratien_(95).JPG'),
      },
      {
        nom: 'Le Parc, un domaine devenu quartier',
        texte: 'Bâti en **1806**, le château blanc a été déclaré insalubre en 1967, puis réhabilité et vendu en **appartements** ; son domaine, loti au début du vingtième siècle, est devenu un quartier résidentiel. L’histoire vaut avertissement : une belle façade peut couvrir un intérieur abîmé. Un manteau aussi. Sur un cintre, il paraît intact ; retourné, il montre des larves sous le revers. Dans ces logements, nous examinons les textiles à l’envers.',
        photo: photoVille('saint-gratien', 'chateau-xixe.jpg', 'Château blanc de 1806 à Saint-Gratien, derrière une grille et des arbres', 'Le **château de 1806**, partagé en appartements : comme une façade, un manteau se juge aussi du côté que l’on ne voit pas.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Princesse_Mathilde_-_Saint-Gratien_(FR95)_-_2024-10-26_-_1.jpg'),
      },
      {
        nom: 'La place Gambetta et son cèdre',
        texte: 'Une légende locale veut que le **cèdre du Liban** de la place ait été planté vers 1710 sur ordre du roi. Une autre croyance prête à son bois le pouvoir de chasser les mites. La légende est charmante, la croyance coûte des lainages. Dans les maisons et les petits immeubles du centre, si vous possédez un coffre ou une penderie en cèdre, ouvrez-les comme n’importe quel autre meuble : sans confiance excessive.',
        photo: photoVille('saint-gratien', 'mairie-cedre.jpg', 'Hôtel de ville de Saint-Gratien vu entre les arbres de la place Gambetta', 'La **place Gambetta**, connue pour son cèdre : le bois du même nom, dans une armoire, est rarement efficace contre les mites.', 'Daniel Villafruela', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint_Gratien-Mairie-20120917.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Saint-Gratien : ne vous fiez pas à la première impression',
    intro: 'Un papillon beige ressemble à un autre papillon beige. Deux détails suffisent à les séparer : la répartition des couleurs et l’attitude face à la lumière. En cas d’hésitation, votre photo reçue par WhatsApp est examinée gratuitement.',
    items: [
      {
        nom: 'L’élégante de la cuisine',
        texte: 'De près, elle est presque jolie. Le haut de ses ailes est d’un **gris perle**, le bas d’un **cuivre** marqué. La **mite alimentaire**, ou pyrale des fruits secs, s’invite près des noix, du cacao, de la semoule et des croquettes. Elle vole sans se cacher, ce qui la fait repérer la première, alors que ses larves restent invisibles dans les paquets.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire**, grise et cuivrée : une apparence soignée, et des larves dans la farine.' },
      },
      {
        nom: 'La même, au fond d’un bocal décoratif',
        texte: 'Des lentilles et des haricots exposés dans un verre à couvercle de liège, c’est ravissant, et c’est un repas. Une mite **morte** au milieu des graines, des grumeaux, un voile léger contre la paroi : la réserve est perdue. Les ailes gardent leur **double teinte**, ce qui permet de confirmer l’espèce même longtemps après.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sans vie** : retrouvée dans des légumes secs exposés, elle condamne le contenu du récipient.' },
      },
      {
        nom: 'La discrète de la garde-robe',
        texte: 'Elle est entièrement **dorée**, longue de **7 à 10 mm**, et déteste être vue. La **mite des vêtements** file au ras du tissu quand la porte s’ouvre. Vous pouvez posséder une armoire superbe et ne jamais remarquer sa présence. Ses larves se développent en **un mois à deux ans**.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un or uni, une fuite rapide dès que la lumière entre dans l’armoire.' },
      },
      {
        nom: 'Le dégât caché sous le revers',
        texte: 'De face, rien. Au dos du col, dans l’ourlet, sous une poche : une fibre rasée, des **tubes de soie**, des **grains** teintés comme l’étoffe. Les larves évitent ce qui est exposé. Si vous découvrez plutôt des mues à poils raides, regardez du côté de l’anthrène, un coléoptère qui partage le même menu.',
        photo: { ...PH_DEGATS, legende: 'L’**envers d’un lainage** attaqué : les larves de mites travaillent là où le regard ne va pas.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un placard gratiennois bien rangé peut quand même avoir des mites',
    paras: [
      'L’ordre n’est pas une protection. Des paquets alignés par taille, étiquettes tournées vers l’avant, restent des paquets mal fermés. La **mite alimentaire** ne juge pas l’alignement, elle cherche une ouverture. À l’inverse, une étagère en désordre où chaque denrée est enfermée dans du verre à joint ne craint pas grand-chose. Le critère, c’est le **couvercle**.',
      'L’odeur n’en est pas une non plus. On associe la fraîcheur à la propreté, et la propreté à l’absence d’insectes. Or une larve de mite des vêtements s’installe sur un pull rangé après avoir été porté, parce que la **transpiration** l’attire, et un parfum posé à côté n’efface pas cette trace. Un lavage, si. Un nettoyage à sec aussi, pour les pièces qui craignent l’eau.',
      'La **décoration** joue même contre vous. Bouquets d’épis, fleurs séchées, coupe de noix : l’université du Kentucky signale les décorations végétales parmi les foyers possibles de la mite alimentaire. Dans un salon, un tapis de laine glissé sous un canapé, bord caché, attend son tour. Ce qui embellit la pièce mérite d’être soulevé, retourné, examiné à la lampe.',
      'Quant à la **saison**, elle n’est qu’un décor de plus. Dans un appartement chauffé, une température d’environ 20 °C suffit à faire éclore des papillons de cuisine en février. Dans une ville où plus des deux tiers des résidences principales datent des années **1946 à 1990**, le confort des immeubles convient aux habitants, et par ricochet à leurs mites.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Saint-Gratien (95210) : quatre étapes, aucune pour la forme',
    etapes: [
      { t: 'Voir ce qu’il y a, vraiment', x: 'Vos photos nous permettent d’identifier l’espèce et de vous répondre sur le prix : **dès 120 € TTC** pour une pièce, cuisine ou penderie, et un devis gratuit pour davantage ([nos tarifs contre les mites](/tarifs/mites)). Aucun rendez-vous n’est pris sans que vous connaissiez la somme.' },
      { t: 'Passer derrière la façade', x: 'Tiroirs sortis, plinthes de cuisine déposées, manteaux retournés, tapis relevés : la visite se fait du côté caché. Nous interrogeons aussi les objets de décoration, les réserves d’animaux et la cave. Chaque élément touché est montré avant d’être écarté.' },
      { t: 'Agir sur les larves', x: 'D’abord l’**aspirateur**, avec un embout étroit pour les trous et les rainures. Ensuite la **vapeur sèche**, sur les surfaces et les tissus qui l’acceptent. Le **froid** pour les pièces délicates. Et, si l’étendue l’exige, un **insecticide** déposé dans les fentes, jamais dans une denrée, sur un vêtement ou dans un lit.' },
      { t: 'Vérifier au lieu d’espérer', x: 'Les **pièges à phéromones** donnent un chiffre, celui des mâles encore en vol. S’il ne baisse pas, notre **garantie d’un an** prend le relais et nous repassons si besoin. Vous recevez des consignes adaptées à vos meubles, et une attestation pour un tiers.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Saint-Gratien (95210) : cinq apparences trompeuses',
    cas: [
      { t: 'Le coffre en cèdre plein de trous', x: 'Situation type : un coffre ancien, parfumé, réputé sûr, et trois pulls percés à l’intérieur. Le bois n’a rien empêché, car les lainages y sont entrés déjà porteurs d’œufs. Les pulls partent au lavage ou au froid, le coffre est aspiré et chauffé à la vapeur dans ses angles, puis il reprend du service avec des housses fermées.' },
      { t: 'L’étagère de bocaux du magazine', x: 'Imaginons des pâtes, des graines et de la farine présentées dans de beaux bocaux, dont deux ferment mal. Les larves passent sous le liège et tissent. Nous vidons ceux qui sont atteints, contrôlons les autres, assainissons l’étagère et son mur. Les récipients restent, avec de vrais joints.' },
      { t: 'La tour où chacun croit être seul', x: 'Supposons quatre appartements superposés près du forum, tous visités par des papillons, et personne qui en parle. Le premier qui appelle découvre qu’un tri chez lui ne suffit pas. Notre **exterminateur** décrit ses constatations par écrit ; le syndic peut alors proposer un contrôle aux autres occupants et caler un traitement cohérent.' },
      { t: 'Le canapé neuf sur le vieux tapis', x: 'Le salon a été refait, sauf ce que l’on ne voit pas : un tapis de laine, conservé dessous. Un an plus tard, ses bords s’effritent. Dans ce scénario, on aspire les deux faces, on tente la vapeur sèche ou le froid, puis le traitement se poursuit le long de la plinthe. Si la trame a cédé, mieux vaut l’entendre franchement.' },
      { t: 'La chambre d’hôtel irréprochable', x: 'La commune compte **deux hôtels et 148 chambres** (Insee). Prenons, à titre d’exemple, une chambre au ménage impeccable où une couverture de laine se troue. Le ménage quotidien ne va pas jusqu’au fond du placard à plaids. Nous examinons la lingerie, isolons le lot et traitons la pièce entre deux séjours, sur devis.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Saint-Gratien : derrière la question « qui paie ? », celle de l’origine',
    paras: [
      'Un propriétaire peut croire à une négligence, un locataire à un vice du logement. Seule l’**origine** les départage. Des larves dans un paquet que vous avez acheté, des trous dans un tapis qui vous appartient : la facture est pour vous. **46,3 %** des ménages de la ville sont locataires, et ce cas ordinaire les concerne comme les autres.',
      'À l’inverse, une cuisine qui semblait nette le jour des clés et qui libère des papillons la semaine suivante met en cause l’état du bien. La loi du 6 juillet 1989 prévoit, à l’article 6, que le logement loué soit remis sans espèces nuisibles ni parasites. Un logement décent, précise service-public.fr, n’est pas infesté. Photographiez les cocons sous les tablettes et adressez vos images au bailleur, par écrit.',
      'Dans les grands immeubles, une partie du problème échappe aux deux. Gaine technique, cave commune, local fermé : le **syndic** ou le bailleur social en a la charge. La désinsectisation de ces espaces peut entrer dans les charges récupérables. Le partage des frais est expliqué pas à pas dans [notre guide sur la location et la copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget pour l’élimination des mites à Saint-Gratien ?', a: 'Il démarre à **120 € TTC** pour une pièce, sans majoration le soir ni le dimanche. Si la cuisine, les chambres et la cave sont touchées ensemble, un devis gratuit regroupe le tout ([détail des tarifs](/tarifs/mites)).' },
    { q: 'Le bois de cèdre protège-t-il mes pulls des mites ?', a: 'Ne comptez pas dessus. L’université du Kentucky estime qu’il est **rarement efficace**. Un coffre en cèdre reste un beau meuble, à condition d’y ranger des vêtements propres, secs et enfermés dans une housse. Si des larves y sont déjà, il faut le vider et le traiter comme un autre.' },
    { q: 'J’habite une tour du forum : les mites montent-elles d’un étage à l’autre ?', a: 'La mite alimentaire vole, et une fenêtre, une porte ou une gaine lui suffisent. Rien n’indique pour autant que la vôtre vient d’en bas. Contrôlez d’abord votre cuisine, décorations et croquettes comprises. Si elle est nette, parlez-en au gardien ou au syndic.' },
    { q: 'Mon logement des Raguenets appartient à un bailleur social : que faire en premier ?', a: 'Signalez les papillons par écrit, avec une photo et la date. Triez vos denrées pendant ce temps, sans attendre la réponse. Si la source est chez vous, le traitement vous revient en principe ; si elle se trouve ailleurs, votre courrier est le point de départ de la démarche.' },
    { q: 'Je vis seul près du forum et je cuisine rarement : mes farines sont-elles à surveiller ?', a: 'Oui, plus que celles d’une famille qui les termine en quinze jours. Un paquet ouvert depuis des mois offre du temps, et la mite alimentaire n’en demande pas davantage. Achetez petit, transvasez à l’ouverture, jetez ce que vous ne reconnaissez plus.' },
    { q: 'Mon pavillon est au bord du lac : l’humidité attire-t-elle les mites ?', a: 'Ce n’est pas ce qu’elles cherchent. Il leur faut une denrée sèche pour l’une, une fibre animale pour l’autre. Regardez plutôt du côté du garage, de l’abri et du grenier, où attendent peut-être des graines, un plaid ou un nid abandonné.' },
    { q: 'J’ai acheté un appartement dans un immeuble ancien du Parc : que contrôler avant de m’installer ?', a: 'Les placards d’origine, les moquettes laissées en place et les meubles compris dans la vente. Passez une lampe rasante le long des tablettes, soulevez un coin de moquette. Un traitement réalisé dans des pièces vides est plus simple que le même traitement au milieu des cartons.' },
    { q: 'Quels petits travaux de rangement protègent vraiment une cuisine ?', a: 'Trois gestes comptent : enfermer chaque denrée dans un contenant rigide à joint, aspirer les perçages des étagères, retirer les végétaux séchés. Le papier adhésif, les parfums et les paniers en osier relèvent de la décoration.' },
    { q: 'Comment savoir si mon bocal est vraiment fermé ?', a: 'Un joint souple en bon état et un couvercle qui résiste à l’ouverture sont de bons signes. Un bouchon de liège, un couvercle posé ou une pince à linge ne le sont pas. Regardez aussi l’intérieur de temps en temps : un fil au bord du verre doit vous alerter.' },
    { q: 'Les mites sortent-elles des sacs de croquettes ?', a: 'Elles le peuvent. L’université du Kentucky range l’alimentation animale parmi les produits infestés. Gardez les croquettes dans un bac étanche plutôt que dans leur sac roulé, et contrôlez le fond du bac avant chaque remplissage.' },
    { q: 'Ma couronne de blé séché a deux ans : dois-je m’en méfier ?', a: 'Oui. Les épis contiennent des grains, donc un repas. Examinez-la au-dessus d’une feuille blanche : poudre, soie ou petits vers la condamnent. Si elle est indemne et que vous y tenez, gardez-la dans une boîte à couvercle plutôt qu’à l’air libre.' },
    { q: 'Que valent les aérosols antimites du commerce ?', a: 'Ils touchent ce qui vole et manquent ce qui mange. Les larves sont protégées dans un paquet, un pli ou une fente. Vaporiser près des aliments ou sur la literie est de surcroît à proscrire. Mieux vaut chercher la source et nous demander un avis sur photo.' },
    { q: 'Des larves blanches se promènent sur le mur de la cuisine : que cherchent-elles ?', a: 'Un coin tranquille pour se transformer. Une larve de mite alimentaire qui a fini de grandir abandonne sa nourriture et monte vers la jonction du mur et du plafond. Aspirez-la, puis descendez du regard : le paquet responsable est en dessous ou tout près.' },
    { q: 'Mon manteau semble intact, mais une mite en est sortie : que faire ?', a: 'Retournez-le. Inspectez le dessous du col, les poches, l’ourlet et la doublure. Même sans trou visible, faites-le nettoyer selon son étiquette, puis isolez-le. Un seul papillon peut avoir pondu **quarante à cinquante œufs** sur cette étoffe ou sur celle d’à côté.' },
    { q: 'Est-il utile de repasser les vêtements ?', a: 'Notre conseil porte sur des moyens mieux établis : lavage à chaud, sèche-linge, nettoyage à sec, ou congélation prolongée. Choisissez d’après l’étiquette. Le repassage reste un geste d’entretien, il ne remplace aucune de ces solutions.' },
    { q: 'Une mite des vêtements peut-elle provoquer des allergies ?', a: 'C’est possible chez certaines personnes, d’après Wikipédia. Elle ne pique pas, et on ne lui attribue pas de transmission de maladie. Si une gêne persiste, consultez un médecin et signalez-lui l’infestation. Nous pouvons, de notre côté, privilégier l’aspiration et la vapeur.' },
    { q: 'Pourquoi utiliser des pièges si vous dites qu’ils n’éliminent rien ?', a: 'Parce qu’ils mesurent. Ils n’attrapent que des **mâles**, les femelles et les larves leur échappent. Mais le nombre de prises, relevé après un traitement, nous apprend si l’activité s’éteint. Sans cet indicateur, on se fierait à une impression.' },
    { q: 'Dois-je quitter l’appartement pendant l’intervention ?', a: 'Vous pouvez rester chez vous, hors de la pièce traitée. Pour une aspiration et de la vapeur, la gêne est courte. Si un produit est posé dans des fentes, nous vous donnons un délai avant de réutiliser la pièce. Prévenez-nous si un bébé ou une personne fragile vit avec vous.' },
    { q: 'Vous déplacez-vous pour des mites dans les villes qui touchent Saint-Gratien ?', a: 'Oui : [Argenteuil](/mites/argenteuil), [Sannois](/mites/sannois), [Ermont](/mites/ermont), [Eaubonne](/mites/eaubonne), [Soisy-sous-Montmorency](/mites/soisy-sous-montmorency) et [Épinay-sur-Seine](/mites/epinay-sur-seine). La page [mites en Île-de-France](/services/mites) présente le service complet.' },
    { q: 'Comment obtenir un avis avant de jeter mes affaires ?', a: 'Envoyez trois photos : l’insecte ou la larve, l’objet atteint, la pièce. WhatsApp ou appel au **07 68 07 72 19**, comme vous préférez. Nous vous disons ce qui se nettoie, ce qui se congèle et ce qui est perdu, avant tout engagement de votre part.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Saint-Gratien (Val-d’Oise)', 'forum, Raguenets, lac, château, cèdre de la place Gambetta, gare de 1908'),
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
      titre: 'Se débarrasser des mites à Saint-Gratien (95210) : sept vérités sans décor',
      points: [
        '**Le parfum n’arrête rien** : ni planchette de cèdre ni sachet odorant ne remplace la recherche du foyer.',
        '**Le couvercle, si** : un récipient rigide à joint isole la denrée saine comme la denrée infestée.',
        '**Le lavage aussi** : un lainage propre et sec attire moins qu’un lainage déjà porté.',
        '**Le papillon n’est que la vitrine** : la larve mange, à l’abri des regards.',
        '**Notre traitement** : recherche du foyer, aspiration, vapeur sèche, froid, insecticide dans les fentes seulement.',
        '**Le prix** : dès 120 € TTC, garantie 1 an, devis gratuit pour les grands logements ([tarifs mites](/tarifs/mites)).',
        '**L’urgence** : un interlocuteur 7j/7, au même tarif week-ends et soirs.',
      ],
    },
    barometre: 'Aucun de ces chiffres n’est décoratif : la source de chacun figure au bas de la page. À lire ensuite, notre article sur [les mites de la cuisine](/blog/mites-alimentaires-cuisine) et celui sur [les mites du dressing](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’insecte n’a pas d’ailes, ou bien il en a de trop dures pour un papillon ? Notre [catalogue de photos](/identifier-nuisible) réunit les autres habitants des placards.',
    methodes: {
      titre: 'Traitement anti-mites à Saint-Gratien : ce que chaque technique fait, et ne fait pas',
      intro: 'Une méthode n’est bonne que si l’on connaît sa limite. Nous préférons vous donner les deux.',
      items: [
        { t: 'L’aspirateur', x: '**Il retire** œufs, larves, soie et cocons à portée de suceur. **Il n’atteint pas** ce qui se trouve derrière un caisson fixe. Son sac ou son bac se vide dehors, juste après.' },
        { t: 'La vapeur sèche', x: '**Elle traite** par la chaleur les tablettes, plinthes, tapis et fauteuils résistants. **Elle ne protège pas** pour la suite : si une source reste en place, tout peut repartir. La soie et certains vernis ne la tolèrent pas.' },
        { t: 'Le froid', x: '**Il sauve** les étoffes fines, à condition de tenir deux semaines au minimum dans un emballage étanche. **Il ne soigne pas** le meuble. Pour un petit sac de graines, l’université du Kentucky indique quatre jours à −18 °C.' },
        { t: 'L’insecticide ciblé', x: '**Il complète** le travail dans les interstices où des larves dispersées subsistent. **Il ne remplace pas** le tri et ne s’approche d’aucune denrée, d’aucun linge. Seul un technicien Certibiocide l’applique.' },
        { t: 'Le piège à phéromones', x: '**Il renseigne** sur la présence de mâles et sur l’évolution après le passage. **Il ne vide pas** un placard infesté, quel que soit le nombre de pièges alignés.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos mites à une société de désinsectisation à Saint-Gratien',
      items: [
        { t: 'Pour cesser d’essayer', x: 'Sachets, sprays, planchettes : les achats s’additionnent sans toucher la source. Un traitement qui part de la source commence à 120 € TTC et s’attaque à la question de fond.' },
        { t: 'Pour avoir un diagnostic', x: 'Mite des denrées, mite des lainages, anthrène : à chaque nom son traitement. Nous vous le donnons sur photo.' },
        { t: 'Pour regarder où l’on n’a pas accès', x: 'Plinthes, dessus de caissons, dessous de meubles lourds : le technicien vient avec le matériel et l’habitude.' },
        { t: 'Pour épargner ce qui compte', x: 'Une fourrure, un tapis noué, un doudou en laine ne se traitent pas comme une étagère. Le choix se fait avec vous.' },
        { t: 'Pour garder cela pour soi', x: 'Dans un immeuble, une arrivée discrète est appréciable. Demandez-nous un véhicule sans marque.' },
        { t: 'Pour disposer d’un document', x: 'Bailleur, syndic, contrôle d’hygiène : l’attestation indique le lieu, la date et la nature du traitement. La garantie, elle, dure un an.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Saint-Gratien : gestes utiles et fausses bonnes idées',
      faire: [
        'Retourner les **cols et les ourlets** avant de déclarer un vêtement sain.',
        'Décrocher les **bouquets secs** et les couronnes, puis les mettre en sac.',
        'Tester les **couvercles** de vos bocaux, un à un.',
        'Sortir les denrées tissées dans un **sac fermé**, vers le conteneur extérieur.',
        'Photographier la **pièce entière**, en plus de l’insecte.',
      ],
      eviter: [
        'Multiplier les **sachets parfumés** en pensant repousser les larves.',
        'Asperger les tablettes de cuisine d’un **insecticide**.',
        'Confier vos lainages à un **coffre en cèdre** sans les avoir lavés.',
        'Reverser une farine douteuse dans un **joli bocal**.',
        'Accuser l’étage du dessous **avant d’avoir contrôlé** vos propres réserves.',
      ],
      note: 'Trous sans soie, petites larves à poils bruns ? Vous n’avez peut-être pas affaire à une mite. L’article sur [les anthrènes dans la maison](/blog/anthrenes-origine-traitement) vous montre comment en être sûr.',
    },
    tarifsIntro: 'À Saint-Gratien, nous chiffrons ce qu’il y a à faire, pas l’adresse. Une cuisine de tour, un pavillon du nord et une réserve de commerce représentent trois quantités de travail distinctes. Le devis est gratuit et rédigé d’après vos images.',
    garantie: {
      titre: 'Une garantie d’un an contre les mites à Saint-Gratien, et pas seulement sur le papier',
      paras: [
        'Dans les premières semaines, un ou deux papillons peuvent encore sortir de cocons anciens. C’est attendu. Ce qui ne l’est pas, c’est une soie fraîche dans un bocal, une larve sur un lainage lavé ou des prises en hausse dans le piège.',
        'Appelez-nous dès que l’un de ces signes apparaît. La garantie vaut **un an** à partir du traitement. Nous reprenons l’inspection, y compris du côté que l’on ne voit pas, et nous traitons encore si besoin.',
      ],
    },
    pros: {
      titre: 'Professionnels de Saint-Gratien : quand la vitrine est belle et la réserve infestée',
      intro: 'Marché couvert, commerces du forum, hôtels : le client voit la salle, la mite préfère l’arrière. Notre démarche pour les entreprises est décrite sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Commerçants du marché couvert', x: 'Fruits secs, épices, légumineuses au poids : des bacs ouverts en vitrine, des sacs entamés derrière. Nous contrôlons les deux et traitons les fentes du mobilier après la fermeture.' },
        { t: 'Restaurants et boulangeries', x: 'Le règlement (CE) n° 852/2004 sur l’hygiène des denrées impose des procédures contre les organismes nuisibles. Nous inspectons, assainissons, posons un suivi et laissons une attestation datée.' },
        { t: 'Hôtels', x: 'Une couverture trouée se voit dans un avis de client. Lingerie, moquettes et placards se traitent chambre par chambre, avec la vapeur sèche comme premier traitement.' },
        { t: 'Lieux de spectacle et d’exposition', x: 'Rideaux, costumes, pièces textiles : nous excluons toute pulvérisation sur les objets et travaillons sur le local, sur les réserves et par le froid quand la taille le permet.' },
      ],
    },
    prevention: {
      titre: 'Cinq protections réelles contre les mites, sans rien changer à votre décoration',
      items: [
        { t: 'Des bocaux beaux et étanches', x: 'Vous pouvez avoir les deux. Choisissez un modèle à joint, avec un couvercle qui serre, plutôt qu’un bouchon de liège.' },
        { t: 'Des lainages propres sous housse', x: 'Lavés, séchés, zippés. La housse ne sert que si le vêtement y entre indemne.' },
        { t: 'Un tapis que l’on tourne', x: 'Faites-lui faire un demi-tour et aspirez le bord caché sous le meuble à chaque début de saison.' },
        { t: 'Des fleurs fraîches plutôt que séchées', x: 'Un bouquet du jour se jette avant d’être oublié. Celui de l’an passé, avec ses épis, peut nourrir des larves.' },
        { t: 'Une étagère du haut que l’on visite', x: 'Le dernier rayon est celui des appareils à raclette et des paquets oubliés. Une chaise et une lampe, trois fois par an.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Saint-Gratien (95210) : quand les apparences ne tiennent plus',
      paras: [
        'Des invités samedi et des larves au plafond, un contrôle d’hygiène annoncé, un manteau de cérémonie rongé : il y a des moments où l’on n’a plus le temps d’essayer. Nous traitons ces **urgences** tous les jours, fériés inclus, sans augmenter le tarif.',
        'Écrivez ou téléphonez au **07 68 07 72 19**. Un **exterminateur de mites** regarde vos photos, vous dit quoi mettre de côté et fixe un passage à Saint-Gratien avec un prix déjà connu.',
      ],
    },
    mairieNote: 'Le cèdre se trouve devant la **mairie**, mais vos mites ne la concernent pas : dans un logement, on s’adresse à son **bailleur** ou à son **syndic**. La commune peut être sollicitée, par son service d’hygiène, si un appartement insalubre expose le reste de l’immeuble à des insectes.',
  },
}

export default fiche
