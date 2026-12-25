// Mites à Marnes-la-Coquette (25/12/2026). Angle : peu de voisins. Dans la commune la moins dense des Hauts-de-Seine, la source est sous votre propre toit : chantier autonome, mais il faut chercher partout, dépendances comprises.
// Pas de dossier dératisation : faits repris des pages déjà en ligne (lib/refonte-punaises.ts, refonte-guepes.ts, refonte-frelons.ts, refonte-diogene.ts ; Insee et Wikipédia) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92047', 'Marnes-la-Coquette')
const INSEE = { label: 'Insee, dossier complet, Marnes-la-Coquette (92047) : types de logements, taille et ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92047' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'En ville, on soupçonne l’appartement d’à côté. À Marnes-la-Coquette, entre deux collines boisées, l’excuse ne tient guère : si des mites volent dans votre maison, elles y sont nées, ou presque. Bonne nouvelle, tout se règle alors sous un seul toit. Encore faut-il regarder dessous, dessus et dans la remise.',
  societe: {
    titre: 'Mites à Marnes-la-Coquette (92430) : une société de désinsectisation pour une maison entière',
    paras: [
      'Avec **1 752 habitants** pour **3,47 km²** (Insee), Marnes-la-Coquette est la commune la moins dense des Hauts-de-Seine, d’après Wikipédia. Ce détail change notre raisonnement. Dans un immeuble, un papillon peut venir d’un autre palier. Ici, un jardin, un mur et une haie séparent en général deux cuisines. La source d’une infestation de mites se trouve donc très probablement **chez vous**, et c’est là que notre **société de désinsectisation** la cherche.',
      'Encore faut-il savoir ce que l’on cherche. La **mite alimentaire** se développe dans un aliment sec : farine, noix, cacao, croquettes, graines. La **mite des vêtements** grandit dans une fibre animale : laine, soie, fourrure, feutre, cuir, plumes. Une maison marnoise peut réunir les deux, l’une à l’office, l’autre à l’étage. L’identification sur photo évite de confier la cuisine à un traitement prévu pour une penderie.',
      'Notre équipe **Certibiocide** part de Saint-Maurice et vient au village tous les jours, soirées et dimanches sans majoration, dans un véhicule banalisé si vous le préférez. Vos nuits sont troublées par des piqûres plutôt que par des papillons ? Le sujet est traité à part, sur la page [punaises de lit à Marnes-la-Coquette](/punaises-de-lit/marnes-la-coquette).',
    ],
  },
  chiffres: [
    { valeur: '504', texte: 'habitants par km² à Marnes-la-Coquette, sur 3,47 km² : la mite n’a guère de voisin par où arriver, elle voyage avec vos achats et vos objets.', source: GEO },
    { valeur: '57,6 %', texte: 'des logements marnois sont des maisons, de 6,3 pièces en moyenne : la recherche se mène du sous-sol au toit.', source: INSEE },
    { valeur: '30 à 300 jours', texte: 'pour le cycle complet de la mite alimentaire, selon les conditions : une réserve oubliée travaille longtemps en silence.', source: WIKI_EN_PLODIA },
    { valeur: '1 mois à 2 ans', texte: 'pour celui de la mite des vêtements : les trous découverts aujourd’hui peuvent remonter à la saison passée.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Du bourg au haras : où les mites trouvent un toit à Marnes-la-Coquette',
    intro: 'Le village tient entre la forêt de Fausses-Reposes et le coteau du parc de Saint-Cloud. Peu de rues, des propriétés espacées, quelques immeubles récents. Cinq lieux suffisent à décrire les cas que nous pouvons rencontrer.',
    zones: [
      {
        nom: 'La place de la Mairie et les maisons du bourg',
        texte: 'La petite **mairie** de **1849**, agrandie en 1888, donne l’échelle du village. Autour d’elle, si votre maison est ancienne, elle a peut-être gardé son parquet, un escalier de bois, des chambres sous le toit. Entre deux lames, la laine tombée d’un tapis peut s’accumuler, et une larve de mite des vêtements s’en accommode. Nous aspirons les joints avant toute vapeur, puis nous vérifions les soupentes, où une couverture pliée peut passer une décennie.',
        photo: photoVille('marnes-la-coquette', 'hotel-de-ville.jpg', 'L’hôtel de ville de Marnes-la-Coquette, son horloge et son petit campanile', 'La **mairie** de 1849 : dans les maisons du bourg, les lames de parquet peuvent retenir des fibres qui nourrissent les larves.', 'Thor19', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Marnes-la-Coquette_mairie.jpg'),
      },
      {
        nom: 'La rue de Versailles et les demeures à jardin',
        texte: 'Volets verts, tuiles, clôture sur piliers : la **rue de Versailles** garde un air de campagne. Sous une toiture de tuiles, un nid d’oiseau déserté fournit des **plumes**, et l’université du Kentucky le compte parmi les origines possibles des mites des vêtements. Sans voisin mitoyen, inutile de chercher plus loin que votre faîtage. Quand l’accès est sûr, le technicien regarde les combles avant de proposer un traitement.',
        photo: photoVille('marnes-la-coquette', 'rue-de-versailles.jpg', 'Une maison ancienne aux volets verts et une clôture à piliers, rue de Versailles à Marnes-la-Coquette', 'La **rue de Versailles** : sous les tuiles, un nid vide peut précéder des trous dans les pulls de l’étage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Versailles_-_Marnes-la-Coquette_(FR92)_-_2023-02-18_-_2.jpg'),
      },
      {
        nom: 'Le haras de Jardy, la selle et le grain',
        texte: 'Créé en **1891**, le **haras de Jardy** est présenté comme le plus grand centre équestre de France (Wikipédia). Si vous montez à cheval, votre équipement intéresse les larves : feutre d’un tapis de selle, laine d’une couverture, cuir laissé dans un coffre. Un seau de céréales rangé au garage concerne plutôt la mite alimentaire. Gardez l’un et l’autre hors de la maison ou dans des contenants vraiment clos.',
        photo: photoVille('marnes-la-coquette', 'jardy-2.jpg', 'Les écuries de brique rouge et les toits de tuiles du haras de Jardy à Marnes-la-Coquette', 'Le **haras de Jardy** : feutre, laine et cuir d’un équipement de cavalier se nettoient avant d’être remisés.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Marnes-la-Coquette_(92)_Haras_de_Jardy_960.jpg'),
      },
      {
        nom: 'Les passages et les remises de fond de jardin',
        texte: 'Le passage des Eaux file entre une palissade et un mur, à l’écart des voitures. Dans une propriété à jardin, la maison ne s’arrête pas à la porte d’entrée : remise, abri, cellier séparé. **89,6 %** des ménages ont une voiture et près de trois logements sur quatre un emplacement réservé (Insee, 2023). Si vous stockez là des **graines** ou un vieux tapis, c’est une pièce de plus à inspecter.',
        photo: photoVille('marnes-la-coquette', 'passage-des-eaux.jpg', 'Le passage des Eaux à Marnes-la-Coquette, entre une palissade en bois et un mur enduit', 'Le **passage des Eaux** : au fond des jardins, une remise fait partie de la maison quand on cherche des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Passage_Eaux_-_Marnes-la-Coquette_(FR92)_-_2023-09-02_-_1.jpg'),
      },
      {
        nom: 'Villeneuve-l’Étang et les logements récents',
        texte: 'Le domaine de **Villeneuve-l’Étang** abrite un musée consacré à la recherche médicale. Ailleurs dans la commune, **95 appartements** ont été achevés entre 2006 et 2020 (Insee). Pour ces logements-là, la règle du village s’inverse : une porte palière, une gaine et une cuisine mitoyenne redeviennent des hypothèses. Nous contrôlons d’abord vos denrées, puis nous vous disons s’il faut alerter le gestionnaire.',
        photo: photoVille('marnes-la-coquette', 'villeneuve-pavillon.jpg', 'Un pavillon de pierre à l’entrée du parc de Villeneuve-l’Étang à Marnes-la-Coquette', 'L’entrée du parc de **Villeneuve-l’Étang** : même au vert, une mite alimentaire vit dans un paquet, pas dans les arbres.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Marnes-la-Coquette_(92)_Pavillon_d%27entr%C3%A9e_du_parc_de_Villeneuve-l%27%C3%89tang_989.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Marnes-la-Coquette : reconnaître l’occupant de la maison',
    intro: 'Près d’une forêt, bien des papillons entrent par erreur. Deux seulement s’installent dans les placards. Quatre photos pour écarter les visiteurs et nommer l’occupant.',
    items: [
      {
        nom: 'À l’office : deux tons sur l’aile',
        texte: 'La **mite alimentaire** se distingue d’un papillon des bois par son aile partagée en deux, **gris clair** puis **cuivrée**. Vous la verrez dans la cuisine, même fenêtres fermées. Une femelle laisse **100 à 300 œufs** dans une denrée. L’insecte adulte n’est que le messager : le paquet se trouve sous le même toit.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : l’aile en deux tons l’écarte des papillons venus de la forêt.' },
      },
      {
        nom: 'Dans un luminaire : un papillon sec',
        texte: 'Un spécimen mort se compare mieux qu’un insecte en vol. Placez-le sur une feuille blanche et cherchez la **limite de couleur** au milieu de l’aile. Présente ? Ouvrez les aliments secs. Fils, poudre agglomérée, larve **blanchâtre à rosée** : la maison a bien sa source, il reste à la sortir.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte**, posée à plat : la différence de teinte se lit encore.' },
      },
      {
        nom: 'À l’étage : une paillette dorée',
        texte: 'Uniformément **dorée**, longue de **7 à 10 mm**, la **mite des vêtements** s’éloigne de la lumière. Un papillon qui tourne autour d’une lampe de chevet n’est donc probablement pas elle. L’adulte ne se nourrit pas ; ses larves, **blanc crème**, entament les fibres animales et restent près d’elles.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dorée, sans motif, elle fuit la lampe au lieu d’y venir.' },
      },
      {
        nom: 'Dans l’armoire : la preuve sur la laine',
        texte: 'Trous de tailles inégales, surface tondue, **tubes de soie**, petites crottes **assorties au tissu**. Les cols, les revers et les coutures sont touchés avant le reste. En l’absence de soie, et avec des mues velues, il s’agit plutôt d’un **anthrène**. Il partage la même maison et la même laine, mais se cherche ailleurs.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine abîmé** : la soie et les crottes teintées signent la mite des vêtements.' },
      },
    ],
  },
  local: {
    titre: 'Ce que l’isolement change face aux mites à Marnes-la-Coquette',
    paras: [
      '**L’avantage : un seul foyer à éteindre.** Dans une maison entourée de jardin, personne ne ramène les papillons après votre tri. Pas de coordination entre étages, pas de réunion de copropriété, pas d’attente. Une source trouvée et un traitement complet peuvent clore le dossier. C’est aussi pourquoi un échec répété a un sens précis : il reste quelque chose, quelque part, entre votre cave et vos tuiles.',
      '**La contrepartie : la surface à fouiller.** Plus d’un logement habité sur deux, **54,0 %**, compte ici au moins cinq pièces (Insee, 2023). S’y ajoutent le garage, l’abri, la buanderie. Un chapeau oublié, une écharpe tombée derrière un meuble, un tapis roulé au sous-sol suffisent aux larves. Nous établissons donc la liste des lieux avec vous avant d’en commencer la visite, dépendances comprises.',
      '**Le facteur temps.** **20,2 %** des ménages marnois vivent à la même adresse depuis trente ans au moins (Insee, 2023). Une maison où l’on reste conserve les objets de plusieurs vies. Aucun mal à cela, à condition de savoir où sont les lainages. L’université du Kentucky observe que les vêtements portés régulièrement sont rarement atteints : ce sont les autres qu’il faut retrouver.',
      '**Le faux coupable : la forêt.** Wikipédia classe Marnes parmi les communes les plus boisées de la région parisienne. Des papillons du soir peuvent en venir sans menacer vos placards. Notre mite de cuisine dépend de votre chauffage, avec environ **20 °C** pour donner des adultes, et non de la lisière. Un seul lien existe entre dehors et dedans : les plumes d’un nid et les graines que l’on destine aux oiseaux.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Marnes-la-Coquette (92430) : une maison, un plan, quatre moments',
    etapes: [
      { t: 'Avant : l’échange', x: 'Des photos, un plan griffonné si vous voulez, la liste des annexes. Nous nommons l’insecte et donnons le prix : **120 € TTC** au départ pour une seule pièce, devis gratuit pour l’ensemble d’une propriété ([tarifs des traitements mites](/tarifs/mites)).' },
      { t: 'Pendant : la recherche', x: 'Nous partons de l’endroit où l’insecte a été vu et nous nous en éloignons par cercles : pièce, étage, niveau voisin, dépendance. Paquets, tapis, coffres, doublures, équipement d’équitation sont ouverts en votre présence.' },
      { t: 'Pendant : le traitement', x: '**Aspiration** des lames, des angles et des trous d’étagère, **vapeur sèche** là où le support l’admet, **froid** pour les textiles précieux. L’**insecticide professionnel** intervient en complément dans les fentes. Vos aliments, votre garde-robe et votre literie n’en reçoivent pas.' },
      { t: 'Après : la surveillance', x: 'Quelques **pièges à phéromones** dans la maison, relevés par vos soins, disent si des mâles volent toujours. Vous êtes couvert par une **garantie d’un an** : nouveau passage si besoin, attestation à la demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Marnes-la-Coquette (92430) : cinq maisons, cinq cas types',
    cas: [
      { t: 'La maison au grand tapis', x: 'Imaginons un salon de réception peu utilisé et un tapis de laine ancien. Au centre, tout va bien ; sous la console, la trame apparaît. Les deux faces sont aspirées, la vapeur est testée dans un angle, et le froid est proposé si les teintures la craignent. Le traitement de la pièce inclut les plinthes. Les rideaux sont vérifiés dans la foulée.' },
      { t: 'La sellerie dans la buanderie', x: 'Situation type d’un cavalier qui range tapis de feutre et couvertures à côté du linge. Des larves passent de l’un à l’autre. L’équipement est nettoyé puis enfermé, la buanderie traitée le long des plinthes, et les lainages de la famille contrôlés jusqu’à la dernière étagère.' },
      { t: 'L’office et ses réserves', x: 'Une maison fictive reçoit famille et amis aux fêtes et stocke noix, chocolat et farines. En février, des papillons. Les restes de décembre sont ouverts un par un ; deux paquets sont tissés. Le meuble vide est aspiré, chauffé à la vapeur, puis rempli de boîtes étanches.' },
      { t: 'La remise du fond du jardin', x: 'Des mites dans la cuisine, aucune denrée suspecte à l’intérieur. Dans ce cas supposé, le sac de graines des oiseaux dort dans la remise, porte entrouverte sur la terrasse. Le sac est évacué, la remise nettoyée, et la cuisine reçoit un traitement limité aux cocons.' },
      { t: 'La succession à trier', x: 'Une demeure attend ses héritiers, armoires pleines. Avant de partager manteaux et tapis entre plusieurs foyers, on vérifie qu’on ne partage pas aussi les larves. Nous examinons les textiles sur place, avant tout traitement, isolons les pièces atteintes et indiquons celles qui peuvent partir.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Marnes-la-Coquette : un toit, un payeur ?',
    paras: [
      'Le plus simple d’abord : **67,0 %** des ménages sont propriétaires de leur logement (Insee, 2023). Maison à vous, denrées à vous, décision à vous. Le devis vous est adressé et le traitement se cale sur votre agenda.',
      'Pour les **27,1 %** de locataires, la date d’arrivée des insectes départage. Introduits pendant l’occupation, ils sont en principe à la charge de celui qui habite. Présents à l’entrée, ils engagent le bailleur : la loi du 6 juillet 1989 (article 6) exclut de louer un logement où sévissent des nuisibles ou des parasites, et la notion de logement décent, sur service-public.fr, complète cette protection. Gardez vos photos et la copie de vos courriers.',
      'Dans les quelques immeubles et ensembles de villas, les espaces partagés dépendent du **syndic** ou de l’organisme gestionnaire. Leur désinsectisation peut figurer parmi les charges récupérables. Plus de précisions dans l’article [nuisibles et logement : la facture est pour qui ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Ma maison est isolée à Marnes-la-Coquette : comment des mites ont-elles pu entrer ?', a: 'Avec un achat ou un objet. Un paquet de farine peut contenir des œufs dès le magasin ; un tapis, un manteau d’occasion ou un carton de famille peut transporter des larves. Il y a aussi les plumes d’un nid sous le toit. Rien de tout cela ne suppose un voisin.' },
    { q: 'Le prix est-il plus élevé pour une grande propriété ?', a: 'Il suit le travail, pas l’adresse. Une pièce traitée coûte à partir de **120 € TTC**. Pour plusieurs niveaux ou des dépendances, nous préparons un devis gratuit, limité aux endroits réellement atteints ([tarifs mites](/tarifs/mites)).' },
    { q: 'Mes tapis de selle et couvertures de cheval risquent-ils d’être mangés ?', a: 'S’ils contiennent du feutre ou de la laine, oui, surtout rangés sales. La transpiration attire les larves. Lavez selon l’étiquette, séchez à fond et fermez dans un sac ou un coffre étanche. Contrôlez le cuir de la sellerie en même temps.' },
    { q: 'Les papillons de la forêt de Fausses-Reposes peuvent-ils pondre dans mes placards ?', a: 'Ceux qui s’égarent chez vous un soir d’été cherchent la lumière, pas votre semoule. Les mites dont parle cette page, celle des denrées et celle des vêtements, se développent à l’intérieur. Un doute se lève sur photo, gratuitement.' },
    { q: 'Faut-il inspecter l’abri de jardin et le garage ?', a: 'Oui, s’ils contiennent des croquettes, des graines, un tapis ou des vêtements de travail en laine. Les papillons vont et viennent par une porte ouverte. Traiter la maison en oubliant la remise laisse la source en activité.' },
    { q: 'Nous recevons du monde pour les fêtes : comment contrôler les provisions ensuite ?', a: 'Faites le compte début janvier : noix, amandes, chocolat, farines, fruits secs entamés. Ce qui reste passe en bocaux. Ce qui est douteux part. Une réserve de fête oubliée peut nourrir une génération avant le printemps.' },
    { q: 'Mes tapis anciens supportent-ils la vapeur ?', a: 'Cela dépend de la teinture et du nouage. Le technicien fait un essai sur une zone cachée. En cas de doute, le froid prend la suite, avec un emballage étanche et au moins deux semaines entre −18 et −20 °C, quand les dimensions le permettent.' },
    { q: 'Peut-on dormir dans la maison pendant le traitement ?', a: 'Oui dans les pièces non concernées. Une aspiration ou une vapeur sèche ne demandent pas de quitter les lieux. Après un insecticide appliqué dans les fentes, la pièce visée reste fermée le temps annoncé par le technicien.' },
    { q: 'Je suis locataire d’un appartement récent à Marnes : dois-je prévenir quelqu’un ?', a: 'Contrôlez d’abord vos denrées. Si la source est chez vous, traitez-la. Si tout est sain et que des papillons continuent d’apparaître, écrivez au bailleur ou au gestionnaire : en immeuble, une vérification des logements proches a du sens.' },
    { q: 'Où pond la mite des vêtements dans une maison ?', a: 'Sur ce que ses larves mangeront : une laine, une soie, une fourrure, un coussin de plumes, le dessous d’un tapis. Elle dépose 40 à 50 œufs, à l’écart de la lumière. Les pièces de passage l’intéressent peu.' },
    { q: 'Combien de temps des larves peuvent-elles passer inaperçues ?', a: 'Des mois. Le cycle de la mite des vêtements va d’un mois à deux ans et les larves restent dans l’ombre. Une maison où certaines armoires ne s’ouvrent qu’une fois l’an peut donc découvrir les dégâts longtemps après leur début.' },
    { q: 'Les larves blanches de ma farine sont-elles toxiques ?', a: 'La mite alimentaire n’est pas connue pour transmettre des maladies et ne pique pas. L’aliment n’est toutefois plus consommable : il contient soie, mues et déjections. Jetez-le. Pour une question de santé, voyez votre médecin.' },
    { q: 'Une bombe insecticide dans les combles suffirait-elle ?', a: 'Non. Elle ne retire ni les plumes, ni les tapis, ni les larves abritées dans leurs tubes. Mieux vaut trouver l’objet nourricier, le sortir, puis traiter les fentes avec précision. Nous vous déconseillons aussi tout aérosol près des denrées.' },
    { q: 'Que faire des boules à mites d’une vieille maison de famille ?', a: 'Retirez-les des armoires et n’en remettez pas. Celles au paradichlorobenzène relèvent d’un biocide interdit dans l’Union européenne depuis **2008**. Aérez la pièce, lavez les textiles, et faites contrôler la laine.' },
    { q: 'Le cèdre, la lavande, les huiles : lesquels choisir contre les mites ?', a: 'Aucun pour arrêter une infestation. L’université du Kentucky estime que le cèdre est rarement efficace, et un parfum laisse les larves en place. Le choix utile est ailleurs : laver, fermer, aspirer, contrôler.' },
    { q: 'Peut-on congeler un sac de graines pour oiseaux ?', a: 'Un petit sac, oui : quatre jours à **−18 °C** selon l’université du Kentucky. Un grand volume refroidit mal et prend la place de vos aliments. S’il est déjà rempli de fils, sortez-le de la propriété.' },
    { q: 'Comment distinguer un dégât de mite d’un dégât d’anthrène ?', a: 'La mite tisse, l’anthrène non. Cherchez des fils, des tubes ou des plaques de soie ; à défaut, des mues velues dans les tiroirs. La page du blog sur [les anthrènes et leur traitement](/blog/anthrenes-origine-traitement) montre ces différences en images.' },
    { q: 'Un seul passage suffit-il dans une maison individuelle ?', a: 'Il peut suffire quand la source est trouvée et que toutes les cachettes sont accessibles. Les pièges posés ensuite le confirment. Dans le cas contraire, la garantie d’un an prévoit un nouveau passage si besoin.' },
    { q: 'Vous déplacez-vous aussi dans les communes qui entourent Marnes-la-Coquette ?', a: 'Oui, chez chacune de vos voisines : [Garches](/mites/garches), [Vaucresson](/mites/vaucresson), [Ville-d’Avray](/mites/ville-d-avray), [Saint-Cloud](/mites/saint-cloud) et [Versailles](/mites/versailles). Pour une autre ville, passez par [la page mites en Île-de-France](/services/mites).' },
    { q: 'Comment préparer votre venue dans une propriété fermée par un portail ?', a: 'Donnez-nous l’accès, l’endroit où se garer et les pièces à ouvrir. Signalez un chien. Pour la date et le prix, appelez le **07 68 07 72 19** ou écrivez sur WhatsApp avec vos photos : le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Marnes-la-Coquette', 'densité, mairie, haras de Jardy, Villeneuve-l’Étang, forêt'),
    UKY_609,
    UKY_612,
    WIKI_EN_PLODIA,
    WIKI_PLODIA,
    WIKI_TINEOLA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Marnes-la-Coquette (92430) : l’essentiel pour une maison',
      points: [
        '**La source est très probablement chez vous** quand la maison n’a pas de mur mitoyen.',
        '**Elle est arrivée** avec un achat, un textile, un tapis ou un nid sous le toit.',
        '**À fouiller** : cuisine, étages, cave, combles, garage, remise.',
        '**À écarter** : les papillons de la forêt, attirés par vos lampes.',
        '**Coût** : dès 120 € TTC pour une pièce, devis gratuit pour la propriété ([tarifs](/tarifs/mites)).',
        '**Technique** : aspiration, vapeur sèche, froid, insecticide en appoint dans les fentes.',
        '**Disponibilité** : 7j/7, urgence, soir et dimanche au même prix ; garantie d’un an.',
      ],
    },
    barometre: 'Les nombres de cette page sont tous rattachés à une source publique, citée après les questions. À lire au calme : [l’origine des mites dans une cuisine](/blog/mites-alimentaires-cuisine) et [la prévention des mites dans les vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un visiteur ailé vous intrigue ? Avant de conclure à une infestation, passez-le au crible de notre page [reconnaître l’insecte en photos](/identifier-nuisible).',
    methodes: {
      titre: 'Vapeur, froid, aspiration : l’élimination des mites adaptée à une demeure',
      intro: 'Parquets anciens, tapis noués, cuisine moderne, remise en bois : une même propriété réunit des supports opposés. Nous combinons les moyens au lieu d’en appliquer un partout.',
      items: [
        { t: 'Sortir ce qui nourrit', x: 'Paquet, plume, tapis condamné, lainage irrécupérable. Dans une maison isolée, ce geste a un effet immédiat : rien ne vient réapprovisionner les larves.' },
        { t: 'Aspirer lentement', x: 'Joints de parquet, dessous de radiateur, coffres, bord des moquettes. L’aspiration prépare toutes les étapes suivantes et retire déjà une partie des œufs et des cocons.' },
        { t: 'Chauffer sans mouiller', x: 'La vapeur sèche dépose très peu d’eau. Elle s’emploie sur les étagères, les bois en bon état et les tapis testés au préalable, jamais sur une finition fragile.' },
        { t: 'Laisser le froid agir', x: 'Fourrure, soie, uniforme ancien : deux semaines au minimum, bien emballés. C’est long, mais ni l’eau ni la chaleur ne touchent la fibre.' },
        { t: 'Traiter les fentes', x: 'Un insecticide professionnel peut finir le travail dans les plinthes et les interstices. Il reste une solution d’appoint, posée par un technicien certifié.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation à l’échelle de Marnes-la-Coquette',
      items: [
        { t: 'Un seul interlocuteur', x: 'Celui qui étudie vos photos connaît votre maison quand le technicien arrive. Vous n’avez pas à tout raconter deux fois.' },
        { t: 'Un tour complet', x: 'Dépendances incluses, si vous le souhaitez. La recherche ne s’arrête pas au seuil de la cuisine.' },
        { t: 'Un village, de la discrétion', x: 'Dans une commune de cette taille, une camionnette se remarque. La nôtre peut venir sans inscription.' },
        { t: 'Un devis sans surprise', x: 'Il est établi avant le déplacement et ne tient compte ni du jour ni de l’heure.' },
        { t: 'Des gestes prudents', x: 'Essai avant vapeur, protection des sols, avis d’un nettoyeur spécialisé pour une pièce de grande valeur.' },
        { t: 'Un suivi d’un an', x: 'Garantie, pièges, attestation : le dossier reste ouvert le temps nécessaire.' },
      ],
    },
    attente: {
      titre: 'En attendant notre passage à Marnes-la-Coquette',
      faire: [
        'Fermer les **fenêtres le soir** pour ne pas mêler les papillons du dehors à ceux du dedans.',
        'Inscrire sur une feuille **toutes les annexes** de la maison.',
        'Mettre en **sac noué** la denrée où se voient des fils.',
        'Isoler l’**équipement en laine ou en feutre** dans un emballage étanche.',
        'Photographier le **tapis, l’étagère ou le col** avant de les nettoyer.',
      ],
      eviter: [
        'Transférer des **textiles suspects** dans la remise, puis les y oublier.',
        'Traiter les combles à l’**aérosol**.',
        'Prêter ou donner un **manteau** avant de l’avoir contrôlé.',
        'Vider les **provisions intactes** par précaution : regardez-les d’abord.',
        'Toucher un **nid occupé** : attendez le départ des oiseaux.',
      ],
      note: 'Deux mites, une maison : pour savoir laquelle vous observez, consultez [les critères qui les séparent](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    },
    tarifsIntro: 'À Marnes-la-Coquette, le nombre de pièces impressionne plus que le nombre de foyers. Le devis se fonde sur le second : ce qui est atteint, ce qui doit être sauvé, ce qui reste à contrôler.',
    garantie: {
      titre: 'Après le traitement à Marnes-la-Coquette : un an de garantie contre les mites',
      paras: [
        'Un papillon peut naître encore d’un cocon ancien. Dans une maison sans voisin, sa présence s’interprète aisément : s’il est le dernier, le calme revient ; si d’autres suivent avec des larves, une source nous a échappé.',
        'Vous nous prévenez, nous revenons si besoin, et la recherche s’étend aux endroits laissés de côté la première fois. Cette couverture d’**un an** va de pair avec des denrées en contenants fermés et des lainages lavés avant leur mise au repos.',
      ],
    },
    pros: {
      titre: 'Chevaux, réceptions, musées : les professionnels et les mites à Marnes-la-Coquette',
      intro: 'Peu d’entreprises, mais des métiers où la laine, le feutre, le grain et les tissus anciens tiennent une vraie place.',
      items: [
        { t: 'Écuries et centres équestres', x: 'Selleries, coffres, stocks de céréales : contrôle des feutres et des couvertures, conseils de rangement, traitement des fentes en dehors de la présence des animaux.' },
        { t: 'Lieux de réception', x: 'Tentures, nappages, tapis et réserve de cuisine s’inspectent entre deux événements. Côté denrées, le règlement (CE) n° 852/2004 impose la maîtrise des nuisibles.' },
        { t: 'Collections et patrimoine', x: 'Uniformes, étoffes, sièges garnis : nous proposons une inspection et des méthodes sans produit, en accord avec le responsable des objets.' },
        { t: 'Gestionnaires de résidences', x: 'Pour les immeubles récents, contrôle de logements voisins et compte rendu lot par lot, avec un devis unique.' },
      ],
    },
    prevention: {
      titre: 'Protéger une maison des mites à Marnes-la-Coquette : cinq règles simples',
      items: [
        { t: 'Contrôler ce qui entre', x: 'Tapis chiné, carton de famille, sac de graines : on ouvre et on regarde sur le perron, avant de franchir le seuil.' },
        { t: 'Réserver des boîtes étanches', x: 'À la cuisine comme au garage. Les croquettes et les céréales y ont droit autant que la farine.' },
        { t: 'Nettoyer l’équipement de plein air', x: 'Laine, feutre et cuir retrouvent leur place une fois propres et secs, dans un rangement clos.' },
        { t: 'Inspecter le dessous', x: 'Soulever les tapis et déplacer les coffres à chaque changement de saison. L’aspirateur suit.' },
        { t: 'Penser à la toiture', x: 'Faire retirer les nids vides quand la saison de nidification est passée, et refermer l’accès.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Marnes-la-Coquette (92430) : une ligne directe',
      paras: [
        'Des invités attendus, une réserve envahie, un tapis de famille qui s’effiloche : même au village, une **urgence** mites peut tomber un dimanche. Isolez l’objet ou le paquet, laissez le reste en place, et décrivez-nous la maison en deux phrases.',
        'Un **exterminateur de mites** vous répond au **07 68 07 72 19** ou sur WhatsApp, 7 jours sur 7. Il chiffre le traitement, vous donne les premières consignes et organise la route jusqu’à Marnes-la-Coquette.',
      ],
    },
    mairieNote: 'À Marnes-la-Coquette, la **mairie** ne traite pas les mites d’une maison particulière. Le traitement se commande par l’occupant, le **bailleur** ou, pour un espace partagé, le **syndic**. Un signalement au service d’hygiène se justifie pour un bien insalubre ou délaissé.',
  },
}

export default fiche
