import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94021', 'Chevilly-Larue')
const WIKI_CL = wiki('Chevilly-Larue', 'géographie, secteurs, quartiers, logement, transports, monuments')
const WIKI_MIN = wiki('Marché d’intérêt national de Rungis', 'superficie, horaires, secteurs')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Des pavillons de Larue aux immeubles du quartier Sorbiers-Saussaie, avec la moitié nord du marché de Rungis au milieu : Chevilly-Larue vit au rythme des denrées et des cartons qui circulent. Nous identifions la blatte, trouvons d’où elle vient et traitons maisons, appartements et locaux professionnels.',
  societe: {
    titre: 'Société de désinsectisation à Chevilly-Larue (94550) : une commune entre pavillons, cités et marché de gros',
    paras: [
      'Chevilly-Larue réunit **19 826 habitants** sur **4,22 km²** (Insee). Wikipédia la situe tout entière sur le **plateau de Longboyau**, à sept kilomètres au sud-sud-est de Paris, sans qu’aucun cours d’eau la traverse. Elle se lit en trois bandes : **Larue** à l’ouest, plutôt pavillonnaire ; la **moitié nord du marché d’intérêt national de Rungis** au centre ; **Chevilly** à l’est, avec de l’habitat collectif au nord et des pavillons au sud.',
      'En 2022, la ville comptait **9 188 logements**, dont **80,1 % d’appartements** et **15,1 % de maisons** (Wikipédia). Cette proportion de maisons, bien plus forte que dans les communes collées à Paris, change notre travail : à côté de la **blatte germanique** des cuisines d’immeuble, nous rencontrons aussi des situations de maison individuelle, où le cafard entre par un siphon, un sous-sol ou un carton plutôt que par la colonne du voisin. Notre **société de désinsectisation** adapte son traitement à chacun de ces deux mondes.',
      'Nos techniciens partent de **Saint-Maurice**, n’importe quel jour, en soirée comme le samedi ou le dimanche, sans hausse de tarif. Les Chevillais nous appellent aussi contre les rats, les souris, les punaises de lit, les puces et les fourmis : [dératisation à Chevilly-Larue](/deratisation/chevilly-larue), [souris à Chevilly-Larue](/souris/chevilly-larue), [punaises de lit à Chevilly-Larue](/punaises-de-lit/chevilly-larue), [puces à Chevilly-Larue](/puces/chevilly-larue) et [fourmis à Chevilly-Larue](/fourmis/chevilly-larue).',
    ],
  },
  chiffres: [
    { valeur: '80,1 %', texte: 'des logements chevillais étaient des appartements en 2022 (Wikipédia). Dans ces immeubles, la blatte germanique circule d’une cuisine à l’autre par les gaines et les descentes d’eau.', source: WIKI_CL },
    { valeur: '15,1 %', texte: 'de maisons individuelles, la même année : une part importante pour la petite couronne. Dans un pavillon, la blatte arrive par les canalisations, le sous-sol ou ce que l’on rapporte chez soi.', source: WIKI_CL },
    { valeur: '232 ha', texte: 'c’est la surface du marché d’intérêt national de Rungis, partagé entre Rungis et Chevilly-Larue, présenté par Wikipédia comme le plus grand marché de produits agricoles au monde.', source: WIKI_MIN },
    { valeur: '30 000', texte: 'individus : la lignée qu’une unique femelle germanique peut engendrer sur douze mois si rien ne l’arrête, calcule l’université de Californie. Laisser filer une saison, c’est multiplier le travail.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Chevilly-Larue : de Larue à la Saussaie, nos repères de terrain',
    intro: 'Wikipédia cite cinq quartiers : **Larue**, **Centre**, **Sorbiers Saussaie**, **La Guinet** et **Bretagne**. Entre l’A6 à l’ouest, la RN 7 à l’est et le marché de gros au milieu, on passe en quelques centaines de mètres du pavillon à la barre d’immeubles, et la chasse aux blattes ne se mène pas pareil.',
    zones: [
      {
        nom: 'Larue et les rues pavillonnaires',
        texte: 'À l’ouest, **Larue** est majoritairement pavillonnaire. Dans une maison, il n’y a pas de colonne d’eau partagée avec dix voisins : quand des blattes s’installent, elles sont arrivées par un **siphon** asséché (douche d’étage, évier de garage, buanderie), par un **regard** du jardin ou dans un carton. Nous inspectons la cuisine, les pièces d’eau, le garage et le sous-sol s’il existe, et nous traitons en fonction de l’espèce trouvée.',
        photo: photoVille('chevilly-larue', 'maison-rue-des-alouettes.jpg', 'Pavillon blanc aux arcs de brique, marquise et chevrons de bois apparents, rue des Alouettes à Chevilly-Larue', 'Un pavillon de la **rue des Alouettes** : dans une maison, la blatte vient d’une canalisation ou d’un carton, jamais d’un palier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_28_Rue_Alouettes_-_Chevilly-Larue_(FR94)_-_2022-06-03_-_1.jpg'),
      },
      {
        nom: 'Autour de l’église Sainte-Colombe',
        texte: 'L’**église Sainte-Colombe**, classée monument historique en 1928 (Wikipédia), est l’un des repères de la commune. Autour, maisons, petits immeubles et commerces de proximité se côtoient. Une boutique alimentaire avec un logement au-dessus, c’est une configuration que nous connaissons bien : si l’arrière-boutique est infestée, les blattes montent par les évacuations. Le traitement doit alors viser les deux niveaux à la fois.',
        photo: photoVille('chevilly-larue', 'eglise-sainte-colombe.jpg', 'L’église Sainte-Colombe de Chevilly-Larue', 'L’**église Sainte-Colombe** : autour, commerces et logements superposés, où une arrière-boutique infestée gagne vite les étages.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Ste_Colombe_Chevilly_Larue_16.jpg'),
      },
      {
        nom: 'Sorbiers-Saussaie et l’habitat collectif',
        texte: 'Dans le secteur de Chevilly, Wikipédia situe l’**habitat collectif** au nord. Le secteur « Les Sorbiers - Lallier » est classé quartier prioritaire depuis 2024, avec **3 619 habitants** sur **13 hectares** (Wikipédia). Dans ces résidences, les logements partagent locaux à poubelles, caves et colonnes : un traitement isolé tient rarement. Nous traitons l’appartement, repérons les arrivées par la colonne et remettons au locataire un document à transmettre au **bailleur** pour une action par cage d’escalier.',
        photo: photoVille('chevilly-larue', 'vue-nocturne.jpg', 'Vue nocturne des immeubles de Chevilly-Larue', 'Les **immeubles de Chevilly-Larue** de nuit : c’est à cette heure que les blattes sortent des gaines pour gagner les cuisines.', 'Valentin Ottone', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Chevilly-Larue_Vue_nocturne.jpg'),
      },
      {
        nom: 'Bretagne, la ligne 14 et le tramway T7',
        texte: 'Depuis 2024, la **ligne 14** dessert les stations **Chevilly-Larue** et L’Haÿ-les-Roses ; le **tramway T7**, ouvert en 2013, compte cinq arrêts dans la commune, dont **Bretagne** et **Moulin Vert** (Wikipédia). Les blattes, elles, ne prennent pas les transports : pour elles, le moment critique reste l’emménagement : cartons, meubles en kit et électroménager d’occasion apportent souvent les premières femelles et leurs capsules d’œufs.',
        photo: photoVille('chevilly-larue', 'metro-14-tramway-t7.jpg', 'La station Chevilly-Larue de la ligne 14 et le tramway T7', 'La station **Chevilly-Larue**, ligne 14 et T7 : les blattes ne voyagent pas en métro, mais dans les cartons de déménagement.', 'Idris2000', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Chevilly-Larue_M%C3%A9tro_14_Tramway_T7_2024_07.jpg'),
      },
      {
        nom: 'Le sud pavillonnaire et les anciens domaines',
        texte: 'Au sud de Chevilly, l’habitat redevient pavillonnaire. La commune garde par ailleurs la trace de grandes propriétés : un pavillon de chasse du XVIIIe siècle devenu en 1864 le **séminaire des Missions** de la congrégation du Saint-Esprit, et le domaine du **Bon-Pasteur**, dont la commune a racheté une moitié pour en faire un parc public (Wikipédia). Dans les maisons avec jardin, la vigilance porte sur les sous-sols, les siphons et les **regards**.',
        photo: photoVille('chevilly-larue', 'chapelle-des-spiritains.jpg', 'La chapelle des Spiritains à Chevilly-Larue', 'La **chapelle des Spiritains**, héritage d’un ancien domaine : dans les maisons avec jardin, sous-sols et regards sont les premiers points à inspecter.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chapelle_Spiritains_Chevilly_Larue_5.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Votre cafard à Chevilly-Larue : comparez avec ces 4 photos',
    intro: 'Dans une commune où cohabitent tours, résidences et pavillons, les deux grandes blattes d’Île-de-France se rencontrent. Le gros insecte sombre surpris dans le garage d’une maison de Larue n’est pas celui qui court derrière le grille-pain d’un appartement des Sorbiers. Une photo sur WhatsApp et nous tranchons.',
    items: [
      {
        nom: 'La blatte germanique, la petite des cuisines',
        texte: 'Robe beige, **13 à 16 mm**, deux lignes noires longitudinales sur le bouclier qui précède les ailes. Le dehors lui est fatal en hiver, aussi ne quitte-t-elle pas les logements tièdes et humides : arrière du réfrigérateur, socle du lave-vaisselle, dessous de l’évier, fentes d’un plan de travail. C’est l’espèce majoritaire dans les appartements chevillais.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** et ses deux lignes noires : l’espèce des appartements de Chevilly-Larue.' },
      },
      {
        nom: 'La blatte orientale, la grosse des sous-sols',
        texte: 'Un corps de **18 à 29 mm**, laqué de noir, une allure pataude, aucune capacité de vol : la blatte orientale hante les sous-sols, les collecteurs et les tuyauteries. À Chevilly-Larue, pas de rivière pour l’expliquer : elle vient des **réseaux d’assainissement**. On la surprend dans les garages, les sous-sols de pavillons et les rez-de-chaussée d’immeubles.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale**, sombre et luisante : celle des sous-sols et des garages de pavillons.' },
      },
      {
        nom: 'L’oothèque, signe d’une ponte sur place',
        texte: 'Chez la germanique, l’étui brun et strié mesure **environ 6 mm** et contient de 18 à 50 œufs, trente en moyenne. La mère le traîne derrière elle jusqu’aux derniers jours d’incubation : un insecticide pulvérisé à ce moment ne l’atteint pas. Celui de l’orientale est plus gros et déposé près de la nourriture ([œufs de cafards : les reconnaître](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Femelle germanique et son **oothèque** : une capsule qui voyage avec la mère et résiste aux produits.' },
      },
      {
        nom: 'Les jeunes, souvent pris pour d’autres insectes',
        texte: 'À l’éclosion, les nymphes mesurent **environ 3 mm**, sont foncées et sans ailes. Le premier réflexe est souvent de penser à des fourmis. Si les tailles varient d’un individu à l’autre, la colonie a déjà enchaîné plusieurs mues : il faut intervenir avant que les adultes ne s’aventurent en pleine lumière ([bébé cafard : comment le reconnaître](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: '**Nymphes** de germanique : quelques millimètres, sombres, sans ailes, souvent confondues avec des fourmis.' },
      },
    ],
  },
  local: {
    titre: 'Chevilly-Larue au quotidien : marché de gros, plateau sans rivière et chantiers',
    paras: [
      'Le **marché d’intérêt national de Rungis** occupe le centre de la commune. Wikipédia le décrit comme le plus grand marché de produits agricoles au monde : fruits et légumes, viandes, produits de la mer, produits laitiers, fleurs. Il travaille surtout la nuit, vers 3 ou 4 heures, et ses rayons se vident vers 11 heures. Ce que cela change pour nous : beaucoup de restaurateurs, commerçants et transporteurs de la région manipulent cagettes, cartons et palettes. Tout emballage qui a séjourné dans un entrepôt chaud peut cacher une femelle ou une capsule, d’où l’intérêt d’un **contrôle à réception** systématique dans une cuisine professionnelle.',
      'La commune est posée sur le **plateau de Longboyau**, entre 83 et 94 mètres d’altitude, sans aucun cours d’eau (Wikipédia). On en conclut parfois qu’il n’y a pas de « gros cafards noirs » : c’est faux. La blatte orientale n’a pas besoin d’une rivière, elle vit dans les **égouts** et les **canalisations** des bâtiments. Dans un pavillon, elle remonte par une évacuation peu utilisée ; dans un immeuble, par le sous-sol.',
      'La ville se transforme. La cité Anatole-France a été reconstruite en un nouveau quartier, Anatole-Les Meuniers, dont les premières résidences ont ouvert fin 2016 (Wikipédia) ; la ligne 14 est arrivée en 2024. Les déménagements qui accompagnent ces changements sont la première porte d’entrée des blattes germaniques dans un logement neuf : elles voyagent dans les cartons, sous les tiroirs, dans les moteurs d’appareils. Déballer vite, sortir les cartons et inspecter l’électroménager d’occasion à la lampe évitent la plupart des ennuis.',
      'Enfin, Chevilly-Larue est un carrefour : l’**A6** la traverse, l’A86 passe à proximité et la **RN 7** marque sa limite est. Wikipédia recensait **1 208 entreprises** sur la commune en 2010, dont une large majorité dans le commerce, les transports et les services. Entrepôts, cuisines de restauration et locaux de stockage alimentaire ont des obligations précises contre les nuisibles : nous les aidons à les tenir ([plan de lutte en restauration](/blog/restaurant-plan-lutte-nuisibles)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Chevilly-Larue (94550) : notre méthode en 4 temps',
    etapes: [
      { t: 'Le diagnostic sur photo', x: 'Un cliché pris au téléphone, même imparfait, et transmis par WhatsApp : nous voyons s’il s’agit de la petite ou de la grosse blatte et jugeons l’étendue. Le montant tombe aussitôt, à partir de **120 € TTC** pour les petites surfaces (T1, T2) ; pavillons, grands logements et locaux font l’objet d’un chiffrage offert ([tarifs](/tarifs/cafards)).' },
      { t: 'La visite et la recherche du nid', x: 'Appartement des Sorbiers ou pavillon de Larue, la méthode est la même : lampe, miroir, et inspection systématique des appareils, des meubles bas, des plinthes et des traversées de tuyaux. En maison, le technicien descend aussi au garage ou au sous-sol et vérifie les siphons et les regards.' },
      { t: 'Le traitement ciblé', x: 'Germanique : points de **gel appât** sur ses chemins habituels, et, pour une population très dense, **pulvérisation ciblée** confiée à un technicien titulaire du **Certibiocide**. Orientale : action au sous-sol, dans les bondes et autour des tuyaux qui traversent les dalles. Là où aucun produit n’est souhaité, la **vapeur sèche** prend le relais.' },
      { t: 'Le contrôle et les documents', x: 'Les capsules protègent les œufs ; des jeunes peuvent donc sortir après le passage. Nous revenons selon les termes du devis pour vérifier et compléter. Une **garantie d’un an** accompagne le traitement, ainsi qu’un document écrit que vous pourrez produire devant votre propriétaire, la copropriété ou un inspecteur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Chevilly-Larue (94550) : les demandes types',
    cas: [
      { t: 'Le pavillon où les blattes sortent du garage', x: 'De gros insectes sombres le soir près de la porte du sous-sol ou dans la buanderie. Ce sont des **blattes orientales** remontées d’une évacuation peu utilisée. Le niveau inférieur et les tampons sont traités, les bondes remises en eau, et vous repartez avec la liste des trous à combler ([cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'L’appartement d’une résidence du nord de Chevilly', x: 'Des blattes couleur noisette près de l’évier, toujours plus nombreuses en dépit des bombes achetées au supermarché. Elles empruntent la colonne : agir chez un seul locataire ne règle rien. Gel bien placé, trous bouchés, puis rapport écrit destiné au bailleur pour réclamer une opération sur toute la cage.' },
      { t: 'Le restaurant qui s’approvisionne en gros', x: 'Des blattes aperçues dans la réserve, entre les cagettes. Intervention entre deux services, mise en place d’un **contrôle des livraisons**, d’un plan écrit et d’un cahier de suivi, et remise de l’attestation qu’un inspecteur d’hygiène voudra voir.' },
      { t: 'Le logement neuf près du tramway', x: 'Un mois ou deux après la remise des clés, de petites blattes se montrent près du lave-linge ou du four, arrivées avec un appareil ou des cartons. Un foyer jeune se traite vite et bien, à condition d’agir avant qu’il atteigne les gaines ([gel du commerce : pourquoi il échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
      { t: 'La maison achetée ou louée qui était inoccupée', x: 'Wikipédia comptait **6,3 %** de logements vacants dans la commune en 2022. Une maison restée fermée a souvent des siphons secs et parfois une colonie installée sans témoin. Remise en eau des évacuations, recherche du foyer, traitement adapté à l’espèce avant d’emménager.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Chevilly-Larue : qui doit payer le traitement ?',
    paras: [
      'Locataire d’un appartement ou d’une maison à Chevilly-Larue ? Votre propriétaire devait vous louer un bien **exempt de toute infestation d’espèces nuisibles et parasites**, selon l’article 6 de la loi de 1989 sur les baux d’habitation. Des blattes présentes dès votre arrivée relèvent donc, en principe, de sa poche. Gardez des clichés horodatés et adressez-lui un courrier sans tarder.',
      'Une fois installé, si les insectes n’envahissent que votre logement, la dépense vous incombe le plus souvent. Mais dans les résidences du nord de Chevilly, dès que caves, locaux à déchets, colonnes ou plusieurs foyers sont concernés, c’est au **bailleur** ou au **syndic** de prendre les choses en main, quitte à répercuter le coût : service-public.fr range la désinsectisation des **parties communes** parmi les charges que l’on peut récupérer sur les occupants.',
      'Pour un pavillon, la question est plus simple : le propriétaire occupant paie, le locataire d’une maison paie en cours de bail sauf infestation antérieure à son arrivée. Dans tous les cas, notre attestation décrit l’espèce, les pièces traitées et l’origine probable, ce qui facilite la discussion ([nuisibles en location : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Chevilly-Larue : combien faut-il compter pour éliminer des cafards ?', a: 'Un T1 ou un T2 se traite à partir de **120 € TTC**. Pour un pavillon de Larue, un appartement familial ou une boutique, nous établissons un devis offert, d’après vos images ou une conversation téléphonique, avant de nous déplacer ([détail des prix](/tarifs/cafards)).' },
    { q: 'Pouvez-vous intervenir en urgence à Chevilly-Larue le soir ou le week-end ?', a: 'Oui. Une urgence peut tomber un dimanche soir : nos équipes travaillent tous les jours, et le tarif reste celui de la semaine. Le premier créneau libre vous est proposé dès votre appel. Pour une entreprise, nous venons quand l’activité est arrêtée.' },
    { q: 'Je suis grossiste ou transporteur près du marché de Rungis : intervenez-vous dans les locaux professionnels ?', a: 'Oui, dans les entrepôts, réserves et locaux de stockage, en dehors de vos heures de travail. Le marché vivant surtout la nuit, nos passages peuvent se faire en journée, une fois l’activité retombée. Vous recevez les pièces qu’attend un auditeur : plan écrit, carnet de visites, attestation, conformément au droit européen de l’hygiène alimentaire.' },
    { q: 'Mon restaurant s’approvisionne en cagettes et cartons : comment éviter d’importer des blattes ?', a: 'Inspectez la marchandise à son arrivée, pas une fois rangée : ouvrez les cartons à l’extérieur de la cuisine, ne stockez pas les emballages vides, videz les cagettes dans des bacs propres. Un gel posé dans les zones chaudes de la réserve et un suivi régulier complètent la prévention.' },
    { q: 'Ma maison est à Larue : par où entrent les cafards ?', a: 'Rarement par les murs, presque toujours par les **évacuations** (siphon de garage, de buanderie ou de douche peu utilisée), les **regards** du jardin et ce que vous rentrez (cartons, appareils, bois). Un filet d’eau hebdomadaire dans chaque bonde inutilisée et un joint autour des tuyaux suffisent souvent à fermer la route.' },
    { q: 'J’habite aux Sorbiers ou à la Saussaie : pourquoi les cafards reviennent-ils ?', a: 'Votre logement est relié aux autres par les descentes d’eau et les conduits techniques. Tant qu’un appartement de la même colonne héberge une colonie, les insectes reviennent. Nous traitons chez vous, puis rédigeons un compte rendu que vous transmettez au bailleur pour réclamer une opération sur l’ensemble de la cage.' },
    { q: 'Pas de rivière à Chevilly-Larue : pourquoi des blattes noires ?', a: 'Elles sortent des **réseaux d’assainissement**. La blatte orientale vit dans les égouts, les canalisations et les caves, pas au bord de l’eau. Elle remonte par une évacuation qui sèche ou un tampon mal ajusté, ce qui explique sa présence dans les sous-sols et garages de pavillons.' },
    { q: 'Nous avons emménagé dans une résidence neuve d’Anatole-Les Meuniers : est-ce normal de voir des cafards ?', a: 'Pas normal, mais courant : les déménagements transportent des blattes dans les colis, les meubles démontés et les appareils. Un immeuble neuf n’a généralement qu’un seul point de départ, et une intervention rapide l’éteint avant que les conduits soient gagnés. Signalez-le aussi au gestionnaire si plusieurs logements sont touchés.' },
    { q: 'La ligne 14 et le tramway peuvent-ils amener des cafards dans mon quartier ?', a: 'Non, les blattes ne voyagent pas sur les voyageurs comme les punaises de lit. Ce qui les déplace, ce sont les cartons, les meubles et les appareils. Chaque arrivée dans un logement s’accompagne de cartons et de meubles : c’est à ce moment qu’il faut être vigilant.' },
    { q: 'Je viens d’acheter une maison restée longtemps vide : que vérifier ?', a: 'Remettez de l’eau dans tous les siphons, inspectez à la lampe la cuisine, les pièces d’eau, le garage et le sous-sol, et cherchez des crottes noires ou des capsules vides. Une photo nous suffit pour dire s’il faut traiter avant d’emménager, ce qui est bien plus simple qu’une fois les meubles installés.' },
    { q: 'Faut-il libérer le pavillon pendant le traitement ?', a: 'Si nous n’utilisons que du gel, non : il est glissé dans des interstices que ni les enfants ni les animaux n’atteignent. Une pulvérisation suppose en revanche de s’absenter quelques heures, puis d’ouvrir grand en rentrant. Le jardin peut servir de refuge pendant ce temps ; la durée précise dépend du produit, et le technicien vous l’indique.' },
    { q: 'Combien de temps avant d’en être débarrassé ?', a: 'Patience pendant la première semaine : selon l’université de Californie, l’appât met au moins sept jours à faire nettement reculer les effectifs. Les petits qui naissent entre-temps doivent eux aussi le manger, si bien que le bilan honnête se fait vers la troisième semaine.' },
    { q: 'Un diffuseur fumigène en attendant, bonne idée ?', a: 'Non. La fumée chasse les insectes vers les cloisons, le sous-sol ou la maison mitoyenne, et le dépôt qu’elle laisse peut dégoûter les blattes du gel. Si vous l’avez déjà déclenché, dites-le simplement au technicien ([que penser des fumigènes ?](/blog/fumigene-anti-cafard)).' },
    { q: 'Les cafards peuvent-ils rendre malade ?', a: 'Ils font la navette entre égouts, poubelles et plans de travail. Leurs déjections et leurs mues libèrent des **allergènes** susceptibles d’aggraver un asthme, chez l’enfant surtout, comme le rappelle Wikipédia. Raison de plus pour ne pas laisser durer une infestation dans une cuisine.' },
    { q: 'Avez-vous une méthode sans insecticide ?', a: 'Notre générateur de **vapeur sèche** projette un jet brûlant et presque sans eau, fatal aux insectes comme aux capsules dans tout recoin accessible. Cette vapeur convient près des aliments et des animaux, mais n’atteint pas une colonie cachée dans une gaine ou un coffrage fermé : dans ce cas, un gel reste nécessaire.' },
    { q: 'Comment fonctionne votre garantie d’un an ?', a: 'Douze mois durant, une réapparition dans une pièce couverte déclenche une nouvelle visite et, si besoin, un nouveau traitement. Seule condition : avoir appliqué nos recommandations (denrées enfermées, sac poubelle noué, aucun spray sur l’appât). Quand l’origine est collective, notre compte rendu plaide votre cause auprès du bailleur.' },
    { q: 'J’ai mis de l’acide borique partout : est-ce suffisant ?', a: 'C’est rarement suffisant sur une vraie colonie : l’effet est lent, partiel, et ne touche pas les œufs protégés dans les capsules. Il peut aider à surveiller un début de problème, pas à éliminer une population installée ([remèdes maison : ce qu’ils valent](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Comment préparer mon logement avant le traitement ?', a: 'Libérez le dessous de l’évier, rendez accessibles les côtés du frigo et de la cuisinière, enfermez les provisions et descendez les déchets. Ne vaporisez rien dans les jours qui précèdent, et laissez les recoins tels quels : les crottes sont nos meilleurs indices.' },
    { q: 'Et autour de Chevilly-Larue ?', a: 'Les six communes qui la bordent sont aussi les nôtres : [L’Haÿ-les-Roses](/cafards/l-hay-les-roses), [Villejuif](/cafards/villejuif), [Vitry-sur-Seine](/cafards/vitry-sur-seine), [Thiais](/cafards/thiais), [Rungis](/cafards/rungis) et [Fresnes](/cafards/fresnes), et au-delà le reste du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment demander un devis à Chevilly-Larue ?', a: 'Composez le **07 68 07 72 19**, ou postez une image sur WhatsApp en indiquant appartement, pavillon ou local d’activité. L’espèce identifiée, nous répondons par un chiffrage écrit qui ne coûte rien et n’oblige à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_CL,
    WIKI_MIN,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Chevilly-Larue (94550) : les points clés',
      points: [
        '**Appartements et maisons** : 80,1 % d’appartements et 15,1 % de maisons, deux façons de traiter.',
        '**Montant connu d’avance** : 120 € TTC au départ pour un petit appartement, chiffrage offert pour un pavillon ou un commerce ([prix](/tarifs/cafards)).',
        '**Professionnels de l’alimentaire** : plan de lutte, registre, attestation, passages hors activité.',
        '**Blatte orientale** dans les sous-sols, même sans rivière : elle vient des égouts.',
        '**Gel appât**, **pulvérisation ciblée**, **vapeur sèche** et colmatage selon l’espèce et le foyer.',
        '**Garantie un an** sur les pièces traitées.',
        '**Une urgence un dimanche ?** Nous venons de Saint-Maurice, même tarif qu’en semaine.',
      ],
    },
    barometre: 'Mesures des blattes, pontes, descendance théorique, délai d’efficacité de l’appât : rien n’est inventé, tout est repris d’universités, de Wikipédia ou de la loi. À lire ensuite : [cafards et blattes en Île-de-France](/services/cafards-blattes) et [le cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    interventionNote: 'Descendez un peu pour voir nos interventions en photos. Un doute sur l’identité de la bestiole ? Voyez [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) ou [le petit cafard marron clair](/blog/petit-cafard-marron-clair).',
    methodes: {
      titre: 'Appartement, pavillon ou local : le bon traitement des cafards à Chevilly-Larue',
      intro: 'La bonne méthode dépend moins du nombre de cafards que de l’endroit où ils vivent : moteur d’appareil dans un appartement, sous-sol d’un pavillon, réserve d’un commerce. Voici nos outils.',
      items: [
        { t: 'Le gel appât', x: 'Une pâte gourmande déposée goutte à goutte là où passent les germaniques. Elles s’en régalent, regagnent leur abri et y meurent, empoisonnant au passage leurs voisines. Pour cette espèce, l’université de Californie place l’appât devant les sprays.' },
        { t: 'La pulvérisation ciblée', x: 'Indiquée pour une colonie très dense ou pour l’orientale du sous-sol. Le technicien **Certibiocide** dépose un produit professionnel durable dans les fentes, les conduits, les bondes et le bas des murs ; la vaisselle et les plans de travail restent hors d’atteinte.' },
        { t: 'La vapeur sèche', x: 'Un jet brûlant et presque sec qui vient à bout des insectes et de leurs capsules dans les jointures, les glissières et l’arrière des appareils, sans laisser de résidu.' },
        { t: 'Le colmatage et les siphons', x: 'Reboucher les passages de tuyaux, remettre en eau les siphons, ajuster les tampons de regard : en pavillon comme en immeuble, c’est ce qui empêche le retour.' },
        { t: 'À éviter', x: 'Aérosols et diffuseurs du commerce : ils repoussent la colonie vers la pièce ou la maison d’à côté et rendent notre gel moins appétissant.' },
      ],
    },
    pourquoi: {
      titre: 'Chevilly-Larue : ce que notre société de désinsectisation vous apporte',
      items: [
        { t: 'Un prix fixé d’avance', x: 'Un petit logement démarre à 120 € TTC ; le reste se chiffre gratuitement, à partir de vos photos.' },
        { t: 'Maisons et immeubles', x: 'Nous savons traiter une colonne de résidence comme un sous-sol de pavillon.' },
        { t: 'Les professionnels', x: 'Restaurants, commerces, entrepôts : documents conformes aux exigences d’hygiène.' },
        { t: 'Des techniciens Certibiocide', x: 'Le certificat exigé pour manier les biocides professionnels, et des produits homologués placés là où ni bambins ni chats ne vont fouiller.' },
        { t: 'Un suivi', x: 'Contrôle selon le devis, garantie d’un an, conseils de prévention adaptés à votre logement.' },
        { t: 'Une attestation claire', x: 'Espèce, pièces traitées, origine probable : utile face au bailleur, au syndic ou à un contrôle.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Chevilly-Larue : les gestes utiles',
      faire: [
        'Transférer **lentilles, farine, gâteaux secs** dans des bocaux à couvercle.',
        'Finir la soirée avec un **plan de travail** propre et sec.',
        'Descendre chaque jour le **sac de déchets**, noué.',
        'Remplir d’eau les **siphons** du garage, de la buanderie ou des douches peu utilisées.',
        'Garder un **spécimen** dans un pot ou en prendre une photo nette.',
      ],
      eviter: [
        'Allumer un **fumigène** ou vider une **bombe** : la colonie se réfugie plus loin.',
        'Récurer à fond le **bas des meubles** la veille : les traces nous guident.',
        'Le stockage de **cartons** et cagettes vides dans la cuisine ou le garage.',
        'Descendre au garage un **micro-ondes** colonisé : vous déplacez le foyer.',
        'L’attente : une colonie de germaniques grossit vite dans un logement chauffé.',
      ],
      note: 'Pour comprendre d’où viennent les cafards : [cafards dans un appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'À Chevilly-Larue, appartement ou pavillon avec sous-sol, une ou plusieurs pièces, petite ou grosse blatte, colonie naissante ou installée : ce sont ces éléments qui font le prix, communiqué à distance avant le rendez-vous.',
    garantie: {
      titre: 'Cafards de retour à Chevilly-Larue ? Ce que prévoit notre garantie',
      paras: [
        'En résidence, un retour vient le plus souvent d’un **logement voisin** ou d’une **colonne** non traitée ; en pavillon, d’un siphon qui sèche ou d’un regard mal fermé. Restent les explications domestiques : capsules arrivées à terme après la visite, restes de repas oubliés, spray envoyé sur l’appât.',
        'Sur **douze mois**, toute réapparition dans une pièce couverte nous fait revenir pour constater et traiter de nouveau. Lorsque l’origine est collective, notre rapport donne du poids à votre demande auprès du **bailleur** ou du **syndic**.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces et entrepôts de Chevilly-Larue : un suivi contre les cafards',
      intro: 'Dans une commune qui accueille une partie du marché de Rungis et de nombreuses entreprises de commerce et de transport, la lutte contre les nuisibles fait partie du métier. En matière alimentaire, le texte européen de 2004 sur l’hygiène oblige chaque exploitant à organiser cette lutte.',
      items: [
        { t: 'Restaurants et traiteurs', x: 'Cuisine, plonge, réserve : traitement hors service, contrôle des livraisons, plan de lutte et registre.' },
        { t: 'Grossistes et entrepôts', x: 'Zones de stockage, quais, locaux chauffés : passages planifiés en dehors des heures d’activité, attestation pour les audits.' },
        { t: 'Commerces de proximité', x: 'Épiceries, boulangeries, primeurs : gel dans les zones chaudes, surveillance des réserves, fréquence ajustée.' },
        { t: 'Bailleurs et syndics', x: 'Traitement coordonné des logements, des caves et des locaux à poubelles, avec un compte rendu par cage d’escalier.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter le retour des cafards à Chevilly-Larue',
      items: [
        { t: 'Les évacuations', x: 'Faites couler l’eau régulièrement dans les siphons peu utilisés, surtout au garage et au sous-sol des pavillons.' },
        { t: 'Les emballages', x: 'Cartons et cagettes ne restent pas dans la cuisine : on les vide et on les sort tout de suite.' },
        { t: 'Les fuites', x: 'Un robinet qui goutte ou un joint d’évier défaillant suffit à abreuver une colonie : réparez-les.' },
        { t: 'Les passages', x: 'Mastic autour des tuyaux, tampons de regard bien ajustés, gaines refermées.' },
        { t: 'La veille', x: 'Des plaques engluées, glissées au fond du meuble d’évier et contre la plinthe du frigo, trahissent le premier insecte revenu.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Chevilly-Larue (94550) : notre société de désinsectisation intervient vite',
      paras: [
        'Des blattes qui défilent à midi sur la table, un restaurant qui attend l’inspecteur la semaine prochaine, des insectes près du lit d’un nourrisson : chacune de ces **urgences** passe devant le reste du planning, dimanche et soirée compris, au tarif normal.',
        'Envoyez votre image par WhatsApp ou composez le **07 68 07 72 19**, et nous convenons ensemble du montant et de l’heure. Notre **exterminateur de cafards** quitte Saint-Maurice avec tout le nécessaire (appât, pulvérisateur, vapeur) pour régler la situation dès ce premier passage.',
      ],
    },
    mairieNote: 'Chevilly-Larue : des blattes dans la cave ou le local à déchets d’une résidence concernent d’abord le **bailleur** ou le **syndic**, à alerter par courrier. Si vos relances restent sans effet et que l’état sanitaire de l’immeuble se dégrade, l’hôtel de ville, qui veille à la salubrité sur la commune, peut être sollicité.',
  },
}
export default fiche
