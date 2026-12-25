// Mites à Rosny-sous-Bois (25/12/2026). Mites alimentaires ET mites des vêtements.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/rosny-sous-bois.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93064', 'Rosny-sous-Bois')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Où l’avez-vous vue ? Que mange-t-elle ? Dans combien de pièces ? Avant de traiter des mites à Rosny-sous-Bois, nous posons cinq questions simples. Vos réponses, plus une photo, nous disent s’il faut ouvrir les placards de la cuisine ou retourner le tapis de la chambre.',
  societe: {
    titre: 'Société de désinsectisation à Rosny-sous-Bois (93110) : cinq questions avant de traiter vos mites',
    paras: [
      'Un appel pour des mites commence par une phrase simple : « j’ai des papillons ». C’est un début, pas un diagnostic. Le mot désigne deux insectes, la **mite alimentaire**, qui se développe dans les provisions, et la **mite des vêtements**, dont les larves mangent la laine, la soie, la fourrure et les plumes. Notre **société de désinsectisation** démêle l’affaire en cinq questions : où, quoi, quand, combien, et qu’avez-vous déjà fait ?',
      'L’adresse compte aussi. Rosny-sous-Bois réunit **47 180 habitants** sur **5,91 km²** (Insee), dans un creux entre le **plateau d’Avron** et celui de **Romainville**. Près de huit logements sur dix sont des appartements, d’après Wikipédia, mais les pentes ont gardé leurs pavillons. Un quatrième étage aux Marnaudes n’a ni grenier ni abri de jardin ; une maison d’Avron peut avoir les deux, et deux lieux de plus à vérifier.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice**, 7 jours sur 7, au même prix le soir et le week-end. Si vos réponses décrivent autre chose qu’une mite, nous vous le disons : des piqûres au réveil relèvent plutôt de notre page [punaises de lit à Rosny-sous-Bois](/punaises-de-lit/rosny-sous-bois), et un sac de riz percé avec des crottes autour, de la page [dératisation à Rosny-sous-Bois](/deratisation/rosny-sous-bois).',
    ],
  },
  chiffres: [
    { valeur: '47 180', texte: 'habitants à Rosny-sous-Bois, soit 7 981 par km² : du pavillon en pente à la tour, la même question « où ? » n’appelle pas la même visite.', source: GEO },
    { valeur: '12 à 14 mm', texte: 'la taille d’une larve de mite alimentaire, blanc sale à rosée : assez pour la voir à l’œil nu et la photographier.', source: WIKI_PLODIA },
    { valeur: '7 à 10 mm', texte: 'la longueur de la mite des vêtements, dorée et discrète : on la remarque moins que les trous qu’elle annonce.', source: WIKI_TINEOLA },
    { valeur: '4 jours', texte: 'au congélateur à −18 °C pour un petit sac de graines suspect, selon l’université du Kentucky.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Rosny-sous-Bois : à chaque quartier, la question qui fait avancer',
    intro: 'La ville compte cinq quartiers. Nous y posons toujours les mêmes questions, mais l’une d’elles pèse plus lourd que les autres selon le logement. Voici laquelle, et pourquoi.',
    zones: [
      {
        nom: 'Le centre-ville et la Mare Huguet : « qui occupait la cuisine avant vous ? »',
        texte: 'Autour de l’**église Sainte-Geneviève**, des commerces, de petits immeubles et des maisons ; près de la gare du RER E, l’écoquartier de la **Mare Huguet**, construit entre 2011 et 2022. Dans l’ancien comme dans le récent, une cuisine équipée passe d’un occupant au suivant avec ses trous d’étagère et ses angles. Or la larve de **mite alimentaire**, une fois nourrie, quitte l’aliment pour tisser son cocon à l’écart. Des papillons dans un placard que vous n’avez pas encore rempli ne viennent donc pas de vos courses.',
        photo: photoVille('rosny-sous-bois', 'sainte-genevieve.jpg', 'Vue de l’église Sainte-Geneviève, au centre de Rosny-sous-Bois', 'L’**église Sainte-Geneviève**, au centre de Rosny : dans un logement repris, demandez-vous si les mites étaient là avant vos cartons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Ste_Genevi%C3%A8ve_Rosny_Bois_8.jpg'),
      },
      {
        nom: 'Le plateau d’Avron et Beauséjour : « avez-vous un grenier ? »',
        texte: 'Deux secteurs surtout pavillonnaires, l’un sur le plateau partagé avec Neuilly-Plaisance, l’autre au nord-est. Une maison ajoute à l’enquête des combles, un garage, un abri. Un **nid d’oiseau abandonné** sous les tuiles fait partie des sources de **mites des vêtements** relevées par l’université du Kentucky : les larves y trouvent des plumes. Si vos lainages sont attaqués à l’étage et que le rez-de-chaussée est épargné, la trappe des combles sera la première chose que nous ouvrirons.',
        photo: photoVille('rosny-sous-bois', 'avron-prairie.jpg', 'Herbes hautes, ronciers et saules sur le plateau d’Avron, sous un ciel chargé', 'Le **plateau d’Avron** : dans une maison proche des arbres, un nid vide sous le toit peut nourrir des larves de mites.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_nature_du_Plateau-d%27Avron_08.jpg'),
      },
      {
        nom: 'Les Marnaudes et Bois-Perrier : « les voyez-vous toute l’année ? »',
        texte: 'Au nord, de **grands ensembles** des années 1960 et 1970 et, depuis 2008, le quartier des **Portes de Rosny**. Dans un appartement, la question utile est celle de la chaleur. Le papillon de la mite alimentaire n’apparaît qu’autour de **20 °C** (Wikipédia) : dans une cuisine chauffée, il peut donc voler en plein hiver. Si vous en voyez en janvier comme en juin, il y a un aliment infesté quelque part, et non une visite de passage. Nous vidons alors chaque étagère, paquet par paquet.',
        photo: photoVille('rosny-sous-bois', 'mail-ambroise-pare.jpg', 'Allée dallée, haie taillée et immeubles aux balcons bleus, mail Ambroise-Paré', 'Le **mail Ambroise-Paré** : en appartement chauffé, des mites alimentaires visibles en hiver signalent un foyer tout proche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mail_Ambroise_Par%C3%A9_-_Rosny-sous-Bois_(FR93)_-_2021-04-04_-_1.jpg'),
      },
      {
        nom: 'La Boissière et Coteaux-Beauclair : « que gardez-vous hors du logement ? »',
        texte: 'À l’ouest, la **Boissière** touche Montreuil et Noisy-le-Sec ; en contrebas, **Coteaux-Beauclair** est devenu résidentiel dans les années 2020. Entre pavillons et résidences, une cave, un box ou un garage reçoit ce qui ne tient pas dans l’appartement. Un vieux **tapis de laine** descendu à la cave, un sac de **croquettes** posé près de la voiture : l’un intéresse la mite des vêtements, l’autre la mite alimentaire. Tant que vous ne citez pas ce lieu, personne ne pense à y aller.',
        photo: photoVille('rosny-sous-bois', 'boissiere-toits.jpg', 'Pavillons à toits de tuiles et lucarnes au milieu des arbres, quartier de la Boissière', 'Les toits de la **Boissière** : garage, cave et combles font partie des endroits à nous signaler dès l’appel.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Quartier_Boissi%C3%A8re_-_Rosny-sous-Bois_(FR93)_-_2026-05-24_-_1.jpg'),
      },
      {
        nom: 'Rosny-Sud, de la Justice au Pré-Gentil : « combien de pièces sont touchées ? »',
        texte: 'Autour de l’**église Saint-Laurent**, un quartier d’habitation avec quelques boutiques et un marché. Une seule pièce concernée, et l’affaire reste simple. Des papillons dans la cuisine **et** des trous dans la chambre, et il faut envisager deux espèces à la fois, donc deux recherches séparées. Cela arrive, sans que l’une ait entraîné l’autre : la farine n’intéresse pas la mite des vêtements, et la laine n’intéresse pas la mite alimentaire. Comptez les pièces avant de nous appeler, le devis en dépend.',
        photo: photoVille('rosny-sous-bois', 'saint-laurent.jpg', 'Portail à voussures et façade en meulière et brique de l’église Saint-Laurent', 'L’**église Saint-Laurent**, à Rosny-Sud : cuisine et chambre touchées en même temps, c’est peut-être deux espèces de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_St_Laurent_Rosny_Bois_1.jpg'),
      },
    ],
  },
  especes: {
    titre: '« À quoi ressemble-t-elle ? » Quatre images de mites pour nous répondre',
    intro: 'La couleur des ailes départage les deux espèces. Comparez votre papillon, votre larve ou votre tissu abîmé avec ces photos, puis envoyez-nous la vôtre sur WhatsApp si vous hésitez.',
    items: [
      {
        nom: 'Deux couleurs sur les ailes : la mite alimentaire',
        texte: 'Cherchez la coupure : la partie proche de la tête est **gris clair**, le reste est **cuivré**. C’est la pyrale des fruits secs. Le papillon vivant se pose sur un mur, une porte de placard, un bord de hotte. Il ne prouve pas que le paquet le plus proche soit atteint, mais il prouve qu’un aliment l’est. La femelle laisse **100 à 300 œufs**, et l’éclosion prend de 2 à 14 jours.',
        photo: { ...PH_PYRALE, legende: 'Ailes claires puis cuivrées : c’est la **mite alimentaire**, la réponse à la question « quoi ? » côté cuisine.' },
      },
      {
        nom: 'Un papillon mort, mais encore bavard',
        texte: 'Celui que l’on retrouve sec derrière un bocal garde assez de couleur pour être reconnu. Ne le jetez pas avant la photo. Regardez ensuite autour : une **toile fine** qui colle les grains entre eux, une larve blanc sale ou rosée longue d’un bon centimètre, un cocon dans l’angle du plafond. Le lieu de la trouvaille nous aide plus que le nombre d’insectes.',
        photo: { ...PH_PLODIA, legende: 'Même sèche, une **mite alimentaire** se reconnaît : photographiez-la là où vous l’avez trouvée.' },
      },
      {
        nom: 'Une seule teinte dorée : la mite des vêtements',
        texte: 'Pas de bande, pas de tache : un beige doré uniforme et moins d’un centimètre de long. Elle **évite la lumière**, si bien qu’on la voit filer dans un pli plutôt que tourner sous le plafonnier. L’adulte ne se nourrit pas. Il dépose **40 à 50 œufs** sur une matière animale, et ce sont les larves, blanc crème, qui mangent.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, toute dorée : si elle fuit quand vous allumez, regardez du côté des lainages.' },
      },
      {
        nom: 'Aucun papillon, seulement des trous',
        texte: 'Le tissu répond à la place de l’insecte. Des fibres rasées par endroits, de petits grains **de la même couleur que l’étoffe**, un fourreau de soie accroché à une couture : la larve est passée. Regardez sous les cols et dans les revers, là où la transpiration a laissé une trace. Si vous trouvez des peaux velues et aucune soie, notre [guide sur l’anthrène](/blog/anthrenes-origine-traitement) vous mettra sur la bonne voie.',
        photo: { ...PH_DEGATS, legende: 'Un lainage abîmé par des **larves de mites** : les petits grains sombres sont leurs crottes.' },
      },
    ],
  },
  local: {
    titre: 'Où, quoi, quand, combien : ce que vos réponses disent des mites à Rosny-sous-Bois',
    paras: [
      '**Où ?** La pièce ne suffit pas, il nous faut l’endroit. « Dans la cuisine » peut vouloir dire au-dessus du plan de travail, sur le plafond ou à l’intérieur d’un tiroir. Une larve au plafond a déjà quitté sa nourriture et cherche où se transformer ; une larve dans un paquet y mange encore. Côté chambre, une mite trouvée au bas d’un rideau de laine n’oriente pas comme une mite sortie d’une boîte à chapeaux. Dans une maison des pentes de Rosny, précisez aussi l’étage.',
      '**Quoi ?** Dites-nous ce qui est mangé. Farine, semoule, fruits secs, chocolat, lait en poudre, épices, graines : la mite alimentaire a une préférence pour les farines grossières. Laine, soie, feutre, cuir, plumes : c’est l’autre. Entre le marché de Rosny-Sud, les boutiques du centre et deux grands centres commerciaux, les provisions viennent de partout, et il est inutile de chercher un responsable. Il faut chercher le **paquet**.',
      '**Quand, et combien ?** Un papillon isolé cette semaine et vingt depuis l’été ne racontent pas la même histoire. L’université du Kentucky donne un repère utile : plus on voit d’insectes, plus l’infestation est ancienne. Notez aussi le nombre de pièces, car il fixe l’ampleur de la visite et le devis. Dans un appartement de Bois-Perrier, une seule réponse peut suffire à désigner le placard ; dans un pavillon avec garage, il en faudra plusieurs, et le technicien complétera la liste sur place.',
      '**Qu’avez-vous déjà essayé ?** Répondez sans gêne : nous avons besoin de savoir ce qui a été jeté, lavé, déplacé ou pulvérisé. Un placard vidé hier n’a plus d’indices, mais un sac encore dans le local à déchets peut parler. Une pièce déjà pulvérisée ne se lit plus comme avant. Et un pull troué rangé avec les autres change la liste des vêtements à contrôler. Cette dernière question est celle qui nous fait gagner le plus de temps sur place.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Rosny-sous-Bois (93110) : de vos réponses à une cuisine saine',
    etapes: [
      { t: 'Le questionnaire, au téléphone ou sur WhatsApp', x: 'Cinq réponses et une photo suffisent pour nommer l’espèce. Vous recevez alors un prix : **dès 120 € TTC** pour une cuisine ou une penderie, sur devis pour tout un logement ou une activité professionnelle. Le coût du traitement est détaillé sur la page [tarifs mites](/tarifs/mites).' },
      { t: 'La vérification sur place', x: 'Le technicien contrôle ce que vous avez décrit, puis ce que vous n’avez pas pensé à décrire : dessous des étagères, trous de fixation, angles du plafond, envers des tapis, garage, combles. Il vous montre le foyer avant d’y toucher.' },
      { t: 'Le traitement du foyer et de ses abords', x: 'Les aliments ou objets atteints sont écartés avec votre accord. Suivent l’**aspiration** des fentes, la **vapeur sèche** sur les supports qui l’acceptent, le **froid** pour un lainage fragile et, si la situation l’exige, un **insecticide ciblé** dans les fentes, jamais sur la nourriture, le linge ou la literie.' },
      { t: 'La sixième question : « est-ce fini ? »', x: 'Des **pièges à phéromones** aident à y répondre. Ils n’attirent que les mâles et servent uniquement de témoin. Vous gardez nos consignes par écrit, une attestation sur demande et une **garantie d’un an**, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Rosny-sous-Bois (93110) : cinq appels types et ce que l’on en déduit',
    cas: [
      { t: '« Elles tournent autour de la hotte »', x: 'Situation type d’un appartement des Marnaudes. Où : la cuisine. Quoi : des ailes bicolores. Nous demandons d’ouvrir la farine, la semoule et les fruits secs devant une lampe. Un paquet aux grains collés désigne le foyer ; le reste du placard est contrôlé, puis les fentes sont aspirées et traitées.' },
      { t: '« Je n’ai rien vu voler, mais mon manteau est troué »', x: 'Imaginons une penderie de la Boissière. L’absence de papillon ne surprend pas, la mite des vêtements fuit la lumière. Nous cherchons la soie et les crottes, retournons chaque col, puis descendons au tapis. Le manteau part au nettoyage à sec, la penderie reçoit le traitement.' },
      { t: '« J’en ai tué trente et il y en a toujours »', x: 'Cas classique, quel que soit le quartier. Tuer les papillons ne règle rien, l’université du Kentucky l’écrit clairement : l’aliment infesté continue de produire. Dans ce scénario, nous posons surtout la question « que gardez-vous ailleurs ? », et la réponse peut être un sac de graines au garage.' },
      { t: '« Le logement est vide et j’en vois déjà »', x: 'Un locataire visiterait son futur deux-pièces près de la gare et trouverait des cocons sous une étagère. L’infestation précède son arrivée : photos, courrier au propriétaire, puis traitement avant d’apporter la moindre provision. Un placard vide se nettoie et se traite plus simplement.' },
      { t: '« J’en ai dans la réserve de ma boutique »', x: 'Pour un commerce alimentaire, la question « quoi ? » devient « quels lots ? ». Nous passons les sacs en revue avec le gérant, isolons ce qui est atteint, puis menons le traitement des fentes sans approcher les denrées, puis laissons des pièges de surveillance et une attestation.' },
    ],
  },
  quiPaie: {
    titre: '« Et qui paie ? » Mites en location et en copropriété à Rosny-sous-Bois',
    paras: [
      'La réponse suit l’origine. Un paquet contaminé rapporté par l’occupant, un pull rangé sans être lavé : le traitement est en principe **pour celui qui habite le logement**, locataire ou propriétaire. Rien n’oblige un bailleur à financer le tri d’un garde-manger.',
      'Si les mites étaient là à la remise des clés, le dossier bascule. L’article 6 de la **loi du 6 juillet 1989** impose au bailleur de livrer un logement sans infestation d’espèces nuisibles et parasites, et le site service-public.fr range l’absence d’animaux nuisibles parmi les critères du **logement décent**. Datez vos photos, écrivez au propriétaire ou à l’agence, et conservez une copie.',
      'Dans les immeubles, un local commun ou des combles partagés dépendent du **syndic** ou du bailleur social. La désinsectisation des parties communes figure parmi les charges qui peuvent être récupérées auprès des locataires. Notre guide [qui paie les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) détaille chaque cas, et notre attestation indique l’espèce et les pièces traitées.',
    ],
  },
  faq: [
    { q: 'Quelles questions me poserez-vous si je vous appelle pour des mites à Rosny-sous-Bois ?', a: 'Cinq : à quel endroit précis les voyez-vous, qu’est-ce qui est mangé, depuis quand, dans combien de pièces, et qu’avez-vous déjà jeté ou traité ? Ajoutez une photo et l’étage. Avec cela, nous pouvons nommer l’insecte et chiffrer le **traitement**.' },
    { q: 'Quel est le prix d’un traitement anti-mites à Rosny-sous-Bois ?', a: 'À partir de **120 € TTC** pour une pièce, cuisine ou penderie. Une maison entière du plateau d’Avron, un appartement touché en plusieurs endroits ou un commerce font l’objet d’un devis gratuit. Voir [nos tarifs contre les mites](/tarifs/mites).' },
    { q: 'J’habite une maison du plateau d’Avron : par où commencer la recherche ?', a: 'Par la pièce où vous voyez les dégâts, puis en remontant vers les combles pour la laine, en descendant vers le garage pour la nourriture. Un nid d’oiseau abandonné sous le toit compte parmi les sources connues de mites des vêtements.' },
    { q: 'Mon appartement des Marnaudes a des papillons en plein hiver, est-ce normal ?', a: 'Oui, si un aliment infesté s’y trouve. La mite alimentaire donne des papillons dès qu’il fait environ **20 °C**, ce qui est le cas d’une cuisine chauffée. L’hiver n’arrête donc rien à l’intérieur.' },
    { q: 'Je m’installe dans un logement de la Mare Huguet : que vérifier avant de ranger mes provisions ?', a: 'Les trous de fixation des étagères, les charnières, le dessous des tablettes et l’angle entre mur et plafond. Des cocons ou des fils de soie à ces endroits signalent une infestation antérieure. Photographiez avant de nettoyer.' },
    { q: 'Mon box près de Coteaux-Beauclair peut-il être à l’origine des mites de l’appartement ?', a: 'C’est possible s’il contient un aliment pour animaux, des graines, un tapis ou de vieux lainages. Citez-le dès le premier appel. Rapporter chez soi un tapis atteint, c’est rapporter les larves avec.' },
    { q: 'Je fais mes courses au marché de Rosny-Sud : dois-je me méfier des produits en vrac ?', a: 'Pas plus que d’un paquet du supermarché. Une contamination peut concerner tous les produits secs. Le bon geste est le même partout : regarder le contenu à la lumière, puis le verser dans un **bocal fermé**.' },
    { q: 'Les immeubles du nord de Rosny doivent-ils être traités en entier contre les mites ?', a: 'Pas par principe. Le foyer tient en général dans un logement, un paquet ou un tapis. Nous proposons d’élargir aux voisins ou aux locaux communs quand la recherche montre que les papillons arrivent d’ailleurs.' },
    { q: 'Comment décrire une larve si je n’arrive pas à la photographier ?', a: 'Donnez trois indications : sa couleur, sa longueur et l’endroit. Blanc sale ou rosée, environ 12 à 14 mm, dans la farine ou au plafond : mite alimentaire. Blanc crème, jusqu’à 1,3 cm, dans un lainage avec de la soie : mite des vêtements. Velue et sans soie : anthrène.' },
    { q: 'Pourquoi la larve quitte-t-elle le paquet pour monter au plafond ?', a: 'Parce qu’elle a fini de se nourrir. Elle gagne un angle entre le mur et le plafond pour y tisser son cocon, d’où sortira un papillon. L’écraser là-haut ne supprime pas l’aliment qui l’a nourrie, situé plus bas.' },
    { q: 'Quels aliments dois-je ouvrir en premier ?', a: 'Les farines et semoules, surtout les plus grossières, puis les fruits secs, le chocolat, le lait en poudre, les croquettes et les graines. Viennent ensuite les pâtes, les légumineuses, le thé, le café et les épices. Pensez aussi aux bouquets d’épis séchés.' },
    { q: 'Un vêtement que je porte chaque semaine risque-t-il d’être mangé ?', a: 'Peu. Les textiles portés régulièrement sont rarement atteints ; les larves s’installent dans ce qui ne bouge pas. Contrôlez d’abord le manteau de cérémonie, l’écharpe oubliée et le dessous du tapis.' },
    { q: 'Comment se débarrasser des mites sans tout laver ?', a: 'En ciblant. Côté penderie, ce sont la laine, la soie, la fourrure, la plume et le cuir qui passent en priorité au lavage à chaud, au nettoyage à sec ou au sèche-linge, selon l’étiquette. Côté cuisine, rien à laver dans l’armoire à vêtements.' },
    { q: 'Le froid du congélateur marche-t-il aussi pour un pull ?', a: 'Oui, mais il faut de la patience : **deux semaines au minimum**, entre −18 et −20 °C, dans un sac étanche. Les quatre jours cités pour les graines ne valent pas pour les textiles. Un objet volumineux ou précieux mérite un avis avant toute manipulation.' },
    { q: 'Les pièges à phéromones que vous posez vont-ils vider la cuisine de ses mites ?', a: 'Non, et ce n’est pas leur rôle. Ils capturent des mâles et nous renseignent sur ce qui vole encore. L’**élimination** vient de la destruction du foyer, de l’aspiration et du traitement des fentes.' },
    { q: 'Que risque ma famille en présence de mites ?', a: 'Aucune des deux ne pique et on ne leur connaît pas de maladie transmise. Des réactions allergiques sont possibles avec la mite des vêtements. En cas de doute après un aliment avalé ou de gêne respiratoire, parlez-en à un professionnel de santé.' },
    { q: 'Utilisez-vous un insecticide dans la cuisine ?', a: 'Seulement si l’infestation le justifie, dans les fentes et derrière les meubles, placards vidés. Rien n’est appliqué sur la nourriture. Quand le tri, l’aspiration et la vapeur suffisent, nous en restons là et nous vous le disons.' },
    { q: 'Venez-vous le samedi ou le soir à Rosny-sous-Bois ?', a: 'Oui, sept jours sur sept et sans majoration. Dites-nous dès l’appel si l’accès au garage, à la cave ou aux combles dépend d’une clé ou d’un gardien : le traitement est plus complet quand tout est ouvert.' },
    { q: 'Traitez-vous les mites dans les communes autour de Rosny ?', a: 'Oui : [Bondy](/mites/bondy), [Fontenay-sous-Bois](/mites/fontenay-sous-bois), [Montreuil](/mites/montreuil), [Neuilly-Plaisance](/mites/neuilly-plaisance), [Noisy-le-Sec](/mites/noisy-le-sec) et [Villemomble](/mites/villemomble). La méthode complète est décrite sur notre page [traitement des mites](/services/mites).' },
    { q: 'Et si je ne sais répondre à aucune de vos questions ?', a: 'Appelez quand même le **07 68 07 72 19**. Nous vous guidons à voix haute, placard après placard, ou vous envoyez quelques photos sur WhatsApp. Un technicien peut aussi mener la recherche sur place, c’est le cœur de son métier.' },
  ],
  faqComplete: true,
  sources: [GEO, wiki('Rosny-sous-Bois', 'quartiers, plateau d’Avron, habitat, commerces'), UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Rosny-sous-Bois (93110) : sept réponses express',
      points: [
        '**Laquelle ?** Ailes grises et cuivrées en cuisine, papillon tout doré côté penderie.',
        '**Qui fait les dégâts ?** Les larves, jamais les adultes que vous voyez voler.',
        '**Combien ?** Dès 120 € TTC pour une pièce, devis gratuit au-delà ([voir les prix](/tarifs/mites)).',
        '**Où chercher ?** Dans les provisions, sous les tapis, puis au garage, à la cave et dans les combles.',
        '**Avec quoi ?** Aspiration, vapeur sèche, froid, insecticide ciblé, pièges de surveillance.',
        '**Quand ?** 7j/7, y compris en **urgence**, soir et week-end au même tarif.',
        '**Et après ?** Une garantie d’un an et des consignes écrites.',
      ],
    },
    barometre: 'Tailles, délais, températures : nos réponses s’appuient sur des sources publiques, citées plus bas. Pour comparer les deux insectes à tête reposée, voyez [mite alimentaire ou mite des vêtements, les différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Aucune de vos réponses ne colle à une mite ? Passez par notre page [identifier un nuisible](/identifier-nuisible), qui aide à reconnaître les autres insectes de la maison en photos.',
    methodes: {
      titre: '« Quel traitement anti-mites pour moi ? » Cinq méthodes, selon vos réponses',
      intro: 'La méthode découle du questionnaire. Voici dans quelle situation chacune prend le dessus, sachant que plusieurs peuvent se combiner dans un même traitement.',
      items: [
        { t: 'Vous avez répondu « un seul placard »', x: 'Le **tri** et l’**aspiration** passent en premier : aliments atteints écartés, trous d’étagère et charnières nettoyés à l’embout fin, sac d’aspirateur sorti du logement.' },
        { t: 'Vous avez répondu « le tapis, le fauteuil »', x: 'La **vapeur sèche** traite les bords, les dessous et les coutures quand la matière la supporte. Pas de produit, mais il faut couvrir toute la surface suspecte.' },
        { t: 'Vous avez répondu « un lainage que j’aime »', x: 'Le **froid** préserve les fibres délicates. Il réclame un emballage étanche et au moins deux semaines entre −18 et −20 °C.' },
        { t: 'Vous avez répondu « plusieurs pièces »', x: 'Un **insecticide professionnel** peut compléter le nettoyage, posé dans les fentes et au ras des plinthes par un technicien Certibiocide, jamais sur un aliment ni sur un textile.' },
        { t: 'Vous avez répondu « je ne sais pas si c’est fini »', x: 'Les **pièges à phéromones** apportent un élément de réponse : tant que des mâles sont capturés, la surveillance continue.' },
      ],
    },
    pourquoi: {
      titre: '« Pourquoi vous ? » Six réponses de notre société de désinsectisation à Rosny-sous-Bois',
      items: [
        { t: 'Parce que nous écoutons d’abord', x: 'Le technicien arrive avec vos réponses en tête, pas avec un produit déjà choisi.' },
        { t: 'Parce que le prix est annoncé', x: 'Dès 120 € TTC la pièce, donné avant le déplacement, identique le dimanche.' },
        { t: 'Parce que nous sortons du placard', x: 'Combles d’un pavillon, box d’une résidence, cave d’un immeuble : la recherche suit les indices.' },
        { t: 'Parce que nos techniciens sont certifiés', x: 'Le Certibiocide est leur qualification pour l’emploi des produits professionnels, utilisés avec mesure.' },
        { t: 'Parce que nous savons être discrets', x: 'Un véhicule banalisé peut se garer devant chez vous, il suffit de le demander.' },
        { t: 'Parce qu’il reste une trace écrite', x: 'Attestation pour un bailleur, un syndic ou un contrôle d’hygiène, et garantie d’un an.' },
      ],
    },
    attente: {
      titre: 'Avant notre visite à Rosny-sous-Bois : préparer vos réponses sur les mites',
      faire: [
        'Écrire **où** chaque papillon a été vu, pièce et hauteur comprises.',
        'Garder une **larve** ou un papillon dans un petit pot fermé.',
        'Faire la **liste des lieux** de rangement : cave, box, abri, combles.',
        'Placer les aliments douteux dans un **sac noué**, à l’écart des autres.',
        'Réunir les **clés** nécessaires pour ouvrir les annexes.',
      ],
      eviter: [
        'Nettoyer à fond **juste avant** notre arrivée : les indices partent avec la poussière.',
        'Pulvériser un insecticide sur la **literie** ou les vêtements.',
        'Remonter un **tapis de cave** pour nous le montrer.',
        'Donner un sac de **croquettes** suspect à un voisin.',
        'Compter sur un **meuble en cèdre** pour protéger le reste, il est rarement efficace.',
      ],
      note: 'Vous voulez comprendre d’où sort le papillon de la cuisine avant de nous répondre ? Notre article sur les [mites alimentaires](/blog/mites-alimentaires-cuisine) reprend le sujet depuis le début.',
    },
    tarifsIntro: 'À Rosny-sous-Bois, trois de vos réponses fixent le prix du traitement contre les mites : l’espèce, le nombre de pièces et la présence d’annexes à inspecter. Nous vous le donnons au téléphone ou sur WhatsApp, avant tout traitement.',
    garantie: {
      titre: '« Et si elles reviennent ? » La garantie anti-mites d’un an à Rosny-sous-Bois',
      paras: [
        'Après le passage, un ou deux papillons peuvent encore naître de cocons formés auparavant. La bonne question est alors : en voyez-vous de moins en moins ? Si oui, laissez les pièges en place et patientez.',
        'Si la réponse est non, ou si vous découvrez une larve dans un aliment acheté depuis notre venue, écrivez-nous. Durant **douze mois**, nous reprenons l’enquête, avec un nouveau passage si besoin. En échange, nous vous demandons de garder les produits secs en bocaux et de laver les lainages avant de les ranger.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels et écoles de Rosny-sous-Bois : les questions des professionnels sur les mites',
      intro: 'Centres commerciaux, hôtels et restaurants de la Boissière, bureaux des Portes de Rosny : le questionnaire s’adapte au métier. Tout se chiffre sur devis, comme indiqué sur notre page [professionnels](/professionnels).',
      items: [
        { t: 'Restaurant : « dois-je fermer ? »', x: 'Nous organisons la visite hors service. Le règlement (CE) n° 852/2004 demande de lutter contre les organismes nuisibles dans les locaux où l’on manipule des aliments ; l’attestation en garde la trace.' },
        { t: 'Hôtel : « quelle chambre inspecter ? »', x: 'Celle du signalement, puis la lingerie et les réserves de couvertures. Moquettes et tapis sont examinés sur les bords et sous les meubles.' },
        { t: 'Boutique de prêt-à-porter : « quel portant isoler ? »', x: 'Celui qui contient laine, soie, cuir ou plume. Les fibres sans origine animale ne sont pas la cible des larves. La réserve est contrôlée le même jour.' },
        { t: 'Cirque, théâtre, association : « et nos costumes ? »', x: 'Feutre, plumes et lainages rangés longtemps au même endroit méritent un contrôle pièce par pièce, puis un traitement adapté à chaque matière.' },
      ],
    },
    prevention: {
      titre: 'Cinq questions à se poser toute l’année pour éviter les mites à Rosny-sous-Bois',
      items: [
        { t: '« Ce paquet est-il fermé ? »', x: 'Si la réponse est non, le contenu passe dans un bocal ou une boîte étanche. Un éventuel foyer reste ainsi isolé du reste du placard.' },
        { t: '« Ce pull est-il propre ? »', x: 'Un lainage porté garde des traces de transpiration, et elles attirent les larves. Il se lave avant de rejoindre la pile.' },
        { t: '« Quand ai-je déplacé ce meuble ? »', x: 'Le bord du tapis, l’arrière de l’armoire et le dessous du lit ont besoin de l’aspirateur, eux aussi.' },
        { t: '« À quoi sert encore ce carton ? »', x: 'Au garage ou dans un box, un carton de laine oublié peut devenir une source. Videz-le, lavez-en le contenu ou séparez-vous-en.' },
        { t: '« Y a-t-il un nid sous le toit ? »', x: 'Dans un pavillon, faites contrôler les combles. Un nid vide se retire, un nid occupé se laisse tranquille jusqu’au départ des oiseaux.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Rosny-sous-Bois (93110) : « pouvez-vous venir vite ? »',
      paras: [
        'Dites-nous dès l’appel ce qui ne peut pas attendre : un stock alimentaire en cause, un vêtement de cérémonie attaqué, des larves dans une chambre d’enfant. Une **urgence** se traite au tarif habituel, même un dimanche.',
        'Composez le **07 68 07 72 19** ou envoyez une photo sur WhatsApp. Votre **exterminateur de mites** pose ses cinq questions, vous indique ce qu’il faut isoler et vous propose un passage à Rosny-sous-Bois.',
      ],
    },
    mairieNote: 'Des mites chez soi ne sont pas l’affaire de la **mairie** de Rosny-sous-Bois : parlez-en au **bailleur** ou au **syndic** si l’origine dépasse votre logement. Le service d’hygiène peut être saisi lorsqu’un logement ou un local insalubre entretient des insectes.',
  },
}

export default fiche
