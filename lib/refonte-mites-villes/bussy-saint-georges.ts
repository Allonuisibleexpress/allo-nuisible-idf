// Mites à Bussy-Saint-Georges (25/12/2026). Angle : la première fois. Une ville presque entièrement bâtie depuis 1991, des logements de premier occupant : la page parle à celui qui voit une mite pour la première fois et ne sait ni quoi penser, ni quoi faire.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/bussy-saint-georges.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77058', 'Bussy-Saint-Georges')
const INSEE = { label: 'Insee, dossier complet, Bussy-Saint-Georges (77058) : logements, période d’achèvement et ancienneté d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77058' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'C’est votre première mite ? Elle surprend toujours, surtout dans une ville où neuf résidences principales sur dix ont été bâties après 1990. Pas de vieille armoire, pas de cave voûtée, et pourtant un petit papillon au plafond. Voici ce qu’il annonce, ce que vous pouvez faire ce soir, et ce que nous faisons ensuite à Bussy-Saint-Georges.',
  societe: {
    titre: 'Société de désinsectisation à Bussy-Saint-Georges (77600) : votre première mite, expliquée',
    paras: [
      'D’abord, soyez rassuré sur un point : une mite ne dit rien de votre ménage. Elle est entrée avec un achat, un meuble ou un lainage. Ensuite, un mot de vocabulaire. Celle qui s’intéresse à votre farine est la **mite alimentaire**, celle qui s’intéresse à vos pulls est la **mite des vêtements**. Elles n’ont en commun que le nom. Notre **société de désinsectisation** commence toujours par vous dire laquelle vous avez, en regardant une simple photo.',
      'Bussy-Saint-Georges comptait 163 résidences principales en 1982 ; l’Insee en recense **11 504 en 2023**. Une telle jeunesse protège-t-elle ? Non. Les larves se moquent de l’année du permis de construire : elles veulent une denrée sèche ou une fibre animale, un coin tranquille et de la chaleur. Un appartement bien isolé, avec cellier et dressing, coche toutes les cases.',
      'Nous venons de Saint-Maurice par l’A4, sept jours sur sept. Nos techniciens possèdent le **Certibiocide** et ont l’habitude des questions de débutant. Il arrive aussi que la première mite n’en soit pas une. Des ailes tombées près d’une baie vitrée évoquent plutôt des [fourmis volantes à Bussy-Saint-Georges](/fourmis/bussy-saint-georges), et une bête brune sous l’évier relève des [cafards à Bussy-Saint-Georges](/cafards/bussy-saint-georges).',
    ],
  },
  chiffres: [
    { valeur: '90 %', texte: 'des résidences principales de Bussy ont été achevées entre 1991 et 2020. Le neuf n’empêche ni un paquet infesté, ni un tapis de famille.', source: INSEE },
    { valeur: '5,6 ans', texte: 'd’ancienneté moyenne pour les locataires : on arrive, on déballe, et une mite inconnue peut sortir d’un carton.', source: INSEE },
    { valeur: '300 œufs', texte: 'et parfois « seulement » 100 : voilà ce que peut laisser une femelle de mite alimentaire. Un premier papillon mérite donc une vraie recherche.', source: WIKI_EN_PLODIA },
    { valeur: '−18 °C', texte: 'pendant quatre jours : de quoi assainir un petit sachet de graines au congélateur, avant même notre visite.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Première mite à Bussy-Saint-Georges : d’où vient-elle, selon votre logement ?',
    intro: 'Un studio près du RER, une maison de l’avenue du Golf ou une bâtisse du vieux village n’accueillent pas les mites par la même porte. Repérez votre cas parmi ces cinq.',
    zones: [
      {
        nom: 'La gare et les immeubles du centre',
        texte: 'Résidences au-dessus, restaurants et boutiques au rez-de-chaussée : le premier réflexe est de soupçonner le commerce. Résistez-y une heure, le temps d’ouvrir vos propres paquets. Une mite de cuisine a de fortes chances d’être arrivée dans vos **courses**. Ce n’est qu’après avoir trouvé des denrées parfaitement saines, sans fil ni grumeau, qu’il devient raisonnable de penser à la gaine, au palier ou au local d’en bas.',
        photo: photoVille('bussy-saint-georges', 'gare.jpg', 'Grande verrière de la gare du RER A à Bussy-Saint-Georges', 'La **gare du RER A** : dans les immeubles alentour, une première mite vient plus sûrement d’un paquet que du restaurant d’en bas.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Bussy_Saint_Georges_-_Bussy-Saint-Georges_(FR77)_-_2024-07-20_-_3.jpg'),
      },
      {
        nom: 'Les résidences et leurs dressings',
        texte: 'Près de trois logements sur quatre sont des **appartements**. Placard coulissant, cellier, cuisine ouverte : ces volumes intégrés restent fermés et tièdes. Si votre première mite est dorée et sort du dressing, demandez-vous quel vêtement n’a pas quitté son cintre depuis l’emménagement. Le manteau de cérémonie, l’étole reçue en cadeau ou le bonnet du ski sont de meilleurs suspects que le pull de tous les jours.',
        photo: photoVille('bussy-saint-georges', 'promenade-oiseraie.jpg', 'Résidence blanche à balcons derrière une promenade plantée, à Bussy-Saint-Georges', 'Une **résidence buxangeorgienne** : dans un dressing fermé et tiède, le vêtement jamais porté attire la première mite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Oiseraie_-_Bussy-Saint-Georges_(FR77)_-_2025-08-01_-_1.jpg'),
      },
      {
        nom: 'L’avenue du Golf et les maisons à jardin',
        texte: 'Une maison ajoute des pièces auxquelles on ne pense pas lors d’une première alerte. Le garage, avec son sac de **croquettes**. La remise, avec les graines pour les mésanges. Les combles, avec un nid laissé par les oiseaux. Si vous découvrez des papillons en cuisine sans rien trouver dans les placards, élargissez la visite avant de douter de vos yeux : la source est peut-être à dix mètres, derrière une porte.',
        photo: photoVille('bussy-saint-georges', 'avenue-golf.jpg', 'Avenue plantée de grands arbres, l’avenue du Golf à Bussy-Saint-Georges', 'L’**avenue du Golf** : dans une maison, la première mite de cuisine peut venir du garage ou de la remise.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Golf_-_Bussy-Saint-Georges_(FR77)_-_2025-07-31_-_1.jpg'),
      },
      {
        nom: 'Le vieux village, autour de la tour-pigeonnier',
        texte: 'Seul 1 % des résidences principales datent d’avant 1919, et c’est surtout ici qu’on les imagine. Murs de pierre, dépendances, anciennes fermes : la **mite des vêtements** y trouve des plumes, du feutre ou du cuir dans des lieux où l’on passe peu. Votre première mite n’est alors pas forcément la première de la maison. Des trous anciens, déjà poussiéreux, sur un tapis roulé racontent une histoire commencée avant votre arrivée.',
        photo: photoVille('bussy-saint-georges', 'tour-pigeonnier.jpg', 'Tour ronde claire à chaînages de brique, l’ancien pigeonnier de Bussy-Saint-Georges', 'La **tour-pigeonnier** du vieux village : dans une dépendance, plumes et cuir nourrissent les larves de la mite des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tour-pigeonnier_Bussy_St_Georges_1.jpg'),
      },
      {
        nom: 'Les maisons au bord des champs et le Génitoy',
        texte: 'Un quart du territoire est encore en terres arables. Voir du blé depuis sa fenêtre donne une explication toute trouvée : « elles viennent du champ ». Rien ne permet de l’affirmer. En revanche, un **bouquet d’épis** cueilli lors d’une promenade et posé sur le buffet peut bel et bien nourrir des larves. Regardez votre décoration avant l’horizon, puis les denrées, puis les réserves de l’animal de la maison.',
        photo: photoVille('bussy-saint-georges', 'chemin-croix-blanche.jpg', 'Champ de blé et maisons derrière leurs murs de clôture, à la lisière de Bussy-Saint-Georges', 'Un **champ de blé** face aux maisons : rien ne dit que la mite vienne de la parcelle, mais un bouquet d’épis au salon peut la nourrir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Croix_Blanche_-_Bussy-Saint-Georges_(FR77)_-_2025-07-16_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Première mite à Bussy-Saint-Georges : comparez-la à ces quatre photos',
    intro: 'On n’a pas l’œil la première fois, c’est normal. Regardez la couleur, puis le comportement, puis l’endroit. Et si vous hésitez encore, nous tranchons gratuitement sur photo.',
    items: [
      {
        nom: 'Un papillon de deux couleurs, posé en cuisine',
        texte: 'C’est la **mite alimentaire**, aussi appelée pyrale des fruits secs. Sa première moitié d’aile est pâle, la seconde a la couleur du cuivre. Elle ne vous veut aucun mal et ne mange pas. Elle signale toutefois que des larves ont grandi dans un aliment proche, et qu’une ponte peut suivre.',
        photo: { ...PH_PYRALE, legende: 'Votre première **mite alimentaire** ressemble à ceci : claire devant, cuivrée derrière, tranquille sur un mur.' },
      },
      {
        nom: 'Un papillon sec, retrouvé dans un coin',
        texte: 'On croit à une poussière, puis on distingue des ailes. Même ternie, la **limite des deux couleurs** subsiste. Ne le jetez pas tout de suite : une photo nette de cet insecte immobile vaut mieux que dix images floues d’un papillon en vol. Notez ensuite s’il y en a d’autres, dans quel meuble, à quelle hauteur.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : immobile, elle se photographie bien et suffit pour l’identification.' },
      },
      {
        nom: 'Un éclair doré au fond du placard',
        texte: 'Vous écartez les cintres, quelque chose de blond détale : voilà la **mite des vêtements**. Elle mesure entre 7 et 10 mm et redoute la clarté, ce qui explique qu’on la voie si tard. L’adulte vit sans manger. Les quelque **quarante à cinquante œufs** d’une femelle donnent des larves qui, elles, ont faim de laine et de soie.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : si elle fuit dès que vous allumez, c’est probablement elle.' },
      },
      {
        nom: 'Pas de papillon, mais des trous',
        texte: 'La première rencontre se fait parfois sans l’insecte. Un pull ressorti en octobre montre des ouvertures irrégulières, de **petits tubes de soie** et des grains de la même couleur que la maille. Les larves ont travaillé dans le noir. Si vous ne voyez aucune soie, seulement des peaux velues, il s’agit d’un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage percé** : pour une première découverte, les trous arrivent parfois avant le papillon.' },
      },
    ],
  },
  local: {
    titre: 'Ce que l’on croit la première fois, et ce qui se passe vraiment',
    paras: [
      '**Le premier soir**, on écrase le papillon et l’on va dormir. C’est humain, et sans effet : l’université du Kentucky rappelle que supprimer les adultes ne règle rien aussi longtemps que l’aliment infesté reste en place. Faites plutôt une chose utile avant de vous coucher. Prenez une photo, puis ouvrez les trois paquets les plus anciens de votre placard. Vous saurez déjà si un traitement s’annonce.',
      '**Le premier week-end**, on vide, on lave, on se sent mieux. Un détail manque dans ce tableau : les larves ont pu sortir des paquets et grimper vers le plafond, où leurs cocons attendent. D’autres sont dans les trous de fixation des étagères. Le placard sent le propre et un papillon apparaît dix jours plus tard. Ce n’est pas une seconde invasion, c’est la fin de la première, si rien d’autre ne l’alimente.',
      '**Le premier mois**, on observe. Dans une pièce chauffée au-dessus de 20 °C environ, les générations peuvent se succéder même en hiver, avec un cycle typique de **50 jours**. Si vous comptez moins de papillons d’une semaine à l’autre, le tri a porté. Si leur nombre stagne ou grimpe, une source vous a échappé, et un traitement professionnel fait gagner un temps précieux.',
      '**La première saison**, pour la penderie, est plus trompeuse. Un cycle peut durer un mois ou s’étirer jusqu’à deux ans. Un seul pull troué, réparé et remis au même endroit, laisse croire que l’incident est clos. Les larves continuent sur le vêtement voisin, dans un pli, sous un col. Mieux vaut contrôler tout le compartiment dès la première maille cassée.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Bussy-Saint-Georges (77600) : à quoi ressemble une première intervention ?',
    etapes: [
      { t: 'Avant : vous nous montrez', x: 'Un message WhatsApp avec une ou deux photos, ou un appel. Nous disons ce que c’est et combien cela coûte : **120 € TTC et plus** pour une cuisine ou une penderie, un devis gratuit pour plusieurs pièces ou un local. La page [tarifs mites](/tarifs/mites) récapitule les cas.' },
      { t: 'À l’arrivée : nous regardons', x: 'Le technicien pose ses questions, puis inspecte denrées, textiles, angles, fentes et annexes. Vous pouvez rester à côté de lui. Il vous montre à quoi ressemblent une toile, un cocon, une crotte de larve.' },
      { t: 'Pendant : nous traitons', x: 'Les denrées perdues sont ensachées. L’**aspirateur** passe partout où une larve peut se glisser, la **vapeur sèche** suit sur les supports qui la tolèrent, et les textiles fragiles sont orientés vers le **froid**. Un **insecticide** ne sort du véhicule que si l’étendue le justifie, pour les fentes seulement, loin des assiettes, des vêtements et des oreillers.' },
      { t: 'Après : vous savez quoi surveiller', x: 'Un **piège à phéromones** indique si des mâles restent actifs. Le technicien vous explique quoi ranger après le traitement, quand, et à partir de quel signe nous rappeler. Attestation à la demande, **garantie 1 an** dans tous les cas.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Bussy-Saint-Georges (77600) : cinq premières fois types',
    cas: [
      { t: 'Le premier appartement', x: 'Situation type : un jeune couple stocke riz, pâtes et farine en grand format. Des vers apparaissent au plafond du coin cuisine. Rien de honteux, un seul sac est en cause. On l’évacue, on traite les angles et les étagères, et l’on repart avec des boîtes à joint et des quantités plus modestes.' },
      { t: 'Le premier hiver dans la maison', x: 'Imaginons des pulls ressortis d’un placard intégré et criblés de trous. La famille pensait l’avoir laissé vide de tout insecte. Un tapis rapporté d’un héritage reposait au fond. Il est assaini, le meuble aspiré puis passé à la vapeur, les lainages lavés ou mis au froid selon leur étiquette.' },
      { t: 'Le premier animal', x: 'Dans ce scénario, un lapin ou une perruche rejoint le foyer, et avec lui un sac de graines. Deux mois après, des papillons bicolores volent dans le couloir. Le sac part, la zone de la cage est aspirée sans produit, et la nouvelle réserve loge dans un seau étanche.' },
      { t: 'La première location', x: 'Supposons un studio loué meublé, avec un paquet de semoule laissé par l’occupant d’avant. Le locataire découvre les mites le deuxième jour. Il photographie, écrit au propriétaire, ne déballe pas ses courses. Une cuisine presque vide se traite alors dans de bonnes conditions.' },
      { t: 'Le premier contrôle d’un restaurant', x: 'Prenons un établissement fictif qui vient d’ouvrir. Un sac de cacahuètes grouille de larves la veille d’une inspection. Le lot est mis hors circuit, la réserve examinée et traitée hors service, un document écrit rejoint le classeur d’hygiène. Les livraisons suivantes sont ouvertes avant d’être rangées.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Bussy-Saint-Georges : qui paie, quand on n’y a jamais été confronté ?',
    paras: [
      'Posez-vous une question simple : **étaient-elles là avant moi ?** Si non, c’est-à-dire si elles viennent de vos provisions, d’un achat ou de votre garde-robe, le traitement se règle par vos soins. Propriétaire ou locataire, la réponse est identique.',
      'Si oui, vous n’avez pas à payer pour l’occupant précédent. La **loi du 6 juillet 1989**, article 6, prévoit que le bailleur délivre un logement où ne se trouve aucune espèce nuisible ou parasite. Service-public.fr l’indique aussi au sujet du logement décent. La preuve dépend de votre rapidité : quelques photos le jour de l’entrée, un courrier la même semaine.',
      'Reste le cas de l’immeuble, courant dans une ville de résidences. Un local commun, une gaine ou un logement vide peuvent abriter la source ; le **syndic** doit alors être saisi, et la désinsectisation des communs peut figurer dans les charges demandées aux locataires. Vous découvrez le sujet ? Notre article [nuisibles : locataire, bailleur ou syndic, qui paie](/blog/nuisibles-location-copropriete-qui-paie) part de zéro.',
    ],
  },
  faq: [
    { q: 'Je vois une mite pour la première fois : est-ce déjà une urgence ?', a: 'Pas forcément. Une mite unique appelle une vérification, pas la panique. L’**urgence** commence avec des larves dans plusieurs denrées, un textile de valeur attaqué ou une activité alimentaire touchée. Dans le doute, une photo nous permet de vous le dire.' },
    { q: 'Combien coûte un premier traitement contre les mites à Bussy-Saint-Georges ?', a: 'Comptez **120 € TTC** au départ, pour une cuisine ou une penderie. Une maison ou plusieurs pièces se chiffrent sur devis, gratuitement et avant toute visite ([exemples de tarifs](/tarifs/mites)).' },
    { q: 'Mon immeuble a moins de vingt ans : comment est-ce possible ?', a: 'Le bâtiment n’y est pour rien. L’insecte voyage dans les denrées, les tapis, les meubles d’occasion et les cartons. Une construction récente lui offre simplement la chaleur et des placards bien fermés.' },
    { q: 'Je n’ai aucun lainage : puis-je quand même avoir des mites des vêtements ?', a: 'C’est peu probable, à moins d’une couette en plumes, d’un feutre, d’un tapis ou d’un sac en cuir. Dans un intérieur tout en coton et synthétique, soupçonnez la mite de cuisine et regardez les ailes de plus près.' },
    { q: 'J’habite près du parc du Génitoy : les lacs favorisent-ils les mites ?', a: 'Aucun élément ne permet de le dire. Ces deux espèces ne dépendent pas de l’eau. Si vous trouvez de petits insectes après une promenade, comparez-les à nos photos : ils sont peut-être d’une tout autre famille.' },
    { q: 'Puis-je continuer à cuisiner pendant une infestation ?', a: 'Oui, avec des denrées contrôlées et rangées en boîtes closes. Écartez tout ce qui montre des fils, des grumeaux ou des larves. Le jour du traitement, le plan de travail doit être libre et la vaisselle à l’abri.' },
    { q: 'Mon enfant a croqué un biscuit où se trouvait un ver : que faire ?', a: 'Gardez votre calme. La mite alimentaire n’est associée à aucune maladie connue. Jetez le paquet, contrôlez ses voisins et surveillez votre enfant. Un médecin ou un pharmacien vous répondra si un symptôme apparaît ou s’il est allergique.' },
    { q: 'Faut-il prévenir les voisins de la résidence ?', a: 'Si vous avez trouvé la source chez vous, ce n’est pas indispensable, mais c’est courtois. Si vous ne trouvez rien et que les papillons persistent, c’est nécessaire : ils volent de cuisine en cuisine. Un mot au gestionnaire suffit pour commencer.' },
    { q: 'Un hôtel proche de l’A4 peut-il vous faire venir entre deux arrivées ?', a: 'Oui, l’horaire se cale sur le planning des chambres. Nous vérifions moquettes, plaids et rideaux, et nous privilégions la vapeur sèche là où le tissu l’accepte. Le devis tient compte du nombre de chambres.' },
    { q: 'Combien de temps attendre avant de vous appeler ?', a: 'N’attendez pas si vous voyez des larves. Pour un papillon seul, accordez-vous une semaine de contrôle des paquets et des angles. Un second papillon au cours de cette semaine justifie déjà une photo et un avis.' },
    { q: 'Comment distinguer une mite d’un moucheron ?', a: 'La mite est un vrai petit papillon. Fiez-vous à la couleur de ses ailes : grises et cuivrées en cuisine, dorées dans l’armoire. Notre [comparatif des deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) finit de lever le doute.' },
    { q: 'Que veut dire « se débarrasser des mites » pour un professionnel ?', a: 'Trouver ce qui les nourrit, l’ôter, supprimer larves et cocons alentour, puis vérifier dans la durée. Faire disparaître les papillons visibles n’est que la conséquence de ce travail, pas le travail lui-même.' },
    { q: 'J’ai acheté des pièges : est-ce un bon début ?', a: 'Pour savoir s’il y a des mâles, oui. Pour arrêter l’infestation, non : femelles, œufs et larves n’y touchent pas. Gardez-les comme témoins et consacrez votre énergie aux paquets, aux angles et aux textiles.' },
    { q: 'Ma grand-mère mettait des boules et du cèdre : avait-elle raison ?', a: 'Le cèdre agit rarement, d’après l’université du Kentucky. Les boules d’alors pouvaient contenir du paradichlorobenzène, sorti de la liste des biocides admis dans l’Union européenne en 2008. Laver, sécher et fermer donne de meilleurs résultats.' },
    { q: 'Puis-je mettre mes pulls au congélateur ?', a: 'Oui. Glissez-les dans un sac étanche et laissez-les au moins quatorze jours entre −18 et −20 °C. C’est long, mais bien toléré par la laine et la soie. Pour un vêtement lavable à chaud ou nettoyable à sec, inutile d’attendre.' },
    { q: 'Le technicien va-t-il pulvériser mes vêtements ?', a: 'Jamais. L’université du Kentucky le déconseille, pour l’habillement comme pour le lit. Quand un insecticide est utile, il se loge dans les joints du meuble vidé. Vos affaires, elles, sont lavées, refroidies ou traitées à la vapeur.' },
    { q: 'Dois-je quitter la maison le jour de l’intervention ?', a: 'Non pour la vapeur, l’aspiration et le tri. Avec un produit, la pièce concernée reste fermée pendant un délai que l’on vous indique. Prévoyez simplement de tenir animaux et jeunes enfants à l’écart de la zone de travail.' },
    { q: 'Les mites reviennent-elles chaque année ?', a: 'Pas si le traitement a supprimé la source et que les habitudes changent : boîtes hermétiques, lainages propres, tapis déplacés. Elles n’ont pas de saison dans un logement chauffé, et une nouvelle entrée par un achat reste possible. La garantie couvre un an.' },
    { q: 'Intervenez-vous autour de Bussy-Saint-Georges ?', a: 'Oui, dans tout le secteur de Marne-la-Vallée, en Seine-et-Marne et dans le reste de l’Île-de-France. Conditions, méthode et villes couvertes sont réunies sur la page [service contre les mites](/services/mites).' },
    { q: 'Comment réussir la photo de ma première mite ?', a: 'Attendez qu’elle se pose, approchez-vous sans flash et prenez-la de dessus. À défaut, envoyez le paquet ouvert ou le trou. Par WhatsApp ou au **07 68 07 72 19**, nous vous répondons avec un nom, un conseil et un prix.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Bussy-Saint-Georges', 'ville nouvelle, occupation des sols, patrimoine, gare'),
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
      titre: 'Se débarrasser des mites à Bussy-Saint-Georges (77600) : 7 choses à savoir la première fois',
      points: [
        '**Ce n’est pas une question de propreté** : elle est venue avec un achat ou un objet.',
        '**Deux couleurs** sur l’aile, cherchez en cuisine ; **dorée**, cherchez dans l’armoire.',
        '**Le papillon ne mange pas** : ce sont ses larves qu’il faut arrêter.',
        '**Une première recherche** porte sur les paquets anciens et les lainages oubliés.',
        '**Notre traitement** associe tri, aspiration, vapeur sèche, froid et, au besoin, un produit dans les fentes.',
        '**Le coût** débute à 120 € TTC, devis offert pour le reste ([tarifs mites](/tarifs/mites)).',
        '**Une réponse tous les jours**, sans supplément, puis un an de garantie.',
      ],
    },
    barometre: 'Rien n’est donné de mémoire : les durées, les tailles et les nombres d’œufs sont tirés des références placées après les questions. Pour une première lecture au calme : [les mites de la cuisine de A à Z](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, origine et prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Et si ce n’était pas une mite ? Avant de vider vos placards, faites un tour sur [identifier un nuisible en photo](/identifier-nuisible). Deux minutes suffisent pour écarter les principaux sosies.',
    methodes: {
      titre: 'Élimination des mites à Bussy-Saint-Georges : les cinq techniques, sans jargon',
      intro: 'Le jour du traitement, vous entendrez parler de vapeur, de froid ou de phéromones. Voici ce que chaque mot recouvre, et le moment où le technicien s’en sert.',
      items: [
        { t: 'Le tri accompagné', x: 'On ouvre chaque denrée avec vous. Vous apprenez à reconnaître un paquet habité et vous ne jetez que ce qui doit l’être.' },
        { t: 'L’aspiration fine', x: 'Un embout de quelques centimètres entre dans les perçages, les rails de porte coulissante et l’arête du plafond. C’est là que se tiennent les cocons.' },
        { t: 'La vapeur sèche', x: 'De l’eau portée à haute température, projetée en très faible quantité. Elle agit sur l’œuf comme sur la larve, sans produit, sur les surfaces résistantes.' },
        { t: 'Le froid prolongé', x: 'La solution des matières délicates. Le vêtement attend en sac fermé, assez longtemps pour que le froid atteigne le cœur de la maille.' },
        { t: 'Le produit professionnel', x: 'Un insecticide appliqué par un technicien Certibiocide, en petite quantité, dans des fentes hors de portée. Il complète un traitement, il ne le remplace pas.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation pour une première fois : ce qui change à Bussy',
      items: [
        { t: 'Aucune question n’est ridicule', x: 'Nous expliquons d’où viennent les mites, sans jugement et sans vocabulaire de spécialiste.' },
        { t: 'Un avis avant une facture', x: 'Si votre photo montre un insecte de passage, nous vous le disons et l’affaire s’arrête là.' },
        { t: 'Un prix sans surprise', x: 'Le tarif est communiqué avant la visite. Il reste le même un dimanche ou un jour férié.' },
        { t: 'Une inspection adaptée au neuf', x: 'Rails, plinthes creuses, îlot central, cellier : les cachettes d’un logement récent ne sont pas celles d’un vieux buffet, et le traitement en tient compte.' },
        { t: 'Un passage qui reste entre nous', x: 'Le véhicule peut venir sans inscription. Dans une résidence, la nouvelle n’a pas besoin de circuler.' },
        { t: 'Une année pour poser vos questions', x: 'La garantie court douze mois, et le technicien reste joignable si un papillon vous inquiète.' },
      ],
    },
    attente: {
      titre: 'Première mite à Bussy-Saint-Georges : vos premiers gestes, dans l’ordre',
      faire: [
        '**Photographier**, même mal, avant que l’insecte ne disparaisse.',
        'Ouvrir les paquets **les plus vieux**, puis ceux qui les touchent.',
        'Jeter ce qui est atteint dans un **sac noué**, hors du logement.',
        'Passer l’**aspirateur** dans les trous d’étagère et au plafond.',
        'Regarder l’envers du **vêtement que vous ne portez jamais**.',
      ],
      eviter: [
        'Vider toute la cuisine en **pleine nuit** : le tri se fait à la lumière.',
        'Acheter une **bombe** et l’utiliser près des aliments.',
        'Jeter un vêtement de valeur **sans avis**.',
        'Cacher le problème à votre **propriétaire** ou à votre gestionnaire.',
        'Racheter des provisions **avant** d’avoir assaini le meuble.',
      ],
      note: 'Votre première découverte est une petite larve poilue sur un tapis ? Ce n’est pas une mite. Faites connaissance avec [l’anthrène](/blog/anthrenes-origine-traitement), autre amateur de laine.',
    },
    tarifsIntro: 'Personne ne connaît le prix d’un traitement contre les mites avant d’en avoir besoin. À Bussy-Saint-Georges, il dépend du nombre de pièces, de l’espèce et des textiles à préserver. Demandez-le sur photo, la réponse n’engage à rien.',
    garantie: {
      titre: 'Et si je revois une mite après le traitement à Bussy ? La garantie, simplement',
      paras: [
        'Ne vous découragez pas au premier papillon. Un cocon tissé avant notre passage peut s’ouvrir plusieurs semaines après. S’il reste seul, tout se déroule comme prévu.',
        'Rappelez-nous si vous en voyez plusieurs, si une larve se montre ou si un nouveau trou apparaît. Vous êtes couvert pendant **un an**. Nous cherchons ce qui a échappé au premier regard et nous refaisons le traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Hôtels, restaurants et entreprises de Bussy-Saint-Georges face à une première mite',
      intro: 'Deux parcs d’activités au sud, des commerces autour de la gare, quatre hôtels d’après l’Insee : ici aussi, il y a une première fois. Mieux vaut l’avoir préparée.',
      items: [
        { t: 'Hôtellerie', x: '434 chambres recensées dans la commune : couvertures de laine, moquettes et doubles rideaux s’inspectent par étage, avec un compte rendu pour la direction.' },
        { t: 'Restaurants et commerces alimentaires', x: 'Le règlement (CE) n° 852/2004 oblige à prévenir et à maîtriser les nuisibles. Nous contrôlons la réserve sèche et vous remettons une attestation.' },
        { t: 'Entrepôts des parcs d’activités', x: 'Textiles, tapis, produits secs : contrôle des arrivages, mise à l’écart des palettes douteuses, traitement des joints et pièges numérotés.' },
        { t: 'Gestionnaires de résidences', x: 'Un seul interlocuteur pour le logement source et les voisins à vérifier. La marche à suivre se trouve sur la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Faire en sorte que cette première mite soit la dernière : cinq habitudes',
      items: [
        { t: 'Regarder avant de ranger', x: 'Un coup d’œil dans le sachet, une boîte à joint, et la denrée ne peut plus en contaminer une autre.' },
        { t: 'Acheter moins à la fois', x: 'Le grand format fait gagner quelques euros et perd parfois tout le placard. Prenez ce que vous consommez en quelques semaines.' },
        { t: 'Laver avant l’été', x: 'Aucun lainage ne rejoint le dressing sans être propre. La sueur est une invitation, même invisible.' },
        { t: 'Contrôler les objets d’occasion', x: 'Tapis, fauteuils, manteaux : l’inspection se fait à l’entrée, avec une lampe, avant de les mêler aux vôtres.' },
        { t: 'Bouger ce qui est fixe', x: 'Tiroir du bas, dessous de canapé, fond du cellier : un passage d’aspirateur aux changements de saison suffit à les garder visibles.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Bussy-Saint-Georges (77600) : vous ne savez pas quoi faire ?',
      paras: [
        'Appelez, tout simplement. Des larves dans les céréales du petit-déjeuner, une robe ancienne abîmée, une cuisine professionnelle qui ouvre dans quelques heures : l’**urgence** se traite d’abord par un conseil clair, sept jours sur sept, au tarif normal.',
        'Un **exterminateur** décroche au **07 68 07 72 19** et vous guide pas à pas : quoi isoler, quoi garder, quoi photographier. La date du traitement à Bussy-Saint-Georges se fixe pendant le même appel.',
      ],
    },
    mairieNote: 'Inutile d’appeler la **mairie** de Bussy-Saint-Georges pour des mites chez vous, elle ne traite pas les logements privés. Commencez par votre **propriétaire** ou votre **syndic** si la source n’est pas à vous. L’hygiène communale peut être alertée quand un logement insalubre ou un local abandonné envahit le voisinage d’insectes.',
  },
}

export default fiche
