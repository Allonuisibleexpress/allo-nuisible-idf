// Mites à Montigny-le-Bretonneux (25/12/2026). Angle : l’urbaniste. Dans une ville nouvelle dessinée sur plan, on traite le logement comme un territoire : diagnostic, zonage, circulations, travaux par tranches, livraison, entretien.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/montigny-le-bretonneux.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78423', 'Montigny-le-Bretonneux')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Montigny-le-Bretonneux fait partie d’une ville nouvelle, pensée sur plan avant d’être bâtie. Votre logement mérite la même méthode face aux mites : un diagnostic, un zonage entre provisions et lainages, des circulations à couper, puis des travaux dans le bon ordre. Nous dressons le plan et nous réalisons le traitement.',
  societe: {
    titre: 'Société de désinsectisation à Montigny-le-Bretonneux (78180) : un plan d’ensemble contre les mites',
    paras: [
      'Un urbaniste ne construit pas une école dans une zone inondable. Dans un logement, le bon sens est le même : on ne range pas des croquettes ouvertes au-dessus d’un tapis de laine. Notre **société de désinsectisation** commence par lire la carte de vos pièces. Où sont les **zones de denrées** ? Où sont les **zones de textiles** ? Et surtout, où sont les friches, ces endroits sans fonction où s’entassent un carton, un sac, un fauteuil ?',
      'Le zonage correspond à deux insectes. La **mite alimentaire** occupe les denrées sèches, puis colonise les hauteurs de la cuisine. La **mite des vêtements** s’installe dans la laine, la soie, la plume, le feutre, le cuir ou la fourrure. La commune compte **32 465 habitants** sur **10,70 km²** (Insee), avec, d’après Wikipédia, près de sept appartements pour trois maisons. Immeubles autour de la gare, pavillons au sud, vieux village à l’ouest : trois échelles, donc trois plans.',
      'Nos techniciens **Certibiocide** rejoignent Montigny depuis Saint-Maurice par l’A86 et la N12, en semaine et le week-end, sans tarif majoré. Le diagnostic révèle parfois un autre occupant. Des insectes qui sautent autour du panier du chien vous conduiront à la page [puces à Montigny-le-Bretonneux](/puces/montigny-le-bretonneux) ; des boîtes de céréales rongées de l’extérieur, à la page [souris à Montigny-le-Bretonneux](/souris/montigny-le-bretonneux).',
    ],
  },
  chiffres: [
    { valeur: '32 465', texte: 'habitants sur les 10,70 km² de Montigny-le-Bretonneux, soit 3 034 au km², des bureaux du nord aux pavillons du sud.', source: GEO },
    { valeur: '30 à 300 jours', texte: 'l’écart entre le cycle le plus court et le plus long de la mite alimentaire, d’où l’inutilité d’un calendrier tout fait.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'de larve blanc crème : c’est elle, et non le papillon, qui consomme laine et plumes.', source: UKY_609 },
    { valeur: '4 jours', texte: 'à −18 °C, pour qu’un petit sac de graines cesse d’être une zone à risque.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Montigny-le-Bretonneux : cinq quartiers, cinq plans de logement',
    intro: 'Le découpage de la commune se lit bien : un centre dense près de la gare, un sud pavillonnaire, un quartier de transition et un village plus ancien que tout le reste. Le plan des mites suit ces contrastes.',
    zones: [
      {
        nom: 'Saint-Quentin et la gare, le centre dense',
        texte: 'Autour de la gare de **Saint-Quentin-en-Yvelines**, commerces, bureaux et logements s’empilent. Dans un petit appartement, la mixité des fonctions peut être totale, avec cuisine, entrée et penderie dans le même mur de rangement. Un papillon change alors de zone en un battement d’ailes, et l’on se trompe de responsable. Nous redessinons la frontière, denrées d’un côté, textiles de l’autre, avant de traiter chacune des rives.',
        photo: photoVille('montigny-le-bretonneux', 'canal.jpg', 'Le canal du quartier Saint-Quentin à Montigny-le-Bretonneux, ses gradins de pierre, deux grands anneaux d’acier et des immeubles modernes', 'Le **canal du quartier Saint-Quentin** : dans un appartement compact, provisions et lainages partagent parfois le même mur de placards.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bassin_Montigny-le-Bretonneux.jpg'),
      },
      {
        nom: 'La Sourderie et ses immeubles au bord de l’eau',
        texte: 'Quartier résidentiel le plus peuplé de la ville, la **Sourderie** est connue pour les **Arcades du Lac**, ses immeubles à colonnes. Une architecture de façade ne dit rien du plan intérieur, et c’est là que les choses se jouent. Si votre cuisine a des coffrages, une gaine ou des meubles intégrés, une larve de mite alimentaire peut y trouver l’angle dont elle a besoin pour tisser. Nous demandons donc à voir les caissons par-dessus et par-dessous, pas seulement leurs portes.',
        photo: photoVille('montigny-le-bretonneux', 'arcades-lac.jpg', 'Les immeubles ocre à colonnes des Arcades du Lac à Montigny-le-Bretonneux, leur pied plongeant dans le bassin de la Sourderie', 'Les **Arcades du Lac**, à la Sourderie : derrière une façade spectaculaire, ce sont les coffrages de cuisine que nous contrôlons.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Arcades_du_Lac_05.jpg'),
      },
      {
        nom: 'Le Village, le tissu ancien',
        texte: 'À l’ouest, le **Village** est le plus vieux quartier. L’ancienne mairie-école et le château de la Couldre rappellent qu’une commune rurale précédait la ville nouvelle. Une maison ancienne a pu s’agrandir par morceaux : une remise devenue buanderie, un grenier devenu bureau. Les raccords entre ces tranches laissent parfois des vides, où s’accumulent des plumes, des fibres, voire un nid. Côté penderie, ce sont eux que le plan doit faire apparaître.',
        photo: photoVille('montigny-le-bretonneux', 'mairie-ecole.jpg', 'L’ancienne mairie-école de Montigny-le-Bretonneux, façade claire à pans de bois vert d’eau, inscription Mairie-École sous le pignon', 'L’ancienne **mairie-école** du Village : dans une maison remaniée par étapes, les raccords entre deux travaux peuvent abriter des mites.', 'Peter Potrowl', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Montigny-le-Bretonneux_-_Ancienne_mairie-%C3%A9cole_-_1.jpg'),
      },
      {
        nom: 'Le Plan de l’Église et le Manet, le sud pavillonnaire',
        texte: 'Au sud, le **Plan de l’Église** est exclusivement pavillonnaire, le **Manet** l’est en grande partie. Une maison peut y avoir ses équipements annexes : garage, abri, sous-toiture. C’est une chance pour ranger, à condition d’attribuer une fonction à chaque local. Le garage qui sert à la fois de garde-manger, de vestiaire et d’atelier offre aux deux mites une adresse commune. Notre visite commence là, avant la cuisine.',
        photo: photoVille('montigny-le-bretonneux', 'maison-bourgeoise.jpg', 'Maison de maître enduite de beige, à fenêtres cintrées et lucarnes, au Manet à Montigny-le-Bretonneux', 'Une **maison du Manet** : quand un garage fait office de réserve et de vestiaire, les deux mites peuvent s’y installer.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Montigny-le-Bretonneux_Ferme_du_Manet_07.jpg'),
      },
      {
        nom: 'Les Prés, le Plan de Troux et le Pas du Lac',
        texte: '**Les Prés** sont un quartier résidentiel, le **Plan de Troux** fait la transition entre le centre et les pavillons, le **Pas du Lac** accueille les entreprises. Trois usages, une même règle : prévenir le bon interlocuteur. Le bailleur pour une gaine ou un local commun, le gestionnaire de site pour une salle de pause, vous-même pour vos placards. Une infestation signalée au mauvais guichet perd plusieurs semaines.',
        photo: photoVille('montigny-le-bretonneux', 'allee-boite-livres.jpg', 'Boîte à livres en bois blanc devant une clôture de ganivelles, quartier des Prés à Montigny-le-Bretonneux', 'Une allée du **quartier des Prés** : en habitat collectif, signaler les mites au bailleur avec des photos fait gagner du temps.', 'Petit Chat', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Montigny-le-Bretonneux_-_Les_pr%C3%A8s_-_bo%C3%AEte_%C3%A0_livres.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Montigny-le-Bretonneux : la légende de la carte, en quatre symboles',
    intro: 'Toute carte a une légende. Celle-ci en compte quatre : deux symboles pour la cuisine, un pour la penderie, un pour les dégâts. Reportez-les ensuite sur le plan de votre logement.',
    items: [
      {
        nom: 'Symbole « denrées » : la mite alimentaire',
        texte: 'Un petit triangle posé sur la paroi, moitié **gris clair**, moitié **cuivre**. Placez ce symbole à l’endroit exact où vous l’avez vu, sans en conclure que le foyer s’y trouve. Il indique une présence dans le voisinage immédiat, à l’échelle d’un appartement. La femelle cherche une denrée sèche pour y laisser jusqu’à **trois cents œufs**.',
        photo: { ...PH_PYRALE, legende: 'Symbole « denrées » : la **mite alimentaire**, reconnaissable à ses deux couleurs séparées par une ligne nette.' },
      },
      {
        nom: 'Symbole « ancien site » : la même, sans vie',
        texte: 'Une aile dans un rail, un corps au fond d’un bol : l’insecte est passé par là. Marquez-le d’une couleur différente. Puis vérifiez s’il faut le reclasser en site actif, ce que prouvent des **fils**, des grains soudés ou une larve pâle, parfois teintée de rose, longue comme une phalange de petit doigt.',
        photo: { ...PH_PLODIA, legende: 'Symbole « ancien site » : une **pyrale desséchée** témoigne d’une occupation, à confirmer par la recherche de larves.' },
      },
      {
        nom: 'Symbole « textiles » : la mite des vêtements',
        texte: 'Un trait doré, à peine **7 à 10 mm**, qui s’efface dès que la lumière arrive. Vous le tracerez du côté des penderies, des tapis, d’un canapé en laine. L’adulte traverse la carte sans rien consommer ; ses œufs, une quarantaine ou un peu plus, laissent sur place les véritables résidents.',
        photo: { ...PH_TINEOLA, legende: 'Symbole « textiles » : la **mite des vêtements**, un trait doré que l’on aperçoit au moment où il disparaît.' },
      },
      {
        nom: 'Symbole « dégâts » : la laine entamée',
        texte: 'Hachurez les zones où l’étoffe s’éclaircit, se perce ou se couvre de **soie**, avec des grains minuscules de sa propre teinte. Reliez ces hachures : elles entourent en général le foyer. Si la légende ne colle pas, mues velues et aucune trame de soie, la carte est celle de l’**anthrène**.',
        photo: { ...PH_DEGATS, legende: 'Symbole « dégâts » : un **tissu de laine entamé** par des larves, à reporter sur le plan avec ses voisins.' },
      },
    ],
  },
  local: {
    titre: 'Zonage, friches et circulations : pourquoi les mites s’étendent dans un logement ignymontain',
    paras: [
      '**Les zones mal affectées.** Un aliment hors de la cuisine échappe à la surveillance de la cuisine. Croquettes dans la buanderie, tisanes au bureau, graines pour oiseaux sur le balcon : ces enclaves comptent parmi les premières choses à inspecter quand les placards sont propres. L’inverse existe aussi, avec un plaid en laine rangé dans un meuble de cuisine. Chaque chose dans sa zone, et l’inspection devient deux fois plus courte.',
      '**Les friches.** L’urbaniste appelle ainsi un terrain qui a perdu son usage. Dans un logement, c’est la chambre d’un enfant parti, le haut d’un placard, le dessous d’un escalier. Rien n’y bouge, rien n’y est aspiré. La mite des vêtements y trouve l’ombre et le calme, et elle peut y rester un mois comme deux ans avant de donner une nouvelle génération. Une friche se réaménage : on la vide, on fait le traitement nécessaire, on lui rend une fonction.',
      '**Les circulations.** Les larves de cuisine migrent, par petites distances mais avec constance, vers un angle en hauteur. Les papillons circulent plus loin, par une porte ou un conduit. Et nous circulons aussi, avec nos sacs, nos cartons, nos manteaux. Le plan doit donc montrer les déplacements autant que les lieux. Une fermeture étanche vaut une rue mise en impasse, elle laisse l’insecte à l’endroit où il est né.',
      '**Les équipements anciens.** Dans une ville où une large part du bâti est récente, on se croit à l’abri. L’âge des murs importe peu à un insecte arrivé dans un sachet de noix. Il dépend du chauffage, de la nourriture et de la tranquillité, trois services que tout logement contemporain fournit très bien. Un immeuble des années 1980 et une maison du Village se valent sur ce point.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Montigny-le-Bretonneux (78180) : un projet en quatre tranches',
    etapes: [
      { t: 'Tranche 1, les études', x: 'Vous nous transmettez une image et un croquis des pièces, même tracé à main levée. Nous identifions l’insecte et chiffrons le projet : **à partir de 120 € TTC** pour une cuisine ou une penderie, devis pour un logement complet ou un site professionnel ([tous nos tarifs contre les mites](/tarifs/mites)).' },
      { t: 'Tranche 2, le relevé de terrain', x: 'Le technicien parcourt chaque zone et chaque friche, ouvre, soulève, éclaire. Il reporte les traces, délimite le périmètre et désigne la source. Un périmètre incertain est élargi, jamais supposé.' },
      { t: 'Tranche 3, les travaux', x: 'Évacuation de la source, **aspiration** des creux, **vapeur sèche** sur les supports adaptés, **froid** pour les étoffes qui craignent la chaleur. Un **insecticide** peut compléter le traitement, au fond des fentes, à l’écart des repas, des garde-robes et des couchages.' },
      { t: 'Tranche 4, la réception', x: 'Les réserves sont levées quand les **pièges à phéromones** restent vides. Vous disposez d’un mode d’emploi des lieux, d’une attestation si nécessaire et d’une **garantie d’un an**, avec nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Montigny-le-Bretonneux (78180) : cinq projets fictifs',
    cas: [
      { t: 'Le mur de placards à tout faire', x: 'Imaginons un appartement près de la gare où un seul meuble abrite courses, manteaux et valises. Des papillons bicolores en sortent, et l’on fait nettoyer les manteaux. Mauvaise zone. Les provisions seraient contrôlées en premier, puis le meuble vidé, traité de haut en bas et cloisonné par des boîtes fermées.' },
      { t: 'La chambre laissée en l’état', x: 'Situation type dans un pavillon du sud : une chambre inoccupée, ses couvertures, ses peluches garnies, son tapis. Les trous ne se voient qu’au moment de la transformer en bureau. Nous proposerions de trier sur place, d’envoyer les lainages au froid ou au nettoyage, et de traiter les plinthes avant de repeindre.' },
      { t: 'Le balcon des oiseaux', x: 'Dans cette hypothèse, un sac de graines passe l’hiver sur un balcon de la Sourderie, puis rentre au salon. Le radiateur fait le reste. L’aliment devrait partir, l’étagère être aspirée et passée à la vapeur, et un piège de contrôle être posé au salon plutôt qu’en cuisine.' },
      { t: 'Un plateau de bureaux au Pas du Lac', x: 'Une entreprise trouve des larves dans le tiroir d’un ancien collègue. Les services généraux pensent à un cas isolé. Un relevé de l’étage, caissons ouverts, dirait si c’est exact. Le traitement serait alors programmé un samedi, sur devis, avec un plan indiquant les postes concernés.' },
      { t: 'La salle de spectacle et ses costumes', x: 'Supposons une réserve de costumes de laine et de feutre, avec quelques plumes. Une housse trouée, une seconde, puis un rideau. Il faudrait stopper tout prêt entre compagnies, isoler les pièces atteintes et traiter la réserve pendant une période de relâche.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Montigny-le-Bretonneux : maîtrise d’ouvrage et paiement, qui décide, qui règle ?',
    paras: [
      'À Montigny, **55,6 % des ménages** sont propriétaires de leur logement. Ils sont à la fois maîtres d’ouvrage et payeurs. Un locataire l’est aussi pour ce qui relève de son usage : courses, rangements, lainages. Dans ce cas, le bailleur n’a pas à financer l’intervention.',
      'Il doit en revanche livrer un logement en état. L’**article 6 de la loi du 6 juillet 1989** vise un logement exempt de toute infestation d’espèces nuisibles et de parasites, exigence rappelée par service-public.fr au titre de la décence. Si vos relevés montrent une présence antérieure, envoyez-les par écrit dans les tout premiers jours, plan et photos compris.',
      'Pour les espaces partagés, la compétence passe au **syndic** ou au bailleur collectif. La désinsectisation y entre dans les charges que l’on peut récupérer auprès des occupants. L’attestation que nous établissons mentionne la zone, l’espèce et la méthode, de quoi classer le dossier du bon côté ([copropriété et location : la prise en charge](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel budget pour traiter des mites à Montigny-le-Bretonneux ?', a: 'Le projet le plus courant, une seule pièce, démarre à **120 € TTC**. Un pavillon avec garage et combles, un plateau de bureaux ou plusieurs zones atteintes font l’objet d’un devis sans frais. Voyez la page [combien coûte une intervention contre les mites](/tarifs/mites).' },
    { q: 'Mon immeuble est récent : comment des mites ont-elles pu arriver ?', a: 'Par ce que l’on y apporte. Un paquet de céréales, un fauteuil d’occasion, une couverture en laine suffisent, quelle que soit l’année de construction. Le chauffage régulier d’un logement moderne permet en plus à la mite alimentaire de se reproduire en hiver.' },
    { q: 'J’ai un placard unique pour les courses et les manteaux : est-ce un problème ?', a: 'Oui, parce qu’il mélange les deux zones. Commencez par des boîtes à joint pour les denrées et des housses closes pour les textiles. Si des larves sont déjà présentes, videz le meuble entièrement et faites-le traiter avant de le réorganiser.' },
    { q: 'À la Sourderie, ma cuisine a un faux plafond : faut-il l’ouvrir ?', a: 'Rarement. Nous examinons d’abord les angles visibles, les spots et les grilles. Si des larves passent par une ouverture précise, elle est aspirée puis traitée. Une dépose n’est envisagée qu’avec l’accord du propriétaire et une raison claire.' },
    { q: 'Je transforme mon garage du Manet en buanderie : que vérifier avant ?', a: 'Les sacs de graines, les croquettes, les cartons de vêtements et les nids sous la toiture. Videz complètement, aspirez le sol et les murs, puis cherchez soie et cocons. Un traitement est plus simple avant la pose des meubles qu’après.' },
    { q: 'Ma maison du Village a un grenier aménagé par étapes : où chercher des larves ?', a: 'Dans les raccords : derrière une cloison légère, sous une isolation ancienne, au bord d’un plancher ajouté. Des plumes ou des poils accumulés à ces endroits nourrissent la mite des vêtements. Une trappe d’accès nous fait gagner un temps précieux.' },
    { q: 'Le bailleur de mon logement aux Prés tarde à répondre : comment relancer ?', a: 'Par un courrier daté qui rappelle votre premier signalement, avec les photos et la liste des pièces. Restez factuel et demandez une date de visite. Si la source se trouve chez vous, le traitement de votre logement vous revient et n’a pas à attendre.' },
    { q: 'Peut-on programmer une intervention dans des bureaux du Pas du Lac le week-end ?', a: 'Oui, sans majoration. Il nous faut un accès, un contact sur place et la consigne donnée aux équipes de laisser les tiroirs ouverts. Un devis est établi après une visite ou sur la base d’un plan annoté.' },
    { q: 'Comment dessiner un plan utile avant d’appeler ?', a: 'Quatre rectangles suffisent. Mettez une croix par papillon, un rond par trou, un carré par réserve de denrées ou de laine. L’endroit où les signes se resserrent mérite d’être ouvert en premier. Photographiez le croquis et envoyez-le.' },
    { q: 'Une mite alimentaire peut-elle abîmer mes vêtements ?', a: 'Non, ses larves vivent d’aliments secs. Si vos lainages sont troués pendant que des papillons volent en cuisine, vous avez sans doute deux foyers séparés. Notre article sur [les deux familles de mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) aide à faire la part des choses.' },
    { q: 'Quels aliments isoler en premier ?', a: 'Les farines grossières, la semoule, les fruits secs, le chocolat, le lait en poudre et la nourriture des animaux. Viennent ensuite les pâtes, le riz, les légumes secs, le cacao, le café, le thé et les épices. Un bocal par denrée évite la contagion.' },
    { q: 'Les cocons au plafond sont-ils encore pleins ?', a: 'Certains oui, d’autres non, et l’œil ne fait pas toujours la différence. Aspirez-les tous, puis passez l’embout dans l’angle. S’il en revient malgré le traitement, c’est que des larves montent encore depuis un aliment non repéré.' },
    { q: 'Mon canapé en laine est troué sous l’assise : est-il perdu ?', a: 'Pas d’office. Les larves aiment les zones cachées et peu utilisées. Le traitement associe une aspiration lente des coutures et des dessous, puis la vapeur sèche si le tissu la supporte. Le technicien vous avertit si la garniture est trop atteinte.' },
    { q: 'La laine lavée attire-t-elle encore les mites ?', a: 'Moins que la laine portée, car la transpiration joue un rôle. Elle reste toutefois comestible pour une larve. C’est pourquoi le lavage doit être suivi d’une housse fermée, surtout pour ce que vous n’utiliserez pas avant plusieurs mois.' },
    { q: 'Quelle est la bonne durée au congélateur pour un bonnet ou une écharpe ?', a: 'Deux semaines pleines, au minimum, entre −18 et −20 °C et dans un sac étanche. Cette durée est celle qu’English Heritage applique aux textiles. Le délai de quatre jours concerne seulement les petits sacs de graines.' },
    { q: 'Faut-il craindre les mites pour sa santé ?', a: 'Elles ne piquent pas et ne sont associées à aucune maladie connue. La mite des vêtements peut entraîner des réactions allergiques. Par ailleurs, un aliment souillé ne se consomme pas. Un professionnel de santé répondra à toute inquiétude particulière.' },
    { q: 'Pourquoi ne pas simplement poser des pièges et attendre ?', a: 'Parce que l’attente profite aux femelles. Le piège à phéromones retient des mâles, il ne touche ni les œufs ni les larves. Il devient utile après le traitement, comme un compteur de circulation qui confirme que la voie est fermée.' },
    { q: 'Mes grands-parents mettaient des boules blanches dans les armoires : est-ce permis ?', a: 'Plus avec du paradichlorobenzène, interdit comme biocide dans l’Union européenne depuis 2008. Le cèdre, que l’on propose parfois à la place, est jugé rarement efficace par l’université du Kentucky. Rien ne remplace la recherche du foyer.' },
    { q: 'Dans quelles villes limitrophes intervenez-vous pour des mites ?', a: 'À [Trappes](/mites/trappes), [Guyancourt](/mites/guyancourt), [Bois-d’Arcy](/mites/bois-d-arcy) et [Saint-Cyr-l’École](/mites/saint-cyr-l-ecole), avec les mêmes conditions. Le contenu d’une visite est détaillé sur la page [service contre les mites](/services/mites).' },
    { q: 'Qui répond quand j’appelle, et que faut-il préciser ?', a: 'Une personne de l’équipe, sept jours sur sept, au **07 68 07 72 19**. Indiquez le quartier, le type de logement, l’insecte observé et la zone concernée. Un **exterminateur** examine vos images envoyées par WhatsApp et le devis ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Montigny-le-Bretonneux', 'ville nouvelle, quartiers, Arcades du Lac, Village, Manet, types de logements'),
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
      titre: 'Élimination des mites à Montigny-le-Bretonneux (78180) : le plan en 7 points',
      points: [
        '**Diagnostic** : une photo pour distinguer la zone denrées de la zone textiles.',
        '**Friches** : chambre vide, haut de placard, garage, à inspecter avant le reste.',
        '**Source** : un aliment, une étoffe, un nid, à évacuer avant tout chantier.',
        '**Travaux** : aspiration, vapeur sèche, froid, insecticide dans les fentes si la situation l’exige.',
        '**Budget** : 120 € TTC pour une pièce, devis pour un ensemble ([grille tarifaire](/tarifs/mites)).',
        '**Réception** : pièges de contrôle, attestation, garantie d’un an.',
        '**Urgence** : une équipe joignable 7j/7, sans surcoût les soirs et les dimanches.',
      ],
    },
    barometre: 'Un plan vaut par ses données. Les nôtres viennent de sources publiques, réunies en bas de page. Pour compléter le dossier : [d’où viennent les mites de la cuisine](/blog/mites-alimentaires-cuisine) et [comment protéger ses vêtements des mites](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Aucun symbole de la légende ne correspond ? Cherchez du côté de [l’identification des nuisibles en photo](/identifier-nuisible), utile avant de tracer quoi que ce soit.',
    methodes: {
      titre: 'Matériaux et techniques : composer un traitement anti-mites à Montigny',
      intro: 'Un projet cohérent n’emploie pas toutes les techniques, il retient les bonnes. Le choix dépend du support, de la surface et de la présence d’enfants ou d’animaux.',
      items: [
        { t: 'Le terrassement : l’aspiration', x: 'On dégage le terrain avant de bâtir. Miettes, soie, œufs et cocons quittent les angles, les rails et les perforations des meubles. Le sac est fermé puis sorti dès que la pièce est terminée.' },
        { t: 'Le chauffage : la vapeur sèche', x: 'Adaptée aux surfaces lavables, aux joints, aux tapis solides et à certains fauteuils. Une seule limite, elle n’a pas de suite : le lendemain, la surface n’est pas protégée. Il faut donc couvrir toute la zone.' },
        { t: 'Le froid : la mise en réserve', x: 'Les étoffes délicates sont extraites du chantier et passent deux semaines au gel. Pendant ce temps, l’armoire est traitée. Les deux opérations se terminent ensemble, et le textile revient dans un lieu assaini.' },
        { t: 'La finition : l’insecticide', x: 'Un professionnel certifié l’applique au fond des joints et derrière les meubles, là où aucun autre traitement n’arrive. Étagères vides, pièce libérée, délai de retour annoncé : les règles sont fixées avant d’ouvrir le flacon.' },
        { t: 'Le comptage : la phéromone', x: 'Un piège par zone, relevé à date fixe. Les mâles capturés dessinent une tendance, et une tendance à zéro vaut réception des travaux.' },
      ],
    },
    pourquoi: {
      titre: 'Mites : six engagements de notre société de désinsectisation à Montigny-le-Bretonneux',
      items: [
        { t: 'Un plan avant les travaux', x: 'Vous savez quelles zones seront ouvertes, dans quel ordre et pour quelle raison.' },
        { t: 'Un budget voté d’avance', x: '120 € TTC pour commencer, un devis au-delà, et aucune majoration liée à l’heure.' },
        { t: 'Une lecture de l’ensemble', x: 'Logement, annexes et voisinage sont pris en compte, pas seulement le placard où l’on a vu le papillon.' },
        { t: 'Des techniques sans produit d’abord', x: 'Aspiration, chaleur ou froid passent en premier ; l’insecticide vient en appoint, dans les fentes.' },
        { t: 'Un chantier discret', x: 'Sur simple demande, le véhicule arrive sans signe distinctif.' },
        { t: 'Une livraison documentée', x: 'Attestation, conseils de rangement et garantie d’un an vous sont remis.' },
      ],
    },
    attente: {
      titre: 'Mites à Montigny-le-Bretonneux, avant le chantier : ce qui aide, ce qui est déconseillé',
      faire: [
        'Tracer un **croquis** des pièces avec les endroits où vous avez vu l’insecte.',
        'Réunir les denrées ouvertes sur **une seule table** pour les trier.',
        'Enfermer ce qui est infesté dans un **sac**, puis le sortir.',
        'Laisser chaque textile **dans sa zone** jusqu’au passage du technicien.',
        'Dégager les **plinthes** et l’intérieur du meuble à traiter.',
      ],
      eviter: [
        'Redistribuer le contenu d’un placard infesté dans **trois autres**.',
        'Lancer des **travaux de peinture** avant l’élimination du foyer.',
        'Employer un aérosol sur un **canapé**, un lit ou un dressing plein.',
        'Refermer la chambre inoccupée en espérant que **cela passe**.',
        'Stocker un lainage troué dans la **voiture** ou au garage.',
      ],
      note: 'Des larves poilues et aucune soie sur le tapis ? Reportez-vous à l’article [anthrènes : origine et traitement](/blog/anthrenes-origine-traitement) avant de fixer un plan.',
    },
    tarifsIntro: 'À Montigny-le-Bretonneux, le tarif se calcule comme un projet : surface à traiter, nombre de zones, nature des supports. Il vous est communiqué au stade des études, sur photo ou au téléphone, jamais une fois les travaux commencés.',
    garantie: {
      titre: 'Après la réception : la garantie contre une reprise des mites',
      paras: [
        'Tout chantier a ses finitions. Durant les semaines suivantes, un papillon sorti d’un cocon ancien n’est pas un défaut de conception. Notez-le sur votre croquis. Trois croix au même endroit, ou une larve fraîche dans une zone livrée propre, constituent en revanche une anomalie à signaler.',
        'Pendant **les douze mois** de garantie, nous revenons au plan initial, cherchons la parcelle oubliée et prévoyons un nouveau passage si besoin. L’entretien des lieux reste votre affaire : denrées sous joint, textiles lavés avant stockage, friches régulièrement visitées.',
      ],
    },
    pros: {
      titre: 'Bureaux, hôtels, salles de spectacle : traiter les mites chez les professionnels de Montigny',
      intro: 'Quartier d’affaires, centres commerciaux, théâtre, équipements sportifs : la ville emploie autant qu’elle loge. Chaque site reçoit son plan, son créneau et son devis ([solutions pour les professionnels](/professionnels)).',
      items: [
        { t: 'Sièges et immeubles de bureaux', x: 'Coins repas, tiroirs, moquettes, plantes sèches : un relevé par plateau évite de traiter tout l’immeuble pour deux postes atteints.' },
        { t: 'Cuisines collectives et traiteurs', x: 'La réserve sèche est inspectée denrée par denrée. L’attestation s’ajoute aux documents attendus au titre du règlement (CE) n° 852/2004 sur l’hygiène des aliments.' },
        { t: 'Hôtels et résidences de tourisme', x: 'Couvertures, couettes de plumes et tapis de couloir font l’objet d’un contrôle par étage, sans immobiliser l’ensemble des chambres.' },
        { t: 'Théâtres, musées, réserves de costumes', x: 'Laine, soie, feutre et plumes y sont concentrés. Isolement, froid et surveillance par pièges composent le traitement, à l’écart des représentations.' },
      ],
    },
    prevention: {
      titre: 'Règlement d’urbanisme intérieur : cinq articles pour éviter les mites à Montigny',
      items: [
        { t: 'Article 1 : une fonction par meuble', x: 'Les denrées avec les denrées, la laine avec la laine. Le mélange complique toute recherche.' },
        { t: 'Article 2 : des limites étanches', x: 'Récipient à joint pour l’un, housse fermée pour l’autre. Un sac simplement replié n’est pas une limite.' },
        { t: 'Article 3 : pas de friche', x: 'Toute chambre inoccupée est ouverte, aérée et aspirée à chaque saison, dessous de tapis compris.' },
        { t: 'Article 4 : un permis d’entrée', x: 'Meuble d’occasion, tapis ou grain passe par un examen avant de rejoindre une pièce.' },
        { t: 'Article 5 : des combles suivis', x: 'Un nid abandonné est retiré, un passage d’oiseau refermé, et la visite notée pour l’an prochain.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Montigny-le-Bretonneux (78180) : la procédure accélérée',
      paras: [
        'Un séminaire avec buffet demain, une collection de costumes entamée, du lait en poudre infesté : ces dossiers n’attendent pas l’étude complète. En cas d’**urgence**, nous répondons sept jours sur sept, tard le soir comme les jours fériés, au tarif normal.',
        'La procédure tient en un appel au **07 68 07 72 19** ou en une image par WhatsApp. Votre **exterminateur de mites** délimite avec vous la zone à fermer, explique le traitement probable et réserve un créneau.',
      ],
    },
    mairieNote: 'À Montigny-le-Bretonneux, la **mairie** délivre des permis de construire, pas des traitements contre les mites. Dans un logement privé, adressez-vous à votre **bailleur** ou à votre **syndic** ; le service d’hygiène reste compétent face à un immeuble insalubre.',
  },
}

export default fiche
