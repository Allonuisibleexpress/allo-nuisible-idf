// Mites à Versailles (25/12/2026). Angle : les trois avenues. La ville rayonne depuis la place d’Armes ; depuis le papillon aperçu, trois directions partent en éventail : le grain, la laine, les murs. On suit l’une, puis l’on quadrille en damier.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/versailles.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78646', 'Versailles')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Place d’Armes, trois avenues partent en éventail. Un papillon dans votre appartement de Versailles pose le même genre de choix : la direction du grain, celle de la laine, ou celle des murs. Nous vous aidons à prendre la bonne dès la photo, puis nous remontons jusqu’au foyer, où commence le vrai traitement.',
  societe: {
    titre: 'Société de désinsectisation à Versailles (78000) : trois directions pour remonter aux mites',
    paras: [
      'Première avenue, le **grain** : farine, semoule, fruits secs, croquettes. C’est le domaine de la **mite alimentaire**. Deuxième avenue, la **laine** : manteaux, tapis, couvertures, chapeaux de feutre. C’est celui de la **mite des vêtements**. Troisième avenue, les **murs** : angle du plafond, rainure d’étagère, comble où un nid a été abandonné. On y retrouve les cocons de la première et, parfois, l’origine de la seconde. Notre **société de désinsectisation** choisit sa direction avant de sortir le moindre appareil.',
      'Versailles réunit **84 095 habitants** sur **26,15 km²** (Insee), mais la ville habitée est bien plus serrée que ce chiffre ne le laisse croire, puisque le domaine du château et les forêts occupent une large part du territoire. Entre un immeuble du quartier **Notre-Dame**, une maison basse de **Saint-Louis** et un pavillon de **Porchefontaine**, les trois directions existent toujours ; c’est leur longueur qui change. Chez l’un, le trajet s’arrête au buffet. Chez l’autre, il finit sous la charpente.',
      'Nos techniciens, titulaires du **Certibiocide**, partent de Saint-Maurice et travaillent sept jours sur sept, au même tarif le dimanche que le mardi. Si votre photo montre un insecte qui n’est pas une mite, nous vous le disons franchement : une bête plate et rapide derrière le réfrigérateur renvoie à la page [cafards à Versailles](/cafards/versailles), et des grains rongés avec des crottes noires font plutôt penser aux [souris à Versailles](/souris/versailles).',
    ],
  },
  chiffres: [
    { valeur: '84 095', texte: 'habitants recensés à Versailles, sur une commune de 26,15 km² partagée entre la ville bâtie, le domaine du château et les bois.', source: GEO },
    { valeur: '20 °C environ', texte: 'c’est la température qu’il faut au papillon de la mite alimentaire pour apparaître : une cuisine chauffée la lui offre en plein hiver.', source: WIKI_PLODIA },
    { valeur: '50 jours', texte: 'durée typique d’une génération de mites alimentaires, dans une fourchette qui va de 30 à 300 jours.', source: WIKI_EN_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'pour chaque femelle de mite des vêtements, déposés là où ses larves trouveront de la laine, de la plume ou de la fourrure.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Versailles : cinq secteurs, cinq façons de prendre la bonne direction',
    intro: 'D’après Wikipédia, la partie urbanisée de la commune comprend **huit quartiers**. Les plus anciens sont tracés en damier, les autres ont un bâti plus récent. Nous les avons regroupés selon ce que le logement impose à la recherche.',
    zones: [
      {
        nom: 'Notre-Dame, ses halles et ses vieux immeubles',
        texte: 'Autour de la place du **Marché-Notre-Dame**, ceinturée par ses halles, et des rues commerçantes de la Paroisse ou du Maréchal-Foch, l’avenue du grain se présente en premier : provisions achetées au poids, sachets ouverts, commerces de bouche au rez-de-chaussée. Mais un logement ancien peut aussi avoir des placards muraux profonds et des planches disjointes. Quand la farine est saine et que des larves grimpent quand même, nous inspectons la jonction entre l’étagère et le mur, puis celle du mur et du plafond.',
        photo: photoVille('versailles', 'passage-notre-dame.jpg', 'Un passage entre deux portes dans le quartier Notre-Dame à Versailles', 'Le **quartier Notre-Dame**, premier quartier de la ville : dans ses immeubles anciens, les jonctions entre planche et mur se contrôlent à la lampe.', 'Henry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Versailles_Passage_2_portes1.jpg'),
      },
      {
        nom: 'Saint-Louis et ses carrés de maisons basses',
        texte: 'Au sud du château, le quartier **Saint-Louis** s’ordonne en damier autour de ses carrés. Une maison basse superpose cave, pièces de vie et comble en peu de hauteur : la laine peut dormir en bas, le nid d’oiseau en haut, et la penderie se trouver prise entre les deux. Nous y commençons par les deux extrémités, le sous-sol et le dessous du toit, avant de regarder la chambre. Un manteau troué n’est alors que l’arrivée du trajet, pas son départ.',
        photo: photoVille('versailles', 'carre-saint-louis.jpg', 'Les maisons basses d’un carré du quartier Saint-Louis à Versailles', 'Un **carré Saint-Louis** : dans une maison basse, la cave et le comble encadrent la penderie, et les mites des vêtements peuvent venir de l’un comme de l’autre.', 'Henry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Versailles_Vue_du_carr%C3%A9_Saint-Louis.JPG'),
      },
      {
        nom: 'Les Chantiers et l’avenue de Paris',
        texte: 'Le quartier doit son nom aux métiers du bois installés là pendant la construction du château. Aujourd’hui, la gare des **Chantiers**, l’université et les bureaux de l’avenue de Paris y côtoient des résidences. Un salarié peut découvrir des papillons dans la salle de pause, un étudiant dans la kitchenette d’une location. Dans les deux cas, la direction du grain est la plus probable : sachets de thé, biscuits, café, paquets communs dont personne ne se sent responsable.',
        photo: photoVille('versailles', 'universite.jpg', 'Le bâtiment de la présidence de l’université, avenue de Paris à Versailles', 'La **présidence de l’université**, avenue de Paris : dans un bureau ou une salle de pause, un paquet oublié nourrit très bien des mites alimentaires.', 'Hobbycheck', 'CC0', 'https://commons.wikimedia.org/wiki/File:B%C3%A2timent_de_la_pr%C3%A9sidence_de_l%27Universit%C3%A9_de_Versailles-Saint-Quentin-en-Yvelines.jpg'),
      },
      {
        nom: 'Montreuil et Porchefontaine, côté jardins',
        texte: 'À l’est, **Montreuil** garde sa rue commerçante ; au sud-est, **Porchefontaine** est surtout résidentiel. Dans ces secteurs pavillonnaires, l’éventail s’élargit : abri, garage, buanderie, sous-sol. Un sac de graines pour les mésanges posé près de la tondeuse peut entretenir des papillons que vous ne verrez qu’à table. Et une vieille couverture de laine laissée dans l’abri ouvre la deuxième direction. Nous faisons donc le tour des annexes avant de toucher aux placards.',
        photo: photoVille('versailles', 'orangerie-montreuil.jpg', 'L’orangerie jaune du domaine de Montreuil à Versailles devant une pelouse', 'L’**orangerie du domaine de Montreuil** : dans les maisons à jardin de l’est versaillais, la recherche des mites commence par les annexes.', 'Henry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Versailles_Orangerie_Montreuil.jpg'),
      },
      {
        nom: 'Clagny-Glatigny, Bernard-de-Jussieu et Satory',
        texte: 'Au nord, **Clagny-Glatigny** et l’ensemble **Bernard-de-Jussieu, Petits-Bois, Picardie** sont principalement résidentiels ; à **Satory**, sur le plateau, l’habitat est fait d’immeubles et loge du personnel de la Défense et des familles. Un logement que l’on quitte ou que l’on reprend invite à regarder dans les coins : cocons derrière une plinthe, reste de semoule au fond d’un meuble fixe, tapis laissé sur place. L’état des lieux est le bon moment pour poser la question des mites.',
        photo: photoVille('versailles', 'residences.jpg', 'Résidences de six étages en pierre claire, aux volets orangés, au milieu de pelouses arborées, à Versailles', 'Des **résidences versaillaises** au milieu des pelouses : au moment d’un état des lieux, un regard dans les meubles fixes révèle les cocons de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Tranquillit%C3%A9_-_Versailles_(FR78)_-_2025-07-19_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Versailles : quatre images pour choisir votre direction',
    intro: 'Deux ailes de couleurs différentes, un reflet doré, une fibre rasée : chaque image ouvre une avenue et en ferme une autre. Comparez avec ce que vous avez sous les yeux, ou laissez-nous comparer pour vous à partir d’un message.',
    items: [
      {
        nom: 'Direction le grain : la mite alimentaire posée',
        texte: 'Des ailes en **deux moitiés**, grise et pâle près de la tête, couleur cuivre vers l’extrémité : aucune mite de penderie n’a ce dessin. L’insecte s’appelle aussi **pyrale des fruits secs**. S’il est posé sur le carrelage ou la hotte, un aliment sec le nourrissait il y a peu, sous sa forme de larve. Une ponte compte **100 à 300 œufs**, prêts à éclore en deux jours dans le meilleur des cas, en deux semaines dans le pire.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire**, moitié grise, moitié cuivre : son dessin envoie vers la cuisine et les réserves.' },
      },
      {
        nom: 'Un spécimen sec, trouvé dans un luminaire',
        texte: 'Même morte et poussiéreuse, elle garde sa frontière de couleur au milieu de l’aile. Ce cadavre dit qu’une génération s’est achevée chez vous, pas qu’elle est la dernière. Revenez au garde-manger et soulevez les paquets : grains agglutinés, voile de **soie**, larve d’un blanc un peu rosé, longue de **12 à 14 mm**. Plus on voit d’insectes, plus l’installation est ancienne, rappelle l’université du Kentucky.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** vue de près : la limite entre les deux teintes de l’aile reste lisible et suffit à nommer l’insecte.' },
      },
      {
        nom: 'Direction la laine : le petit papillon doré',
        texte: 'Il mesure **7 à 10 mm**, il est uniformément doré et il file vers l’ombre dès que vous ouvrez l’armoire. N’attendez pas qu’il vienne tourner autour d’une lampe. L’adulte ne mange rien ; ses larves blanc crème, qui atteignent environ **1,3 cm**, s’en chargent. Laine, soie, fourrure, plumes, feutre et cuir figurent à leur menu.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un éclat doré qui disparaît dans un pli dès que la lumière entre.' },
      },
      {
        nom: 'Le bout de l’avenue : la fibre rongée',
        texte: 'Une surface grignotée en plaques, des fourreaux ou des nappes de soie, des grains minuscules qui ont pris la **teinte de l’étoffe** : ces trois indices réunis désignent des larves de mites. Elles aiment les endroits marqués par la transpiration, col, poignet, revers. Si vous trouvez plutôt des peaux velues abandonnées et aucun fil, une autre espèce est en cause, l’**anthrène**.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : fibres coupées et crottes prises dans la trame, la signature laissée par des larves de mites.' },
      },
    ],
  },
  local: {
    titre: 'Trois avenues, un seul foyer : comment les mites s’installent dans un logement versaillais',
    paras: [
      'L’avenue du grain commence **à l’extérieur de chez vous**. Un paquet peut contenir des œufs avant même d’avoir passé votre porte, qu’il vienne d’une halle, d’une épicerie ou d’une grande surface. Farines grossières, noix, chocolat, lait en poudre, légumes secs, épices : la liste des denrées possibles est longue, et l’emballage d’origine ne se referme pas toujours bien. Le jour où vous videz les courses, un récipient hermétique transforme un problème de cuisine en problème de bocal.',
      'L’avenue de la laine, elle, part de **ce que l’on ne porte plus**. L’université du Kentucky le note : un vêtement mis régulièrement est rarement attaqué. Le risque se concentre sur le manteau de cérémonie, le tapis hérité, le couvre-lit de plumes, le chapeau posé sur l’armoire. Dans une ville où les logements anciens peuvent avoir plusieurs générations de textiles à abriter, le bon réflexe n’est pas de surveiller les pulls de la semaine, mais ceux que vous n’avez pas touchés depuis un an.',
      'La troisième avenue, celle des **murs**, est la plus négligée. La larve de mite alimentaire, une fois repue, abandonne la nourriture et part tisser son cocon en hauteur, à l’angle du plafond. Un tri de placard, même parfait, laisse donc derrière lui des insectes en transformation. Côté laine, c’est un nid d’oiseau déserté sous une toiture qui peut servir de réserve de plumes. Dans les deux cas, regarder les denrées ou les vêtements ne suffit plus : il faut lever les yeux.',
      'Une fois la direction trouvée, nous changeons de plan et passons au **damier**, celui de Notre-Dame et de Saint-Louis. La pièce est divisée en cases : une étagère, un bout de plinthe, un pan de tapis. Chaque case est vue, aspirée ou traitée, puis fermée avant de passer à la suivante. Cette rigueur évite l’erreur classique, qui consiste à nettoyer trois fois le même tiroir et jamais l’espace vide derrière lui.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Versailles (78000) : de la place d’Armes à la dernière case',
    etapes: [
      { t: 'Se placer au centre', x: 'Vous nous écrivez où le papillon a été vu et vous joignez une image. À partir de ce point, nous désignons la direction la plus vraisemblable et nous donnons le tarif : **dès 120 € TTC** pour une cuisine ou une penderie. Un logement complet ou un local professionnel fait l’objet d’un devis ([combien coûte un traitement contre les mites](/tarifs/mites)).' },
      { t: 'Descendre l’avenue', x: 'Sur place, le technicien suit la piste jusqu’au bout : paquets, boîtes, dessus de meubles, réserves annexes pour le grain ; armoires, dessous de tapis, malles, combles accessibles pour la laine. Il ne sort aucun produit avant d’avoir vu ce qui nourrit les larves, ou d’avoir circonscrit l’endroit.' },
      { t: 'Quadriller et traiter', x: 'Case après case : **aspiration** des rainures et des cocons, **vapeur sèche** sur les supports qui la tolèrent, **froid** pour les étoffes délicates, **insecticide** déposé dans les seules fentes, si l’étendue l’exige. Ni provisions, ni vêtements, ni literie ne sont pulvérisés.' },
      { t: 'Tenir la place', x: 'Un **piège à phéromones** reste en observation. S’il se remplit de mâles, le trajet n’est pas terminé ; s’il reste vide, la direction était la bonne. Notre intervention est couverte **un an**, avec un nouveau passage si besoin, et vous recevez une attestation sur simple demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Versailles (78000) : cinq trajets imaginés',
    cas: [
      { t: 'Trois papillons au salon, aucun dans la cuisine', x: 'Situation type : le salon ouvre sur une cuisine sans porte et l’on accuse le tapis. Les ailes à deux couleurs sur la photo renvoient pourtant vers le grain. La source serait une coupe de noix décorative ou un bouquet d’épis séchés posé près de la bibliothèque. Nous retirerions l’objet, puis le traitement porterait sur les fentes du meuble.' },
      { t: 'Le tapis de famille d’un appartement ancien', x: 'Imaginons un grand tapis de laine dont trois côtés sont dégagés et le quatrième pris sous une commode. C’est ce quatrième bord que les larves choisissent, à l’abri des pas et de la lumière. Le traitement passerait par le déplacement du meuble, l’aspiration de l’endroit et de l’envers, puis un choix entre vapeur et froid suivant la fragilité des teintures.' },
      { t: 'Une maison basse et des pulls percés malgré la lessive', x: 'Cas de figure : la penderie a été vidée, lavée et rangée, et des trous apparaissent de nouveau. La piste monte alors vers le comble, où un nid vide fournirait des plumes aux larves. Le technicien contrôlerait les accès au toit et traiterait les passages entre le comble et la chambre.' },
      { t: 'La kitchenette d’une location étudiante', x: 'Supposons un studio repris près des Chantiers avec des fils de soie dans les rainures des étagères. Personne n’a encore cuisiné : les cocons dateraient de l’occupation précédente. Des photos adressées au bailleur, puis un traitement de la cuisine tant qu’elle est vide, éviteraient d’y ranger des provisions neuves pour rien.' },
      { t: 'Une boutique proche du marché', x: 'Un commerce qui vend au poids découvre des larves dans un bac de fruits secs. Les bacs voisins sont suspects jusqu’à preuve du contraire. Dans ce scénario, nous isolerions le lot, inspecterions la réserve en dehors des heures de vente et laisserions des pièges de contrôle dans l’arrière-boutique.' },
    ],
  },
  quiPaie: {
    titre: 'Mites dans un logement versaillais : à qui revient la dépense ?',
    paras: [
      'La direction trouvée aide aussi à savoir **qui paie**. Un paquet acheté par l’occupant, un pull rangé sale : ces origines relèvent de l’usage du logement, et le traitement est en principe pour celui qui l’habite, locataire ou propriétaire occupant.',
      'Si le trajet mène à une cause antérieure au bail, la réponse s’inverse. L’article 6 de la loi du 6 juillet 1989 demande au bailleur de livrer un logement exempt d’espèces nuisibles et parasites, et le site service-public.fr range l’absence de nuisibles parmi les critères de décence. Un constat fait dans les premiers jours, écrit et illustré, pèse davantage qu’un appel passé trois mois plus tard.',
      'Quand la piste aboutit sous une toiture commune, dans une cave collective ou un local partagé, c’est au **syndic** d’organiser l’intervention. La désinsectisation de ces parties communes compte parmi les charges qu’un propriétaire peut demander à son locataire. Notre attestation indique l’espèce et les lieux traités, ce qui aide chacun à se situer ([qui paie les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour se débarrasser des mites à Versailles ?', a: 'Pour une seule pièce, cuisine ou penderie, comptez **à partir de 120 € TTC**. Une maison de Porchefontaine à inspecter de la cave au comble ou un commerce du quartier Notre-Dame demandent un devis, gratuit et établi avant toute intervention. Le détail figure sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'J’ai vu un papillon au salon : dois-je chercher dans la cuisine ou dans l’armoire ?', a: 'Regardez ses ailes avant de choisir. Deux teintes, gris clair puis cuivre : allez vers les provisions. Un doré uni et une fuite vers l’ombre : allez vers la laine. Le lieu où il vole trompe, car la mite alimentaire peut traverser plusieurs pièces.' },
    { q: 'J’achète des fruits secs au marché Notre-Dame : comment éviter de rapporter des mites ?', a: 'Aucun coup d’œil à l’étal ne suffit à l’exclure. Transvasez vos achats dans du verre dès que vous les rapportez. Pour un petit sachet qui vous inquiète, quatre jours à **−18 °C** dans le congélateur règlent la question des graines.' },
    { q: 'Notre immeuble du quartier Saint-Louis a des caves : peut-on y laisser un tapis ?', a: 'Mieux vaut l’éviter pour un tapis de laine. Un vieux tapis descendu à la cave fait partie des sources citées par l’université du Kentucky. S’il n’a pas d’autre place, faites-le nettoyer d’abord, enfermez-le dans une housse sans ouverture et allez le voir de temps à autre.' },
    { q: 'Ma maison de Porchefontaine a un nid vide sous une rive de toit : faut-il s’en occuper ?', a: 'Oui, une fois certain qu’il est abandonné. Plumes et débris nourrissent les larves de la mite des vêtements. Dites-nous où il se trouve et si une trappe permet d’approcher : nous vérifierons si des larves sont passées du comble à l’étage.' },
    { q: 'Je range des graines pour oiseaux dans l’abri à Montreuil : est-ce une source possible ?', a: 'C’en est une classique, au même titre que les croquettes. Le papillon peut naître dans l’abri et vous rendre visite par une fenêtre. Un contenant rigide et bien clos, vérifié à chaque remplissage, coupe cette avenue à son point de départ.' },
    { q: 'Une salle de pause des Chantiers a des papillons : qui doit agir dans l’entreprise ?', a: 'L’employeur ou le gestionnaire des locaux. En attendant la visite, rassemblez les paquets ouverts dans un sac fermé, sans oublier le café, le thé et les tiroirs individuels. Nous pouvons intervenir tôt le matin ou le week-end, sur devis et sans majoration.' },
    { q: 'Nous quittons un logement de Satory : comment laisser une cuisine sans mites ?', a: 'Videz les meubles fixes, ouvrez les charnières, aspirez les trous d’étagère et l’arête du plafond. Prenez des photos datées de l’ensemble. Si vous trouvez des fils ou des cocons, signalez-les avant la remise des clés plutôt qu’après.' },
    { q: 'Un appartement versaillais fermé plusieurs semaines risque-t-il d’être infesté à mon retour ?', a: 'Une absence laisse le champ libre à ce qui était déjà là. Avant le départ, terminez les paquets entamés ou enfermez-les dans des bocaux, et ne laissez ni lainage porté ni tapis sale dans une pièce close. Au retour, contrôlez d’abord le plafond de la cuisine.' },
    { q: 'Pourquoi des larves montent-elles sur le mur de ma cuisine ?', a: 'Elles ont fini de manger. À ce stade, la larve de mite alimentaire quitte le paquet et cherche un angle élevé pour tisser son cocon. Suivez la trajectoire à l’envers : le garde-manger se trouve plus bas, quelquefois dans le meuble d’à côté.' },
    { q: 'Que faire des aliments qui étaient rangés près du paquet infesté ?', a: 'Ouvrez-les un par un au-dessus d’une assiette claire. Ce qui contient des fils, des larves ou des grains collés part dans un sac noué. Les conserves et les bocaux étanches restent. Dans le doute, éliminez les sachets minces, qui n’arrêtent pas une larve.' },
    { q: 'Ma farine contenait des larves et j’en ai consommé : dois-je m’inquiéter ?', a: 'La mite alimentaire n’est connue pour transmettre aucune maladie et ne pique pas. Jetez le reste, car un aliment souillé n’a plus sa place à table. Si un symptôme apparaît ou si vous êtes allergique, c’est à un professionnel de santé qu’il faut demander conseil.' },
    { q: 'Un seul trou dans un pull veut-il dire que j’ai des mites ?', a: 'Pas à lui seul : un accroc ou une ceinture peuvent en être la cause. Cherchez un deuxième indice, fourreau de soie, petites crottes de la couleur du tricot ou zone rasée. Si des peaux velues traînent à côté, lisez notre article sur [l’anthrène](/blog/anthrenes-origine-traitement).' },
    { q: 'La mite des vêtements peut-elle provoquer une allergie ?', a: 'Elle ne pique pas et ne transmet pas de maladie connue, mais des réactions allergiques sont possibles. Aérez, aspirez sans secouer les étoffes et demandez un avis médical si une gêne persiste. Pour des boutons au réveil, la piste des [punaises de lit](/punaises-de-lit/versailles) est plus vraisemblable.' },
    { q: 'Le nettoyage à sec élimine-t-il les larves dans un manteau ?', a: 'Oui, c’est l’un des traitements reconnus pour les textiles, avec le lavage à chaud et le sèche-linge quand l’étiquette le permet. Il ne protège pas pour la suite : si le manteau retourne dans une armoire encore infestée, tout recommence.' },
    { q: 'Combien de temps laisser une étole de soie au congélateur ?', a: 'English Heritage retient **au moins deux semaines**, entre −18 et −20 °C, dans un sac étanche. Ne confondez pas avec les quatre jours conseillés pour un petit sac de graines. Après la sortie, attendez que le sac soit revenu à la température de la pièce avant de l’ouvrir.' },
    { q: 'Un coffre en cèdre protège-t-il mes lainages ?', a: 'Rarement, d’après l’université du Kentucky. Son bois sent bon, il ne remplace ni un lavage avant rangement ni une fermeture étanche. Et si de vieilles boules traînent au fond du coffre, écartez-les : le paradichlorobenzène n’est plus admis comme biocide dans l’Union européenne depuis 2008.' },
    { q: 'À quoi reconnaît-on que le traitement a réussi ?', a: 'À l’absence de larve neuve et à un piège qui reste vide. Quelques adultes tardifs peuvent encore sortir de cocons formés avant notre passage. Ce qui doit vous alerter, c’est une reprise : des fils dans un bocal propre ou un nouveau dégât sur un lainage contrôlé.' },
    { q: 'Intervenez-vous contre les mites autour de Versailles ?', a: 'Oui, dans toutes les communes qui la touchent, dont [Viroflay](/mites/viroflay), [Le Chesnay-Rocquencourt](/mites/le-chesnay-rocquencourt), [Saint-Cyr-l’École](/mites/saint-cyr-l-ecole), [Guyancourt](/mites/guyancourt) et [Vélizy-Villacoublay](/mites/velizy-villacoublay). La démarche complète est décrite sur la page [traitement des mites](/services/mites).' },
    { q: 'Quelles informations donner pour un premier avis gratuit ?', a: 'Le quartier, la pièce, l’image de l’insecte ou du dégât, et ce que vous avez déjà jeté. Dites aussi s’il y a une cave, un comble ou un abri. Un message WhatsApp ou un appel au **07 68 07 72 19** suffit pour que notre **exterminateur** vous indique une direction.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Versailles', 'quartiers, plan en damier, trois avenues, marché Notre-Dame, Satory, forêts'),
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
      titre: 'Élimination des mites à Versailles (78000) : l’essentiel en sept repères',
      points: [
        '**Trois directions** : le grain, la laine, les murs. Une photo permet d’en écarter deux.',
        '**Dès 120 € TTC** pour une pièce, sur devis pour un logement entier ou un commerce ([voir les tarifs](/tarifs/mites)).',
        '**Au bout de l’avenue** se trouve une chose à retirer : paquet, tapis, nid ou bouquet sec.',
        '**Le plafond compte** : les larves de cuisine y montent pour se transformer.',
        '**Le textile qui dort** est plus exposé que celui que l’on porte.',
        '**Traitement en damier** : aspiration, vapeur sèche, froid, insecticide dans les fentes seulement.',
        '**Urgence** 7j/7, soirs et week-ends sans supplément, intervention garantie un an.',
      ],
    },
    barometre: 'Températures, tailles, nombre d’œufs, durées : ces repères viennent d’universités, d’encyclopédies et de textes officiels, listés au bas de la page. Deux lectures les complètent, l’une sur [les mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine), l’autre sur [les mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Aucune des trois avenues ne correspond à ce que vous voyez ? Passez par notre page [identifier un nuisible](/identifier-nuisible), qui compare l’insecte à d’autres habitants discrets de la maison.',
    methodes: {
      titre: 'Quel traitement anti-mites choisir dans un logement versaillais ?',
      intro: 'Le matériau de chaque case du damier dicte l’outil. Une tablette vernie, un tapis noué et une veste de fourrure se suivent parfois à deux mètres l’un de l’autre, et réclament trois gestes différents.',
      items: [
        { t: 'Aspirer, case après case', x: 'C’est l’ouverture de chaque intervention. Un embout étroit suit les rainures, les gonds, l’arrière des plinthes et l’angle haut des murs, puis le contenu est évacué hors du logement. On retire ainsi des œufs, des larves et des cocons sans le moindre produit.' },
        { t: 'Chauffer par la vapeur sèche', x: 'La buse passe lentement sur les étagères, les joints, les sièges et les tapis qui supportent la chaleur. L’effet est immédiat, mais ce traitement ne laisse aucune protection derrière lui : la case voisine doit donc être faite dans la foulée.' },
        { t: 'Refroidir les étoffes précieuses', x: 'Soie, cachemire, plumes et fourrures préfèrent le froid. Bien emballées, elles y restent deux semaines au minimum. Nous vous indiquons quelles pièces y ont leur place et lesquelles relèvent plutôt du nettoyage à sec.' },
        { t: 'Déposer un insecticide au bon endroit', x: 'Quand les larves ont gagné les interstices, un produit professionnel est appliqué dans les fentes et derrière les meubles, par un titulaire du Certibiocide. Les étagères sont vidées avant et vous suivez la consigne de réintégration donnée sur place.' },
        { t: 'Observer avec des phéromones', x: 'L’odeur attire les mâles d’une espèce. Le piège ne traite rien, il renseigne : c’est notre sentinelle au milieu de la place, relevée pour savoir si une avenue reste ouverte.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation pour des mites à Versailles',
      items: [
        { t: 'Une direction dès le premier message', x: 'Vous ne videz pas toute la maison par précaution : l’image oriente la recherche vers la bonne pièce.' },
        { t: 'L’habitude du bâti ancien', x: 'Placards muraux, planchers, caves et combles sont inscrits dans la visite dès lors que l’accès est possible.' },
        { t: 'Un tarif annoncé avant la route', x: '120 € TTC au départ pour une pièce, sans majoration le soir ni le week-end.' },
        { t: 'Des étoffes ménagées', x: 'Vapeur, froid ou nettoyage à sec : le textile commande, et aucun vêtement ne reçoit d’insecticide.' },
        { t: 'Une arrivée sans enseigne', x: 'Sur demande, nous venons en véhicule banalisé, ce qui compte dans une petite cour partagée.' },
        { t: 'Un papier utile', x: 'Attestation pour votre bailleur, votre syndic ou un contrôle d’hygiène, et garantie d’un an.' },
      ],
    },
    attente: {
      titre: 'Mites à Versailles, avant notre venue : cinq gestes à faire, cinq à laisser de côté',
      faire: [
        'Marquer sur un plan sommaire **le point exact** où chaque papillon a été vu.',
        'Garder un **spécimen**, même mort, dans une petite boîte transparente.',
        'Mettre à part, dans un **sac bien fermé**, les denrées qui contiennent des fils.',
        'Emballer **séparément** les lainages troués et ceux qui paraissent intacts.',
        'Dégager l’accès à la **trappe du comble** ou à la porte de la cave.',
      ],
      eviter: [
        'Traiter soi-même une étagère à provisions avec un **aérosol insecticide**.',
        'Donner ou vendre un **tapis suspect** avant de savoir ce qu’il contient.',
        'Écraser les papillons sans chercher **d’où ils partent**.',
        'Déplacer les paquets douteux vers une **autre pièce** propre.',
        'Remettre en service une vieille **boîte de boules antimites**.',
      ],
      note: 'Vous hésitez entre les deux premières avenues ? Notre comparatif [mites alimentaires ou mites des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les met côte à côte.',
    },
    tarifsIntro: 'À Versailles, le montant tient à la longueur du trajet : une cuisine seule, une penderie seule, ou une maison à suivre de la cave au comble. Vous connaissez le prix du traitement avant de fixer le rendez-vous.',
    garantie: {
      titre: 'Garantie d’un an : que se passe-t-il si les mites reprennent l’avenue ?',
      paras: [
        'Dans les semaines qui suivent, un adulte retardataire peut encore éclore. Il n’appelle pas forcément un nouveau traitement : relevez simplement où il se trouvait et ce que montre le piège. La situation mérite un appel si vous découvrez une larve fraîche ou un dégât sur une pièce déjà vérifiée.',
        'Nous reprenons alors le plan de la première visite, case par case, pour voir laquelle a été sautée ou quelle source nouvelle est entrée. Un nouveau passage est organisé si besoin pendant **douze mois**. De votre côté, les bocaux restent fermés et aucun lainage porté ne rejoint l’armoire sans lavage.',
      ],
    },
    pros: {
      titre: 'Hôtels, commerces, bureaux de Versailles : les mites chez les professionnels',
      intro: 'Ville de tourisme et préfecture, Versailles accueille des visiteurs, des élèves et des administrations. Chaque local a sa direction dominante, et notre visite commence par celle-ci. Voir aussi notre page [professionnels](/professionnels).',
      items: [
        { t: 'Commerces de bouche', x: 'Halles, épiceries, restaurants : le règlement (CE) n° 852/2004 impose de lutter contre les nuisibles là où l’on manipule des denrées. Nous inspectons la réserve sèche, aidons à écarter les lots et remettons une attestation.' },
        { t: 'Hôtels et chambres d’hôtes', x: 'Tapis, rideaux de laine, plaids et oreillers de plumes suivent la deuxième avenue. Les chambres sont examinées entre deux séjours, avec un traitement à la vapeur sèche en premier choix.' },
        { t: 'Antiquaires et tapissiers', x: 'Un fauteuil garni de laine ou une tenture ancienne peut héberger des larves. Nous traitons les supports et le local, et nous recommandons d’isoler toute pièce qui arrive.' },
        { t: 'Bureaux et salles de cours', x: 'Coin café, tiroirs, moquette : une visite hors des horaires d’occupation permet de tout ouvrir, avec un devis établi pour l’ensemble du site.' },
      ],
    },
    prevention: {
      titre: 'Fermer les trois avenues : la prévention des mites à Versailles',
      items: [
        { t: 'Le grain sous verre', x: 'Farine, riz, noix et graines passent dans des récipients à joint. Un seul paquet touché reste alors un seul paquet perdu.' },
        { t: 'La laine propre', x: 'Aucun manteau ne part pour l’été sans lavage ou nettoyage à sec, puis housse close. La sueur est un signal pour les larves.' },
        { t: 'Le tapis retourné', x: 'Soulevez les bords pris sous les meubles et passez l’aspirateur au-dessous comme au-dessus.' },
        { t: 'Le décor surveillé', x: 'Épis, fleurs séchées, chapeaux de feutre et coussins de plumes se contrôlent comme des provisions ou des vêtements.' },
        { t: 'Le haut et le bas', x: 'Un regard au comble, un autre à la cave : un nid vide ou une couverture oubliée se repère en deux minutes.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Versailles (78000) : quand il faut prendre la bonne avenue tout de suite',
      paras: [
        'Un costume attendu pour une cérémonie, un buffet à servir, une chambre d’hôte louée le lendemain : ces situations donnent à une infestation un caractère d’**urgence**. Nous répondons tous les jours, soirs et jours fériés compris, au tarif annoncé.',
        'Composez le **07 68 07 72 19** ou envoyez l’image par WhatsApp. En attendant le créneau, un **exterminateur de mites** vous explique quoi isoler, quoi laisser en place et par quelle pièce la visite commencera.',
      ],
    },
    mairieNote: 'À Versailles, la **mairie** n’organise pas le traitement des mites chez un particulier. Adressez-vous à votre **bailleur** ou à votre **syndic** selon l’endroit où se trouve le foyer ; le service municipal d’hygiène peut être saisi si un logement dégradé entretient des insectes dans l’immeuble.',
  },
}

export default fiche
