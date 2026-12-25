// Mites à Plaisir (25/12/2026). Angle : Renart et l’enclos. Le nom de la ville pourrait venir du « plessis », la clôture de branches entrelacées ; dans le Roman de Renart, la ferme est pleine de provisions et close de toutes parts. Où est la brèche de votre garde-manger, de votre penderie ?
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/plaisir.txt et Insee (RP 2023) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78490', 'Plaisir')
const INSEE = { label: 'Insee, comparateur de territoires, Plaisir (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-78490' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une ferme pleine de provisions, une clôture tout autour, et un rusé qui cherche par où passer : c’est une scène du Roman de Renart, et c’est aussi votre cuisine quand les mites s’y intéressent. À Plaisir, dont le nom évoque peut-être un enclos de branches tressées, nous cherchons la brèche, nous délogeons l’intrus, puis nous refermons la haie.',
  societe: {
    titre: 'Société de désinsectisation à Plaisir (78370) : trouver la brèche avant de renforcer la clôture',
    paras: [
      'Parmi les origines proposées pour le nom de la ville, l’une rapproche Plaisir du **plessis**, ce lieu entouré de branches entrelacées qui protégeait maisons et récoltes. L’idée nous parle. Un garde-manger bien clos décourage les larves, un garde-manger percé les nourrit pendant des mois. Notre **société de désinsectisation** examine donc d’abord ce qui est ouvert, mal fermé ou oublié hors de l’enclos.',
      'Le voleur change selon la réserve visée. La **mite alimentaire** convoite les farines grossières, les fruits secs, le chocolat, les croquettes et les graines. La **mite des vêtements** ne s’intéresse qu’aux fibres animales, laine, soie, plumes, feutre, fourrure, et au cuir. À Plaisir, **31 811 habitants** (Insee), les maisons de lotissement ajoutent un garage et un abri à surveiller, tandis que les immeubles du Valibout regroupent tout derrière une seule porte.',
      'L’équipe, certifiée **Certibiocide**, vient de Saint-Maurice à toute heure utile, samedis et dimanches inclus. Si des bruits de course remplacent les battements d’ailes, le voleur a quatre pattes : voyez alors la [dératisation à Plaisir](/deratisation/plaisir). Des boutons au réveil relèvent, eux, de la page [punaises de lit à Plaisir](/punaises-de-lit/plaisir).',
    ],
  },
  chiffres: [
    { valeur: '31 811', texte: 'habitants à Plaisir sur 17,65 km², dont une moitié de forêts et de terres agricoles d’après Wikipédia.', source: GEO },
    { valeur: '48,3 %', texte: 'des résidences principales ont été achevées entre 1971 et 1990 : garages, celliers et placards intégrés de cette époque sont à contrôler.', source: INSEE },
    { valeur: '300 œufs', texte: 'au plus pour une mite alimentaire, cent au moins : un sachet percé change vite d’échelle.', source: WIKI_EN_PLODIA },
    { valeur: '4 jours', texte: 'à −18 °C, voilà ce qu’il faut à un petit sac de graines pour ne plus transporter de larves vivantes.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Plaisir : cinq enclos, cinq façons d’y entrer',
    intro: 'Un vieux village, sept hameaux devenus quartiers, des lotissements, des immeubles et des lisières : la commune s’étale sur deux plateaux séparés par des bois. Chaque secteur a sa clôture, donc ses points faibles.',
    zones: [
      {
        nom: 'Le vieux village',
        texte: 'Le bourg est né à la rencontre de deux ruisseaux. Autour de lui, des murs épais, des caves, des greniers. L’enclos y paraît solide, pourtant une tuile déplacée laisse entrer un oiseau, l’oiseau construit un nid, puis s’en va. Les plumes restent. Elles nourrissent des larves qui trouveront ensuite le chemin d’une armoire. Si un lainage est percé dans une maison du village, notre lampe éclaire donc la charpente aussi bien que les cintres.',
        photo: photoVille('plaisir', 'ancienne-mairie.jpg', 'L’ancienne mairie de Plaisir', 'L’**ancienne mairie**, au cœur du vieux Plaisir : dans les maisons de ce secteur, un grenier ouvert aux oiseaux est une brèche classique pour les mites.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Plaisir_Ancienne_Mairie.JPG'),
      },
      {
        nom: 'Les lotissements, de la Mare aux Saules à la Bretéchelle',
        texte: 'À partir de **1968**, des pavillons « à l’américaine » ont fleuri aux **Gâtines**, à la **Mare aux Saules**, à la **Bretéchelle** : pelouse ouverte devant, jardin derrière. Pas de clôture sur la rue, mais une réserve bien réelle dans le garage, où peuvent s’aligner croquettes, graines pour oiseaux et vieux tapis. Des papillons dans la cuisine, un sac entamé près de la voiture : le lien n’est pas évident pour celui qui habite là. Nous commençons par poser la question du garage, puis nous vérifions la porte qui le relie à la maison.',
      },
      {
        nom: 'Le château, son parc et les bords du ru Maldroit',
        texte: 'Entre les deux plateaux, le parc et le **ru Maldroit** forment une coulée verte bordée d’habitations. On accuse vite les arbres quand un papillon entre par la fenêtre. Or aucune des deux mites de maison ne se nourrit de feuilles. Un insecte venu du parc repartira sans avoir touché à vos placards. Celui qui revient chaque soir au même endroit, avec son aile en deux tons, sort d’une denrée posée chez vous.',
        photo: photoVille('plaisir', 'chateau.jpg', 'La façade ouest du château de Plaisir et sa pièce d’eau', 'Le **château de Plaisir** et sa pièce d’eau : comme dans l’ancienne ferme close, tout se joue à l’endroit où la clôture s’interrompt.', 'Olivier Mengué', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Plaisir_-_Fa%C3%A7ade_ouest.JPG'),
      },
      {
        nom: 'Le Valibout et les abords de la gare',
        texte: 'Au **Valibout** et dans les résidences des années 1970, l’enclos est collectif. Une porte palière, des gaines, une cage d’escalier : l’intrus dispose de plusieurs couloirs. Avant de soupçonner l’appartement d’à côté, ouvrez vos propres paquets, y compris ceux du haut. Si aucun ne contient de soie, un mot au gardien permettra de savoir si d’autres logements sont touchés. Deux brèches ouvertes en même temps se ferment en même temps.',
        photo: photoVille('plaisir', 'gare-les-clayes.jpg', 'Le bâtiment de la gare de Plaisir - Les Clayes', 'La **gare de Plaisir - Les Clayes** : dans les résidences proches, des placards mitoyens peuvent partager les mêmes mites alimentaires.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Plaisir_78_Gare_de_Plaisir-Les_Clayes.JPG'),
      },
      {
        nom: 'La Boissière, les Petits-Prés, Sainte-Apolline : les lisières',
        texte: 'À l’ouest comme au sud, des hameaux touchent les champs et la forêt. Une mangeoire, un poulailler, un clapier supposent des sacs de grain, et un sac de grain sans couvercle est exactement la ferme de la fable. L’abri de jardin joue alors le rôle de réserve principale, la cuisine n’étant qu’une dépendance. Un bidon métallique à joint, posé sur une étagère propre, remplace avantageusement toutes les ruses.',
        photo: photoVille('plaisir', 'parc-mairie.jpg', 'Le parc de la mairie de Plaisir et ses grands arbres', 'Le **parc de la mairie** : là où l’on nourrit les oiseaux, un sac de graines mal fermé peut entretenir des mites alimentaires.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Plaisir_Parc_de_la_mairie.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Plaisir : quatre portraits du voleur, pour ne pas accuser le mauvais',
    intro: 'Renart savait brouiller les pistes. Les mites, bien moins : leurs ailes et leurs traces les dénoncent, à condition de regarder de près.',
    items: [
      {
        nom: 'Le pilleur de garde-manger',
        texte: 'Il porte un manteau en deux pièces, **gris pâle** sur les épaules, **cuivre** sur la traîne. C’est la pyrale des fruits secs. Le papillon n’emporte rien, il dépose. Ses larves, **blanc sale ou rosées**, vident ensuite la réserve de l’intérieur. Le voir voler au crépuscule près des placards justifie une fouille complète des paquets.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos : un manteau en deux pièces, clair en haut et cuivré en bas.' },
      },
      {
        nom: 'Le pilleur pris sur le fait, trop tard',
        texte: 'Couché sur le dos au fond d’une étagère, il garde ses deux couleurs. Sa mort n’innocente pas le placard. Cherchez ce qu’il a laissé : des **toiles fines** entre les flocons, une farine qui s’agglomère, une chenille en route vers le plafond. Un paquet compromis suffit à relancer toute la bande.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** dans une maison : l’adulte n’est plus là, sa descendance peut l’être.' },
      },
      {
        nom: 'Le voleur de laine',
        texte: 'Petit gabarit, **un centimètre au maximum**, habit **doré** sans broderie. Il ne rôde pas autour des lampes, il longe les ombres. L’adulte ne prend aucun repas. Sa ponte, **quarante œufs et parfois dix de plus**, est confiée à un tissu animal où les larves resteront tant que personne ne le déplace.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, petite, dorée, habile à disparaître dans un repli.' },
      },
      {
        nom: 'La basse-cour après son passage',
        texte: 'Des brins manquent, d’autres sont coupés net, quelques grains de la couleur du tricot roulent sous les doigts. La larve s’abrite dans un **tuyau de soie** et vise les endroits marqués par la transpiration. Des peaux velues sans tuyau racontent une autre histoire, celle de l’**anthrène**, amateur des mêmes étoffes.',
        photo: { ...PH_DEGATS, legende: 'Une **étoffe de laine pillée** par des larves : fibres absentes, grains colorés, lisières entamées.' },
      },
    ],
  },
  local: {
    titre: 'La ferme de Renart, version plaisiroise : pourquoi une maison bien garnie attire les mites, et comment elle tient bon',
    paras: [
      'Dans le récit médiéval, la maison possède « tous les biens de la terre », et elle est entourée de pieux et d’un ruisseau. L’abondance n’y est pas un défaut : c’est l’absence de clôture qui le serait. Il en va de même chez vous. Une réserve généreuse, achetée une fois par mois au centre commercial, ne crée pas de mites. Des paquets en papier, serrés les uns contre les autres, leur offrent un passage de l’un à l’autre.',
      'Renart entre par ruse, la mite entre **avec vos bagages**. Elle est déjà dans le sachet d’amandes, dans le tapis acheté d’occasion, dans le carton rendu par un proche. L’insecte adulte vole aussi, mais la porte principale reste l’objet que l’on rentre soi-même. D’où l’intérêt d’un poste de garde : une table près de l’entrée, une lampe, et trois minutes d’examen avant de ranger.',
      'Une fois dans la place, elle profite de la chaleur. Un papillon alimentaire se forme aux alentours de **20 °C**, ce qui met une cuisine habitée à sa portée douze mois sur douze. Les larves de la mite des vêtements s’épanouissent vers **28 °C**, au voisinage d’un radiateur. L’hiver des champs, de l’autre côté de la vitre, ne vient donc pas au secours de la maison.',
      'Enfin, l’intrus compte sur votre inattention. Près de la moitié des ménages plaisirois occupent leur logement depuis **au moins dix ans** (Insee, 2023), assez pour que des affaires s’endorment. Le blouson de cuir d’une autre époque, la courtepointe garnie de plumes, le bouquet d’épis rapporté d’une promenade : ils ne bougent plus, on ne les voit plus, et l’enclos perd un piquet.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Plaisir (78370) : observer, fouiller, déloger, refermer',
    etapes: [
      { t: 'Observer les traces', x: 'Photo d’aile, de larve ou de lainage, envoyée par WhatsApp : nous identifions le voleur et donnons un prix. Une cuisine ou une penderie se traite **dès 120 € TTC** ; une maison avec ses annexes ou un local professionnel reçoit un devis gratuit ([ce que coûte un traitement anti-mites](/tarifs/mites)).' },
      { t: 'Fouiller l’enclos', x: 'Nous partons des denrées ou des lainages, puis nous élargissons au cellier, au garage, à l’abri et aux combles. Chaque contenant est ouvert, chaque tapis retourné. La brèche est montrée, photographiée, et vous comprenez par où l’affaire a commencé.' },
      { t: 'Déloger l’intrus', x: 'Le paquet, le tapis ou le nid en cause sort du logement. L’**aspiration** vide les cachettes, la **vapeur sèche** suit sur les surfaces qui l’acceptent, le **froid** s’occupe des lainages fins. Dans une fente profonde, un **insecticide** peut compléter, toujours à distance des provisions, des habits et des lits.' },
      { t: 'Refermer la haie', x: 'Consignes de rangement, **piège à phéromones** pour vérifier que plus aucun mâle ne rôde, attestation à la demande. La **garantie** couvre un an et comprend un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Plaisir (78370) : cinq ruses de mites, cinq parades',
    cas: [
      { t: 'La ruse du garage', x: 'Situation type : une maison de lotissement, des papillons dans la cuisine, des placards irréprochables. La source serait un sac de croquettes ouvert, près de la porte communicante. Le sac serait évacué, l’étagère du garage aspirée et traitée, la nourriture du chien enfermée dans un bac rigide.' },
      { t: 'La ruse du poulailler', x: 'Imaginons un hameau, trois poules et un tonneau de grain sans couvercle. Les larves n’ont aucune raison d’en partir, sauf pour se transformer, et leurs cocons garnissent les planches de l’abri. Nettoyer l’abri, traiter ses fentes à vide et stocker le grain en bidon mettrait fin au va-et-vient.' },
      { t: 'La ruse du meuble donné', x: 'Dans ce scénario, un fauteuil garni de laine change de maison. Personne ne regarde sous l’assise. L’hiver suivant, le tapis voisin montre des plaques nues. Le fauteuil serait isolé, sa garniture traitée ou remplacée, le tapis repris sur les deux faces.' },
      { t: 'La ruse du placard mitoyen', x: 'Supposons deux cuisines dos à dos dans une résidence. L’une a été traitée, l’autre non, et les papillons circulent. Le gestionnaire serait informé, les deux logements visités, les passages de tuyaux refermés après l’intervention. Un traitement d’un seul côté entretiendrait le jeu.' },
      { t: 'La ruse du dressing parfait', x: 'Cas de figure : des housses alignées, une odeur de lavande, et un tailleur percé. Il avait été porté puis remis sous housse sans nettoyage. La housse a protégé les larves du dérangement. Tout le dressing serait contrôlé, le tailleur confié au nettoyage à sec, les housses aspirées ou changées.' },
    ],
  },
  quiPaie: {
    titre: 'Mites dans un pavillon ou une résidence de Plaisir : à qui revient la dépense ?',
    paras: [
      'Le gardien de la réserve paie la clôture : ce principe simple couvre les situations courantes. **55,4 %** des ménages plaisirois sont propriétaires (Insee, 2023) et financent eux-mêmes le traitement. Un locataire en fait autant si l’infestation provient de ses achats ou de ses textiles.',
      'En revanche, personne ne doit hériter du voleur d’un autre. Selon la loi du 6 juillet 1989 (article 6), le bailleur remet un logement débarrassé de toute infestation de nuisibles ou de parasites, condition reprise par service-public.fr dans la définition d’un logement décent. Des cocons trouvés à l’emménagement se signalent par écrit, le plus tôt possible, images jointes.',
      'Pour les gaines, les locaux communs ou une toiture partagée, c’est au **syndic** d’agir. La loi autorise le bailleur à récupérer auprès de ses locataires la désinsectisation des parties communes, au titre des charges. L’attestation que nous délivrons décrit la brèche et son emplacement ([comment se répartissent les frais](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien demandez-vous pour traiter des mites à Plaisir ?', a: 'Le tarif de départ est de **120 € TTC**, pour une pièce, cuisine ou penderie. Dès qu’il faut ajouter un garage, un abri ou plusieurs chambres, un devis gratuit remplace ce forfait. Le détail est sur la page [prix du traitement des mites](/tarifs/mites).' },
    { q: 'Mes poules ont un sac de grain dans l’abri : cela peut-il nourrir les mites de la cuisine ?', a: 'Oui, le grain et les graines comptent parmi leurs aliments. Les papillons vont et viennent entre l’abri et la maison. Un bidon fermé et un abri aspiré coupent cette alimentation. Contrôlez aussi le seau qui sert à la distribution.' },
    { q: 'J’habite un lotissement et je range tout au garage : par quoi commencer ?', a: 'Par ce qui se mange, animal compris. Puis viennent les tapis, les duvets et les cartons de vêtements. Séparez les deux familles d’objets, car elles n’attirent pas la même mite. Ce qui est en métal, en verre ou en plastique peut attendre.' },
    { q: 'Les champs autour de Plaisir amènent-ils des mites pendant les moissons ?', a: 'Rien ne permet de l’affirmer. La mite alimentaire que l’on trouve en cuisine est liée aux denrées stockées, pas aux épis sur pied. En revanche, un bouquet d’épis mis à sécher dans l’entrée devient, lui, une denrée stockée.' },
    { q: 'Comment protéger une maison près des bois de Sainte-Apolline ?', a: 'En pensant aux oiseaux plutôt qu’aux arbres. Un nid déserté sous l’avancée du toit fournit des plumes aux larves de la mite des vêtements. Retirez-le quand il est vide, nettoyez l’endroit et bouchez l’accès.' },
    { q: 'Je loue au Valibout : mon bailleur doit-il intervenir ?', a: 'Il le doit si les mites étaient présentes avant votre entrée ou si elles viennent des parties communes. Dans les autres cas, le traitement de vos pièces vous revient. Écrivez-lui dans tous les cas, notre attestation l’aidera à trancher.' },
    { q: 'J’achète en gros au centre commercial : faut-il changer mes habitudes ?', a: 'Non, changez de contenants. Un paquet familial se répartit dans plusieurs bocaux dès le premier soir. Si l’un d’eux contient une larve, elle y reste. Vous perdez un bocal au lieu d’un placard.' },
    { q: 'Un cellier frais est-il à l’abri des mites ?', a: 'Moins exposé qu’une cuisine, sans être protégé. Les papillons ont besoin d’environ 20 °C pour apparaître, une température qu’un cellier attenant peut atteindre aux beaux jours. Gardez-y les mêmes bocaux que dans la cuisine.' },
    { q: 'Quelle est la meilleure clôture : verre, plastique, métal ?', a: 'Celle qui possède un joint. Un bocal à caoutchouc, une boîte rigide à clips ou un bidon à couvercle serré conviennent. Le papier, le carton et le film mince cèdent. Un joli pot sans joint n’est qu’un décor.' },
    { q: 'Pourquoi les papillons reviennent-ils après un grand nettoyage ?', a: 'Parce que l’éponge ne va pas là où sont les cocons : trous des taquets, dos des tiroirs, haut des murs. Il se peut aussi qu’une réserve hors cuisine soit restée ouverte. Le traitement reprend ces deux points avant de toucher au reste.' },
    { q: 'Des fils dans mes flocons d’avoine : dois-je vider tout le placard ?', a: 'Videz l’étagère, ouvrez tout, ne jetez que ce qui est touché. Les bocaux à joint intacts se gardent. Passez ensuite l’aspirateur dans les angles, puis envoyez-nous une photo des fils pour décider de la suite.' },
    { q: 'Comment une larve entre-t-elle dans une housse à vêtements ?', a: 'Le plus simple pour elle est d’y être déjà, sous forme d’œuf, sur un habit porté. Une glissière ouverte de quelques centimètres convient aussi. Une housse ferme la porte au dehors, elle n’a aucun effet sur ce qui est dedans.' },
    { q: 'Un tapis en coton ou en fibre synthétique risque-t-il quelque chose ?', a: 'Nettement moins qu’un tapis de laine, puisque les larves cherchent des matières animales. Lisez l’étiquette au dos. Un mélange contenant de la laine doit être surveillé comme un tapis de laine.' },
    { q: 'Les mites ont-elles un effet sur la santé ?', a: 'Elles ne piquent pas, et aucune maladie connue ne leur est attribuée. Des réactions allergiques existent avec la mite des vêtements. Un aliment souillé se jette, par hygiène. En cas de symptômes, parlez-en à votre médecin.' },
    { q: 'Le froid peut-il remplacer un traitement ?', a: 'Pour un objet, oui : deux semaines au moins entre **−18 et −20 °C** pour un textile en sac étanche. Pour une armoire ou un tapis cloué, non. Le congélateur soigne ce que l’on peut y mettre, la pièce demande un traitement.' },
    { q: 'Les sachets parfumés trompent-ils les mites ?', a: 'À peine. L’université du Kentucky range le cèdre parmi les moyens rarement efficaces. Un parfum ne détruit ni œuf ni larve. Dépensez plutôt votre énergie à laver les lainages et à vérifier les fermetures.' },
    { q: 'Que risque-t-on à ressortir de vieilles boules antimites ?', a: 'D’utiliser un produit que l’Europe a écarté. Le paradichlorobenzène n’est plus admis comme biocide depuis 2008 dans l’Union. Ne les répandez pas dans une chambre : mettez-les de côté et signalez-les lors de notre visite.' },
    { q: 'Avec un chien et des enfants, comment se passe l’intervention ?', a: 'Vous nous le dites à l’avance et nous adaptons. L’aspiration, la vapeur et le froid n’exposent personne à un biocide. Si une fente doit être traitée, la pièce reste fermée le temps prescrit, gamelles et jouets sortis.' },
    { q: 'Allez-vous aussi dans les communes voisines de Plaisir ?', a: 'Oui, nous suivons les mêmes étapes à [Élancourt](/mites/elancourt), aux [Clayes-sous-Bois](/mites/les-clayes-sous-bois) et à [Trappes](/mites/trappes). Pour connaître la méthode dans le reste de la région, ouvrez la page [désinsectisation des mites](/services/mites).' },
    { q: 'Que dois-je vous envoyer pour un premier diagnostic ?', a: 'Le voleur, si vous l’avez attrapé, ou sa trace : aile, fil, crotte, trou. Ajoutez une vue du placard et la liste des annexes. Un **exterminateur** vous répond sur WhatsApp ou au **07 68 07 72 19**, et le devis ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Plaisir', 'toponymie, plessis, sept hameaux, lotissements, Valibout, gares, forêts et terres agricoles'),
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
      titre: 'Se débarrasser des mites à Plaisir (78370) : sept piquets pour une clôture solide',
      points: [
        '**Nommer le voleur** : aile gris et cuivre en cuisine, aile dorée dans la penderie.',
        '**Trouver la brèche** : paquet, garage, nid ou meuble donné, elle existe toujours.',
        '**Ne pas courir après l’adulte** : ce sont les larves qui mangent.',
        '**Aérer l’enclos** : tapis retournés, housses ouvertes, cartons vidés.',
        '**Confier le traitement** : aspiration, vapeur sèche, froid, insecticide dans les fentes.',
        '**Connaître le prix** : dès 120 € TTC par pièce, devis gratuit sinon ([grille](/tarifs/mites)).',
        '**Compter sur nous** : urgence 7j/7 sans majoration, garantie d’un an.',
      ],
    },
    barometre: 'Les fables ont leur part de ruse, nos chiffres non : ils renvoient chacun à une source publique, en bas de page. Deux récits plus techniques : [les mites alimentaires, de l’achat au plafond](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, origine et prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous tenez un suspect qui ne ressemble à aucun portrait ? Confrontez-le à la galerie de [notre outil d’identification](/identifier-nuisible) avant de l’accuser.',
    methodes: {
      titre: 'Quelles armes contre les mites à Plaisir ? Les techniques d’élimination, de la plus douce à la plus ciblée',
      intro: 'Un bon gardien connaît plusieurs parades. Nous gardons la plus simple quand elle suffit, et nous l’expliquons quand il faut aller plus loin.',
      items: [
        { t: 'Vider les cachettes', x: 'L’aspirateur retire l’insecte à tous les âges, dans les rainures d’un caisson comme sous une plinthe. Il ne fatigue pas la matière et prépare tout le reste. Nous évacuons ce qu’il a ramassé.' },
        { t: 'Chauffer', x: 'La vapeur sèche passe sur les rayonnages, les joints, les sièges robustes et l’envers des tapis au teint solide. Son action est immédiate, limitée à l’endroit touché. Nous travaillons donc par bandes régulières.' },
        { t: 'Refroidir', x: 'Un gilet en mohair, une étole de soie, une peluche garnie : au congélateur, dans un sac bien scellé, pour deux semaines pleines. La durée fait le résultat, pas la quantité de givre.' },
        { t: 'Traiter la fente', x: 'L’insecticide a une place étroite, au sens propre : l’interstice que ni l’air ni la chaleur n’atteignent. Seul un technicien certifié l’applique, meuble vide, et vous indique quand le remplir.' },
        { t: 'Poster une sentinelle', x: 'Le piège à phéromones appelle les mâles et les retient. Il prévient qu’un intrus rôde, sans jamais garder la porte à lui seul.' },
      ],
    },
    pourquoi: {
      titre: 'Six bonnes raisons de choisir notre société de désinsectisation à Plaisir',
      items: [
        { t: 'Nous allons jusqu’à l’abri', x: 'Garage, cellier, poulailler, combles : la recherche ne s’arrête pas à la cuisine.' },
        { t: 'Nous montrons la brèche', x: 'Vous voyez le paquet, le nid ou la couture en cause, photo à l’appui.' },
        { t: 'Nous annonçons le prix d’entrée', x: '120 € TTC pour une pièce, connu avant la visite, dimanche compris.' },
        { t: 'Nous adaptons le traitement aux matières', x: 'Une étoffe ancienne ne subit ni jet de produit ni chaleur hasardeuse.' },
        { t: 'Nous savons nous faire oublier', x: 'Un véhicule neutre est prévu si vous en exprimez le souhait.' },
        { t: 'Nous restons un an', x: 'La garantie suit le traitement, et une attestation vient appuyer vos démarches.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue à Plaisir : tenir la clôture, ne pas ouvrir d’autres brèches',
      faire: [
        '**Enfermer** les denrées saines dans des boîtes à joint, dès ce soir.',
        '**Évacuer** le paquet filé dans un sac noué, jusqu’au bac extérieur.',
        '**Inspecter** le grain des animaux, la mangeoire et leur réserve.',
        '**Isoler** le lainage troué, sans le secouer au-dessus d’un tapis.',
        '**Garder** une photo nette du papillon, ailes visibles.',
      ],
      eviter: [
        '**Poursuivre** les papillons un par un en négligeant les paquets.',
        '**Asperger** un garde-manger ou une niche avec un insecticide.',
        '**Prêter** un vêtement ou un tapis dont vous n’êtes pas sûr.',
        '**Arracher** un nid encore habité sous le toit.',
        '**Reporter** au printemps ce que l’on découvre en hiver.',
      ],
      note: 'Le lainage est percé, l’enclos paraît intact et aucun fil ne traîne : lisez ce que nous écrivons sur [l’anthrène, cet autre mangeur de laine](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Plaisir, un appartement se parcourt vite, une maison avec garage et abri demande un tour plus long. Le prix du traitement reflète cette différence. Il est fixé d’après vos photos, avant tout déplacement.',
    garantie: {
      titre: 'Si Renart revient : la garantie contre les mites à Plaisir',
      paras: [
        'Un cocon oublié peut s’ouvrir après notre visite et libérer un papillon. Il ne trouvera ni paquet ouvert ni complice, et l’histoire s’arrête là. Notez son passage, surveillez la sentinelle, gardez les bocaux fermés.',
        'Quand des larves réapparaissent, c’est qu’une brèche nous a échappé ou qu’une autre s’est ouverte. Appelez-nous dans l’**année** qui suit : la fouille reprend, la cachette est recherchée, un nouveau passage a lieu si besoin. La garantie vaut pour la cuisine comme pour la penderie.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels de Plaisir : hôtels, restaurants, commerces, stockage',
      intro: 'Six zones d’activité, un centre commercial régional, sept hôtels : à l’échelle d’une entreprise, l’enclos se mesure en rayonnages. Nous visitons, nous chiffrons, nous intervenons aux heures creuses ; voir [nos solutions pour les professionnels](/professionnels).',
      items: [
        { t: 'Hôtels', x: 'Les **sept établissements** recensés par l’Insee totalisent 416 chambres. Tapis, plaids, rideaux de laine et réserves de petit-déjeuner relèvent des deux espèces : chaque type de local a son contrôle.' },
        { t: 'Restaurants et cuisines collectives', x: 'Le règlement (CE) n° 852/2004 impose la maîtrise des nuisibles. Réserve sèche, chariots, dessous d’étagères : nous vérifions, traitons les fentes et remettons l’attestation.' },
        { t: 'Animaleries, jardineries, centres équestres', x: 'Graines et aliments en sacs constituent la réserve idéale pour des larves. Nous aidons à séparer les lots, à fermer les bacs et à traiter les rayonnages vides.' },
        { t: 'Ameublement et décoration', x: 'Laine, feutre, plumes et tapis en stock : l’examen à la réception coûte moins cher qu’un lot perdu. Un traitement du local complète le tri, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Entretenir l’enclos : cinq habitudes pour une maison plaisiroise sans mites',
      items: [
        { t: 'Le poste de garde', x: 'Ce qui entre s’examine près de la porte : sachet, tapis, meuble, carton prêté.' },
        { t: 'Le coffre à grain', x: 'Un bidon à joint par type de graine, jamais de sac ouvert à même le sol du garage.' },
        { t: 'La ronde des saisons', x: 'Printemps et automne, on ouvre la malle, on déplie les couvertures, on aspire les lisières de tapis.' },
        { t: 'Le linge avant le repos', x: 'Ce qui a été porté est lavé ou nettoyé, puis enfermé. Une housse sur un pull sale enferme le voleur avec le butin.' },
        { t: 'Le toit refermé', x: 'Après le départ des oiseaux, on enlève le nid et l’on bouche l’accès, pour ne pas nourrir les larves de l’an prochain.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Plaisir (78370) : quand le voleur est déjà dans la place',
      paras: [
        'Une réserve d’hôtel contaminée avant l’arrivée d’un groupe, des larves dans les céréales des enfants, une robe de famille en soie entamée : certaines **urgences** ne laissent pas le temps d’une fable. Nous sommes joignables tous les jours, soirs, week-ends et jours fériés, au tarif ordinaire.',
        'Contactez-nous au **07 68 07 72 19** ou par WhatsApp. L’**exterminateur de mites** vous dit quoi fermer et quoi sortir, annonce le prix du traitement, puis vient à Plaisir à la date convenue.',
      ],
    },
    mairieNote: 'La **mairie** de Plaisir n’envoie pas d’équipe pour des mites chez un particulier. Le **bailleur**, le **syndic** ou l’occupant décide du traitement, selon l’endroit touché. Une habitation délaissée qui gêne tout un voisinage peut, elle, être signalée au service d’hygiène de la commune.',
  },
}

export default fiche
