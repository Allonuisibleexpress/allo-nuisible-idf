// Mites à Ablon-sur-Seine (25/12/2026). Angle : l’amont et l’aval. Dans la ville de l’écluse, le papillon est en aval, la source en amont : on remonte le courant avant de traiter.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/ablon-sur-seine.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94001', 'Ablon-sur-Seine')
const WIKI_VILLE = wiki('Ablon-sur-Seine', 'Seine, écluse, logement, gare')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le papillon qui traverse votre salon arrive de quelque part. À Ablon-sur-Seine, ville d’écluse, nous raisonnons comme au bord du fleuve : l’insecte visible est en aval, la source est en amont, dans un paquet, un tapis ou un nid. Nous remontons jusqu’à elle, puis nous traitons.',
  societe: {
    titre: 'Société de désinsectisation à Ablon-sur-Seine (94480) : remonter les mites à contre-courant',
    paras: [
      'Une infestation de mites coule toujours dans le même sens. En amont, une matière qui nourrit : farine ou fruits secs pour la **mite alimentaire**, laine, soie, fourrure ou plumes pour la **mite des vêtements**. Au milieu, des larves qui mangent sans bruit. En aval, des papillons, et vous qui les découvrez. Agir en aval fatigue sans rien régler ; notre **société de désinsectisation** remonte donc le trajet, maillon après maillon.',
      'Ablon se prête à cette lecture. La commune tient sur **1,14 km²** au bord de la rive gauche de la **Seine**, avec **5 988 habitants** (Insee). Son écluse est, d’après Wikipédia, la dernière du département de l’Essonne dans le sens du courant. En 2019, le parc de logements comptait **65,5 % d’appartements** et **32,9 % de maisons** : la source d’une invasion peut donc se trouver au garage d’un pavillon comme de l’autre côté d’une cloison.',
      'Le technicien **Certibiocide** part de notre base de Saint-Maurice, tous les jours de la semaine, au même prix le dimanche que le mardi. Il distingue aussi les insectes que l’on prend pour des mites : l’anthrène, dont la larve velue attaque les mêmes lainages ([anthrènes à Ablon-sur-Seine](/anthrenes/ablon-sur-seine)), ou les cafards, qui fuient au sol quand on allume ([cafards à Ablon-sur-Seine](/cafards/ablon-sur-seine)).',
    ],
  },
  chiffres: [
    { valeur: '1,14 km²', texte: 'pour toute la commune d’Ablon, soit 5 245 habitants au km² : une petite ville où les logements se touchent, sur les quais comme près de la gare.', source: GEO },
    { valeur: '65,5 %', texte: 'des logements ablonais étaient des appartements en 2019. Un papillon y change de palier plus facilement que de rue.', source: WIKI_VILLE },
    { valeur: '2 à 14 jours', texte: 'séparent la ponte de l’éclosion chez la mite alimentaire. L’amont se remplit vite, bien avant que l’aval ne s’agite.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'environ, au maximum, pour une larve de mite des vêtements. C’est elle qui troue la laine, et non le papillon doré.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'D’où viennent les mites à Ablon ? Cinq points de départ, du quai à la voie ferrée',
    intro: 'Nous avons relu la carte d’Ablon avec une seule question : dans ce type de logement, où la source peut-elle se trouver ? Les réponses ci-dessous sont des pistes de recherche, à vérifier chez vous.',
    zones: [
      {
        nom: 'L’écluse et la Saussaie des Gobelins',
        texte: 'L’ouvrage compte deux **sas** latéraux et un barrage central surmonté d’une passerelle. Le sas est une bonne image de ce qui manque à nos placards : un endroit où ce qui arrive attend et se laisse regarder avant d’entrer. Un sac de semoule acheté le matin peut rester une minute sur le plan de travail, ouvert et penché vers la lumière. **Des fils, des grumeaux, une larve** : il repart. Rien de suspect : il passe en bocal, puis en réserve.',
        photo: photoVille('ablon-sur-seine', 'ecluse.jpg', 'Les écluses d’Ablon et la Seine vues depuis la berge', 'Les **écluses d’Ablon** : un contrôle à l’entrée du placard évite d’y laisser passer une mite alimentaire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89cluses_Ablon_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'La tour du châtel et les maisons anciennes du quai',
        texte: 'La **tour du châtel**, seul reste d’un château médiéval, regarde la Seine depuis une grande bâtisse. Dans une maison ancienne, l’amont peut être très haut : un **nid d’oiseau abandonné** sous les tuiles contient des plumes, et ces plumes nourrissent les larves de la mite des vêtements. De là, les adultes gagnent les pièces par les jours de la trappe ou du plancher. Des pulls troués au premier étage nous conduisent donc à demander l’accès aux combles.',
        photo: photoVille('ablon-sur-seine', 'tour-du-chatel-quai.jpg', 'Au bord de la Seine, la vieille tour du châtel accolée à une grande maison d’Ablon', 'La **tour du châtel** : dans le bâti ancien, la source des mites peut se cacher sous la toiture.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Ablon_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_2.jpg'),
      },
      {
        nom: 'La rue du Bac et les façades de caractère',
        texte: 'Moulures, persiennes métalliques, façade rose : la **rue du Bac** garde de belles maisons. Si la vôtre possède une cave, pensez au **tapis roulé** que l’on y a descendu un jour « en attendant ». L’université du Kentucky range le vieux tapis de cave parmi les départs classiques d’une infestation. Le trajet est simple : laine au sous-sol, adultes dans l’escalier, trous dans la penderie de l’entrée. Tant que le tapis reste en bas, traiter la penderie ne fait que ralentir le courant.',
        photo: photoVille('ablon-sur-seine', 'maison-rue-du-bac.jpg', 'Maison rose de la rue du Bac à Ablon, moulures blanches et persiennes de métal', 'La **rue du Bac** : un tapis de laine à la cave peut alimenter les mites de tout un escalier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_16_Rue_Bac_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'La gare du RER C et les immeubles',
        texte: 'Autour de la **gare d’Ablon**, sur la ligne C, la question de l’immeuble se pose. Vos placards sont propres, vos bocaux fermés, et des ailes cuivrées tournent malgré tout autour de la lampe : l’amont se situe alors peut-être **chez quelqu’un d’autre**, ou dans un local commun. Nous commençons par votre logement, pour écarter les réserves discrètes (croquettes, thé, bouquet d’épis). Si tout est sain, l’attestation du technicien aide à ouvrir la discussion avec le gestionnaire.',
        photo: photoVille('ablon-sur-seine', 'gare-rer-c.jpg', 'Les quais de la gare RER C d’Ablon', 'La **gare d’Ablon** : dans un immeuble, une mite alimentaire peut venir d’un autre logement que le vôtre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Ablon_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_4.jpg'),
      },
      {
        nom: 'La route de Longjumeau et la voie de Grande Ceinture',
        texte: 'Talus herbeux, courbe des rails, pavillons : ici, la maison a ses annexes. **Garage, abri, buanderie** peuvent héberger un sac de croquettes ou un seau de graines pour oiseaux, deux aliments que la mite alimentaire apprécie. La cuisine n’est alors qu’un point d’arrivée. Un indice doit vous alerter : des papillons plus présents près de la porte qui mène au garage que devant les placards. Dans ce cas, notre inspection commence par l’annexe.',
        photo: photoVille('ablon-sur-seine', 'voie-grande-ceinture.jpg', 'La ligne de Grande Ceinture en courbe entre ses talus, depuis la route de Longjumeau', 'La **Grande Ceinture vue de la route de Longjumeau** : dans un pavillon, la source des mites est parfois au garage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ligne_Ferroviaire_Grande_Ceinture_vue_depuis_Route_Longjumeau_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle mite descend jusqu’à vous ? Quatre images à comparer depuis Ablon',
    intro: 'Le nom de l’insecte indique la rive à explorer : la cuisine et ses réserves, ou les textiles et leurs cachettes. Comparez avec ces quatre photos ; si vous hésitez, la vôtre nous suffira.',
    items: [
      {
        nom: 'Ailes à deux tons : cherchez du côté des provisions',
        texte: 'La **pyrale des fruits secs**, notre mite alimentaire, porte du **gris clair** près de la tête et du **cuivre** vers l’arrière. Elle n’est pas venue manger : son dernier vrai repas remonte à sa vie de chenille. Sa présence annonce un aliment infesté, déjà, dans un rayon que nous devrons délimiter. Une seule femelle peut laisser derrière elle **100 à 300 œufs**.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : deux couleurs sur l’aile, une source à trouver dans les denrées sèches.' },
      },
      {
        nom: 'Le papillon échoué au fond d’un placard',
        texte: 'Sec, un peu terni, il est arrivé au bout du voyage. Regardez ce qui l’entoure : un **voile de soie** dans un sachet, une poudre agglomérée, une larve **blanc sale ou rosée** de 12 à 14 mm. Si cette larve marche sur le mur, elle a fini de manger et part tisser son cocon vers le plafond. Son point de départ est plus bas, à portée de bras.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : le paquet d’où elle sort est rarement loin.' },
      },
      {
        nom: 'Un reflet doré qui plonge dans un pli',
        texte: 'La **mite des vêtements** mesure de **7 à 10 mm** et déteste la clarté. Elle ne tourne pas autour d’une ampoule : elle glisse sous un revers et n’en sort plus. L’adulte n’avale rien. Ses larves, d’un blanc crème, prennent la suite pendant **un mois à deux ans** selon les conditions, d’où des dégâts qui s’étalent sur plusieurs saisons.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et discrète : sa source est une laine, une plume ou une fourrure au repos.' },
      },
      {
        nom: 'La laine rongée, dernier signe du parcours',
        texte: 'Trous aux bords flous, zones pelées, **étuis de soie**, grains minuscules teintés comme l’étoffe : la larve a vécu là. Elle préfère le col, l’ourlet, la couture, tout ce que la transpiration a marqué. Si vous trouvez des peaux velues et aucune soie, l’amont est le même, une fibre animale, mais l’insecte change : pensez à l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : les crottes ont la couleur du tissu, ce qui les fait passer pour de la poussière.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi le courant des mites repart après un premier tri à Ablon',
    paras: [
      'Le premier motif tient à l’**ordre des gestes**. On jette le paquet où l’on a vu des vers, on lave l’étagère, on se félicite. Mais une larve de mite alimentaire bien nourrie a déjà quitté ce paquet : elle est dans l’angle du plafond, sous une corniche ou dans un trou de taquet. Le papillon qu’elle deviendra pondra dans le sac d’à côté. L’amont a simplement changé d’adresse.',
      'Le deuxième tient à la **chaleur du logement**. Il faut une vingtaine de degrés pour qu’un papillon de mite alimentaire apparaisse, d’après Wikipédia. Une cuisine chauffée les offre en février comme en juillet, et le cycle typique tourne autour de cinquante jours. Un tri fait à Noël peut donc se solder par un nouveau vol à la fin de l’hiver, sans qu’aucun paquet douteux soit entré entre-temps.',
      'Le troisième tient au **textile dormant**. Un manteau porté chaque semaine craint peu les larves ; l’étole rangée depuis un mariage, le chapeau de feutre, la couverture de laine d’un lit d’appoint les attirent. Dans un appartement ablonais, ce dépôt peut se trouver au-dessus d’une armoire. Dans un pavillon, il se disperse entre la chambre, le grenier et la cave.',
      'Le dernier tient au **voisinage**. Sur une commune de cette taille, maisons mitoyennes et immeubles se côtoient de près. Une porte palière ouverte, une gaine technique, un local à vélos où dort un vieux feutre : l’insecte n’a pas besoin de davantage. Quand l’enquête s’arrête à votre seuil sans rien trouver, il faut avoir le réflexe de regarder plus haut dans la chaîne.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Ablon-sur-Seine (94480) : quatre écluses à franchir',
    etapes: [
      { t: 'Première écluse : savoir qui l’on suit', x: 'Une photo du papillon, de la larve ou du trou nous parvient sur WhatsApp. Nous nommons l’espèce, puis nous chiffrons : **dès 120 € TTC** pour une cuisine ou une penderie, sur devis pour le logement complet ([tarif d’un traitement contre les mites](/tarifs/mites)).' },
      { t: 'Deuxième écluse : remonter la piste', x: 'Du lieu où les adultes volent, le technicien revient vers les larves, puis vers la matière qui les nourrit. Il ouvre, soulève, déplace : paquets, tiroirs, tapis, trappe, garage. La recherche s’arrête quand la source est vue, pas quand elle est supposée.' },
      { t: 'Troisième écluse : couper l’alimentation', x: 'La denrée infestée sort du logement, le textile atteint est isolé. Viennent ensuite l’**aspiration** des cocons et des fentes, la **vapeur sèche** sur les supports qui l’acceptent, le **froid** pour les pièces délicates, et un **insecticide ciblé** dans les seules fissures lorsque l’étendue du foyer l’exige.' },
      { t: 'Dernière écluse : surveiller le débit', x: 'Des **pièges à phéromones** relèvent le passage des mâles, comme une station de mesure relève celui de l’eau. Un comptage qui baisse confirme le résultat. S’il remonte, la **garantie 1 an** permet de rouvrir le dossier et de repasser si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Ablon-sur-Seine (94480) : cinq sources imaginées, cinq remontées',
    cas: [
      { t: 'Des papillons dans le salon, rien dans la cuisine', x: 'Imaginons un appartement où les ailes cuivrées volent autour du canapé. Le tri des placards ne donne rien, et pour cause : la source est un vase d’épis de blé séchés posé sur la bibliothèque. Le bouquet part dans un sac noué, les cocons derrière les livres sont aspirés, et un piège reste en observation.' },
      { t: 'Le tapis du grand-père, roulé à la cave', x: 'Situation type : un tapis de laine dort debout contre un mur de cave. À l’étage, trois gilets sont percés. Le technicien le déroule sur une bâche, aspire les deux faces, évalue la trame. Selon l’état, vapeur sèche, nettoyage confié à un professionnel du textile, ou adieu. La penderie est traitée ensuite, dans cet ordre.' },
      { t: 'Un studio à louer près des quais', x: 'Supposons un logement resté vide, visité par un futur locataire qui aperçoit deux papillons à la fenêtre. Un paquet de riz oublié sur l’étagère haute explique tout. La cuisine vide se traite vite, et l’attestation remise au bailleur rassure la personne qui emménage.' },
      { t: 'La penderie de l’entrée, froide en apparence', x: 'Dans ce scénario, des manteaux d’hiver partagent un placard avec un sac de laine à tricoter. Les larves ont commencé par les pelotes, puis gagné le col voisin. Les pelotes atteintes sont écartées, les autres passent au froid, les manteaux au nettoyage à sec, et les rainures du placard reçoivent le traitement.' },
      { t: 'Une réserve de petit commerce', x: 'Autre cas type : un commerce alimentaire repère une toile fine entre deux sacs de légumes secs. Nous examinons la pile sac par sac, isolons le lot en cause avec le responsable et traitons les fentes du local à la fermeture. Un compte rendu est remis pour le dossier d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Ablon : la facture remonte-t-elle jusqu’au propriétaire ?',
    paras: [
      'Tout dépend, ici aussi, de la source. Si elle se trouve dans vos courses ou dans vos lainages, le traitement vous revient, que vous soyez propriétaire, comme 62,4 % des Ablonais en 2019 d’après Wikipédia, ou locataire. Aucun bailleur n’est tenu de financer la suite d’un paquet de noix mal refermé.',
      'Si la source **précède votre arrivée**, le raisonnement s’inverse. L’article 6 de la loi du 6 juillet 1989 impose de louer un logement sans infestation d’espèces nuisibles ou parasites, et la notion de logement décent, rappelée par service-public.fr, va dans le même sens. Cocons sous les étagères, papillons à la remise des clés : faites-le constater dans l’état des lieux, ou écrivez au bailleur dès la découverte.',
      'Si la source est **commune** (combles, cave collective, local d’immeuble), c’est au syndic d’agir. La désinsectisation des parties communes figure parmi les charges récupérables sur les locataires. Notre attestation indique où la source a été localisée, ce qui tranche bien des débats ; le détail des règles est expliqué dans [nuisibles en location et en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les mites à Ablon-sur-Seine ?', a: 'Une seule pièce, cuisine ou penderie, se traite **dès 120 € TTC**. Pour un pavillon entier, plusieurs foyers ou un commerce, nous établissons un devis gratuit après avoir vu vos photos ([nos tarifs contre les mites](/tarifs/mites)).' },
    { q: 'J’habite près de l’écluse : l’humidité du fleuve attire-t-elle les mites ?', a: 'Les deux espèces cherchent avant tout de la nourriture : des denrées sèches pour l’une, des fibres animales pour l’autre. La Seine n’est donc pas la première suspecte. Un logement des quais s’inspecte comme un autre, par ses placards, ses tapis et ses combles.' },
    { q: 'Le tapis de laine rangé dans ma cave d’Ablon peut-il contaminer l’étage ?', a: 'Oui, et c’est un scénario reconnu : l’université du Kentucky mentionne le vieux tapis de cave parmi les origines d’une infestation. Ne le remontez pas à travers la maison. Photographiez l’envers et les bords, envoyez-nous l’image, et nous vous dirons s’il peut être sauvé.' },
    { q: 'Mes croquettes sont au garage, mes papillons dans la cuisine : quel rapport ?', a: 'Le garage peut être l’amont. Les aliments pour animaux nourrissent très bien les larves, et les adultes suivent la porte de communication. Ouvrez le sac, cherchez de la soie dans les plis du fond, puis transvasez ce qui est sain dans un contenant à joint.' },
    { q: 'Je loue un appartement près de la gare d’Ablon et tout est propre : d’où viennent les mites ?', a: 'La propreté ne protège ni d’un paquet déjà touché au magasin, ni d’un insecte entré par le palier. Contrôlez thé, épices, chocolat et décorations végétales. Si le résultat est nul, signalez les vols au gestionnaire : d’autres occupants ont peut-être la même question.' },
    { q: 'Une vieille maison des quais demande-t-elle un traitement différent ?', a: 'Le principe est le même, le périmètre change. Parquet, plinthes, trappe de combles et cave offrent davantage de fentes à aspirer. Nous adaptons aussi la vapeur : elle convient à une matière qui tolère la chaleur, pas à une moulure fragile.' },
    { q: 'Un nid abandonné sous mon toit d’Ablon peut-il être la source ?', a: 'Oui, pour la mite des vêtements : ses larves consomment les plumes qui y restent. Nous vérifions que le nid est vide et inoccupé avant de le retirer, puis nous aspirons son emplacement. Tant que des oiseaux l’habitent, on patiente.' },
    { q: 'Comment trouver soi-même la source des mites alimentaires ?', a: 'Partez du point où les papillons sont les plus serrés et cherchez en dessous. Videz un placard à la fois, ouvrez chaque sachet au-dessus d’une assiette claire, inspectez les plis et le fond. Notre article sur [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) liste les produits à vérifier.' },
    { q: 'Et pour la mite des vêtements, par où commencer ?', a: 'Par ce qui ne bouge jamais : bas de penderie, dessous de lit, coffre, sac de voyage en feutre ou en cuir. Dépliez les cols et les ourlets. Le guide [origine et traitement des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention) détaille les cachettes.' },
    { q: 'Pourquoi des larves montent-elles sur le mur de la cuisine ?', a: 'Elles ont fini de se nourrir. La chenille de la mite alimentaire quitte alors la denrée et grimpe vers la jonction du mur et du plafond pour y filer son cocon. Aspirez-la, puis cherchez dans les étagères situées au-dessous le paquet qu’elle vient de quitter.' },
    { q: 'Combien de temps faut-il pour qu’une génération en remplace une autre ?', a: 'Pour la mite alimentaire, de 30 à 300 jours, avec une valeur typique de 50, et parfois 25 dans de bonnes conditions. Pour la mite des vêtements, d’un mois à deux ans. Un traitement se juge donc sur plusieurs semaines, pas sur une soirée calme.' },
    { q: 'Les mites transportent-elles des maladies ou piquent-elles ?', a: 'Elles ne piquent pas et aucune maladie connue ne leur est attribuée. Des réactions allergiques sont possibles avec la mite des vêtements. Des boutons sur la peau orientent vers un autre insecte ; voyez nos pages [puces à Ablon](/puces/ablon-sur-seine) et [punaises de lit à Ablon](/punaises-de-lit/ablon-sur-seine).' },
    { q: 'Peut-on garder un paquet de lentilles voisin d’un paquet infesté ?', a: 'S’il est resté fermé et ne montre ni fil, ni larve, ni perforation, oui, en bocal. Un doute sur une petite quantité de graines ? Quatre jours au congélateur à −18 °C, selon l’université du Kentucky. Un produit souillé, lui, se jette.' },
    { q: 'Quel froid faut-il pour un châle ou une étole en soie ?', a: 'Au moins deux semaines entre −18 et −20 °C, en sac étanche. C’est la règle publiée par English Heritage pour ses collections textiles. Une durée plus courte laisse un doute sur les œufs, et le doute, ici, coûte une nouvelle génération.' },
    { q: 'Les pièges collants à phéromones vont-ils tarir l’infestation ?', a: 'Non. Ils n’attirent que des mâles et laissent la source intacte. Nous les plaçons après l’élimination du foyer, pour vérifier que plus rien ne circule. Un piège posé seul mesure le courant, il ne l’arrête pas.' },
    { q: 'Que valent le cèdre et les anciennes boules antimites ?', a: 'Le cèdre est rarement efficace, d’après l’université du Kentucky. Les boules au paradichlorobenzène, elles, sont interdites comme biocide dans l’Union européenne depuis 2008. Si vous en retrouvez au fond d’une malle, ne les remettez pas en service.' },
    { q: 'Vais-je devoir quitter la maison pendant le traitement des mites ?', a: 'Cela dépend de la méthode. Aspiration et vapeur sèche permettent d’occuper les autres pièces. Quand un insecticide est posé dans des fentes, le technicien vous donne un délai avant de réutiliser la pièce traitée, et vous l’annonce avant de commencer.' },
    { q: 'Intervenez-vous contre les mites à Athis-Mons et dans les autres villes voisines ?', a: 'Oui, sur les deux rives : [mites à Athis-Mons](/mites/athis-mons), [mites à Vigneux-sur-Seine](/mites/vigneux-sur-seine) et [mites à Villeneuve-le-Roi](/mites/villeneuve-le-roi). La méthode générale est présentée sur notre page [traitement des mites](/services/mites).' },
    { q: 'Pouvez-vous passer un samedi soir à Ablon ?', a: 'Oui, nous travaillons tous les jours, soirée et week-end compris, sans majoration. Indiquez-nous l’étage et le stationnement possible, la cave ou le garage à ouvrir, et la pièce où vous voyez le plus de papillons.' },
    { q: 'Quelles informations donner à votre exterminateur au premier appel ?', a: 'Le lieu exact des vols, la date de la première observation, ce que vous avez déjà jeté et la liste des endroits que vous n’avez pas ouverts. Cette dernière est la plus utile. Le numéro : **07 68 07 72 19**, ou WhatsApp pour joindre des photos.' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_VILLE, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Ablon-sur-Seine : sept repères, de l’aval vers l’amont',
      points: [
        '**Le papillon** est en aval : l’écraser ne change rien à la suite.',
        '**La larve** est au milieu : elle seule mange vos denrées ou vos lainages.',
        '**La source** est en amont : paquet, croquettes, tapis, nid, vêtement oublié.',
        '**Le prix** démarre à 120 € TTC pour une pièce, sur devis au-delà ([détail des tarifs](/tarifs/mites)).',
        '**Les moyens** : aspiration, vapeur sèche, froid, insecticide limité aux fentes, pièges témoins.',
        '**Les exclusions** : aucun produit sur la nourriture, les vêtements ni la literie.',
        '**Le suivi** : garantie 1 an, urgence traitée 7j/7 au tarif habituel.',
      ],
    },
    barometre: 'Les tailles, durées et températures citées ici proviennent d’universités, d’English Heritage et de Wikipédia ; la liste figure en fin de page. Pour séparer les deux espèces en un coup d’œil, consultez [mites alimentaires ou mites des vêtements : les différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'L’insecte ne ressemble à aucune des photos ci-dessus ? Passez par notre page [identifier un nuisible](/identifier-nuisible) : d’autres petites bêtes vivent dans les réserves et les tissus.',
    methodes: {
      titre: 'Quel traitement anti-mites pour quel maillon ? Les méthodes employées à Ablon',
      intro: 'Chaque technique agit à un endroit précis du parcours. Les combiner dans le bon ordre compte plus que d’en choisir une « forte ».',
      items: [
        { t: 'Retirer la matière', x: 'Avant tout appareil, on enlève ce qui nourrit : denrée souillée, laine perdue, nid vide. C’est l’étape la moins spectaculaire et celle dont dépend l’élimination.' },
        { t: 'Aspirer les relais', x: 'Cocons, œufs et larves en marche se logent dans les trous d’étagère, le dos des meubles et la lisière des tapis. L’embout étroit les atteint sans rien pulvériser.' },
        { t: 'Passer la vapeur sèche', x: 'Très chaude et peu mouillante, elle traite une surface au moment où elle la touche. Étagères, plinthes et tissus résistants la supportent ; une soie peinte, non.' },
        { t: 'Mettre au froid', x: 'Pour la pièce fragile, un emballage étanche et une longue congélation remplacent la chaleur. La méthode exige du temps et une température vérifiée.' },
        { t: 'Appliquer un insecticide, en dernier', x: 'Le technicien Certibiocide le dépose dans les fissures où l’aspirateur n’entre pas. Il reste une mesure d’appoint, dosée et expliquée.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation quand on habite Ablon',
      items: [
        { t: 'Nous cherchons l’origine', x: 'Une visite qui s’arrête au placard visible laisse la source active. La nôtre s’étend aux annexes et aux combles accessibles.' },
        { t: 'Le chiffre avant le déplacement', x: 'Vos photos permettent d’annoncer un montant clair. Vous décidez ensuite, sans engagement.' },
        { t: 'Des horaires de semaine et de week-end', x: 'Soir, samedi, dimanche : même tarif. Utile quand on prend le RER tôt le matin.' },
        { t: 'Une technique assortie au support', x: 'Un tapis ancien, une cuisine équipée et une malle en cuir n’appellent pas le même geste. Nous l’expliquons avant d’agir.' },
        { t: 'Une visite sans enseigne', x: 'Sur demande, le véhicule ne porte aucune marque. Dans une petite commune, ce détail compte pour certains.' },
        { t: 'Un écrit qui sert', x: 'Espèce, pièces, source localisée : l’attestation est utile au bailleur, au syndic ou lors d’un contrôle.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Ablon : ce qui aide à remonter la piste, ce qui la brouille',
      faire: [
        'Repérer la **pièce** où les vols sont les plus groupés.',
        'Photographier **larves, cocons et trous** avant tout ménage.',
        'Enfermer le **paquet suspect** dans un sac noué, puis le sortir.',
        'Ouvrir la porte des **annexes** et noter ce qui y dort.',
        'Mettre à part, en **sac clos**, le lainage déjà troué.',
      ],
      eviter: [
        'Tout vider d’un coup, en **mélangeant** sain et infesté.',
        'Pulvériser une **bombe** au-dessus des aliments.',
        'Déplacer un **tapis atteint** de la cave vers une chambre.',
        'Confier la penderie à des **sachets parfumés** en espérant la fin.',
        'Refaire les **réserves** avant que le placard soit traité.',
      ],
      note: 'Le lainage est troué mais vous ne trouvez ni soie ni papillon ? La piste mène peut-être à un autre insecte : lisez [l’anthrène, origine et traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Le prix d’une intervention contre les mites à Ablon suit la longueur de la piste : une source dans la cuisine coûte moins à traiter que trois foyers répartis entre la cave, la chambre et les combles.',
    garantie: {
      titre: 'Et si le courant reprend ? La garantie sur le traitement des mites à Ablon',
      paras: [
        'Après notre passage, un ou deux adultes peuvent encore émerger d’un cocon ancien. Ce reliquat ne remet pas la source en service. Laissez le piège en place, gardez les bocaux fermés et observez la tendance pendant quelques semaines.',
        'Des larves nouvelles, une toile fraîche, un piège qui se remplit de nouveau : voilà les signes d’une source oubliée. Appelez, et le technicien reprend la recherche là où elle s’était arrêtée. Cette **garantie d’un an** repose sur un effort commun : denrées en contenants clos, textiles propres avant rangement.',
      ],
    },
    pros: {
      titre: 'Commerces, écoles, hébergements d’Ablon : maîtriser les mites dès la livraison',
      intro: 'Pour un professionnel, l’amont porte un nom : la livraison. Nous organisons la visite avec vous, en dehors de l’accueil du public, sur devis ([nos services aux professionnels](/professionnels)).',
      items: [
        { t: 'Métiers de bouche', x: 'Farine, semoule, fruits secs : contrôle des sacs, des palettes et des angles hauts. Le règlement (CE) n° 852/2004 attend de l’exploitant qu’il maîtrise les nuisibles.' },
        { t: 'Cantines et cuisines collectives', x: 'Inspection de l’économat, repérage des denrées à écarter, traitement des fissures une fois la cuisine vide, attestation pour le dossier d’hygiène.' },
        { t: 'Locations meublées', x: 'Tapis, plaids, couettes en plumes et placard laissé plein par un voyageur : nous vérifions les deux univers entre deux séjours.' },
        { t: 'Ateliers et boutiques textiles', x: 'Laine en stock, retouches en attente, feutre : isolement des pièces touchées et traitement des rayonnages après fermeture.' },
      ],
    },
    prevention: {
      titre: 'Garder l’amont propre : cinq gestes contre les mites pour un logement ablonais',
      items: [
        { t: 'Installer un sas', x: 'Un coin du plan de travail suffit : on ouvre, on regarde, on transvase. Le paquet n’entre au placard qu’après ce contrôle.' },
        { t: 'Finir avant de racheter', x: 'Un sachet qui dure des mois laisse à plusieurs générations le temps de se suivre. De petites quantités coupent la chaîne.' },
        { t: 'Rapatrier les réserves du garage', x: 'Croquettes et graines tiennent dans un bidon à couvercle étanche. On l’essuie, on le ferme, on le surveille comme le reste.' },
        { t: 'Laver ce que l’on range', x: 'Lavage à chaud, sèche-linge ou nettoyage à sec, selon l’étiquette. Les traces de sueur retirées, la laine perd de son attrait.' },
        { t: 'Visiter les lieux muets', x: 'Combles, cave, dessus d’armoire : un tour de temps à autre, lampe en main, pour déplier et aspirer ce qui n’a pas bougé.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Ablon-sur-Seine (94480) : nous répondons 7 jours sur 7',
      paras: [
        'Un arrivage infesté dans une réserve, une robe de famille que l’on doit porter bientôt, un logement à remettre à un locataire : certaines situations n’attendent pas. L’**urgence** se signale au téléphone, et nous indiquons les premiers gestes pendant l’appel.',
        'Composez le **07 68 07 72 19** ou envoyez vos images par WhatsApp. Un **exterminateur** de notre équipe identifie la mite, propose un traitement et organise sa venue à Ablon depuis Saint-Maurice, y compris le soir et le week-end.',
      ],
    },
    mairieNote: 'La **mairie d’Ablon-sur-Seine** n’intervient pas pour des mites dans un placard ou une penderie privés : adressez-vous à votre **bailleur** ou à votre **syndic**. Son concours devient pertinent si un logement insalubre ou abandonné alimente tout un immeuble en insectes.',
  },
}

export default fiche
