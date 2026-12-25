// Mites à Deuil-la-Barre (25/12/2026). Angle : trace ancienne ou infestation active ? Du château de la Chevrette, démoli en 1786, il reste une grille et une conciergerie : des traces peuvent survivre longtemps à ce qui les a laissées. On apprend à dater les indices avant de traiter.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/deuil-la-barre.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95197', 'Deuil-la-Barre')
const INSEE = { label: 'Insee, comparateur de territoires, Deuil-la-Barre (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95197' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le château de la Chevrette n’existe plus depuis 1786, mais sa grille est toujours là. Les mites laissent, elles aussi, des vestiges : un trou, un cocon vide, une aile dans un luminaire. Sont-elles encore chez vous ? À Deuil-la-Barre, nous commençons par distinguer l’ancien du vivant, et nous ne traitons que ce qui doit l’être.',
  societe: {
    titre: 'Société de désinsectisation à Deuil-la-Barre (95170) : vieille trace ou mites bien vivantes ?',
    paras: [
      'On découvre un trou dans une veste et l’on imagine une armoire pleine de **mites**. C’est possible. Il se peut aussi que la larve responsable soit partie depuis deux ans, et que la veste n’ait simplement pas été portée entre-temps. À l’opposé, une cuisine où l’on ne voit qu’un seul papillon peut cacher un paquet grouillant. L’œil se trompe dans les deux sens, et traiter sur une impression coûte cher.',
      'Notre **société de désinsectisation** procède donc comme devant un domaine disparu : on relève les vestiges, on les date, on cherche ce qui tient encore debout. La **mite alimentaire** se juge à ses larves et à ses fils frais dans les denrées. La **mite des vêtements** se juge à ses étuis de soie occupés et aux dégâts qui progressent. Si rien ne vit, nous vous le disons. Si l’infestation est active, le traitement est proposé dans la foulée.',
      'Entre Montmorency et Épinay-sur-Seine, la commune loge **23 099 habitants** sur **3,75 km²** (Insee). Nos techniciens **Certibiocide** y accèdent depuis **Saint-Maurice** par l’A86 et l’A1, tous les jours de l’année. Des crottes sèches le long d’une plinthe posent la même question de l’ancien et du récent, mais pour un autre animal : voyez [dératisation à Deuil-la-Barre](/deratisation/deuil-la-barre). Des taches et des piqûres au lit renvoient aux [punaises de lit à Deuil-la-Barre](/punaises-de-lit/deuil-la-barre).',
    ],
  },
  chiffres: [
    { valeur: '50,7 %', texte: 'des ménages occupent leur logement depuis au moins dix ans (Insee, 2023). Une trace trouvée au fond d’un placard peut donc dater d’un autre âge, sans que personne ne s’en souvienne.', source: INSEE },
    { valeur: '26,7 %', texte: 'des résidences principales remontent aux années 1946 à 1970. Leurs cuisines ont pu connaître plusieurs infestations, et en garder les restes derrière les meubles.', source: INSEE },
    { valeur: '30 à 300 jours', texte: 'c’est l’amplitude du cycle de la mite alimentaire : quelques semaines sans papillon ne prouvent pas que tout est terminé.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'environ au plus : une larve de mite des vêtements encore en vie est petite, crème, et abritée dans son étui de soie.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Deuil-la-Barre : cinq lieux, cinq façons de dater les traces',
    intro: 'Selon l’âge du logement et son histoire récente, les indices n’ont pas la même valeur. Voici ce que nous regardons, du bourg ancien aux ensembles proches du parc.',
    zones: [
      {
        nom: 'Le bourg ancien, des murs qui gardent tout',
        texte: 'Volets verts, encadrements de brique, toits de tuiles : les **maisons du bourg** ont vu passer des générations d’occupants et de réserves. Une fente de plancher peut contenir de vieux débris de laine et des dépouilles qui n’intéressent plus personne. Notre première tâche est de tout aspirer. Une surface remise à neuf devient un témoin fiable : si de la **soie** ou des crottes y réapparaissent, l’insecte est là, aujourd’hui.',
        photo: photoVille('deuil-la-barre', 'maisons-bourg.jpg', 'Rangée de maisons anciennes à encadrements de brique et volets verts, à Deuil-la-Barre', 'Les **maisons du bourg** : derrière une vieille armoire, des étuis de mites vides peuvent être plus âgés que le dernier emménagement.', 'Tournevoile', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Deuil_-_Maison_02.jpg'),
      },
      {
        nom: 'La rue Haute, des façades qui se tiennent',
        texte: 'Dans la **rue Haute**, les maisons s’appuient les unes sur les autres. Un papillon de cuisine peut entrer par une fenêtre voisine et laisser croire à un foyer sous votre toit. Le test est simple : y a-t-il des **larves** ou des fils dans vos paquets ? Si la réponse est non partout, vous avez reçu une visite, pas une installation. Un bocal pour chaque denrée ouverte empêchera la visiteuse de rester.',
        photo: photoVille('deuil-la-barre', 'rue-haute.jpg', 'Façades serrées de la rue Haute à Deuil-la-Barre', 'La **rue Haute** et ses maisons accolées : un papillon isolé peut arriver d’à côté, sans qu’aucune larve ne vive chez vous.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Deuil-la-Barre_-_Rue_Haute.jpg'),
      },
      {
        nom: 'La Barre, les pavillons accolés et leurs combles',
        texte: 'Du côté de **La Barre**, des pavillons de meulière vont par deux. Sous leur toiture, un nid d’oiseau peut être en service, abandonné, ou devenu la réserve de plumes d’une colonie de **mites des vêtements**. Les trois se ressemblent vus d’en bas. Nous montons quand l’accès le permet. Un nid occupé reste en place jusqu’au départ des oiseaux ; un nid vide où vivent des larves peut expliquer des lainages percés à l’étage.',
        photo: photoVille('deuil-la-barre', 'pavillons-jumeaux.jpg', 'Deux pavillons accolés en meulière à chaînages de brique, quartier de La Barre à Deuil-la-Barre', 'Des **pavillons jumeaux** à La Barre : dans les combles, le nid est-il occupé, vide, ou déjà colonisé par des mites des vêtements ?', 'Tournevoile', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Deuil_-_Pavillons_jumeaux.jpg'),
      },
      {
        nom: 'Autour du parc de la Chevrette',
        texte: 'La grille et la **conciergerie** sont tout ce qui subsiste du domaine, entourées aujourd’hui d’un parc et de logements. Dans un appartement que l’on vient de prendre, la question de la date devient décisive. Des cocons secs sous une étagère, une aile collée au néon, cela vient peut-être de l’occupant précédent. Une larve claire qui rampe, elle, prouve que l’infestation est en cours. Photographiez avant le premier ménage : après, plus personne ne pourra dater quoi que ce soit.',
        photo: photoVille('deuil-la-barre', 'platanes-chevrette.jpg', 'Pelouse et grands platanes du parc de la Chevrette, un immeuble au second plan, à Deuil-la-Barre', 'Le **parc de la Chevrette** et l’immeuble voisin : en appartement, l’âge des traces dit si les mites sont à vous ou à l’occupant d’avant.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Chevrette_-_Deuil-la-Barre_(FR95)_-_2024-10-26_-_2.jpg'),
      },
      {
        nom: 'Les Mortefontaines et le marché couvert',
        texte: 'Le quartier des **Mortefontaines** a son marché couvert, le mardi, le jeudi et le samedi matin. Fruits secs, légumineuses, farine au détail : un produit frais du matin peut déjà porter des œufs invisibles. Ici, le doute porte sur l’avenir plutôt que sur le passé. Notez la date d’achat sur le bocal. Si des fils apparaissent quinze jours plus tard, vous savez d’où vient le problème, et combien de paquets sont à contrôler.',
        photo: photoVille('deuil-la-barre', 'conciergerie.jpg', 'Conciergerie en pierre blonde de l’ancien château de la Chevrette, balcons et horloge, à Deuil-la-Barre', 'La **conciergerie de la Chevrette**, repère de Deuil-la-Barre : comme elle, certaines traces de mites survivent longtemps à leur auteur.', 'Tournevoile', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conciergerie_de_la_Chevrette.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Deuil-la-Barre : ce qui bouge, ce qui ne bouge plus',
    intro: 'Une identification utile répond à deux questions : quelle espèce, et vivante ou non ? Chaque image ci-dessous est commentée dans ce sens. Vos propres clichés sont examinés gratuitement sur WhatsApp.',
    items: [
      {
        nom: 'Un papillon posé, bien vivant',
        texte: 'Couleurs franches, ailes jointes, envol au moindre geste : l’infestation est **actuelle**, ou toute proche. Cette pyrale des fruits secs a la base de l’aile **gris pâle** et l’extrémité **cuivrée**. Si c’est une femelle, 100 à 300 œufs peuvent suivre, éclos en deux semaines au plus. Ouvrez les farines, les graines et les fruits secs sans attendre le week-end.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** en vie : ses couleurs sont nettes, du gris clair au cuivre, et elle s’envole si l’on approche.' },
      },
      {
        nom: 'Un papillon desséché',
        texte: 'Un corps sec dans un plafonnier n’a pas de date. Il a pu tomber le mois dernier ou avant votre arrivée. Retirez-le, nettoyez, puis revenez voir. Ce sont les **compagnons** qui tranchent : une larve de 12 à 14 mm, blanchâtre à rosée, ou une farine reprise par la soie signalent que la suite est en cours. Sans eux, vous regardez un souvenir.',
        photo: { ...PH_PLODIA, legende: '**Mite alimentaire morte** : terne et cassante, elle ne dit pas quand elle a vécu, seulement qu’elle a vécu ici.' },
      },
      {
        nom: 'Un papillon doré qui court',
        texte: 'Entre **7 et 10 mm**, doré de partout, il s’éclipse dès que la lumière entre. Le voir en mouvement vaut confirmation : des larves mangent ou vont manger de la laine, de la soie, des plumes ou du feutre. Une absence de papillon, en revanche, ne rassure pas. L’adulte se montre peu, et le cycle de l’insecte peut s’étirer jusqu’à **deux ans**.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : si elle fuit quand vous écartez les cintres, l’armoire est habitée.' },
      },
      {
        nom: 'Un trou : d’hier ou d’avant-hier ?',
        texte: 'Le trou seul n’a pas d’âge. Autour de lui, tout parle : un **étui de soie** habité, des grains de la teinte du tissu qui reviennent après un brossage, une zone rase qui s’étend. Si rien ne change en plusieurs semaines sur une pièce isolée dans un sac, l’affaire est probablement close. Des mues hérissées de poils désignent, elles, un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine rongé** : après nettoyage, l’apparition de nouvelles crottes prouve que des larves sont encore à l’œuvre.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les traces de mites trompent dans un logement deuillois',
    paras: [
      'Parce que l’on **reste** longtemps au même endroit. La moitié des ménages de la commune habitent leur logement depuis dix ans ou plus. Une infestation éteinte de longue date a pu laisser des étuis derrière la commode, que l’on découvre en refaisant la peinture. Avant de s’alarmer, on ouvre l’étui : vide, c’est un vestige ; occupé par une larve crème, c’est une infestation en cours.',
      'Parce que l’on **nettoie** avant d’observer. C’est humain. Mais une étagère lavée efface la seule preuve disponible, et il faut ensuite patienter pour savoir. Prenez une photo d’ensemble, puis une de près, avant de passer l’éponge. Ces deux images nous en apprennent davantage qu’un placard impeccable, et elles serviront si vous devez écrire à un propriétaire.',
      'Parce que la **saison** brouille les pistes. En appartement chauffé, les papillons de cuisine volent toute l’année, autour de vingt degrés et au-delà. Dans un pavillon où l’on baisse le chauffage, ils peuvent se faire rares l’hiver puis reparaître. Ce silence passe pour une guérison. Il s’agit parfois d’une simple pause, pendant laquelle les larves prennent leur temps dans un sac de noix du verger.',
      'Parce que le **trou se voit plus tard** que la larve. Un lainage grignoté au dos d’un col en été ne sera remis qu’à l’automne. Entre les deux, l’insecte a pu achever son développement, pondre dans la pièce voisine ou disparaître. C’est pourquoi un trou isolé ne suffit jamais à définir un traitement : nous contrôlons toujours les lainages qui l’entouraient, puis le tapis et les plinthes.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Deuil-la-Barre (95170) : dater, trouver, traiter, vérifier',
    etapes: [
      { t: 'Dater', x: 'Vos photos et votre récit servent à estimer si l’infestation est active. Quand le doute persiste, nous vous proposons un contrôle simple à faire chez vous avant toute décision. S’il faut intervenir, le prix est annoncé : **dès 120 € TTC** la pièce, devis au-delà ([les tarifs contre les mites](/tarifs/mites)).' },
      { t: 'Trouver', x: 'Le technicien écarte les vestiges et suit ce qui vit : larves, étuis habités, fils apparus depuis le dernier nettoyage. Il ouvre les denrées, retourne les cols, longe les plinthes, contrôle caves et combles. Chaque point vivant est montré, puis noté.' },
      { t: 'Traiter', x: 'Les denrées touchées partent. **Aspiration** des dépouilles comme des cocons occupés, pour repartir d’une surface muette. **Vapeur sèche** sur les supports solides, **froid** pour la laine fine, la soie et la fourrure. **Insecticide** dans les seules fentes si des larves s’y sont réfugiées, et jamais au contact d’un aliment, d’un vêtement ou d’un drap.' },
      { t: 'Vérifier', x: 'Puisque tout a été nettoyé, la moindre trace nouvelle devient parlante. Des **pièges à phéromones** complètent cette lecture du côté des mâles. Une attestation peut être remise. La **garantie d’un an** court dès l’intervention et permet un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Deuil-la-Barre (95170) : cinq enquêtes, dont une sans coupable',
    cas: [
      { t: 'Des cocons derrière la cuisine que l’on démonte', x: 'Situation type d’une rénovation : le meuble haut est déposé, le mur est constellé de petits cocons. Ils sont vides, secs, et la famille n’a pas vu de papillon depuis des années. Un coup d’aspirateur et quelques semaines d’attention suffisent. L’**exterminateur** n’a pas toujours un traitement à vendre, et nous le disons.' },
      { t: 'Une aile, puis une chenille', x: 'Imaginons une aile sur l’évier le lundi, rien le mardi, une larve au plafond le jeudi. Cette fois, tout est vivant. La recherche part du plafond et redescend, meuble après meuble, jusqu’à un sachet de graines de courge. L’étagère et l’angle sont traités, le reste de la réserve passe en bocaux.' },
      { t: 'Un costume troué, retrouvé pour un mariage', x: 'La veste n’est pas sortie depuis trois ans. Prenons-la comme une pièce à conviction : pas de soie, aucun grain, aucune larve. Les autres lainages, eux, portent des étuis habités. Le costume raconte le passé et l’armoire le présent. C’est elle que nous vidons, aspirons et traitons, avant que le tailleur ne reprise.' },
      { t: 'Des plumes sous la toiture d’un pavillon', x: 'Au printemps, des papillons dorés dans la chambre mansardée. Un nid abandonné, au-dessus, contient des larves et des plumes réduites en miettes. Dans ce scénario, le nid est retiré, l’isolant proche examiné, la chambre traitée. Les lainages vont au lavage ou au froid, puis reviennent dans une armoire saine.' },
      { t: 'Une réserve d’épicerie, deux lots, deux dates', x: 'Supposons un commerçant qui trouve de la soie dans un sac et des papillons morts sur un autre rayon. Nous séparons les deux affaires. L’ancienne se règle à l’aspirateur, la récente exige l’écartement du lot et le traitement du bas de rayonnage. Un relevé des pièges permet ensuite de suivre l’évolution.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Deuil-la-Barre : la date de l’infestation décide de qui paie',
    paras: [
      'Si les traces sont **postérieures à votre arrivée** et conduisent à vos provisions ou à vos lainages, l’élimination des mites est à vos frais, sauf accord particulier. Les propriétaires occupants, **58,5 %** des ménages deuillois, sont dans ce cas par nature. Un devis gratuit permet de savoir à quoi s’attendre avant de s’engager.',
      'Si elles sont **antérieures**, la preuve vous appartient. Des cocons occupés le jour de l’entrée, constatés et photographiés, engagent le bailleur : la loi du 6 juillet 1989 lui demande, à l’article 6, un logement que n’infeste aucune espèce nuisible. Le site service-public.fr mentionne la même condition pour le logement décent. Joignez à votre lettre l’état des lieux et des images où l’on distingue des larves.',
      'Si elles se trouvent dans un **espace commun**, cave, palier ou grenier d’immeuble, elles concernent le syndic. Le bailleur peut inclure la désinsectisation de ces parties dans les charges. Le partage des frais est détaillé dans notre article [locataire, propriétaire, syndic : à qui la facture ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement contre les mites à Deuil-la-Barre ?', a: 'Il faut compter **120 € TTC** au minimum, pour une cuisine ou une penderie. Une maison avec combles, plusieurs chambres ou un magasin sont évalués sur devis, sans frais. Les éléments pris en compte sont présentés sur la page [prix des traitements anti-mites](/tarifs/mites).' },
    { q: 'Comment savoir si une infestation de mites est encore active ?', a: 'Nettoyez à fond une zone précise, étagère ou fond de penderie, et photographiez-la. Contrôlez-la ensuite plusieurs fois. De nouveaux **fils**, des larves ou des crottes fraîches indiquent une activité. Une surface restée intacte pendant des semaines est un bon signe, surtout si les pièces voisines le sont aussi.' },
    { q: 'J’ai trouvé des cocons vides dans un placard de la rue Haute : faut-il traiter ?', a: 'Pas sur ce seul indice. Aspirez-les, ouvrez vos denrées, observez. Des cocons secs peuvent être très anciens dans une maison de bourg. Envoyez-nous quand même une photo : une larve de mite alimentaire en transformation peut se trouver dans l’un d’eux, et cela change la réponse.' },
    { q: 'Un nid sous le toit de mon pavillon de La Barre peut-il nourrir des mites ?', a: 'Oui, si le nid est abandonné et garni de plumes. Les larves de la mite des vêtements s’en contentent. S’il est occupé, on ne le déplace pas, on attend. En parallèle, placez vos lainages de l’étage en housses étanches et surveillez les murs de la chambre mansardée.' },
    { q: 'Le coteau et ses vergers donnent-ils des mites alimentaires ?', a: 'Un arbre fruitier n’est pas en cause. Ce sont les fruits à coque et les fruits **séchés**, conservés à l’intérieur, qui peuvent être attaqués. Si vous gardez une récolte, fermez-la dans une boîte rigide et contrôlez-la de temps à autre. Une poudre fine au fond n’est jamais normale.' },
    { q: 'J’emménage près de la gare de Deuil-Montmagny : que vérifier le premier jour ?', a: 'Les angles du plafond de la cuisine, les trous d’étagères, le dessous des placards et le bord des moquettes. Photographiez tout ce qui ressemble à un cocon ou à de la soie avant de nettoyer. Ajoutez ces images à l’**état des lieux** : elles portent une date, votre mémoire non.' },
    { q: 'J’achète des légumes secs au marché des Mortefontaines : faut-il les congeler ?', a: 'Rien ne l’impose. Un bocal à joint et un regard régulier suffisent pour un lot sain. Pour un petit sachet qui vous inspire un doute, l’université du Kentucky mentionne **quatre jours à −18 °C** à propos de graines. Au moindre fil, le sachet se jette.' },
    { q: 'Puis-je faire réparer un lainage avant que l’armoire soit traitée ?', a: 'Faites les choses dans l’autre ordre. Un vêtement reprisé puis remis dans un meuble habité sera repercé. Lavez ou congelez d’abord la pièce, confiez-la à la **retoucherie** en sac fermé, et ne la rangez qu’une fois l’armoire vidée et traitée.' },
    { q: 'Mon parquet a des fentes remplies de poussière de laine : est-ce un danger ?', a: 'C’est une réserve possible, car des fibres et des poils s’y accumulent hors de portée du balai. Passez l’aspirateur avec un embout étroit, lame par lame. Si vous remontez des tubes de soie ou des larves, le traitement devra inclure le sol et pas seulement la penderie.' },
    { q: 'Où trouver des preuves dans une cuisine déjà nettoyée ?', a: 'Là où l’éponge ne va pas : charnières, dessous de tablettes, dos des tiroirs, haut des meubles, luminaire. Ouvrez aussi le **placard des animaux** et la boîte de tisanes. Une cuisine brillante garde presque chaque fois un angle qui raconte la suite.' },
    { q: 'Je n’ai plus vu de papillon depuis un mois : est-ce gagné ?', a: 'C’est encourageant, sans être une preuve. Le cycle de la mite alimentaire tourne autour de **cinquante jours** dans des conditions ordinaires, et peut être bien plus long. Continuez à contrôler les denrées. Pour la mite des vêtements, l’attente doit être encore plus patiente.' },
    { q: 'Peut-on dater un trou dans un pull ?', a: 'Pas avec certitude. On peut en revanche savoir si la larve est toujours là : soie, crottes, progression. Isolez la pièce dans un sac transparent bien fermé, avec une photo du trou. Si de petits grains colorés s’accumulent au fond du sac, vous avez votre réponse.' },
    { q: 'Quel vêtement de l’armoire faut-il inspecter en premier ?', a: 'Le plus **ancien occupant** : celui qui n’a pas bougé depuis des années. Les larves préfèrent les textiles tranquilles, et ceux que l’on porte régulièrement sont rarement touchés. Regardez le revers, l’intérieur du col et les coutures d’emmanchure, là où la transpiration a séché.' },
    { q: 'Les larves de mites des vêtements survivent-elles au lavage ?', a: 'Un **lavage à chaud** ou un passage au sèche-linge, si l’étiquette les permet, en viennent à bout. Un rinçage tiède ne donne pas la même assurance. Pour la laine délicate, optez pour le nettoyage à sec ou pour deux semaines au moins de congélation entre −18 et −20 °C.' },
    { q: 'Une vieille boîte d’antimites traîne au grenier : dangereuse ou utile ?', a: 'Ni utile, ni à manipuler. Si elle contient du **paradichlorobenzène**, elle n’a plus sa place : l’Union européenne ne l’admet plus comme biocide depuis 2008. Ne l’ouvrez pas, ne la glissez pas dans une armoire. Et n’en attendez pas qu’elle élimine une infestation en cours.' },
    { q: 'Les mites peuvent-elles rendre malade ?', a: 'Aucune maladie transmise par ces insectes n’est connue, et aucune des deux mites ne pique. Certaines personnes réagissent toutefois à la mite des vêtements par une **allergie**. Voilà une raison d’aspirer aussi les vieilles dépouilles. Pour un symptôme, l’avis d’un médecin prime sur le nôtre.' },
    { q: 'Que valent les pièges pour savoir s’il reste des mites ?', a: 'Ils apportent un indice, dans un seul sens. Une capture prouve la présence de **mâles**. Un piège vide ne prouve pas l’absence de larves dans un paquet ou sous un tapis. Nous croisons donc toujours leurs résultats avec une inspection des denrées et des textiles.' },
    { q: 'Si vous ne trouvez rien de vivant, que se passe-t-il ?', a: 'Nous vous l’expliquons, traces à l’appui, et nous vous indiquons les points à surveiller. Un traitement sans cible n’aurait pas de sens. Envoyer des photos avant la visite permet d’ailleurs d’écarter une bonne part des fausses alertes sans déplacement.' },
    { q: 'Dans quelles communes voisines traitez-vous aussi les mites ?', a: 'À [Montmorency](/mites/montmorency), à [Montmagny](/mites/montmagny) et, de l’autre côté de la limite départementale, à [Épinay-sur-Seine](/mites/epinay-sur-seine). Pour une autre ville, partez de notre page [désinsectisation des mites](/services/mites).' },
    { q: 'Quand appeler un exterminateur plutôt que continuer à observer ?', a: 'Dès que vous voyez une **larve vivante**, de la soie neuve ou des papillons plusieurs jours d’affilée. Observer n’a plus d’intérêt à ce moment-là. Un **exterminateur** vous répond au **07 68 07 72 19** et sur WhatsApp ; dites-lui quand vous avez vu le premier signe et où.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Deuil-la-Barre', 'quartiers, château de la Chevrette, gares, marché couvert, coteau et vergers'),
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
      titre: 'Se débarrasser des mites à Deuil-la-Barre (95170) : ancien ou actif, 7 repères',
      points: [
        '**Actif** : larve, soie et crottes qui reviennent après nettoyage, papillon qui s’envole.',
        '**Peut-être ancien** : cocon vide, aile isolée, trou sans soie ni crottes.',
        '**Photographier, nettoyer, revoir** : la méthode la plus sûre pour trancher.',
        '**Deux espèces** : denrées sèches pour l’une, laine, soie et plumes pour l’autre.',
        '**Notre traitement** : aspiration, vapeur sèche, froid, insecticide limité aux fentes.',
        '**Les conditions** : dès 120 € TTC la pièce ([détails](/tarifs/mites)), garantie d’un an.',
        '**En cas d’urgence** : une réponse sept jours sur sept, au prix habituel en soirée comme le dimanche.',
      ],
    },
    barometre: 'Les chiffres de cette page ont une date et une origine, indiquées en bas de page. Pour reconnaître les signes récents dans une cuisine, consultez [notre guide des mites alimentaires](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Votre trace ne ressemble à rien de connu ? Commencez par [l’outil d’identification en photos](/identifier-nuisible), puis envoyez-la-nous : il vaut mieux une question de trop qu’un traitement de trop.',
    methodes: {
      titre: 'Élimination des mites à Deuil-la-Barre : traiter le vivant, effacer l’ancien',
      intro: 'Chaque méthode a deux effets : elle agit sur l’insecte et elle modifie les traces. Nous les employons dans un ordre qui permet de lire le résultat.',
      items: [
        { t: 'Aspirer pour remettre à zéro', x: 'Dépouilles, œufs, larves et poussières de laine partent ensemble. La surface obtenue sert de référence : tout ce qui s’y dépose ensuite est récent. Le sac de l’appareil est évacué du logement.' },
        { t: 'Chauffer par la vapeur sèche', x: 'Tablettes, plinthes, bords de tapis, fauteuils résistants : la chaleur agit au passage, avec très peu d’eau. Elle ne laisse ni produit ni effet durable, ce qui oblige à suivre exactement les zones repérées.' },
        { t: 'Refroidir les textiles fragiles', x: 'Laine fine, plumes et soies sont traitées par un froid **prolongé**, dans un emballage sans fuite. Une fois brossé, le tissu ne montre plus de grains : s’il en réapparaît, le problème est ailleurs dans la pièce.' },
        { t: 'Cibler avec un insecticide', x: 'Réservé aux infestations confirmées, quand des larves occupent des fentes inaccessibles. Le technicien Certibiocide choisit les points, vous donne le temps d’attente et n’en met jamais sur ce que vous mangez ou portez.' },
        { t: 'Suivre avec des pièges', x: 'Une capture par semaine, puis aucune : la population s’éteint. Une série qui remonte : il reste un foyer. Ces pièges n’attrapent que les **mâles**, ils accompagnent le traitement sans le remplacer.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte face aux mites à Deuil-la-Barre',
      items: [
        { t: 'Un diagnostic avant une facture', x: 'Nous ne traitons pas des vestiges. Si l’infestation est éteinte, vous le saurez.' },
        { t: 'Un œil pour les détails qui datent', x: 'Étui vide ou habité, grains revenus ou non après un brossage, place d’un cocon : ces indices orientent le traitement mieux que le nombre de trous.' },
        { t: 'Une recherche dans les lieux oubliés', x: 'Combles, caves, arrière des meubles fixes : là où les traces s’accumulent, les larves peuvent se trouver aussi.' },
        { t: 'Le respect des textiles', x: 'Repriser, laver, congeler, renoncer : nous donnons un avis franc sur chaque pièce, sans dramatiser.' },
        { t: 'Une facture sans surprise', x: 'Le prix convenu avant la visite est celui que vous réglez, qu’il soit midi un mercredi ou dix-neuf heures un dimanche.' },
        { t: 'Une preuve pour la suite', x: 'L’attestation fixe une date. Pour un bailleur, un acheteur ou un syndic, c’est ce qui distingue une affaire classée d’un doute.' },
      ],
    },
    attente: {
      titre: 'Avant l’inspection à Deuil-la-Barre : préserver les indices, éviter les erreurs',
      faire: [
        'Photographier les traces **avant** tout nettoyage, de loin puis de près.',
        'Enfermer un spécimen dans un **petit pot**, vivant ou non.',
        'Placer le lainage troué dans un sac **transparent** et bien clos.',
        'Écrire la **date** de chaque observation, même approximative.',
        'Isoler les denrées où l’on voit de la **soie**, puis les sortir du logement.',
      ],
      eviter: [
        'Repeindre ou refermer un coffrage **par-dessus** des cocons.',
        'Vaporiser un produit du commerce, qui **brouille** les indices sans atteindre la source.',
        'Conclure que tout va bien parce que l’on **ne voit plus** de papillon.',
        'Jeter un vêtement troué sans avoir regardé ses **voisins**.',
        'Déplacer un **nid occupé** par des oiseaux.',
      ],
      note: 'Dans la laine, des peaux velues et raides sont un indice à part : elles appartiennent à un autre insecte, décrit dans [notre article sur l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Deuil-la-Barre, nous préférons répondre à une question avant de donner un prix : l’infestation est-elle en cours ? Vos photos y suffisent dans bien des cas. Le prix du traitement dépend ensuite de l’espèce, des pièces touchées et des matières.',
    garantie: {
      titre: 'Une trace nouvelle après le traitement à Deuil-la-Barre : que prévoit la garantie ?',
      paras: [
        'La remise à zéro des surfaces a un avantage : vous saurez lire la suite. Un papillon tardif, sorti d’un cocon resté caché, peut encore apparaître. Des fils neufs dans un paquet ou des crottes fraîches sur un lainage propre signifient autre chose.',
        'Envoyez-nous alors une photo. Pendant **un an**, nous reprenons la lecture des indices, nous cherchons le point resté vivant et nous intervenons de nouveau si besoin. Aucune condition n’est posée pour en bénéficier.',
      ],
    },
    pros: {
      titre: 'Professionnels de Deuil-la-Barre : prouver que les mites appartiennent au passé',
      intro: 'Marché couvert, commerces, zone d’activités du Moutier : pour un professionnel, il faut éliminer l’insecte et pouvoir le démontrer. Notre fonctionnement est présenté dans l’espace [professionnels](/professionnels).',
      items: [
        { t: 'Commerçants du marché et épiciers', x: 'Bacs, sacs et tréteaux sont inspectés vides. Nous datons ce que nous trouvons, isolons les lots douteux et laissons des pièges de contrôle à relever.' },
        { t: 'Restaurants et boulangeries', x: 'Le règlement (CE) n° 852/2004 attend des exploitants une maîtrise effective des nuisibles. Constat, traitement, contrôle : chaque étape est écrite et peut être présentée lors d’une visite.' },
        { t: 'Retoucheries et pressings', x: 'Un vêtement confié peut arriver porteur de larves. Un sac fermé par client, un contrôle à la réception et un atelier traité hors présence limitent les échanges.' },
        { t: 'Écoles de musique et salles des fêtes', x: 'Feutres, housses, tentures et costumes restent longtemps au calme. Nous examinons ces réserves pendant les périodes de fermeture, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après les mites à Deuil-la-Barre : cinq habitudes pour ne plus douter',
      items: [
        { t: 'Garder des surfaces lisibles', x: 'Un fond de placard propre et clair révèle le premier fil. Évitez le papier décoratif, sous lequel tout peut se passer.' },
        { t: 'Mettre une date partout', x: 'Sur les bocaux, sur les housses, sur les cartons du grenier. Une étiquette répond à la question que l’on se posera dans deux ans.' },
        { t: 'Laver avant de ranger, sans exception', x: 'Un textile propre, sec et enfermé ne laisse ni appât ni ambiguïté. S’il se troue malgré tout, vous saurez que la housse fermait mal.' },
        { t: 'Rouvrir ce qui est fermé depuis longtemps', x: 'Une valise, un coffre, une malle : au moins un contrôle par saison, à la lumière du jour, en regardant les coutures.' },
        { t: 'Éliminer les vieux restes', x: 'Nids délaissés, chutes de laine, fonds de paquets : une fois retirés, ils ne nourrissent plus personne et ne font plus peur.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Deuil-la-Barre (95170) : quand tout indique qu’elles sont bien là',
      paras: [
        'Des larves visibles, un rayon de magasin atteint, une pièce de famille qui se dégrade d’une semaine à l’autre : le temps de l’observation est passé, c’est une **urgence**. Nous répondons du lundi au dimanche, y compris le soir, et le tarif ne bouge pas.',
        'Le chemin le plus court est le **07 68 07 72 19**, ou WhatsApp avec vos images. Vous saurez quelle espèce est en cause, quoi mettre à l’abri, ce que coûte le traitement, et quand nous pouvons venir à Deuil-la-Barre.',
      ],
    },
    mairieNote: 'Des mites dans un logement ne concernent pas directement la **mairie** de Deuil-la-Barre. Un **propriétaire bailleur** ou un **syndic** sont les interlocuteurs à saisir, par écrit et avec des photos datées. Si un immeuble dégradé pose un problème sanitaire plus large, le service d’hygiène peut être alerté.',
  },
}

export default fiche
