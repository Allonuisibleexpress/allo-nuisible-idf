// Mites à Franconville (25/12/2026). Angle : la partition. Une grande demeure de la ville abrite l’école de musique, de danse et de théâtre : on lit une infestation comme un morceau (thème, tempo, refrain, fausses notes, final) et l’on pense aux matières de la musique et de la scène, feutre, laine, plumes, costumes.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/franconville.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95252', 'Franconville')
const INSEE = { label: 'Insee, comparateur de territoires, Franconville (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95252' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un papillon, une pause, deux papillons, une pause plus courte : les mites ont leur refrain. À Franconville, où une belle demeure blanche accueille l’école de musique, nous écoutons d’abord le rythme de l’infestation. Il dit de quelle mite il s’agit, depuis quand elle joue, et à quel moment le traitement doit entrer en scène.',
  societe: {
    titre: 'Société de désinsectisation à Franconville (95130) : les mites, lues comme une partition',
    paras: [
      'Une infestation n’est jamais une note isolée. Il y a un **thème**, la larve qui se nourrit ; un **refrain**, les papillons qui reviennent ; et des **silences**, qui font croire au public que le morceau est terminé. Applaudir trop tôt, c’est le piège classique. Notre **société de désinsectisation** apprend à compter les mesures : elle repère où l’on en est, puis choisit l’instrument qui convient, au lieu de frapper sur tout ce qui bouge.',
      'Deux solistes se cachent sous un seul nom. La **mite alimentaire** joue dans la cuisine, avec la farine, les fruits secs et les croquettes. La **mite des vêtements** joue en sourdine, dans la laine, la soie, le **feutre** et les plumes. À Franconville, **37 754 habitants** sur **6,23 km²** (Insee), elles trouvent des appartements chauffés, des copropriétés des années 1960 et 1970, des villas de meulière et des maisons en lisière de bois. Le décor change, l’air reste le même.',
      'Nos techniciens, tous **Certibiocide**, font la route depuis **Saint-Maurice** par l’A86 et l’A15, sept jours sur sept, sans cachet supplémentaire le soir ni le week-end. Un grattement dans la cloison n’appartient pas à ce répertoire : voyez la [dératisation à Franconville](/deratisation/franconville). Des boutons au réveil non plus : voyez les [punaises de lit à Franconville](/punaises-de-lit/franconville).',
    ],
  },
  chiffres: [
    { valeur: '57,3 %', texte: 'des ménages franconvillois étaient propriétaires de leur logement en 2023 : pour une bonne part des mites, c’est donc l’occupant lui-même qui dirige l’orchestre.', source: INSEE },
    { valeur: '37 754', texte: 'habitants à Franconville sur 6,23 km², soit 6 065 par km², de la gare aux maisons proches des bois.', source: GEO },
    { valeur: '50 jours', texte: 'la durée typique du cycle de la mite alimentaire, qui peut aller de 30 à 300 jours : voilà l’intervalle entre deux refrains.', source: WIKI_EN_PLODIA },
    { valeur: '2 semaines', texte: 'au moins, entre −18 et −20 °C, pour un lainage que l’on traite par le froid. Couper le morceau avant la fin ne sert à rien.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Franconville : cinq lieux, cinq mouvements',
    intro: 'Un même morceau sonne autrement selon la salle. Nous avons choisi cinq types d’adresses franconvilloises et, pour chacun, l’endroit où nous tendons l’oreille en premier.',
    zones: [
      {
        nom: 'L’école de musique, ouverture en feutre et velours',
        texte: 'Une grande maison du **XIXe siècle** abrite l’école municipale de musique, de danse et de théâtre. Elle nous donne l’occasion de rappeler un détail : le **feutre** et la **laine** figurent au menu de la mite des vêtements. Si vous gardez chez vous un instrument dans un étui doublé, une couverture de piano, un costume de scène en laine, ouvrez-les à la lumière. Un étui refermé pendant des mois offre l’ombre et le calme dont les larves profitent.',
        photo: photoVille('franconville', 'maison-musique.jpg', 'Maison bourgeoise du XIXe siècle à Franconville, devenue école de musique', 'La demeure qui abrite l’**école de musique** : chez soi, étuis doublés et costumes de laine se contrôlent comme une penderie.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Franconville_-_Maison_Suger_02.jpg'),
      },
      {
        nom: 'Les résidences et le square de l’Europe, un chœur de cuisines',
        texte: 'Commune rurale jusqu’en **1962**, Franconville s’est couverte de résidences jusque dans les années 1970. Dans un immeuble, les cuisines chantent **à l’unisson** : même colonne, même chaleur, mêmes gaines. Une mite alimentaire peut répondre d’un étage à l’autre. Nous vérifions d’abord la voix la plus proche, la vôtre, en ouvrant farines, pâtes, noix et épices. Si aucune fausse note n’en sort, il est temps d’écouter les voisins, avec le syndic si besoin.',
        photo: photoVille('franconville', 'square-europe.jpg', 'Le square de l’Europe à Franconville, pelouse et arbres entourés d’immeubles', 'Le **square de l’Europe** : dans une résidence, les cuisines superposées peuvent se renvoyer des mites alimentaires.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Franconville_-_Square_de_l_Europe.jpg'),
      },
      {
        nom: 'Les villas de meulière, mouvement lent',
        texte: 'Près du boulevard, des maisons du début du XXe siècle montrent leurs pignons de bois et leurs encadrements de brique. Tout y va plus lentement : un tapis reste en place des années, une armoire ne se vide qu’aux grands ménages. La **mite des vêtements** s’accorde à ce tempo, elle peut mettre **deux ans** à boucler son cycle. Nous retournons les bords de tapis, tirons les meubles lourds et montons au grenier si vous nous y conduisez. Le traitement se concentre ensuite sur les points actifs, sans toucher aux pièces où rien n’est trouvé.',
        photo: photoVille('franconville', 'villa-meuliere-berteaux.jpg', 'Façade d’une villa en meulière à Franconville, pignon à lambrequins de bois et encadrements de brique', 'Une **villa en meulière** : sous un tapis qui n’a pas bougé depuis des années, les larves ont tout leur temps.', 'CVB', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:131_boulevard_Maurice-Berteaux_Franconville.jpg'),
      },
      {
        nom: 'L’avenue des Marais, duo de la cuisine et du garage',
        texte: 'Pavillons en file, haies taillées, colline boisée au fond : ici, la cuisine a un partenaire. Le **garage** ou l’abri peut garder les paquets d’avance, les croquettes, les graines pour oiseaux, et la **mite alimentaire** passe d’une scène à l’autre. Si l’on ne traite que la cuisine, le garage redonne la réplique quelques semaines plus tard. Nous demandons donc à voir les deux le même jour, et nous regardons sous le toit si des lainages sont troués.',
        photo: photoVille('franconville', 'avenue-marais.jpg', 'L’avenue des Marais à Franconville, pavillons aux toits de tuiles, haies taillées et colline boisée au fond', 'L’**avenue des Marais** : dans un pavillon, on contrôle la réserve du garage en même temps que les placards.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Franconville_-_Avenue_des_Marais.jpg'),
      },
      {
        nom: 'La gare, tempo rapide',
        texte: 'La gare de Franconville-Le Plessis-Bouchard reçoit la ligne H et le RER C. Autour, on croise des commerces de bouche et des logements où l’on emménage. Un emménagement accélère tout : cartons ouverts à moitié, courses faites en grand, placards repris sans contrôle. Avant de remplir une cuisine vide, écoutez-la : des **cocons** dans les trous d’étagère sont les dernières notes de l’occupant précédent, et un embout fin d’aspirateur les fait taire. Prenez une photo avant, elle servira si le propriétaire doit être prévenu.',
        photo: photoVille('franconville', 'gare.jpg', 'Bâtiment voyageurs de la gare de Franconville - Le Plessis-Bouchard', 'La **gare de Franconville** : dans un logement que l’on reprend, les trous d’étagère peuvent garder des cocons de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Franconville_Plessis_Bouchard_-_Franconville_(FR95)_-_2024-10-26_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Franconville : reconnaître les deux solistes à leur timbre',
    intro: 'L’une se montre, l’autre se tait. Quatre images aident à mettre un nom sur le papillon, la larve ou le dégât que vous avez trouvé.',
    items: [
      {
        nom: 'La soliste de la cuisine',
        texte: 'Son costume change au milieu de l’aile : **gris clair** en haut, **cuivré** en bas. Elle porte le nom savant de Plodia interpunctella, mais tout le monde dit mite alimentaire. Elle vole, se pose, repart. Sa partition à elle, ce sont les **100 à 300 œufs** qu’elle laisse près de vos denrées, et qui éclosent en **2 à 14 jours**.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** en gros plan : la rupture de couleur au milieu de l’aile est sa signature.' },
      },
      {
        nom: 'La même, après le dernier salut',
        texte: 'Ramassée sur le carrelage ou dans un bol, elle reste identifiable grâce à ses deux teintes. Gardez-la, elle vaut une carte de visite. La suite du morceau se joue plus haut : la larve, **blanc sale à rosée**, 12 à 14 mm, sort de la nourriture à la fin de sa croissance et tisse son cocon contre le plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : conservée sur un papier, elle permet une identification sans déplacement.' },
      },
      {
        nom: 'La soliste en sourdine',
        texte: 'Dorée, sans motif, de **7 à 10 mm**, la mite des vêtements ne cherche pas la lumière de la rampe. Elle court se cacher. L’adulte ne prend aucun repas. On compte **40 à 50 œufs** par femelle, déposés dans une matière animale : laine, soie, plume, fourrure, feutre, cuir.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : pas de dessin sur l’aile, un doré uniforme et le goût de l’ombre.' },
      },
      {
        nom: 'La trace écrite de son passage',
        texte: 'Le tissu porte des **blancs** là où il devrait y avoir des fibres. Autour, de la soie en tube ou en nappe, et des grains de la couleur de l’étoffe. Les cols et les revers, marqués par la transpiration, sont attaqués les premiers. Quand la soie manque et que des peaux velues la remplacent, l’anthrène a joué à sa place.',
        photo: { ...PH_DEGATS, legende: 'Des **trous de mites dans la laine** : la larve a mangé les fibres et laissé ses grains sur place.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi le refrain des mites reprend dans un logement franconvillois',
    paras: [
      '**Le tempo trompe.** La mite alimentaire peut boucler son cycle en **25 jours** dans de bonnes conditions, ou s’étirer sur des mois. Après un grand nettoyage, plusieurs semaines sans papillon paraissent une victoire. Pendant ce temps, des œufs éclosent dans un paquet oublié et des larves montent tisser au plafond. Le refrain revient au moment où l’on a cessé d’écouter. Un piège de contrôle sert à tenir la mesure à votre place. À défaut, une croix sur le calendrier à chaque papillon aperçu suffit pour voir si les intervalles raccourcissent, ce qui annonce une infestation qui s’étend.',
      '**Le chef d’orchestre manque.** Dans un foyer, l’un fait les courses, l’autre range, un troisième nourrit le chat. Personne n’a la vue d’ensemble. À Franconville, **45,4 %** des ménages étaient installés depuis dix ans ou plus en 2023 (Insee) : les réserves se sont déposées par couches. Un tri fait à deux, tous les paquets posés ensemble sur la table, remet chaque instrument à sa place et fait apparaître la fausse note.',
      '**La salle est chauffée.** Avec **77,7 %** d’appartements (Insee, 2023), la ville offre aux mites de cuisine un hiver confortable, puisque vingt degrés environ leur suffisent pour donner des papillons. En maison, le registre s’élargit : garage, cave, combles, et parfois un nid vide dont les **plumes** alimentent la mite des vêtements. Les bois des Rinvals et de Saint-Marc ne sont pas en cause ; c’est ce que l’on garde sous son propre toit qui compte.',
      '**On joue trop fort.** Une bombe vidée dans la cuisine fait du bruit, tue quelques papillons et ne touche pas les larves enfermées dans leur nourriture. L’université du Kentucky est nette sur ce point : il faut trouver et détruire les denrées infestées. Pour les textiles, elle déconseille d’asperger les vêtements et la literie. Le bon **traitement** est précis, placé, et il laisse votre linge et vos aliments en dehors. Il commence d’ailleurs par un travail peu bruyant, le tri, qui prive les larves de leur nourriture avant que le premier appareil soit branché.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Franconville (95130) : quatre mouvements, du prélude au final',
    etapes: [
      { t: 'Prélude : l’accord', x: 'Une photo sur WhatsApp ou un appel, et nous nous accordons sur l’insecte, les pièces concernées et le prix. Celui-ci démarre à **120 € TTC** pour une cuisine ou une penderie. Pour une maison ou un local professionnel, vous recevez un devis ([les prix, espèce par espèce](/tarifs/mites)).' },
      { t: 'Premier mouvement : l’écoute', x: 'Le technicien interroge, ouvre, soulève. Depuis quand, à quel rythme, dans quelle pièce ? Il inspecte denrées, étagères, plafonds, tapis, étuis et housses, et il localise le foyer avant de sortir son matériel. S’il y en a deux, un dans la cuisine et un dans la chambre, chacun aura son propre traitement.' },
      { t: 'Deuxième mouvement : l’exécution', x: 'Tri des denrées ou des textiles, puis **aspiration** des fentes, **vapeur sèche** sur ce qui la supporte et, si l’infestation est dispersée, **insecticide** déposé dans les fissures. La nourriture, le linge et le couchage n’en reçoivent jamais.' },
      { t: 'Final : la tenue de note', x: 'Des **pièges à phéromones** mesurent la baisse. Vous conservez une attestation et des consignes de rangement. La **garantie** court sur un an, et un nouveau passage est programmé si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Franconville (95130) : cinq morceaux types',
    cas: [
      { t: 'Le refrain de la cuisine refaite', x: 'Situation type : meubles neufs, denrées en bocaux, et des papillons malgré tout. Les larves s’étaient logées avant les travaux dans l’angle du plafond et derrière la crédence. Nous aspirons ces zones, contrôlons le dos des caissons et traitons les fentes restantes.' },
      { t: 'L’étui oublié en haut de l’armoire', x: 'Imaginons un instrument délaissé, dans un étui doublé de feutre. À la reprise des cours, la doublure est grignotée. L’étui serait vidé, aspiré puis examiné, et l’armoire inspectée tout entière, car rien ne dit que l’étui était le point de départ.' },
      { t: 'Le costume de laine avant une représentation', x: 'Une veste trouée, un spectacle proche. On isole la veste, on contrôle le portant, on choisit le nettoyage à sec plutôt que le lavage. Dans cette situation, le meuble serait traité en parallèle pour que le costume suivant n’y passe pas.' },
      { t: 'Le contretemps du sac de croquettes', x: 'Dans ce cas type d’un pavillon, la cuisine est propre et le garage mène la danse. Le sac entamé montre des fils. Il est jeté, l’étagère aspirée et traitée, et les croquettes suivantes vont dans un bac à couvercle. La cuisine reste sous surveillance le temps de vérifier que plus rien n’y arrive.' },
      { t: 'La réserve d’un commerce de la gare', x: 'Des larves dans un carton de fruits secs, une clientèle qui passe tôt. Nous interviendrions hors ouverture, en écartant le lot avec l’exploitant, puis en traitant les rayonnages vides. L’attestation serait remise le jour du passage.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Franconville : qui paie, du propriétaire occupant au syndic ?',
    paras: [
      'Avec plus d’un ménage sur deux propriétaire de ses murs, la réponse est ici plus simple qu’ailleurs : dans **son** logement, le propriétaire occupant commande et règle le traitement. La copropriété, elle, s’occupe des parties communes, pas des placards ni des penderies.',
      'Le **locataire**, lui, distingue deux temps. Pendant le bail, des mites venues avec ses courses ou ses lainages restent à sa charge. À l’entrée, l’article 6 de la loi du 6 juillet 1989 lui garantit un logement exempt de nuisibles et de parasites, et le logement décent suppose l’absence d’animaux nuisibles. Des cocons sous les étagères se notent sur l’état des lieux, photo à l’appui.',
      'Le **syndic** entre en scène pour les parties communes : gaine technique, local, comble. Cette désinsectisation peut être répercutée dans les charges récupérables d’un locataire. Si plusieurs lots sont concernés, faites inscrire la question à l’ordre du jour, avec notre attestation comme pièce jointe ([qui paie quoi en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination des mites à Franconville ?', a: 'Le premier prix est de **120 € TTC**, pour une cuisine ou une penderie. Au-delà d’une pièce, un devis gratuit suit vos photos ([tarifs mites](/tarifs/mites)). Il ne varie ni le soir ni le dimanche.' },
    { q: 'Les mites peuvent-elles abîmer un instrument de musique ?', a: 'Elles s’intéressent aux matières animales. Un feutre, une doublure de laine, un cuir peuvent être attaqués s’ils restent longtemps dans l’ombre. Ouvrez l’étui, aspirez-le doucement et montrez-nous une photo avant d’y appliquer quoi que ce soit.' },
    { q: 'Mon costume de théâtre est troué : faut-il traiter toute l’armoire ?', a: 'Il faut au moins la contrôler. Cols, revers et coutures des autres pièces, fond du meuble, housses. Nous traitons ensuite le meuble dans ses rainures, et le linge suit son étiquette.' },
    { q: 'J’habite une copropriété des années 1970 près du square de l’Europe : les mites passent-elles par les gaines ?', a: 'La mite alimentaire vole et peut profiter d’une gaine ou d’une porte. C’est une possibilité, pas une certitude. Contrôlez vos denrées, puis interrogez vos voisins de colonne et prévenez le syndic si plusieurs cuisines sont touchées.' },
    { q: 'Ma maison borde le bois des Rinvals : les mites viennent-elles de la forêt ?', a: 'Rien ne permet de l’affirmer. Celles qui abîment vos provisions ou vos pulls vivent de ce que la maison leur laisse. Regardez plutôt un nid vide sous le toit, un sac de graines ou un vieux tapis.' },
    { q: 'Une villa en meulière demande-t-elle un traitement particulier ?', a: 'Elle demande surtout du temps d’inspection : parquets, plinthes hautes, armoires lourdes, grenier. Le traitement reste ciblé sur les endroits actifs. Le devis précise les pièces concernées et ce que nous avons laissé de côté, avec la raison.' },
    { q: 'Peut-on traiter un commerce proche de la gare sans fermer ?', a: 'Nous venons avant l’arrivée des clients ou après le dernier. La réserve doit être accessible et les denrées dégagées des rayonnages à traiter. Nous convenons du reste sur place avec vous, y compris du délai avant de regarnir les étagères.' },
    { q: 'Je m’installe à Franconville dans un appartement vide : que vérifier dans la cuisine ?', a: 'Les trous d’étagère, les charnières, le dessus des meubles hauts et l’angle du plafond. Un cocon ou un papillon mort se photographie avant le déballage. Passez l’aspirateur dans chaque perforation, puis rangez.' },
    { q: 'Quelle est la vraie différence entre les deux mites ?', a: 'Le repas des larves. Les unes vivent de céréales, de fruits secs ou de chocolat, les autres de laine, de soie et de plumes. De là découlent la pièce, les dégâts et le traitement ([le détail en images](/blog/mites-alimentaires-ou-mites-des-vetements-difference)).' },
    { q: 'Pourquoi les papillons reviennent-ils tous les deux mois environ ?', a: 'Le cycle typique de la mite alimentaire dure une cinquantaine de jours, mais il varie largement avec la chaleur et la nourriture. Un retour à intervalle régulier suggère un foyer encore nourri. Cherchez un paquet, pas un trou dans la moustiquaire.' },
    { q: 'Écraser les papillons sert-il à quelque chose ?', a: 'Cela soulage, sans rien résoudre. Tant que la denrée infestée est là, les larves prennent la relève. Photographiez l’insecte d’abord, il a plus de valeur identifié qu’aplati.' },
    { q: 'Les larves de mites sont-elles dangereuses pour la santé ?', a: 'On ne leur connaît ni piqûre ni maladie transmise. La mite des vêtements peut déclencher des allergies chez des personnes sensibles. Un aliment souillé reste à jeter, et un avis médical s’impose en cas de réaction.' },
    { q: 'Où chercher en premier quand un pull est troué ?', a: 'Sur le pull lui-même, à l’envers et le long des coutures. Puis sur ses voisins, au fond du tiroir, sous le tapis le plus proche. S’il n’y a rien, pensez au grenier et à un nid d’oiseau vide.' },
    { q: 'La vapeur sèche peut-elle décolorer un tapis ?', a: 'Certaines teintures anciennes la supportent mal, c’est pourquoi le technicien examine le tapis avant de décider. Il peut proposer le froid ou une aspiration répétée des deux faces. Le choix se fait avec vous.' },
    { q: 'Quatre jours de congélateur suffisent-ils pour un bonnet de laine ?', a: 'Non, cette durée concerne un petit sac de denrées à −18 °C. Un textile demande **deux semaines au minimum**, entre −18 et −20 °C, dans un sac étanche. C’est la recommandation d’English Heritage.' },
    { q: 'Les pièges à phéromones font-ils partie du traitement ?', a: 'Ils l’accompagnent. Ils capturent des mâles et donnent une tendance semaine après semaine. Seuls, ils laissent les femelles pondre et les larves manger.' },
    { q: 'Je possède de vieilles boules antimites : bonne ou mauvaise idée ?', a: 'Mauvaise. Le paradichlorobenzène qui entrait dans la composition d’anciens produits est interdit comme biocide dans l’Union européenne depuis 2008. Le cèdre, pour sa part, est rarement efficace.' },
    { q: 'Que couvre exactement la garantie d’un an ?', a: 'Le retour des mites après notre traitement. Vous nous appelez, nous revenons inspecter et nous traitons de nouveau si besoin. Un papillon isolé juste après l’intervention se note simplement.' },
    { q: 'Quelles villes proches de Franconville couvrez-vous ?', a: 'Les voisines [Ermont](/mites/ermont), [Sannois](/mites/sannois), [Cormeilles-en-Parisis](/mites/cormeilles-en-parisis), [Montigny-lès-Cormeilles](/mites/montigny-les-cormeilles) et [Taverny](/mites/taverny) ont chacune leur page. Pour une vue d’ensemble : [traitement des mites en Île-de-France](/services/mites).' },
    { q: 'Quel numéro appeler pour un exterminateur de mites à Franconville ?', a: 'Le **07 68 07 72 19**, tous les jours. Indiquez la pièce, la date du premier papillon et le rythme des suivants. Avec une photo, le prix est donné dans la conversation. Pour un commerce ou une copropriété, ajoutez la surface de la réserve ou le nombre de logements concernés.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Franconville (Val-d’Oise)', 'urbanisation, bois des Rinvals, gare, école de musique'),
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
      titre: 'Se débarrasser des mites à Franconville (95130) : la partition en 7 mesures',
      points: [
        '**Écouter** : noter la date et la pièce de chaque papillon.',
        '**Nommer** : aile à deux tons en cuisine, aile dorée près des lainages.',
        '**Chercher la source** : un paquet, un tapis, un étui, un nid vide.',
        '**Traiter juste** : fentes et supports, jamais les aliments ni le linge.',
        '**Compter** : dès 120 € TTC pour une pièce, devis gratuit au-delà ([tarifs](/tarifs/mites)).',
        '**Tenir la note** : garantie d’un an et pièges de contrôle.',
        '**Presser le tempo** : en cas d’urgence, nous répondons 7j/7 sans majoration.',
      ],
    },
    barometre: 'Les chiffres de cycle, de ponte et de température sont repris de sources publiques, énumérées au bas de la page. Pour écouter chaque soliste séparément : [celle des provisions](/blog/mites-alimentaires-cuisine), puis [celle des lainages](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un insecte vous échappe encore ? Faites défiler [les photos de notre identificateur](/identifier-nuisible) et arrêtez-vous sur la plus ressemblante.',
    methodes: {
      titre: 'Élimination des mites à Franconville : les instruments et leur place dans l’orchestre',
      intro: 'Nous les avons tous, nous ne les faisons pas tous jouer. Un traitement réussi tient davantage à l’ordre d’entrée qu’au volume.',
      items: [
        { t: 'L’aspirateur, la basse continue', x: 'Présent du début à la fin : plinthes, perforations, glissières, bords et dessous de tapis. Il retire physiquement œufs, larves et cocons.' },
        { t: 'La vapeur sèche, l’attaque nette', x: 'Un passage lent, une chaleur vive, sans produit. Elle traite étagères, sommiers et tapis résistants, mais son effet cesse dès que l’appareil s’éloigne.' },
        { t: 'Le froid, la note longue', x: 'Pour la fourrure, la soie, le cachemire, on préfère un séjour prolongé au congélateur. Les pièces y entrent en sac étanche.' },
        { t: 'L’insecticide, le trait précis', x: 'Quelques fissures, un dos de meuble, une plinthe : le technicien Certibiocide le pose là où une larve se cache, et nulle part ailleurs.' },
        { t: 'Le piège, le métronome', x: 'Il bat la mesure après le départ du technicien. Des captures qui s’espacent annoncent la fin du morceau, des captures qui reprennent nous font revenir.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Franconville : ce que vous entendrez, et ce que vous n’entendrez pas',
      items: [
        { t: 'Un diagnostic avant un devis', x: 'Nous demandons une photo et un rythme. Le prix vient ensuite, dès 120 € TTC, et il ne bouge pas avec l’heure.' },
        { t: 'Pas de promesse en l’air', x: 'Des cocons peuvent encore éclore après le passage : nous le disons d’avance.' },
        { t: 'Des gestes expliqués', x: 'Pourquoi aspirer ici, pourquoi ne pas vaporiser là. Vous restez libre de choisir une méthode sans insecticide quand elle convient.' },
        { t: 'Une attention aux belles pièces', x: 'Tapis, costume, étui, couverture de famille : on cherche à les sauver avant de parler de les jeter.' },
        { t: 'Une présence discrète', x: 'Un véhicule banalisé sur simple demande, pratique dans une petite copropriété.' },
        { t: 'Un rappel possible', x: 'Un an de garantie, une attestation, et le même numéro si le refrain reprend.' },
      ],
    },
    attente: {
      titre: 'Franconville, avant l’entrée du technicien : jouer juste contre les mites',
      faire: [
        'Relever le **rythme** : dates, heures, nombre de papillons.',
        'Mettre de côté la **denrée suspecte**, emballée et sortie du logement.',
        'Ouvrir à la lumière **étuis, housses et boîtes** à chapeaux.',
        'Enfermer le **textile atteint** dans un sac à son nom.',
        'Libérer l’**accès** aux plinthes et au dessous des tapis.',
      ],
      eviter: [
        'Vider une **bombe insecticide** dans la cuisine ou le dressing.',
        'Croire à la fin après **deux semaines calmes**.',
        'Laver un **lainage fragile** à chaud sans lire l’étiquette.',
        'Ranger un costume **humide de sueur** après une représentation.',
        'Déplacer un **meuble infesté** vers une autre chambre.',
      ],
      note: 'Aucune soie, des poils, des mues brunes sous le tapis ? Ce n’est plus la même musique : consultez [la page de blog sur l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Franconville, trois éléments fixent le prix d’un traitement contre les mites : l’espèce, le nombre de pièces et la présence de textiles délicats à ménager. Vous l’apprenez au téléphone ou par message, pas sur le pas de la porte.',
    garantie: {
      titre: 'Un rappel après le final ? La garantie d’un an à Franconville',
      paras: [
        'Un papillon tardif sorti d’un ancien cocon ressemble à une note tenue : elle s’éteint. Laissez le piège compter et gardez vos bocaux fermés, c’est la meilleure écoute possible.',
        'Un vrai nouveau départ s’entend autrement : larves jeunes, soie fraîche dans un paquet récent, trou qui s’agrandit. Appelez-nous, la garantie est valable **un an** : nous réinspectons la pièce et reprenons le traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Professionnels de Franconville : cuisines, scènes et boutiques face aux mites',
      intro: 'L’Insee recensait **820 établissements employeurs** à Franconville fin 2024. Ceux qui stockent de la nourriture ou du textile ont intérêt à agir dès la première larve.',
      items: [
        { t: 'Commerces de bouche', x: 'Farine, chocolat, fruits secs et épices inspectés, supports traités hors ouverture. Le règlement (CE) n° 852/2004 fait de la maîtrise des nuisibles une obligation de la profession.' },
        { t: 'Lieux de spectacle et associations', x: 'Costumes, chapeaux, tentures : un vestiaire de scène se contrôle par portant, avec une mise au froid ou un nettoyage à sec pour les pièces atteintes.' },
        { t: 'Syndics de copropriété', x: 'Contrôle d’une colonne de cuisines, traitement des lots touchés, attestation par logement. Nous fixons une seule date pour tous.' },
        { t: 'Magasins de vêtements et retoucheries', x: 'Un rouleau de laine ou un lot de manteaux douteux s’isole avant de rejoindre la réserve. [Demandez un passage professionnel](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Mites éliminées : garder le tempo à Franconville en cinq gestes',
      items: [
        { t: 'Accorder les contenants', x: 'Des bocaux à joint pour ce qui se moud, se casse ou se grignote. Un paquet plié n’est pas un couvercle.' },
        { t: 'Reprendre du début', x: 'Le paquet le plus ancien passe devant le plus neuf, à chaque retour de courses.' },
        { t: 'Aérer les étuis', x: 'Instrument, chapeau ou costume : une ouverture régulière dérange les larves mieux qu’un parfum.' },
        { t: 'Varier le parcours de l’aspirateur', x: 'Un jour le milieu du tapis, un autre l’envers et les bords. Les mites se tiennent là où l’on ne passe pas.' },
        { t: 'Ranger propre', x: 'Un lainage lavé et sec, mis en housse fermée, n’attire plus par ses traces de sueur.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Franconville (95130) : quand il faut entrer tout de suite',
      paras: [
        'Un concert ou une cérémonie qui approche et une tenue trouée, un stock de commerce compromis, des larves au-dessus du plan de travail la veille d’un repas de famille : ces appels passent en **urgence**, dimanche compris, au tarif habituel.',
        'Faites le **07 68 07 72 19** ou postez une photo sur WhatsApp. L’**exterminateur de mites** qui vous répond donne les premières mesures, le prix du traitement et une date de passage à Franconville.',
      ],
    },
    mairieNote: 'À Franconville, des mites dans un logement restent une affaire privée : **propriétaire**, locataire ou **syndic** selon le cas. Tournez-vous vers la **mairie** seulement si un local délabré ou un logement insalubre devient un problème d’hygiène pour le voisinage.',
  },
}

export default fiche
