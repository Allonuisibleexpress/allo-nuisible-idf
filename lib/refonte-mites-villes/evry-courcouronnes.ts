// Mites à Évry-Courcouronnes (25/12/2026). Angle : le gîte et le couvert. Dans la ville du Parc-aux-Lièvres, on distingue l’endroit où l’insecte mange et celui où il se cache : séparés pour la mite alimentaire, confondus pour la mite des vêtements.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/evry-courcouronnes.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('91228', 'Évry-Courcouronnes')
const INSEE = { label: 'Insee, dossier complet, Évry-Courcouronnes (91228) : logements en 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91228' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un lièvre a son gîte, et il va manger ailleurs. À Évry-Courcouronnes, où un quartier entier s’appelle le Parc-aux-Lièvres, la mite de cuisine fait pareil : sa table est dans un paquet, sa chambre au ras du plafond. La mite des vêtements, elle, dort dans son assiette de laine. Traiter l’une comme l’autre, c’est en manquer la moitié.',
  societe: {
    titre: 'Société de désinsectisation à Évry-Courcouronnes (91000) : trouver la table et le lit des mites',
    paras: [
      'Toute infestation de mites repose sur deux adresses. La première est le **couvert**, ce que mange la larve : semoule, noix, croquettes pour l’espèce de cuisine, laine, plume ou fourrure pour celle des penderies. La seconde est le **gîte**, l’endroit où elle s’enferme dans la soie. Notre **société de désinsectisation** cherche les deux avant d’ouvrir la moindre valise de matériel, car supprimer la nourriture sans visiter la cachette laisse encore sortir des papillons.',
      'La préfecture de l’Essonne compte **66 919 habitants** sur **13,09 km²** (Insee). Son parc a de quoi occuper un enquêteur : **83,2 %** d’appartements, et **59,1 %** des résidences principales bâties entre 1971 et 1990, au temps de la ville nouvelle. Des cuisines d’une même génération, donc, avec leurs caissons, leurs trous de tablettes et leurs jonctions de plafond, autant que de vieux murs au bord de la Seine.',
      'Nos applicateurs **Certibiocide** descendent de Saint-Maurice par l’A6, en semaine comme le dimanche, en journée comme en soirée. Une bestiole qui détale quand la lumière s’allume n’a rien d’une mite : lisez alors [les cafards à Évry-Courcouronnes](/cafards/evry-courcouronnes). Des boutons sur les jambes orientent plutôt vers [les puces à Évry-Courcouronnes](/puces/evry-courcouronnes).',
    ],
  },
  chiffres: [
    { valeur: '59,1 %', texte: 'des résidences principales d’Évry-Courcouronnes datent des années 1971 à 1990 : des cuisines aménagées dont les caissons ont eu le temps de prendre du jeu.', source: INSEE },
    { valeur: '83,2 %', texte: 'd’appartements parmi les 29 377 logements de la commune : le gîte d’une mite peut se trouver chez l’un, et le papillon se montrer chez l’autre.', source: INSEE },
    { valeur: '12 à 14 mm', texte: 'pour la larve de mite alimentaire au moment où elle quitte la table. C’est à cette taille qu’on la voit grimper le long d’un mur.', source: WIKI_PLODIA },
    { valeur: '1,3 cm', texte: 'environ, la longueur maximale de la larve qui ronge la laine. Elle mange, grandit et s’abrite dans la même étoffe.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Évry-Courcouronnes : le gîte et le couvert dans cinq secteurs',
    intro: 'Un village de bord de Seine, un ancien bourg de Courcouronnes, et entre les deux quatorze quartiers sortis de terre de 1969 à 2001. À chaque type de logement ses garde-manger et ses cachettes.',
    zones: [
      {
        nom: 'Les Pyramides, un empilement de modules',
        texte: 'Les immeubles en gradins des **Pyramides** assemblent des modules préconstruits posés sur des poteaux et des dalles (Wikipédia). Dans une cuisine de cette époque, le couvert se tient à hauteur des yeux et le gîte juste au-dessus : le haut du meuble, la jonction entre cloison et plafond, le coffrage d’une gaine. Nous inspectons d’abord la bande de mur la plus haute. Une terrasse en gradin où l’on garde un sac de graines pour oiseaux ajoute une table dressée dehors, à deux pas de la porte-fenêtre.',
        photo: photoVille('evry-courcouronnes', 'pyramides.jpg', 'Les immeubles en gradins du quartier des Pyramides autour de leur place', 'Les **Pyramides** : dans ces cuisines empilées, la larve de mite alimentaire mange dans un placard et file son cocon contre le plafond.', 'Mecduhood', 'CC0', 'https://commons.wikimedia.org/wiki/File:La_tour_embl%C3%A9matique_du_quartier_des_Pyramides_%C3%A0_%C3%89vry-Courcouronnes.jpg'),
      },
      {
        nom: 'Le vieux village et son lavoir',
        texte: 'Autour du lavoir couvert, les maisons anciennes de l’ancien **Évry-Village** ont des caves voûtées, parfois des combles. Quand personne n’y passe, que rien ne bouge et qu’il fait noir, la mite des vêtements y trouve un gîte parfait. Le couvert peut être un édredon de plumes, un chapeau de feutre dans son carton ou un nid abandonné sous les tuiles. Nous remontons la cage d’escalier marche après marche, avec une lampe et un aspirateur.',
        photo: photoVille('evry-courcouronnes', 'lavoir.jpg', 'Le lavoir couvert du vieux village d’Évry', 'Le **lavoir** du vieux village : dans les maisons voisines, combles et caves offrent aux mites des vêtements l’ombre et la tranquillité.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:EvryLavoir.JPG'),
      },
      {
        nom: 'Les pavillons de Courcouronnes',
        texte: 'Rue des **Grands-Champs** et alentour, un pavillon peut additionner les pièces annexes : garage, cellier, buanderie, grenier. Les croquettes achetées en grand format peuvent très bien dormir près de la voiture pendant que les papillons volent au-dessus de l’évier. Ici, table et chambre peuvent se trouver à dix mètres l’une de l’autre. Demandez-vous quelles denrées sèches ne sont **pas** dans la cuisine : la réponse donne la première porte à ouvrir.',
        photo: photoVille('evry-courcouronnes', 'rue-grands-champs.jpg', 'Rangée de pavillons à toits de tuiles avec haies et bac à ordures, rue des Grands-Champs à Évry-Courcouronnes', 'La **rue des Grands-Champs** : en pavillon, un sac de croquettes au garage peut nourrir les mites vues dans la cuisine.', 'poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Evry-Courcouronnes_-_2021-09-16_(9243).jpg'),
      },
      {
        nom: 'Le centre urbain, l’université et les studios',
        texte: 'Près de la gare centrale, de l’**université** et de la préfecture, les petites surfaces ne manquent pas : **13,9 %** des résidences principales n’ont qu’une pièce (Insee). Le manteau pend alors à deux pas des paquets de pâtes, et l’on ne sait plus quelle mite appartient à quel placard. Le tri se fait par la couleur des ailes, puis par la nourriture. Si vous reprenez un meublé, passez l’aspirateur dans les rails et les perçages avant d’y ranger la première boîte.',
        photo: photoVille('evry-courcouronnes', 'hdv-1.jpg', 'Les immeubles de brique et un arbre d’alignement dans le centre urbain d’Évry-Courcouronnes', 'Le **centre urbain** : en studio, laine et provisions se côtoient, et les deux espèces de mites peuvent partager la même pièce.', 'poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Evry-Courcouronnes_-_2021-09-14_%288897%29.jpg'),
      },
      {
        nom: 'Le quartier du Canal et l’allée des Bateliers',
        texte: 'Le long du plan d’eau rectiligne de l’**allée des Bateliers**, commencez par une pièce que l’on oublie de citer, le séjour. On pense à la cuisine, moins au salon : une couronne d’épis, un bouquet de fleurs séchées, une coupe de noix sont des couverts dressés toute l’année pour la mite alimentaire. Le canapé et le tapis de laine jouent le même rôle pour sa cousine dorée. Nous finissons toujours par cette pièce, même quand on nous appelle pour un placard.',
        photo: photoVille('evry-courcouronnes', 'canal-bateliers.jpg', 'Plan d’eau rectiligne bordé de pierre, chemin rouge, banc et haie de laurier le long de l’allée des Bateliers à Évry-Courcouronnes', 'L’**allée des Bateliers** : au salon aussi, un bouquet d’épis séchés ou un tapis de laine peut entretenir des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Plan_Eau_All%C3%A9e_Bateliers_-_%C3%89vry-Courcouronnes_(FR91)_-_2026-01-11_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Évry-Courcouronnes : qui mange où, en quatre images',
    intro: 'Le régime alimentaire désigne l’espèce plus sûrement que la taille. Regardez les ailes, puis demandez-vous ce qu’il y a à manger dans un rayon de deux mètres.',
    items: [
      {
        nom: 'La pensionnaire de la cuisine',
        texte: 'Deux tons sur l’aile fermée, **gris clair** vers la tête et **cuivre** vers la pointe : voici la pyrale des fruits secs. Ce papillon a fini de se nourrir. Il s’accouple, puis la femelle pond entre **100 et 300 œufs** près d’une denrée qui servira de table à la génération suivante. Celle-ci éclot au bout de deux à quatorze jours.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos : le papillon signale qu’une table est servie quelque part dans le logement.' },
      },
      {
        nom: 'Celle qui n’est jamais ressortie de sa cachette',
        texte: 'Un papillon desséché au-dessus d’un caisson raconte une histoire : il est sans doute sorti d’un cocon tout proche. Relevez l’endroit, car c’est un **gîte probable**. Autour, cherchez des bourres de soie collées dans l’angle, une peau de larve, des grains agglutinés dans le paquet situé dessous.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte**, encore bicolore : là où elle repose, un cocon n’est sans doute pas loin.' },
      },
      {
        nom: 'La locataire de la penderie',
        texte: 'Toute dorée, longue de **7 à 10 mm**, elle fuit le jour et préfère marcher dans les plis. Adulte, elle jeûne. Ses **40 à 50 œufs** sont déposés à même la matière que mangeront les petits. Voilà pourquoi une armoire ouverte tous les matins l’attire peu, alors que le manteau du fond, jamais décroché, lui convient très bien.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : petite, dorée, attachée à l’étoffe qui nourrira ses larves.' },
      },
      {
        nom: 'La table et le lit dans la même manche',
        texte: 'Sur la laine, tout se lit au même endroit : la fibre **rasée ou percée**, le **fourreau de soie** où la larve se tient, ses déjections de la teinte du tissu. Col, revers et coutures sont atteints en premier, parce que la sueur y reste. Pas un fil de soie, mais des peaux velues ? La coupable est une larve d’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : ici, la larve a mangé et s’est abritée au même endroit.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites s’installent si bien dans une ville nouvelle',
    paras: [
      'Commençons par les meubles. Une cuisine posée au temps de la ville nouvelle a vécu : les tablettes ont pu changer de hauteur, les perçages rester ouverts, la plinthe se décoller du sol. Chacun de ces vides est un **gîte prêt à l’emploi** pour une larve de mite alimentaire. Elle n’y trouve rien à manger, et c’est justement pour cela que l’on oublie de regarder. Un placard propre, vidé et essuyé peut ainsi libérer des papillons plusieurs semaines après le grand ménage.',
      'Continuons par la durée. À Évry-Courcouronnes, **45,1 %** des ménages occupent leur logement depuis dix ans ou plus (Insee). Au fil des années, il est facile d’oublier une écharpe au fond d’une valise, un tapis roulé derrière une armoire, un paquet de lentilles passé derrière un tiroir. Le cycle de la mite des vêtements peut s’étirer d’un mois à **deux ans** : elle a tout son temps pour vider l’assiette avant qu’on la remarque.',
      'Puis viennent les courses. Gros sac de riz, farine de maïs, semoule, fruits secs, thé, épices : tout ce qui se vend sec peut arriver déjà habité, du marché comme du centre commercial régional. L’emballage n’est pas en cause, le temps l’est. Un paquet entamé qui traîne derrière les autres devient un restaurant ouvert en continu. Un **bocal à joint** ferme l’établissement : ce qui est dedans n’en sort plus, ce qui est dehors n’y entre pas.',
      'Enfin, la chaleur. L’adulte de la mite alimentaire n’apparaît que si le thermomètre approche **20 °C**, une valeur ordinaire dans un séjour chauffé en décembre. Quant aux larves mangeuses de laine, elles se portent au mieux vers 28 °C : le dessus d’une armoire collée à une colonne montante leur va mieux qu’une chambre fraîche. L’hiver ne vide donc ni la salle à manger ni les chambres de ces insectes, et attendre le froid ne sert à rien.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Évry-Courcouronnes (91000) : fermer la table, puis vider la chambre',
    etapes: [
      { t: 'Le menu', x: 'Une image du papillon, du ver ou du trou nous apprend ce que mange votre insecte. Nous vous indiquons l’espèce, puis le tarif : **120 € TTC au minimum** pour une cuisine ou une penderie. Logement complet et locaux professionnels sont chiffrés sur devis ([voir les prix](/tarifs/mites)).' },
      { t: 'La table', x: 'Nous passons en revue les denrées sèches ou les matières animales, pièce par pièce, annexes comprises. Ce qui est infesté est mis en sac et sort du logement ; ce qui est sain est isolé. Tant que cette étape n’est pas finie, aucun **traitement** ne tiendra.' },
      { t: 'La chambre', x: 'Place aux cachettes : angles de plafond, perçages, charnières, plinthes, envers des tapis, coutures de fauteuil. Elles sont **aspirées**, puis passées à la **vapeur sèche** quand le support l’accepte. Les étoffes délicates partent au **froid**. Un **insecticide** peut compléter dans les fissures, loin de la nourriture, du linge et des lits.' },
      { t: 'Le service est terminé', x: 'Des **pièges à phéromones** posés à la fin attrapent les mâles restants et nous disent si l’activité cesse. Vous gardez une attestation pour votre bailleur ou votre syndic, et une **garantie d’un an** : nouvelle visite si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Évry-Courcouronnes (91000) : cinq situations types, table et cachette',
    cas: [
      { t: 'Cuisine vidée, papillons fidèles', x: 'Situation type : tout ce qui se mange a été jeté, et deux ou trois papillons reviennent chaque semaine. La table est débarrassée, la chambre ne l’est pas. Nous démontons les tablettes, aspirons les perçages, traitons la ligne du plafond et le dos du caisson haut.' },
      { t: 'Des vers dans la chambre d’un enfant', x: 'Imaginons de petites larves pâles sur un mur, loin de toute cuisine. Un goûter oublié dans un cartable, une mangeoire de hamster ou un tableau de graines collées suffit à l’expliquer. On retrouve l’aliment, on limite le traitement aux fentes du mur, et la literie ne reçoit aucun produit.' },
      { t: 'La valise du haut de l’armoire', x: 'Supposons des lainages rangés avec soin et pourtant troués. Au-dessus d’eux, une valise contient un vieux bonnet de laine : table et gîte réunis dans dix centimètres. Le bonnet est écarté, la valise aspirée et vaporisée à sec, les tricots passent au lavage à chaud ou au froid.' },
      { t: 'La colonne de cuisines d’une résidence', x: 'Dans ce scénario, trois foyers superposés voient des papillons, un seul trouve des larves. Celui-là abrite la table. Avec l’accord du gestionnaire, nous visitons les trois le même jour et traitons ce qui doit l’être, sans désigner de coupable dans l’escalier.' },
      { t: 'La salle de pause d’un bureau', x: 'Prenons un étage de bureaux près de la préfecture : machine à café, sachets de thé, biscuits ouverts, et des papillons dans la salle de réunion voisine. Nous vidons le meuble à provisions, contrôlons les angles du plafond et réalisons le traitement après le départ des équipes.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Évry-Courcouronnes : locataire, bailleur ou syndic, qui règle l’addition ?',
    paras: [
      'L’addition va en principe à celui qui a mis la table. Une farine contaminée rapportée des courses, un pull oublié au fond d’un tiroir : le **traitement** revient à **l’occupant**, propriétaire ou non. Avec **60,5 %** de ménages locataires dans la commune (Insee), la question se pose dans plus d’un foyer sur deux, et la réponse surprend parfois : le bailleur ne paie pas tout.',
      'Il paie en revanche ce qu’il a loué avec. La loi du 6 juillet 1989 l’oblige, à son **article 6**, à livrer un logement exempt d’espèces nuisibles et de parasites, et l’absence d’animaux nuisibles fait partie des critères du logement décent, rappelle service-public.fr. Des cocons derrière une cuisine équipée que vous n’avez pas encore remplie parlent d’eux-mêmes : photographiez le jour des clés, puis écrivez-lui.',
      'Entre les deux se trouvent les **parties communes**. Un local où traînent des sacs de graines, un nid resté dans une toiture collective : le syndic ou l’organisme de logement social est l’interlocuteur. La désinsectisation de ces espaces peut entrer dans les charges récupérables. Nous détaillons ces cas dans [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir contre les mites à Évry-Courcouronnes ?', a: 'Pour une seule pièce, cuisine ou penderie, comptez **dès 120 € TTC**. Un appartement entier, un pavillon avec garage et grenier ou un commerce font l’objet d’un devis, gratuit et envoyé d’après vos photos ([grille des tarifs](/tarifs/mites)).' },
    { q: 'J’habite aux Pyramides : pourquoi des vers montent-ils sur mes murs ?', a: 'Parce qu’ils ont fini de manger. La larve de la mite alimentaire quitte le paquet une fois rassasiée et cherche un gîte en hauteur pour y tisser son cocon. Aspirez-la, puis cherchez la denrée : elle se trouve plus bas, dans un placard, un tiroir ou un carton.' },
    { q: 'Au Parc-aux-Lièvres, ma cave peut-elle abriter des mites des vêtements ?', a: 'Oui, si elle contient de la laine, de la plume, du feutre ou du cuir. L’université du Kentucky range le vieux tapis de cave parmi les origines connues d’une infestation. Une cave vide de ces matières ne les intéresse pas : le couvert y manque.' },
    { q: 'Mon pavillon de Courcouronnes a un nid vide sous la toiture, faut-il l’enlever ?', a: 'Un nid abandonné réunit plumes et débris, donc de quoi nourrir des larves de mites. S’il est vide pour de bon, nous l’ôtons si l’accès le permet, et aspirons autour. Tant que des oiseaux l’occupent, personne n’y touche.' },
    { q: 'Je loge près de l’université : le meublé que je loue avait des mites avant moi, que faire ?', a: 'Prenez des vues datées des cocons ou des papillons dès l’arrivée, transmettez-les au propriétaire par écrit et laissez vos courses dans des boîtes closes. Il doit vous remettre un logement exempt de nuisibles. Notre attestation indiquera l’espèce et les endroits traités.' },
    { q: 'Mes graines pour oiseaux restent sur le balcon, au Canal : est-ce un problème ?', a: 'C’en est un si le sac est ouvert et la porte-fenêtre aussi. Les graines pour oiseaux figurent parmi les aliments de la mite alimentaire. Versez-les dans un récipient à couvercle étanche ; un petit lot douteux passe quatre jours au congélateur, à −18 °C.' },
    { q: 'Les mites peuvent-elles venir d’un autre appartement de ma résidence ?', a: 'Celles de la cuisine, oui : le papillon vole et profite d’une porte palière ou d’une gaine. Celles des vêtements se cherchent plutôt dans vos propres lainages. Pour la cuisine, commencez par chercher des larves chez vous. Si vous n’en trouvez aucune après un vrai tri, parlez-en au gardien ou au syndic.' },
    { q: 'Intervenez-vous dans les commerces et les bureaux du centre d’Évry-Courcouronnes ?', a: 'Oui, sur devis. Pour une réserve alimentaire, une boutique ou un étage de bureaux, nous choisissons avec vous un créneau hors ouverture, y compris le week-end, sans supplément. Tout est présenté sur la page [professionnels](/professionnels).' },
    { q: 'Quelle différence entre le gîte et le foyer d’une infestation ?', a: 'Le foyer est l’endroit où les larves se nourrissent ; le gîte, celui où elles se transforment. En cuisine, ils peuvent être séparés de plusieurs mètres. Dans une penderie, ils se confondent. Un **traitement** complet et une **élimination** réussie supposent de s’occuper des deux.' },
    { q: 'Que mange exactement la mite alimentaire ?', a: 'Des produits secs : farines, de préférence grossières, semoule, riz, pâtes, légumineuses, noix et fruits secs, chocolat, cacao, café, thé, épices, lait en poudre, croquettes. Une conserve métallique ou un bocal fermé ne l’intéresse pas, faute d’accès.' },
    { q: 'Et que mange la mite des vêtements ?', a: 'Seulement ses larves mangent, et seulement des matières d’origine animale : laine, soie, fourrure, plume, feutre, cuir. Un drap de coton percé a donc une autre histoire. Un pull porté chaque semaine est rarement touché.' },
    { q: 'Est-ce que ces insectes piquent ou rendent malade ?', a: 'Ni l’une ni l’autre ne pique, et aucune maladie transmise ne leur est connue. La mite des vêtements peut toutefois déclencher des réactions allergiques. Pour des piqûres nocturnes, regardez du côté des [punaises de lit à Évry-Courcouronnes](/punaises-de-lit/evry-courcouronnes) ; pour un doute médical, voyez votre médecin.' },
    { q: 'Je n’écrase que des papillons : est-ce que je progresse ?', a: 'Très peu. L’adulte ne mange plus et vit pour se reproduire ; la génération suivante est déjà à table. L’université du Kentucky le dit nettement : tant que l’aliment infesté n’est pas trouvé et détruit, tuer les papillons ne règle rien.' },
    { q: 'Un insecticide en bombe dans le placard, bonne idée ?', a: 'Non. Il risque de souiller les aliments et n’atteint ni la larve au cœur du paquet ni celle qui est enfermée dans sa soie. Le produit que nous employons s’applique dans les fissures, sur un meuble vidé, par un technicien certifié.' },
    { q: 'J’ai trouvé d’anciennes boules antimites : puis-je m’en servir ?', a: 'Laissez-les de côté. Celles au paradichlorobenzène ne sont plus autorisées comme biocide dans l’Union européenne depuis 2008. Et un bois de cèdre ne fait pas mieux : son effet est rarement au rendez-vous, selon l’université du Kentucky.' },
    { q: 'Comment sauver un châle en laine déjà grignoté ?', a: 'Enfermez-le dans un sac étanche et laissez-le au moins **deux semaines entre −18 et −20 °C**, la durée conseillée par English Heritage pour les textiles. Un lavage à chaud ou un nettoyage à sec conviennent aussi, si l’étiquette le permet. Les trous, eux, se reprisent.' },
    { q: 'Faut-il quitter l’appartement pendant le traitement ?', a: 'Cela dépend de la méthode. Aspiration, vapeur sèche et froid ne demandent pas de partir. Si un insecticide est appliqué dans les fentes, le technicien vous indique quand réutiliser le meuble ou la pièce. Signalez-nous un bébé, une grossesse, une allergie ou un animal.' },
    { q: 'Combien de temps verrai-je encore des papillons après votre passage ?', a: 'Tout dépend des cocons déjà formés : quelques sorties tardives restent possibles. Elles doivent s’espacer. Si de jeunes larves apparaissent dans un aliment neuf ou un lainage propre, contactez-nous, la garantie d’un an s’applique.' },
    { q: 'Allez-vous aussi dans les communes qui touchent Évry-Courcouronnes ?', a: 'Oui, notamment pour les [mites à Corbeil-Essonnes](/mites/corbeil-essonnes) et les [mites à Ris-Orangis](/mites/ris-orangis). Pour toute autre ville, passez par la page générale du [traitement anti-mites](/services/mites).' },
    { q: 'Que vous envoyer pour obtenir un prix sans visite ?', a: 'Deux photos : l’insecte ou le dégât de près, la pièce de loin. Ajoutez la surface, le quartier et ce que vous avez déjà trié. WhatsApp ou appel au **07 68 07 72 19**, le devis ne coûte rien et ne vous engage pas.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Évry-Courcouronnes', 'quartiers, Pyramides, transports'),
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    UKY_612,
    WIKI_TINEOLA,
    UKY_609,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Évry-Courcouronnes (91000) : sept phrases à retenir',
      points: [
        '**En cuisine**, la larve mange dans un paquet et se transforme ailleurs, en hauteur.',
        '**Dans la penderie**, elle mange et s’abrite dans la même étoffe.',
        '**Jeter l’aliment** est indispensable, mais le traitement doit aussi retirer les cocons.',
        '**Tarif** : 120 € TTC pour commencer, une pièce ; davantage de pièces, un devis ([détails](/tarifs/mites)).',
        '**Outils** : aspirateur, vapeur sèche, froid, insecticide limité aux fentes.',
        '**Pièges à phéromones** : ils surveillent les mâles, ils n’arrêtent pas une ponte.',
        '**Urgence** : tous les jours, soirées comprises, même prix ; garantie d’un an.',
      ],
    },
    barometre: 'Tailles, pontes, températures et logements : l’origine de chaque valeur figure en fin de page. Deux lectures prolongent celle-ci, [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Votre insecte n’a ni ailes cuivrées ni reflet doré ? Faites défiler les photos de notre page [identifier un nuisible](/identifier-nuisible), puis envoyez-nous la vôtre.',
    methodes: {
      titre: 'Quelle méthode pour quel gîte ? Le traitement anti-mites, cachette par cachette',
      intro: 'Une rainure de meuble ne se traite pas comme un manteau. Voici ce que nous sortons du véhicule, selon l’endroit où les larves se sont mises à l’abri.',
      items: [
        { t: 'Dans un trou ou une charnière : l’aspiration', x: 'Un embout étroit décroche les cocons et ramasse les débris de farine qui serviraient de repas. C’est le premier geste, dans les deux cas. Le sac est fermé et jeté dehors.' },
        { t: 'Sur une étagère, un tapis, une assise : la vapeur sèche', x: 'La chaleur atteint les œufs et les larves posés à la surface ou dans l’épaisseur accessible. Elle ne laisse aucun produit derrière elle, donc aucune protection durable non plus.' },
        { t: 'Dans une étoffe fragile : le froid', x: 'Soie, cachemire, fourrure ou feutre supportent mal la chaleur. Emballés dans un sac étanche, ils passent au moins deux semaines au congélateur à −18 °C ou moins.' },
        { t: 'Derrière une plinthe : l’insecticide de précision', x: 'Quand la cachette est inaccessible aux outils, un produit professionnel y est déposé en petite quantité. Il ne touche ni denrée, ni habit, ni matelas.' },
        { t: 'Pour vérifier : le piège', x: 'Une plaque collante et un attractif sexuel : les mâles s’y prennent. Le compte baisse, la chambre se vide ; il remonte, il reste une table quelque part.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte à un logement d’Évry-Courcouronnes',
      items: [
        { t: 'Deux recherches au lieu d’une', x: 'La source de nourriture et la cachette, avant tout traitement : nous ne repartons pas après avoir trouvé seulement la première.' },
        { t: 'Des annexes visitées', x: 'Garage, cellier, cave, balcon, grenier accessible : tout lieu où l’on garde du sec ou de la laine.' },
        { t: 'Un montant annoncé tôt', x: 'Il vous est donné sur photo ou par téléphone, identique un mardi matin et un dimanche soir.' },
        { t: 'Un technicien certifié', x: 'Le Certibiocide encadre l’emploi des insecticides professionnels ; chacun de nos applicateurs en est titulaire.' },
        { t: 'Un véhicule sans enseigne', x: 'À demander lors de la prise de rendez-vous si vous préférez que le voisinage n’en sache rien.' },
        { t: 'Un papier utile', x: 'L’attestation d’intervention sert face à un propriétaire, un syndic ou lors d’un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Évry-Courcouronnes : couper les vivres sans déranger les cachettes',
      faire: [
        'Ouvrir chaque paquet **à la lumière** et chercher des fils ou des grumeaux.',
        'Descendre les denrées touchées aux **ordures**, dans un sac bien noué.',
        'Mettre le reste en **bocaux** ou en boîtes à joint.',
        'Glisser les lainages troués dans un **sac étanche**, à part.',
        'Prendre en photo l’**angle du plafond** où des cocons sont visibles.',
      ],
      eviter: [
        'Repeindre ou reboucher un angle qui contient **encore des cocons**.',
        'Pulvériser quoi que ce soit sur du **linge** ou un **matelas**.',
        'Donner à un proche un tapis ou un manteau **suspect**.',
        'Déplacer les provisions d’une pièce à l’autre **sans les ouvrir**.',
        'Croire l’affaire classée après **une semaine** sans papillon.',
      ],
      note: 'La couleur des ailes vous laisse perplexe ? Notre comparatif [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) met les deux insectes côte à côte.',
    },
    tarifsIntro: 'À Évry-Courcouronnes, le prix du traitement suit le nombre de tables et de cachettes à traiter : un placard isolé n’a rien à voir avec un pavillon où cuisine, garage et combles sont concernés. Vous le connaissez avant de fixer la date.',
    garantie: {
      titre: 'Un an de garantie contre les mites à Évry-Courcouronnes : ce que cela change',
      paras: [
        'Un gîte peut rester invisible : une larve enfermée derrière un caisson ne se signale pas. Si elle devient papillon après le traitement, vous n’avez pas à vous demander si l’appel est justifié. Racontez-nous ce que vous voyez, envoyez une image, et nous jugeons ensemble s’il s’agit d’un retardataire ou d’une reprise.',
        'Dans le second cas, nous revenons si besoin, pendant **douze mois**, chercher la table ou la chambre qui nous a échappé. Rappelez-nous quels meubles ont été ouverts et quels tapis retournés : le technicien commence par ce qui ne l’a pas été.',
      ],
    },
    pros: {
      titre: 'Entreprises, commerces, résidences d’Évry-Courcouronnes : des mites sous contrôle',
      intro: 'Une ville préfecture vit de bureaux, d’écoles supérieures, de restauration et de commerces. Quatre activités où l’insecte trouve facilement à manger ou à se loger.',
      items: [
        { t: 'Cuisines et restaurants', x: 'Les farines, le riz et les épices sont contrôlés sac par sac, puis les rayonnages et les fissures traités après le service. Le règlement européen n° 852/2004 demande de maîtriser les organismes nuisibles dans ces locaux.' },
        { t: 'Résidences étudiantes et meublés', x: 'Entre deux occupants, un logement vide se visite vite : placards, rails de penderie, moquette. C’est le bon moment pour un traitement des meubles vides et des cocons laissés par le précédent.' },
        { t: 'Magasins d’habillement', x: 'Un manteau de laine oublié en réserve peut contaminer le portant voisin. Nous isolons les articles atteints et traitons sol, plinthes et cabines, boutique fermée.' },
        { t: 'Gestionnaires d’immeubles', x: 'Une visite groupée, logement par logement, montre où se trouve la source et limite le traitement aux cuisines concernées. Chaque adresse traitée reçoit son attestation.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement, ne plus loger ni nourrir de mites : cinq habitudes',
      items: [
        { t: 'Une cuisine sans restes ouverts', x: 'Paquet entamé, paquet transvasé. Le verre et le plastique épais à joint arrêtent les larves, pas le carton.' },
        { t: 'Des croquettes en boîte', x: 'La nourriture d’un chat, d’un chien ou d’un oiseau mérite le même couvercle que la vôtre.' },
        { t: 'Un manteau propre avant l’été', x: 'La transpiration restée dans un col attire les larves. Lavé ou nettoyé à sec, puis enfermé, il cesse d’être un repas.' },
        { t: 'Des meubles que l’on déplace', x: 'L’aspirateur passe sous le canapé, sous le bord du tapis, au-dessus de l’armoire : là où personne ne marche.' },
        { t: 'Un œil au plafond', x: 'En hiver comme au printemps, levez la tête : un fil de soie dans un angle se retire en quelques secondes.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Évry-Courcouronnes (91000) : quand il ne faut plus attendre',
      paras: [
        'Certaines tables ne peuvent pas rester ouvertes : la réserve d’un restaurant avant un service, le lait en poudre d’un nourrisson, un costume attendu pour une cérémonie. Pour ces cas d’**urgence**, nous nous déplaçons aussi le soir, le samedi, le dimanche et les jours fériés, sans majoration.',
        'Composez le **07 68 07 72 19** ou écrivez-nous sur WhatsApp. L’**exterminateur** qui prend votre demande vous explique quoi enfermer et quoi laisser en place, donne le prix du traitement, puis réserve le créneau.',
      ],
    },
    mairieNote: 'La **mairie d’Évry-Courcouronnes** n’intervient pas pour des mites dans un placard privé. Adressez-vous au **propriétaire**, au **bailleur social** ou au **syndic** selon l’endroit où se trouve la source ; le service communal d’hygiène concerne les logements insalubres.',
  },
}

export default fiche
