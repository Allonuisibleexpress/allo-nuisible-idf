// Mites à Saint-Cyr-l’École (25/12/2026). Angle : la filière. De l’épi à l’assiette, de la toison au manteau : à quel maillon la mite s’est-elle glissée ? La ville a sa sculpture de l’Épi d’or et ses cultures au nord.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-cyr-l-ecole.txt, infos.py et insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78545', 'Saint-Cyr-l’École')
const INSEE = { label: 'Insee, dossier complet, Saint-Cyr-l’École (78545) : logements par type et époque, emménagement, hébergements, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78545' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un grain devient semoule, farine, puis biscuit. Une toison devient fil, tissu, puis manteau. À chaque maillon, une mite peut s’inviter. À Saint-Cyr-l’École, dont l’entrée est signalée par un grand épi doré, nous remontons ces deux filières pour trouver l’endroit exact où l’insecte s’est installé, avant de traiter.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Cyr-l’École (78210) : du grain au biscuit, de la laine au manteau',
    paras: [
      'Les deux mites de la maison suivent chacune une filière. Celle de la cuisine s’attache au **végétal sec** : épi décoratif, graine, farine grossière, pâtes, chocolat, croquettes. Celle de la penderie s’attache à l’**animal** : laine, soie, plume, fourrure, feutre, cuir. Aucune ne change de camp. Dès que l’on sait laquelle vole, la moitié du logement sort de l’enquête.',
      'Reste à trouver le maillon. Une semoule rangée depuis l’automne, un plaid au fond d’un coffre, le sac de graines du balcon : le métier de notre **société de désinsectisation** est de parcourir la filière dans l’ordre, jusqu’au produit où les larves se nourrissent. C’est lui que l’on retire. Le traitement s’occupe ensuite de ce qu’elles ont laissé dans les fentes, les plinthes et les rails.',
      'Nous venons de **Saint-Maurice** par l’A86, avec des techniciens **Certibiocide**, week-ends et soirées compris, au même prix. Votre visiteur ne vole pas et ne tisse pas ? Lisez la page des [punaises de lit à Saint-Cyr-l’École](/punaises-de-lit/saint-cyr-l-ecole) pour les boutons du matin, ou celle de la [dératisation à Saint-Cyr-l’École](/deratisation/saint-cyr-l-ecole) pour des paquets grignotés de l’extérieur.',
    ],
  },
  chiffres: [
    { valeur: '31,5 %', texte: 'des résidences principales de la ville datent de 2006 à 2020 : une cuisine récente a, elle aussi, des trous d’étagère et des paquets ouverts.', source: INSEE },
    { valeur: '40,3 %', texte: 'des ménages ont emménagé depuis moins de cinq ans : chaque carton déplacé fait voyager un bout de filière.', source: INSEE },
    { valeur: '−18 °C', texte: 'pendant quatre jours : le régime à imposer à un petit sac de graines dont on doute.', source: UKY_612 },
    { valeur: '20 °C', texte: 'environ, c’est la chaleur qu’il faut au papillon de la mite alimentaire pour paraître : un logement chauffé la fournit tout l’hiver.', source: WIKI_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Saint-Cyr-l’École : quel maillon contrôler, de la gare à l’Épi d’Or',
    intro: 'La ville s’étire de la **plaine de Versailles**, au nord, jusqu’au plateau, au-delà des voies ferrées. Huit logements sur dix y sont des appartements. Voici, lieu par lieu, le maillon que nous vérifierions d’abord.',
    zones: [
      {
        nom: 'L’Épi d’Or, sur le plateau',
        texte: 'Le quartier porte le nom de l’objet le plus suspect d’un salon. Un bouquet de **blé séché**, une couronne de fleurs, un épi de maïs accroché au mur : la mite alimentaire y trouve un grain complet, jamais déplacé, jamais ouvert. C’est le **premier maillon** de la filière et le dernier que l’on pense à vérifier. Secouez la composition au-dessus d’un papier clair. Si une poudre et des fils tombent, le foyer n’est pas dans votre placard.',
        photo: photoVille('saint-cyr-l-ecole', 'epi-d-or.jpg', 'La haute sculpture de l’Épi d’or, colonne grise à tête jaune, au bord d’une route', 'L’**Épi d’or** de Saint-Cyr-l’École : un épi décoratif, à la maison, peut nourrir des mites pendant que l’on trie la farine.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Cyr-l%27%C3%89cole_L%27%C3%89pi_d%27Or.JPG'),
      },
      {
        nom: 'Le quartier de la gare',
        texte: 'RER C, lignes N et U, tram T13 : la gare de **Saint-Cyr** voit passer quantité de voyageurs, donc de valises. Un sac de voyage peut contenir un paquet de noix entamé ou une écharpe de laine roulée au fond. Le maillon à surveiller ici est le **transport** : videz le bagage au retour, secouez la doublure, ne le rangez pas plein sur l’armoire. Nous vérifions ces sacs en même temps que la penderie, car un traitement du meuble ne sert à rien si la source voyage avec vous.',
        photo: photoVille('saint-cyr-l-ecole', 'gare.jpg', 'La gare de Saint-Cyr, sa tour vitrée et un bus stationné devant', 'La **gare de Saint-Cyr** : un bagage rangé plein peut garder une laine ou un aliment oublié.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Saint_Cyr_-_Saint-Cyr-l%27%C3%89cole_(FR78)_-_2022-07-09_-_3.jpg'),
      },
      {
        nom: 'Autour du lycée militaire',
        texte: 'Un lycée, c’est du linge qui part et qui revient. Quand un élève rentre avec un manteau de drap, un béret ou une couverture, ces pièces rejoignent l’armoire familiale, parfois sans lavage. Or les larves de la mite des vêtements vont vers la **transpiration**, au col et aux poignets. Le maillon fragile est l’**intervalle** : un lainage qui attend la rentrée suivante doit attendre propre, sec et enfermé.',
        photo: photoVille('saint-cyr-l-ecole', 'ecole-militaire.jpg', 'Les longs bâtiments à toit d’ardoise du lycée militaire de Saint-Cyr-l’École', 'Le **lycée militaire** : manteaux, bérets et couvertures de laine se nettoient avant l’été, pas après.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Cyr-l%27%C3%89cole_%C3%89cole_militaire1.JPG'),
      },
      {
        nom: 'Les résidences récentes',
        texte: 'Une part importante du parc est sortie de terre après 2006. On imagine l’immeuble neuf à l’abri ; il l’est de l’histoire, pas des courses. La mite de cuisine arrive **dans le paquet**, à la fin de la chaîne, et trouve des placards tempérés, percés de trous réguliers où un cocon tient très bien. Le jour de l’emménagement, un tour d’aspirateur dans ces trous vaut mieux qu’un coup d’éponge sur la tablette.',
      },
      {
        nom: 'Le nord, entre le ru de Gally et l’aérodrome',
        texte: 'Cultures et pistes occupent cette partie peu bâtie. Pour les maisons les plus proches, la tentation est de désigner les champs. Rien ne permet de l’affirmer : la mite alimentaire vit de grain **stocké**, sec, à l’abri. Le maillon utile est celui de l’abri de jardin, si l’on y garde des graines pour les oiseaux ou les croquettes de l’animal. Côté toiture, un nid déserté offre ses plumes à la mite des vêtements.',
      },
    ],
  },
  especes: {
    titre: 'Mites à Saint-Cyr-l’École : la filière végétale et la filière animale en photos',
    intro: 'Un œil sur l’aile, un œil sur le lieu, et vous savez dans quelle filière chercher. Les deux premières images concernent la cuisine, les deux suivantes la garde-robe.',
    items: [
      {
        nom: 'Filière du grain : la pyrale au repos',
        texte: 'Un papillon étroit, dont l’aile change nettement de couleur vers son milieu : **gris clair**, puis **cuivré**. On le croise au plafond, sur un rideau, près de la hotte. Lui ne touche pas à vos réserves : seule sa descendance s’en nourrit. Il est le produit fini d’une larve qui, quelques semaines plus tôt, vivait dans une farine, un sachet de fruits secs ou une tablette de chocolat.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs**, bout de chaîne d’une larve nourrie au grain, à la noix ou au chocolat.' },
      },
      {
        nom: 'Filière du grain : l’insecte sec dans le placard',
        texte: 'Trouvé sur une tablette, l’adulte mort donne une adresse approximative. Le produit coupable est rarement loin. Il se reconnaît à des **grains reliés par de la soie**, à une poussière anormale au fond de l’emballage, parfois à une larve rosâtre qui marche déjà vers la hauteur pour s’y transformer.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** : son aile à deux tons suffit à classer l’affaire côté cuisine.' },
      },
      {
        nom: 'Filière de la laine : la petite dorée',
        texte: 'Un centimètre au plus, couleur de paille brillante, elle **évite la lumière**. Sa cousine de la cuisine traverse la pièce en volant ; elle préfère se glisser entre deux cintres. Elle dépose **40 à 50 œufs** sur la fibre même que mangeront ses larves. Une seule vue en plein jour, sur un tapis ou un fauteuil, justifie de tout retourner.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : une teinte unie, sans la limite cuivrée de la mite de cuisine.' },
      },
      {
        nom: 'Filière de la laine : le produit abîmé',
        texte: 'Trous, zones pelées, grains sombres ou colorés selon la teinture : la larve signe toujours au même endroit, là où elle a mangé. Repérez aussi ses **fourreaux de soie**, collés dans une couture. L’anthrène laisse une signature proche, avec des **mues velues** à la place des fils. La différence change la recherche, d’où l’intérêt d’une photo.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine rongé** : la dernière étape de la filière, celle que l’on découvre en premier.' },
      },
    ],
  },
  local: {
    titre: 'À quel maillon les mites entrent-elles dans un logement saint-cyrien ?',
    paras: [
      '**Avant l’achat.** Un aliment peut être contaminé bien avant d’atteindre votre cuisine, et les **farines à gros grain** plaisent plus que les autres. Vous n’y pouvez rien, et le commerçant ne peut pas tout voir. En revanche, vous choisissez ce qui se passe au retour des courses : un bocal à joint enferme le problème avec le produit, un sachet replié le libère dans tout le meuble.',
      '**Pendant le déménagement.** Quatre ménages sur dix ont pris leurs clés depuis moins de cinq ans. Un déménagement transporte des épices, des pâtes, des plaids, des chapeaux, et mélange tout cela dans des cartons que l’on n’ouvre pas tous. Si un carton de lainages attend au fond d’un placard depuis votre arrivée, il a eu largement le temps de passer du statut de réserve à celui d’élevage.',
      '**Pendant le stockage.** C’est le maillon le plus long, et celui où presque tout se joue. La larve de la mite des vêtements prend **d’un mois à deux ans** pour se développer, selon ce qu’elle trouve et la chaleur ambiante. Un manteau qui ne bouge pas d’un hiver à l’autre lui convient à merveille. Une veste portée chaque semaine l’attire bien moins. C’est aussi pour cette raison qu’un traitement limité à la penderie échoue parfois : le stock oublié se trouve dans le coffre du lit, sur l’armoire ou dans la valise.',
      '**Après usage.** Reste ce que l’on ne considère plus comme de la nourriture ni comme un vêtement : miettes de croquettes sous la gamelle, chute de feutre d’un bricolage, vieux coussin de plumes promu panier du chat, tapis usé descendu à la cave. Pour les deux insectes, un rebut garde toute sa valeur. Nous terminons donc l’inspection par ces objets sans statut, qui bouclent la filière.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Saint-Cyr-l’École (78210) : quatre contrôles le long de la chaîne',
    etapes: [
      { t: 'Contrôle 1 : quelle filière ?', x: 'Votre photo suffit en général. Végétale ou animale, la réponse désigne la pièce à inspecter, écarte les autres et permet d’annoncer un prix, **120 € TTC au départ** pour une cuisine ou un dressing. Les grands logements et les locaux professionnels reçoivent un devis, toujours gratuit ([prix du traitement anti-mites](/tarifs/mites)).' },
      { t: 'Contrôle 2 : quel maillon ?', x: 'Le technicien suit les produits du plus brut au plus transformé : graines, farines, pâtes, biscuits d’un côté ; tapis, couvertures, tricots, costumes de l’autre. Il note ce qui est sain, met de côté ce qui ne l’est pas, et cherche les cocons là où la larve est partie se transformer.' },
      { t: 'Contrôle 3 : quel procédé ?', x: 'Une étagère s’**aspire** puis se passe à la **vapeur sèche**. Un cachemire va au **froid**. Une rainure profonde peut recevoir un **insecticide professionnel**, en quantité limitée et à distance des aliments, du linge et du couchage. Chaque traitement est choisi avec vous, avec ses avantages et ses contraintes.' },
      { t: 'Contrôle 4 : la chaîne est-elle rompue ?', x: 'Un **piège à phéromones** vérifie qu’aucun mâle ne circule. Vous recevez une attestation, utile pour une agence ou un syndic, et vous êtes couvert un an : si des larves reparaissent, le technicien revient.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Saint-Cyr-l’École (78210) : cinq situations types à remonter',
    cas: [
      { t: 'De la couronne de blé au plafond', x: 'Situation type : des larves au plafond du séjour, aucune dans la cuisine. La décoration suspendue au-dessus du buffet perd une fine poudre. Elle est retirée dans un sac fermé, l’angle du mur est aspiré, les fentes du buffet traitées. Le placard à provisions n’avait rien.' },
      { t: 'Du paquet de couscous au studio voisin', x: 'Deux logements séparés par une cloison, dans une résidence. Le premier garde un grand sac de semoule, le second voit les papillons. Dans ce cas imaginé, tout se règle en visitant les deux : l’un perd son sac, l’autre ses soupçons, et les deux cuisines sont traitées.' },
      { t: 'Du drap de laine à la penderie', x: 'Un caban de drap, rangé tel quel à la fin d’une année scolaire. À la reprise, le col est clairsemé. Le caban part au nettoyage à sec, ses voisins de cintre sont examinés un à un, puis le fond du meuble et la plinthe reçoivent le traitement.' },
      { t: 'Du sac de graines au garage', x: 'Des mangeoires au jardin, un sac entamé, un garage attenant à la cuisine. Les papillons passent sous la porte. Le sac est éliminé et les tablettes sont aspirées. La provision suivante, plus petite, séjourne quatre jours au congélateur avant d’être versée dans un bidon étanche.' },
      { t: 'Du tapis de famille au salon neuf', x: 'Un appartement récent, un tapis hérité, des bords qui s’effilochent sous le canapé. Ce n’est pas l’immeuble qui a apporté la mite. Les deux faces du tapis sont aspirées, puis traitées selon la fibre et la teinture ; le parquet et les plinthes suivent.' },
    ],
  },
  quiPaie: {
    titre: 'Facture d’un traitement anti-mites à Saint-Cyr-l’École : le maillon désigne le payeur',
    paras: [
      'Si le maillon fautif est **à vous**, la dépense aussi. Un aliment acheté, un vêtement rangé, un tapis reçu en cadeau : l’usage du logement relève de son occupant, et l’on ne peut pas demander à un propriétaire de surveiller un garde-manger.',
      'Si le maillon est **antérieur au bail**, la charge se déplace. La loi du 6 juillet 1989, à son article 6, oblige le bailleur à fournir un logement décent, sans espèces nuisibles ni parasites. Avec 57,3 % de ménages locataires dans la commune (Insee, 2023), le conseil vaut pour une foule de foyers : inspectez les meubles vides à l’état des lieux et faites écrire ce que vous y trouvez.',
      'Si le maillon est **commun**, toiture, cave collective, local à vélos où traîne une vieille moquette, c’est au syndic d’agir. Le propriétaire peut ensuite répercuter la désinsectisation des parties communes dans les charges. Pour savoir quoi écrire et à qui, consultez [nuisibles : qui paie, en location comme en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À combien revient un traitement des mites à Saint-Cyr-l’École ?', a: 'Une pièce se traite **dès 120 € TTC**. Le devis d’un appartement complet, d’une maison ou d’un local est gratuit et tient compte du nombre de produits et de textiles à contrôler ([voir les tarifs](/tarifs/mites)).' },
    { q: 'Mon bouquet de blé séché peut-il être à l’origine des papillons ?', a: 'Oui. Les épis et les fleurs séchées figurent parmi les hôtes de la mite alimentaire. Examinez la composition au-dessus d’une feuille blanche. Des fils ou une poudre signalent des larves : sortez-la du logement dans un sac noué.' },
    { q: 'Mon immeuble a moins de dix ans : comment des mites ont-elles pu entrer ?', a: 'Avec vos affaires, tout simplement. L’âge du bâtiment ne filtre ni les courses, ni les cartons, ni un tapis de famille. Dans le neuf, regardez les perçages réguliers des meubles de cuisine : ce sont d’excellentes cachettes à cocons. Un appartement vide et neuf n’a rien à leur offrir ; tout dépend ensuite de ce que l’on y apporte.' },
    { q: 'Les cultures de la plaine de Versailles attirent-elles les mites chez moi ?', a: 'Rien ne permet de le dire. La mite de cuisine se nourrit de denrées sèches entreposées, pas de blé sur pied. Le sac de graines de votre abri est une piste bien plus sérieuse que le champ d’en face.' },
    { q: 'Mon enfant est interne : que faire de ses affaires de laine à son retour ?', a: 'Lavez ou faites nettoyer tout de suite ce qui a été porté, videz les poches, secouez la valise dehors. Un manteau propre et sec se garde dans une housse fermée. La sueur du col est ce qui attire les larves.' },
    { q: 'Je loue un meublé près de la gare : quels textiles vérifier entre deux locataires ?', a: 'Plaids, coussins, tapis, dessus-de-lit et couvertures d’appoint, surtout s’ils contiennent de la laine ou des plumes. Regardez aussi le placard de cuisine : un fond de riz laissé par le précédent séjour peut nourrir une génération.' },
    { q: 'Un vol de papillons le soir dans la résidence : comment savoir d’où il vient ?', a: 'Comparez les cuisines. Celle où l’on trouve des larves, et pas seulement des adultes, est la plus proche du foyer. Un message dans le hall ou un mot au gardien permet de gagner du temps, et d’organiser un traitement commun si deux logements sont touchés.' },
    { q: 'Quels aliments résistent aux mites ?', a: 'Les conserves, les liquides et tout ce qui se trouve dans un contenant vraiment étanche. Le chocolat, le thé, les épices et le lait en poudre, en revanche, font partie des denrées touchées, même si l’on pense d’abord à la farine.' },
    { q: 'Une farine complète est-elle plus exposée qu’une farine blanche ?', a: 'Oui, plutôt : l’université du Kentucky signale une préférence pour les **farines grossières**. Achetez-la en petit paquet, gardez-la en bocal et finissez-la avant d’en racheter.' },
    { q: 'Comment nettoyer les trous des étagères ?', a: 'Avec l’embout le plus fin de l’aspirateur, trou par trou, puis sous les taquets et dans les charnières. Un chiffon humide passe par-dessus les cocons sans les enlever. Videz le sac dehors ensuite.' },
    { q: 'La vapeur sèche abîme-t-elle les meubles ?', a: 'Tout dépend du revêtement. Un panneau mal scellé ou un bois ciré la supporte mal ; un carrelage ou une étagère métallique, très bien. Le technicien essaie sur un coin caché, puis décide de poursuivre ou de changer d’outil.' },
    { q: 'Mon écharpe en soie est-elle concernée ?', a: 'Oui, la soie est une fibre animale, comme la laine et le cachemire. Le coton et le lin, d’origine végétale, ne figurent pas au menu des larves. Un mélange de fibres peut être attaqué pour sa part de laine.' },
    { q: 'Combien de jours de congélation pour une couverture ?', a: 'Pas des jours, des semaines : **deux au minimum**, avec un appareil réglé entre −18 et −20 °C et un sac étanche. C’est la recommandation d’English Heritage pour les textiles. Une couverture épaisse doit entrer sans être tassée.' },
    { q: 'Peut-on pulvériser un insecticide directement dans l’armoire remplie ?', a: 'Non. L’université du Kentucky déconseille d’en mettre sur les vêtements et la literie. L’armoire se vide, les textiles suivent leur propre soin, et le produit, si nécessaire, reste dans les joints et les fentes.' },
    { q: 'Le cèdre et les anciennes boules forment-ils une bonne barrière ?', a: 'Le cèdre, rarement. Quant aux boules de paradichlorobenzène, elles sont proscrites comme biocide dans l’Union européenne depuis 2008. Une barrière sérieuse, c’est un vêtement lavé dans une housse étanche, et un foyer traité.' },
    { q: 'À quoi sert un piège s’il ne tue pas toutes les mites ?', a: 'À mesurer. Il capture des **mâles** d’une seule espèce, ce qui permet de voir si la population décline après le traitement. Utilisé seul, il laisse les femelles pondre et les larves manger.' },
    { q: 'Les mites sont-elles dangereuses pour un bébé ou un animal ?', a: 'Elles ne piquent pas et ne sont pas connues pour transmettre une maladie. Celle des vêtements peut provoquer des réactions allergiques. Ne donnez pas un aliment contenant des larves et parlez-en à un professionnel de santé en cas de symptôme.' },
    { q: 'Que se passe-t-il si je revois une larve après votre passage ?', a: 'Photographiez-la et prévenez-nous. Elle peut venir d’un produit oublié, d’un vêtement remis en place sans soin ou d’une fente non détectée. Un seul traitement suffit quand la source a disparu ; il faut chercher de nouveau quand elle est toujours là. La garantie court sur douze mois : nous reprenons la filière depuis le début et retraitons si besoin.' },
    { q: 'Travaillez-vous aussi autour de Saint-Cyr-l’École ?', a: 'Oui, dans les communes limitrophes : [mites à Versailles](/mites/versailles), [mites à Bois-d’Arcy](/mites/bois-d-arcy), [mites à Guyancourt](/mites/guyancourt) et [mites à Montigny-le-Bretonneux](/mites/montigny-le-bretonneux). La méthode générale est décrite sur [notre page mites](/services/mites).' },
    { q: 'Comment obtenir un devis sans attendre une visite ?', a: 'Envoyez trois images sur WhatsApp : l’insecte, l’endroit, la pièce. Ou appelez le **07 68 07 72 19**. Nous vous répondons avec un prix, et le devis ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Saint-Cyr-l’École', 'plaine de Versailles, Épi d’Or, gare, aérodrome, lycée militaire'),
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
      titre: 'Se débarrasser des mites à Saint-Cyr-l’École (78210) : la filière en 7 points',
      points: [
        '**Deux matières premières** : le grain sec d’un côté, la fibre animale de l’autre.',
        '**Un maillon coupable** : le produit où les larves mangent, parfois une simple décoration.',
        '**Une priorité** : retirer ce produit, puis traiter les fentes alentour.',
        '**Des soins par matière** : aspiration, vapeur sèche, froid, insecticide localisé.',
        '**Un point de départ** : 120 € TTC pour une pièce ([tarifs mites](/tarifs/mites)).',
        '**Une disponibilité** : urgence traitée 7j/7, sans majoration du soir ou du dimanche.',
        '**Une suite** : piège de contrôle, attestation, garantie de douze mois.',
      ],
    },
    barometre: 'Températures, tailles et durées citées sur cette page proviennent des sources listées à la fin. Deux lectures complètent chaque filière : [les mites dans les aliments](/blog/mites-alimentaires-cuisine) et [les mites dans les vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Filière incertaine ? Notre [comparatif des deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) tient en sept différences, et la page [identifier un nuisible](/identifier-nuisible) élargit aux autres insectes.',
    methodes: {
      titre: 'Élimination des mites à Saint-Cyr-l’École : un procédé par matière',
      intro: 'Bois, métal, laine, soie, carton : la matière touchée décide du procédé. Nous les pratiquons tous, et nous vous expliquons lequel nous écartons, et pourquoi.',
      items: [
        { t: 'Matières dures : l’aspiration', x: 'Tablettes, glissières, plinthes. Une buse étroite décroche les cocons et ramasse les œufs. Répétée dans les coins, elle prépare tous les autres traitements.' },
        { t: 'Matières qui aiment la chaleur : la vapeur sèche', x: 'Carrelage, métal, certaines moquettes. Elle atteint ce que l’on ne voit pas dans une trame, sans laisser de produit derrière elle.' },
        { t: 'Matières délicates : le froid', x: 'Soie, plume, fourrure, cachemire. Deux semaines au minimum, à −18 °C ou moins, dans un emballage que l’humidité ne traverse pas.' },
        { t: 'Joints et vides : l’insecticide ciblé', x: 'Dernier recours pour les larves enfouies dans un bâti ou derrière un meuble fixe. Le traitement est appliqué par un technicien Certibiocide, pièce libérée le temps indiqué.' },
        { t: 'L’air ambiant : le piège à phéromones', x: 'Il ne soigne aucune matière. Il raconte simplement ce qui vole encore, et pendant combien de temps.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi notre société de désinsectisation pour vos mites à Saint-Cyr-l’École',
      items: [
        { t: 'Une méthode qui se suit', x: 'Du brut au transformé, vous voyez où nous en sommes et ce qu’il reste à vérifier.' },
        { t: 'Un tarif sans surprise', x: 'Annoncé d’après vos photos, dès 120 € TTC, soirée et jours fériés au même niveau.' },
        { t: 'Le logement récent pris au sérieux', x: 'Nous connaissons les perçages, les coulisses et les coffres des cuisines équipées, là où un cocon se loge.' },
        { t: 'Le respect du linge', x: 'Aucun insecticide sur un tissu ou un matelas. Le lavage, le nettoyage à sec ou le froid s’en chargent.' },
        { t: 'Une arrivée discrète', x: 'Sur simple demande, le véhicule ne porte aucune mention.' },
        { t: 'Un document à garder', x: 'Attestation nominative pour une agence, un syndic ou un service d’hygiène, plus un an de garantie.' },
      ],
    },
    attente: {
      titre: 'En attendant notre passage à Saint-Cyr-l’École : bloquer la chaîne',
      faire: [
        'Trier les produits du **plus brut** au plus transformé.',
        'Décrocher et inspecter toute **décoration végétale** sèche.',
        'Emballer le produit atteint et le porter **dehors**.',
        'Séparer les lainages **sains** des lainages douteux, sacs fermés.',
        'Prendre une **photo d’ensemble** de la pièce, puis un gros plan.',
      ],
      eviter: [
        'Traiter toute la maison au hasard avec un **fumigène**.',
        'Offrir le reste de graines ou de farine à un **voisin**.',
        'Coucher un tapis atteint **enroulé** derrière une porte.',
        'Superposer des pulls propres et des pulls **déjà portés**.',
        'Se contenter d’un coup d’**éponge** : le cocon reste dans la fente.',
      ],
      note: 'Dans la filière de la laine, un autre insecte se sert : l’anthrène, dont la larve est couverte de poils. Notre article [anthrènes, origine et traitement](/blog/anthrenes-origine-traitement) montre comment le reconnaître.',
    },
    tarifsIntro: 'Pour des mites à Saint-Cyr-l’École, une seule filière touchée coûte moins qu’un logement entier à reprendre. Dites-nous la pièce, la matière et l’étendue : le prix suit, avant tout déplacement.',
    garantie: {
      titre: 'Saint-Cyr-l’École : douze mois de garantie après l’élimination des mites',
      paras: [
        'Une chaîne rompue ne s’arrête pas à la seconde. Des cocons fermés avant l’intervention peuvent s’ouvrir encore, et vous verrez peut-être un adulte ou deux. Ils ne trouvent plus où pondre si le produit nourricier a disparu.',
        'Que faire si la série continue ? Appeler. Notre garantie d’**un an** prévoit le retour du technicien, une nouvelle lecture de la filière et un second traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Hôtels, cuisines et boutiques de Saint-Cyr-l’École : la filière professionnelle',
      intro: 'Quatre hôtels et deux résidences de tourisme, qui totalisent 747 lits, sont recensés par l’Insee dans la commune : autant à surveiller côté textiles que côté petit déjeuner. Nous établissons un devis par site.',
      items: [
        { t: 'Résidences et hôtels', x: 'Céréales du buffet, plaids, moquettes de couloir : deux filières sous le même toit. Inspection par étage et traitement entre deux arrivées.' },
        { t: 'Cuisines collectives', x: 'Réserve sèche passée en revue avec le chef, lots suspects isolés, fentes traitées à l’écart des denrées, dans l’esprit du règlement (CE) n° 852/2004 sur l’hygiène alimentaire.' },
        { t: 'Boutiques et pressings', x: 'Un vêtement confié peut arriver déjà colonisé. Nous contrôlons les portants, le stockage et le sol, après la fermeture si vous le souhaitez.' },
        { t: 'Agences et syndics', x: 'Vérification d’un appartement avant relocation, traitement d’un local commun, compte rendu utilisable en assemblée.' },
      ],
    },
    prevention: {
      titre: 'Garder les mites hors de la filière : cinq gestes pour les Saint-Cyriens',
      items: [
        { t: 'À l’achat', x: 'Regardez le fond du paquet en transparence et laissez celui dont le contenu colle.' },
        { t: 'Au rangement', x: 'Verre, métal ou plastique rigide à joint, avec la date, dès le retour à la maison.' },
        { t: 'À l’usage', x: 'Finissez une farine avant d’en ouvrir une autre, et videz les miettes du tiroir.' },
        { t: 'À la fin de l’hiver', x: 'Lavage à chaud quand l’étiquette le permet, nettoyage à sec sinon, puis housse close.' },
        { t: 'Au rebut', x: 'Un tapis usé ou un coussin crevé se jette vraiment : à la cave, il continue de nourrir.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Saint-Cyr-l’École (78210) : joindre un technicien 7j/7',
      paras: [
        'Un buffet d’hôtel, un lait infantile, un uniforme à remettre en état pour le lendemain : quand une date ou une santé est en jeu, parlez d’**urgence**. La ligne reste ouverte le soir, le samedi et le dimanche, sans supplément.',
        'Le **07 68 07 72 19** répond aussi sur WhatsApp. En quelques questions, votre **exterminateur** situe la filière, vous dit quoi retirer d’abord et vous propose un passage.',
      ],
    },
    mairieNote: 'À Saint-Cyr-l’École, la **mairie** n’organise pas de traitement contre les mites chez les particuliers. Tournez-vous vers le **propriétaire** du logement ou le **syndic** de l’immeuble. Le service d’hygiène intervient sur d’autres sujets, comme un logement insalubre ou un local laissé à l’abandon.',
  },
}

export default fiche
