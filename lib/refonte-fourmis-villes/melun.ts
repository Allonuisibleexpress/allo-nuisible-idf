import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

// Fourmis à Melun, refonte du 23/12/2026. Angle : l’immeuble partagé (voisins, gardien, bailleur, syndic : qui a vu quoi, qui agit).
// Faits : Insee RP 2023 (77288), geo.api.gouv.fr et article Wikipédia (Montaigu, Almont, Saint-Aspais, Saint-Liesne, Saint-Barthélemy,
// île Saint-Étienne et son jardin botanique, Saint-Ambroise et la gare, crues de 1910 et 2016, climat).
// 45,2 % = (3 182 + 5 730) / 19 724 ménages installés depuis moins de cinq ans.
// Écartés : centre de détention, hôpital transféré, cité démolie, personnes nommées, nom du programme de rénovation (presse).
const GEO = geo('77288', 'Melun')
const WIKI_VILLE = wiki('Melun', 'Seine et Almont, île Saint-Étienne, quartiers Montaigu, Almont, Saint-Aspais, Saint-Barthélemy, Saint-Liesne et Saint-Ambroise, climat')
const INSEE_MEL = { label: 'Insee, dossier complet, Melun (77288) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77288' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Au troisième, on accuse le deuxième ; au deuxième, on croit être seul concerné. Dans un immeuble de Melun, une colonie de fourmis peut avoir plusieurs adresses et un seul nid. Nous rassemblons les indices de chaque logement, nous identifions l’espèce et nous traitons à la source, avec un appât que les ouvrières portent jusqu’à la reine.',
  societe: {
    titre: 'Société de désinsectisation à Melun (77000) : une colonie ne lit pas les noms sur les portes',
    paras: [
      'Melun réunit **45 995 habitants** sur **8 km²** seulement, soit **5 746 habitants par km²** (Insee). On y partage donc bien des choses : un mur, un palier, une colonne d’eau, une cour. En 2023, **18 446 logements** sur 21 849 étaient des appartements. Lorsqu’une file de fourmis traverse une cuisine, la première question n’est pas « qu’avez-vous laissé traîner ? », mais « qui d’autre en a vu ? ».',
      'Cette question change le travail d’une **société de désinsectisation**. Si vous êtes seul touché, le nid se trouve peut-être derrière votre balcon ou sous votre fenêtre. Si trois logements superposés le sont, la gaine devient suspecte. Si le rez-de-chaussée est envahi et pas les étages, on regarde la cour. Avant de poser un gel, nous essayons d’obtenir ce petit plan de l’immeuble, même griffonné au dos d’une enveloppe.',
      'Nos techniciens arrivent de **Saint-Maurice** et portent la certification **Certibiocide**. Ils travaillent aussi en soirée, le samedi et le dimanche, quand les voisins sont là pour ouvrir. L’examen révèle parfois un autre occupant : voyez dans ce cas nos pages [cafards à Melun](/cafards/melun), [acariens à Melun](/acariens/melun) ou [souris à Melun](/souris/melun), qui demandent des méthodes bien différentes.',
    ],
  },
  chiffres: [
    { valeur: '84,4 %', texte: 'des logements melunais se trouvent en immeuble (Insee, 2023). Cette proportion ne mesure aucune infestation ; elle justifie simplement que l’on parle ici de paliers, de gaines et de gardiens.', source: INSEE_MEL },
    { valeur: '45,2 %', texte: 'des ménages occupent leur logement depuis moins de cinq ans (calcul d’après l’Insee, 2023). Les voisins changent, la mémoire de l’immeuble se perd : demandez au gestionnaire si des fourmis ont déjà été signalées.', source: INSEE_MEL },
    { valeur: '1,5 à 2,5 mm', texte: 'pour une ouvrière pharaon. Dans une salle de bains partagée à quatre, chacun peut l’avoir vue sans jamais songer à en parler aux autres.', source: WIKI_PHARAON },
    { valeur: '20 ans environ', texte: 'c’est ce que peut vivre une reine de fourmi noire. Dans un appartement qui changerait d’occupant tous les cinq ans, elle verrait passer quatre locataires.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Melun : cinq façons d’habiter, cinq façons de se coordonner',
    intro: 'Tour, maison de rue, promenade sur l’île, petite copropriété de bureaux, pente au-dessus de l’Almont : chaque secteur a ses voisinages. Nous les présentons avec la personne à prévenir et le premier endroit à examiner ensemble.',
    zones: [
      {
        nom: 'Montaigu : un signalement par cage d’escalier',
        texte: 'Ce grand ensemble du plateau nord a été lancé à la fin des années 1950. Wikipédia y mentionne **787 logements HLM**, deux tours de quatorze étages et deux barres. À cette échelle, un locataire ne peut pas savoir ce qui se passe quatre niveaux plus bas. Si plusieurs foyers voient des fourmis, un signalement commun au bailleur, avec étage et pièce, vaut mieux que dix appels séparés. Nous examinons ensuite les logements cités, les gaines et le local le plus proche.',
        photo: photoVille('melun', 'montaigu.jpg', 'Les immeubles du quartier Montaigu à Melun vus depuis Marché-Marais', 'Les immeubles de **Montaigu** : dans une cage d’escalier, noter l’étage de chaque observation aide à situer le nid.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Immeubles_montaigu_melun.jpg'),
      },
      {
        nom: 'Saint-Aspais : la porte cochère et la cour commune',
        texte: 'Dans le centre, la rue du Presbytère conserve des maisons anciennes et leurs porches de pierre. Une cour partagée est un territoire flou, que chacun traverse et dont personne ne se sent responsable. On peut y trouver des pots, des vélos, une porte de bois au bas usé. Nous regardons si la file part des pavés, d’une fente du mur ou de l’huisserie. Une grande fourmi près d’un bois noirci orienterait vers la **charpentière**, et vers une décision de tous les copropriétaires.',
        photo: photoVille('melun', 'portes-presbytere.jpg', 'Deux portes cochères en bois sous des arcs de pierre, dans une rue pavée du centre ancien de Melun', 'Deux **portes cochères** du centre ancien : quand le bas d’un vantail reste mouillé, son entretien concerne tous ceux qui passent dessous.', 'Grefeuille', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Melun15ruepresbyther.jpg'),
      },
      {
        nom: 'L’île Saint-Étienne : ce qui appartient à la promenade',
        texte: 'À la pointe ouest de l’île, un **jardin botanique** et une promenade pavée bordent la Seine. Des fourmis entre les pavés d’un espace public n’appellent aucune intervention de votre part. Pour un logement de l’île, le partage se fait au pas de la porte : dehors, la ville ; dedans, vous, votre bailleur ou votre copropriété. Nous vérifions donc le seuil, la grille d’aération et le premier mètre de façade, sans toucher au quai.',
        photo: photoVille('melun', 'pointe-ile-saint-etienne.jpg', 'La promenade pavée de la pointe ouest de l’île Saint-Étienne à Melun, au bord de la Seine', 'La **pointe de l’île Saint-Étienne** : entre ces pavés, les fourmis sont chez elles ; devant votre seuil, on peut en discuter.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:OUEST_ILE_ST_ETIENNE_A_MELUN_2005.jpg'),
      },
      {
        nom: 'Saint-Barthélemy : des bureaux et des logements mêlés',
        texte: 'La **préfecture** occupe l’ancienne abbaye Saint-Père, avec des jardins et des bâtiments plus récents. Dans les immeubles d’un quartier administratif, un cabinet peut côtoyer un appartement. Le premier ferme à dix-huit heures, le second dîne à vingt. Des fourmis dans le coin café du premier et sous l’évier du second peuvent relever de la même piste. Nous proposons alors un seul rendez-vous, calé sur un moment où les deux portes sont ouvertes.',
        photo: photoVille('melun', 'prefecture.jpg', 'L’hôtel de la préfecture de Seine-et-Marne, ancienne abbaye Saint-Père, à Melun', 'L’hôtel de la **préfecture**, dans l’ancienne abbaye : pour les immeubles voisins, bureaux et logements gagnent à fixer un rendez-vous commun.', 'Maxime Folschette', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_pr%C3%A9fecture_Seine-et-Marne_abbaye_Saint-P%C3%A8re_Melun.JPG'),
      },
      {
        nom: 'Saint-Liesne et l’Almont : la haie que l’on se partage',
        texte: 'Surtout résidentiel, **Saint-Liesne** suit la côte au pied de laquelle coule l’Almont. Melun compte **3 105 maisons** en tout (Insee, 2023), et la question du voisinage y prend une autre forme : une clôture en bois, un muret mitoyen, une haie dont chacun taille un côté. Une colonie installée sous la limite peut visiter deux cuisines. Le traitement se fait chez celui qui appelle, au point d’entrée, mais la réparation du mur ou du poteau se discute à deux.',
        photo: photoVille('melun', 'almont-passerelle.jpg', 'Une passerelle de bois au-dessus de l’Almont à Melun, entre deux berges gazonnées', 'Une **passerelle de bois sur l’Almont** : entre voisins aussi, un ouvrage de bois exposé à la pluie se surveille des deux côtés.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Almontmelun2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle fourmi dans votre immeuble de Melun ? Quatre espèces et leur voisinage',
    intro: 'Toutes ne concernent pas vos voisins de la même manière. L’une vient du dehors et choisit une cuisine, une autre peut circuler dans les murs, une troisième parle surtout de la charpente. Repérez la vôtre avant de sonner à toutes les portes.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger) : l’affaire du rez-de-chaussée',
        texte: 'Avec ses **3 à 5 mm** et sa couleur sombre, elle est facile à voir. Son nid est au sol, dans une cour, un massif ou sous un dallage, et peut abriter **5 000 à 15 000** fourmis selon la saison. Les logements bas et les balcons fleuris sont les premiers visités. Un seul foyer peut la voir passer pendant que les autres n’en croisent aucune : inutile, dans ce cas, d’alerter tout l’escalier.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : une cour ou un massif d’immeuble lui suffit, et l’appartement du bas reçoit la visite.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis) : l’affaire de tous',
        texte: 'Jaune pâle, à peine **1,5 à 2,5 mm**, elle passe l’année dans les immeubles, les hôpitaux et les résidences chauffées. C’est l’espèce qui réclame le plus de coordination, puisque le bâtiment lui-même devient son habitat. Pulvériser dans un seul appartement tue quelques ouvrières et laisse le nid où il est. Identifier, comparer les étages, poser un appât adapté : l’ordre a son importance, et la discrétion entre voisins n’aide personne.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : si vous la reconnaissez dans un immeuble melunais, parlez-en au gestionnaire avant d’acheter un aérosol.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda) : l’affaire du bâtiment',
        texte: 'Ouvrières de **7 à 15 mm**, reine d’environ **19 mm**, envol surtout en mai et en juin : elle ne passe pas inaperçue. Elle creuse un bois **humide ou abîmé**, et ce bois appartient parfois à la copropriété, comme une charpente, un porche ou une menuiserie commune. De la sciure sur un palier du dernier étage se signale donc au syndic, photo à l’appui, sans attendre la prochaine assemblée.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sciure sous un porche ou sous les toits, c’est la copropriété qu’il faut prévenir.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium) : l’affaire de la cour',
        texte: 'Petite et brun foncé, elle s’établit sous les pavés, les dalles et les pelouses d’une résidence. Elle ne justifie aucun courrier si elle reste dans l’allée. En revanche, une piste qui passe sous la porte du hall ou sous celle d’un logement en rez-de-jardin mérite un traitement limité au seuil et un joint remis à neuf.',
        photo: { ...PH_TETRAMORIUM, legende: '**Tetramorium** : une habitante de la cour pavée, à traiter seulement si elle passe la porte du hall.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Melun : ce que la vie en immeuble change au problème',
    paras: [
      'À Melun, **68,5 %** des ménages sont locataires et **32,3 %** vivent dans un logement HLM loué vide (Insee, 2023). Cela signifie que l’habitant qui voit les fourmis n’est généralement pas celui qui décide des travaux. Entre les deux, il y a un gestionnaire, un gardien, un formulaire. Une bonne description fait gagner du temps à tout le monde : pièce, étage, date, photo. « Il y a des bêtes » ne permet à personne d’envoyer la bonne équipe.',
      'Les époques de construction se côtoient aussi. L’Insee dénombre **6 018** résidences principales achevées entre 1971 et 1990 et **5 034** entre 1946 et 1970, contre **866** d’avant 1919. Dans un immeuble des années 1960, une même colonne d’eau dessert tous les étages. Dans une maison ancienne découpée en appartements, c’est un plancher qui relie deux foyers. Nous adaptons la recherche : trappe de gaine d’un côté, plinthes et parquet de l’autre.',
      'La Seine et l’Almont font partie du paysage, et la ville garde le souvenir des crues de **1910** et de **2016** (Wikipédia). Une fourmilière ne s’explique pas par un fleuve. Mais après une infiltration ou une cave inondée, un bois qui n’a jamais séché peut convenir à la charpentière. Si votre immeuble a connu ce genre d’épisode, dites-le-nous : cela nous évitera de chercher au mauvais étage.',
      'Le climat, enfin, est décrit comme océanique altéré, avec un hiver froid et peu de pluie au printemps. Quand les jours rallongent, les massifs se réveillent et les fenêtres s’ouvrent. Des fourmis ailées peuvent alors apparaître dans un escalier commun. Si elles viennent de la cour, l’affaire s’arrête là. Si elles sortent d’un mur, photographiez l’endroit et lisez notre article sur les [fourmis volantes dans la maison](/blog/fourmis-volantes-maison).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Melun (77000) : un déroulé pensé pour plusieurs portes',
    etapes: [
      { t: 'Réunir les observations', x: 'Une photo de l’insecte, votre étage et, si possible, la réponse de deux voisins : envoyez-nous cela par WhatsApp. Un appartement seul se traite **dès 120 € TTC**. Pour plusieurs logements, une copropriété, une maison ou un commerce, le traitement fait l’objet d’un devis gratuit. Les repères de prix sont sur la page [tarifs fourmis](/tarifs/fourmis).' },
      { t: 'Vérifier l’espèce et l’étendue', x: 'Le technicien examine d’abord le logement le plus touché, puis ceux qui l’entourent lorsqu’on lui ouvre. Il suit les files, soulève les trappes, regarde les bas de porte. À la fin, une chose est claire : il s’agit d’un problème privé, d’un problème commun, ou des deux. L’appât est choisi ensuite, jamais avant.' },
      { t: 'Appâter partout où la colonie se nourrit', x: 'Le **gel professionnel** est réparti sur les passages repérés, en petites quantités. Les ouvrières le transportent au nid et le donnent à la reine, ce qui mène à l’élimination de la colonie. Un voisin qui pulvérise en même temps peut tout gâcher : nous laissons une consigne simple à faire circuler. Un nid accessible est traité directement.' },
      { t: 'Contrôler, fermer, attester', x: 'La baisse est en général nette sous **48 heures**, et la fin peut demander quelques semaines. Nous colmatons les accès, contrôlons et effectuons un second passage si besoin. L’attestation indique ce qui a été traité ; elle sert au bailleur, au syndic ou à l’hygiène. La garantie est d’**un an** sur ces zones.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Melun (77000) : cinq situations types entre voisins',
    cas: [
      { t: 'Situation type 1 : trois salles de bains superposées', x: 'Aux deuxième, troisième et quatrième étages, les mêmes points jaunes près de la baignoire. Le premier réflexe serait de traiter trois fois séparément. Nous préférons un passage unique avec le gestionnaire : trappes de gaine ouvertes, gel dans chaque logement, et consigne commune de ranger les aérosols.' },
      { t: 'Situation type 2 : le balcon fleuri du premier', x: 'Une seule cuisine est visitée, celle dont les jardinières touchent le mur. Les voisins ne voient rien. La file monte de la cour, contourne un pot et entre par la fenêtre. Un point de gel, un pot déplacé et un joint suffisent. Personne d’autre n’a besoin d’être dérangé.' },
      { t: 'Situation type 3 : de la sciure dans la cage d’escalier', x: 'Au dernier palier, une poudre claire réapparaît chaque semaine sous une poutre. Le syndic mandate l’exterminateur, qui identifie la charpentière et traite les galeries. Un couvreur doit ensuite trouver l’infiltration. Sans lui, le bois resterait humide et le sujet reviendrait à l’assemblée suivante.' },
      { t: 'Situation type 4 : la colocation où chacun range à sa façon', x: 'Quatre étagères, quatre paquets de céréales, un seul fermé. La colonne a choisi. Nous traitons la fissure derrière la gazinière et proposons une règle courte : boîtes étanches pour tous, évier vide le soir, aucun coup d’éponge sur le gel. Les fourmis se moquent de savoir à qui était le miel.' },
      { t: 'Situation type 5 : le commerce et l’appartement du dessus', x: 'Une boutique alimentaire du centre voit passer des fourmis noires le matin, l’occupant du premier le soir. Les deux partagent une descente d’eau et une cour. L’examen commun montre une seule entrée. Le traitement se fait après la fermeture, puis l’attestation est remise à chacun pour sa partie.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis en immeuble à Melun : bailleur, syndic ou locataire, qui prend la main ?',
    paras: [
      'Commencez par le **logement**. S’il est loué, l’article 6 de la loi du 6 juillet 1989 impose au bailleur de le fournir décent, ce qui exclut une infestation de nuisibles. Lorsque les fourmis étaient là à votre arrivée, ou qu’elles sortent d’un défaut du bâti, c’est vers lui qu’il faut se tourner. Un courriel avec la date, la pièce et une image vaut mieux qu’un message vocal dont il ne restera rien.',
      'Passez ensuite au **palier**. Une gaine, une cour, un hall ou une cave commune relèvent du syndic en copropriété, du bailleur dans un immeuble locatif. La désinsectisation des parties communes compte parmi les charges qui peuvent être récupérées auprès des locataires. Cela ne vous empêche pas de demander sur quelle base la dépense a été répartie et de consulter les justificatifs.',
      'Reste le cas du **voisin** qui ne répond pas ou refuse d’ouvrir. Évitez l’affrontement, laissez une trace écrite et passez par le gestionnaire. Si la situation se bloque, l’ADIL ou un conciliateur de justice peuvent vous orienter sans frais. L’article [nuisibles en location et copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) aide à faire la part entre le privé et le commun.',
    ],
  },
  faq: [
    { q: 'Dois-je prévenir mes voisins si j’ai des fourmis dans mon appartement à Melun ?', a: 'Oui, si elles sont très petites et claires, ou si elles sortent d’une gaine. Une simple question sur le palier suffit : « en voyez-vous aussi, et où ? » Pour quelques fourmis noires venues d’un balcon, commencez par traiter votre propre entrée.' },
    { q: 'Mon voisin refuse d’ouvrir au technicien : le traitement est-il perdu ?', a: 'Non. Nous traitons les logements accessibles et les passages communs autorisés par le gestionnaire. Le résultat peut toutefois demander plus de temps si le nid se trouve derrière la porte fermée. Gardez une trace écrite des demandes : elle aidera le syndic ou le bailleur à relancer.' },
    { q: 'Je loue à Montaigu : à qui signaler des fourmis dans la gaine ?', a: 'Au bailleur, par le canal qu’il met à disposition, puis par écrit si rien ne bouge. Précisez l’entrée, l’étage et la trappe concernée. Si d’autres foyers sont touchés, joignez leurs observations avec leur accord. Un signalement groupé décrit mieux l’étendue du problème.' },
    { q: 'Quel budget pour traiter des fourmis dans un trois-pièces à Melun ?', a: 'Un appartement est traité **à partir de 120 € TTC**. Le trois-pièces est d’ailleurs le format le plus répandu de la ville, avec 6 900 résidences principales (Insee, 2023). Pour plusieurs logements ou des parties communes, le prix est fixé sur devis, gratuitement.' },
    { q: 'Les fourmis peuvent-elles passer d’un immeuble à l’autre à Melun ?', a: 'Elles le peuvent quand deux bâtiments se touchent, comme dans le centre ancien, ou partagent une cour. Cela reste une hypothèse à vérifier en suivant la file. Le malentendu classique consiste à accuser le bâtiment voisin sans avoir regardé sous sa propre fenêtre.' },
    { q: 'La cour pavée de notre copropriété est pleine de fourmis : faut-il voter un traitement ?', a: 'Pas si elles restent entre les pavés. Au sol, elles aèrent la terre et recyclent des débris, selon l’université du Kentucky. Un vote se justifie si elles entrent dans le hall, une cave ou plusieurs logements. Le devis peut alors viser les seuils plutôt que la cour entière.' },
    { q: 'J’habite une maison à Saint-Liesne : le nid est sous la haie mitoyenne, que faire ?', a: 'Traitez l’entrée de votre maison, c’est ce qui dépend de vous. Prévenez votre voisin si l’on doit accéder à son côté ou réparer un muret commun. Une haie taillée et un pied de mur dégagé profitent aux deux jardins, sans qu’il faille chercher un responsable.' },
    { q: 'La crue de 2016 peut-elle expliquer des charpentières dans mon immeuble ?', a: 'Pas directement, dix ans après. Une pièce de bois mal séchée ou une infiltration plus récente sont des causes plus plausibles. Indiquez-nous si votre rez-de-chaussée ou votre cave ont été mouillés : nous sonderons les bois accessibles, les bas de portes et les plinthes.' },
    { q: 'Près de la gare, je sous-loue une chambre : qui doit appeler ?', a: 'La personne qui vous loue la chambre doit être informée en premier, par message écrit. Elle verra ensuite avec le propriétaire. De votre côté, fermez les aliments, photographiez l’insecte et n’utilisez pas de bombe. Nous pouvons intervenir une fois l’accord donné pour l’accès au logement.' },
    { q: 'Nos bureaux partagent un étage avec des logements : comment organiser la venue ?', a: 'Choisissez un créneau de fin de journée, quand les occupants rentrent et que l’équipe peut encore ouvrir. Un seul interlocuteur par local suffit. Nous examinons les deux côtés à la suite et remettons une attestation distincte, ce qui simplifie la comptabilité de chacun.' },
    { q: 'Que mettre sur l’affiche du hall pour prévenir l’immeuble ?', a: 'Quatre lignes : la date du passage, les étages concernés, la demande de ranger les aliments et celle de **ne pas pulvériser** d’insecticide. Évitez de nommer un appartement. Le but est de réunir des observations, pas de désigner un coupable.' },
    { q: 'Pourquoi les fourmis sont-elles revenues après le passage d’un seul locataire à la bombe ?', a: 'Parce que les ouvrières visibles ne sont qu’une partie de la colonie. L’université de Californie explique que ces produits n’atteignent pas le nid. Dans un immeuble, la file peut simplement ressortir ailleurs, et c’est le logement d’à côté qui croit alors découvrir le problème.' },
    { q: 'Un fumigène dans la cave commune serait-il efficace ?', a: 'Nous le déconseillons. D’après l’université du Kentucky, ces diffuseurs automatiques n’atteignent pas les insectes cachés. Il faudrait en plus prévenir tous les occupants et protéger ce qui est entreposé. Un gel posé sur la piste demande moins d’efforts et vise la reine.' },
    { q: 'Comment reconnaître la pharaon sans loupe ?', a: 'Prenez une photo en mode gros plan, à côté d’une pièce d’un centime. Si l’insecte est jaune pâle et paraît minuscule, conservez-le dans du ruban adhésif transparent. Comparez ensuite avec notre page sur les [fourmis d’Île-de-France](/fourmis) ou envoyez-nous l’image.' },
    { q: 'Combien de temps faut-il pour toute une cage d’escalier ?', a: 'La pose dépend du nombre de logements ouverts. L’effet, lui, suit le rythme des ouvrières : nettement moins de fourmis en cinq à dix jours avec un appât, selon l’université de Californie, et parfois plusieurs semaines pour la colonie entière. Un contrôle confirme l’arrêt.' },
    { q: 'Avec des enfants et des animaux dans plusieurs logements, comment procédez-vous ?', a: 'Nous demandons l’information pour chaque appartement avant de poser le gel. Les gouttes sont placées dans une gaine, derrière une plinthe ou sous un meuble fixe, à des endroits inaccessibles. Chaque occupant sait où elles se trouvent et ce qu’il ne faut pas nettoyer.' },
    { q: 'Pouvez-vous intervenir en urgence quand un seul logement est envahi ?', a: 'Oui, une urgence se traite sept jours sur sept. Une chambre de nourrisson ou des insectes qui sortent d’un mur justifient de traiter ce logement sans attendre les autres. La recherche dans l’immeuble se poursuit ensuite avec le gestionnaire. Téléphone : **07 68 07 72 19**.' },
    { q: 'Et si je quitte Melun pour une commune voisine, intervenez-vous aussi là-bas ?', a: 'Oui. Dammarie-les-Lys a sa propre page [fourmis à Dammarie-les-Lys](/fourmis/dammarie-les-lys), et nous allons également au Mée-sur-Seine et à Vaux-le-Pénil, deux communes qui touchent Melun. La méthode reste celle de notre page [traitement des fourmis](/services/fourmis).' },
    { q: 'Que couvre la garantie dans un immeuble ?', a: 'Elle couvre **un an** les zones traitées et mentionnées sur l’attestation. Si un appartement n’a pas été ouvert, il n’en fait pas partie. C’est une bonne raison de faire participer les voisins dès le départ. En cas de retour, une photo et l’étage nous permettent de reprendre la recherche.' },
    { q: 'Le gardien peut-il préparer votre venue ?', a: 'Son aide est précieuse : il connaît les trappes, les fuites passées et les horaires. Avec l’accord du gestionnaire, il peut réunir les observations, ouvrir les locaux et afficher la date. Il n’a en revanche aucun produit à poser lui-même, le traitement revient à un technicien certifié.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_MEL, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Fourmis dans un immeuble à Melun (77000) : 7 points à afficher dans le hall',
      points: [
        '**Demandez autour de vous** : un étage touché ou quatre, ce n’est pas la même recherche.',
        '**Petites et jaune pâle** : prévenez le gestionnaire, la pharaon peut occuper le bâtiment.',
        '**Noires, près d’un balcon ou d’une cour** : le nid est probablement au sol.',
        '**Sciure sous un bois commun** : c’est au syndic d’agir, photo à l’appui.',
        '**Aucun aérosol** chez les uns pendant que le gel travaille chez les autres.',
        '**Un appartement dès 120 € TTC**, plusieurs logements ou parties communes sur devis ([tarifs](/tarifs/fourmis)).',
        '**Un an de garantie** sur les zones traitées, attestation remise à chaque commanditaire.',
      ],
    },
    barometre: 'Les données de biologie proviennent d’universités et d’encyclopédies, celles du logement de l’Insee. Aucune ne permet de classer les quartiers de Melun selon leurs fourmis, et nous ne le faisons pas : seul l’examen d’un bâtiment renseigne sur ce bâtiment.',
    interventionNote: 'Avant d’alerter tout l’immeuble, assurez-vous qu’il s’agit bien de fourmis grâce à notre [aide à l’identification](/identifier-nuisible). Le déroulement technique, valable pour un logement comme pour une résidence, est présenté sur la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Éliminer les fourmis d’un immeuble à Melun : cinq outils à combiner',
      intro: 'Un traitement anti-fourmis réussi en collectif tient autant à l’organisation qu’au produit. Voici les outils dont nous disposons, avec pour chacun la personne qui peut faciliter son usage.',
      items: [
        { t: 'Le plan des étages', x: 'Une croix par observation, une couleur par type de fourmi. En cinq minutes, un gardien ou un voisin motivé peut faire apparaître une colonne verticale ou un point isolé. C’est le document le plus utile que l’on puisse nous tendre à l’arrivée.' },
        { t: 'Le gel appât', x: 'Il se pose dans chaque logement concerné et dans les gaines accessibles. Son intérêt est de voyager : ce sont les ouvrières qui le mènent là où aucun technicien ne peut passer la main. L’occupant n’a qu’une mission, le laisser en place.' },
        { t: 'Le traitement du nid extérieur', x: 'Si la fourmilière se trouve dans un massif ou sous une dalle au pied du bâtiment, elle peut être traitée avec l’accord du gestionnaire. L’opération reste localisée et n’a pas pour but de vider la cour de ses insectes.' },
        { t: 'Le rebouchage des passages', x: 'Tour de tuyau, trappe mal jointe, bas de porte du hall : une fois la file éteinte, ces ouvertures se ferment. L’université du Kentucky conseille d’en faire autant pour les seuils, les fenêtres et les câbles. Le privé et le commun sont listés séparément.' },
        { t: 'La réparation du bois', x: 'Une menuiserie commune qui abrite des charpentières ne se règle pas au gel seul. Après le traitement des galeries, il faut supprimer l’humidité et changer la partie atteinte. Le syndic peut joindre notre attestation à sa demande de travaux.' },
      ],
    },
    pourquoi: {
      titre: 'Allo Nuisible IDF à Melun : ce que nous apportons à un immeuble qui a des fourmis',
      items: [
        { t: 'De la méthode entre les étages', x: 'Nous cherchons à comprendre l’étendue avant de chiffrer. Un logement isolé ne paie pas pour une colonne entière, et l’inverse est vrai aussi.' },
        { t: 'Des mots simples', x: 'Occupants, gardien, gestionnaire : chacun reçoit la même explication et la même consigne, sans jargon ni reproche.' },
        { t: 'Des horaires partagés', x: 'Le soir et le week-end, les portes s’ouvrent plus facilement. Nous intervenons sept jours sur sept, véhicule sans marquage sur demande.' },
        { t: 'Une compétence vérifiable', x: 'Tous nos techniciens sont titulaires du Certibiocide. Les appâts sont dosés, localisés et montrés aux occupants.' },
        { t: 'Des papiers en ordre', x: 'Devis gratuit avant, attestation après. Un locataire peut la transmettre à son bailleur, un commerçant la présenter lors d’un contrôle.' },
        { t: 'Un engagement dans la durée', x: 'Un an de garantie sur les zones traitées, avec contrôle et complément si la colonie donne de nouveaux signes.' },
      ],
    },
    attente: {
      titre: 'Avant le passage du technicien à Melun : mobiliser l’immeuble sans affoler personne',
      faire: [
        'Interroger les **voisins** du dessus, du dessous et du palier.',
        'Noter l’**étage** et la pièce de chaque observation.',
        'Demander l’accès aux **gaines** et aux locaux communs.',
        'Ranger les **aliments** ouverts dans chaque logement.',
        'Prévoir une **personne** pour ouvrir en votre absence.',
      ],
      eviter: [
        'Accuser un **voisin** sur l’affiche du hall.',
        'Pulvériser dans l’**escalier** la veille.',
        'Boucher une **trappe** que personne ne pourra rouvrir.',
        'Laisser le **local à poubelles** déborder le jour dit.',
        'Commander **trois traitements** différents pour un seul nid.',
      ],
      note: 'Votre cuisine est la seule touchée pour l’instant ? Appliquez déjà les conseils de l’article [des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser), ils sont compatibles avec la pose d’un appât.',
    },
    tarifsIntro: 'À Melun, nous chiffrons différemment un appartement isolé, une série de logements reliés par une gaine et une maison avec jardin. Dites-nous combien de portes sont concernées et qui passe commande : le devis sera adressé à la bonne personne.',
    garantie: {
      titre: 'Garantie d’un an à Melun : ce qu’elle couvre dans un logement et dans les communs',
      paras: [
        'La garantie suit l’attestation. Un appartement traité est couvert **un an** pour les pièces indiquées ; une gaine traitée à la demande du syndic l’est au titre de cette commande. Conservez le document avec les photos, et demandez une copie au gestionnaire si l’intervention a été organisée par lui.',
        'Si une file réapparaît, nous regardons où. Dans une zone traitée, nous revenons et complétons. Deux étages plus haut, dans un logement qui n’avait pas ouvert, il faudra d’abord vérifier s’il s’agit de la même colonie. Prévenez-nous tôt, avant qu’un occupant ne sorte sa bombe : une piste intacte se lit bien mieux.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, commerces et bureaux de Melun : traiter les fourmis en bonne intelligence',
      intro: 'En ville, un professionnel partage en général un mur avec quelqu’un. Notre traitement l’aide à régler ce qui dépend de lui, et à formuler clairement ce qui dépend des autres.',
      items: [
        { t: 'Gestionnaires d’immeubles', x: 'Transmettez-nous la liste des signalements, même incomplète. Nous proposons un devis qui distingue les logements des parties communes, avec un gel posé dans les deux si l’examen le justifie.' },
        { t: 'Restaurants et métiers de bouche', x: 'Le règlement (CE) 852/2004 attend de vous une maîtrise des nuisibles. Traitement après le service, gel éloigné des denrées, attestation : votre part est faite, même si la cour est commune.' },
        { t: 'Bureaux et administrations', x: 'Un coin café et des tiroirs à biscuits suffisent à entretenir une piste. Le traitement se fait avant l’ouverture ou en soirée, et nous laissons aux équipes une consigne en trois lignes.' },
        { t: 'Foyers et résidences', x: 'Quand chacun cuisine de son côté, les sources de nourriture se multiplient. Les chambres signalées et les cuisines partagées sont examinées dans la même intervention, en lien avec le responsable du site.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis en collectif à Melun : cinq règles faciles à partager',
      items: [
        { t: 'Un signalement tôt', x: 'Une photo envoyée au gestionnaire dès la première file évite d’avoir à reconstituer l’histoire six mois plus tard.' },
        { t: 'Des poubelles closes', x: 'Couvercles fermés et sacs noués dans le local commun. Une coulure de soda nourrit une piste pendant plusieurs jours.' },
        { t: 'Des balcons aérés', x: 'Pots surélevés, soucoupes vidées, feuillage décollé du mur : le voisin du dessus vous en remerciera également.' },
        { t: 'Des trappes jointives', x: 'Après un dépannage de plomberie, demandez que la trappe soit refermée correctement. Le trou oublié sert à tous les insectes du bâtiment.' },
        { t: 'Un tour des bois communs', x: 'Une fois par an, avec le conseil syndical, regardez porche, charpente accessible et bas de portes. Le bois sombre et tendre se répare avant que les fourmis ne le trouvent.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Melun (77000) : un logement envahi, un immeuble à prévenir',
      paras: [
        'Certaines situations ne laissent pas le temps d’une assemblée. Fourmis dans un berceau, insectes ailés qui jaillissent d’une cloison, commerce qui ouvre au matin : ce sont des **urgences**, et elles se traitent logement par logement. Protégez la nourriture et l’enfant, laissez la file visible, puis appelez.',
        'Le **07 68 07 72 19** répond tous les jours, soirée et week-end compris ; WhatsApp permet d’envoyer les images. Annoncez le nombre d’étages concernés et la personne qui pourra ouvrir les parties communes. Notre exterminateur saura ainsi s’il vient pour une cuisine ou pour toute une colonne.',
      ],
    },
    mairieNote: 'La ville de Melun entretient ses rues, ses quais et ses jardins publics. Pour un immeuble, adressez-vous d’abord au bailleur ou au syndic. Si un logement devient insalubre malgré vos courriers, la mairie peut être saisie, avec les photos et les copies de vos échanges.',
  },
}
export default fiche
