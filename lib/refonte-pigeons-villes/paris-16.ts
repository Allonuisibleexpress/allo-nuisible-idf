// Dépigeonnage à Paris 16e (26/12/2026). Angle : balcons filants et pierre de taille, limiter les dégâts des fientes.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-16.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75116', 'Paris 16e Arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 16e (75116), RP 2023 : âge du bâti et résidences secondaires', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75116' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Sur la pierre blonde d’un balcon filant, une coulure blanche n’est pas qu’une faute de goût : elle est acide, et la pierre s’en souvient. Dans le 16e, chaque semaine d’attente compte pour la façade autant que pour vos oreilles. Nous retirons les dépôts sans agresser le parement, puis nous posons une protection fine, pensée pour ne pas se remarquer depuis l’avenue.',
  societe: {
    titre: 'Société de dépigeonnage à Paris 16e (75016 et 75116) : la pierre de taille d’abord',
    paras: [
      'Une façade haussmannienne n’a pas été conçue pour les pigeons, et pourtant ils y trouvent tout. Le **balcon filant** court sur la largeur de l’immeuble, la corniche l’abrite, les consoles sculptées ménagent des recoins. Le souci, dans le 16e, tient à la matière. Les fientes sont acides ; la Ville de Paris rappelle qu’elles attaquent la pierre. Un dépôt oublié ne se contente donc pas de salir, il travaille.',
      'Notre **société de dépigeonnage** place par conséquent le nettoyage au même rang que la pose. Trop brutal, il blesse ce qu’il devait sauver : une brosse métallique ou un jet puissant arrachent la surface. Trop timide, il laisse une croûte sous la protection. Entre les deux, il existe une manière patiente, à l’eau, qui respecte le parement et ne soulève pas de poussière.',
      'L’arrondissement a une particularité : deux codes postaux, **75016** au sud et **75116** au nord. Pour nous, aucune différence ; l’équipe de Saint-Maurice couvre les deux, 7 jours sur 7, sans majoration le soir ni le dimanche. Un vieux nid peut par ailleurs héberger des larves friandes de plumes et de laine : si vos tapis en souffrent, voyez notre page [anthrènes à Paris 16e](/anthrenes/paris-16).',
    ],
  },
  chiffres: [
    { valeur: '24 504', texte: 'résidences principales du 16e bâties avant 1919, soit environ 30 % : pierre, corniches et balcons ouvragés, un patrimoine sensible à l’acidité.', source: INSEE },
    { valeur: '12 372', texte: 'résidences secondaires et logements occasionnels en 2023. Volets clos, balcon désert : le dépôt a des mois pour s’épaissir sans témoin.', source: INSEE },
    { valeur: '12 kg', texte: 'par an et par pigeon : la quantité maximale de fientes citée par la Ville, à répartir sur quelques mètres de pierre.', source: PARIS_PIGEONS },
    { valeur: '2 œufs', texte: 'en général dans un nid de biset. Peu de chose à voir, mais assez pour bloquer légalement tout nettoyage à cet endroit.', source: WIKI_BISET },
  ],
  quartiers: {
    titre: 'Façades du 16e et pigeons : de l’avenue Foch au viaduc de Passy, que risque la pierre ?',
    intro: 'La même fiente ne laisse pas le même souvenir sur un calcaire tendre, une brique ou un métal peint. Notre lecture, quartier par quartier.',
    zones: [
      {
        nom: 'L’avenue Foch et la Porte-Dauphine (75116)',
        texte: 'Derrière les pelouses et les contre-allées, une rangée d’immeubles en pierre aligne ses garde-corps noirs à perte de vue. Sur un **balcon filant**, aucun mur ne sépare les appartements du regard d’un oiseau : il se promène d’un bout à l’autre. Protéger deux fenêtres sur six ne sert guère. La ligne se traite en continu, avec un fil tendu qui suit la rambarde et respecte son dessin.',
        photo: photoVille('paris-16', 'avenue-foch.jpg', 'Une contre-allée et ses pelouses devant une rangée d’immeubles en pierre de taille', 'L’**avenue Foch** : sur ces balcons continus, la protection doit l’être aussi.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Foch,_Paris_16e_7.jpg'),
      },
      {
        nom: 'Chaillot et le Trocadéro (75116)',
        texte: 'Grands volumes, colonnades, musées, hôtels et ambassades : le secteur aime la monumentalité. Les façades y sont regardées, photographiées, commentées. Une protection visible serait un échec, même efficace. Nous privilégions les **lignes en retrait**, posées derrière l’arête, et un nettoyage aux heures creuses. La discrétion vaut aussi pour l’organisation, fixée avec l’intendance ou la conciergerie.',
        photo: photoVille('paris-16', 'palais-de-chaillot.jpg', 'L’aile courbe et la colonnade du palais de Chaillot au-dessus des allées plantées du Trocadéro', 'Le **palais de Chaillot** : devant de telles lignes, une protection réussie est une protection que l’on ne voit pas.', 'DiscoA340', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Palais_de_Chaillot_(July_2022).jpg'),
      },
      {
        nom: 'Passy, la Muette et le viaduc',
        texte: 'Commerces de la rue de Passy, cours plantées, et ce viaduc métallique dont la promenade couverte aligne ses colonnes. Sous un ouvrage public, la question revient à la Ville ou à l’exploitant. Pour les immeubles **riverains**, en revanche, tout se joue sur les premiers étages : enseignes, auvents, balcons bas. Sur du métal peint, la salissure se retire plus facilement que sur la pierre, à condition de ne pas gratter la peinture.',
        photo: photoVille('paris-16', 'viaduc-de-passy.jpg', 'La promenade couverte sous le viaduc de Passy, ses colonnes métalliques alignées et ses arches', 'Le **viaduc de Passy** : l’ouvrage est public, les balcons d’en face relèvent de leurs propriétaires.', 'Gloumouth1', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Viaduc_de_Passy_-_Paris_-_novembre_2005.jpg'),
      },
      {
        nom: 'Les façades ouvragées, du bow-window au balconnet',
        texte: 'Brique, pierre, fers forgés aux courbes végétales : le **Castel Béranger** résume un goût du détail que l’on retrouve ailleurs dans l’arrondissement. Ces reliefs multiplient les petits replats, dessus de bow-window compris. Un filet y serait une offense. On travaille au cas par cas, avec des pics étroits sur les tablettes et un fil sur les balconnets, après accord du syndic et, si l’immeuble l’exige, des autorités compétentes.',
        photo: photoVille('paris-16', 'castel-beranger.jpg', 'La façade de brique et de pierre à bow-windows et balcons ouvragés du Castel Béranger', 'Le **Castel Béranger** : chaque ornement est un replat, et aucun ne supporte une fixation posée au hasard.', 'Mossot', 'CC BY 1.0', 'https://commons.wikimedia.org/wiki/File:Paris_16_-_Castel_B%C3%A9ranger_-1.JPG'),
      },
      {
        nom: 'Auteuil, ses villas et ses voies privées (75016)',
        texte: 'Rues étroites, maisons avec jardin, toits d’ardoise, portails : l’ancien village d’**Auteuil** vit à une autre échelle. L’œil-de-bœuf, la lucarne et le chéneau y remplacent le balcon filant. Avec les arbres tout proches, le ramier devient crédible. Le propriétaire d’une maison décide seul pour son toit, ce qui accélère les choses, mais il est aussi seul à surveiller un toit qu’il ne voit pas de sa fenêtre.',
        photo: photoVille('paris-16', 'villa-de-la-reunion.jpg', 'Une maison de brique au toit d’ardoise près du portail en fer forgé d’une voie privée', 'La **villa de la Réunion** : brique, lucarne et œil-de-bœuf, autant à surveiller qu’une corniche.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_de_la_R%C3%A9union,_Paris_16e_4.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître le pigeon, et surtout la trace qu’il laisse sur une façade du 16e',
    intro: 'Pour une fois, commencez par le mur : une coulure verticale, une auréole, un amas dans un angle. Puis levez les yeux vers celui qui en est l’auteur.',
    items: [
      {
        nom: 'Le biset et la coulure verticale',
        texte: 'Sous un point de repos régulier, la pierre se strie de blanc et de gris. Au-dessus, l’auteur présumé : un oiseau gris au **cou chatoyant**, installé sur la rambarde ou la corniche. Son espèce sauvage niche sur des parois rocheuses, et le calcaire d’un immeuble lui en offre une version confortable. Supprimer l’appui arrête la coulure, c’est la seule façon de ne pas la revoir.',
        photo: { ...PH_BISET, legende: 'Des **bisets** au repos : l’endroit où ils dorment décide de l’endroit où la pierre se marque.' },
      },
      {
        nom: 'Le ramier, hôte des jardins et des terrasses',
        texte: 'Avec le bois de Boulogne et ses 846 hectares, le 16e lui offre des arbres à foison. On le voit aussi sur des terrasses bien plantées. Il est plus grand, porte du rose sur la poitrine et, adulte, **deux marques blanches au cou**. Sur une terrasse, il salit surtout le dallage : la réponse passe par le volume de la terrasse, pas par le garde-corps.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier** adulte et ses jeunes : l’espèce des grands arbres, tentée par les terrasses qui leur ressemblent.' },
      },
      {
        nom: 'Le nid derrière la balustrade',
        texte: 'Entre une balustre et un pot en terre, le nid passe inaperçu depuis le salon. Un va-et-vient d’oiseaux, un roucoulement matinal le trahissent. Si la ponte a eu lieu, le nettoyage de la pierre devra attendre à cet endroit : **toucher au nid est interdit**. Nous pouvons traiter le reste du balcon plus tard, d’un seul tenant, pour ne pas déranger les parents.',
        photo: { ...PH_NID, legende: 'Des **œufs** dans un bac : la restauration du balcon patiente, la loi ne laisse pas le choix.' },
      },
      {
        nom: 'La croûte, ennemie de la pierre et des poumons',
        texte: 'Humide, elle ronge. Sèche, elle s’envole. C’est tout le paradoxe des dépôts anciens : leur **acidité** abîme le support, et leur **poussière** peut transmettre l’ornithose à qui la respire. Un mur ne se gratte donc jamais à sec, ni par un particulier pressé, ni par un gardien plein de bonne volonté. On ramollit, on soulève, on rince peu, on recommence.',
        photo: { ...PH_FIENTES, legende: 'Une **croûte** installée : plus elle a d’âge, plus le support demande de patience.' },
      },
    ],
  },
  local: {
    titre: 'Balcon filant, corniche, pierre de taille : comment les fientes abîment un immeuble du 16e',
    paras: [
      'La pierre de façade respire et boit un peu. C’est ce qui la rend belle, et vulnérable. Lorsqu’une fiente reste collée sous une corniche, la pluie ne la lave pas, puisqu’elle est à l’abri ; l’**attaque acide** peut alors se poursuivre sans que personne la remarque. Cherchez donc les marques dans les creux, sous les balcons, derrière les consoles, et pas seulement en pleine façade.',
      'Le second dommage passe par l’eau. Un balcon filant possède de petites évacuations, une corniche a ses bavettes et ses descentes. Plumes, nids, fientes et cadavres peuvent les boucher, avertit la Ville de Paris. L’eau stagne, puis cherche un joint. **La tache sur le plafond du salon** peut avoir pour origine deux poignées de débris, trois mètres plus haut, sur un balcon que personne n’ouvre.',
      'Or le 16e compte 12 372 résidences secondaires et logements occasionnels, soit environ un logement sur huit. Une absence longue n’a rien de blâmable, mais elle retire à la façade son premier gardien. Confier au concierge une visite régulière, volets ouverts, coûte peu ; reprendre un parement coûte bien davantage. À défaut, une protection posée **avant le départ** évite de découvrir le problème au retour.',
      'Reste l’aspect. On peut craindre qu’une protection fasse pire que le mal. La réponse tient au tracé. Un fil parallèle à la main courante, une rangée de pics en retrait de l’arête, une teinte accordée au mur : à hauteur de trottoir, l’œil suit les lignes de l’architecte, non les nôtres. Pour les immeubles soumis à des règles particulières, le **syndic** ou l’architecte de la copropriété valide le dessin avant la pose.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage d’un balcon en pierre à Paris 16e (75016, 75116) : quatre gestes mesurés',
    etapes: [
      { t: 'Examiner la matière', x: 'Pierre tendre ou dure, enduit, brique, zinc, fer peint : le support est identifié avant le matériel. Vos photos doivent montrer la tache et ce qu’il y a dessous. Pour un balcon simple ou un rebord, nos prix **débutent à 150 € TTC**, pose comprise ; un balcon filant sur toute la largeur, une corniche ou une façade se chiffrent sur devis ([page des tarifs](/tarifs/pigeons)).' },
      { t: 'Ramollir au lieu de frotter', x: 'Le dépôt est imbibé, laissé au repos, puis soulevé avec un outil qui ne raye pas. L’eau de rinçage reste limitée et récupérée autant que possible, pour ne pas dessiner de nouvelles coulures. Masque, gants, combinaison : l’opérateur est protégé, les fenêtres voisines sont closes.' },
      { t: 'Désinfecter, puis laisser sécher', x: 'La désinfection intervient sur une surface propre. Vient ensuite un temps mort, indispensable : la pierre doit rendre son humidité avant toute fixation. Nous préférons revenir que coller sur un support mouillé.' },
      { t: 'Poser en suivant l’architecture', x: 'Le fil épouse la rambarde, les pics suivent la moulure, le filet, quand il est inévitable, se cale dans l’ombre du tableau. Nous vérifions l’effet depuis la rue. La **garantie d’un an** porte sur la pose, avec réglage si un oiseau trouve un passage.' },
    ],
  },
  cas: {
    titre: 'Un exterminateur sur une façade du 16e ? Voyons plutôt cinq situations types',
    cas: [
      { t: 'L’appartement fermé six mois par an', x: 'Imaginons un retour de voyage : au bout du balcon filant, un amas et deux nids secs. Vides, ils sont retirés. La pierre est nettoyée par étapes, un fil court désormais sur la longueur. Avant le prochain départ, les jardinières sont rentrées et le gardien reçoit une consigne d’une ligne.' },
      { t: 'La console sculptée', x: 'Situation type : un visage de pierre porte une barbe blanche. Impossible d’y coller quoi que ce soit sans défigurer l’ornement. On protège l’appui situé au-dessus, d’où tombe la salissure, et l’on nettoie la sculpture avec une brosse douce mouillée. Le motif reste intact et l’oiseau perd son siège.' },
      { t: 'L’hôtel particulier et son jardin', x: 'Cas fictif : terrasse en pierre, buis en bacs, bassin. Des ramiers viennent boire, un couple s’attarde. Nous distinguons la visite de l’installation. Tant qu’ils passent, un entretien régulier du dallage suffit. S’ils bâtissent près de la maison, on protège les renfoncements une fois le nid libéré.' },
      { t: 'La représentation étrangère', x: 'Dans l’hypothèse d’une ambassade ou d’un consulat, l’accès se prépare longtemps à l’avance : identités, horaires, zones autorisées. Le relevé se fait sur plan et sur photo. Le chantier est ramassé sur une plage courte, et la façade principale passe avant les cours.' },
      { t: 'Le ravalement tout neuf', x: 'Supposons une pierre fraîchement nettoyée et des oiseaux déjà de retour sur la corniche. C’est le moment d’équiper, pas dans trois ans. La copropriété vient d’investir ; quelques mètres de protection bien placés préservent ce travail et évitent de recommencer trop tôt.' },
    ],
  },
  quiPaie: {
    titre: 'Pierre tachée, balcon filant, corniche : qui prend en charge le dépigeonnage dans le 16e ?',
    paras: [
      '**Le balcon filant prête à confusion.** Vous en avez l’usage devant vos fenêtres, mais la dalle et la façade peuvent appartenir à la copropriété. Le règlement tranche. Tant que vous n’avez pas vérifié, ne percez rien. Une protection continue intéresse de toute manière plusieurs appartements ; autant en parler avant que chacun ne choisisse la sienne.',
      '**Le locataire nettoie, le propriétaire équipe.** Service-public.fr range l’entretien courant des terrasses et le dégorgement des conduits d’eau parmi les réparations locatives. Pour un dépôt antérieur à votre arrivée, l’état des lieux d’entrée sera votre meilleur allié : relisez-le avant de sortir l’éponge, puis écrivez au bailleur.',
      '**Pour la corniche et le parement**, le devis va au syndic. Joignez une photo de la pierre marquée : l’argument du patrimoine parle à une assemblée. Quant au voisin qui nourrit les oiseaux de son balcon, il contrevient à l’article 120 du règlement sanitaire et s’expose à l’amende de 135 € rappelée par la Ville. Le détail des responsabilités est dans [ce guide sur les frais de nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Les fientes de pigeon abîment-elles vraiment la pierre de taille ?', a: 'Oui. La Ville de Paris indique que leur acidité attaque la pierre. L’effet dépend du temps de contact : un dépôt retiré tôt laisse peu de traces, une croûte oubliée sous une corniche peut marquer durablement le parement.' },
    { q: 'Peut-on effacer complètement une auréole ancienne ?', a: 'Pas à coup sûr, et nous vous le dirons. Le nettoyage retire le dépôt, il ne rend pas la matière perdue. Pour une reprise de la pierre, il faut un tailleur ou un restaurateur. Notre rôle est d’arrêter la cause et de laisser une surface saine.' },
    { q: 'Quelle protection choisir pour un balcon filant haussmannien ?', a: 'Un fil tendu le long de la rambarde quand les oiseaux se perchent, des pics en retrait quand ils occupent un bandeau. Le filet se réserve aux renfoncements. L’important est de traiter toute la longueur, pas seulement vos fenêtres.' },
    { q: 'Combien coûte un dépigeonnage dans le 16e ?', a: 'Le premier tarif est de **150 € TTC** pour un balcon ou un rebord, pose comprise. Un balcon filant complet, une corniche ou une façade sur avenue demandent un devis, qui tient compte de l’accès et de la pierre ([prix détaillés](/tarifs/pigeons)).' },
    { q: '75016 ou 75116 : le tarif change-t-il ?', a: 'Non. L’arrondissement a deux codes postaux pour le courrier, un seul barème pour nous. De Chaillot à Auteuil, le prix dépend du chantier. Indiquez simplement le bon code pour que le technicien se présente à la bonne porte.' },
    { q: 'Mon immeuble est protégé au titre du patrimoine : puis-je poser des pics ?', a: 'Demandez d’abord au syndic quelles autorisations s’appliquent. Nous fournissons un descriptif et une photo d’implantation pour appuyer la demande. Rien n’est fixé avant la réponse, même si la gêne est réelle.' },
    { q: 'Habiter près du bois de Boulogne attire-t-il plus de pigeons ?', a: 'Le bois peut accueillir des ramiers, amateurs d’arbres. Les bisets, eux, recherchent des replats de pierre ou de béton. La proximité du bois ne suffit donc pas à expliquer un balcon souillé ; regardez plutôt l’abri qu’il offre.' },
    { q: 'Je suis absent plusieurs mois : comment protéger mon balcon du 16e ?', a: 'Videz les bacs, rentrez le mobilier, faites poser une protection avant de partir. Laissez une clé à une personne qui ouvrira de temps en temps. Un balcon préparé de cette façon réserve moins de surprises au retour.' },
    { q: 'Intervenez-vous discrètement dans une résidence gardée ?', a: 'Oui. L’horaire, l’entrée de service et le stationnement se règlent avec le gardien. Nous pouvons fournir à l’avance les informations nécessaires à l’accès. Les sacs repartent fermés et les parties communes sont laissées propres.' },
    { q: 'Le nettoyage haute pression est-il adapté à une façade ?', a: 'Non pour cet usage. Il projette dans l’air des particules que l’INRS conseille de ne pas disperser, et il peut attaquer une pierre fragile. L’eau à faible débit et le temps de pose donnent un résultat plus sûr.' },
    { q: 'Vinaigre, javel, acide : quel produit sur les fientes ?', a: 'Aucun des trois sur de la pierre calcaire. Un acide ajoute au problème, et les mélanges de produits ménagers sont dangereux. L’eau tiède ramollit déjà bien un dépôt récent. Pour le reste, suivez [nos conseils de nettoyage](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Un pigeon couve derrière ma balustrade, que m’est-il permis de faire ?', a: 'Observer, photographier, fermer la fenêtre. Déplacer le nid ou les œufs est interdit par l’article L. 424-10 du code de l’environnement. Comptez environ cinq semaines après l’éclosion pour l’envol. Voir [le nid de pigeon sur un balcon](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Les pics rouillent-ils sur la façade ?', a: 'Nous utilisons de l’inox, choisi pour rester dehors. Il faut en revanche ôter les feuilles et les brindilles qui s’y coincent. Un coup d’œil deux fois par an, depuis la fenêtre, permet de garder une ligne nette.' },
    { q: 'Mon voisin d’en dessous reçoit des fientes de mon balcon : suis-je responsable ?', a: 'La question juridique dépend des faits et de votre inaction éventuelle. Le plus simple est d’agir vite : prévenez-le, montrez-lui la date du devis, nettoyez ce qui peut l’être sans rien faire couler chez lui.' },
    { q: 'Pourquoi les pigeons ont-ils choisi mon étage plutôt qu’un autre ?', a: 'Un angle à l’abri, un volet fermé, une jardinière à demi vide : le détail peut être minuscule. Comparez votre balcon à ceux des voisins à la même heure. La différence que vous verrez est peut-être celle que l’oiseau a vue.' },
    { q: 'Vendez-vous des filets à installer soi-même ?', a: 'Non, nous fournissons et posons. Sur une façade en pierre, le choix du point d’ancrage importe plus que la maille. Un trou mal placé reste, un filet mal tendu piège les oiseaux : deux ennuis qu’il vaut mieux s’épargner.' },
    { q: 'Utilisez-vous des faucons ou du gaz contre les pigeons ?', a: 'Ni l’un ni l’autre. Pas de rapace, pas de poison, pas de cage. Un dépigeonnage consiste ici à nettoyer et à rendre un endroit inaccessible. Les oiseaux restent libres d’aller se poser dans un arbre.' },
    { q: 'Des insectes grignotent mes rideaux depuis qu’un nid est resté au balcon : est-ce lié ?', a: 'Cela se peut : plumes et débris d’un ancien nid nourrissent certaines larves, qui passent ensuite à la laine. Faites identifier l’insecte et retirez le nid s’il est vide. Pour des piqûres, voyez plutôt [punaises de lit à Paris 16e](/punaises-de-lit/paris-16).' },
    { q: 'Et si j’habite juste de l’autre côté de la limite d’arrondissement ?', a: 'Même équipe, même tarif : [7e](/depigeonnage/paris-7), [8e](/depigeonnage/paris-8), [15e](/depigeonnage/paris-15) et [17e](/depigeonnage/paris-17), mais aussi Neuilly-sur-Seine, Boulogne-Billancourt ou Issy-les-Moulineaux. Le service complet est présenté sur la page [dépigeonnage et pigeons](/services/pigeons).' },
    { q: 'Comment préparer une demande de devis pour une façade ?', a: 'Une photo depuis le trottoir d’en face, une de la pierre tachée, l’étage, le nom du syndic si vous l’avez. Envoyez le tout au **07 68 07 72 19** par WhatsApp. Signalez une urgence éventuelle, comme de l’eau qui s’infiltre.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('16e arrondissement de Paris', 'deux codes postaux, Auteuil, Passy, Chaillot, ambassades'),
    wiki('Bois de Boulogne', '846 hectares'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    RSD_120,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Pigeons et pierre de taille à Paris 16e (75016, 75116) : ce qu’il faut retenir',
      points: [
        '**Fiente acide** : plus elle reste, plus la pierre se marque.',
        '**Zones cachées** : regardez sous la corniche et derrière les consoles.',
        '**Balcon filant** : une protection continue, sinon rien.',
        '**Ni brosse métallique, ni haute pression, ni vinaigre** sur le calcaire.',
        '**Ponte au balcon** : le nettoyage de cet endroit attend l’envol.',
        '**Longue absence** : équipez avant de partir.',
        '**Prix de départ : 150 € TTC** le balcon ou le rebord, pose comprise, garantie un an ([grille complète](/tarifs/pigeons)).',
      ],
    },
    barometre: 'L’effet des fientes sur la pierre et leur poids annuel sont donnés par la Ville de Paris ; l’âge des immeubles et les résidences secondaires, par l’Insee. Chaque source est nommée à la fin. Pour vous faire une idée du rendu, parcourez [les photos d’un balcon équipé d’un filet](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Une moulure peut abriter autre chose qu’un pigeon. Les nids d’hirondelle, de martinet et de moineau sont protégés, comme les oiseaux eux-mêmes : nous passons notre chemin. Si vous hésitez, notre page [quel est cet animal ?](/identifier-nuisible) vous oriente.',
    methodes: {
      titre: 'Anti-pigeons sur pierre de taille : le traitement qui se voit le moins',
      intro: 'Dans le 16e, deux critères se disputent la première place : l’efficacité et la réversibilité. Une bonne pose doit pouvoir être retirée un jour sans laisser de cicatrice.',
      items: [
        { t: 'Le fil le long du garde-corps', x: 'Premier choix sur un balcon ouvragé. Il suit la main courante, garde les volutes visibles et ôte à l’oiseau son équilibre. Il demande des points de tension réguliers sur toute la rambarde.' },
        { t: 'Les pics étroits, posés en retrait', x: 'Sur un bandeau, une tablette ou un dessus de bow-window. Placés à quelques centimètres de l’arête, ils disparaissent au regard du passant. Le support doit être sain : une pierre qui poudre refuse la colle.' },
        { t: 'Le filet dans les creux', x: 'Loggia, courette de service, dessous de terrasse : le filet y trouve sa place, dans l’ombre et sans barrer la façade noble. Son cadre se fixe de préférence dans les joints plutôt que dans la pierre.' },
        { t: 'Le grillage des œils-de-bœuf et lucarnes', x: 'Une baie de comble ouverte se ferme par une maille discrète, une fois l’absence d’oiseaux confirmée. L’air doit continuer à circuler sous l’ardoise ou le zinc.' },
        { t: 'Le nettoyage doux', x: 'Imbiber, attendre, soulever, éponger : ce traitement est un soin autant qu’une étape. Il peut être commandé seul, par exemple avant une vente, une réception ou l’arrivée d’un locataire.' },
      ],
    },
    pourquoi: {
      titre: 'Dépigeonnage d’une façade du 16e : nos engagements',
      items: [
        { t: 'Regarder le mur avant l’oiseau', x: 'Un traitement se décide sur pièce. Nature de la pierre, état des joints, reliefs : ces observations décident de la fixation. L’animal vient ensuite.' },
        { t: 'Avouer les limites', x: 'Une marque profonde ne s’efface pas par magie. Mieux vaut l’entendre avant le chantier qu’après la facture.' },
        { t: 'Tenir le secret des lieux', x: 'Une adresse, un code, un étage : ces informations servent au chantier et à rien d’autre. Le rendez-vous se fixe avec la personne de votre choix.' },
        { t: 'Penser aux passants', x: 'Sur une avenue, rien ne doit tomber. Balisage, sacs fermés, accès en hauteur étudié au devis, nacelle si besoin.' },
        { t: 'Respecter le vivant', x: 'Aucun oiseau n’est tué, pris ou empoisonné. Une couvée en cours impose son calendrier au nôtre.' },
        { t: 'Garder un prix unique', x: 'Même barème au nord et au sud, en semaine et le dimanche. Seul le chantier fait varier la somme.' },
      ],
    },
    attente: {
      titre: 'Préserver la pierre avant notre visite : bons et mauvais gestes',
      faire: [
        'Tamponner une **fiente fraîche** avec une éponge mouillée.',
        'Protéger le **mobilier de terrasse** sous une housse.',
        'Vérifier que l’**évacuation du balcon** laisse passer l’eau.',
        'Rassembler l’**état des lieux** et le règlement de l’immeuble.',
        'Prévenir le **gardien** de la date et de l’accès de service.',
      ],
      eviter: [
        'Frotter la pierre avec une **brosse en métal**.',
        'Verser du **vinaigre** ou un détartrant sur le calcaire.',
        'Percer la façade pour un **crochet provisoire**.',
        'Pousser les dépôts vers le **balcon inférieur**.',
        'Repeindre une **tache** sans avoir traité sa cause.',
      ],
      note: 'Un oiseau peut en cacher un autre, et un bruit aussi. Pour des pas entendus au-dessus d’un plafond mouluré, reportez-vous à [notre guide des bruits de plafond](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'Le prix d’un dépigeonnage dans le 16e reflète trois choses : la longueur du balcon ou de la corniche, la délicatesse du nettoyage sur la pierre et le moyen d’accès. Un balcon ordinaire garde le tarif de base.',
    garantie: {
      titre: 'Un an de garantie après le dépigeonnage, et une façade à relire deux fois l’an',
      paras: [
        'Une pierre propre est un excellent mouchard : la moindre trace nouvelle s’y voit. Si une coulure réapparaît sous un tronçon équipé, un oiseau a trouvé où se tenir. Transmettez-nous l’image. Pendant les **douze mois** de garantie, nous retendons, complétons ou déplaçons la protection.',
        'Choisissez deux dates faciles à retenir, le changement d’heure par exemple. Regardez le balcon depuis le trottoir opposé, puis depuis la fenêtre. Le fil est-il droit, l’évacuation dégagée, le dessous de la corniche uni ? Si tout est en ordre, refermez la croisée jusqu’à la saison suivante.',
      ],
    },
    pros: {
      titre: 'Hôtels, ambassades, commerces du 16e : protéger l’image et la pierre',
      intro: 'Une façade parle avant l’accueil. Pour un établissement recevant du public, une marquise tachée ou un perron glissant pèsent sur la première impression.',
      items: [
        { t: 'Hôtels et maisons de réception', x: 'Marquise, perron et balcons de façade sont traités avant l’arrivée des hôtes. Voir aussi nos [solutions pour les professionnels](/professionnels).' },
        { t: 'Ambassades et sièges sociaux', x: 'Accès préparé, interlocuteur unique, passages réduits : le protocole de sécurité du site s’impose à notre planning.' },
        { t: 'Musées et lieux d’exposition', x: 'Bas-reliefs et colonnades réclament une approche validée par les responsables du bâtiment. Aucune fixation n’est décidée sur place.' },
        { t: 'Boutiques de Passy et d’Auteuil', x: 'Enseignes, stores, dessus de vitrine : un passage matinal avant l’ouverture, et des bacs fermés pour ne pas nourrir les visiteurs du soir.' },
      ],
    },
    prevention: {
      titre: 'Après le dépigeonnage : pierre propre et balcon calme dans le 16e',
      items: [
        { t: 'Ouvrir les volets', x: 'Même pour dix minutes. Un volet qui bouge, une silhouette derrière la vitre, et le balcon perd sa réputation d’endroit désert.' },
        { t: 'Rincer sans attendre', x: 'Une éponge mouillée sur une fiente du matin évite l’auréole du mois suivant. C’est le geste le plus rentable de cette page.' },
        { t: 'Choisir des bacs pleins', x: 'Des buis serrés, des vivaces denses : une plante qui couvre toute la terre ne laisse aucune place à une ponte.' },
        { t: 'Profiter des travaux', x: 'Ravalement, peinture des ferronneries, réfection du zinc : c’est le bon moment pour ajouter une protection, puisque l’accès est déjà là.' },
        { t: 'Dire non aux miettes', x: 'Le pain offert depuis un balcon retombe en taches sur celui d’en dessous. Il peut aussi intéresser [les rats du quartier](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Paris 16e (75016, 75116) : ce qui justifie un appel immédiat',
      paras: [
        'Un morceau de pierre fragilisée qui menace le trottoir relève des pompiers et du syndic, avant nous. Pour le reste, parlons d’**urgence** quand l’eau d’un balcon bouché entre dans l’appartement, quand un perron devient une patinoire, quand un oiseau se débat dans une cour vitrée ou quand une réception se tient le lendemain sous une marquise souillée.',
        'Appelez le **07 68 07 72 19** à l’heure qui vous arrange, dimanche compris, au tarif habituel. Dites où, à quel étage, et si un nid est visible. L’animal blessé, lui, a besoin d’un centre de sauvegarde de la faune ; nous vous conseillons de ne pas le nourrir en attendant.',
      ],
    },
    mairieNote: 'La **mairie du 16e** renseigne sur l’espace public, des jardins du Trocadéro au bois de Boulogne. Une façade, un balcon filant ou une voie privée relèvent de leurs **propriétaires** ; adressez-vous au **syndic** pour tout ce qui se voit de la rue.',
  },
}

export default fiche
