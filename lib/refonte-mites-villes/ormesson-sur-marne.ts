// Mites à Ormesson-sur-Marne (25/12/2026). Angle : le plan de la maison. Dans une ville faite à 87,6 % de maisons, on dessine le pavillon, on y place chaque papillon, chaque trou, chaque réserve, et le foyer apparaît sur le papier avant d’apparaître dans la pièce.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/ormesson-sur-marne.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94055', 'Ormesson-sur-Marne')
const INSEE = { label: 'Insee, Ormesson-sur-Marne (94055) : dossier complet, population et logement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94055' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Prenez une feuille, tracez les murs de votre maison, puis marquez d’une croix chaque endroit où vous avez vu un papillon ou un trou. À Ormesson-sur-Marne, ville de pavillons, ce croquis de deux minutes vaut un long discours : les croix se resserrent autour du foyer de mites, et c’est là que notre traitement commence.',
  societe: {
    titre: 'Société de désinsectisation à Ormesson-sur-Marne (94490) : un plan, des croix, un foyer',
    paras: [
      'Dans un studio, chercher des mites revient à ouvrir trois portes. Dans un pavillon, il y a l’étage, le sous-sol, le garage, l’abri, les combles. Or **87,6 %** des logements ormessonnais sont des **maisons** (Insee, 2023). Notre **société de désinsectisation** travaille donc ici avec un outil modeste : le plan. On y reporte ce que vous avez vu, on y ajoute ce que nous trouvons, et la zone à traiter se dessine d’elle-même.',
      'Deux couleurs suffisent. La première pour la **mite alimentaire**, dont le papillon vole près de la cuisine alors que son paquet peut se trouver au garage. La seconde pour la **mite des vêtements**, qui se tient dans l’ombre d’une chambre et dont les larves mangent la laine, la plume ou la fourrure. Les deux tracés ne se mélangent pas : ce sont deux espèces, deux nourritures, deux traitements.',
      'Nos techniciens, titulaires du **Certibiocide**, arrivent de **Saint-Maurice** en semaine comme le week-end. Si vos croix tombent au pied du lit ou dans le panier du chien, le plan raconte peut-être une autre histoire : voyez alors [punaises de lit à Ormesson-sur-Marne](/punaises-de-lit/ormesson-sur-marne) ou [puces à Ormesson-sur-Marne](/puces/ormesson-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '87,6 %', texte: 'des logements d’Ormesson-sur-Marne sont des maisons : le plan à dessiner peut compter plusieurs niveaux et des annexes.', source: INSEE },
    { valeur: '63,8 %', texte: 'des résidences principales ont été achevées entre 1946 et 1990 : si la vôtre a un garage, un sous-sol ou des combles, ils entrent dans la recherche.', source: INSEE },
    { valeur: '100 à 300 œufs', texte: 'par femelle de mite alimentaire : une seule croix négligée sur le plan, et tout recommence.', source: WIKI_EN_PLODIA },
    { valeur: '7 à 10 mm', texte: 'la mite des vêtements est minuscule et fuit la clarté : on localise ses dégâts bien plus facilement que l’insecte.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Ormesson-sur-Marne : la carte de la ville, du Morbras au parc du château',
    intro: 'La commune tient sur **3,43 km²**, avec un relief qui grimpe d’une quarantaine à une centaine de mètres d’altitude. Selon l’endroit, le croquis de votre logement ne comportera pas les mêmes cases.',
    zones: [
      {
        nom: 'Le square Victor-Hugo et les impasses de pavillons',
        texte: 'Haies taillées, portails, garages : si votre maison a deux niveaux, prévoyez deux feuilles. Au rez-de-chaussée, notez la cuisine, le cellier, la porte du garage. À l’étage, les penderies et les tapis. Une série de croix en bas, une autre en haut ? Il peut s’agir des **deux mites en même temps**, ce qui change le devis. Une ligne de croix entre garage et cuisine désigne plutôt un sac de **croquettes**.',
        photo: photoVille('ormesson-sur-marne', 'square-victor-hugo.jpg', 'Le square Victor-Hugo, impasse bordée de haies taillées et de pavillons', 'Le **square Victor-Hugo** : dans un pavillon, le plan de recherche des mites inclut toujours le garage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Victor_Hugo_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Le sentier de Gournay et les jardins mitoyens',
        texte: 'Ce passage file entre deux murs de jardins. Il rappelle qu’une limite de propriété arrête un promeneur, pas un papillon. Sur votre dessin, indiquez les **fenêtres** et les portes ouvertes le soir, avec le côté où se trouve le voisin. Si toutes les croix longent une même façade alors que vos provisions sont saines, l’origine peut être extérieure. C’est une hypothèse à vérifier en dernier, pas en premier.',
        photo: photoVille('ormesson-sur-marne', 'derat-sentier-de-gournay.jpg', 'Le sentier de Gournay entre deux murs de jardins, à Ormesson-sur-Marne', 'Le **sentier de Gournay** : les murs séparent les jardins, mais une fenêtre ouverte figure aussi sur le plan.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Gournay_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Autour de l’église et du presbytère, le bâti d’avant-guerre',
        texte: 'Le logement ancien est rare ici : **11 %** des résidences principales datent d’avant **1946** (Insee). Là où il subsiste, le croquis peut se compliquer, avec des placards dans l’épaisseur des murs, des planchers disjoints, un grenier sous les lucarnes. Tracez ces recoins, même ceux que vous n’ouvrez jamais. Un **vieux tapis** à la cave ou un chapeau dans un carton suffit à entretenir la mite des vêtements.',
        photo: photoVille('ormesson-sur-marne', 'presbytere.jpg', 'Le presbytère d’Ormesson-sur-Marne, façade à bossages, lucarnes à fronton et cheminées', 'Le **presbytère** : dans un bâti ancien, greniers et placards muraux méritent chacun leur case sur le plan.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Presbyt%C3%A8re_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Le Morbras et l’ancien moulin d’Amboile',
        texte: 'Le moulin des seigneurs d’Amboile est tombé en ruine en 1892, mais il dit bien de quoi vivent les mites de cuisine : du grain et de la farine. Dans les maisons proches du ruisseau, reportez sur le plan toutes les réserves de **céréales**, qu’elles soient pour vous, pour les poules ou pour les oiseaux. La mite alimentaire apprécie en particulier la mouture grossière, d’après l’université du Kentucky.',
        photo: photoVille('ormesson-sur-marne', 'moulin-d-amboile.jpg', 'Le moulin d’Amboile à Ormesson-sur-Marne, maison à toit de tuiles et lucarne à horloge derrière un portail de fer', 'Le **moulin d’Amboile** : du grain et de la farine, voilà ce que cherchent encore aujourd’hui les mites alimentaires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moulin_Amboile_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Les abords du château et de son parc',
        texte: 'Le domaine, privé, réunit **66 hectares** de parc classé et un golf de 54 hectares. Aux alentours, si de grands arbres dominent votre toiture, les oiseaux ne sont pas loin. Ajoutez donc à votre dessin une troisième feuille : le **toit**. Placez-y les nids que vous connaissez, les conduits, les trappes. Un nid déserté juste au-dessus d’une chambre dont les pulls se trouent, voilà un alignement qui mérite une visite des combles.',
        photo: photoVille('ormesson-sur-marne', 'parc-du-chateau.jpg', 'L’allée pavée bordée d’arbres du parc du château d’Ormesson, le château au fond', 'Le **parc du château** : près des grands arbres, un nid abandonné sous un toit peut alimenter les mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Ch%C3%A2teau_Ormesson_Marne_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle mite inscrire sur votre plan ? Quatre images pour choisir la couleur',
    intro: 'Une croix sans nom ne sert pas à grand-chose. Avant de la tracer, comparez avec ces photos : l’insecte des provisions, le même sans vie, celui de la laine, et l’étoffe abîmée. En cas d’hésitation, laissez un point d’interrogation et envoyez-nous le cliché.',
    items: [
      {
        nom: 'Croix rouge : la mite des provisions',
        texte: 'Vue de près, la **pyrale des fruits secs** a l’air d’avoir deux ailes en une : une moitié **gris pâle**, une moitié **cuivre**. Marquez l’endroit où elle se repose et cherchez en dessous. Dans une maison chauffée à une **vingtaine de degrés**, elle sort en toute saison. Le papillon n’est que la partie visible, et il désigne une zone plus qu’un paquet précis.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos : notez le mur et la hauteur, puis ouvrez les denrées situées dessous.' },
      },
      {
        nom: 'Croix rouge barrée : l’insecte trouvé mort',
        texte: 'Un cadavre sur un rebord de fenêtre renseigne moins qu’un cadavre dans un tiroir. Le premier a pu voler loin, le second est mort près de son point de départ. Regardez autour : **fils**, farine en mottes, larves **claires, parfois rosées**, d’un bon centimètre. La présence de ces signes transforme une simple note en priorité.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : son emplacement exact sur le plan compte autant que son aspect.' },
      },
      {
        nom: 'Croix bleue : la mite de la laine',
        texte: '**Tineola bisselliella** brille d’un **doré** uni. Elle évite les lampes, marche vite, se cache au moindre mouvement. Si vous la surprenez, inscrivez le meuble, pas le mur : elle s’éloigne peu de l’ombre où grandissent ses larves, issues de **40 à 50 œufs** par ponte. L’adulte ne se nourrit pas, il est donc inutile de chercher ce qu’il mange.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un éclat doré dans l’ombre, à localiser au meuble près.' },
      },
      {
        nom: 'Zone hachurée : le textile abîmé',
        texte: 'Hachurez la penderie, le tapis ou le fauteuil où vous trouvez des **trous**, des **fourreaux de soie** et des grains assortis au tissu. Les attaques se concentrent aux coutures, au col, au revers, là où la sueur a imprégné la fibre. Et si la trame porte des mues velues mais pas un fil, changez de légende : c’est l’anthrène, dont nous parlons sur la page [anthrènes à Ormesson-sur-Marne](/anthrenes/ormesson-sur-marne).',
        photo: { ...PH_DEGATS, legende: 'Un **tissu mangé par les larves** : la zone atteinte se hachure, le foyer se trouve à proximité.' },
      },
    ],
  },
  local: {
    titre: 'Lire le plan : ce que la répartition des mites raconte d’une maison ormessonnaise',
    paras: [
      '**Un paquet de croix serré** au-dessus d’un même placard : cas simple. Le foyer est dessous, dans une denrée entamée. Farine, semoule, céréales, fruits secs, cacao, thé, épices, tout y passe. On retire la source, on aspire, on traite les fentes. L’université du Kentucky insiste sur ce point : détruire l’aliment infesté est la clé, tuer les papillons ne l’est pas.',
      '**Des croix en éventail** autour d’une porte : la source est derrière. Garage, cellier, véranda. Les maisons construites entre l’après-guerre et 1990 forment l’essentiel de la commune ; si la vôtre a un garage accolé, faites-y le tour des sacs. Les graines pour oiseaux et les croquettes y voisinent parfois avec la voiture, loin des regards, et leurs papillons viennent vers la chaleur de la cuisine.',
      '**Deux nuages séparés**, l’un en bas, l’autre dans une chambre : deux insectes, selon toute probabilité. Ne cherchez pas de lien entre la farine et le pull. La mite des vêtements a sa propre source, écharpe oubliée, dessous de tapis, malle de laine, et son cycle s’étire d’un mois à **deux ans**. Les deux traitements peuvent se mener lors d’une même visite, mais ils ne se confondent pas.',
      '**Des croix partout**, sans centre visible : l’infestation est ancienne, ou des cocons ont été dispersés par un déménagement de placards. En appartement, il faut aussi envisager la cuisine d’à côté. Ormesson en compte de plus en plus, **528** en 2023 contre 226 en 2012 (Insee). Le plan ne donne alors pas la réponse, mais il dit par où commencer : la pièce la plus chargée.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Ormesson-sur-Marne (94490) : votre croquis, puis notre visite',
    etapes: [
      { t: 'Vous envoyez le dessin', x: 'Un croquis à main levée, une photo de l’insecte ou du trou, et c’est parti. Nous déterminons l’espèce et le nombre de zones. Prix d’entrée : **120 € TTC** pour une cuisine ou une penderie. Une maison à reprendre du sous-sol au toit reçoit un devis gratuit ([barème des mites](/tarifs/mites)).' },
      { t: 'Nous complétons le relevé', x: 'Le technicien parcourt les cases vides, celles que l’on oublie de dessiner : dessus de placard, coffre de volet, envers de tapis, sac au garage, trappe des combles. Chaque trouvaille est reportée. Quand le foyer est cerné, le périmètre du traitement l’est aussi.' },
      { t: 'Nous traitons à l’intérieur du tracé', x: 'Dans la zone marquée, **aspiration** méticuleuse puis **vapeur sèche** sur les supports solides. Les beaux lainages partent au **froid**. Un **insecticide ciblé** peut compléter dans les fissures et sous les plinthes ; aliments, garde-robe et couchages en sont tenus éloignés. Hors du tracé, nous contrôlons sans traiter.' },
      { t: 'Nous laissons des points de contrôle', x: 'Les **pièges à phéromones** sont placés à des endroits notés sur le plan, afin de comparer semaine après semaine. Le document et l’attestation vous restent. La **garantie 1 an** prévoit un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Ormesson-sur-Marne (94490) : cinq plans types à comparer avec le vôtre',
    cas: [
      { t: 'La flèche garage vers cuisine', x: 'Croix sur le chambranle, puis au-dessus du réfrigérateur, puis au plafond. Dans cette configuration imaginée, un sac de croquettes entamé attend de l’autre côté du mur. Il sort de la maison dans un sac fermé ; le traitement porte sur les deux pièces et leur passage commun.' },
      { t: 'Le rectangle sous le lit', x: 'Un tapis de laine, un lit double, une bande de vingt centimètres dégarnie. Scénario classique : les larves occupent la partie que personne ne foule. Nous déplaçons le meuble, traitons le tapis sur ses deux faces, puis le parquet et la plinthe derrière la tête de lit.' },
      { t: 'La colonne des combles', x: 'Supposons un nid vide sous les tuiles, une trappe, et une penderie juste en dessous avec trois lainages percés. Le dessin aligne les trois. Nous retirons le nid si les oiseaux l’ont quitté, traitons autour de la trappe, puis nous passons à la garde-robe.' },
      { t: 'Le placard sans croix', x: 'Vous l’avez laissé blanc parce qu’il ne contient que des décorations. Imaginons-y une couronne d’épis de blé ou un bouquet séché : la mite alimentaire s’en contente. Les cases vides du plan sont justement celles que nous ouvrons en arrivant.' },
      { t: 'La chambre d’amis, une fois par an', x: 'Couverture de laine au pied du lit, oreillers de plume, armoire pleine d’affaires d’hiver. Cas type d’une pièce que l’on traverse sans la regarder. Nous y cherchons des fourreaux et des grains colorés, puis nous décidons, textile par textile, entre lavage, froid et vapeur.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Ormesson-sur-Marne : de quel côté du plan se situe la responsabilité ?',
    paras: [
      'Dans une ville de maisons, la réponse est simple quand on est chez soi : le propriétaire occupant décide et règle. Le croquis lui sert surtout à limiter la dépense, puisqu’on ne traite que les pièces concernées.',
      'En location, le plan devient une pièce du dossier. Des croix autour d’un paquet acheté par vous vous désignent. Des cocons dans un placard **avant** l’arrivée de vos cartons désignent le bailleur : l’article 6 de la loi du 6 juillet 1989 lui impose un logement sans infestation, et la notion de logement décent va dans le même sens (service-public.fr). Datez le dessin, joignez les photos, envoyez le tout par écrit.',
      'Pour les appartements, une case échappe aux occupants : les parties communes. Toiture, gaines et locaux partagés dépendent du **syndic**, et leur désinsectisation peut être récupérée dans les charges locatives. Nous fournissons une attestation localisant le foyer. Les cas plus délicats sont étudiés dans [ce guide sur la location et la copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination des mites dans un pavillon d’Ormesson-sur-Marne ?', a: 'Si une seule pièce est touchée, à partir de **120 € TTC**. Si le plan montre plusieurs zones, garage et étage par exemple, le devis est gratuit et précise chacune d’elles. Voir la page [tarifs des mites](/tarifs/mites).' },
    { q: 'Comment dessiner le plan de ma maison pour repérer les mites ?', a: 'Une feuille par niveau, les murs, les placards, les tapis, les réserves de nourriture, y compris celles des animaux. Puis une croix par observation, avec la date. Pas besoin d’échelle ni de règle : la position relative suffit pour voir se former un centre.' },
    { q: 'Mes papillons sont dans la cuisine, mes croquettes au garage : faut-il traiter les deux ?', a: 'Oui, si le sac est atteint. La mite alimentaire vole et les larves grimpent : le passage entre les deux pièces entre alors dans le périmètre. Si le sac est sain, un récipient étanche suffit de ce côté, et l’on se concentre sur la cuisine.' },
    { q: 'Le golf et le parc du château attirent-ils des mites chez les riverains ?', a: 'Aucune donnée ne le montre, et nous ne l’affirmons pas. Ce que l’on sait, c’est qu’un nid abandonné sous une toiture peut nourrir la mite des vêtements. Près de grands arbres, vérifier le toit fait donc partie d’une recherche sérieuse.' },
    { q: 'J’élève quelques poules près du Morbras : leur grain est-il à risque ?', a: 'Le grain concassé ou moulu plaît à la mite alimentaire, qui a une préférence pour les moutures grossières. Tenez-le dans un bac à couvercle ajusté et videz-le avant de le remplir. Des fils entre les grains sont le signe à ne pas ignorer.' },
    { q: 'Je suis en appartement à Ormesson : le plan sert-il encore à quelque chose ?', a: 'Oui, et il tient sur une seule feuille. Ajoutez-y la gaine technique, la porte palière et la cloison du voisin. Si vos croix se regroupent près de ces points alors que toutes vos denrées sont en bocaux, il faut prévenir le gestionnaire.' },
    { q: 'La maison de mes parents a un grenier plein de lainages : par où commencer ?', a: 'Par une photo d’ensemble, avant de bouger un carton. Descendre une malle infestée reviendrait à déplacer le foyer vers les chambres. Le technicien trie sur place, met en sac ce qui part au lavage ou au froid, puis traite les abords.' },
    { q: 'Dans quel ordre inspecter la maison quand on ne sait pas du tout d’où cela vient ?', a: 'Partez de la pièce qui compte le plus de croix, puis élargissez. Pour la cuisine : denrées ouvertes, réserves annexes, décorations sèches, plafond. Pour la laine : vêtements rangés, tapis, fauteuils, combles. Et notez aussi les endroits **sans** trace, ils éliminent des pistes.' },
    { q: 'Pourquoi les larves de cuisine apparaissent-elles si loin des paquets ?', a: 'Parce qu’elles voyagent une fois dans leur vie, juste avant de se transformer. Repues, elles quittent l’aliment et gagnent la jonction du mur et du plafond pour y filer un cocon. Une larve au plafond du couloir a donc pu grandir dans le placard d’à côté.' },
    { q: 'Quelle différence entre la mite de la farine et celle des pulls ?', a: 'La première a des ailes grises et cuivrées et vit près des denrées ; la seconde est dorée et vit près des fibres animales. L’une ne devient pas l’autre. Le [tableau comparatif des deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) récapitule tout.' },
    { q: 'Les mites peuvent-elles nous piquer, nous ou les enfants ?', a: 'Non, ni celle de la cuisine ni celle de la penderie, et on ne leur connaît pas de maladie à transmettre. La mite des vêtements peut déclencher des **allergies** chez certaines personnes. Des boutons au réveil appellent une autre recherche, et un avis médical si besoin.' },
    { q: 'Que faire d’un petit paquet de noix ou de graines dont je ne suis pas sûr ?', a: 'Le mettre au congélateur, à **−18 °C pendant quatre jours**, comme le recommande l’université du Kentucky pour de petites quantités. Ensuite, un bocal fermé. S’il contient déjà des fils ou des larves, mieux vaut le jeter.' },
    { q: 'Peut-on sauver un pull de cachemire percé ?', a: 'Le trou restera, mais les larves peuvent être éliminées : nettoyage à sec, ou froid entre −18 et −20 °C pendant **deux semaines au moins**, dans un sac étanche. Traitez aussi les vêtements voisins. Les remettre dans une penderie non traitée annulerait l’effort.' },
    { q: 'Mettez-vous un produit sur les vêtements ou les matelas ?', a: 'Jamais. L’université du Kentucky le déconseille pour les vêtements comme pour la literie. Quand un insecticide est utile, il va dans les fentes de la pièce. Les textiles relèvent du lavage, du sèche-linge, du nettoyage à sec, de la vapeur ou du froid.' },
    { q: 'Le cèdre et les boules blanches protègent-ils une penderie ?', a: 'Le bois de cèdre déçoit : l’université du Kentucky le juge rarement efficace. Les vieilles boules au paradichlorobenzène contiennent une substance bannie des usages biocides en Europe depuis 2008. Ce qui protège, c’est un textile propre dans une housse fermée.' },
    { q: 'À quel endroit placer les pièges à phéromones ?', a: 'Là où le plan montre de l’activité, et un autre en témoin, plus loin. Ils n’attirent que des mâles, ils ne remplacent donc pas un traitement. Le technicien vous indique comment les relever pour que la comparaison ait un sens.' },
    { q: 'Combien de temps l’intervention dure-t-elle ?', a: 'Cela dépend du nombre de zones marquées. Une cuisine dont les placards sont vidés avance bien ; une maison avec combles et garage demande une visite plus longue. Le croquis envoyé à l’avance nous permet de vous donner une idée juste.' },
    { q: 'Et si de nouvelles croix apparaissent après le traitement ?', a: 'Notez-les dans une autre couleur. Un ou deux papillons isolés peuvent sortir de cocons anciens. Un regroupement, des larves ou des fils neufs justifient un appel : la garantie d’un an nous fait revenir chercher et traiter si besoin.' },
    { q: 'Vous déplacez-vous dans les communes qui touchent Ormesson-sur-Marne ?', a: 'Oui : [mites à Chennevières-sur-Marne](/mites/chennevieres-sur-marne), [mites à Sucy-en-Brie](/mites/sucy-en-brie), [mites à Noiseau](/mites/noiseau) et [mites à La Queue-en-Brie](/mites/la-queue-en-brie). Pour une autre adresse en Île-de-France, partez de la page [traitement des mites](/services/mites).' },
    { q: 'Comment prendre rendez-vous avec votre exterminateur ?', a: 'Appelez le **07 68 07 72 19** ou envoyez plan et photos sur WhatsApp. Nous répondons tous les jours, soirées et week-ends compris, au même tarif. Si vous préférez rester discret, demandez un véhicule sans inscription.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Ormesson-sur-Marne', 'château, parc, Morbras, Amboile'),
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
      titre: 'Se débarrasser des mites à Ormesson-sur-Marne (94490) : la légende du plan en 7 points',
      points: [
        '**Une couleur par insecte** : cuisine d’un côté, laine de l’autre.',
        '**Une feuille par niveau**, garage, combles et abri compris.',
        '**Le centre des croix** indique où ouvrir, soulever, démonter.',
        '**Le traitement suit le tracé** : aspiration, vapeur sèche, froid, insecticide dans les fentes si nécessaire.',
        '**Le coût du traitement suit le nombre de zones** : dès 120 € TTC pour une pièce, devis gratuit pour la maison ([tarifs](/tarifs/mites)).',
        '**Les pièges servent de repères** après coup, ils n’éliminent pas.',
        '**Urgence ou simple doute** : 7j/7, même prix le dimanche, garantie d’un an.',
      ],
    },
    barometre: 'Les mesures et les durées de cette page proviennent d’organismes publics, d’une université et de notices encyclopédiques, toutes nommées dans les sources. Pour une lecture centrée sur les placards, ouvrez notre article [mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Point d’interrogation sur le plan ? L’outil [identifier un nuisible](/identifier-nuisible) compare plusieurs insectes de maison et vous aide à choisir la bonne légende.',
    methodes: {
      titre: 'Quel traitement anti-mites pour quelle case de votre maison à Ormesson-sur-Marne ?',
      intro: 'Une cuisine carrelée, un tapis de chambre et un grenier en bois brut ne reçoivent pas les mêmes gestes. Nous choisissons case par case.',
      items: [
        { t: 'Cuisine et cellier : tri et aspiration', x: 'On ouvre chaque denrée entamée, on élimine ce qui est atteint, puis l’embout fin parcourt trous, rainures et angles hauts. Rien d’autre ne se fait tant que cette étape n’est pas terminée.' },
        { t: 'Meubles et tapis : vapeur sèche', x: 'Étagères, joints, sièges garnis, grands tapis : la chaleur pénètre là où l’aspirateur s’arrête. Elle n’emploie pas de produit, mais ne protège pas au-delà du passage.' },
        { t: 'Garde-robe : lavage ou froid', x: 'Ce qui supporte l’eau chaude ou le sèche-linge y va. La soie, la fourrure, le feutre et la laine fine passent par le froid, en sac étanche, le temps nécessaire.' },
        { t: 'Fentes, plinthes et combles : insecticide ciblé', x: 'Quand les larves ont dépassé le foyer, un technicien Certibiocide dépose le produit dans les interstices repérés. Un placard à provisions reste hors du jeu tant qu’il contient des aliments.' },
        { t: 'Points de passage : pièges à phéromones', x: 'Posés en fin de visite, ils transforment le plan en tableau de bord : on y lit si le vol ralentit ou reprend.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation pour une maison d’Ormesson-sur-Marne',
      items: [
        { t: 'La maison entière, pas une pièce', x: 'Du soupirail à la trappe de toit, nous vérifions chaque volume qui communique avec la zone infestée.' },
        { t: 'Un périmètre justifié', x: 'Vous voyez sur le papier pourquoi telle pièce est traitée et telle autre seulement contrôlée. Le devis correspond au dessin.' },
        { t: 'Le même prix tous les jours', x: 'Dès 120 € TTC pour une pièce, sans supplément pour un samedi soir ou un jour férié.' },
        { t: 'Des compétences attestées', x: 'Techniciens Certibiocide, équipés pour l’aspiration, la vapeur, le froid et l’application ciblée.' },
        { t: 'Des affaires respectées', x: 'Avant le traitement, nous expliquons ce qui doit être lavé, confié au froid ou jeté, et ce qui peut rester en place.' },
        { t: 'Une trace pour plus tard', x: 'Relevé des zones, attestation, garantie d’un an : utile si vous vendez, louez ou devez justifier d’un traitement.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Ormesson-sur-Marne : compléter le plan sans brouiller les pistes',
      faire: [
        'Ajouter une **croix datée** à chaque nouvelle observation.',
        'Photographier l’insecte **sur place**, avant de l’attraper.',
        'Ouvrir les **réserves d’animaux** et en noter l’état.',
        'Soulever le **bord des tapis** et hachurer les zones rases.',
        'Fermer les paquets suspects dans un **sac** laissé hors de la cuisine.',
      ],
      eviter: [
        'Vider tous les placards **au milieu du salon** : les larves changent de case.',
        'Traiter soi-même une pièce à la **bombe** avant l’inspection.',
        'Monter les lainages atteints **au grenier**.',
        'Laver les murs **avant** d’avoir photographié les cocons.',
        'Se fier à un seul **papillon mort** près d’une fenêtre.',
      ],
      note: 'Vos hachures ne portent que sur de la laine, sans soie ni papillon ? L’article [anthrènes : origine et traitement](/blog/anthrenes-origine-traitement) décrit l’autre mangeur de fibres.',
    },
    tarifsIntro: 'Le tarif d’un traitement contre les mites à Ormesson-sur-Marne se lit sur le plan : combien de zones, combien de niveaux, quels textiles à préserver. Nous le calculons sur vos photos et vous le connaissez avant notre arrivée.',
    garantie: {
      titre: 'Après le passage à Ormesson-sur-Marne : le plan des mites reste ouvert pendant un an',
      paras: [
        'Gardez la feuille sur la porte d’un placard. Une croix isolée dans les premières semaines correspond à un cocon qui s’ouvre tard. Rien d’inquiétant si les captures diminuent peu à peu et si les denrées restent nettes.',
        'Quand un nouveau centre se forme, prévenez-nous. La garantie dure **un an** : le technicien repart du relevé initial, compare, et traite de nouveau si besoin. Elle repose sur deux habitudes de votre part, des aliments enfermés dans des boîtes à joint et des lainages rangés propres.',
      ],
    },
    pros: {
      titre: 'Professionnels d’Ormesson-sur-Marne : cartographier les mites dans un local',
      intro: 'Pour un établissement, le plan des points de contrôle est un document de travail à part entière. Nous le dressons avec vous et nous l’accompagnons d’une attestation.',
      items: [
        { t: 'Restaurants et métiers de bouche', x: 'Réserve sèche, plan de travail, local à déchets : chaque zone a son point de surveillance. Le règlement européen n° 852/2004 sur l’hygiène des denrées exige que les nuisibles soient maîtrisés.' },
        { t: 'Magasins et dépôts', x: 'Aliments pour animaux, graines, textiles : nous repérons l’allée d’où part l’infestation et nous traitons les abords, rayon fermé, sur devis.' },
        { t: 'Salles et lieux de réception', x: 'Moquettes, tentures, sièges garnis : inspection des zones peu passantes, vapeur sèche quand le tissu l’accepte, passage avant ou après un événement.' },
        { t: 'Gestionnaires et bailleurs', x: 'Un relevé par étage permet de voir si plusieurs logements partagent une même origine. Nos autres services sont présentés sur la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Redessiner ses rangements à Ormesson-sur-Marne pour que les mites ne reviennent pas',
      items: [
        { t: 'Une seule zone pour les aliments secs', x: 'Réunir farine, noix, thé et céréales au même endroit, en bocaux, plutôt que de les répartir dans trois pièces.' },
        { t: 'Des bacs rigides au garage', x: 'Croquettes, grain et graines dans un contenant à couvercle étanche : le garage sort du plan des risques.' },
        { t: 'Des penderies que l’on peut vider', x: 'Laisser de l’espace entre les manteaux, nettoyer avant de ranger, fermer la housse. L’aspirateur doit pouvoir atteindre le fond.' },
        { t: 'Des tapis qui changent de place', x: 'Décaler un meuble, retourner un angle, aspirer dessous : la partie cachée d’hier devient la partie visible de demain.' },
        { t: 'Un coup d’œil au toit', x: 'Après la saison des nids, vérifier qu’il n’en reste pas d’abandonné et, si c’est le cas, l’ôter.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Ormesson-sur-Marne (94490) : quand les croix se multiplient trop vite',
      paras: [
        'Vingt observations en trois jours, une naissance attendue dans une maison infestée, un costume indispensable qui se troue : n’attendez pas d’avoir fini le dessin. Signalez l’**urgence** et envoyez ce que vous avez, même incomplet.',
        'Joignez-nous au **07 68 07 72 19** ou sur WhatsApp, du lundi au dimanche. Le technicien vous fait isoler les bons sacs, vous communique le prix, puis prend la route depuis Saint-Maurice. Aucun supplément ne s’ajoute le soir ni le week-end.',
      ],
    },
    mairieNote: 'La **mairie d’Ormesson-sur-Marne** n’a pas à intervenir pour des mites dans une maison privée. Un locataire s’adresse à son **bailleur**, un copropriétaire au **syndic**. Si un bâtiment délaissé ou insalubre du voisinage entretient des insectes, signalez-le en revanche au service d’hygiène.',
  },
}

export default fiche
