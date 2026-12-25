// Mites à Paris 5e (25/12/2026). Angle : la leçon d’observation ; une question, une hypothèse, une vérification, puis seulement le traitement.
// Faits sur l’arrondissement : maquettes/outils/derat-blocs/dossiers/paris-5.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75105', 'Paris 5e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Au Quartier latin, on aime comprendre avant d’agir. Bonne nouvelle : face aux mites, c’est la seule façon d’en sortir. Une observation, une hypothèse, un test de quelques jours, et le foyer se dévoile. Nous menons cette démarche avec vous, puis nous passons à la pratique, étagère ou penderie.',
  societe: {
    titre: 'Société de désinsectisation à Paris 5e (75005) : la mite, étude de cas en deux espèces',
    paras: [
      'Posons le problème. Un petit papillon vole dans un appartement de la place Monge ou une chambre près du Panthéon. **Hypothèse A** : une mite alimentaire, dont les larves vivent dans une denrée sèche. **Hypothèse B** : une mite des vêtements, dont les larves consomment laine, soie, plumes ou fourrure. Tant que l’on n’a pas tranché, chaque action a une chance sur deux de viser la mauvaise pièce. Notre **société de désinsectisation** commence donc par une vérification, pas par un produit.',
      'Le raisonnement vaut aussi pour la suite. Un placard vidé sans résultat n’est pas un échec, c’est une hypothèse écartée. Un piège qui se remplit près de la cuisine et reste vide au salon constitue une donnée. En procédant ainsi, on évite deux travers : traiter partout par précaution, ou renoncer parce que le premier essai n’a rien donné. La biologie de ces insectes est bien décrite, il suffit de s’en servir.',
      'Le 5e compte **55 252 habitants** pour **2,54 km²** (Insee), des quais de Seine au Val-de-Grâce. Nos techniciens **Certibiocide** partent de Saint-Maurice et y travaillent tous les jours, soirées et week-ends au tarif ordinaire. Une troisième hypothèse mérite d’être connue ici, puisque nous lui consacrons une page : [l’anthrène à Paris 5e](/anthrenes/paris-5), un coléoptère qui troue les mêmes lainages.',
    ],
  },
  chiffres: [
    { valeur: '55 252', texte: 'habitants dans l’arrondissement du Panthéon. Dans une petite surface, cuisine et vêtements cohabitent : deux hypothèses pour une seule pièce.', source: GEO },
    { valeur: '20 °C', texte: 'environ : la température qui permet au papillon de la mite alimentaire d’apparaître. Une cuisine chauffée remplit la condition en janvier comme en juin.', source: WIKI_PLODIA },
    { valeur: '28 °C', texte: 'celle qui convient le mieux aux larves de la mite des vêtements. Un placard adossé à une colonne chaude part avec un avantage.', source: WIKI_TINEOLA },
    { valeur: '25 jours', texte: 'le cycle le plus court relevé pour la mite alimentaire. Une expérience de surveillance doit durer au moins aussi longtemps.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Paris 5e : cinq terrains d’observation, du marché à la montagne Sainte-Geneviève',
    intro: 'Saint-Victor, Jardin-des-Plantes, Val-de-Grâce et Sorbonne composent l’arrondissement. Pour chacun des cinq lieux retenus, nous formulons la question que nous nous posons en entrant, et la manière d’y répondre.',
    zones: [
      {
        nom: 'La rue Mouffetard : d’où vient le premier œuf ?',
        texte: 'Boulangeries, fromagers et primeurs se succèdent **rue Mouffetard**. On soupçonne spontanément le dernier achat. **Vérification** : placez les denrées récentes dans des bocaux séparés, datés, et attendez. Si la soie se forme dans un paquet plus ancien, resté au placard, les courses du jour sont innocentées. Ce contrôle demande de la patience, mais il évite de changer de commerçant pour rien.',
        photo: photoVille('paris-5', 'rue-mouffetard.jpg', 'Étals et terrasses de la rue Mouffetard', 'La **rue Mouffetard** : des bocaux datés permettent de savoir quel achat a introduit la mite alimentaire.', 'LPLT', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rue_Mouffetard.JPG'),
      },
      {
        nom: 'Le Panthéon et la Sorbonne : une pièce, deux espèces ?',
        texte: 'Autour du **Panthéon**, résidences étudiantes et petits logements entourent les universités. Dans une chambre où le riz voisine avec les pulls, un seul papillon laisse les deux hypothèses ouvertes. **Vérification** : une photo de l’aile, puis deux fouilles distinctes, l’étagère à provisions d’un côté, le tiroir à lainages de l’autre. Il arrive que la réponse soit « les deux », et le traitement se fait alors en une seule venue.',
        photo: photoVille('paris-5', 'place-du-pantheon.jpg', 'La place et la façade du Panthéon', 'La **place du Panthéon** : dans une chambre d’étudiant, provisions et pulls exigent deux vérifications séparées.', 'Jason Riedy', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Paris_75005_Place_du_Panth%C3%A9on_20160417_(3).jpg'),
      },
      {
        nom: 'Le Jardin des plantes : l’insecte vient-il de dehors ?',
        texte: 'Avec ses 27 hectares, le **Jardin des plantes** alimente bien des soupçons chez ses riverains. Or les deux mites de la maison vivent de denrées sèches et de fibres animales, non de massifs fleuris. Le lien possible passe par les **oiseaux** : un nid déserté sous un toit, rue Cuvier ou ailleurs, contient des plumes. **Vérification** : comparer la fréquence des papillons dans la pièce la plus haute et dans les autres.',
        photo: photoVille('paris-5', 'jardin-des-plantes.jpg', 'Les parterres fleuris du Jardin des plantes', 'Le **Jardin des plantes** : les mites ne viennent pas des massifs, mais un nid abandonné sous un toit voisin peut compter.', 'Nemo bis', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:2015-05-27_Paris,_Jardin_des_plantes_01.jpg'),
      },
      {
        nom: 'Les arènes de Lutèce et Saint-Victor : que cache la cave ?',
        texte: 'Près des **arènes de Lutèce**, des rues calmes, des immeubles anciens, des caves. L’occupant jure que tout est propre à l’étage, et il a raison. **Hypothèse** : le foyer se trouve plus bas, dans un tapis roulé ou un carton de couvertures. **Vérification** : descendre avec une lampe et regarder la face interne du rouleau. Des grains de la couleur de la laine closent la discussion en quelques instants.',
        photo: photoVille('paris-5', 'arenes-de-lutece.jpg', 'La piste et les gradins des arènes de Lutèce', 'Les **arènes de Lutèce** : si l’étage est sain, l’hypothèse suivante est le tapis roulé à la cave.', 'Brodigny', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ar%C3%A8nes_de_Lut%C3%A8ce_(vue_actuelle).jpg'),
      },
      {
        nom: 'La place Monge : l’infestation est-elle encore active ?',
        texte: 'Des étals sont montés les jours de marché sur la **place Monge**. Vous avez trié vos provisions il y a un mois, et un papillon mort vous attend sur l’évier. Reliquat ou reprise ? **Vérification** : nettoyer, puis observer une surface claire et un bocal témoin. Aucun nouvel insecte au terme d’un cycle complet, l’épisode est clos. Une larve fraîche, et l’on repart à la recherche d’une source manquée.',
        photo: photoVille('paris-5', 'place-monge-marche.jpg', 'Les armatures des étals du marché de la place Monge, entre les platanes', 'La **place Monge** : après le tri des provisions, un bocal témoin indique si les mites sont encore actives.', 'Mbzt', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:P1340270_Paris_V_place_Monge_rwk.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Paris 5e, travaux pratiques : quatre planches pour identifier une mite',
    intro: 'Une loupe aide, un téléphone suffit. Notez ce que vous voyez avant de lire la légende, puis comparez. Pour une correction gratuite, transmettez-nous votre cliché.',
    items: [
      {
        nom: 'Planche I. La mite alimentaire, au repos',
        texte: '**Observation** : des ailes bicolores, gris clair à la base, cuivrées vers la pointe. **Conclusion** : **Plodia interpunctella**, la pyrale des fruits secs. **Conséquence** : la larve a mangé une denrée sèche dans ce logement ou tout près. La position du papillon n’apprend presque rien, contrairement à celle des fils.',
        photo: { ...PH_PYRALE, legende: '**Planche I** : la mite alimentaire et sa limite nette entre zone claire et zone cuivrée.' },
      },
      {
        nom: 'Planche II. Le même insecte, après sa mort',
        texte: '**Observation** : corps sec, écailles en partie perdues, contraste préservé. **Limite** : l’âge du spécimen est impossible à estimer à l’œil nu. **Méthode** : retirez-le, notez la date, vérifiez l’endroit chaque semaine. C’est l’apparition d’un deuxième individu, et non la découverte du premier, qui constitue un résultat.',
        photo: { ...PH_PLODIA, legende: '**Planche II** : une mite alimentaire morte, reconnaissable, mais impossible à dater à l’œil.' },
      },
      {
        nom: 'Planche III. La mite des vêtements, en fuite',
        texte: '**Observation** : un insecte doré, sans dessin, de 7 à 10 mm, qui court vers l’ombre. **Conclusion** : **Tineola bisselliella**. **Expérience simple** : ouvrez le placard dans la pénombre, puis allumez. L’espèce craint la clarté et se trahit par ce mouvement. L’adulte n’a pas mangé vos lainages, il ne se nourrit pas du tout.',
        photo: { ...PH_TINEOLA, legende: '**Planche III** : la mite des vêtements, dorée et sans dessin, qui se dérobe à la lumière.' },
      },
      {
        nom: 'Planche IV. Le tissu attaqué, à la loupe',
        texte: '**Observation** : brins sectionnés, tubes ou plaques de soie, grains teints comme l’étoffe. **Conclusion** : larves de mite des vêtements. **Contre-épreuve** : pas de soie, mais des enveloppes velues abandonnées ? Vous regardez le travail d’un anthrène. Les deux coupables peuvent d’ailleurs partager une même couverture.',
        photo: { ...PH_DEGATS, legende: '**Planche IV** : fibres sectionnées et grains colorés, la signature des larves dans une laine.' },
      },
    ],
  },
  local: {
    titre: 'Mites dans le 5e : trois erreurs de raisonnement, et comment les éviter',
    paras: [
      '**Confondre la corrélation et la cause.** Les papillons sont apparus après l’achat d’un tapis, donc le tapis est coupable. Peut-être. Mais s’ils ont une aile bicolore, ils sortent d’un paquet de noix, et le tapis n’y est pour rien. Avant de conclure, on identifie l’espèce. C’est une étape courte, gratuite sur photo, et la plus négligée. Des tapis sains sont jetés, pendant que la semoule fautive reste en place.',
      '**S’arrêter au premier résultat.** Vous trouvez un sachet tissé de soie, vous le jetez, vous êtes soulagé. Or une larve qui a fini de manger quitte l’aliment et grimpe vers l’angle du plafond. Le sachet éliminé, sa population est déjà partiellement ailleurs. Un raisonnement complet demande : qu’est devenu ce qui en est sorti ? Les hauteurs, les charnières et les trous d’étagère font partie de la réponse.',
      '**Manquer de témoin.** Comment savoir si un traitement a fonctionné sans point de comparaison ? Un piège à phéromones posé avant et après, un bocal de farine saine laissé fermé, une étagère nettoyée que l’on inspecte : voilà des repères. Sans eux, chaque papillon relance l’inquiétude. Avec eux, on voit la courbe descendre. Le piège ne prend que des mâles, mais une tendance se lit très bien sur les mâles seuls.',
      'Le contexte local ajoute ses propres variables. Caves voûtées, immeubles parmi les plus anciens de Paris, chambres occupées au rythme de l’**année universitaire** : quand un logement change d’occupant à la rentrée, l’historique se perd. Interrogez les voisins, demandez au bailleur ce qui a été stocké là. Une donnée ancienne évite parfois une semaine de recherche. Les vieilles pierres n’attirent pas les mites, ce que l’on y a rangé peut-être.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Paris 5e (75005) : observer, supposer, vérifier, traiter',
    etapes: [
      { t: '1. Observer : votre dossier photo', x: 'L’insecte, la pièce, le dégât, et la chronologie en quelques lignes. À partir de ces éléments, nous proposons une identification et un tarif : **dès 120 € TTC, une pièce**, ou devis gratuit pour un logement, une résidence, un commerce ([prix d’une intervention mites](/tarifs/mites)).' },
      { t: '2. Supposer : le plan de recherche', x: 'Le technicien classe les sources probables par ordre de vraisemblance. Pour la cuisine, farines grossières, fruits secs, graines et croquettes viennent en tête. Pour les textiles, il commence par ce qui n’a pas bougé depuis longtemps. Il vous explique ce classement avant d’ouvrir quoi que ce soit.' },
      { t: '3. Vérifier : la fouille', x: 'Chaque hypothèse est confirmée ou rayée : paquets inclinés, tapis retournés, revers écartés, angles éclairés. La recherche s’arrête quand tout ce qui a été observé est expliqué, pas dès la première larve. C’est elle qui distingue un traitement durable d’un simple nettoyage.' },
      { t: '4. Traiter, puis contrôler', x: 'Retrait de la source, **aspiration**, **vapeur sèche** sur ce qui la supporte, **froid** ou pressing pour les étoffes, **insecticide** dans une fente si les larves s’y sont retirées. Jamais sur la nourriture, le linge ou le lit. Piège témoin, attestation à la demande, **garantie 1 an** avec nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 5e (75005) : cinq situations types, énoncé et solution',
    cas: [
      { t: 'Énoncé 1 : des papillons, mais aucune denrée sèche', x: 'Un studio imaginaire, une kitchenette quasi vide, des insectes bicolores. Que manque-t-il à l’inventaire ? Le bouquet de fleurs séchées sur l’étagère, ou le sachet de croquettes d’un chat gardé l’été dernier. **Solution** : élargir la définition du mot « aliment », puis retirer l’objet et traiter le meuble.' },
      { t: 'Énoncé 2 : un pull troué, une penderie sans insecte', x: 'Tout est inspecté, rien ne bouge. Peut-être le dégât est-il ancien, peut-être le vêtement a-t-il été mangé ailleurs. **Solution** : le pull passe deux semaines au froid, la penderie est aspirée, et l’on revient regarder après quelque temps. Si des grains neufs apparaissent, le foyer est bien dans la chambre, probablement au sol.' },
      { t: 'Énoncé 3 : une cuisine partagée en résidence', x: 'Vingt casiers, un papillon par jour, aucune certitude. Dans cette situation type, ouvrir un casier au hasard ne prouve rien. **Solution** : le gestionnaire fixe une date, tous les casiers sont vidés, les paquets tissés de soie écartés. Nous traitons la cuisine vide, puis chaque occupant reçoit une boîte fermée pour ses provisions.' },
      { t: 'Énoncé 4 : le tapis d’Orient d’une bibliothèque privée', x: 'Un bord clairsemé, côté mur, sous une rangée de livres. Usure ou larves ? L’envers répond : fourreaux de soie, grains bordeaux. **Solution** : aspiration des deux faces, vapeur après essai si les couleurs tiennent, sinon froid ou restaurateur. Le parquet et la plinthe voisins sont traités dans le même mouvement.' },
      { t: 'Énoncé 5 : la réserve d’un commerce de bouche', x: 'Un exploitant observe deux larves sur un sac de farine et veut savoir si tout le stock est perdu. **Solution** : examiner sac par sac, le plus ancien d’abord ; isoler ce qui présente fils ou grumeaux ; surélever le reste. Nous traitons les fissures magasin fermé, sans toucher aux denrées, et posons des pièges numérotés.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Paris 5e, exercice de droit : à qui revient la facture ?',
    paras: [
      '**Cas pratique n° 1.** Une étudiante loue une chambre depuis deux ans ; des larves se trouvent dans ses céréales. La cause est dans son usage du logement, le traitement est à sa charge. Le propriétaire n’a commis aucun manquement. Agir vite réduit l’infestation à un placard, et donc la dépense.',
      '**Cas pratique n° 2.** Même chambre, premier jour du bail, des cocons au plafond. Le raisonnement s’inverse : l’article 6 de la loi du 6 juillet 1989 demande au bailleur de délivrer un logement décent, exempt d’espèces nuisibles et de parasites, ce que rappelle service-public.fr. Il faut le prouver, d’où l’importance des photos datées et d’un écrit adressé sans délai.',
      '**Cas pratique n° 3.** Le foyer est dans une cave commune ou un comble. Le syndic fait traiter, et la désinsectisation des parties communes entre dans les charges que le bailleur peut récupérer. Dans une résidence gérée, l’interlocuteur est le gestionnaire. Notre compte rendu expose les constats, à vous d’en tirer les conclusions, avec l’aide de cet article : [nuisibles, la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment tester chez moi, à Paris 5e, si les mites sont encore là ?', a: 'Nettoyez la zone, posez un piège à phéromones adapté à l’espèce et regardez-le à date fixe. Parallèlement, inspectez un bocal ou un lainage témoin. Aucune capture et aucune trace neuve sur un cycle entier plaident pour la fin de l’épisode. Une seule larve fraîche suffit à conclure l’inverse.' },
    { q: 'Quel est le coût d’un traitement contre les mites dans le 5e ?', a: '**À partir de 120 € TTC** si une seule pièce est concernée, ce qui est le cas d’une chambre avec coin cuisine. Résidence, commerce ou grand appartement : devis gratuit d’après photos. Le montant est connu avant notre venue ([tarifs détaillés](/tarifs/mites)).' },
    { q: 'Je suis étudiant près de la Sorbonne, avec un petit frigo et peu de place : où ranger mes provisions ?', a: 'Dans trois ou quatre boîtes rigides à joint, plutôt que dans des paquets pincés. Achetez de petites quantités de riz, de pâtes et de fruits secs. Séparez les lainages : une valise propre et fermée vaut mieux qu’une pile au-dessus du micro-ondes. Et videz tout avant l’été.' },
    { q: 'Les insectes du Jardin des plantes peuvent-ils infester mon appartement ?', a: 'Pas ces deux mites, qui dépendent de nos denrées et de nos lainages. Un papillon du jardin peut entrer par une fenêtre et se perdre, sans conséquence pour vos placards. L’aile donne la réponse : envoyez une photo. Un nid abandonné sur votre façade est une piste plus sérieuse.' },
    { q: 'Ma résidence universitaire a une cuisine commune : qui prévenir en cas de mites ?', a: 'Le gestionnaire, par écrit, avec une photo et le numéro de la cuisine. Lui seul peut faire vider tous les casiers le même jour. En attendant, gardez vos provisions dans une boîte fermée. Un traitement limité à votre casier serait remis en cause par celui d’à côté.' },
    { q: 'J’ai une cave voûtée près des arènes de Lutèce : puis-je y laisser une couverture en laine ?', a: 'C’est un pari risqué. L’obscurité et le calme conviennent aux larves de la mite des vêtements. Si vous n’avez pas d’autre place, lavez la couverture, enfermez-la hermétiquement et contrôlez-la de temps en temps. Déjà percée ? Ne la remontez pas sans l’avoir emballée.' },
    { q: 'Mes mites viennent-elles d’un sachet acheté rue Mouffetard ?', a: 'Impossible à dire sans comparaison. Une denrée peut être contaminée à toutes les étapes, puis attendre au fond d’un placard. Séparez les achats récents des anciens dans des contenants transparents, notez les dates, et voyez où la soie se forme. Le résultat surprend parfois.' },
    { q: 'Combien de temps faut-il observer avant de conclure ?', a: 'La mite alimentaire boucle son cycle en 25 jours au plus court, 50 dans le cas typique, et jusqu’à 300. Un mois sans rien voir est encourageant, deux mois davantage. Pour la mite des vêtements, dont le développement peut prendre deux ans, un contrôle à chaque saison s’impose.' },
    { q: 'La larve de mite alimentaire ressemble-t-elle à un ver ?', a: 'Oui, et l’on parle couramment de « vers » dans la farine. C’est en fait une petite chenille, blanc sale à rosée, de 12 à 14 mm. Elle se déplace, grimpe et tisse. Si elle est au plafond, son repas est terminé et le paquet se trouve plus bas.' },
    { q: 'La larve de la mite des vêtements est-elle visible à l’œil nu ?', a: 'Oui, si on la cherche au bon endroit. Blanc crème, elle atteint environ 1,3 cm et se tient sous un revers, au bord d’un tapis ou dans un fourreau de soie. L’éclairage rasant d’une lampe de poche la fait ressortir mieux qu’une lumière de plafond.' },
    { q: 'Mites ou anthrènes : quelle contre-épreuve faire à Paris 5e ?', a: 'Cherchez la **soie**. Présente, elle désigne la mite. Absente, avec des mues poilues au même endroit, elle oriente vers l’anthrène. Les deux peuvent se succéder dans un même placard. Notre page [anthrènes à Paris 5e](/anthrenes/paris-5) et l’article [d’où viennent les anthrènes](/blog/anthrenes-origine-traitement) complètent l’examen.' },
    { q: 'Des boutons apparaissent la nuit : la mite est-elle une hypothèse valable ?', a: 'Non, elle est à écarter d’emblée, car aucune de ces mites ne pique. Étudiez plutôt deux autres pistes : les [punaises de lit à Paris 5e](/punaises-de-lit/paris-5) et les [puces à Paris 5e](/puces/paris-5). Des réactions allergiques à la mite des vêtements sont en revanche possibles ; voyez un médecin.' },
    { q: 'Pourquoi mes pièges à phéromones se remplissent-ils sans que les mites diminuent ?', a: 'Parce qu’ils ne capturent que des **mâles**. Les femelles et les larves leur échappent, et l’infestation se poursuit dans l’aliment. Le piège mesure donc le phénomène, il ne l’interrompt pas. Tant que la source reste en place, le compteur tourne.' },
    { q: 'Le froid de mon freezer d’étudiant est-il suffisant ?', a: 'Vérifiez-le avec un thermomètre. Il faut **−18 °C** réels : pendant 4 jours pour un petit sac de graines, pendant deux semaines au moins, entre −18 et −20 °C, pour un textile. Un compartiment à glaçons qui n’atteint pas cette valeur ne permet aucune conclusion.' },
    { q: 'Cèdre, lavande, boules : que dit la science ?', a: 'L’université du Kentucky classe le cèdre parmi les solutions rarement efficaces. Les odeurs agréables n’ont jamais remplacé l’élimination d’un foyer. Le paradichlorobenzène des boules d’autrefois, lui, n’est plus accepté comme biocide dans l’Union européenne depuis 2008. Restent les gestes qui marchent : trier, laver, fermer, et faire traiter.' },
    { q: 'Votre traitement est-il compatible avec un logement de 15 m² ?', a: 'Oui, et la surface réduite aide, puisque tout peut être vérifié en une visite. Nous privilégions l’aspiration et la vapeur, qui n’obligent pas à quitter durablement la pièce. Si un insecticide est utile dans une fente, le délai d’absence est précisé à l’avance.' },
    { q: 'Faut-il jeter les livres d’une pièce où l’on a trouvé des mites ?', a: 'Aucune raison de le faire. Le papier n’est pas leur nourriture. Époussetez les étagères, contrôlez un éventuel signet en laine ou une reliure en cuir, puis portez votre attention sur le tapis et le fauteuil. C’est là que l’hypothèse a le plus de chances d’être confirmée.' },
    { q: 'J’ai mangé une barre de céréales avec une larve : que faire ?', a: 'Rien d’alarmant a priori : cet insecte n’est pas connu pour transmettre une maladie. Jetez le reste, contrôlez les autres paquets du même placard. En cas de symptômes ou de terrain allergique, prenez conseil auprès d’un médecin ou d’un pharmacien.' },
    { q: 'Dans quels arrondissements limitrophes du 5e traitez-vous les mites ?', a: 'Par le sud, [mites à Paris 13e](/mites/paris-13) et [mites à Paris 14e](/mites/paris-14) ; par l’ouest, [mites à Paris 6e](/mites/paris-6) ; de l’autre côté du fleuve, [mites à Paris 4e](/mites/paris-4) et [mites à Paris 12e](/mites/paris-12). La page [traitement anti-mites](/services/mites) couvre toute la région.' },
    { q: 'Comment vous soumettre mon hypothèse ?', a: 'Sur WhatsApp ou au **07 68 07 72 19**. Racontez ce que vous avez vu, dans quel ordre, et ce que vous avez déjà essayé. Joignez deux ou trois photos. Nous confirmons, nous corrigeons ou nous demandons un indice de plus. L’échange et le devis sont gratuits.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('5e arrondissement de Paris', 'quartiers, universités, Jardin des plantes, places'),
    UKY_612,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    UKY_609,
    WIKI_TINEOLA,
    EH_FROID,
    WIKI_PDB,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    REG_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Paris 5e (75005) : le résumé de cours',
      points: [
        '**Définition** : deux espèces, l’une de cuisine, l’autre de penderie.',
        '**Règle** : ce sont les larves qui mangent, jamais les papillons.',
        '**Méthode** : identifier, formuler une hypothèse, la vérifier, puis traiter.',
        '**Preuve** : de la soie dans un aliment ou sur une laine localise le foyer.',
        '**Témoin** : un piège daté mesure le résultat, il ne l’obtient pas.',
        '**Budget** : dès 120 € TTC pour une pièce, devis gratuit au-delà ([tarifs](/tarifs/mites)).',
        '**Rattrapage** : garantie d’un an, réponse en **urgence** 7j/7.',
      ],
    },
    barometre: 'Un raisonnement vaut par ses sources : les nôtres figurent en bas de page, ouvertes à la vérification. Lectures conseillées : [mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) et [mites des vêtements, cycle et prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Aucune hypothèse ne tient ? Repartez de l’image avec [notre outil d’identification](/identifier-nuisible), qui met côte à côte les insectes que l’on confond.',
    methodes: {
      titre: 'Quel traitement anti-mites choisir à Paris 5e ? Cinq outils, leur portée et leurs limites',
      intro: 'Chaque méthode a un domaine de validité. La bonne question n’est pas « laquelle est la meilleure ? » mais « laquelle répond à ce foyer-ci ? ».',
      items: [
        { t: 'L’aspiration', x: '**Portée** : retire à la fois œufs, larves, cocons et débris, sur presque tous les supports. **Limite** : ne va pas au fond d’une fissure. Toujours en premier, et sac évacué.' },
        { t: 'La vapeur sèche', x: '**Portée** : étagères, carrelages, tapis et tissus solides, par la seule chaleur. **Limite** : aucun effet prolongé, et des matières qui la refusent. Un essai précède donc l’application.' },
        { t: 'Le froid', x: '**Portée** : lainages, soieries, feutres, petits tapis, sans frottement ni produit. **Limite** : il faut une température stable et deux semaines devant soi.' },
        { t: 'L’insecticide ciblé', x: '**Portée** : larves réfugiées derrière une plinthe ou dans un interstice. **Limite** : exclu des aliments, des vêtements et du couchage ; réservé à un technicien Certibiocide.' },
        { t: 'La phéromone', x: '**Portée** : suivre l’évolution d’une population de mâles. **Limite** : ne touche ni femelles ni larves. Instrument de mesure, à lire avec un calendrier.' },
      ],
    },
    pourquoi: {
      titre: 'Notre démarche contre les mites à Paris 5e : six bonnes raisons d’y adhérer',
      items: [
        { t: 'Nous expliquons', x: 'Vous repartez en sachant ce que vous aviez, d’où cela venait et pourquoi cette méthode a été retenue.' },
        { t: 'Nous écartons les fausses pistes', x: 'Anthrène, papillon de passage, simple usure : si aucun traitement ne se justifie, nous vous le disons.' },
        { t: 'Nous chiffrons d’abord', x: 'Une pièce à partir de 120 € TTC, annoncée sur photos. Pas de surcoût un soir d’examens ni un dimanche.' },
        { t: 'Nous respectons les lieux', x: 'Planchers anciens, bibliothèques, petites surfaces : l’outil est choisi en fonction du décor, pas l’inverse.' },
        { t: 'Nous restons discrets', x: 'En résidence comme en copropriété, un véhicule anonyme peut être envoyé si vous le préférez.' },
        { t: 'Nous vérifions', x: 'Une garantie d’un an, un piège témoin, une attestation pour le bailleur ou le gestionnaire : le résultat est suivi.' },
      ],
    },
    attente: {
      titre: 'Mites à Paris 5e : votre protocole d’observation avant l’intervention',
      faire: [
        '**Tenir un relevé** : date, heure, pièce, nombre de papillons.',
        '**Mettre sous cloche** un échantillon suspect, dans un bocal transparent.',
        '**Comparer** une étagère nettoyée et une étagère laissée telle quelle.',
        '**Enfermer** les pulls atteints dans un sac, avec une étiquette.',
        '**Préparer** vos questions : le technicien prendra le temps d’y répondre.',
      ],
      eviter: [
        '**Changer** tout à la fois : on ne saurait plus ce qui a agi.',
        '**Diffuser** un insecticide en bombe dans une chambre de quelques mètres carrés.',
        '**Conclure** après deux jours sans papillon.',
        '**Emporter** du linge infesté chez ses parents ou un ami.',
        '**Ouvrir** à nouveau un sac mis de côté pour « revoir ».',
      ],
      note: 'Pour réviser les critères de reconnaissance, notre fiche [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) tient en sept points.',
    },
    tarifsIntro: 'Dans le 5e, le prix se déduit de deux variables, le nombre de pièces et l’étendue du foyer. Le premier est connu de vous, le second se lit sur vos photos : nous pouvons donc répondre avant la visite.',
    garantie: {
      titre: 'Un papillon de plus après le traitement à Paris 5e : exception ou rechute ?',
      paras: [
        'Un individu isolé ne réfute pas un traitement. Il peut provenir d’un cocon tissé auparavant, et le délai d’éclosion explique son retard. La bonne réaction consiste à noter l’événement et à poursuivre l’observation. Une série, une larve jeune ou un nouveau fil modifient en revanche l’interprétation.',
        'Dans ce cas, la **garantie d’un an** s’applique : nous reprenons l’hypothèse de départ, cherchons ce qu’elle n’avait pas prévu et retraitons si besoin. Pour que la conclusion soit juste, gardez les denrées en boîtes hermétiques et ne rangez que des lainages propres. Sinon, nul ne saurait distinguer une rechute d’une nouvelle arrivée.',
      ],
    },
    pros: {
      titre: 'Résidences, bibliothèques, commerces de Paris 5e : un protocole contre les mites',
      intro: 'Établissements d’enseignement, musées et métiers de bouche se partagent l’arrondissement. Pour eux, nous rédigeons un plan de recherche et de suivi, sur devis gratuit ([espace professionnels](/professionnels)).',
      items: [
        { t: 'Résidences étudiantes', x: 'Contrôle groupé des cuisines, consigne identique pour tous, traitement hors présence des occupants. Le meilleur moment se situe entre deux années universitaires.' },
        { t: 'Restaurants, boulangeries, cuisines collectives', x: 'Vérification des farines, légumes secs et épices, puis des fentes du local. Le règlement (CE) n° 852/2004 impose la maîtrise des nuisibles, un suivi écrit aide à la démontrer.' },
        { t: 'Bibliothèques et salles de lecture', x: 'Tapis, moquettes, fauteuils et rideaux sont les supports à surveiller, bien plus que les ouvrages. Nous intervenons les jours de fermeture.' },
        { t: 'Musées et lieux de spectacle', x: 'Costumes et textiles exposés restent du ressort de leurs responsables. Notre travail porte sur les réserves, les sols et les pièges, selon le calendrier qu’ils fixent.' },
      ],
    },
    prevention: {
      titre: 'Prévention des mites dans le 5e : cinq exercices à refaire toute l’année',
      items: [
        { t: 'L’exercice du bocal', x: 'Verser, fermer, dater. Un contenant transparent transforme chaque provision en vitrine d’observation.' },
        { t: 'L’exercice de la valise', x: 'Avant les vacances, vider la chambre de ses denrées et ne laisser que des lainages lavés, en sac hermétique.' },
        { t: 'L’exercice du coin de tapis', x: 'Le soulever une fois par trimestre, aspirer dessous, regarder l’envers. Alterner les coins.' },
        { t: 'L’exercice de l’inventaire', x: 'Lister ce que l’on garde en laine, plume ou feutre. Ce que l’on oublie est ce que les larves trouvent.' },
        { t: 'L’exercice du relevé', x: 'Compter les captures du piège, comparer au mois précédent. Une rupture dans la série se signale tout de suite.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 5e (75005) : quand il faut conclure vite',
      paras: [
        'Certaines situations ne laissent pas le loisir de l’expérience : une cuisine collective avant le service, une chambre à rendre, des larves dans l’alimentation d’un bébé. Décrivez-nous l’**urgence** en deux phrases. L’identification se fait à distance, le traitement s’organise ensuite, y compris un dimanche.',
        'Téléphone et WhatsApp : **07 68 07 72 19**. L’**exterminateur** qui vous répond vous dicte les premiers gestes, confirme le prix et prépare son matériel en fonction de l’espèce, avant de prendre la direction du Quartier latin.',
      ],
    },
    mairieNote: 'La **mairie du 5e** n’est pas compétente pour des mites dans un logement privé. Selon votre situation, saisissez le **propriétaire**, le **syndic** ou le gestionnaire de la résidence. Le service d’hygiène peut être alerté si l’insalubrité du bâtiment entretient le problème.',
  },
}

export default fiche
