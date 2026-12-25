// Mites à Antony (25/12/2026). Angle : le partage des tâches, ce que l’on fait soi-même et ce que l’on confie, dans la ville des Castors qui bâtirent leurs maisons de leurs mains.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/antony.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92002', 'Antony')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Trier la farine, laver les pulls, vider une étagère : cette part du travail vous revient. Trouver le foyer caché, traiter les fentes et vérifier que tout s’éteint : cette part est la nôtre. À Antony, voici comment se partage un chantier de mites, dans la cuisine comme dans la penderie, du pavillon mitoyen à la grande résidence.',
  societe: {
    titre: 'Mites à Antony (92160) : votre part, et celle de la société de désinsectisation',
    paras: [
      'En 1953 et 1954, des habitants d’Antony, les **Castors**, ont construit eux-mêmes leurs maisons mitoyennes, le soir et le week-end. Contre les mites aussi, une partie de l’ouvrage se fait à la maison : ouvrir les paquets, laver les lainages, fermer les bocaux. L’autre partie demande un œil exercé et du matériel. Notre **société de désinsectisation** vous dit dès le premier appel où passe la frontière, pour que personne ne perde un week-end à nettoyer la mauvaise pièce.',
      'Il faut d’abord nommer l’insecte. La **mite alimentaire** pond dans les denrées sèches de la cuisine. La **mite des vêtements** confie ses œufs à la laine, à la soie, à la fourrure ou aux plumes. L’une n’ira jamais ronger votre écharpe, l’autre ne touchera pas à votre semoule. Avec **30,1 % de maisons** et **68,8 % d’appartements** en 2022, d’après Wikipédia, Antony offre aux deux des décors très différents : combles, garages et abris d’un côté, placards serrés et caves de résidence de l’autre.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice** et se déplacent à Antony 7 jours sur 7, y compris le soir et le week-end, au même tarif. Un doute sur l’espèce ? Notre [guide pour identifier un nuisible](/identifier-nuisible) vous donne une première piste, et une photo envoyée sur WhatsApp la confirme. Si des insectes marchent en file sur le plan de travail au lieu de voler, lisez plutôt notre page [fourmis à Antony](/fourmis/antony).',
    ],
  },
  chiffres: [
    { valeur: '64 263', texte: 'habitants à Antony, sur 9,56 km² : une ville assez étendue pour que la recherche change du tout au tout entre une maison et une tour.', source: GEO },
    { valeur: '30,1 %', texte: 'de maisons parmi les logements antoniens en 2022 : autant à inspecter sous le toit et au garage que dans la cuisine.', source: wiki('Antony', 'logement en 2022 : 30,1 % de maisons, 68,8 % d’appartements') },
    { valeur: '4 jours à −18 °C', texte: 'au congélateur pour un petit sac de graines ou de farine suspect : un geste à votre portée, qui protège le paquet mais ne traite pas la pièce.', source: UKY_612 },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements, pondus sur le tissu même que ses larves vont manger.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Où chercher les mites à Antony : cinq types de logements, cinq points de départ',
    intro: 'Un pavillon bâti par ses occupants, une maison de vigneron, un grand immeuble blanc : la mite s’adapte à tout, notre enquête aussi. Pour chaque secteur, nous indiquons ce que vous pouvez contrôler seul et ce que le technicien ira voir ensuite.',
    zones: [
      {
        nom: 'Les Castors et les rues pavillonnaires',
        texte: 'Les pavillons mitoyens des **Castors**, sortis de terre entre 1953 et 1957, voisinent avec des maisons plus anciennes en **meulière**. **Votre part** : faire la liste de tout ce qui se mange hors de la cuisine, croquettes, graines pour oiseaux, noix au garage. **La nôtre** : monter sous le toit chercher un nid abandonné, dont les plumes nourrissent la mite des vêtements, et sonder les placards construits sur mesure, avec leurs jours entre la planche et le mur.',
        photo: photoVille('antony', 'castors-maison-mitoyenne.jpg', 'Maison mitoyenne de la cité des Castors à Antony', 'Une **maison des Castors** : placards sur mesure, garage et combles, trois endroits où un foyer de mites échappe à un premier tri.', 'Arn', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_mitoyenne_de_Castors.jpg'),
      },
      {
        nom: 'Le centre ancien et ses maisons de vignerons',
        texte: 'Autour de l’église **Saint-Saturnin**, les petites **maisons villageoises** ont des murs épais, des planchers qui ont joué et des placards pris dans la maçonnerie. Une larve y trouve mille fissures. **Votre part** : dégager les bas d’armoire et rouler les tapis pour en montrer l’envers. **La nôtre** : passer l’embout fin puis la vapeur sèche entre les lames et le long des plinthes, là où s’accumulent poils, laine et poussière que l’aspirateur ordinaire laisse en place.',
        photo: photoVille('antony', 'maisons-de-vignerons.jpg', 'Anciennes maisons de vignerons alignées dans le centre d’Antony', 'Les **maisons de vignerons** du centre : entre deux lames de plancher, la poussière de laine peut entretenir des larves de mites.', 'AntonyB', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Maisons_vignerons.jpg'),
      },
      {
        nom: 'La Cité Blanche et ses cuisines superposées',
        texte: 'Dans les grands immeubles de la **Cité Blanche**, une cuisine en côtoie quatre ou cinq autres, au-dessus, au-dessous et sur le palier. La **mite alimentaire** vole : elle peut entrer par une porte laissée ouverte. **Votre part** : mettre en bocaux tout ce qui est sec, pour savoir si le problème vient de chez vous. **La nôtre** : examiner les angles du plafond, les gaines et l’arrière des meubles hauts, puis vous dire si le voisinage doit être prévenu.',
        photo: photoVille('antony', 'cite-blanche.jpg', 'Les grands immeubles blancs de la Cité Blanche à Antony', 'La **Cité Blanche** : quand les placards sont vides de tout aliment infesté et que des papillons entrent encore, la source peut être sur le palier.', 'AntonyB', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Antony-grands_immeubles.JPG'),
      },
      {
        nom: 'Le Noyer-Doré, des logements rénovés',
        texte: 'La rénovation du **Noyer-Doré** s’est achevée en **2014**, mais une cuisine refaite n’arrête pas une mite arrivée dans un sachet de riz. Les larves se logent dans les trous de réglage des étagères et dans les charnières, même neuves. **Votre part** : garder un papillon dans un verre ou en photo, et prévenir le **bailleur** si l’invasion date de l’entrée dans les lieux. **La nôtre** : établir l’origine probable et traiter les fentes du meuble.',
        photo: photoVille('antony', 'noyer-dore.jpg', 'Un immeuble d’habitation du quartier du Noyer-Doré à Antony', 'Le **Noyer-Doré** : dans une cuisine rénovée, les cocons de mites se cachent encore dans les trous d’étagère.', 'AntonyB', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Noyerdor%C3%A91.jpg'),
      },
      {
        nom: 'La Croix-de-Berny et le pôle d’activités',
        texte: 'Entre l’**A86** et la **N20**, la **Croix-de-Berny** mêle bureaux, commerces, restaurants et logements récents. Une salle de pause avec ses boîtes de thé, un placard à biscuits partagé, un fauteuil d’accueil en feutre : les deux mites peuvent y prendre pied sans que quiconque s’en sente responsable. **La part de l’entreprise** : désigner une personne qui vide et date les réserves. **La nôtre** : intervenir hors des horaires de travail et laisser une attestation.',
        photo: photoVille('antony', 'pole-haute-technologie.jpg', 'Bâtiments de bureaux du pôle de haute technologie à Antony', 'Le **pôle de haute technologie** : un placard de salle de pause que personne ne vide est un abri de choix pour la mite alimentaire.', 'AntonyB', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Antony-p%C3%B4le_haute_technologie.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître la mite d’Antony avant de sortir les cartons',
    intro: 'C’est la première tâche à faire chez vous, et elle ne demande qu’une lampe et un téléphone. Comparez votre trouvaille à ces quatre photos ; si rien ne correspond, envoyez-nous la vôtre.',
    items: [
      {
        nom: 'Le papillon de la cuisine, vivant',
        texte: 'La **pyrale des fruits secs** se pose sur un mur ou une porte de placard, ailes repliées en toit. Deux teintes se partagent son dos : du **gris clair** vers la tête, du **cuivré** vers l’extrémité. La femelle laisse **100 à 300 œufs** dans les denrées. En attraper un ne demande qu’un verre, et cela nous aide ; les tuer tous ne changerait rien, puisque les larves restent dans le paquet.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos : si vous la photographiez, visez les ailes, leur double teinte lève le doute.' },
      },
      {
        nom: 'Le papillon de la cuisine, retrouvé sec',
        texte: 'Un rebord de fenêtre, le dessus du réfrigérateur ou un plafonnier gardent des spécimens morts. Ne les jetez pas avant de les avoir photographiés de près. Si vous en ramassez toute une série, l’invasion n’est pas récente : pour l’université du Kentucky, **plus on voit d’insectes, plus l’infestation est ancienne**. Le tri devra donc dépasser le placard où vous avez vu le premier.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée**, vue de près : même ternie, elle garde deux couleurs et vaut une pièce à conviction.' },
      },
      {
        nom: 'Le papillon doré de la penderie',
        texte: 'Il mesure **7 à 10 mm** et porte une robe dorée sans dessin. Dérangé, il file vers un pli sombre au lieu de tourner sous l’ampoule. Adulte, il **ne mange pas** : l’écraser soulage, mais les trous sont l’œuvre de larves blanc crème, longues de **1,3 cm** au plus. Quand vous en voyez un, posez la question suivante : quelle pièce de laine n’a pas bougé depuis un an ?',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : sa couleur unie et sa fuite vers l’ombre la séparent de la mite de cuisine.' },
      },
      {
        nom: 'La trace laissée sur la laine',
        texte: 'Surface râpée, petits trous groupés, **étuis de soie** accrochés à une couture, grains de la même teinte que le lainage : ce sont des restes de repas. Retournez les **cols** et les **revers**, que la transpiration rend attirants. Si vous trouvez une larve velue et des mues sans le moindre fil de soie, il s’agit plutôt de l’**anthrène**, et le traitement se prépare autrement.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué par des mites** : regardez l’envers des coutures avant de décider de le laver ou de le jeter.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi le grand ménage ne vient pas à bout des mites dans une maison d’Antony',
    paras: [
      'Le scénario type est honorable : un samedi entier, des sacs-poubelle, des étagères lessivées, puis un papillon le mardi suivant. Ce n’est pas un défaut de propreté. Une larve de mite alimentaire bien nourrie **quitte l’aliment** et grimpe jusqu’à l’angle du mur et du plafond pour y tisser son **cocon**. Quand vous jetez le paquet, une partie des insectes n’y est déjà plus. Le ménage vide la table, il ne vide pas les cachettes.',
      'La maison antonienne ajoute ses propres pièges. Un **garage** peut abriter les croquettes, un **abri de jardin** les graines pour les mésanges, un **grenier** les couvertures d’une génération passée. Si vous avez agrandi, cloisonné ou posé vos meubles vous-même, songez aussi aux vides derrière les panneaux. Nous demandons donc un petit plan de la maison, même griffonné, avant de venir : il fait gagner un temps précieux au technicien.',
      'En appartement, la limite est différente. Votre cuisine peut être irréprochable et recevoir les papillons d’un logement voisin. Dans un immeuble bien chauffé, ils se reproduisent tout l’hiver, car il leur suffit d’environ **20 °C** pour sortir du cocon. Un mot au gardien ou au syndic, écrit sans accuser personne, relève encore de votre part. Contrôler le palier et les logements qui le souhaitent relève de la nôtre.',
      'Côté textiles, les vêtements portés chaque semaine sont **rarement atteints**. Les dégâts se concentrent sur ce que l’on n’a pas déplacé : un chapeau dans sa boîte, une étole pliée au fond d’un tiroir, l’arrière d’un tapis coincé sous le buffet. Laver le pull troué sans examiner ces oubliés laisse le foyer intact. Avant notre passage, un inventaire sans rien secouer est la meilleure aide que vous puissiez nous apporter.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Antony (92160) : qui fait quoi, étape par étape',
    etapes: [
      { t: 'Vous : la photo et le croquis', x: 'Un cliché du papillon, de la larve ou du trou, deux lignes sur le logement, la liste de ce qui a déjà été jeté. Nous répondons avec l’espèce et le prix : **dès 120 € TTC** pour une pièce, cuisine ou penderie, et un devis gratuit pour une maison entière ([tarifs du traitement contre les mites](/tarifs/mites)).' },
      { t: 'Ensemble : le tri', x: 'Le technicien ouvre avec vous les paquets ou les housses, un par un. Ce qui est sain va dans un contenant fermé, ce qui est touché part dans un sac noué. Vous décidez de ce qui se garde, il vous dit ce qui peut l’être.' },
      { t: 'Nous : le traitement', x: 'Aspiration des cocons, **vapeur sèche** sur les supports qui l’acceptent, **froid** pour les textiles délicats, **insecticide ciblé** dans les fentes si l’étendue du foyer le demande. Aucun produit ne touche la nourriture, le linge ou la literie.' },
      { t: 'Vous et nous : la vérification', x: 'Des **pièges à phéromones** restent en place pour surveiller. Vous notez les prises, nous les lisons avec vous. Si l’activité repart pendant l’année de **garantie**, le technicien revient et un nouveau passage est fait si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Antony (92160) : cinq chantiers imaginés, cinq partages du travail',
    cas: [
      { t: 'La maison où tout a été lavé sauf le garage', x: 'Imaginons une cuisine passée au crible et des papillons fidèles au poste. Le sac de croquettes, posé près de la porte du garage, n’a jamais été ouvert en grand. L’occupant isole le sac, nous inspectons le trajet entre les deux pièces et traitons les fentes des deux côtés.' },
      { t: 'Le placard fait main', x: 'Situation type d’un bricoleur : de belles étagères ajustées, mais un jour de quelques millimètres le long du mur. Les larves s’y glissent. Démonter serait dommage. Nous aspirons par le dessus, passons la vapeur, puis indiquons où reboucher une fois la place nette.' },
      { t: 'La malle de laine sous le toit', x: 'Des trous dans une couverture au premier étage, une malle ancienne dans les combles : dans ce cas imaginé, le foyer est en haut et les dégâts se voient en bas. La famille descend les textiles dans des sacs fermés, nous vérifions la malle, le plancher et la présence éventuelle d’un vieux nid.' },
      { t: 'L’appartement propre, le voisin absent', x: 'Bocaux partout, aucun fil de soie, et tout de même deux papillons par soir. Le partage change : l’occupant écrit au syndic, nous contrôlons son logement et le palier, puis les pièges de surveillance disent si les arrivées continuent.' },
      { t: 'La salle de pause d’un bureau', x: 'Un tiroir à biscuits commun, des sachets de thé oubliés, une boîte de chocolats sans propriétaire. L’entreprise vide, nous traitons le meuble en dehors des heures d’activité et remettons une attestation. La règle qui reste ensuite tient en trois mots : fermer, dater, finir.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Antony : le partage de la facture entre occupant, bailleur et syndic',
    paras: [
      'Un propriétaire de pavillon paie son traitement, la question est vite réglée. Pour un locataire, tout dépend de l’origine. Des mites arrivées dans un paquet de céréales ou dans un pull rangé sale relèvent en principe de **l’occupant**, puisqu’elles sont liées à l’usage quotidien du logement.',
      'Le **bailleur** entre en jeu quand l’infestation précède la remise des clés. L’article 6 de la **loi du 6 juillet 1989** lui demande de louer un logement exempt d’infestation d’espèces nuisibles et parasites. Au Noyer-Doré, à la Cité Blanche ou dans une location privée, la démarche est la même : photos datées, courrier rapide, demande de prise en charge.',
      'Pour les **parties communes** d’une résidence, adressez-vous au **syndic** ou au gestionnaire. La désinsectisation y figure parmi les charges récupérables. Notre attestation nomme l’insecte et les pièces concernées, ce qui évite les discussions sans fin. Les règles sont réunies dans notre article [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Que puis-je faire moi-même contre les mites avant votre passage à Antony ?', a: 'Identifier, trier, isoler et laver. Ouvrez les denrées sèches, mettez le douteux en sac noué, passez les lainages lavables à chaud selon leur étiquette. Ces gestes réduisent la population et préparent le traitement. La recherche des cocons et le traitement des fentes restent le travail du technicien.' },
    { q: 'Quel est le prix d’un traitement anti-mites à Antony ?', a: 'À partir de **120 € TTC** pour une seule pièce, cuisine ou penderie. Une maison avec garage et combles, un commerce ou plusieurs chambres font l’objet d’un devis gratuit, établi sur photos. Le détail est sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'Ma maison des Castors est mitoyenne : les mites passent-elles d’un pavillon à l’autre ?', a: 'La mite alimentaire vole et peut entrer par une fenêtre ou une porte ouverte, comme partout. Le mur mitoyen n’est pas la première piste. Avant de sonner à côté, vérifiez votre garage, vos graines et vos réserves ; un foyer se trouve d’abord chez soi.' },
    { q: 'J’ai agrandi ma cuisine moi-même : où regarder derrière les meubles ?', a: 'Dans les trous de réglage, sous les corniches, le long du mur, derrière la plinthe amovible du bas. Une lampe rasante fait briller les fils de soie. Si le panneau du fond bouge, ne le démontez pas dans l’urgence : photographiez, le technicien passera l’embout fin avant d’ouvrir.' },
    { q: 'Je garde des graines pour les oiseaux près du parc Heller : comment éviter les mites ?', a: 'Achetez de petites quantités et versez-les dans une boîte rigide à joint. Un petit sac neuf peut rester **quatre jours à −18 °C** avant d’être rangé, comme le conseille l’université du Kentucky. Évitez le sachet ouvert dans l’abri de jardin, où personne ne le surveille.' },
    { q: 'Les maisons de vignerons du centre d’Antony attirent-elles plus les mites ?', a: 'Pas en raison de leur âge. Elles offrent simplement plus d’interstices : lames disjointes, placards dans l’épaisseur du mur, plinthes déformées. Un tapis de laine posé sur un vieux plancher mérite d’être retourné, car les larves mangent surtout les bords et le dessous.' },
    { q: 'Je suis locataire au Noyer-Doré et des papillons volaient déjà le jour de mon arrivée : qui prévenir ?', a: 'Votre bailleur, par écrit, avec des photos datées. Le logement doit vous être remis exempt d’infestation (loi du 6 juillet 1989, article 6). Laissez les placards vides tant que le meuble n’a pas été contrôlé, et demandez une copie de l’attestation après le traitement.' },
    { q: 'Des papillons sortent d’une gaine à la Cité Blanche : est-ce à moi d’agir ?', a: 'Commencez par votre cuisine, pour exclure une source chez vous. Si elle est saine, signalez le fait au gestionnaire de l’immeuble. Nous pouvons contrôler votre logement et décrire par écrit ce que nous observons, afin que la résidence décide de la suite sur une base claire.' },
    { q: 'Puis-je vous confier une maison d’Antony pendant mes vacances ?', a: 'Oui, si une personne de confiance ouvre et reste joignable. Une maison vide se traite bien : les denrées y sont rares et les pièces accessibles. Laissez les penderies dégagées et une note sur les textiles fragiles. Rien n’est jeté sans votre accord.' },
    { q: 'Une salle de pause de la Croix-de-Berny a des mites : faut-il fermer le bureau ?', a: 'Non, il s’agit de quelques placards. L’équipe retire les denrées, nous intervenons le soir ou le week-end, puis nous précisons quand la pièce peut être réutilisée. Voyez aussi notre page [pour les professionnels](/professionnels).' },
    { q: 'Faut-il démonter la penderie pour se débarrasser des mites des vêtements ?', a: 'Rarement. Vider les étagères et écarter le meuble du mur permet déjà d’accéder aux fentes. Nous démontons seulement si des larves sont vues derrière un panneau fixe, et nous vous montrons pourquoi. Le contenu compte autant que le meuble : chaque lainage est contrôlé.' },
    { q: 'Laver un pull à chaud tue-t-il les larves ?', a: 'Le lavage à chaud, le nettoyage à sec et le sèche-linge comptent parmi les solutions citées par l’université du Kentucky. L’étiquette décide. Pour une laine qui craint la chaleur, le froid prend le relais : **deux semaines au moins entre −18 et −20 °C**, en sac étanche.' },
    { q: 'Pourquoi un piège acheté ne règle-t-il pas une infestation de mites alimentaires ?', a: 'Parce qu’il ne capture que des **mâles**. Les femelles déjà fécondées pondent, les larves mangent, et le cycle se poursuit dans le paquet que le piège ne montre pas. C’est un témoin, que nous employons pour mesurer l’effet du traitement.' },
    { q: 'Dois-je quitter la maison pendant l’élimination des mites ?', a: 'Avec l’aspiration, la vapeur sèche et le froid, vous pouvez rester. Si un insecticide est appliqué dans des fentes, le technicien vous indique la pièce à laisser fermée et le moment où y revenir. Prévenez-le de la présence d’un jeune enfant, d’une personne allergique ou d’un animal.' },
    { q: 'Les larves de mites peuvent-elles se cacher dans un paquet jamais ouvert ?', a: 'Oui, un paquet peut être contaminé avant l’achat. Regardez les plis, le fond du sachet et les grumeaux : un fil fin entre les grains est un mauvais signe. Farine, semoule, noix, chocolat, thé et lait en poudre passent tous à l’inspection.' },
    { q: 'Mes trous dans la laine viennent-ils d’une mite ou d’un anthrène ?', a: 'Cherchez la soie. La larve de mite laisse des tubes ou des plaques de fils et des crottes de la couleur du tissu. Celle de l’anthrène est velue et abandonne des mues, sans soie. Notre [article sur l’anthrène](/blog/anthrenes-origine-traitement) montre les deux.' },
    { q: 'Les mites présentent-elles un danger pour ma famille ?', a: 'Aucune des deux ne pique, et elles ne sont pas connues pour transmettre de maladie. Des réactions allergiques sont possibles avec la mite des vêtements. Un aliment souillé de fils et de larves se jette. Des piqûres au réveil orientent vers un autre insecte : voyez [punaises de lit à Antony](/punaises-de-lit/antony).' },
    { q: 'Combien de temps surveiller après le traitement ?', a: 'Au moins le temps d’un cycle. Celui de la mite alimentaire est de l’ordre de **50 jours** dans des conditions ordinaires, mais il peut varier de 30 à 300 jours. Celui de la mite des vêtements s’étale d’un mois à deux ans : le contrôle des lainages reste donc un rendez-vous de saison.' },
    { q: 'Traitez-vous aussi les mites dans les communes qui touchent Antony ?', a: 'Oui. Nous nous déplaçons à [Bourg-la-Reine](/mites/bourg-la-reine), [Sceaux](/mites/sceaux), [Châtenay-Malabry](/mites/chatenay-malabry), [Massy](/mites/massy), [Fresnes](/mites/fresnes) et [L’Haÿ-les-Roses](/mites/l-hay-les-roses). Notre [service de traitement des mites](/services/mites) présente la méthode commune à toute l’Île-de-France.' },
    { q: 'Comment joindre un exterminateur de mites à Antony ?', a: 'Au **07 68 07 72 19** ou par WhatsApp, tous les jours. Indiquez votre secteur, le type de logement et ce que vous avez déjà fait. Le devis est gratuit, et nous vous dirons aussi ce qui reste à faire de votre côté avant le rendez-vous.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Antony', 'quartiers, Castors, meulière, Noyer-Doré, logement en 2022'),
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
      titre: 'Se débarrasser des mites à Antony (92160) : le partage des rôles en 7 lignes',
      points: [
        '**Vous identifiez** : ailes bicolores en cuisine, papillon doré en penderie, ou une photo pour nous.',
        '**Vous triez** : denrées sèches, lainages, plumes, sans oublier garage et combles.',
        '**Nous cherchons** le foyer, les cocons et les larves hors de vue.',
        '**Nous traitons** : aspiration, vapeur sèche, froid, insecticide limité aux fentes.',
        '**Prix annoncé** : dès 120 € TTC pour une pièce, devis gratuit au-delà ([tarifs](/tarifs/mites)).',
        '**Vous rangez** en bocaux et en housses fermées, nous posons la surveillance.',
        '**Urgence** : tous les jours, au même prix le soir et le week-end, avec un an de garantie.',
      ],
    },
    barometre: 'Les nombres cités ici viennent de sources publiques, listées au bas de la page. Vous voulez approfondir votre moitié du travail ? Lisez [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) ou [les mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous ne savez pas encore de quel côté ranger votre insecte ? Le comparatif [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) aide à trancher avant de déplacer le premier meuble.',
    methodes: {
      titre: 'Élimination des mites à Antony : l’outil du technicien et le geste qui va avec',
      intro: 'Chaque méthode professionnelle fonctionne mieux si l’occupant a préparé la place. Voici les cinq outils que nous utilisons, avec le coup de main attendu de vous.',
      items: [
        { t: 'Aspiration des fentes', x: 'Nous passons rainures, charnières, plinthes et bords de tapis. **De votre côté** : étagères vidées et meubles accessibles. Le contenu de l’appareil est jeté dehors, dans un sac fermé.' },
        { t: 'Vapeur sèche', x: 'La chaleur atteint œufs et larves sur un support qui la tolère, sans produit. **De votre côté** : signalez un placage fragile, une teinture ancienne ou une colle qui a déjà bougé.' },
        { t: 'Froid pour textiles', x: 'Réservé aux pièces qui craignent l’eau et la chaleur. **De votre côté** : un inventaire des lainages, soies et fourrures, emballés sans être secoués. Il faut compter deux semaines au minimum.' },
        { t: 'Insecticide professionnel', x: 'Appliqué dans les fissures et derrière les meubles, jamais sur une denrée, un vêtement ou un matelas. **De votre côté** : respectez l’heure de retour indiquée et ne lessivez pas la zone traitée trop tôt.' },
        { t: 'Pièges de contrôle', x: 'Ils attirent des mâles et nous renseignent sur l’activité restante. **De votre côté** : laissez-les à leur place et photographiez les prises avec la date, nous en déduirons la tendance.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que vous confiez à notre société de désinsectisation à Antony, et pourquoi',
      items: [
        { t: 'Le diagnostic', x: 'Confondre deux insectes coûte un week-end. Une photo examinée par un technicien vous l’épargne.' },
        { t: 'Les endroits pénibles', x: 'Sous un toit, derrière un meuble haut, au ras d’une plinthe : nous avons les embouts, les lampes et l’habitude.' },
        { t: 'Le produit, quand il en faut', x: 'Seul un titulaire du Certibiocide applique nos insecticides, dans les fentes et à dose mesurée.' },
        { t: 'Le chiffrage', x: 'Vous connaissez la somme avant le rendez-vous. Le dimanche ne la fait pas monter.' },
        { t: 'La confidentialité', x: 'Vous préférez que la rue ignore notre venue ? Demandez un véhicule banalisé.' },
        { t: 'La responsabilité du résultat', x: 'La garantie d’un an nous engage : si l’activité reprend, vous n’êtes pas seul devant le placard.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Antony : votre liste de préparation contre les mites',
      faire: [
        'Garder un **insecte** dans un verre ou en photo nette.',
        'Dessiner le **logement** et cocher les pièces où des papillons ont été vus.',
        'Regrouper les **denrées sèches** sur une table bien éclairée.',
        'Emballer les **lainages suspects**, chacun dans son sac.',
        'Relever les **réserves lointaines** : garage, abri, combles, cave.',
      ],
      eviter: [
        'Arracher un **placard** fixe pour voir ce qu’il y a derrière.',
        'Pulvériser un **aérosol** sur des aliments, des draps ou des manteaux.',
        'Remettre du **neuf** à côté d’un paquet que vous n’avez pas contrôlé.',
        'Donner un **vêtement troué** sans l’avoir assaini.',
        'Vider l’**aspirateur** dans la poubelle de la cuisine.',
      ],
      note: 'Vous avez retrouvé de vieilles boules dans une malle ? Le **paradichlorobenzène** est interdit comme biocide dans l’Union européenne depuis 2008. Laissez-les de côté et montrez-nous l’emballage.',
    },
    tarifsIntro: 'Pour Antony, nous chiffrons selon le nombre de pièces, la présence d’un garage ou de combles et la part déjà faite par vos soins. Le tarif est donné sur photos, et le devis ne vous engage à rien.',
    garantie: {
      titre: 'La garantie d’un an à Antony : ce que nous assurons, ce que nous vous demandons',
      paras: [
        'De notre côté : si des larves fraîches ou des papillons réguliers réapparaissent dans l’année, le technicien reprend l’enquête là où elle s’était arrêtée. Il contrôle les pièces voisines, compare les relevés des pièges et refait un traitement si besoin. Un ou deux papillons tardifs, issus de cocons déjà formés, ne signifient pas que tout recommence.',
        'De votre côté : des denrées en récipients hermétiques, des lainages propres avant rangement, et un message dès que quelque chose vous intrigue. Une photo prise tôt vaut mieux qu’un second grand tri. Ce partage reste valable après notre départ, et c’est lui qui fait tenir le résultat.',
      ],
    },
    pros: {
      titre: 'Entreprises et commerces d’Antony : répartir les tâches contre les mites',
      intro: 'Restaurants de la Croix-de-Berny, bureaux, établissements d’enseignement : dans un lieu collectif, la mite profite de ce que personne ne sait qui doit agir. Nous fixons avec vous un responsable, un calendrier et une trace écrite.',
      items: [
        { t: 'Cuisines de restaurant', x: '**L’équipe** fait tourner les stocks et isole les sacs douteux. **Nous** inspectons étagères et recoins, puis traitons sans exposer les denrées. Le règlement (CE) n° 852/2004 encadre cette maîtrise des nuisibles.' },
        { t: 'Bureaux et espaces communs', x: '**L’entreprise** vide tiroirs et fontaines à café. **Nous** contrôlons aussi les tapis, les sièges en feutre et les cloisons textiles, en dehors des heures ouvrées.' },
        { t: 'Internats et résidences', x: '**Le gestionnaire** organise l’accès aux chambres et aux cuisines partagées. **Nous** procédons par secteurs et indiquons, pour chacun, ce qui a été vu et fait.' },
        { t: 'Boutiques et ateliers textiles', x: '**Le commerçant** met en quarantaine les retours et les pièces anciennes. **Nous** traitons réserves, cabines et moquettes, sur devis, sans pulvériser la marchandise.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : cinq petits travaux d’entretien contre les mites à Antony',
      items: [
        { t: 'Reboucher les jours', x: 'Le vide entre l’étagère et le mur se comble une fois la zone assainie. Moins d’interstices, moins de cocons.' },
        { t: 'Transvaser le sec', x: 'Riz, semoule, amandes et céréales quittent leur sachet pour un récipient à joint. Notez la date sur le couvercle.' },
        { t: 'Tenir le garage', x: 'Les croquettes vont dans un bac fermé et le fond du sac précédent se jette. On ne verse pas du neuf sur du vieux.' },
        { t: 'Retourner les tapis', x: 'Aspirez les bords et l’envers, surtout sous les meubles lourds. C’est là que les larves mangent en paix.' },
        { t: 'Visiter les combles', x: 'Un œil sur la toiture hors saison des nids, et les textiles en housses closes : le grenier cesse d’être un point de départ.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Antony (92160) : ce que nous prenons en main tout de suite',
      paras: [
        'Certaines invasions n’attendent pas le prochain week-end libre : des larves dans les réserves d’un restaurant, un tapis de famille en train de se dégarnir, une location à remettre dans quelques jours. Dites-nous l’échéance, nous organisons l’**urgence** autour d’elle, 7j/7 et sans supplément le soir.',
        'Au **07 68 07 72 19**, votre **exterminateur** commence par vous donner deux ou trois gestes à faire avant son arrivée. Il fixe ensuite le prix du traitement et l’heure du passage à Antony. Le reste, c’est notre part.',
      ],
    },
    mairieNote: 'La **mairie** d’Antony n’intervient pas dans vos placards : un foyer de mites chez un particulier se règle entre l’occupant, le **propriétaire** et une entreprise. Son service d’hygiène peut en revanche être saisi pour un logement insalubre ou un local délaissé qui gêne tout le voisinage.',
  },
}

export default fiche
