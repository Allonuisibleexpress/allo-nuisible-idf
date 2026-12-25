// Mites à Mandres-les-Roses (25/12/2026). Angle : le troupeau. Le vieux mot « mandre » désignait une bergerie : on rassemble, on compte, on isole la bête malade, on soigne, puis on ramène au bercail. La laine d’abord, le grain ensuite.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/mandres-les-roses.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94047', 'Mandres-les-Roses')
const INSEE = { label: 'Insee, dossier complet, Mandres-les-Roses (94047) : logements et statut d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94047' }
const WIKI_VILLE = wiki('Mandres-les-Roses', 'toponymie, cours, ferme des Tours Grises, roses et serres')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Avant les roses, il y eut peut-être des moutons : le vieux mot « mandre » désignait une bergerie. À Mandres-les-Roses, nous traitons les mites avec cette logique de berger. Rassembler les lainages, compter, séparer la pièce atteinte, soigner, et faire de même avec les réserves de la cuisine.',
  societe: {
    titre: 'Société de désinsectisation à Mandres-les-Roses (94520) : garder la laine, garder le grain',
    paras: [
      'Un pull de laine est un morceau de mouton, et la **mite des vêtements** ne l’oublie pas. Ses larves mangent la laine, la soie, la fourrure, les plumes, le feutre et le cuir. Sa cousine de cuisine, la **mite alimentaire**, vise le grain : farine, semoule, graines, noix, croquettes. Une bergerie et une grange, en somme. Notre **société de désinsectisation** visite l’une et l’autre, car on trouve parfois les deux insectes sous un même toit.',
      'La commune compte **4 922 habitants** sur 3,37 km², et son territoire reste rural aux deux tiers, d’après Wikipédia. L’Insee y relève **76,7 % de maisons** en 2023. Pour des mites, une maison veut dire de la place : une armoire de plus sur le palier, un grenier, un garage, une remise au fond du jardin. Le troupeau se disperse, et la pièce qui n’est jamais comptée devient celle que l’on retrouve rongée.',
      'Nos techniciens, titulaires du **Certibiocide**, viennent de Saint-Maurice sept jours sur sept, sans supplément le soir ni le dimanche. Ils séparent dès la photo la mite de l’anthrène, dont la larve velue broute la même laine sans filer de soie ([anthrènes à Mandres-les-Roses](/anthrenes/mandres-les-roses)). Pour des insectes qui courent sous l’évier, c’est la page [cafards à Mandres-les-Roses](/cafards/mandres-les-roses) qu’il vous faut.',
    ],
  },
  chiffres: [
    { valeur: '76,7 %', texte: 'des 1 936 logements mandrions sont des maisons : autant prévoir une visite qui dépasse la cuisine et la chambre.', source: INSEE },
    { valeur: '9,6 %', texte: 'des résidences principales datent d’avant 1919. Vieux planchers et armoires anciennes multiplient les fentes à contrôler.', source: INSEE },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements, glissés dans les fibres. Un seul lainage oublié peut nourrir toute la portée.', source: UKY_609 },
    { valeur: '4 jours à −18 °C', texte: 'pour assainir un petit sac de graines au congélateur, selon l’université du Kentucky. Le textile, lui, demande bien plus.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Mandres-les-Roses : des cours du village aux serres, où regarder ?',
    intro: 'Le vieux Mandres s’est construit en **cours**, autour desquelles se serraient les maisons des colons. Plus loin viennent les serres, l’ancienne voie ferrée et le coteau de l’Yerres. Cinq décors, cinq façons d’égarer une laine ou un sac de graines.',
    zones: [
      {
        nom: 'La cour de l’Ormois et le bâti ancien',
        texte: 'Une ruelle pavée, des maisons qui s’épaulent : dans ce type de logement, une **armoire de famille** peut occuper un mur entier, avec des couvertures, des châles et des étoles en piles. Les larves choisissent la pile que l’on ne défait jamais, et dans cette pile, le pli du milieu. Nous la défaisons pièce après pièce, sur un drap clair, en regardant **cols, ourlets et coutures**. Le meuble vide se laisse ensuite aspirer jusque dans les rainures du fond.',
        photo: photoVille('mandres-les-roses', 'cour-ormois.jpg', 'Pavés et maisons anciennes de la cour de l’Ormois à Mandres', 'La **cour de l’Ormois** : dans une maison ancienne, la pile de couvertures du haut de l’armoire se vérifie pli par pli.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cour_Ormois_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'La cour du Pressoir, une affaire de voisins',
        texte: 'Dans une cour, les boîtes aux lettres se touchent et les murs sont mitoyens. Une mite alimentaire qui sort par une fenêtre ouverte n’a que quelques mètres à faire pour entrer dans la suivante. Si deux foyers de la même cour voient des papillons, parlez-vous : la comparaison des dates et des pièces indique vite **quelle cuisine est partie la première**. Nous pouvons visiter les deux logements au cours du même déplacement, avec un devis pour chacun.',
        photo: photoVille('mandres-les-roses', 'cour-du-pressoir.jpg', 'Allée pavée de la cour du Pressoir, pots de fleurs et auvent de bois', 'La **cour du Pressoir** : entre maisons mitoyennes, une mite alimentaire change facilement de cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cour_Pressoir_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le chemin d’Yerres-à-Brie, entre champ et serres',
        texte: 'Un champ de céréales d’un côté, des serres de l’autre : la carte postale du Mandres horticole. Pour une mite, le champ importe peu. Ce qui l’intéresse, c’est le **grain à l’abri** : semences dans un cabanon, sac pour les poules, mélange pour les mésanges, bouquet d’épis suspendu à une poutre. Si vous gardez ce genre de réserve, rangez-la en bidon hermétique, hors de la maison, et ouvrez-la de temps en temps pour y chercher un voile de soie.',
        photo: photoVille('mandres-les-roses', 'derat-chemin-d-yerres-a-brie.jpg', 'Le chemin d’Yerres-à-Brie, céréales d’un côté et serres de l’autre', 'Le **chemin d’Yerres-à-Brie** : graines et épis gardés au sec sont une réserve possible pour la mite alimentaire.', 'Chabe01 (tags et promeneurs floutés)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Yerres_Brie_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'L’ancienne gare et la voie verte',
        texte: 'De cette gare, ouverte en 1876 et fermée en 1953, partaient les **roses** vendues aux Halles de Paris. L’ancienne ligne est devenue un chemin pour piétons et cyclistes. Le long d’un tel couloir de verdure, les oiseaux ne sont jamais loin, et une toiture peut leur convenir pour nicher. Un **nid vide** sous une tuile garde ses plumes, et les larves de la mite des vêtements s’en contentent très bien avant de découvrir votre penderie.',
        photo: photoVille('mandres-les-roses', 'ancienne-gare.jpg', 'L’ancienne gare de Mandres, sa façade percée d’un oculus et ses arbustes fleuris', 'L’**ancienne gare de Mandres** : sous une vieille toiture, un nid abandonné peut nourrir des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Mandres_-_Mandres-les-Roses_(FR94)_-_2022-05-22_-_2.jpg'),
      },
      {
        nom: 'L’allée des Cerisiers et les pavillons',
        texte: 'Ici, la maison est plus récente, le placard intégré, la moquette parfois encore en place. La mite des vêtements apprécie les **bords de moquette et de tapis en laine**, là où le meuble protège la fibre de l’aspirateur. Le milieu de la pièce reste intact, ce qui trompe tout le monde. Glissez la main le long de la plinthe, sous le lit et derrière la commode : une fibre qui se détache par touffes mérite une photo et un appel.',
        photo: photoVille('mandres-les-roses', 'allee-des-cerisiers.jpg', 'L’allée des Cerisiers, ses pavillons et leurs jardins, à Mandres', 'L’**allée des Cerisiers** : dans un pavillon, la bordure cachée d’un tapis de laine est rongée avant son centre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Cerisiers_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'La mite du grain et la mite de la laine : les reconnaître chez soi à Mandres',
    intro: 'Un berger connaît ses bêtes à leur robe. Faites pareil : la robe de l’une est coupée en deux couleurs, celle de l’autre est dorée d’un bout à l’autre.',
    items: [
      {
        nom: 'Robe bicolore : la mangeuse de grain',
        texte: 'Moitié **gris pâle**, moitié **cuivre** : la pyrale des fruits secs se reconnaît sans loupe. Elle hante la cuisine, le cellier, la remise où l’on garde les graines. Le papillon n’abîme rien. Il annonce des chenilles, nées en **deux à quatorze jours** dans une farine, une semoule ou un mélange pour animaux.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** et sa robe en deux parties : cherchez le grain qui l’a nourrie.' },
      },
      {
        nom: 'Trouvée morte près de la réserve',
        texte: 'Au pied d’un bocal ou sur le rebord d’une lucarne, elle a perdu son éclat, pas son dessin. Servez-vous-en pour situer le foyer. Un sachet dont le contenu **s’agglomère**, une toile légère sous le couvercle, une chenille rosée de 12 à 14 mm au mur : trois signes que la réserve d’à côté est habitée.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sans vie** : même ternies, ses deux couleurs restent lisibles.' },
      },
      {
        nom: 'Robe dorée : la brouteuse de laine',
        texte: 'Un centimètre au plus, une teinte de paille brillante, un goût marqué pour l’ombre. La **mite des vêtements** quitte la lumière dès qu’on l’expose et regagne un pli. Ce papillon ne se nourrit pas du tout. Il laisse le travail à ses larves, qui se développent d’autant mieux qu’il fait chaud, avec un optimum proche de **28 °C** (Wikipédia).',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : si petite et si fuyante qu’on la prend pour une peluche de laine.' },
      },
      {
        nom: 'La toison tondue de travers',
        texte: 'Un lainage visité par les larves semble mal tondu : poils ras par plaques, trous sans forme, **fourreaux soyeux** collés à l’envers, crottes de la même couleur que le fil. Le col et l’ourlet sont touchés en priorité, surtout si la pièce a été rangée après une journée portée. Aucun fil de soie, mais des peaux hérissées ? C’est l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Une **étoffe de laine broutée** : la soie et les grains sombres signent le passage des larves de mites.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites trouvent de quoi vivre dans une maison mandrionne',
    paras: [
      'Une première explication vient du **nombre de pièces**. Dans un studio, on voit tout. Dans une maison de village, un manteau de fourrure peut passer dix ans au fond d’une chambre sans être sorti de sa housse. Ce n’est ni de la négligence ni du désordre : c’est de la place. Or les larves ne s’en prennent guère aux vêtements portés régulièrement. Elles attendent celui qui ne quitte plus le bercail.',
      'Une deuxième vient du **jardin et des animaux**. Le grain des poules, les croquettes du chien, le mélange pour les oiseaux et les sachets de noix sont, pour une mite alimentaire, des denrées comme les autres. Quand la remise communique avec la maison, l’adulte passe de l’une à l’autre. On croit alors à une infestation de cuisine, et l’on vide des placards qui n’y sont pour rien.',
      'Une troisième vient du **décor**. La commune cultive l’image de la fleur, et rien n’interdit d’en garder chez soi. Mais un bouquet séché, une couronne d’épis ou un panier de graminées comptent parmi les cachettes signalées par l’université du Kentucky. Secouez-les au-dessus d’une feuille blanche : si des grains, des fils ou une larve tombent, le bouquet quitte la maison.',
      'Une dernière vient des **transmissions**. Tapis d’une grand-mère, fauteuil recouvert de laine, malle de linge : quand un objet ancien arrive, il apporte peut-être des œufs. Le berger prudent met la nouvelle bête à part avant de l’ajouter au troupeau. Pour un textile, cela signifie un sac fermé, un examen des coutures, puis un nettoyage adapté avant l’armoire commune.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Mandres-les-Roses (94520) : compter, séparer, soigner, veiller',
    etapes: [
      { t: 'Compter : ce qui vole, ce qui est troué', x: 'Au téléphone ou sur WhatsApp, vous décrivez le nombre de papillons, les pièces touchées, les textiles atteints. Une photo confirme l’espèce. Le prix suit : **dès 120 € TTC** la pièce, cuisine ou penderie, et sur devis pour une maison ([ce que coûte un traitement](/tarifs/mites)).' },
      { t: 'Séparer : le sain d’un côté, l’atteint de l’autre', x: 'Sur place, le technicien examine l’armoire, la remise, les tapis, les réserves. Il forme trois lots : intact, à soigner, perdu. Ce tri donne aussi la limite du foyer, donc celle du traitement.' },
      { t: 'Soigner : chaque lot reçoit son traitement', x: 'Lavage à chaud ou nettoyage à sec pour l’étoffe solide, **froid** pour la pièce délicate, **aspiration** et **vapeur sèche** pour le meuble et le tapis. L’**insecticide**, s’il se justifie, reste au fond des fentes. La nourriture et les vêtements n’en reçoivent pas.' },
      { t: 'Veiller : le piège et le calendrier', x: 'Un piège à phéromones garde l’œil ouvert sur les mâles restants. Vous nous transmettez ce qu’il contient. Si la population repart pendant l’année de **garantie**, un technicien revient, si besoin, reprendre le foyer.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Mandres-les-Roses (94520) : cinq brebis égarées, à titre d’exemple',
    cas: [
      { t: 'La peau de mouton au pied du lit', x: 'Situation type : une descente de lit en peau perd ses poils par touffes. Le dessous cache des étuis de soie. La peau est isolée, jugée récupérable ou non, puis envoyée au froid si elle en vaut la peine. Le sommier, la plinthe et le tapis voisin sont aspirés dans la foulée.' },
      { t: 'Le sac de grain contre le mur de la buanderie', x: 'Imaginons quelques poules et un sac entamé près du lave-linge. Des papillons cuivrés gagnent la cuisine chaque soir. Nous faisons sortir le sac, aspirons l’angle du plafond où pendent des cocons, traitons les fissures et conseillons un bidon à couvercle étanche.' },
      { t: 'Deux maisons de la même cour', x: 'Supposons deux voisins qui voient les mêmes ailes à une semaine d’écart. Le plus ancien foyer se reconnaît aux cocons, vides ou pleins, et à l’état des paquets. Les deux cuisines sont traitées l’une après l’autre, afin qu’aucune ne serve de refuge.' },
      { t: 'Une serre, un bureau, un feutre', x: 'Cas imaginé chez un horticulteur : le bureau attenant contient un vieux tapis et des vestes en laine. Les plantes ne risquent rien des mites, le tapis si. Aspiration, vapeur sèche sur la moquette, tri des vestes : un traitement court, en dehors des heures de travail.' },
      { t: 'La layette conservée depuis vingt ans', x: 'Dans ce scénario, un carton de brassières tricotées sort du grenier pour une naissance. Quelques-unes sont percées. Nous n’appliquons aucun produit sur ces pièces : lavage selon l’étiquette, ou froid prolongé en sac étanche, puis rangement dans une boîte close et propre.' },
    ],
  },
  quiPaie: {
    titre: 'Payer un traitement contre les mites à Mandres : occupant, bailleur ou voisin de cour ?',
    paras: [
      'À Mandres-les-Roses, **72,6 %** des résidences principales sont occupées par leur propriétaire (Insee, 2023). Dans ce cas, la question se règle vite : la maison est à vous, le troupeau aussi, et le devis vous est adressé.',
      'Pour un **locataire**, l’origine compte. Une infestation née de ses provisions ou de ses lainages est à sa charge. Une infestation antérieure au bail engage le bailleur : la loi du 6 juillet 1989, à l’article 6, exclut la location d’un logement infesté par des nuisibles ou des parasites. Service-public.fr retient le même critère pour définir un logement décent. Une photo prise le jour de l’entrée vaut mieux qu’un long courrier trois mois plus tard.',
      'Dans une **cour en copropriété** ou une résidence, les locaux communs relèvent du syndic, et leur désinsectisation peut être répercutée dans les charges récupérables. Entre deux maisons indépendantes, rien n’oblige un voisin à commander un traitement ; un échange courtois et une attestation claire aident pourtant à s’accorder. À lire : [qui paie contre les nuisibles, en location comme en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir contre les mites à Mandres-les-Roses ?', a: 'Le premier palier est de **120 € TTC**, pour une cuisine ou une penderie. Une maison avec grenier, remise et plusieurs chambres fait l’objet d’un devis gratuit, établi à partir de vos photos ([grille des prix mites](/tarifs/mites)).' },
    { q: 'Mes roses et mes bouquets frais attirent-ils les mites ?', a: 'Un bouquet frais ne fait pas partie de leurs aliments. Le bouquet **sec**, lui, peut abriter la mite alimentaire, surtout s’il contient des épis ou des graines. Gardez vos roses, surveillez ce qui a séché sur le buffet depuis deux étés.' },
    { q: 'J’ai des poules à Mandres : le grain peut-il infester ma cuisine ?', a: 'Oui, s’il est stocké dans la maison ou contre elle. Les graines nourrissent les larves de la mite alimentaire. Préférez un bidon à fermeture hermétique dans un abri séparé, et contrôlez le fond du sac précédent avant de le jeter.' },
    { q: 'Les serres de Mandres-les-Roses sont-elles des nids à mites ?', a: 'Nos deux mites vivent de denrées sèches ou de fibres animales, pas de feuilles ni de pétales. Une serre en activité n’est donc pas leur terrain. Un local attenant, avec du feutre, des sacs de graines ou un vieux tapis, peut le devenir.' },
    { q: 'Je possède une armoire ancienne dans une maison de cour : comment l’inspecter ?', a: 'Sortez les piles une par une, dépliez chaque pièce près d’une fenêtre, puis passez une lampe dans les rainures et sous le socle. Cocons, étuis, poussière granuleuse : gardez un échantillon sous verre et envoyez-nous sa photo.' },
    { q: 'Ma voisine de cour a des mites alimentaires : dois-je m’inquiéter ?', a: 'Un simple contrôle s’impose. Ouvrez vos paquets de farine, de riz, de noix et de croquettes, et versez ce qui est sain en bocal. Si vous ne trouvez rien, attendez. Si des papillons arrivent, un traitement coordonné évite les allers-retours.' },
    { q: 'Mon matelas est garni de laine : est-il menacé par les mites ?', a: 'Un matelas ou une couette garnis de laine ou de plumes peuvent intéresser les larves, en particulier s’ils ne servent plus. L’université du Kentucky déconseille d’y pulvériser un insecticide. Aspiration, vapeur sèche quand la matière la tolère, ou froid : le choix se fait sur place.' },
    { q: 'Pourquoi les larves préfèrent-elles un pull déjà porté ?', a: 'Les traces de transpiration les attirent. Un pull porté un dimanche puis remis dans la pile devient plus tentant qu’un pull neuf. D’où la règle : on nettoie avant de ranger, même quand rien ne se voit.' },
    { q: 'Le synthétique et le coton craignent-ils les mites ?', a: 'Le régime des larves est animal : laine, soie, fourrure, plumes, feutre, cuir. Un trou dans un tee-shirt de coton a donc une autre origine. Regardez plutôt l’étiquette des pulls mélangés, où la laine figure en petite ligne.' },
    { q: 'Comment distinguer une larve de mite alimentaire d’un ver du fruit ?', a: 'Par le lieu et par la soie. La chenille de la mite alimentaire vit dans le sec, tisse des fils entre les grains et mesure 12 à 14 mm à la fin. Sa couleur va du blanc sale au rosé. Une photo nette suffit pour conclure.' },
    { q: 'Est-il vrai que tuer les papillons ne sert à rien ?', a: 'Pour la mite alimentaire, l’université du Kentucky est claire : tant que l’aliment infesté reste en place, supprimer les adultes ne règle rien. Aspirez-les si leur présence vous pèse, mais consacrez votre temps à ouvrir les réserves.' },
    { q: 'Les mites peuvent-elles rendre ma famille malade ?', a: 'Aucune maladie connue n’est liée à ces insectes, et ils ne piquent pas. La mite des vêtements peut provoquer des réactions allergiques. Pour des plaques ou des démangeaisons, voyez un médecin, et écartez la piste des [puces](/puces/mandres-les-roses).' },
    { q: 'Combien de temps laisser un bonnet de laine au congélateur ?', a: 'Deux semaines au minimum, entre −18 et −20 °C, dans un sachet étanche. Cette durée, recommandée par English Heritage, concerne les textiles. Ne la confondez pas avec les quatre jours valables pour un petit sac de graines.' },
    { q: 'Une boule antimite retrouvée dans une malle est-elle encore utilisable ?', a: 'Non. Les anciennes boules peuvent contenir du paradichlorobenzène, dont l’usage biocide est interdit dans l’Union européenne depuis 2008. Quant au bois de cèdre, son efficacité est rarement au rendez-vous. Aérer la malle et trier son contenu est plus utile.' },
    { q: 'Que fait le technicien d’un tapis de laine infesté ?', a: 'Il l’examine sur ses deux faces, aspire lentement les bords et l’envers, puis applique la vapeur sèche si la teinture s’y prête. Une pièce fragile part au froid ou chez un nettoyeur. Il vous dit aussi quand l’usure dépasse ce que l’on peut sauver.' },
    { q: 'Le piège à phéromones peut-il suffire pour ma remise ?', a: 'Il n’attrape que des mâles : la remise resterait infestée. Nous l’employons comme un chien de garde, qui signale sans régler. Le vrai traitement commence par le retrait du sac atteint et l’aspiration des angles.' },
    { q: 'En combien de temps les mites des vêtements abîment-elles une armoire ?', a: 'Leur cycle dure d’un mois à deux ans, selon la chaleur et la nourriture. Des dégâts étendus ont donc commencé bien avant que vous les voyiez. C’est pourquoi le traitement commence par l’examen des pièces qui semblent intactes.' },
    { q: 'Peut-on faire venir un exterminateur de mites un jour férié à Mandres ?', a: 'Oui, nous sommes joignables et disponibles 7j/7, au tarif de la semaine. Dites-nous si la maison donne sur une cour ou une ruelle étroite, pour prévoir l’accès avec le matériel.' },
    { q: 'Traitez-vous les mites dans les communes qui touchent Mandres-les-Roses ?', a: 'Oui : [mites à Périgny](/mites/perigny), [mites à Santeny](/mites/santeny) et [mites à Villecresnes](/mites/villecresnes) ont leur page. Pour le reste de la région, consultez [notre service contre les mites](/services/mites).' },
    { q: 'Que préparer avant votre visite dans une maison avec jardin ?', a: 'Dégagez l’accès au grenier, à la remise et aux armoires, sans laver ni jeter ce qui est suspect. Réunissez les sacs de graines et de croquettes en un seul endroit. Puis appelez le **07 68 07 72 19** si un doute subsiste sur ce qu’il faut laisser en place.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_VILLE, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Mandres-les-Roses (94520) : les sept règles du berger',
      points: [
        '**Rassembler** : tous les lainages, toutes les réserves sèches, y compris celles du jardin.',
        '**Reconnaître** : ailes en deux tons pour la cuisine, papillon doré pour la laine.',
        '**Isoler** : la pièce atteinte sort de la pile avant tout nettoyage.',
        '**Soigner** : chaleur, froid ou aspiration, selon l’étoffe et le meuble.',
        '**Chiffrer** : dès 120 € TTC la pièce, devis gratuit pour une maison ([tarifs](/tarifs/mites)).',
        '**Veiller** : un piège témoin et une garantie d’un an.',
        '**Appeler tôt** : réponse 7j/7, urgence comprise, sans majoration.',
      ],
    },
    barometre: 'Chaque durée et chaque température de cette page vient d’une source que vous pouvez ouvrir plus bas. Deux lectures complètent le sujet : [origine et prévention des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention) et [mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Vous avez trouvé une bête sans savoir la nommer ? Comparez-la avec notre galerie [reconnaître un nuisible](/identifier-nuisible), ou photographiez-la à côté d’une pièce de monnaie.',
    methodes: {
      titre: 'Élimination des mites : choisir le traitement selon la bête et selon l’étoffe',
      intro: 'On ne soigne pas une couverture comme un buffet. Voici ce que nous emportons, et ce que chaque méthode sait faire.',
      items: [
        { t: 'L’aspirateur à embout fin', x: 'Premier outil dans une vieille maison : il vide les rainures, les lames de parquet, la bordure des tapis et les angles de plafond. Le contenu part dehors, sac fermé.' },
        { t: 'La vapeur sèche', x: 'Elle agit par la chaleur sur les larves et les œufs qu’elle atteint, sans produit. Utile sur un fauteuil solide, une étagère, une moquette ; à éviter sur ce qui rétrécit.' },
        { t: 'Le froid prolongé', x: 'Pour la soie, la fourrure et les tricots fins. La pièce est emballée avec soin, congelée assez longtemps, puis ramenée à température avant l’ouverture.' },
        { t: 'Le nettoyage du textile', x: 'Lavage à chaud, sèche-linge, nettoyage à sec : trois voies classiques, à choisir d’après l’étiquette. Nous vous indiquons quelles pièces envoyer en premier.' },
        { t: 'Le produit professionnel', x: 'Déposé par un technicien Certibiocide dans une fissure ou derrière une plinthe, quand les larves se sont dispersées. Un complément, jamais un raccourci.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier ses mites à une société de désinsectisation plutôt que de tout jeter',
      items: [
        { t: 'Sauver ce qui peut l’être', x: 'Une couverture tissée ne se remplace pas. Notre premier objectif est de la rendre saine, pas de la mettre au sac.' },
        { t: 'Connaître le prix d’avance', x: 'Le montant est donné après vos photos, avant le trajet. Un dimanche ne coûte pas plus qu’un lundi.' },
        { t: 'Visiter les dépendances', x: 'Remise, garage, soupente : dans une commune de maisons, le foyer n’habite pas toujours la maison.' },
        { t: 'Limiter le produit', x: 'La chaleur, le froid et l’aspiration passent d’abord. L’insecticide se discute, se localise et se justifie.' },
        { t: 'Rester discret', x: 'Un véhicule sans inscription peut se garer devant chez vous si vous le demandez à la réservation.' },
        { t: 'Garder une trace', x: 'Attestation avec l’espèce et les pièces concernées, consignes de rangement, garantie d’un an.' },
      ],
    },
    attente: {
      titre: 'Mites dans une maison de Mandres : bons et mauvais réflexes avant notre passage',
      faire: [
        'Mettre la **laine trouée** dans un sac fermé, seule.',
        'Regrouper **graines, croquettes et farines** pour l’examen.',
        'Prélever un **étui**, un fil ou un papillon dans un petit pot.',
        'Prévenir la **maison mitoyenne** si les vols sont quotidiens.',
        'Lister les **textiles hérités** ou achetés d’occasion.',
      ],
      eviter: [
        'Battre un **tapis atteint** dans la cour commune.',
        'Porter le lot suspect au **grenier** pour gagner du temps.',
        'Vaporiser un **aérosol** sur la literie ou les pulls.',
        'Compter sur une planche de **cèdre** pour assainir l’armoire.',
        'Donner un **vêtement infesté** avant de l’avoir assaini.',
      ],
      note: 'Des mues velues dans la pile de couvertures, et pas la moindre toile ? Notre article sur [les anthrènes](/blog/anthrenes-origine-traitement) vous mettra sur la voie.',
    },
    tarifsIntro: 'À Mandres, le devis d’un traitement contre les mites se construit comme un recensement : combien de pièces, combien de tapis, combien de réserves de grain, et quels textiles demandent des égards.',
    garantie: {
      titre: 'Un an de garantie : que se passe-t-il si une mite manque à l’appel… ou réapparaît ?',
      paras: [
        'Voir un papillon la semaine d’après n’a rien d’alarmant. Il terminait sa métamorphose dans un cocon que rien n’avait dérangé. Relevez sa présence, continuez à surveiller le piège, et n’étalez pas de nouvelles provisions hors bocal.',
        'Si vous découvrez une toile neuve, un trou frais ou une larve active, la **garantie d’un an** s’applique : nous cherchons la pièce restée hors du décompte et reprenons le traitement si besoin. En échange, nous vous demandons de tenir les réserves closes et de ne ranger que de la laine propre.',
      ],
    },
    pros: {
      titre: 'Horticulteurs, commerces, gîtes de Mandres : les mites dans un local de travail',
      intro: 'Une exploitation, une boutique ou une salle associative a ses propres réserves. Nous établissons un devis après visite ou sur photos ([désinsectisation pour les professionnels](/professionnels)).',
      items: [
        { t: 'Exploitations et dépôts de graines', x: 'Semences et aliments pour animaux : contrôle des sacs entamés, assainissement des recoins, conseils pour un stockage en contenants rigides.' },
        { t: 'Commerces alimentaires et restaurants', x: 'La maîtrise des nuisibles découle du règlement (CE) n° 852/2004. Nous inspectons la réserve, isolons les denrées douteuses et remettons une attestation.' },
        { t: 'Chambres et locations', x: 'Couvertures de laine, tapis, armoires anciennes : l’inspection se fait entre deux réservations, avec un traitement par la vapeur ou le froid quand il suffit.' },
        { t: 'Associations et costumes', x: 'Feutre, plumes et fourrures dorment entre deux représentations. Nous examinons le vestiaire, trions avec vous et traitons les placards.' },
      ],
    },
    prevention: {
      titre: 'Rentrer le troupeau chaque saison : cinq habitudes contre le retour des mites',
      items: [
        { t: 'Un comptage au printemps', x: 'Quand les pulls quittent la chaise, on les étale, on les regarde, on les nettoie. Ce moment vaut toutes les surveillances.' },
        { t: 'Des housses qui ferment vraiment', x: 'Une fermeture à glissière entière, pas de trou au niveau du cintre. Un vieux drap posé dessus n’arrête pas une femelle.' },
        { t: 'Le grain hors de la maison', x: 'Poules, oiseaux, chien : à chacun son bidon étanche, dans la remise, loin de la porte de la cuisine.' },
        { t: 'La quarantaine des nouveaux', x: 'Tapis chiné, manteau hérité, coussin en plumes : sac fermé et inspection des coutures avant de rejoindre les autres.' },
        { t: 'Le tour des toits', x: 'Hors nidification, on retire les nids vides et l’on nettoie leur place. Moins de plumes au grenier, moins de larves à l’étage.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Mandres-les-Roses (94520) : une réponse chaque jour de la semaine',
      paras: [
        'Une malle de costumes attendue pour un spectacle, une réserve de farine touchée, un manteau de famille en train de se défaire : dites-nous que c’est une **urgence**. Nous vous donnons sans attendre les gestes qui limitent la casse.',
        'Un appel au **07 68 07 72 19** ou une photo sur WhatsApp suffit pour lancer le **traitement anti-mites**. Nous fixons avec vous un créneau à Mandres, en semaine comme le week-end.',
      ],
    },
    mairieNote: 'La **mairie de Mandres-les-Roses** ne traite pas les mites d’un particulier. Écrivez à votre **bailleur** ou à votre **syndic** selon le cas ; la commune peut être saisie lorsqu’un bâtiment délaissé ou insalubre pose un problème d’hygiène au voisinage.',
  },
}

export default fiche
