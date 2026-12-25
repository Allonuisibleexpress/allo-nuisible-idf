// Mites à Saint-Ouen-l’Aumône (25/12/2026). Angle : ce que l’on donne et ce que l’on reçoit. Dans la ville de l’Aumône, on suit les objets qui changent de mains (manteau transmis, tapis prêté, paquet offert, meuble d’occasion) : les mites sont comprises dans le don si personne ne regarde.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-ouen-l-aumone.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95572', 'Saint-Ouen-l’Aumône')
const INSEE = { label: 'Insee, comparateur de territoires, Saint-Ouen-l’Aumône (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95572' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un manteau transmis par une tante, un tapis cédé par un voisin, un colis de fruits secs offert pour les fêtes : à Saint-Ouen-l’Aumône comme ailleurs, les bonnes choses circulent, et les mites profitent du voyage. Avant de donner, avant d’accepter, on regarde. Et si elles sont déjà installées, nous trouvons le foyer et nous le traitons.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Ouen-l’Aumône (95310) : le don que personne ne voulait',
    paras: [
      'Le nom de la ville garde le mot **aumône**, celui de terres qui auraient été attribuées au Moyen Âge à une maladrerie ou à une abbaye, près du pont. Donner, recevoir, transmettre : ces gestes n’ont pas vieilli. Ils ont un seul défaut, celui de déplacer aussi ce qui se cache dans la doublure. Une larve de **mite des vêtements** tient dans un revers de col. Une ponte de **mite alimentaire** tient au fond d’un sachet d’amandes. Ni l’une ni l’autre ne figure sur la carte de vœux.',
      'Quand vous nous appelez, notre **société de désinsectisation** pose donc une question inhabituelle : qu’est-ce qui est entré chez vous depuis un an, et de qui le teniez-vous ? La réponse conduit vers un fauteuil, un carton de layette, un panier garni. Elle fait gagner du temps à la recherche et permet d’avertir, sans reproche, la personne qui vous a donné l’objet, car elle a peut-être le même problème.',
      'La commune compte **25 578 habitants** (Insee), sur la rive gauche de l’Oise, en face de Pontoise. Nos techniciens **Certibiocide** la rejoignent depuis **Saint-Maurice** par l’A86 et l’A15, week-ends inclus. Un meuble reçu peut aussi apporter d’autres passagers : s’il s’agit d’un lit ou d’un canapé et que vous avez des piqûres, lisez [punaises de lit à Saint-Ouen-l’Aumône](/punaises-de-lit/saint-ouen-l-aumone). Pour des sacs percés et des crottes à la cave, voyez [dératisation à Saint-Ouen-l’Aumône](/deratisation/saint-ouen-l-aumone).',
    ],
  },
  chiffres: [
    { valeur: '51,4 %', texte: 'des ménages de la ville sont locataires (Insee, 2023). Un appartement que l’on reprend, un meuble laissé par l’occupant précédent : ce sont des objets reçus sans les avoir choisis.', source: INSEE },
    { valeur: '32,1 %', texte: 'des ménages ont emménagé depuis moins de cinq ans. À chaque installation, des cartons changent d’adresse avec tout ce qu’ils contiennent.', source: INSEE },
    { valeur: '4 jours', texte: 'au congélateur, à −18 °C : la précaution conseillée par l’université du Kentucky pour un petit sac de graines, à appliquer aussi à celui que l’on vous offre.', source: UKY_612 },
    { valeur: '1 mois à 2 ans', texte: 'séparent l’œuf de l’adulte chez la mite des vêtements : un lainage reçu l’an dernier peut encore être à l’origine des trous d’aujourd’hui.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Saint-Ouen-l’Aumône : ce qui circule d’un quartier à l’autre',
    intro: 'Un marché, cinq gares, des quais, une vaste zone d’activités : ici, les choses passent. Selon le secteur, ce ne sont pas les mêmes objets qui arrivent dans les logements.',
    zones: [
      {
        nom: 'La Prairie, le panier du marché',
        texte: 'Autour de la mairie, la **Prairie** rassemble la poste, la médiathèque, deux gares et un marché, le mercredi et le dimanche matin. Un achat en vrac s’y partage facilement entre amis ou entre voisins. Rien de mal à cela, à une condition : ouvrir avant de ranger. Farine, semoule, noix et épices peuvent contenir des œufs que l’on ne distingue pas à l’œil nu. Une boîte à joint, en attente, protège tout ce que vous possédez déjà.',
        photo: photoVille('saint-ouen-l-aumone', 'mairie.jpg', 'Hôtel de ville de Saint-Ouen-l’Aumône, bandeau rouge et massifs fleuris', 'L’**hôtel de ville**, dans le quartier de la Prairie : les denrées sèches achetées ou offertes se contrôlent avant de rejoindre le placard.', 'Chatsam', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Ouen-l%27Aum%C3%B4ne_mairie.JPG'),
      },
      {
        nom: 'Le centre et l’appartement repris',
        texte: 'Au débouché du pont de Pontoise, la rue commerçante du **centre** traverse des immeubles où les locataires se succèdent. On y reçoit parfois plus que des clés : une étagère, un placard d’angle, une tringle avec ses rideaux. Avant d’y installer vos affaires, passez l’aspirateur dans les trous de fixation et déroulez les rideaux de laine. Si des dépouilles de cocons apparaissent, prenez-les en photo dès la découverte et contactez le propriétaire.',
        photo: photoVille('saint-ouen-l-aumone', 'oise-pont.jpg', 'L’Oise et les immeubles du centre de Saint-Ouen-l’Aumône', 'Le **centre au bord de l’Oise** : dans un appartement repris avec sa cuisine équipée, des cocons de mites peuvent faire partie de l’héritage.', 'Akiry', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Ouen_l%27aumone_et_Oise_vu_depuis_le_pont_SNCF.JPG'),
      },
      {
        nom: 'Le quartier de l’Église, l’armoire que l’on se transmet',
        texte: 'Le quartier de l’**Église** entoure l’emplacement du village médiéval. Dans une maison habitée par la même famille pendant longtemps, l’armoire se transmet garnie : manteaux, couvertures, boîtes à chapeaux, étoles. Ce sont des textiles précieux, et des textiles immobiles. La **mite des vêtements** n’en demande pas plus. Nous conseillons d’ouvrir l’ensemble dans une pièce claire, de trier par matière, puis de traiter le meuble vide avant d’y remettre quoi que ce soit.',
        photo: photoVille('saint-ouen-l-aumone', 'rue-pavillons.jpg', 'Maisons anciennes mitoyennes à volets bruns et hautes cheminées à Saint-Ouen-l’Aumône', 'Des **maisons mitoyennes** à Saint-Ouen-l’Aumône : une armoire de famille transmise pleine peut transmettre aussi ses mites des vêtements.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Saint-Ouen-l%E2%80%99Aum%C3%B4ne_(95)_Rue_420.jpg'),
      },
      {
        nom: 'Le Val de Liesse, le premier appartement',
        texte: 'Développé depuis **2002** autour de sa gare et de sa coulée verte, le **Val de Liesse** offre des murs récents. Le mobilier, lui, peut avoir trois vies derrière lui. Un canapé de récupération garni de plumes, un tapis de laine, un coffre à jouets doublé de feutre : ces objets méritent un quart d’heure d’inspection sur le palier ou au garage. Retournez-les, suivez les coutures, soulevez l’agrafage. Une fois au milieu du salon, il est plus difficile de les refuser.',
        photo: photoVille('saint-ouen-l-aumone', 'coulee-verte.jpg', 'Passerelle de bois sous des arbres d’automne dans la coulée verte de Saint-Ouen-l’Aumône', 'La **coulée verte** : dans les logements récents du Val de Liesse, un mobilier de seconde main peut amener des mites que les murs n’avaient pas.', 'Mairie de Saint-Ouen-l’Aumône', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Coul%C3%A9e_verte_Saint-Ouen_l%27Aum%C3%B4ne.jpg'),
      },
      {
        nom: 'Les quais et la promenade des usines, les ateliers',
        texte: 'Une cheminée de brique et d’anciens ateliers rappellent le passé ouvrier des quais. La ville eut même une **féculerie**, dont le produit aurait bien plu à une mite de cuisine. Aujourd’hui, c’est la zone d’activités qui reçoit et réexpédie. Pour un atelier, une association ou un dépôt, chaque lot entrant est un don en puissance. Nous aidons à isoler l’arrivage douteux, puis nous traitons l’emplacement où il se trouvait.',
        photo: photoVille('saint-ouen-l-aumone', 'promenade-usines.jpg', 'Cheminée de brique et anciens ateliers le long de la promenade des usines à Saint-Ouen-l’Aumône', 'La **promenade des usines**, au bord de l’Oise : un local où l’on stocke de la laine, du feutre ou des graines doit surveiller chaque lot reçu.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_des_usines_%C3%A0_Saint-Ouen_l%27Aum%C3%B4ne.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Saint-Ouen-l’Aumône : reconnaître ce que l’on vous a transmis',
    intro: 'Vous venez de déballer un objet et quelque chose a bougé. Voici les quatre situations possibles, de la plus visible à la plus sournoise. Une photo sur WhatsApp, et nous confirmons l’espèce gratuitement.',
    items: [
      {
        nom: 'Dans un paquet offert, un papillon à deux tons',
        texte: 'Si l’insecte sort d’un sachet, regardez ses ailes : la base est **gris clair**, le reste tire sur le **cuivre**. Vous tenez une pyrale des fruits secs. Le cadeau peut alors en contenir d’autres, car une seule femelle pond de **100 à 300 œufs**. Ne le partagez pas entre plusieurs boîtes. Mettez-le dans un sac bien fermé et contrôlez ce qui était rangé contre lui.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : reçue avec des noix ou des graines, elle montre ses ailes grises puis cuivrées.' },
      },
      {
        nom: 'Au fond d’un meuble donné, un papillon sec',
        texte: 'Un vieux buffet peut livrer un insecte desséché, dont la **ligne entre clair et sombre** se lit encore. Il ne prouve pas que l’infestation continue. Il vous dit qu’elle a existé, et qu’il faut chercher des larves pâles ou rosées, de la soie dans les rainures, des cocons aux angles. Un nettoyage à l’aspirateur, tiroirs sortis, précède toute remise en service.',
        photo: { ...PH_PLODIA, legende: '**Mite alimentaire** retrouvée sans vie dans un meuble : un indice sur l’histoire de l’objet, avant même d’y ranger une assiette.' },
      },
      {
        nom: 'Dans un carton de vêtements, un éclair doré',
        texte: 'Vous dépliez un pull et un minuscule papillon **doré** s’enfuit vers le bas du carton. À **7 à 10 mm**, il passerait pour une poussière. Il ne mange pas et ne pique pas, mais il annonce une ponte : **40 à 50 œufs** sur de la laine, de la soie, de la fourrure ou des plumes. Refermez le carton tout de suite et sortez-le de la chambre.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, petite et blonde : elle détale quand on déplie le lainage qui l’abritait.' },
      },
      {
        nom: 'Sur un tissu hérité, des trous et du sable coloré',
        texte: 'Des trous anciens ne sont pas graves en soi. Ce qui compte, c’est la présence d’**étuis de soie** habités et de petites crottes assorties à l’étoffe, comme un sable teint. Regardez les coutures et sous le col. Des enveloppes velues, sans le moindre fil, orientent plutôt vers l’anthrène, un autre amateur de laine que l’on se transmet tout aussi facilement.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : sur un textile reçu, ces trous disent d’inspecter tout le lot, pas seulement cette pièce.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites passent de main en main à Saint-Ouen-l’Aumône',
    paras: [
      'Il y a d’abord la **seconde main**. Un manteau de laine d’occasion, un tapis rapporté d’un vide-grenier, un fauteuil proposé sur le trottoir : ces objets ont une histoire que le vendeur ne connaît pas toujours. L’université du Kentucky cite l’écharpe ou le chapeau **oublié** parmi les départs d’infestation. Un article resté des années dans un placard, puis donné, correspond exactement à cette description. L’acheter n’est pas une erreur, le ranger sans le laver en est une.',
      'Il y a ensuite la **générosité alimentaire**. Des haricots secs partagés, un fond de farine laissé par des amis qui déménagent, un sac de croquettes devenu inutile : on accepte, on range, on oublie. La **mite alimentaire** peut achever un cycle en vingt-cinq jours dans la chaleur. Si le paquet donné était touché, vous le saurez le mois suivant, quand le placard entier sera concerné. Un bocal à part, le temps d’observer, évite cette suite.',
      'Il y a aussi les **logements qui se succèdent**. Plus d’un ménage sur dix avait emménagé depuis moins de deux ans au moment du recensement de 2023. On hérite d’un balai, d’un rideau, d’une moquette. Personne ne pense à les examiner, parce qu’ils étaient là avant. Il s’agit bien, là encore, d’objets reçus, et la moquette de laine d’une chambre mérite que l’on soulève le bord près de la plinthe.',
      'Il y a enfin le **don que l’on fait**. Vous triez vos armoires, vous préparez des sacs pour une collecte ou pour un cousin. Si des mites vivent chez vous, elles partiront avec. Traitez d’abord, donnez ensuite. Un textile lavé à chaud, passé au sèche-linge ou resté assez longtemps au congélateur repart sain, et la personne qui le recevra n’aura pas à nous appeler.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Saint-Ouen-l’Aumône (95310) : remonter la chaîne du don',
    etapes: [
      { t: 'Qui, quoi, quand', x: 'Vous nous racontez les faits et ce qui est arrivé récemment chez vous. Vos photos permettent d’identifier l’insecte. Nous donnons ensuite le prix : à partir de **120 € TTC** pour une pièce, sur devis si le logement entier ou un local d’activité est touché ([consulter les tarifs mites](/tarifs/mites)).' },
      { t: 'L’objet d’abord', x: 'Le technicien commence par l’objet suspect, à la lampe : coutures, dessous, agrafes, fonds de tiroirs. Puis il examine ses voisins immédiats. Un tapis peut avoir contaminé une couverture, un sachet toute une étagère. Si rien n’accuse l’objet, la recherche reprend de façon classique, pièce par pièce.' },
      { t: 'Rendre la place saine', x: 'Ce qui est perdu sort dans un sac scellé. Ce qui se garde est nettoyé selon sa nature : **aspiration** partout, **vapeur sèche** sur les matières solides, **froid** pour les étoffes délicates. Dans les fissures du meuble ou du mur, un **insecticide** peut compléter le traitement. Nous n’en déposons ni sur les denrées, ni sur les habits, ni sur la literie.' },
      { t: 'Laisser une trace écrite', x: 'Vous recevez une attestation utile si le logement est loué ou si l’objet vient d’être vendu. Des **pièges à phéromones** suivent les mâles restants. Tout est couvert par notre **garantie 1 an** : nous revenons traiter une nouvelle fois si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Saint-Ouen-l’Aumône (95310) : cinq cadeaux encombrants',
    cas: [
      { t: 'Le manteau de fourrure de la grand-tante', x: 'Imaginons une housse en tissu, une odeur d’armoire, et des poils qui tombent quand on la secoue. La fourrure nourrit les larves au même titre que la laine. On l’isole dans un sac étanche avant de l’approcher d’un placard, puis le froid prolongé prend le relais. Si le cuir est percé de part en part, nous vous le disons sans détour.' },
      { t: 'Le panier garni oublié sur le buffet', x: 'Situation type après les fêtes : noix, pâtes de fruits, chocolats, tisanes, le tout sous un film percé. Quelques semaines plus tard, des papillons tournent dans la salle à manger. Le panier part, y compris la paille décorative si elle porte des fils, et nous traitons le buffet, ses joints et l’angle du mur derrière lui.' },
      { t: 'Le fauteuil trouvé en ligne', x: 'L’assise est belle, le dessous tapissé d’une toile noire. En la soulevant, on découvre un peu de laine et des fourreaux de soie. Dans ce scénario, le fauteuil quitte le salon le temps du traitement. Aspiration de la garniture, vapeur si elle la tolère, contrôle du tapis où il était posé.' },
      { t: 'Le studio meublé, meublé aussi par des mites', x: 'Supposons un locataire qui reçoit, avec les clés, une couette en plumes et deux coussins. Des trous apparaissent dans son pull. L’**exterminateur** vérifie la literie fournie, le placard et le bord du sol, puis rédige un constat. Le bailleur peut remplacer les pièces concernées et faire traiter le studio avant la location suivante.' },
      { t: 'Le dépôt d’une association', x: 'Des cartons de vêtements arrivent de partout, repartent partout. Un lot de lainages infesté suffit à en toucher dix. Prenons ce cas : nous délimitons une zone d’arrivée, traitons les rayonnages vides et aidons l’équipe à reconnaître les tubes de soie, pour que le tri arrête la mite avant l’étagère.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Saint-Ouen-l’Aumône : l’objet était à qui, et le logement ?',
    paras: [
      'Avec un objet **reçu ou acheté**, la règle générale demeure : vous l’avez fait entrer, le traitement de votre logement vous revient. Un vendeur particulier peut l’ignorer de bonne foi. Gardez néanmoins l’annonce et vos photos. Elles expliquent d’où est partie l’infestation, et cela peut éviter une discussion avec le propriétaire des lieux.',
      'Avec un objet **fourni par le bailleur**, le raisonnement change. Rideaux, moquette, cuisine équipée, literie d’un meublé : ils font partie de ce que l’on vous loue. La loi du 6 juillet 1989 (article 6) prévoit la remise d’un logement sans infestation d’espèces nuisibles, principe repris dans la notion de logement décent sur service-public.fr. Dans une ville où une petite moitié des ménages est propriétaire, l’état des lieux est votre meilleur allié.',
      'Avec un objet **abandonné dans l’immeuble**, tapis dans le hall ou canapé dans le local à vélos, prévenez le syndic. Faire enlever l’encombrant et traiter la partie commune relève de lui ; la désinsectisation de ces espaces compte parmi les charges récupérables. Pour les cas limites, notre [guide de la facture en location et copropriété](/blog/nuisibles-location-copropriete-qui-paie) est à votre disposition.',
    ],
  },
  faq: [
    { q: 'À combien revient un traitement contre les mites à Saint-Ouen-l’Aumône ?', a: 'À **120 € TTC** au départ, pour une pièce telle que la cuisine ou la chambre. Si l’objet infesté a voyagé dans plusieurs pièces, nous chiffrons l’ensemble par un devis gratuit. Retrouvez les explications sur la page [prix contre les mites](/tarifs/mites).' },
    { q: 'On me donne un sac de vêtements : que faire avant de les ranger ?', a: 'Ouvrez-le dehors ou au-dessus d’un drap clair. Séparez le **coton** de la laine, de la soie et des plumes. Tout ce qui supporte un lavage à chaud y passe immédiatement. Les pièces fragiles restent dans un sac étanche jusqu’au nettoyage à sec ou au congélateur. L’armoire attend.' },
    { q: 'J’achète mes noix et mes épices au marché de la Prairie : faut-il s’en méfier ?', a: 'Pas davantage que d’un paquet de supermarché. Un produit peut être touché avant la vente, quel que soit le commerce, sans que le vendeur le sache. La bonne habitude est de **transvaser** à la maison, dans un bocal, et de regarder ce qui s’y passe pendant les premières semaines.' },
    { q: 'Un meuble récupéré près des quais de l’Oise est-il à éviter ?', a: 'Un meuble en bois nu ne nourrit aucune des deux mites. Il peut en revanche abriter des cocons dans ses assemblages, et une garniture de laine ou de plume pose un vrai problème. Inspectez-le à l’extérieur, tiroirs sortis, et passez l’aspirateur partout avant de le faire entrer.' },
    { q: 'J’habite Chennevières et ma voisine m’a prêté un tapis qui grouille de larves : comment le lui dire ?', a: 'Simplement, avec une photo. Elle a sans doute besoin de vérifier chez elle. Enveloppez le tapis, ne le secouez pas sur le palier et ne le rendez pas en l’état. Nous pouvons contrôler les deux logements à la suite, chacun recevant son propre constat.' },
    { q: 'Mon train passe par la gare de Liesse et je ne suis chez moi que le soir : est-ce un obstacle ?', a: 'Pas du tout. Les rendez-vous de fin de journée et du week-end sont possibles **au même tarif**. Prévoyez que le placard ou la penderie puisse rester vide la nuit suivante. C’est ce qui guide le choix de l’heure, davantage que la distance.' },
    { q: 'Notre maison du quartier de l’Église est pleine de textiles anciens : faut-il s’en séparer ?', a: 'Surtout pas dans la précipitation. Une broderie, un châle ou un tapis se sauvent dans bien des cas par le **froid** ou un nettoyage adapté. Commencez par séparer ce qui porte des étuis de soie. Nous vous donnons un avis pièce par pièce, et la décision vous appartient.' },
    { q: 'Je reprends un appartement avec ses rideaux : peuvent-ils contenir des mites ?', a: 'S’ils sont en laine ou doublés de feutre, oui. Vérifiez l’ourlet et la tête de rideau, là où le tissu est plissé et sombre. Des grains de la même teinte ou une toile légère justifient de les décrocher, de les photographier et d’écrire au propriétaire avant de les laver.' },
    { q: 'Mes placards sont en ordre, mais un ami m’a laissé ses provisions en partant : par où commencer ?', a: 'Par ses sachets, pas par les vôtres. Étalez-les, gardez ce qui est net, jetez ce qui colle ou bouge. Contrôlez ensuite les paquets rangés juste à côté. Notre article [les mites dans la cuisine](/blog/mites-alimentaires-cuisine) vous montre les signes à rechercher.' },
    { q: 'Une couette ou un oreiller en plumes peuvent-ils être infestés ?', a: 'Oui, la **plume** figure parmi les aliments des larves de mite des vêtements. Une couette rangée tout l’été sous un lit est plus exposée que celle qui sert chaque nuit. Regardez les coutures et le passepoil. N’y vaporisez aucun produit : la literie se lave ou se traite sans insecticide.' },
    { q: 'Peut-on donner des aliments d’un placard où l’on a vu des mites ?', a: 'Mieux vaut s’abstenir tant que le traitement n’est pas terminé. Les conserves et les bocaux scellés ne posent pas de souci. Un paquet entamé ou en papier, même d’apparence saine, pourrait transporter des œufs chez la personne que vous voulez aider.' },
    { q: 'Le nettoyage à sec tue-t-il les larves ?', a: 'Il fait partie des solutions reconnues par l’université du Kentucky, avec le **lavage à chaud** et le sèche-linge. Prévenez le professionnel que la pièce a été en contact avec des mites, et transportez-la dans un sac fermé. Au retour, ne la remettez pas dans un meuble non traité.' },
    { q: 'Mon congélateur est petit : comment traiter dix pulls ?', a: 'Par lots, chacun dans son sac étanche, au moins **deux semaines** entre −18 et −20 °C. Les pièces en attente restent enfermées, à l’écart des lainages sains. Si la quantité dépasse vos moyens, le lavage ou notre aide seront plus réalistes qu’un roulement de plusieurs mois.' },
    { q: 'Pourquoi trouver des vers dans du chocolat ?', a: 'Parce que le **chocolat** et le cacao figurent au menu de la pyrale des fruits secs, avec les noix et les fruits secs qui l’accompagnent dans certaines tablettes. La boîte reçue en cadeau et gardée pour plus tard est une candidate sérieuse. Ouvrez, regardez, et terminez-la plus vite la prochaine fois.' },
    { q: 'Les larves peuvent-elles sortir d’un sac plastique noué ?', a: 'Un film fin ou un nœud lâche ne constitue pas une barrière fiable. Utilisez un sac épais, nouez serré, et sortez-le du logement au lieu de le garder dans l’entrée. Pour conserver un objet, préférez une caisse ou une housse dont la fermeture est vraiment **étanche**.' },
    { q: 'Les mites annoncent-elles un manque d’hygiène ?', a: 'Non. Elles arrivent avec un objet ou un aliment, et s’installent parce qu’il reste tranquille. Une maison soignée où l’on conserve des souvenirs de famille leur convient autant qu’une autre. Aucune raison d’avoir honte, donc, ni de tarder à en parler.' },
    { q: 'Le cadeau n’a plus de mites, dois-je quand même faire traiter ?', a: 'Pas automatiquement. Si l’objet est sorti, que rien ne vole et que les voisins immédiats sont intacts, une **surveillance** peut suffire. Envoyez-nous quelques photos avant de décider. Une larve, un fil de soie frais ou un nouveau trou, en revanche, justifient notre venue.' },
    { q: 'Quelle différence entre une mite et un charançon trouvé dans un sac de riz ?', a: 'Le charançon est un petit coléoptère qui marche ; la mite laisse de la **soie** et finit en papillon. Une photo suffit pour les départager, tout comme notre page [identifier un nuisible](/identifier-nuisible). Dans les deux cas, le sac est à écarter du reste de la réserve.' },
    { q: 'Dans quelles villes proches de Saint-Ouen-l’Aumône venez-vous aussi ?', a: 'À [Pontoise](/mites/pontoise), sur l’autre rive, à [Éragny-sur-Oise](/mites/eragny-sur-oise) et à [Herblay-sur-Seine](/mites/herblay-sur-seine). Les autres villes sont accessibles depuis la page de notre [traitement contre les mites](/services/mites).' },
    { q: 'Qu’indiquer à un exterminateur pour qu’il comprenne vite ?', a: 'L’objet arrivé en dernier, la pièce où il se trouve et ce que vous y avez vu. L’**exterminateur** vous demandera une photo du dessous et des coutures. Tout passe par le **07 68 07 72 19**, en appel ou sur WhatsApp, et la réponse comporte un prix.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Saint-Ouen-l’Aumône', 'quartiers, nom de l’Aumône, bords de l’Oise, gares, marché, Val de Liesse'),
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
      titre: 'Se débarrasser des mites à Saint-Ouen-l’Aumône (95310) : donner et recevoir en 7 points',
      points: [
        '**Tout objet reçu se regarde** : coutures, dessous, sachets, tiroirs.',
        '**Deux mites** : celle des denrées sèches, celle des fibres animales.',
        '**Le tri d’abord** : ce qui est infesté sort, ce qui est douteux s’isole.',
        '**Le traitement ensuite** : aspiration, vapeur sèche, froid, et insecticide dans les fentes si nécessaire.',
        '**Le prix** : dès 120 € TTC pour une pièce, devis offert pour le reste ([tarifs détaillés](/tarifs/mites)).',
        '**Le suivi** : pièges de contrôle, attestation, garantie de douze mois.',
        '**L’urgence** : nous intervenons aussi le soir, le samedi et le dimanche, sans supplément.',
      ],
    },
    barometre: 'Nous citons nos sources, que vous retrouverez toutes en dernière partie de page. Si votre souci vient d’un vêtement ou d’un tapis, lisez en complément [comment naît une infestation de mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’objet est suspect, l’insecte introuvable ? Comparez les traces avec [la différence entre les deux mites, en photos](/blog/mites-alimentaires-ou-mites-des-vetements-difference), puis envoyez-nous les vôtres.',
    methodes: {
      titre: 'Élimination des mites à Saint-Ouen-l’Aumône : que faire de chaque objet reçu ?',
      intro: 'Jeter n’est pas la réponse automatique. Selon la matière et la valeur, affective ou non, nous proposons un traitement différent, et nous vous laissons choisir quand deux solutions se valent.',
      items: [
        { t: 'Le paquet alimentaire', x: 'Un aliment touché ne se récupère pas : il sort. L’étagère est aspirée, trous compris, puis passée à la vapeur. Les autres paquets sont ouverts devant vous, un par un.' },
        { t: 'Le meuble en bois', x: 'Tiroirs sortis, fonds retirés si possible. L’**aspirateur** nettoie les assemblages, la **vapeur sèche** suit sur le bois massif ou stratifié en bon état. Un placage fragile demande plus de retenue.' },
        { t: 'Le textile de valeur', x: 'Soie, fourrure, broderie, châle : le **froid** les ménage. Conditionnement hermétique, durée suffisante, retour progressif à la température de la pièce. C’est le traitement le plus lent, et le plus doux pour la matière.' },
        { t: 'Le meuble rembourré', x: 'Laine et plumes forment un milieu fermé. On aspire dessous et dans les plis, on emploie la vapeur si l’épaisseur le permet. Un **insecticide** peut viser les fentes de la carcasse, jamais l’assise.' },
        { t: 'La pièce d’accueil', x: 'Une fois l’objet pris en charge, le traitement s’étend aux plinthes, au tapis et au mur qu’il touchait. Des **pièges** surveillent la suite : ils ne retiennent que des mâles et servent de témoin, pas de remède.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi demander à notre société de désinsectisation avant de tout jeter',
      items: [
        { t: 'Parce qu’un souvenir ne se remplace pas', x: 'Nous cherchons ce qu’un traitement adapté peut sauver. Le manteau d’un proche mérite mieux qu’un sac-poubelle rempli dans la panique.' },
        { t: 'Parce que l’objet n’est pas toujours coupable', x: 'Il arrive que l’infestation soit plus ancienne que le cadeau. L’examen des traces permet de trancher.' },
        { t: 'Parce que deux foyers peuvent être liés', x: 'Vous et la personne qui vous a donné l’objet, par exemple. Un conseil transmis au bon moment évite un nouvel échange de mites.' },
        { t: 'Parce que le prix est posé d’emblée', x: 'Vous le connaissez avant la visite, pour un dimanche comme pour un jeudi.' },
        { t: 'Parce que le document compte', x: 'Vente, location, collecte : notre attestation dit quelle espèce a été vue, où, et ce qui a été fait.' },
        { t: 'Parce que cela reste entre nous', x: 'Véhicule neutre à la demande, et aucun commentaire sur ce que renferment vos armoires.' },
      ],
    },
    attente: {
      titre: 'Un objet infesté chez vous à Saint-Ouen-l’Aumône : les réflexes avant notre passage',
      faire: [
        'Remettre l’objet dans un **emballage fermé**, puis noter où il a séjourné.',
        'Prévenir la personne qui vous l’a **donné ou vendu**, photo à l’appui.',
        'Contrôler les **deux ou trois voisins** les plus proches sur l’étagère.',
        'Passer l’aspirateur sous le **tapis** et vider l’appareil dehors.',
        'Mettre de côté les **étiquettes** d’entretien des textiles à sauver.',
      ],
      eviter: [
        'Déposer un meuble infesté sur le **trottoir** sans le signaler comme tel.',
        'Donner des lainages **avant** d’avoir réglé le problème.',
        'Appliquer un insecticide sur une **fourrure** ou un oreiller.',
        'Répartir un gros paquet douteux dans **plusieurs boîtes**.',
        'Entreposer l’objet dans la **chambre** en attendant une décision.',
      ],
      note: 'Un lot de laine troué, mais seulement des peaux poilues au fond du carton ? Il vous a peut-être apporté des [anthrènes, dont voici l’origine et le traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Un sachet de graines, un canapé garni ou un vestiaire associatif n’appellent pas le même travail. À Saint-Ouen-l’Aumône, nous établissons le prix du traitement en fonction de l’objet, de sa matière et du nombre de pièces où il a séjourné.',
    garantie: {
      titre: 'Après le traitement à Saint-Ouen-l’Aumône : ce que nous vous devons encore',
      paras: [
        'Notre engagement dure **un an** après le passage. Quelques papillons tardifs, issus de cocons antérieurs, peuvent sortir au début. Leur nombre doit diminuer. Dans le cas contraire, une photo et un appel suffisent à relancer le dossier.',
        'Nous reprenons alors l’enquête, y compris sur les objets arrivés depuis. Si un foyer subsiste, il est recherché et traité de nouveau si besoin, au titre de cette garantie. Vous n’avez pas à prouver d’où viennent les mites pour nous rappeler.',
      ],
    },
    pros: {
      titre: 'Professionnels de Saint-Ouen-l’Aumône : contrôler ce qui entre avant les mites',
      intro: 'La ville accueille une vaste zone d’activités et des commerces de proximité. Tous reçoivent des marchandises venues d’ailleurs. Voyez [notre page destinée aux professionnels](/professionnels).',
      items: [
        { t: 'Friperies, dépôts-ventes et ressourceries', x: 'Un poste d’arrivée distinct, un tri par matière, un local traité hors ouverture : la mite des vêtements s’arrête à l’entrée au lieu de visiter les portants.' },
        { t: 'Logistique et entrepôts', x: 'Palettes de denrées sèches, litière, textiles : nous inspectons les zones de retour et les lots dormants, puis nous posons des pièges près des quais de réception.' },
        { t: 'Commerces alimentaires et restauration', x: 'Le stock d’une réserve se renouvelle, pas toujours ses recoins. Nous les traitons en respectant l’organisation exigée par le règlement (CE) n° 852/2004 sur l’hygiène des denrées.' },
        { t: 'Locations meublées et foyers', x: 'Couvertures, rideaux, tapis fournis aux occupants : un contrôle entre deux séjours, un constat par logement et un devis adapté au nombre de chambres.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les mites à Saint-Ouen-l’Aumône : l’art de bien donner et de bien recevoir',
      items: [
        { t: 'Un sas pour les nouveaux venus', x: 'Tout objet textile passe une étape de contrôle avant la chambre. Un coin de garage et une housse étanche font l’affaire.' },
        { t: 'Laver avant d’adopter', x: 'Le lainage d’occasion se nettoie avant le premier essayage, puis rejoint les autres. L’ordre a son importance.' },
        { t: 'Offrir en bocal', x: 'Des noix ou des lentilles présentées dans du verre fermé font un plus joli cadeau, et protègent le placard de celui qui les reçoit.' },
        { t: 'Se séparer de ce qui dort', x: 'Ce que vous ne portez ni ne mangez depuis des années est une réserve pour les mites. Trié et propre, il rendra service à quelqu’un d’autre.' },
        { t: 'Garder un œil sur les héritages', x: 'Un coffre de famille s’ouvre deux fois par an. On déplie, on aère, on aspire le fond, et l’on referme sur des textiles propres.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Saint-Ouen-l’Aumône (95310) : l’objet vient d’arriver, les larves aussi',
      paras: [
        'Un tapis déroulé dans le salon et des larves qui se dispersent, une collecte entière menacée, un stock alimentaire compromis avant une livraison : l’**urgence** est de confiner, puis d’agir. Nous sommes à votre écoute chaque jour, fériés compris, à prix constant.',
        'Par téléphone au **07 68 07 72 19** ou sur WhatsApp, nous vous indiquons comment emballer l’objet et quoi vérifier autour. Le prix du traitement vous est donné dans la foulée, et la visite à Saint-Ouen-l’Aumône se cale selon vos disponibilités.',
      ],
    },
    mairieNote: 'À Saint-Ouen-l’Aumône, la **mairie** ne traite pas les mites des particuliers. Son service d’hygiène peut en revanche être saisi pour un logement insalubre qui entretient des insectes dans un immeuble. Le reste se décide avec votre **propriétaire**, votre **syndic** ou, si vous êtes chez vous, directement avec nous.',
  },
}

export default fiche
