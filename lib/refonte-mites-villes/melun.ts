// Mites à Melun (25/12/2026). Angle : la triangulation. Une base mesurée entre Melun et Lieusaint servit en 1798 à vérifier les calculs du mètre : avec deux repères sûrs, on en déduit un troisième. On localise de même le foyer des mites.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/melun.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77288', 'Melun')
const INSEE = { label: 'Insee, dossier complet, Melun (77288) : logements par type et statut d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77288' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'En 1798, une ligne mesurée entre Melun et Lieusaint servit à vérifier les calculs du futur mètre. Le principe tient toujours : deux points connus suffisent pour en situer un troisième. L’endroit où vole la mite, l’espèce à laquelle elle appartient, et voilà le foyer localisé. Nous le relevons chez vous, puis nous le traitons.',
  societe: {
    titre: 'Société de désinsectisation à Melun (77000) : deux repères pour situer vos mites',
    paras: [
      'Chercher des mites au hasard, c’est vider toute une cuisine pour un seul sachet. Notre **société de désinsectisation** procède par relevés. Premier point : le lieu où l’insecte se montre. Deuxième point : son espèce, lue sur la couleur des ailes ou la forme de la larve. Le troisième se déduit des deux autres : une denrée sèche pour la **mite alimentaire**, une fibre animale pour la **mite des vêtements**, dans un rayon que l’on peut fouiller sans tout déplacer.',
      'La méthode convient bien à une ville compacte. Melun loge **45 995 habitants** sur **8 km²**, soit 5 746 par km² (Insee), et **84,4 %** de ses logements sont des appartements. Les cuisines s’y empilent, les cloisons se partagent. Un relevé pris d’un seul côté du mur peut tromper ; nous demandons donc ce que voient les voisins avant de désigner un placard.',
      'L’équipe part de Saint-Maurice et rejoint la préfecture par la Francilienne puis l’A5a. Elle travaille tous les jours, y compris le soir, et chaque applicateur possède son **Certibiocide**. Un relevé peut aussi conduire ailleurs : des taches sombres sur un sommier appellent la page [punaises de lit à Melun](/punaises-de-lit/melun), des grains noirs derrière le four la page [souris à Melun](/souris/melun).',
    ],
  },
  chiffres: [
    { valeur: '5 746', texte: 'habitants au km² à Melun. Plus les logements se touchent, plus il faut de relevés pour savoir de quelle cuisine vient un papillon.', source: GEO },
    { valeur: '84,4 %', texte: 'd’appartements parmi les 21 849 logements melunais en 2023 : 18 446 cuisines et penderies en immeuble.', source: INSEE },
    { valeur: '7 à 10 mm', texte: 'pour la mite des vêtements adulte, dorée et unie. Une règle d’écolier posée à côté de l’insecte rend votre photo plus parlante.', source: WIKI_TINEOLA },
    { valeur: '30 à 300 jours', texte: 'd’amplitude pour le cycle de la mite alimentaire : la durée ne se devine pas, elle dépend de la chaleur et de l’aliment.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Melun : cinq secteurs, cinq façons de prendre les mesures',
    intro: 'La Seine se partage autour d’une île, le plateau domine au nord, l’Almont descend à l’est. Le relief ne change rien à l’insecte ; le type de logement, lui, déplace les repères.',
    zones: [
      {
        nom: 'L’île Saint-Étienne',
        texte: 'Immeubles anciens et caves proches de l’eau : l’axe à surveiller est **vertical**. Des trous dans un manteau, une mite dorée dans l’entrée, et le troisième point peut se trouver deux niveaux plus bas, dans un tapis descendu à la cave. À l’inverse, un papillon bicolore près de l’évier ne justifie aucune visite du sous-sol. Nous relevons d’abord l’espèce, ce qui évite de monter et descendre pour rien.',
        photo: photoVille('melun', 'pointe-ile-saint-etienne.jpg', 'Promenade pavée au ras de la Seine, à l’extrémité ouest de l’île Saint-Étienne à Melun', 'La **pointe de l’île Saint-Étienne** : dans un immeuble ancien, des mites aperçues à l’étage peuvent venir d’un tapis rangé à la cave.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:OUEST_ILE_ST_ETIENNE_A_MELUN_2005.jpg'),
      },
      {
        nom: 'Saint-Aspais, le centre et ses rues piétonnes',
        texte: 'Commerces en bas, logements au-dessus, maisons très anciennes rue du **Presbytère** : ici, l’erreur classique consiste à désigner la boutique avant d’avoir regardé chez soi. Le bon relevé part de vos placards. S’ils sont sains, on élargit d’un cercle : palier, cour, réserve du rez-de-chaussée. Les vieux planchers et les placards muraux ajoutent des fentes où se logent des cocons, à noter sur le plan avant de traiter.',
        photo: photoVille('melun', 'portes-presbytere.jpg', 'Portes cochères en bois sous des arcs de pierre, le long d’une rue pavée du vieux Melun', 'Le **centre ancien** de Melun : dans ces maisons, chaque fente de placard mural compte dans le relevé des cocons de mites.', 'Grefeuille', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Melun15ruepresbyther.jpg'),
      },
      {
        nom: 'Montaigu, l’Almont et le plateau nord',
        texte: 'Grands ensembles bâtis à partir de la fin des années 1950, tours et barres : d’après Wikipédia, les quartiers nord réunissent environ **60 %** des habitants. Un papillon isolé y laisse plusieurs hypothèses ouvertes. La mesure utile se prend à plusieurs : deux ou trois occupants d’une même colonne notent où ils voient l’insecte, et le logement où apparaissent **aussi des larves** se détache tout de suite des autres. C’est là que se place le traitement.',
        photo: photoVille('melun', 'montaigu.jpg', 'Rangée d’immeubles du quartier Montaigu dominant des arbres, à Melun', 'Les immeubles de **Montaigu** : entre voisins, comparer les observations désigne plus vite le logement où vivent les larves.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Immeubles_montaigu_melun.jpg'),
      },
      {
        nom: 'Saint-Liesne, le long de l’Almont',
        texte: 'Quartier surtout résidentiel, sur la côte qui borde la rivière, avec son ancien lavoir. Une maison y offre davantage de points de mesure : cuisine, cellier, garage, combles. Tracez une ligne entre les pièces où l’insecte se montre et cherchez ce qu’elle traverse. Un sac de **croquettes** au bas de l’escalier, un édredon de **plumes** sous le toit : le foyer se trouve parfois exactement au milieu, dans l’endroit que l’on ne regarde plus.',
        photo: photoVille('melun', 'lavoir-saint-liesne.jpg', 'Petit lavoir couvert de la fontaine Saint-Liesne, à Melun', 'Le **lavoir Saint-Liesne** : dans les maisons du quartier, le foyer se cherche entre la cuisine, le garage et les combles.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_Saint_Liesne.jpg'),
      },
      {
        nom: 'La préfecture, les bureaux et les lycées',
        texte: 'Administrations, établissements scolaires, antennes universitaires : on y travaille, on y mange, on y suspend son manteau. Une salle de pause réunit biscuits, thé et chocolat ; un vestiaire aligne des lainages. Deux relevés suffisent alors à trancher, un par pièce. Si l’insecte du vestiaire a deux couleurs, il vient de la salle de pause et personne n’a besoin d’envoyer sa veste au pressing.',
        photo: photoVille('melun', 'prefecture.jpg', 'Hôtel de la préfecture de Seine-et-Marne et sa cour, à Melun', 'La **préfecture** de Seine-et-Marne : dans des bureaux, on inspecte la salle de pause et le vestiaire séparément.', 'Maxime Folschette', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_pr%C3%A9fecture_Seine-et-Marne_abbaye_Saint-P%C3%A8re_Melun.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Melun : quatre clichés à comparer, règle en main',
    intro: 'Une taille, une couleur, un endroit : trois mesures simples séparent les deux espèces. Prenez votre insecte en photo à côté d’un objet connu, puis comparez.',
    items: [
      {
        nom: 'Repère n° 1 : deux teintes sur la même aile',
        texte: 'Au repos, la **mite alimentaire** montre une bande claire, puis une large zone cuivrée. Aucun autre papillon de cuisine n’a besoin d’être envisagé si cette séparation est nette. Le foyer se cherche alors dans les denrées sèches. Une seule femelle y dépose de 100 à 300 œufs, et les premiers éclosent parfois au bout de **deux jours**.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : une aile claire puis cuivrée, le repère le plus sûr pour orienter la recherche vers les denrées.' },
      },
      {
        nom: 'Repère n° 2 : un spécimen immobile',
        texte: 'Mort, l’insecte se mesure plus facilement. Glissez-le sur du papier blanc et vérifiez la **frontière des couleurs**. L’endroit de la découverte compte aussi : au fond d’un meuble, il est probablement né tout près ; dans un lustre, il a voyagé. Notez la pièce et la hauteur, ces deux informations nous serviront sur place.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sans vie** : l’endroit où elle est tombée fait partie du relevé.' },
      },
      {
        nom: 'Repère n° 3 : l’or et la fuite',
        texte: 'Sous **un centimètre**, couleur d’or pâle, sans motif : la **mite des vêtements** se trahit par son comportement. Elle évite les lampes et se faufile dans un pli. La voir au milieu d’un salon éclairé serait inhabituel ; la voir au fond d’un placard, sous un manteau, la place déjà près de sa ponte de 40 à 50 œufs.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dorée, moins d’un centimètre, toujours du côté de l’ombre.' },
      },
      {
        nom: 'Repère n° 4 : la carte des trous',
        texte: 'Disposez les lainages abîmés sur un lit et regardez où se situent les manques. Col et revers : zones de **transpiration**. Une seule manche, toujours du même côté : l’étoffe touchait un voisin infesté. Des **galeries de soie** et des crottes teintées confirment la mite ; des dépouilles hérissées de poils, sans soie, désignent l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage rongé** : la position des trous renseigne sur l’endroit où les larves se nourrissaient.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi le foyer des mites échappe aux premiers relevés à Melun',
    paras: [
      'Parce que l’on mesure ce qui vole, et non ce qui mange. Le papillon attire l’œil, mais il ne donne qu’une direction. Dans la cuisine, sa **larve** a pu parcourir plusieurs mètres après son dernier repas pour filer un cocon à la jonction du mur et du plafond. L’adulte sort donc à un endroit où il n’y a jamais eu de nourriture. Chercher autour du cocon ne donne rien ; il faut redescendre vers les étagères.',
      'Parce qu’il existe parfois **deux foyers**. Un paquet de riz contaminé en alimente un second, tombé derrière un tiroir. On supprime le premier, les observations diminuent, puis repartent. Une triangulation honnête recommence après chaque coupe : si l’insecte réapparaît à l’opposé de la pièce, c’est qu’un autre point reste à placer sur la carte.',
      'Parce que les repères bougent quand on **change de logement**. À Melun, 27,7 % seulement des ménages sont propriétaires (Insee). Un locataire qui s’installe hérite de placards, de moquettes, parfois de cocons, sans en connaître l’histoire. Un relevé fait le jour de l’arrivée, meubles vides, vaut dix recherches menées six mois plus tard derrière des étagères pleines.',
      'Parce que la **chaleur** fausse la perspective. Près d’un radiateur ou d’une colonne montante, les larves de la mite des vêtements approchent des 28 °C qui leur conviennent le mieux ; à l’autre bout du même logement, elles avancent lentement. Deux armoires contenant les mêmes pulls peuvent donc raconter deux histoires. Nous relevons aussi ces écarts, car ils indiquent où regarder en premier.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Melun (77000) : du premier repère au dernier contrôle',
    etapes: [
      { t: 'La base : une photo et une pièce', x: 'Vous indiquez où l’insecte se montre et joignez une image. L’espèce est nommée, l’étendue estimée, le tarif fixé : **120 € TTC au départ** pour une cuisine ou une penderie, sur devis quand plusieurs pièces ou un local professionnel sont concernés ([voir le barème des mites](/tarifs/mites)).' },
      { t: 'La visée : retrouver le foyer', x: 'Sur place, le technicien reprend vos observations, ouvre les denrées, soulève les tapis, sonde les fentes. Il recoupe les indices jusqu’à désigner une source, et vérifie ensuite qu’il n’en existe pas une deuxième.' },
      { t: 'Le traitement : au point trouvé', x: 'Évacuation de ce qui est perdu, **aspiration** des cocons, **vapeur sèche** sur les surfaces adaptées, **mise au froid** des textiles précieux. Un **insecticide professionnel** peut fermer le périmètre, dans les plinthes et les rainures seulement : ni aliment, ni vêtement, ni literie n’en reçoit.' },
      { t: 'La vérification : une nouvelle mesure', x: 'Un ou deux **pièges à phéromones** servent d’instruments de contrôle, pour les mâles uniquement. Le bilan vous est expliqué, une attestation est rédigée sur demande, et la **garantie d’un an** prévoit un autre passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Melun (77000) : cinq relevés types, cinq foyers',
    cas: [
      { t: 'Papillons au salon, rien en cuisine', x: 'Point A : ils tournent autour du canapé. Point B : leurs ailes sont bicolores. Dans cette situation type, le foyer est une denrée hors de la cuisine, coupe de noix, mangeoire de la perruche ou couronne d’épis séchés. On l’enlève, on traite les angles de la pièce, et les étagères de la cuisine restent en paix.' },
      { t: 'Trous dans une seule écharpe', x: 'Imaginons une seule étoffe abîmée, le reste sain. Point A : la patère de l’entrée. Point B : des fils de soie. Le foyer peut être le bonnet de laine ou le sac de feutre suspendu contre elle. L’inspection s’arrête à ce mètre carré, et le traitement aussi.' },
      { t: 'Une colonne de cuisines dans une tour', x: 'Trois occupants signalent des papillons, un seul des vers. Ce scénario désigne son logement sans accuser personne : la denrée en cause vient peut-être d’un achat récent. Le bailleur organise la visite, les autres cuisines sont simplement contrôlées.' },
      { t: 'Le tapis entre deux chambres', x: 'Supposons des pulls troués dans deux armoires voisines. La droite qui les relie passe par un tapis de laine, dans le couloir. Aspiré des deux côtés, passé à la vapeur si la teinture l’autorise, il cesse de nourrir les deux pièces.' },
      { t: 'La cuisine d’un établissement', x: 'Un responsable imaginaire trouve des grumeaux dans la chapelure et des papillons près de la porte de livraison. Les deux points encadrent la réserve sèche. Lots mis à part, rayonnages vidés, fissures traitées après le service, pièges témoins : le compte rendu garde la trace de chaque mesure.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Melun : le lieu du foyer désigne aussi celui qui paie',
    paras: [
      'Là encore, tout part de la source. Si elle se trouve dans vos denrées, vos tapis ou vos habits, le traitement vous revient, **que vous soyez locataire ou propriétaire**. C’est la situation courante : une infestation née de la vie du logement ne met pas en cause le bâtiment.',
      'Si la source était en place le jour de votre arrivée, vous disposez d’un texte. La **loi du 6 juillet 1989** (article 6) charge le bailleur de remettre un logement sans espèces nuisibles ni parasites ; service-public.fr range aussi l’absence d’animaux nuisibles parmi les critères de décence. Dans une ville où sept ménages sur dix environ ne possèdent pas leur logement, gardez ce réflexe : photo, date, courrier.',
      'Si elle se situe entre deux logements, dans une gaine, une cave collective ou un grenier commun, écrivez au **syndic** ou à l’organisme bailleur. Une désinsectisation des communs peut être répercutée sur les charges des occupants. Les situations intermédiaires sont passées en revue dans [notre article sur la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À Melun, quel tarif pour faire traiter une cuisine ou une penderie ?', a: 'La base est de **120 € TTC** pour une pièce. Dès qu’il y a deux foyers ou un logement entier à traiter, le devis est établi gratuitement d’après vos images. Le barème est public : [tarifs des mites](/tarifs/mites).' },
    { q: 'Un papillon vole dans mon entrée : par où commencer la recherche ?', a: 'Par ses ailes. Deux couleurs vous envoient vers les denrées, y compris celles du chien ou des oiseaux. Une robe dorée vous garde dans l’entrée : manteaux, bonnets, tapis de laine. Le second repère est l’heure et la hauteur où vous le voyez.' },
    { q: 'J’habite une tour de Montaigu : comment savoir si le foyer est chez moi ?', a: 'Cherchez des **larves**, pas des papillons. Un adulte peut venir d’ailleurs ; un ver au plafond ou une toile dans un paquet prouvent que l’insecte se nourrit sur place. Sans larve chez vous, prévenez le gardien ou le bailleur.' },
    { q: 'Ma cave de l’île Saint-Étienne est humide : est-ce cela qui attire les mites ?', a: 'Rien ne permet de le dire. Ce qui les nourrit, c’est la laine, la plume, le feutre ou le cuir que l’on y dépose. Videz-la de ses textiles, ou rangez-les nettoyés dans des housses étanches, à l’étage de préférence.' },
    { q: 'Je loue un studio près du site universitaire : qui prévenir si des papillons sont déjà là ?', a: 'Votre propriétaire ou le gestionnaire de la résidence, par écrit, dès que vous les voyez, avec une image. Laissez vos provisions dans des boîtes closes tant que les placards n’ont pas été vidés et contrôlés.' },
    { q: 'Les péniches et les quais de Seine jouent-ils un rôle ?', a: 'Pas pour ces insectes. Un transport de grain peut faire penser à eux, mais aucun fait ne relie les mites de votre placard au fleuve. Le relevé utile se fait à deux mètres de votre plan de travail.' },
    { q: 'Mes bureaux sont près de la préfecture : intervenez-vous après la fermeture ?', a: 'Oui, le soir et le week-end, au tarif habituel. Nous contrôlons la salle de pause, le vestiaire et les moquettes de laine. Une attestation peut être jointe à votre dossier d’hygiène ou transmise au propriétaire des murs.' },
    { q: 'Comment mesurer l’ampleur d’une infestation sans matériel ?', a: 'Comptez les paquets touchés plutôt que les papillons. Un seul paquet : début probable. Trois denrées différentes et des cocons au plafond : l’affaire dure. D’après l’université du Kentucky, le nombre d’insectes visibles augmente avec l’ancienneté du foyer.' },
    { q: 'Que faire si je trouve deux sortes de mites chez moi ?', a: 'Traitez-les comme deux dossiers. Elles ne partagent ni repas ni cachette, donc deux sources existent. Nous pouvons nous en occuper au cours d’une seule visite, avec un relevé et un traitement pour chacune. L’article [mite alimentaire ou des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous aide à préparer les photos.' },
    { q: 'À quelle distance du foyer la larve de cuisine peut-elle s’éloigner ?', a: 'Aucune valeur sûre à vous donner, mais elle quitte bel et bien l’aliment et grimpe jusqu’au plafond. Contrôlez donc toute la pièce, dessus de meubles et boîtes à rideaux compris, et pas seulement l’étagère atteinte.' },
    { q: 'Un vieux tapis de famille peut-il être sauvé ?', a: 'Oui, si la trame tient encore. L’aspiration sur l’endroit et l’envers, puis la vapeur ou le froid, éliminent les larves sans produit sur la laine. Le traitement insiste sur les bords et la partie cachée sous un meuble : c’est là qu’elles mangent.' },
    { q: 'Le congélateur de la cuisine suffit-il pour un pull en cachemire ?', a: 'Il convient s’il descend entre −18 et −20 °C et si vous patientez **deux semaines au moins**. Emballez le pull hermétiquement. Pour une denrée en petit sachet, l’université du Kentucky retient quatre jours à −18 °C.' },
    { q: 'Pourquoi ai-je encore vu un papillon après avoir tout jeté ?', a: 'Un cocon formé avant le tri a pu s’ouvrir. C’est un retardataire, pas forcément une rechute. Relevez le jour et la pièce : si les observations s’espacent, tout va bien ; si elles se rapprochent, un foyer reste à trouver.' },
    { q: 'Les pièges servent-ils à localiser le foyer ?', a: 'Un peu : on en place deux et l’on regarde lequel se garnit. Ils n’attirent toutefois que des mâles et ne disent rien des larves. Ils donnent une tendance, que le technicien complète par une fouille.' },
    { q: 'Est-il prudent de vaporiser un insecticide sur mes habits ?', a: 'Non, l’université du Kentucky le déconseille pour les vêtements comme pour la literie. Lavage chaud, pressing, sèche-linge ou froid : un de ces quatre moyens convient à presque chaque étiquette. Le produit professionnel, lui, reste dans les rainures du meuble.' },
    { q: 'Le bois odorant et les boules à l’ancienne éloignent-ils les larves ?', a: 'Le cèdre n’est que rarement efficace, toujours selon la même université. Quant au paradichlorobenzène de certaines boules d’autrefois, l’Europe ne l’admet plus comme biocide depuis 2008. Aucun des deux ne remplace la recherche de la source.' },
    { q: 'Quelqu’un de la famille est allergique : faut-il s’inquiéter ?', a: 'Les mites ne piquent personne et aucune maladie ne leur est attribuée. Des réactions allergiques existent avec la mite des vêtements : signalez ce point avant la visite, nous privilégierons l’aspiration et la vapeur. Votre médecin reste juge du reste.' },
    { q: 'Combien de fois devrez-vous venir ?', a: 'Une visite suffit quand la source est unique et bien identifiée. Un foyer ancien, réparti dans plusieurs pièces, peut demander un second traitement. Le technicien vous le dit après avoir vu les lieux, et la garantie d’un an reste valable dans tous les cas.' },
    { q: 'Vous occupez-vous aussi du Mée-sur-Seine et de Dammarie-les-Lys ?', a: 'Oui, les deux communes touchent Melun et ont leur propre page : [mites au Mée-sur-Seine](/mites/le-mee-sur-seine) et [mites à Dammarie-les-Lys](/mites/dammarie-les-lys). Pour les autres villes, partez de la page [traitement des mites](/services/mites).' },
    { q: 'Que noter avant de vous téléphoner ?', a: 'Trois lignes : la pièce, la couleur ou la taille de l’insecte, la date de la première observation. Ajoutez votre quartier et l’étage si l’immeuble a un ascenseur. Avec cela, un appel au **07 68 07 72 19** ou un message WhatsApp suffit pour vous répondre.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Melun', 'quartiers, base de mesure Melun-Lieusaint, Seine et Almont'),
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
      titre: 'Se débarrasser des mites à Melun (77000) : sept coordonnées à connaître',
      points: [
        '**L’espèce** : bicolore, elle vit de denrées ; dorée, elle vit de fibres animales.',
        '**Le lieu** : là où l’insecte vole, pas forcément là où il est né.',
        '**Le foyer** : il se déduit des deux premiers, puis se vérifie sur place.',
        '**Le traitement** : retrait, aspiration, vapeur, froid, et produit dans les rainures en dernier.',
        '**Le contrôle** : des pièges à mâles mesurent la baisse, sans rien éradiquer.',
        '**Le prix** : pour une pièce, à partir de 120 € TTC ; pour le reste, devis ([barème](/tarifs/mites)).',
        '**Le délai de recours** : un an de garantie, et une ligne d’**urgence** ouverte toute la semaine.',
      ],
    },
    barometre: 'Tailles, températures et durées ont une origine vérifiable, indiquée en fin de page. Pour approfondir chaque espèce : [trouver la source des mites alimentaires](/blog/mites-alimentaires-cuisine) et [protéger ses lainages des mites](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vos relevés ne collent avec aucune des deux espèces ? Le petit guide en images [identifier un insecte de la maison](/identifier-nuisible) élargit la comparaison à d’autres habitants des placards et des tapis.',
    methodes: {
      titre: 'Élimination des mites à Melun : choisir le moyen selon la distance au foyer',
      intro: 'Le traitement s’organise en cercles. Au contact de la source, on enlève et on aspire. Autour, on chauffe ou l’on refroidit. En bordure, on protège les fentes. Les cinq moyens se répartissent ainsi, sans se remplacer.',
      items: [
        { t: 'Au centre : retirer', x: 'Le paquet, la laine trop abîmée ou le nid vide partent en premier, sous emballage. Tant qu’ils restent, tout le reste du traitement travaille pour rien.' },
        { t: 'Tout près : aspirer', x: 'Les larves en déplacement et les cocons se trouvent sur les parois voisines. L’appareil suit les arêtes, les perçages, les glissières de tiroir et la lisière des tapis.' },
        { t: 'Sur les supports : la vapeur sèche', x: 'Elle passe sur le stratifié, le carrelage, les matelassages robustes. La chaleur agit sur l’instant, avec peu d’eau et aucun résidu.' },
        { t: 'Pour les pièces fines : le froid', x: 'Soie, fourrure et lainage léger s’accommodent mal d’un jet brûlant. Dans un sac étanche, ils passent deux semaines au minimum entre −18 et −20 °C.' },
        { t: 'Au bord : l’insecticide ciblé', x: 'Une application fine dans les plinthes et les joints arrête les larves dispersées. Seul un applicateur titulaire du Certibiocide s’en charge, après avoir vidé le meuble.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte aux Melunais',
      items: [
        { t: 'Une localisation avant une facture', x: 'Nous situons le foyer, puis nous fixons l’étendue du traitement. Une pièce saine n’est pas comptée.' },
        { t: 'Une lecture de l’immeuble', x: 'Dans une ville d’appartements, nous savons quand la question dépasse votre porte et comment la poser au gestionnaire.' },
        { t: 'Des mots simples', x: 'Le technicien montre la larve, le cocon et la source. Vous saurez refaire ce relevé seul.' },
        { t: 'Un prix stable', x: 'Celui du devis. Soir, samedi et dimanche ne le font pas bouger.' },
        { t: 'Du tact', x: 'Pas de logo sur le véhicule si vous le souhaitez, et une arrivée sans commentaire dans la cage d’escalier.' },
        { t: 'Un appui pour vos démarches', x: 'Attestation datée pour le bailleur, le syndic ou l’inspection d’hygiène, plus une année de garantie.' },
      ],
    },
    attente: {
      titre: 'Avant la visite à Melun : préparer de bons relevés',
      faire: [
        'Coller un repère de **papier** là où chaque insecte est vu.',
        'Photographier la mite près d’une **règle** ou d’une pièce.',
        'Ouvrir les denrées **les plus anciennes** en premier.',
        'Réunir les textiles troués sur un **drap clair**, puis les ensacher.',
        'Demander à **un voisin** s’il observe la même chose.',
      ],
      eviter: [
        'Tout nettoyer avant d’avoir **localisé** quoi que ce soit.',
        'Brûler ou parfumer pour **chasser** les papillons.',
        'Ranger ensemble lainages sains et lainages **douteux**.',
        'Diffuser un aérosol **au-dessus du garde-manger**.',
        'Attendre l’hiver : le **chauffage** entretient le cycle.',
      ],
      note: 'Des lainages troués, aucune mite dorée et des dépouilles poilues au bord du tapis ? Vos relevés pointent vers [l’anthrène des tapis](/blog/anthrenes-origine-traitement), qui demande sa propre recherche.',
    },
    tarifsIntro: 'À Melun, le coût d’un traitement se lit sur le plan du logement : un point et une pièce, ou plusieurs points et un traitement de tout l’appartement. L’espèce et la valeur des textiles s’y ajoutent. Nous vous répondons d’après vos photos, avant la route.',
    garantie: {
      titre: 'Un nouveau point sur la carte après le traitement ? La garantie melunaise',
      paras: [
        'Une observation unique, dans les semaines suivantes, correspond en général à un cocon tardif. Marquez l’endroit et la date. Rien d’autre à faire, sinon garder vos boîtes fermées.',
        'Deux points nouveaux ou une larve vivante changent la situation : la source a survécu ou une autre est arrivée. Vous avez **un an** pour nous le dire. Nous reprenons les mesures, nous cherchons le foyer manqué et nous traitons ce point-là si besoin.',
      ],
    },
    pros: {
      titre: 'Administrations, écoles et commerces de Melun : des relevés écrits',
      intro: 'Une collectivité ou un commerce doit pouvoir prouver ce qu’il a fait. En cuisine, le règlement (CE) n° 852/2004 demande des moyens adaptés contre les organismes nuisibles ; ailleurs, un compte rendu clair évite les discussions.',
      items: [
        { t: 'Restauration scolaire et d’entreprise', x: 'Contrôle des réserves sèches en période creuse, plan des points inspectés, pièges témoins numérotés.' },
        { t: 'Boutiques des rues piétonnes', x: 'Laine, cuir, feutre ou épicerie fine : inspection de l’arrivage et de l’arrière-salle, hors présence des clients.' },
        { t: 'Hôtel et centre d’hébergement', x: 'L’Insee recense à Melun un hôtel et un hébergement collectif. Couvertures, moquettes et rideaux s’y vérifient par série de chambres.' },
        { t: 'Bailleurs du plateau', x: 'Recherche du logement source dans une colonne, visites groupées, attestation remise au gestionnaire. Écrivez-nous par la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Après le passage : cinq mesures pour ne plus revoir de mites à Melun',
      items: [
        { t: 'Un couvercle par denrée', x: 'Si chaque aliment a son bocal, un éventuel foyer a déjà une adresse. Vous n’aurez plus rien à localiser.' },
        { t: 'Une date sur le couvercle', x: 'Le jour d’ouverture écrit au feutre suffit pour finir le plus ancien avant d’entamer le suivant.' },
        { t: 'Un tour des angles', x: 'Plafond, dessus de meuble, dos de tiroir : deux minutes de lampe à chaque grand ménage.' },
        { t: 'Des lainages propres avant l’été', x: 'Lavés ou passés au pressing, puis glissés dans une housse fermée, ils ne portent plus de trace de sueur.' },
        { t: 'Un tapis qui respire', x: 'Soulevez-le, aspirez l’envers et le sol, changez l’orientation : les larves n’aiment pas être dérangées.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Melun (77000) : un repère, un appel, un passage',
      paras: [
        'Une épicerie qui découvre des toiles dans son vrac, une garde-robe de laine attaquée avant un départ, des vers au-dessus de la table d’un nourrisson : appelez sans attendre d’avoir tout compris. L’**urgence** se gère sept jours sur sept, sans majoration.',
        'Au **07 68 07 72 19**, un **exterminateur** écoute vos deux repères, vous dit quoi isoler et vous propose un créneau à Melun. Le même numéro reçoit vos photos sur WhatsApp.',
      ],
    },
    mairieNote: 'La **mairie** de Melun n’intervient pas pour des mites dans un logement occupé. Selon l’endroit du foyer, adressez-vous au **bailleur**, au **syndic** ou à une entreprise. Signalez en revanche au service d’hygiène un logement insalubre ou un local muré d’où sortent des insectes.',
  },
}

export default fiche
