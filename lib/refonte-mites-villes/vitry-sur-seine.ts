// Mites à Vitry-sur-Seine (25/12/2026). Angle : les réserves hors de la cuisine et de la penderie (garage, cabane, cave, loggia).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/vitry-sur-seine.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94081', 'Vitry-sur-Seine')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'À Vitry-sur-Seine, on garde des choses : des graines au garage, des croquettes sur la loggia, des couvertures à la cave. Les mites aussi le savent. Si vos placards sont propres et que les papillons persistent, c’est que leur garde-manger se trouve ailleurs. Nous le cherchons, puis nous le traitons.',
  societe: {
    titre: 'Société de désinsectisation à Vitry-sur-Seine (94400) : les mites se cachent hors du placard',
    paras: [
      'La ville est la plus étendue du Val-de-Marne et la plus peuplée : **93 963 habitants** sur **11,66 km²**. On y trouve de grandes résidences, mais aussi environ **5 000 jardins privatifs**, avec ce qui les accompagne, abri en bois, garage, appentis. Pour une **société de désinsectisation**, ces annexes changent tout. Un traitement de cuisine parfait échoue si le sac de maïs des poules dort encore à dix mètres de la porte.',
      'Précisons de qui l’on parle. La mite **alimentaire** pond sur ce qui se mange sec : graines, farine, fruits à coque, chocolat, aliments pour animaux. La mite **des vêtements** choisit ce qui vient d’un animal : laine, plume, soie, feutre, cuir. La première visite donc le garage pour les graines, la seconde la cave pour les tapis. Deux insectes, deux tournées d’inspection, et un seul rendez-vous pour les faire.',
      'Nous partons de **Saint-Maurice** et intervenons tous les jours, soirées comprises, sans majoration. Le technicien, titulaire du **Certibiocide**, sait aussi reconnaître les voisins de placard qui ne sont pas des mites : le petit coléoptère dont parle notre page [anthrènes à Vitry-sur-Seine](/anthrenes/vitry-sur-seine), ou les colonnes d’ouvrières décrites dans [fourmis à Vitry-sur-Seine](/fourmis/vitry-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '93 963', texte: 'Vitriots répartis entre des tours, des pavillons et des cités-jardins : de quoi offrir aux mites à peu près toutes les cachettes possibles.', source: GEO },
    { valeur: '60 %', texte: 'environ des logements de la ville datent de 1949 à 1974 : quand il y a une cave ou un cellier, on y range longtemps, et la mite en profite.', source: wiki('Vitry-sur-Seine', 'habitat et logement') },
    { valeur: '50 jours', texte: 'la durée typique d’un cycle de mite alimentaire, qui varie en réalité de 30 à 300 jours selon la chaleur et la nourriture.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'la température qui convient le mieux aux larves de la mite des vêtements : le placard contre la chaudière les gâte.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Cinq réserves vitriotes que les mites connaissent mieux que vous',
    intro: 'Vitry se découpe en **onze quartiers**. Plutôt que de les réciter, nous les avons lus à travers ce que l’on y stocke, car c’est là que se joue le résultat d’un traitement.',
    zones: [
      {
        nom: 'Le garage de jardin, au Port-à-l’Anglais',
        texte: 'Près du pont suspendu, certains pavillons ont un fond de jardin et un garage en bois. On y pose les **graines pour oiseaux** et le gros sac de **croquettes**, moins chers en volume. L’université du Kentucky range ces deux aliments parmi les cibles classiques de la mite alimentaire. Le papillon suit ensuite la lumière de la cuisine. Au Port-à-l’Anglais, notre visite commence dehors.',
        photo: photoVille('vitry-sur-seine', 'allee-jardin-port-a-l-anglais.jpg', 'Allée de jardin et garage en bois entre deux pavillons du Port-à-l’Anglais', 'Un garage au **Port-à-l’Anglais** : le sac de graines qu’on y laisse peut fournir des mites à toute la maison.', 'ArbennGallica', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_et_maison_au_Port-%C3%A0-l%27Anglais_(Vitry-sur-Seine).jpg'),
      },
      {
        nom: 'Le grenier jumeau, au Moulin-Vert',
        texte: 'La **cité-jardin du Moulin-Vert** aligne des maisons jumelles sous des toits de tuiles. Deux familles, une même charpente ou presque. Un nid de moineaux abandonné d’un côté peut livrer des mites des vêtements de l’autre, puisque les larves mangent les **plumes** avant de s’intéresser aux chandails. Quand les trous se répètent sans explication, nous demandons à voir les combles, et le voisin est prévenu.',
        photo: photoVille('vitry-sur-seine', 'cite-jardin-moulin-vert.jpg', 'Maisons mitoyennes aux toits de tuiles dans la cité-jardin du Moulin-Vert', 'La **cité-jardin du Moulin-Vert** : sous un toit mitoyen, un nid déserté peut concerner deux maisons à la fois.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Rue_Jardins_Cit%C3%A9_Moulin_Vert_-_Vitry-sur-Seine_(FR94)_-_2021-03-12_-_1.jpg'),
      },
      {
        nom: 'La cave numérotée, cité des Combattants et grandes résidences',
        texte: 'Des **habitations à bon marché Désiré-Granet** aux ensembles des Trente Glorieuses, la cave prolonge l’appartement quand il y en a une. On y descend la moquette de laine, le lit de la grand-mère, les rideaux doublés. Une porte de box à claire-voie n’arrête pas un insecte de **moins d’un centimètre** : il circule d’un box à l’autre. Nous inspectons le vôtre et nous signalons au gestionnaire ce qui se voit chez les autres.',
        photo: photoVille('vitry-sur-seine', 'habitations-bon-marche.jpg', 'Les immeubles Désiré-Granet de la cité des Combattants à Vitry-sur-Seine', 'La **cité des Combattants** : au sous-sol, les textiles stockés dans les box peuvent faire circuler les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Habitations_Bon_March%C3%A9_D%C3%A9sir%C3%A9_Granet_-_Vitry-sur-Seine_(FR94)_-_2021-03-11_-_3.jpg'),
      },
      {
        nom: 'L’arrière-boutique, autour de la mairie et du MAC VAL',
        texte: 'Le **tram T9** dépose ses voyageurs devant des commerces de bouche, des cafés, des restaurants. Au-dessus et derrière, des appartements. Un sac de semoule oublié dans une réserve peut faire voler des papillons jusque dans la cage d’escalier, et l’inverse arrive aussi. Dans le centre, nous regardons toujours les deux côtés du mur avant de désigner le responsable.',
        photo: photoVille('vitry-sur-seine', 'mac-val.jpg', 'Le MAC VAL, musée d’art contemporain, dans le centre de Vitry-sur-Seine', 'Le **centre-ville**, près du MAC VAL : entre réserve de commerce et cuisine d’habitation, les mites alimentaires font l’aller-retour.', 'Didier B (Sam67fr)', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:Vitry_-_Musee_d%27art_contemporain_00.jpg'),
      },
      {
        nom: 'La cabane et le poulailler, sur le Plateau et le Coteau',
        texte: 'Autour du **parc des Lilas**, dans une ville connue jadis pour ses pépinières de lilas, des pavillons gardent un potager. Haricots mis à sécher, noix en filet, blé des poules, bouquets d’épis suspendus : la mite alimentaire apprécie chacun d’eux, décoration comprise. Un contrôle de la cabane prend quelques minutes. L’oublier peut coûter un hiver de papillons.',
        photo: photoVille('vitry-sur-seine', 'parc-des-lilas-prairie.jpg', 'Une prairie aux herbes hautes dans le parc des Lilas, sur le plateau de Vitry', 'Le **parc des Lilas** : dans les jardins du Plateau, les graines et les récoltes sèches sont à surveiller contre les mites.', 'albanG', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Parc_des_Lilas_-_panoramio.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mite du garage ou mite de la cave ? Les identifier à Vitry-sur-Seine',
    intro: 'Le lieu de la rencontre est déjà une réponse, mais pas toujours. Un papillon né dans la remise peut finir sur le mur du salon. Ces images permettent de vérifier.',
    items: [
      {
        nom: 'Celle qui vient des graines',
        texte: 'La **pyrale des fruits secs** porte un manteau en deux morceaux : une épaule **gris clair**, un bas **rouge cuivré**. Fermée, elle ressemble à un éclat de bois posé sur le mur. Chaque ponte compte **100 œufs au moins**, et les jeunes chenilles sortent entre **2 et 14 jours** plus tard. Au garage, il leur suffit d’un sac entrouvert.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire**, ailes repliées : on la trouve dans la remise aussi bien que dans la cuisine.' },
      },
      {
        nom: 'La même, au fond du seau',
        texte: 'Ouvrez le seau de graines à la lumière du jour. Des papillons secs, des paquets de grains **soudés par des fils**, une poussière inhabituelle au fond : le foyer est trouvé. Les chenilles, elles, sont peut-être déjà parties. Une fois rassasiées, elles **montent** chercher un angle pour leur cocon, d’où l’intérêt de lever les yeux vers la charpente.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte**, vue de près : dans un seau de graines, elle signe l’origine des papillons.' },
      },
      {
        nom: 'Celle qui vient du tapis',
        texte: '**Tineola bisselliella** est plus petite et d’un seul ton, **blond doré**. Vous la surprenez en déroulant une carpette ou en décrochant un manteau, jamais autour d’une ampoule. Ses œufs sont peu visibles, **une quarantaine** par femelle. Un lainage que l’on met chaque semaine ne l’intéresse guère : elle parie sur ce que l’on a oublié.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : blonde, sans dessin, elle s’enfuit dès qu’on déplace le tissu.' },
      },
      {
        nom: 'Ce qu’elle laisse derrière elle',
        texte: 'Sur une couverture remontée de la cave, cherchez des plages où le poil a disparu, des **étuis de soie** collés à la trame et des grains minuscules **teintés comme la laine**. Une larve mûre mesure jusqu’à **1,3 cm**, de couleur crème. Si la bête est couverte de poils et ne file rien, tournez-vous vers l’anthrène : les dégâts se ressemblent, l’enquête diffère.',
        photo: { ...PH_DEGATS, legende: 'Une **laine abîmée par des larves** : le poil est tondu par plaques, les crottes restent dans la trame.' },
      },
    ],
  },
  local: {
    titre: 'Le placard est vide, les mites sont là : l’énigme classique des maisons vitriotes',
    paras: [
      'Le scénario se répète d’une ville à l’autre, mais Vitry lui offre un décor idéal. On voit deux papillons, on vide la cuisine, on lave, on achète des bocaux, sans autre traitement. Le calme revient, puis d’autres papillons entrent. L’explication tient en une phrase de l’université du Kentucky : il faut **trouver et détruire l’aliment infesté**. Tant que le sac du garage n’a pas été ouvert, il n’a pas été trouvé.',
      'Les **maisons individuelles** représentent **18,8 % des logements** de la commune (Wikipédia). Elles multiplient les endroits où l’on pose des provisions pour l’hiver, pour les bêtes ou pour le jardin. Une récolte de noix, un reste de blé, des haricots gardés pour la semence : rien de tout cela ne ressemble à un placard sale, et tout cela se mange. Nous dressons cette liste avec vous au téléphone, avant même de venir.',
      'En **appartement**, le mécanisme est le même avec moins de mètres carrés. La loggia fermée, le cellier, l’ancien séchoir de l’étage deviennent des annexes de la cuisine. Ajoutez le placard technique où passent les tuyaux d’eau chaude : il y fait bon toute l’année, si bien que la mite alimentaire, qui a besoin d’environ **20 °C** pour donner des papillons, ne connaît pas de morte-saison.',
      'Pour les textiles, le problème est la **durée**. Une cave ne se visite qu’à l’occasion d’une fuite ou d’un déménagement. Or la mite des vêtements sait attendre, avec un développement qui peut s’étirer sur **deux ans**. Une couverture roulée au printemps peut donc être mangée, abandonnée puis recolonisée avant qu’on y repense. Le jour où elle remonte sur le lit d’un invité, elle ramène ses occupants à l’étage.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Vitry-sur-Seine (94400) : l’inventaire d’abord, le produit ensuite',
    etapes: [
      { t: 'L’inventaire au téléphone', x: 'Avez-vous un garage, une cave, un animal, un poulailler, un tapis roulé quelque part ? Avec vos réponses et une photo, nous identifions l’espèce et annonçons un prix : **120 € TTC pour commencer**, une pièce traitée, et un devis gratuit quand il y a plusieurs volumes ([grille des prix](/tarifs/mites)).' },
      { t: 'La tournée des réserves', x: 'Sur place, le technicien visite dans l’ordre la pièce où volent les papillons, puis tout ce qui sert de stockage. Il ouvre, soulève, déroule. Un foyer confirmé est isolé dans un sac avant d’être transporté, pour ne pas semer des larves dans l’escalier.' },
      { t: 'Le traitement de chaque point', x: 'Aspiration des angles et des étagères, **vapeur sèche** sur le bois et les tapis résistants, **froid** pour les étoffes fragiles. Dans une remise ou une plinthe très atteinte, un **insecticide** peut compléter le travail, appliqué dans les fentes et jamais au contact d’un aliment ou d’un tissu porté.' },
      { t: 'Le rangement qui dure', x: 'Nous vous montrons quoi remettre, où, et dans quel contenant. Des **pièges à phéromones** gardent un œil sur la cuisine et sur l’annexe. Un an de garantie accompagne le tout, et nous repassons si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Vitry-sur-Seine (94400) : cinq enquêtes, cinq cachettes',
    cas: [
      { t: 'Le maïs des poules', x: 'Situation type d’un pavillon du Plateau : cuisine impeccable, papillons chaque soir. La réserve du poulailler est contre le mur de l’arrière-cuisine. Le grain part, le fût est aspiré, les planches sont traitées, et la réserve suivante entre dans un bidon à couvercle serré.' },
      { t: 'La couverture prêtée à un invité', x: 'Remontée du sous-sol un soir d’hiver, elle a passé une semaine dans la chambre d’amis. Un mois après, un gilet est troué. Nous contrôlons le lit, le tapis et la penderie, puis nous descendons voir ce qui reste dans le box.' },
      { t: 'Le bouquet de blé sur le buffet', x: 'Personne ne le regarde plus, pourtant ses épis sont comestibles. Une décoration de ce type peut nourrir des chenilles pendant qu’on accuse le riz. Imaginons-la infestée : elle part dans un sac fermé, et le buffet est aspiré jusque derrière les tiroirs.' },
      { t: 'Le box de cave voisin', x: 'Des papillons dorés passent entre les lattes. Votre box est vide, celui d’à côté est plein de tapis. Nous établissons un constat avec photos : il permet au bailleur ou au syndic d’agir auprès du détenteur du box et de faire traiter le couloir.' },
      { t: 'Le restaurant près du T9', x: 'Des chenilles sur un sac de farine, un service à assurer. Les lots sont écartés, les rayonnages vidés et traités hors ouverture, puis des pièges témoins sont relevés. Un document récapitule les actions pour votre classeur d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Cave, box, appartement : qui finance le traitement des mites à Vitry ?',
    paras: [
      'Tout dépend de l’endroit où se trouve le foyer. Dans **votre logement**, votre garage ou votre box, avec vos provisions ou vos textiles, la dépense vous revient, que vous soyez propriétaire ou locataire. Le prix du **traitement** reste celui d’une pièce si la recherche a été bien ciblée.',
      'Dans **les parties communes**, couloir de caves, local à vélos, toiture d’immeuble, c’est au syndic ou au bailleur de faire venir l’entreprise. À Vitry, où **plus de 40 % du parc** relève du logement social (Wikipédia), l’interlocuteur est dans bien des cas l’organisme HLM. Le traitement insecticide des parties communes appartient à la liste des charges que le propriétaire peut répercuter.',
      'Dernier cas, un logement **déjà infesté à la remise des clés**. La loi du 6 juillet 1989, à son article 6, met à la charge du bailleur un logement sans infestation, et service-public.fr rappelle le même principe pour la décence. Il faut des preuves : photos horodatées, courrier, et notre attestation au besoin. À lire pour préparer l’échange : [nuisibles en location, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)',
    ],
  },
  faq: [
    { q: 'Mes graines sont au garage, pas dans la maison : peuvent-elles vraiment infester ma cuisine ?', a: 'Oui. Le papillon vole, et la porte entre garage et cuisine s’ouvre dix fois par jour. Vérifiez le sac avant de vider vos placards. S’il contient des fils ou des larves, fermez-le dans un autre sac et sortez-le de chez vous.' },
    { q: 'J’élève quelques poules à Vitry : comment conserver le grain ?', a: 'Dans un bidon rigide à couvercle étanche, en petites quantités, sans jamais verser du neuf sur un reste ancien. Balayez les grains tombés autour. Un sac en papier ou en plastique tissé ne protège de rien, une chenille de mite s’y faufile.' },
    { q: 'Les box de cave de ma résidence sont ouverts : les mites passent-elles de l’un à l’autre ?', a: 'Un papillon de moins d’un centimètre traverse sans mal une porte à lattes. Ne laissez en bas ni laine, ni plume, ni tapis nu. Si un box voisin déborde de textiles atteints, prévenez le gestionnaire par écrit, photos à l’appui.' },
    { q: 'À partir de quel montant traitez-vous les mites à Vitry-sur-Seine ?', a: 'À partir de **120 € TTC**, pour une pièce : cuisine, chambre avec penderie ou annexe. Un pavillon complet avec garage et grenier est chiffré par un devis gratuit, comme les locaux professionnels ([tarifs](/tarifs/mites)).' },
    { q: 'Mon toit est mitoyen au Moulin-Vert : dois-je prévenir le voisin en cas de mites ?', a: 'C’est préférable si la piste mène aux combles. Un nid vide ou un vieux feutre peut se trouver d’un côté et les dégâts de l’autre. Une inspection commune, puis un traitement coordonné, évitent que chacun traite sa chambre sans jamais toucher au foyer.' },
    { q: 'Les fleurs séchées attirent-elles les mites alimentaires ?', a: 'Oui, tout comme les épis de blé et les décorations faites de graines. L’université du Kentucky les cite parmi les sources à contrôler. Inspectez-les à la lampe ; à la moindre soie, elles partent dans un sac fermé.' },
    { q: 'Puis-je récupérer des noix du jardin sans craindre les mites ?', a: 'Oui, à condition de les trier et de ne pas les laisser en filet tout l’hiver. Une petite quantité supporte quatre jours au congélateur, à −18 °C, avant d’aller en bocal. Celles qui montrent un trou ou des fils sont à jeter.' },
    { q: 'Pourquoi trouvez-vous des larves sur un mur alors que rien ne s’y mange ?', a: 'Parce qu’elles ne viennent plus manger. La chenille de mite alimentaire quitte sa nourriture une fois repue et cherche un angle haut pour se transformer. Suivre son trajet à rebours, vers le bas, aide à retrouver le bon sac.' },
    { q: 'La laine de mon tapis est mangée sous le meuble seulement : est-ce logique ?', a: 'Tout à fait. Les larves fuient la lumière et le passage. Elles travaillent sur les bords et le dessous, là où ni le pied ni l’aspirateur ne vont. Le milieu du tapis peut rester intact pendant que la bordure se dégarnit.' },
    { q: 'Traitez-vous les entrepôts du secteur des Ardoines ?', a: 'Oui, sur devis. Denrées sèches, textiles, meubles rembourrés : nous adaptons l’inspection au stock et aux horaires de quai. Un compte rendu est remis après chaque visite. Voyez aussi notre page destinée aux [professionnels](/professionnels).' },
    { q: 'Le froid de l’hiver dans un garage tue-t-il les mites ?', a: 'Il ne faut pas compter dessus. Pour un textile, les recommandations parlent d’au moins deux semaines continues entre −18 et −20 °C. Un garage vitriot n’offre pas ces conditions, même en janvier : le sac de graines y reste un foyer possible, à traiter comme tel.' },
    { q: 'Peut-on manger un aliment où l’on a trouvé une seule chenille ?', a: 'Nous vous conseillons de le jeter : là où l’on voit une larve, il y a de la soie, des mues et des déjections. L’insecte n’est pas connu pour transmettre une maladie. Si vous en avez avalé et que quelque chose vous inquiète, demandez à votre pharmacien.' },
    { q: 'Les mites des vêtements peuvent-elles provoquer des allergies ?', a: 'Des réactions allergiques sont possibles, d’après la documentation sur Tineola bisselliella. Elles ne piquent pas pour autant. Des boutons alignés au réveil orientent plutôt vers les [punaises de lit à Vitry-sur-Seine](/punaises-de-lit/vitry-sur-seine).' },
    { q: 'Un piège acheté en magasin suffit-il à assainir un placard ?', a: 'Non. La colle retient des mâles, et les femelles déjà fécondées continuent de pondre. Le piège a un vrai rôle, celui de témoin : il dit s’il reste des insectes. Il ne remplace ni la recherche du foyer ni le traitement.' },
    { q: 'Faut-il nettoyer tous les vêtements de la penderie ?', a: 'Tous les lainages, soies et pièces à plumes, oui, même ceux qui paraissent intacts : lavage à chaud, sèche-linge ou pressing selon l’étiquette. Le coton et le synthétique peuvent rester, mais ils sont secoués et sortis le temps d’aspirer les étagères.' },
    { q: 'Mettez-vous du produit sur mes tapis ou mes manteaux ?', a: 'Pas sur les manteaux, ni sur les draps. Les spécialistes américains du Kentucky déconseillent la pulvérisation sur l’habillement et la literie. Un tapis se traite en priorité par aspiration et vapeur, ou par le froid s’il est fragile.' },
    { q: 'Quelles anciennes boules antimites faut-il éviter ?', a: 'Celles au **paradichlorobenzène**, que l’on retrouve encore au fond de vieilles malles. Cette substance n’est plus autorisée comme biocide dans l’Union européenne depuis 2008. N’en mettez pas au milieu du linge, même en petite quantité : elles ne traitent pas une infestation.' },
    { q: 'Vos techniciens viennent-ils avec une voiture marquée ?', a: 'Demandez un véhicule banalisé à la prise de rendez-vous, c’est prévu. Dans un immeuble comme dans une rue de pavillons, personne n’a besoin de connaître le motif de la visite.' },
    { q: 'Où intervenez-vous autour de Vitry-sur-Seine ?', a: 'Dans toutes les communes qui la bordent : [Ivry-sur-Seine](/mites/ivry-sur-seine) au nord, [Alfortville](/mites/alfortville) derrière le pont, [Choisy-le-Roi](/mites/choisy-le-roi) et [Thiais](/mites/thiais) au sud, [Chevilly-Larue](/mites/chevilly-larue) et [Villejuif](/mites/villejuif) à l’ouest. Les étapes sont détaillées sur la page [traitement anti-mites](/services/mites).' },
    { q: 'Je ne trouve pas le foyer moi-même : est-ce que cela vaut la peine d’appeler ?', a: 'C’est même la meilleure raison. Dites-nous ce que vous avez déjà ouvert et ce qui reste fermé, cave et garage compris. Au **07 68 07 72 19** ou sur WhatsApp, l’échange et le devis ne coûtent rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Vitry-sur-Seine', 'quartiers, habitat, jardins, pépinières'),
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
      titre: 'En finir avec les mites à Vitry-sur-Seine (94400) : le résumé en 7 lignes',
      points: [
        '**Cherchez dehors** : garage, cabane, loggia et cave comptent autant que la cuisine.',
        '**Nommez l’insecte** : deux tons, mite alimentaire ; blond uni, mite des vêtements.',
        '**Visez la larve** : c’est elle qui mange, l’adulte se contente de se reproduire.',
        '**Budget** : 120 € TTC au minimum pour une pièce, devis offert pour une maison ([voir les tarifs](/tarifs/mites)).',
        '**Techniques** : aspirateur, vapeur, froid, application localisée en fente, plaques témoins.',
        '**Protection** : ni denrée ni vêtement au contact d’un insecticide.',
        '**Disponibilité** : semaine et week-end au même prix, urgences comprises, garantie d’un an.',
      ],
    },
    barometre: 'Les températures, durées et nombres d’œufs donnés sur cette page sont rattachés à leur source, en bas d’écran. Notre article sur [les mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) prolonge la lecture avec les aliments concernés, un par un.',
    interventionNote: 'Coléoptère, papillon ou larve dans le seau de graines ? Rapprochez votre photo de celles de la page [identifier un nuisible](/identifier-nuisible), ou envoyez-la-nous directement.',
    methodes: {
      titre: 'Du garage à la chambre : quelle technique d’élimination pour quelle pièce ?',
      intro: 'Une remise en planches ne se traite pas comme une penderie. Voici la répartition que nous proposons, lieu par lieu, dans une maison ou un appartement de Vitry.',
      items: [
        { t: 'Dans la cuisine et le cellier', x: 'Étagères démontées si possible, trous de taquets et dos des meubles aspirés, puis vapeur sèche. La pièce est réutilisable une fois les surfaces froides et sèches.' },
        { t: 'Au garage et dans la cabane', x: 'Évacuation des sacs atteints, aspiration des planches et du sol, insecticide localisé dans les joints lorsque des chenilles s’y sont logées. Les outils n’ont pas à être déplacés un à un.' },
        { t: 'Dans la penderie', x: 'Textiles lavés, séchés à chaud ou confiés au pressing ; fond d’armoire, tringle et plinthes traités à vide. On ne raccroche rien avant le feu vert du technicien.' },
        { t: 'Sur les tapis et la literie en laine', x: 'Aspiration recto verso, vapeur si la fibre la supporte. Pour les pièces délicates, deux semaines de grand froid sous plastique étanche, d’après la méthode appliquée aux collections anglaises.' },
        { t: 'Partout : la surveillance', x: 'Une plaque à phéromones dans la cuisine, une autre près de l’annexe. Elles comptent les mâles et nous disent si le foyer produit encore. Elles n’assainissent rien à elles seules.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Vitry : ce qui change par rapport à un simple nettoyage',
      items: [
        { t: 'Une liste de lieux, pas seulement un placard', x: 'Aucun traitement ne démarre avant que toutes les réserves accessibles aient été vues.' },
        { t: 'Un œil exercé', x: 'Soie, crottes, mues, trous : chaque trace désigne une espèce et fait écarter les autres.' },
        { t: 'Un montant annoncé', x: 'Vous l’avez avant le déplacement, et il est identique un mardi ou un dimanche.' },
        { t: 'Des méthodes combinées', x: 'Chaleur, froid, aspiration et chimie localisée, dosées selon le lieu et la présence d’animaux.' },
        { t: 'Un dossier utilisable', x: 'Constat, photos et attestation à transmettre au bailleur, au syndic ou à l’inspecteur.' },
        { t: 'Une année derrière vous', x: 'Le traitement est garanti un an. Un doute, une photo, et nous reprenons le fil.' },
      ],
    },
    attente: {
      titre: 'Mites à Vitry : ce que vous pouvez faire avant notre passage, et ce qui complique tout',
      faire: [
        'Ouvrir et inspecter chaque **sac** stocké hors de la cuisine.',
        'Fermer hermétiquement la nourriture des **animaux**.',
        'Mettre la **couverture** suspecte dans un sac, sans la secouer.',
        'Passer l’**aspirateur** sous les meubles et jeter le sac dehors.',
        'Marquer sur un **plan** simple où les papillons apparaissent.',
      ],
      eviter: [
        'Transvaser des graines infestées dans un **bidon propre**.',
        'Remonter un **tapis de cave** dans le séjour pour l’examiner.',
        'Traiter la cuisine à l’**aérosol** au milieu des provisions.',
        'Donner le grain atteint au **voisin** ou à la jardinerie.',
        'Arrêter les recherches dès le **premier sac** trouvé.',
      ],
      note: 'Penderie touchée plutôt que garde-manger ? L’article [mites des vêtements : origine, traitement, prévention](/blog/mites-vetements-origine-traitement-prevention) vous aide à préparer le tri.',
    },
    tarifsIntro: 'À Vitry-sur-Seine, deux demandes pour « des mites » peuvent recouvrir un placard de studio ou une maison avec garage, grenier et poulailler. Le devis suit donc le nombre de lieux à traiter. Vous le recevez gratuitement, sur la base de vos photos.',
    garantie: {
      titre: 'Garantie d’un an contre les mites à Vitry-sur-Seine : comment elle s’applique',
      paras: [
        'Après le passage, un ou deux papillons peuvent encore naître de cocons posés en hauteur. Laissez les plaques en place et comptez : une courbe qui descend est bon signe. Si vous avez trouvé un sac oublié depuis, dites-le-nous, l’information vaut de l’or.',
        'Si l’activité reprend, vous nous appelez et nous revenons si besoin, sans attendre la fin de l’année couverte. Avant tout nouveau traitement, nous vérifions les réserves une par une, y compris celles qui paraissaient saines. La garantie va de pair avec le stockage en contenants fermés dont nous avons convenu ensemble.',
      ],
    },
    pros: {
      titre: 'Professionnels de Vitry-sur-Seine : protéger un stock contre les mites',
      intro: 'De la **gare des Ardoines** aux commerces de la mairie, la ville travaille avec des palettes, des livraisons et des réserves. Un insecte qui aime les stocks immobiles y trouve son compte.',
      items: [
        { t: 'Entrepôts de denrées sèches', x: 'Inspection des palettes anciennes, des angles et des rayonnages, repérage du lot atteint, pièges répartis et relevés, conformes à l’esprit du règlement européen 852/2004.' },
        { t: 'Restaurants et traiteurs', x: 'Passage avant le service ou après la fermeture, sur étagères vides. Vous conservez une attestation datée dans vos documents sanitaires.' },
        { t: 'Animaleries et jardineries', x: 'Graines et croquettes en vrac réunissent tout ce qu’aime la mite alimentaire. Nous organisons un contrôle régulier des bacs et des réserves.' },
        { t: 'Structures d’accueil et résidences', x: 'Lingerie, fauteuils, tapis de laine : nous intervenons pièce par pièce, avec un planning qui tient compte des occupants.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les mites dans une maison ou un appartement vitriot : cinq règles de stockage',
      items: [
        { t: 'Un contenant dur par aliment', x: 'Verre, métal ou plastique épais, avec joint. Valable pour les pâtes du soir comme pour le blé des poules.' },
        { t: 'Moins, mais plus régulièrement', x: 'Un sac de vingt kilos dure des mois, le temps de plusieurs générations de mites. Achetez à la mesure de ce qui se consomme.' },
        { t: 'Pas de laine à la cave', x: 'Si vous n’avez pas le choix, lavez, séchez parfaitement, enfermez dans une housse étanche et étiquetez avec la date.' },
        { t: 'Une ronde à chaque saison', x: 'Garage, abri, loggia, box : ouvrez, regardez, jetez. Dix minutes évitent bien des trous.' },
        { t: 'Des combles sans nid abandonné', x: 'Une fois les oiseaux partis pour de bon, faites retirer le nid, pour priver les mites de plumes.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Vitry-sur-Seine (94400) : nous répondons aussi le week-end',
      paras: [
        'Des chenilles plein la réserve d’un traiteur, un trousseau de laine menacé, un logement à louer où volent des papillons : dites **urgence** dès le premier mot. Nous donnons la priorité à ce qui peut encore être sauvé.',
        'Composez le **07 68 07 72 19** ou écrivez sur WhatsApp en joignant vos photos. Un **exterminateur** certifié vous aide à isoler le foyer, fixe le prix du traitement et réserve votre créneau à Vitry. Le soir et le dimanche ne coûtent pas plus cher.',
      ],
    },
    mairieNote: 'Pour un particulier, la **mairie de Vitry-sur-Seine** ne traite pas les mites. Adressez-vous au gardien, au **bailleur** ou au **syndic** si le foyer est dans les caves. Le service communal d’hygiène entre en jeu quand un local à l’abandon met plusieurs logements en difficulté.',
  },
}

export default fiche
