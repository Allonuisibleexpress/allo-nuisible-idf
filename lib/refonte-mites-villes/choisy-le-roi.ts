// Mites à Choisy-le-Roi (94600). Angle : à quelle hauteur chercher (plafond, placard, plancher), dans une ville de tours et de quais.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/choisy-le-roi.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94022', 'Choisy-le-Roi')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un ver au plafond de la cuisine, un papillon gris à hauteur des yeux, un tapis rongé au ras du sol : à Choisy-le-Roi, la hauteur à laquelle vous voyez l’insecte en dit long sur la mite que vous hébergez. Envoyez-nous la photo, nous vous donnons son nom, le prix et l’endroit où regarder.',
  societe: {
    titre: 'Mites à Choisy-le-Roi (94600) : notre société de désinsectisation cherche du sol au plafond',
    paras: [
      'Trois étages d’une même pièce, trois indices. **Au plafond**, une petite chenille qui rampe est une larve de **mite alimentaire** : elle a fini de manger et cherche un angle pour son cocon. **Au milieu**, dans le placard, se trouve le paquet qui l’a nourrie. **Au sol**, sous un tapis ou derrière un fauteuil, travaille l’autre espèce, la **mite des vêtements**, qui préfère l’ombre et la laine. Notre **société de désinsectisation** inspecte ces trois niveaux avant de proposer un traitement.',
      'Ce réflexe convient bien à une ville qui se lit elle aussi en hauteur. Choisy-le-Roi réunit **45 946 habitants** sur **5,42 km²** (Insee) et, d’après Wikipédia, les trois tours de sa **dalle** atteignent 88, 81 et 68 mètres. À leurs pieds, des quais, des pavillons, des résidences. Selon l’adresse, la réserve oubliée est un cellier de couloir, une cave ou un cabanon, et l’on ne trouve rien en regardant partout de la même façon.',
      'Nos techniciens titulaires du **Certibiocide** partent de **Saint-Maurice** et se déplacent sur les deux rives de la Seine, 7 jours sur 7. Ils savent aussi vous dire quand ce n’est pas une mite : une larve velue dans un lainage oriente vers les [anthrènes à Choisy-le-Roi](/anthrenes/choisy-le-roi), une bête brune qui détale sous l’évier vers les [cafards à Choisy-le-Roi](/cafards/choisy-le-roi).',
    ],
  },
  chiffres: [
    { valeur: '5,42 km²', texte: 'pour 45 946 Choisyens, soit 8 475 habitants au km² : des logements empilés au centre, posés dans un jardin dès que l’on s’en éloigne.', source: GEO },
    { valeur: '88 mètres', texte: 'pour la plus haute des trois tours de la dalle, la tour de l’Église : une cuisine y reste chauffée comme ailleurs, et la mite alimentaire s’en contente.', source: wiki('Choisy-le-Roi', 'tours de la dalle, logement') },
    { valeur: '12 à 14 mm', texte: 'pour la larve de la mite alimentaire, blanc sale à rosée. C’est elle, et non un asticot, que l’on voit traverser le plafond.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements, déposés sur ce que ses larves pourront manger : laine, plumes, fourrure, soie.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'De la dalle aux Gondoles : à quel niveau les mites se logent-elles à Choisy ?',
    intro: 'Avec Paris, Choisy est la seule commune de la petite couronne posée sur les deux rives de la Seine (Wikipédia). D’un bord à l’autre, le logement change, et avec lui la réserve que l’on oublie. Voici par où nous commencerions dans cinq secteurs.',
    zones: [
      {
        nom: 'La dalle et les immeubles du centre',
        texte: 'Dans un appartement en étage, tout tient dans peu de placards : provisions sous le plan de travail, valises et couvertures dans l’entrée. Nous regardons d’abord **en haut** : dessus des meubles de cuisine, angle du mur et du plafond, coffrage. Les cocons de la **mite alimentaire** y sont plus faciles à voir que dans un paquet. Leur position indique ensuite vers quel placard redescendre. Dans la chambre, le contrôle se fait à l’inverse, plinthes et moquette en premier.',
        photo: photoVille('choisy-le-roi', 'square-saint-louis.jpg', 'Les bacs de graminées du square Saint-Louis au pied des immeubles de Choisy-le-Roi', 'Le **square Saint-Louis** et ses immeubles : en appartement, l’angle du plafond de la cuisine est le premier endroit à examiner.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Saint_Louis_-_Choisy-le-Roi_(FR94)_-_2022-04-07_-_1.jpg'),
      },
      {
        nom: 'La gare du RER C et les commerces',
        texte: 'Près d’une gare, un même immeuble peut réunir une boutique au rez-de-chaussée et des logements au-dessus. Si un sac de farine ou de riz est touché dans une réserve, le papillon adulte a des ailes : il peut gagner la cage d’escalier. Quand des habitants d’un premier niveau voient des mites sans rien trouver chez eux, nous proposons d’examiner **la réserve et l’appartement au cours de la même visite**, avec l’accord de chacun, au lieu de traiter deux fois la mauvaise porte.',
        photo: photoVille('choisy-le-roi', 'gare-rer-c.jpg', 'La gare RER C de Choisy-le-Roi', 'La **gare de Choisy-le-Roi** : entre réserve de commerce et logement du dessus, une mite alimentaire n’a qu’un escalier à franchir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Choisy_Roi_1.jpg'),
      },
      {
        nom: 'Le secteur Barbusse',
        texte: 'Au nord de l’avenue Jean-Jaurès, ce quartier d’habitat collectif demande de raisonner **par palier**. Une cuisine impeccable peut accueillir les papillons d’une autre, et l’occupant s’épuise à nettoyer des étagères qui n’ont jamais nourri une larve. Nous cherchons donc la preuve du foyer : fils de soie, grains agglomérés, mues. Si elle manque chez vous, notre compte rendu l’écrit noir sur blanc, et il peut être remis au bailleur pour ouvrir la question des logements voisins.',
        photo: photoVille('choisy-le-roi', 'square-salvador-allende-barbusse.jpg', 'Le square Salvador-Allende dans le quartier Barbusse à Choisy-le-Roi', 'Le **square Salvador-Allende**, à Barbusse : avant de traiter une cuisine contre les mites, on vérifie qu’elle est bien le point de départ.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Salvador_Allende_-_Choisy-le-Roi_(FR94)_-_2022-04-07_-_1.jpg'),
      },
      {
        nom: 'Le quartier des Gondoles et les quais',
        texte: 'Autour du **parc des Gondoles** et de sa **ferme pédagogique**, notre première question porte sur les animaux : gardez-vous des graines pour oiseaux ou des croquettes dans un cellier, un garage ou un cabanon ? L’université du Kentucky classe les **graines pour oiseaux** et la nourriture sèche des animaux parmi les denrées attaquées. Au ras du sol, un sac entamé dont le bord est replié ne retient pas une larve. Nous le soulevons, nous l’ouvrons, puis nous remontons vers la cuisine.',
        photo: photoVille('choisy-le-roi', 'ferme-pedagogique-gondoles.jpg', 'La grange en bois et l’enclos d’un cheval blanc à la ferme pédagogique des Gondoles', 'La **ferme pédagogique des Gondoles** : chez soi aussi, l’aliment des animaux est une réserve à surveiller contre les mites.', '1quidam', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ferme_du_parc_des_Gondoles_de_Choisy-le-Roi.JPG'),
      },
      {
        nom: 'Les rues pavillonnaires, côté Thiais et Orly',
        texte: 'Une maison ajoute deux niveaux à inspecter : **sous le toit** et **sous les pieds**. En haut, un nid d’oiseau abandonné offre des plumes aux larves de la mite des vêtements. En bas, une cave ou un sous-sol peut abriter un tapis roulé. Entre les deux, la penderie où l’on découvre les trous n’est peut-être que l’étape finale. Nous demandons donc l’accès à toute la hauteur de la maison, y compris aux combles s’ils sont praticables, avant de choisir le traitement.',
        photo: photoVille('choisy-le-roi', 'pavillons-rue-des-paquerettes.jpg', 'Les pavillons à toits de tuiles de la rue des Pâquerettes à Choisy-le-Roi', 'La **rue des Pâquerettes** : dans un pavillon, la source des mites peut se trouver deux niveaux au-dessus ou au-dessous de la penderie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_P%C3%A2querettes_-_Choisy-le-Roi_(FR94)_-_2022-04-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Plafond, étagère, penderie, tapis : reconnaître vos mites choisyennes en quatre images',
    intro: 'Pour chaque photo, nous précisons à quel endroit de la pièce l’insecte se laisse voir. Comparez avec ce que vous avez sous les yeux, puis faites-nous confirmer l’espèce par une photo : l’avis est gratuit.',
    items: [
      {
        nom: 'À hauteur d’étagère : la pyrale des fruits secs',
        texte: 'Posée sur une porte de placard, elle semble porter une cape : la moitié avant des ailes est **gris clair**, le reste tire sur le **cuivre**. C’est l’adulte de la mite alimentaire. Il ne s’attaque pas lui-même à vos réserves, mais une femelle peut laisser derrière elle **100 à 300 œufs**, qui mettent de deux jours à deux semaines pour éclore.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : deux teintes nettes sur l’aile, le signe à chercher sur les portes de vos placards.' },
      },
      {
        nom: 'Tombée au fond du placard : l’adulte mort',
        texte: 'Desséchée, abîmée, elle garde pourtant la **ligne de partage** entre la zone claire et la zone foncée. Une mite morte dans un tiroir n’est pas la fin de l’histoire, elle prouve seulement qu’un cycle s’est achevé tout près. Regardez alors au-dessus : la larve, avant de devenir papillon, a grimpé vers le plafond ou s’est glissée dans un angle.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** vue de près : la limite entre les deux couleurs reste lisible, même sur un insecte abîmé.' },
      },
      {
        nom: 'Dans l’ombre de la penderie : la teigne dorée',
        texte: 'Pas de dessin sur les ailes, une couleur de **paille dorée**, un corps de **7 à 10 mm** : voici la mite des vêtements. Allumez la lumière et elle file entre deux manteaux au lieu de tourner autour de l’ampoule. L’adulte est incapable de se nourrir. S’il est là, c’est que des larves ont déjà mangé, quelque part dans la pièce, pour lui donner naissance.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : unie, dorée, discrète. Elle fuit la lampe que la mite de cuisine tolère.' },
      },
      {
        nom: 'Au ras du sol ou au creux d’un col : le lainage attaqué',
        texte: 'Fibres coupées, trous aux contours flous, **fourreaux de soie** collés au tissu, grains minuscules qui ont pris la **teinte du vêtement** : les larves sont passées. Contrôlez les revers, les cols et les coutures, puis le bord des tapis glissés sous un meuble. Si vous trouvez des peaux poilues et aucune soie, le coupable est plutôt un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine rongé** : regardez les grains sombres autour des fibres coupées, ils trahissent les larves.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un placard bien nettoyé ne suffit pas à Choisy-le-Roi',
    paras: [
      'Parce que la larve **ne reste pas où elle mange**. Une fois rassasiée, celle de la mite alimentaire quitte le paquet et s’élève jusqu’à la jonction du mur et du plafond pour y filer son cocon (Wikipédia). On jette la farine, on lave la planche, et quelques jours après un papillon sort de là-haut. Le ménage était bon, mais il s’est arrêté un peu trop bas. Dans une cuisine équipée jusqu’au plafond, il faut passer l’aspirateur dans ces joints-là aussi.',
      'Parce que la **température** compte plus que la saison. Le papillon de la mite alimentaire n’apparaît qu’autour de **20 °C** : une cuisine chauffée lui offre ce confort en décembre comme en juin. Les larves de la mite des vêtements, elles, se plaisent davantage vers **28 °C**. Un placard adossé à une colonne chaude ou une armoire proche d’un radiateur méritent donc un contrôle à part, quel que soit le mois.',
      'Parce que la réserve en cause peut se trouver **à un autre niveau**. Si vous disposez d’une cave dans votre résidence, d’un box ou d’un abri de jardin, faites-en la liste avant notre venue : tapis, cartons de vêtements, paniers décorés d’épis, sacs pour animaux. Un vieux tapis au sous-sol fait partie des sources citées par l’université du Kentucky, tout comme l’écharpe ou le chapeau que l’on ne cherche plus.',
      'Enfin parce que le **temps** travaille pour l’insecte. Une génération de mites alimentaires peut se boucler en **25 jours** ; à l’opposé, la mite des vêtements peut prendre jusqu’à deux ans. Dans le premier cas, un paquet manqué repeuple vite la pièce. Dans le second, le calme de quelques mois ne prouve rien. Notre traitement tient compte de ces deux rythmes, et la surveillance qui suit n’a pas la même durée pour une cuisine et pour une penderie.',
    ],
  },
  intervention: {
    titre: 'Notre traitement anti-mites à Choisy-le-Roi (94600), étage par étage',
    etapes: [
      { t: 'Vous photographiez, nous chiffrons', x: 'Papillon, chenille, tissu ou paquet : une image envoyée sur WhatsApp suffit pour reconnaître l’espèce. Pour **une pièce**, cuisine ou penderie, le traitement commence **dès 120 € TTC** ; un logement complet ou un local professionnel fait l’objet d’un devis gratuit ([tarifs contre les mites](/tarifs/mites)).' },
      { t: 'Nous partons de l’indice le plus haut', x: 'En cuisine, le technicien commence par le plafond et descend : corniche, dessus des meubles, étagères, tiroirs, plinthes. Côté textiles, il fait le chemin inverse, du dessous des tapis jusqu’à la tablette du haut. Le foyer se trouve là où les indices se resserrent.' },
      { t: 'Nous traitons sur toute la hauteur', x: 'Cocons, œufs et larves partent d’abord à l’**aspiration**. La **vapeur sèche** traite les joints, les étagères et les tapis qui l’acceptent, le **froid** prend en charge les textiles fragiles. Si des fentes restent actives, un **insecticide ciblé** y est appliqué, à l’écart de la nourriture, des habits et de la literie.' },
      { t: 'Nous vérifions que rien ne remonte', x: 'Un **piège à phéromones** reste en place pour suivre les mâles ; il informe, il ne soigne pas. Vous gardez une liste écrite des points à surveiller, l’attestation si votre bailleur l’attend, et une **garantie d’un an** avec nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Choisy-le-Roi (94600) : cinq cas types, du plancher au plafond',
    cas: [
      { t: 'Au plafond : des chenilles que l’on écrase chaque soir', x: 'Imaginons une cuisine où deux ou trois vers apparaissent au plafond après le dîner. Les écraser ne coupe pas la source. Nous suivons la trajectoire vers le bas, ouvrons les denrées du placard le plus proche, puis aspirons les angles et traitons les joints où d’autres cocons attendent.' },
      { t: 'Sur l’étagère du haut : le panier de fleurs séchées', x: 'Situation type : les provisions sont saines, mais un bouquet d’épis décore le dessus d’un meuble. Ce sont des grains comme les autres pour une larve. Il est ensaché et sorti, l’étagère reçoit la vapeur sèche, et la cuisine retrouve le calme sans que l’on ait vidé tous les bocaux.' },
      { t: 'Au milieu : la penderie où un seul manteau est troué', x: 'On pourrait jeter le manteau et refermer. Dans un tel cas, nous examinons ses voisins, puis le fond de l’armoire et le tapis devant elle. Les vêtements partent au nettoyage à sec ou au lavage à chaud selon l’étiquette, pendant que le meuble et les plinthes sont traités.' },
      { t: 'Au ras du sol : le tapis coincé sous le lit', x: 'La partie visible est intacte, la bande cachée ne l’est plus. Cas type d’une larve qui recherche le noir et la tranquillité. Le tapis est aspiré sur ses deux faces, y compris la bordure, puis passé à la vapeur ou au froid selon sa fibre et sa teinture.' },
      { t: 'Sous le niveau du sol : le carton de laine à la cave', x: 'Supposons des pelotes et des couvertures descendues pour gagner de la place. La penderie est traitée, les trous reprennent. Tant que ce carton existe, le traitement de la chambre ne tient pas : nous le faisons remonter dans un sac fermé, trions son contenu et contrôlons l’emplacement.' },
    ],
  },
  quiPaie: {
    titre: 'Mites dans une tour, une résidence ou un pavillon de Choisy : à qui adresser la facture ?',
    paras: [
      'Dans une maison dont vous êtes propriétaire, la question ne se pose pas. En location, tout part de l’**origine** : un paquet acheté la semaine dernière, un pull rangé sans lavage relèvent de l’usage du logement, et le traitement revient en principe à celui qui l’occupe.',
      'Si les insectes vous attendaient à la **remise des clés**, la réponse n’est plus la même. L’article 6 de la loi du 6 juillet 1989 exige un logement exempt d’infestation d’espèces nuisibles et parasites, et la définition du logement décent va dans le même sens (service-public.fr). Prenez des photos datées, adressez un courrier au bailleur, et demandez-nous une attestation qui décrit les traces relevées.',
      'Quand le foyer se trouve dans un **local commun**, c’est au syndic ou au bailleur d’agir. La désinsectisation de ces parties partagées fait partie des dépenses qui peuvent ensuite être récupérées dans les charges. Avant d’en arriver au désaccord, lisez notre article [location, copropriété et nuisibles : la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie) : il reprend les textes et la marche à suivre.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour un traitement anti-mites à Choisy-le-Roi ?', a: 'Le prix part de **120 € TTC pour une pièce**, qu’il s’agisse de la cuisine ou de la penderie. Au-delà, pour un pavillon entier, un logement complet ou une boutique, nous établissons un devis sans frais après vos photos. Le détail figure sur la page [prix mites](/tarifs/mites).' },
    { q: 'Je vis en hauteur dans une tour de la dalle : comment des mites ont-elles pu monter jusque-là ?', a: 'Elles n’ont pas eu à grimper la façade. L’explication la plus simple tient dans l’ascenseur : elles sont arrivées avec un sac de courses, sous forme d’œufs ou de larves invisibles à l’achat. Un papillon venu d’un logement voisin par le couloir est la seconde piste. L’altitude ne protège donc pas.' },
    { q: 'Je loue un box de résidence à Choisy : que ne faut-il pas y laisser ?', a: 'Tout ce qui est animal ou céréalier : tapis de laine, manteaux, plumes, croquettes, graines. Si vous devez vraiment y garder un textile, lavez-le, séchez-le et enfermez-le dans une housse étanche. Nous pouvons ajouter le box à l’inspection si vous le signalez au moment du devis.' },
    { q: 'J’ai des poules et des graines aux Gondoles : les mites de ma cuisine viennent-elles de là ?', a: 'La piste est sérieuse, car les graines font partie des aliments recherchés par la mite alimentaire. Ouvrez les sacs à la lumière et cherchez des grains collés entre eux. Un petit sachet suspect peut passer quatre jours au congélateur à **−18 °C** ; un gros sac atteint doit quitter le logement.' },
    { q: 'Le voisinage de la Seine attire-t-il les mites à Choisy-le-Roi ?', a: 'Nous n’avons aucune donnée qui le montre. Ces insectes dépendent de la nourriture, de la chaleur et du calme, pas du fleuve. Des petits papillons vus le soir sur une fenêtre côté quai ne sont pas forcément des mites : photographiez-en un posé, ailes fermées, et nous trancherons.' },
    { q: 'Un locataire de Barbusse peut-il demander au bailleur de contrôler les logements voisins ?', a: 'Il peut le demander par écrit, avec des arguments. Un compte rendu qui constate l’absence de foyer chez lui et la présence régulière de papillons donne du poids à la demande. C’est ensuite au bailleur d’organiser l’accès aux autres logements et aux locaux communs.' },
    { q: 'Mon pavillon a des combles : pourquoi voulez-vous y monter pour un pull troué ?', a: 'Un ancien nid d’oiseau contient des plumes, et les plumes nourrissent les larves de la mite des vêtements. On peut donc traiter une armoire et laisser la source au-dessus de la chambre. Si les combles sont inaccessibles, nous le notons et nous cherchons d’autres indices au plafond de la pièce.' },
    { q: 'Je tiens un commerce alimentaire près de la gare : pouvez-vous intervenir quand il est fermé ?', a: 'Oui. Nous travaillons en soirée et le week-end sans supplément. Prévoyez l’accès à la réserve et une liste des livraisons récentes : elle aide à repérer le lot en cause. Le devis précise les zones traitées et le document remis pour vos contrôles d’hygiène.' },
    { q: 'Ces vers blancs au plafond, sont-ils dangereux ?', a: 'Non, ils ne piquent pas et on ne leur connaît pas de rôle dans la transmission de maladies. Ce sont des larves de mite alimentaire en route vers leur cocon. Aspirez-les, puis cherchez le paquet infesté juste en dessous : plus vous en comptez, plus l’installation est ancienne.' },
    { q: 'Où pondent les mites alimentaires ?', a: 'Au plus près de ce que les larves mangeront : farine, semoule, céréales, fruits secs, chocolat, épices, pâtes, légumes secs. Les farines grossières ont leur préférence. Un sachet entrouvert sur l’étagère convient, un bocal à joint fermé les arrête.' },
    { q: 'Peut-on garder les aliments du placard touché ?', a: 'Ceux qui étaient en bocal hermétique ou en conserve, oui. Pour le reste, on ouvre et on regarde : fils, grumeaux, mues ou larve signent la fin du paquet. En cas d’hésitation sur un produit cher, mettez-le à part dans un récipient fermé et montrez-le au technicien.' },
    { q: 'Comment distinguer une mite d’un simple papillon de nuit ?', a: 'Par les ailes et par l’endroit. Une mite alimentaire est claire puis cuivrée et reste près des denrées ; une mite des vêtements est dorée, minuscule, et se sauve dans le noir. Notre comparatif [mite alimentaire ou mite textile](/blog/mites-alimentaires-ou-mites-des-vetements-difference) montre les détails.' },
    { q: 'Les larves mangent-elles un pull en laine que je porte chaque semaine ?', a: 'Cela arrive peu : un vêtement porté régulièrement est rarement atteint. Le danger concerne celui qui dort dans un coin, surtout s’il garde des traces de transpiration. Lavez avant de ranger, même pour quelques semaines.' },
    { q: 'Que faire d’un tapis de famille attaqué par les mites ?', a: 'Ne le roulez pas pour le mettre de côté. Aspirez les deux faces, puis montrez-nous l’envers et les bords. Selon la fibre, la vapeur sèche ou le froid peuvent le sauver. Si la trame est trop rongée, nous vous le disons avant d’engager des frais.' },
    { q: 'Combien de temps laisser un lainage au congélateur ?', a: 'Comptez au moins **deux semaines entre −18 et −20 °C**, dans un emballage bien fermé, comme le recommande English Heritage pour des textiles de collection. Les quatre jours cités pour les graines concernent un petit sac d’aliments, pas un manteau.' },
    { q: 'Un placard en cèdre protège-t-il mes lainages ?', a: 'L’université du Kentucky juge cette protection rarement efficace. L’odeur rassure, mais une larve déjà installée continue de manger. Le lavage, une housse fermée et un contrôle de la penderie apportent davantage, et une infestation déclarée demande un vrai traitement.' },
    { q: 'Allez-vous pulvériser un produit dans mes placards de cuisine ?', a: 'Pas sur les étagères qui reçoivent vos aliments. L’aspiration et la vapeur sèche suffisent dans une partie des cas. L’insecticide professionnel n’intervient qu’en appoint, dans une fente ou derrière un meuble, denrées sorties, avec un délai de retour que le technicien vous indique.' },
    { q: 'Après votre passage, combien de temps verrai-je encore des papillons ?', a: 'Quelques-uns peuvent naître de cocons restés dans un angle. Leur nombre doit décroître au fil des semaines. Si le piège se remplit au lieu de se vider, ou si une larve neuve apparaît, prévenez-nous : la garantie d’un an sert exactement à cela.' },
    { q: 'Traitez-vous aussi les mites dans les communes qui touchent Choisy-le-Roi ?', a: 'Oui, notamment à [Thiais](/mites/thiais), [Orly](/mites/orly), [Vitry-sur-Seine](/mites/vitry-sur-seine), [Alfortville](/mites/alfortville), [Créteil](/mites/creteil), [Valenton](/mites/valenton) et [Villeneuve-Saint-Georges](/mites/villeneuve-saint-georges). La méthode générale est présentée sur [notre page service mites](/services/mites).' },
    { q: 'Quelles informations donner pour obtenir un prix rapidement ?', a: 'Deux photos (l’insecte, puis la pièce), le type de logement, et la hauteur à laquelle vous voyez les bêtes : plafond, étagère ou sol. Ajoutez la présence d’une cave ou d’un grenier. Envoyez le tout au **07 68 07 72 19**, le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Choisy-le-Roi', 'Seine, tours de la dalle, Barbusse, Gondoles'),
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
      titre: 'Se débarrasser des mites à Choisy-le-Roi (94600) : 7 points à lire en une minute',
      points: [
        '**Au plafond** : larves de mite alimentaire ; le foyer est plus bas, dans une denrée sèche.',
        '**Au sol et dans le noir** : larves de mite des vêtements, sous un tapis ou au fond d’une penderie.',
        '**À partir de 120 € TTC la pièce**, devis gratuit pour un logement complet ou un commerce ([voir les prix](/tarifs/mites)).',
        '**Écraser les papillons** soulage, mais laisse les larves au travail.',
        '**Cave, box, combles, cabanon** : tout niveau supplémentaire doit être contrôlé.',
        '**Techniciens Certibiocide**, avec ou sans insecticide selon le support.',
        '**Urgence** prise en charge 7j/7, au même prix le soir et le dimanche, garantie 1 an.',
      ],
    },
    barometre: 'Nos chiffres viennent de l’Insee, d’universités et d’encyclopédies, avec un lien vers chaque source en fin de page. Vous voulez creuser ? Deux lectures : [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) et [les mites textiles, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Votre insecte ne ressemble à aucune des photos ? Passez par [l’outil d’identification](/identifier-nuisible) : vous choisissez la pièce et l’aspect de la bête, il vous propose les candidats possibles.',
    methodes: {
      titre: 'Une technique pour chaque niveau : l’élimination des mites en pratique',
      intro: 'Un joint de plafond, une étagère et un tapis n’acceptent pas le même traitement. Le technicien combine donc plusieurs moyens au cours du même passage et vous explique à quoi sert chacun.',
      items: [
        { t: 'En haut, l’aspiration', x: 'Un embout étroit suit la jonction entre mur et plafond, les corniches et le dessus des meubles. Il décroche les cocons que l’éponge étale. C’est aussi le premier geste sur une bordure de tapis ou dans une charnière.' },
        { t: 'Au milieu, la vapeur sèche', x: 'Elle traite sans produit les étagères, les fentes et certains tissus. Le technicien teste une zone cachée avant de l’utiliser sur une teinture fragile. Son action s’arrête quand la surface refroidit : il faut donc couvrir tout le foyer.' },
        { t: 'Pour la penderie, le froid', x: 'Soie, fourrure et lainages délicats passent dans un sac étanche, à une température comprise entre −18 et −20 °C, pendant deux semaines au minimum. Nous vous indiquons quels vêtements relèvent plutôt du nettoyage à sec.' },
        { t: 'Dans les fentes, l’insecticide ciblé', x: 'Un joint de plinthe, l’arrière d’un meuble fixé au mur : ces endroits que ni l’aspirateur ni la vapeur n’atteignent peuvent recevoir un produit professionnel. L’application est localisée, jamais étendue aux habits ni aux provisions.' },
        { t: 'En veille, le piège à phéromones', x: 'Il est propre à une espèce et n’attire que les mâles. Nous nous en servons comme d’un compteur : une courbe qui baisse confirme le résultat, une courbe plate nous fait revenir sur la recherche.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir notre société de désinsectisation à Choisy : six engagements vérifiables',
      items: [
        { t: 'Une inspection en trois dimensions', x: 'Plafond, meubles, sols, et tout ce qui se trouve au-dessus ou au-dessous du logement quand vous y avez accès.' },
        { t: 'Le nom de l’insecte avant tout', x: 'Aucun traitement n’est engagé sur une supposition : une photo ou un fragment suffit à différencier les deux mites et l’anthrène.' },
        { t: 'Un tarif de départ affiché', x: 'Dès 120 € TTC la pièce, sans majoration le soir ni le week-end. Les cas plus étendus reçoivent un devis écrit.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’usage des produits professionnels. Nos techniciens le détiennent et vous en expliquent les consignes.' },
        { t: 'Des voisins qui n’en savent rien', x: 'Demandez un véhicule banalisé à la réservation si vous préférez une visite sans signe extérieur.' },
        { t: 'Une trace écrite', x: 'L’attestation décrit l’espèce, les pièces et le traitement. Elle sert auprès d’un bailleur, d’un syndic ou lors d’un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Mites à Choisy-le-Roi : que faire, et que laisser, avant l’arrivée du technicien',
      faire: [
        'Repérer **la hauteur** des insectes et la noter : plafond, placard ou sol.',
        'Ouvrir une par une les denrées sèches, **au-dessus d’un plateau clair**.',
        'Fermer les paquets atteints dans un **sac solide** et les sortir du logement.',
        'Mettre les vêtements troués dans une **housse close**, à l’écart des autres.',
        'Dégager l’accès aux **plinthes**, aux dessus de meubles et à la cave.',
      ],
      eviter: [
        'Lessiver le plafond **avant d’avoir pris une photo** des larves.',
        'Pulvériser un **insecticide du commerce** sur des étagères à provisions.',
        'Traîner un tapis rongé **d’une pièce à l’autre** sans l’emballer.',
        'Remplir de nouveau les placards **le soir même du tri**.',
        'Ressortir d’anciennes boules au **paradichlorobenzène**, interdit comme biocide depuis 2008.',
      ],
      note: 'La larve trouvée est couverte de poils et ne file pas de soie ? Notre article sur [l’anthrène et son traitement](/blog/anthrenes-origine-traitement) vous aidera à la distinguer d’une mite.',
    },
    tarifsIntro: 'Nombre de pièces, nombre de niveaux à inspecter, textiles à préserver : ces trois éléments font le prix d’un traitement contre les mites à Choisy-le-Roi. Vous le recevez avant tout déplacement, sur simple envoi de photos.',
    garantie: {
      titre: 'Un an de garantie contre les mites à Choisy : ce que vous pouvez en attendre',
      paras: [
        'Le traitement terminé, votre rôle est d’observer. Relevez le piège une fois par semaine et regardez la jonction du plafond : un papillon isolé peut provenir d’un cocon ancien, plusieurs larves neuves sont un vrai signal. Transmettez-nous la photo, nous vous dirons s’il faut attendre ou agir.',
        'Pendant les douze mois couverts, nous programmons un nouveau passage si besoin et nous reprenons la recherche à zéro, sans nous limiter à la pièce déjà traitée. En contrepartie, les provisions doivent rester en récipients fermés et les lainages être lavés avant de retourner au placard.',
      ],
    },
    pros: {
      titre: 'Commerces, écoles et bureaux de Choisy-le-Roi : protéger ses réserves des mites',
      intro: 'Dans un local professionnel, les niveaux s’appellent rayon, palette et sous-sol. La logique reste la même : remonter jusqu’au lot fautif. Toutes nos prestations sont décrites sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Restauration et boulangerie', x: 'Sacs de farine au sol, graines en hauteur, chocolat près d’un four : nous contrôlons chaque emplacement. Le règlement européen n° 852/2004 demande aux exploitants de tenir les nuisibles à l’écart des denrées, et notre compte rendu alimente votre dossier.' },
        { t: 'Alimentation générale et animalerie', x: 'Riz, légumes secs, croquettes et graines arrivent en volume. Nous vous aidons à isoler le lot douteux, puis nous traitons les fentes des rayonnages en dehors de l’ouverture.' },
        { t: 'Cantines et réserves collectives', x: 'Une denrée oubliée pendant une fermeture peut suffire à lancer un cycle. Un contrôle avant la reprise, avec pose de pièges, permet de repartir sur une réserve saine.' },
        { t: 'Costumes, moquettes et textiles', x: 'Salle de spectacle, association ou bureau : les stocks de laine et de feutre se contrôlent au calme, housse par housse. Le devis dépend du volume et de la fragilité des pièces.' },
      ],
    },
    prevention: {
      titre: 'Cinq gestes pour que les mites ne remontent pas chez vous à Choisy',
      items: [
        { t: 'Surveiller la ligne du plafond', x: 'Un coup d’œil au-dessus des meubles de cuisine révèle une larve ou un cocon avant que les papillons ne se multiplient.' },
        { t: 'Transvaser les sachets entamés', x: 'Farine, semoule, noix et thé vont dans un bocal qui ferme vraiment. Le carton et le sachet plié laissent passer les jeunes larves.' },
        { t: 'Donner un tour de rôle aux provisions', x: 'Finissez l’ancien paquet avant d’entamer le suivant, et n’achetez pas plus que ce que vous consommerez.' },
        { t: 'Nettoyer les lainages avant la pause', x: 'Lavage à chaud si l’étiquette l’autorise, sèche-linge ou nettoyage à sec sinon. On range ensuite en housse fermée.' },
        { t: 'Vider les niveaux oubliés', x: 'Cave, box et combles : une visite pour retirer tapis, plumes, feutre et cartons de laine évite qu’une réserve se transforme en foyer.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Choisy-le-Roi (94600) : joindre un technicien 7 jours sur 7',
      paras: [
        'Vous découvrez des larves dans l’alimentation d’un tout-petit, dans une réserve qui doit ouvrir le lendemain ou dans la housse d’un vêtement de cérémonie ? Dites-le dès les premiers mots : une **urgence** se traite par des consignes immédiates, puis par un rendez-vous, y compris le dimanche et sans majoration.',
        'Un seul numéro, le **07 68 07 72 19**, par téléphone ou WhatsApp. Votre **exterminateur** à Choisy-le-Roi vous indique quoi enfermer, quoi photographier et quoi laisser en place, puis confirme le prix du traitement avant de quitter Saint-Maurice.',
      ],
    },
    mairieNote: 'La **mairie de Choisy-le-Roi** n’a pas à traiter les mites d’un appartement ou d’un pavillon privé : adressez-vous à votre **bailleur**, à votre **syndic** ou directement à nous. Le service communal d’hygiène peut en revanche être saisi si un logement insalubre entretient les insectes de tout un immeuble.',
  },
}

export default fiche
