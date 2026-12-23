// Chenilles processionnaires à Vigneux-sur-Seine : refonte des pages chenilles par ville (23/12/2026).
// Faits sur la ville : geo.api.gouv.fr (91270 : 31 466 habitants, 8,97 km², 3 507 hab/km²), Insee RP 2023 (dossier complet 91657),
// dossier maquettes/outils/derat-blocs/dossiers/vigneux-sur-seine.txt (extrait Wikipédia : triangle de 877 hectares, versant est de la
// vallée, plateau de Sénart au sud, quatre kilomètres de berges, ru d’Oly à l’est, lac du château de Fraye, lac Montalbot, étangs de la
// Pierre à Mousseau, île de loisirs du Port-aux-Cerises, Croix-Blanche, Castors, Prairie de l’Oly, Bergeries, Port Premier, Clos de la
// Régale, Bois des Vallées, prairie du Poste des Friches, boulevard Henri-Barbusse, occupation des sols 2017), OpenStreetMap via la fiche
// (parc du Gros Buisson, parc des Rives de l’Oly), IGN BD Forêt V2 (0 ha), photos (cèdre du Gros-Buisson, rives du lac Montalbot, coupe de
// bois en forêt de Sénart, tours de la Croix-Blanche, sentier du port).
// Écartés : essences de la forêt de Sénart (absentes du dossier), école nationale de police, équipements sportifs nommés, altitudes,
// habitants des quartiers prioritaires (chiffre manquant dans l’extrait). Commune limitrophe avec page chenilles : Athis-Mons.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('91657', 'Vigneux-sur-Seine')
const WIKI_VIGNEUX = wiki('Vigneux-sur-Seine', 'situation, hydrographie, quartiers, occupation des sols')
const INSEE_VIGNEUX = { label: 'Insee, dossier complet, Vigneux-sur-Seine (91657) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91657' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'D’un côté la forêt de Sénart, de l’autre la Seine et ses anciennes sablières devenues lacs, et entre les deux des rues de pavillons où un arbre a parfois l’âge de la maison. À Vigneux-sur-Seine, une boule de soie dans un cèdre ou un tapis de chenilles sur un chêne se traite sans insecticide : nous retirons les nids, les détruisons et barrons la route aux processions.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Vigneux-sur-Seine (91270) : du bois de Sénart aux lacs',
    paras: [
      'Sur un plan, Vigneux ressemble à un triangle : la base suit **quatre kilomètres de berges** de la Seine, la pointe s’enfonce au sud-est dans la **forêt de Sénart**. Cette description vient de Wikipédia, qui ajoute un détail précieux pour notre métier : en 2017, **38,87 %** de la commune était encore occupée par des terres agricoles, des bois et des milieux non bâtis. Une ville de **31 466 habitants** (Insee) dont plus du tiers n’est pas construit possède forcément de longues bordures, là où le jardin s’arrête et où les arbres commencent.',
      'Or les bordures comptent. Le ministère de l’Agriculture observe que la processionnaire du pin se concentre sur les **lisières** et les **arbres isolés**, parce que la femelle vole vers une silhouette sombre découpée sur un fond clair. La BD Forêt de l’IGN ne recense pas de forêt de pins à Vigneux-sur-Seine : le conifère à surveiller est donc celui qui pousse seul, dans un jardin, au pied d’un immeuble ou sur une pelouse de parc. Pour l’espèce du chêne, c’est la présence de l’arbre qui décide, puisqu’elle ne mange rien d’autre.',
      'Installée à **Saint-Maurice**, dans le Val-de-Marne, notre **société de lutte contre les chenilles processionnaires** se rend à Vigneux tous les jours de la semaine, soirées et week-ends compris. Un nid à portée de main se retire à partir de **89 € TTC** ; les hauteurs ont leur propre tarif, expliqué plus bas. Le traitement est mécanique, du premier geste au dernier. La démarche générale figure sur la page du [service chenilles processionnaires](/services/chenilles-processionnaires). Et si l’arbre abrite plutôt une boule de papier gris, il s’agit d’autre chose : voyez les [nids de frelons à Vigneux-sur-Seine](/destruction-nid-frelon/vigneux-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '5 431', texte: 'maisons à Vigneux-sur-Seine en 2023, soit 42,6 % des logements (Insee). L’Insee compte des logements, pas des arbres, mais dans une maison c’est l’occupant qui doit penser à lever les yeux : aucun gardien ne le fera pour lui.', source: INSEE_VIGNEUX },
    { valeur: '18,9 ans', texte: 'l’ancienneté moyenne des propriétaires vigneusiens dans leur logement (Insee, 2023). En près de vingt ans, un conifère planté à hauteur d’enfant peut dépasser l’échelle du garage : la méthode de traitement change avec lui.', source: INSEE_VIGNEUX },
    { valeur: '0 ha', texte: 'de forêt de pins recensée sur la commune par la BD Forêt de l’IGN. Le bois de Sénart n’est donc pas une pinède : les nids blancs se cherchent sur les conifères plantés en ville.', source: IGN_BDFORET },
    { valeur: '150 à 220', texte: 'œufs dans une seule ponte de processionnaire du pin, d’après Wikipédia. Une femelle posée en juillet sur un cèdre de pelouse suffit à fonder la colonie que l’on découvrira en décembre.', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'Cinq paysages d’arbres à Vigneux-sur-Seine, et la façon d’y repérer les chenilles processionnaires',
    intro: 'Un parc à grand cèdre, une sablière inondée, un chemin forestier, des tours au-dessus du feuillage, un sentier de port : la ville ne se surveille pas partout de la même manière. Aucun de ces lieux n’est désigné ici comme infesté ; nous disons seulement ce qu’il faut y regarder, et à qui en parler.',
    zones: [
      {
        nom: 'Le parc du Gros-Buisson et son cèdre bleu',
        texte: 'Autour du **château des Acacias**, qui accueille l’école municipale d’arts plastiques, le parc du **Gros-Buisson** montre un arbre remarquable : un cèdre bleu aux branches presque posées sur la pelouse. L’ARS Île-de-France cite les cèdres parmi les hôtes occasionnels de la processionnaire du pin ; le ministère de l’Agriculture les place au dernier rang de ses préférences. Un cèdre n’est donc pas suspect par principe. Il mérite simplement un regard en hiver, au bout des rameaux tournés vers le sud. Les maisons voisines qui en possèdent un feront le même contrôle, avec un avantage : elles voient l’arbre chaque matin.',
        photo: photoVille('vigneux-sur-seine', 'cedre-gros-buisson.jpg', 'Grand cèdre bleu au feuillage argenté et aux branches basses sur une pelouse du parc du Gros-Buisson, à Vigneux-sur-Seine', 'Le **cèdre bleu du Gros-Buisson** : sur ce feuillage argenté, une boule de soie se confond avec la lumière, d’où l’intérêt de regarder l’arbre sous plusieurs angles.', 'Florent Pécassou', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Cèdre_bleu_du_parc_du_Gros_Buisson_(Vigneux-sur-Seine).JPG'),
      },
      {
        nom: 'Le lac Montalbot et ses rives dégagées',
        texte: 'Ancienne **sablière** noyée puis reliée à la Seine, le lac **Montalbot** offre ce que la ville serrée n’a pas : de l’espace autour de chaque arbre. Une cime seule devant un grand ciel, voilà le repère que suit la femelle de la processionnaire du pin, à condition que cette cime soit celle d’un conifère. Pour les feuillus de la rive, une seule question : est-ce un chêne ? Si oui, on inspecte l’écorce d’avril à juillet. Sinon, on peut poser la couverture. Le quartier vit aussi avec la zone d’activités de la **Fosse Montalbot**, où l’entretien des arbres revient à chaque entreprise ou à son gestionnaire.',
        photo: photoVille('vigneux-sur-seine', 'montalbot-rives.jpg', 'Un arbre isolé au bord du lac Montalbot à Vigneux-sur-Seine', 'Un **arbre seul au bord du lac Montalbot** : avant de s’installer à son pied, on identifie l’essence, puis on regarde le tronc.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rives_lac_Montalbot,_Vigneux-sur-Seine.jpg'),
      },
      {
        nom: 'La lisière de Sénart et ses programmes récents',
        texte: 'Wikipédia raconte que des immeubles sont sortis de terre en bordure de forêt, sur des parcelles longtemps en friche : la **prairie du Poste des Friches**, le **Bois des Vallées**, le **Clos de la Régale**. Y habiter, c’est avoir la forêt pour voisine, avec les règles qui vont avec. Sur un chemin, restez au milieu et tenez le chien près de vous au printemps. Chez vous, notez les arbres de la résidence, pas ceux du bois : ce sont les premiers que vous pouvez faire traiter. Notre dossier ne donne pas la liste des essences de Sénart ; seule une photo nous dira si l’arbre en cause est un chêne.',
        photo: photoVille('vigneux-sur-seine', 'senart-bois-coupe.jpg', 'Piles de rondins au bord d’un chemin forestier sous des arbres nus, en forêt de Sénart à Vigneux-sur-Seine', 'Des **rondins empilés en forêt de Sénart** : ne laissez ni chien ni enfant grimper sur du bois dont l’écorce porte de la soie, même sèche.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Forêt_de_Sénart,_Vigneux-sur-Seine.jpg'),
      },
      {
        nom: 'La Croix-Blanche, les Castors et l’Oly',
        texte: 'Au centre, les tours de la **Croix-Blanche** ont longtemps dominé l’horizon pavillonnaire ; elles sont en partie démolies, en partie réhabilitées. Plus à l’est, la **Prairie de l’Oly** déborde sur Montgeron. Dans ces ensembles, un locataire voit l’arbre d’en haut, position idéale pour découvrir une boule blanche que personne n’aperçoit depuis l’allée. L’Insee dénombre **4 108 logements HLM** loués vides à Vigneux : quand l’arbre pousse sur la pelouse de l’immeuble, le bon destinataire du signalement est le bailleur ou son gardien, avec une photo et le numéro du bâtiment.',
        photo: photoVille('vigneux-sur-seine', 'croix-blanche-tours.jpg', 'Les tours de la Croix-Blanche en réhabilitation au-dessus des arbres à Vigneux-sur-Seine', 'Les **tours de la Croix-Blanche** au-dessus du feuillage : depuis un étage élevé, on voit le sommet des arbres mieux que quiconque.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Remodelage_de_la_tour_27,_Croix_Blanche_ou_Concorde,_Vigneux-sur-Seine.jpg'),
      },
      {
        nom: 'Le Port Premier, la gare et le bord de Seine',
        texte: 'Des péniches habitées, des immeubles neufs, l’**île de loisirs du Port-aux-Cerises** à côté : le quartier du **Port Premier** tourne le dos à la forêt et regarde l’eau. Un sentier de sable relie le port à la gare entre les saules et les haies. Ni le saule ni le laurier n’hébergent de processionnaires, ce qui simplifie la promenade. Derrière la voie ferrée, les lieux-dits de **Courcel**, du **Petit Noisy** et de la **Saussaie** longent le fleuve ; dans ces propriétés, nous regardons s’il existe un pin, un cèdre ou un chêne avant de parler de traitement.',
        photo: photoVille('vigneux-sur-seine', 'chemin-port-haies.jpg', 'Sentier de sable bordé de poteaux de bois, de saules et d’une haie de laurier, le long du port de Vigneux-sur-Seine', 'Le **sentier du port**, entre saules et laurier : ces deux plantes ne nourrissent pas les processionnaires, une file au sol viendrait d’un pin voisin.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chemin_le_long_du_port_de_Vigneux_parcours_de_l%27%C3%8Ele-aux-loisirs_%C3%A0_la_gare.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle chenille processionnaire avez-vous vue à Vigneux-sur-Seine ? Quatre photos pour trancher',
    intro: 'Deux espèces, deux arbres, deux saisons. La question utile n’est pas « quelle est cette chenille ? » mais « quel est cet arbre ? ». Aiguilles et boules au bout des branches : espèce du pin. Feuilles découpées et soie collée au tronc : espèce du chêne. Pour toute autre bestiole, la page [identifier un nuisible](/identifier-nuisible) prend le relais.',
    items: [
      {
        nom: 'La file indienne sortie d’un pin',
        texte: 'C’est la scène que tout le monde connaît : des chenilles brunes tachées de roux, accrochées les unes aux autres, longues de 40 mm au plus (dépliant de l’ARS Île-de-France). Elles ne cherchent pas à manger, elles cherchent où s’enterrer. Entre février et avril, d’après l’ARS d’Auvergne-Rhône-Alpes, elles descendent de l’arbre pour gagner la terre. Le bon réflexe tient en deux gestes : reculer, puis photographier l’arbre d’où part la colonne.',
        photo: { ...PH_PROCESSION, legende: 'La **procession du pin** : dans une rue pavillonnaire de Vigneux, suivez-la du regard à rebours, elle vous mène à l’arbre à traiter.' },
      },
      {
        nom: 'La bourse blanche des mois froids',
        texte: 'Dès les premiers froids, la colonie s’enferme dans un nid épais, orienté vers le soleil. On le voit de loin, à l’extrémité d’une branche, sur un pin noir, un pin sylvestre, un pin maritime et, plus rarement, un cèdre. C’est le moment le plus favorable au traitement : toutes les chenilles se trouvent au même endroit. Attention aux nids gris et déchirés des années passées : l’ARS Île-de-France rappelle que leurs poils restent irritants plusieurs années.',
        photo: { ...PH_NID_PIN, legende: 'Un **nid d’hiver** en bout de branche : à Vigneux, cherchez-le sur les conifères isolés de jardin, face au sud, une fois les feuillus dégarnis.' },
      },
      {
        nom: 'La colonie du chêne, collée à son arbre',
        texte: 'Ici, pas de boule suspendue. La soie forme une plaque contre le tronc ou sous une grosse branche, couleur d’écorce, et des centaines de chenilles peuvent y vivre ensemble (Wikipédia). Elles sont plutôt grises ou jaunâtres, avec une ligne foncée sur le dos. On passe à côté sans les voir, sauf si l’on a l’habitude de regarder à hauteur de visage. Notre article sur la [processionnaire du chêne](/blog/chenille-processionnaire-du-chene) détaille son année complète.',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne sur leur nid** : pour une maison proche de la forêt, c’est l’écorce des chênes du jardin qu’il faut examiner dès avril.' },
      },
      {
        nom: 'Le défilé vertical sur l’écorce',
        texte: 'Ces chenilles se déplacent aussi en rangs, mais elles montent et descendent le long du bois, sans chercher la terre. La Ville de Paris situe leurs premières processions entre mai et la mi-juillet et les juge rares au sol. Le vrai sujet, c’est l’air : les poils microscopiques peuvent parcourir plusieurs dizaines à centaines de mètres, selon Wikipédia. Une table de jardin sous le vent d’un chêne colonisé se déplace, elle, en deux minutes.',
        photo: { ...PH_CHENE_TRONC, legende: 'Un **défilé de chenilles du chêne** sur un tronc : sur un chemin de Sénart, on passe au large et l’on ne s’adosse pas à l’arbre.' },
      },
    ],
  },
  local: {
    titre: 'Entre lac, forêt et jardin : une année avec les chenilles processionnaires à Vigneux-sur-Seine',
    paras: [
      'En **janvier**, les nids sont visibles et pleins : l’ARS Île-de-France ouvre alors sa période de vigilance sous les pins, qui court jusqu’en mai. C’est aussi la saison où les jardins vigneusiens servent le moins, donc la plus simple pour un traitement qui ne dérange personne. Une fois les processions parties, il est trop tard pour ce nid-là, et la terre où les chenilles se sont enfouies garde des poils : ne la retournez pas à la main.',
      '**Avril** ajoute les chênes au programme, jusqu’en juillet. La ville est alors dehors : pique-niques près des lacs, allers-retours vers l’île de loisirs, balades en lisière. Trois habitudes suffisent. On regarde le tronc avant de s’y appuyer. On évite de se frotter les yeux en marchant. On garde des manches longues sous les arbres. Si vous apercevez de la soie sur un arbre public, une photo et un repère (nom de l’allée, banc, entrée) envoyés à la mairie valent mieux qu’un appel sans adresse.',
      'Pour le **chien**, la forêt est un terrain de jeu et la procession un objet fascinant. Il la renifle, la lèche, et la langue gonfle. L’ARS Île-de-France parle d’atteintes graves pouvant mener à la nécrose. Mettez des gants, ne frottez pas la gueule, partez chez le vétérinaire tout de suite. Deux centres antipoison vétérinaires répondent aussi au téléphone, 04 78 87 10 40 et 02 40 68 77 40, chaque jour de 8 h 30 à minuit, d’après le même dépliant.',
      'En **été**, on ne voit plus rien, et c’est trompeur. Les papillons du pin volent de fin juin à mi-août et une femelle peut franchir quelques kilomètres : ni la Seine, ni la voie ferrée ne l’arrêtent. Les pièges à phéromones se posent à ce moment-là. En **novembre**, les colonies nées de ces pontes bâtissent leur abri. Puis le cycle recommence, plus ou moins fort selon les années : le ministère de l’Agriculture décrit des pics d’un à trois ans, entrecoupés de cinq à huit années calmes.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Vigneux-sur-Seine (91270) : quatre étapes, de la photo à la garantie',
    etapes: [
      { t: 'Vous photographiez, nous chiffrons', x: 'Une vue de l’arbre entier avec un repère de taille (une voiture, une porte de garage), une vue rapprochée du nid prise au zoom : cela nous permet de reconnaître l’espèce et d’estimer la hauteur. Vous recevez un prix avant tout déplacement : **89 € TTC** au départ pour un nid accessible, **149 € TTC** quand la perche télescopique est nécessaire, devis gratuit pour un grand arbre ou une résidence.' },
      { t: 'Nous préparons la zone', x: 'Sur place, nous vérifions l’accès, le sol, les branches et ce qui se trouve dessous. Les occupants rentrent, les fenêtres côté arbre se ferment, le chien reste à l’intérieur. Le technicien enfile combinaison, gants, masque et lunettes avant d’approcher.' },
      { t: 'Nous retirons et détruisons', x: 'Le nid est détaché entier, à la main ou à la perche, puis détruit de façon à ne pas disperser les poils. Pour le pin, ce **traitement** se fait de préférence en hiver ; pour le chêne, au printemps et en été. Si une colonie reste hors d’atteinte, un collier **écopiège** sur le tronc attend la descente.' },
      { t: 'Nous préparons la saison d’après', x: 'Dates à retenir, place d’un **nichoir à mésanges**, pièges à phéromones pour l’été, essence à éviter près de la terrasse : ces conseils sont compris. Le traitement est garanti **un an**, et un syndic ou un bailleur reçoit une attestation d’intervention.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Vigneux-sur-Seine (91270) : cinq situations types',
    cas: [
      { t: 'Le cèdre planté par les premiers propriétaires', x: 'Situation type d’un pavillon ancien : l’arbre dépasse le toit et deux nids se balancent au sud. S’ils se prennent à la perche, le retrait se fait sans nacelle, comme nous l’avons fait sur des cèdres à Versailles. S’ils sont trop hauts ou trop loin du tronc, nous proposons un devis avec nacelle ou un écopiège, selon l’accès.' },
      { t: 'La file qui traverse l’allée du garage', x: 'On est en mars, les chenilles passent entre le portail et la voiture. On ne roule pas dessus, on ne balaie pas, on attend à distance. Nous venons retirer ce qui peut l’être, puis nous cherchons l’arbre de départ. S’il est chez le voisin, une photo et une discussion règlent mieux l’affaire qu’un seau d’eau.' },
      { t: 'Le chêne au fond d’un jardin côté forêt', x: 'En juin, une plaque brune apparaît à deux mètres du sol, près de la balançoire. La balançoire est mise hors service, le linge rentre. Après l’**élimination des nids** en tenue complète, nous indiquons les endroits à éviter, car des poils peuvent rester sur l’écorce et au pied de l’arbre.' },
      { t: 'La pelouse d’une résidence gérée par un bailleur', x: 'Un locataire du sixième étage signale une boule blanche. Le gardien transmet, le gestionnaire nous envoie l’image et le nom de l’allée. Le devis porte sur l’ensemble des arbres atteints, pour ne se déplacer qu’une fois, et l’attestation rejoint le dossier de la résidence.' },
      { t: 'L’arbre de quai devant une péniche', x: 'L’occupant d’un bateau-logement remarque de la soie au-dessus de sa passerelle. Première question : à qui appartient l’arbre ? Sur le domaine public, c’est la mairie ou le gestionnaire du port qui décide du traitement. Sur une parcelle privée, notre exterminateur peut intervenir avec l’accord du propriétaire.' },
    ],
  },
  quiPaie: {
    titre: 'Un nid de chenilles processionnaires à Vigneux-sur-Seine : à qui revient l’arbre, à qui revient la facture ?',
    paras: [
      'Tout part de la clôture. Le pin est dans votre jardin : vous choisissez l’entreprise et vous réglez. À Vigneux, **47,8 %** des ménages sont propriétaires de leur logement (Insee, 2023) et n’ont donc personne d’autre à solliciter. L’ARS Île-de-France conseille, pour les arbres privés, de passer par une **entreprise spécialisée** ou un professionnel qualifié. Votre voisin a l’arbre et vous les poils ? Commencez par lui montrer la photo ; si rien ne bouge, un courrier daté garde une trace, et un **conciliateur de justice** peut aider.',
      'Vous louez une maison avec jardin ? Relisez le bail, prévenez le propriétaire par écrit, joignez les images, et demandez qui commande. En cas de désaccord sur la prise en charge du traitement, l’**ADIL** peut vous renseigner. En copropriété, les arbres des espaces communs passent par le syndic ; dans le parc social, par le bailleur. Dans tous les cas, n’engagez pas de travaux sur un arbre qui n’est pas à vous : un accord écrit protège tout le monde.',
      'Côté puissance publique, les deux espèces figurent depuis le décret du **25 avril 2022** (n° 2022-686) sur la liste de celles dont la prolifération nuit à la santé humaine. Le préfet peut fixer des mesures par arrêté ; le **maire** veille à leur application sur sa commune, et les arbres publics sont confiés à des agents formés et équipés. L’ARS précise le but : réduire le risque pour les personnes, pas faire disparaître des espèces indigènes. Pour savoir si un texte local s’applique à Vigneux, le mieux est de poser la question en mairie.',
    ],
  },
  faq: [
    { q: 'Le cèdre bleu du Gros-Buisson peut-il avoir des processionnaires ?', a: 'Oui, un cèdre peut en porter, mais ce n’est pas l’arbre favori de l’espèce : le ministère de l’Agriculture classe les cèdres après tous les pins. Cela ne signifie pas que celui du parc est touché. Si vous y voyez une boule de soie, prévenez la mairie.' },
    { q: 'Les tilleuls du quai, au bord du lac Frayé, présentent-ils un risque ?', a: 'Non, pas pour les processionnaires : l’une vit sur les pins et parfois les cèdres, l’autre uniquement sur les chênes. Des toiles ou des chenilles sur un tilleul appartiennent à une autre espèce. Une photo permet de vérifier, sans toucher.' },
    { q: 'J’habite en lisière de Sénart : dois-je traiter mes arbres par précaution ?', a: 'Non, un arbre sans nid n’appelle aucun traitement. En revanche, un conifère isolé en bordure mérite un collier avant février s’il a déjà été colonisé, et un coup d’œil en décembre dans tous les cas. Pour un chêne, regardez l’écorce à partir d’avril.' },
    { q: 'Peut-on pique-niquer au lac Montalbot au printemps ?', a: 'Oui, en choisissant sa place. Évitez le dessous des pins entre janvier et mai et celui des chênes entre avril et juillet, comme le recommande l’ARS Île-de-France. De l’herbe dégagée, un regard sur les troncs voisins, et la nappe peut se dérouler.' },
    { q: 'Je vis sur une péniche au Port Premier : les chenilles peuvent-elles monter à bord ?', a: 'C’est peu probable : celles du pin cherchent de la terre meuble pour s’enfouir, pas un pont de bateau. Les poils, eux, voyagent avec le vent. Si un arbre du quai porte un nid, fermez les hublots de ce côté et signalez-le au gestionnaire du port ou à la mairie.' },
    { q: 'Je suis au huitième étage à la Croix-Blanche et je vois une boule blanche dans un arbre : que faire ?', a: 'Prenez-la en photo au zoom et envoyez l’image à votre bailleur ou à votre gardien, avec l’adresse du bâtiment. Votre point de vue est utile : depuis le sol, le sommet reste caché. Ne descendez pas chercher le nid s’il tombe.' },
    { q: 'Combien coûte le retrait d’un nid à Vigneux-sur-Seine ?', a: 'Le premier prix est de **89 € TTC**, pour un nid accessible, retrait et destruction compris. Il passe à **149 € TTC** lorsque la perche télescopique est nécessaire. Pour un très grand arbre, plusieurs sujets ou une copropriété, nous établissons un devis gratuit ([voir la grille complète](/tarifs/chenilles-processionnaires)).' },
    { q: 'Le ru d’Oly et les étangs attirent-ils les chenilles du pin ?', a: 'Non, l’eau ne joue aucun rôle dans le choix de l’arbre. La femelle repère un conifère bien visible. Un pin planté au bord d’un étang peut l’intéresser parce qu’il est dégagé, pas parce qu’il a les pieds au frais.' },
    { q: 'Mon chien s’est approché d’une file en forêt : quels signes surveiller ?', a: 'Surveillez une salivation abondante, une langue ou des babines qui gonflent, une gêne pour respirer. Un seul de ces signes suffit pour partir chez le vétérinaire : c’est une **urgence**. Manipulez l’animal avec des gants et ne frottez pas, cela aggrave les lésions.' },
    { q: 'Le bois de chauffage acheté ou coupé près de chez moi peut-il porter des poils ?', a: 'Oui, si des plaques de soie sont restées sur l’écorce d’un chêne : un nid vide garde ses poils pendant des années, selon l’ARS Île-de-France. Écartez ces bûches sans les brosser et faites-nous parvenir une photo avant de les rentrer.' },
    { q: 'Puis-je laisser mes enfants jouer dehors après le traitement ?', a: 'Oui, une fois la zone indiquée par le technicien laissée de côté. Des poils peuvent subsister au pied de l’arbre, surtout si une procession s’y est enterrée. Installez les jeux ailleurs pour la saison, lavez les mains au retour et rincez les jouets restés dessous.' },
    { q: 'Mon pin a perdu presque toutes ses aiguilles : est-il condamné ?', a: 'Non. D’après le Département de la santé des forêts, une défoliation, même totale, ne tue pas l’arbre. Ce qui presse, c’est la protection des personnes et des animaux. Nous retirons les nids et discutons ensuite d’un programme sur plusieurs hivers.' },
    { q: 'Le jardin de la maison que j’achète à Vigneux compte un pin : que demander ?', a: 'Demandez au vendeur si des nids ont déjà été retirés, et visitez de préférence quand les boules sont visibles, de décembre à février. Regardez aussi au pied du tronc : un vieux collier est un bon indice. L’état des arbres se discute avant la signature.' },
    { q: 'Quand cesse le risque dans l’année ?', a: 'Le risque baisse après juillet, mais il ne tombe pas à zéro : l’ARS demande de rester vigilant de janvier à juillet, et les poils laissés par les nids, les cocons ou le sol durent bien plus longtemps. À l’automne, on regarde surtout les conifères.' },
    { q: 'Faut-il appeler les secours après une piqûre de poils ?', a: 'Oui si la personne respire mal ou fait une réaction allergique grave : composez le **15** ou le **112**. Pour des plaques, des démangeaisons ou un œil rouge, consultez un médecin ou appelez le centre antipoison au **01 40 05 48 48**.' },
    { q: 'Comment laver des vêtements portés sous un arbre infesté ?', a: 'Mettez-les directement en machine, au-dessus de 60 °C, comme le conseille l’ARS d’Auvergne-Rhône-Alpes. Ne les secouez pas sur le balcon. Prenez ensuite une douche en rinçant bien les cheveux ; un ruban adhésif aide à retirer les poils restés sur la peau.' },
    { q: 'Est-ce que l’écopiège suffit, sans retirer les nids ?', a: 'Il peut suffire quand les nids sont inaccessibles : il capte les chenilles du pin à la descente. Mais il ne protège pas des poils portés par le vent avant ce moment. Dès qu’un nid se prend à la main ou à la perche, nous préférons le retirer.' },
    { q: 'Un nichoir à mésanges dans un jardin de Vigneux sert-il à quelque chose ?', a: 'Oui, en complément. La Ville de Paris indique qu’une mésange peut manger jusqu’à 500 chenilles par jour. Installez-le à l’automne, loin des chats. Il ne remplace pas l’échenillage d’un arbre déjà colonisé, surtout près d’une aire de jeux.' },
    { q: 'Allez-vous aussi à Athis-Mons, Montgeron ou Draveil ?', a: 'Oui, nous couvrons les communes autour de Vigneux. En face, sur l’autre rive de la Seine, voyez les [chenilles processionnaires à Athis-Mons](/chenilles-processionnaires/athis-mons). Montgeron commence au ru d’Oly, Draveil au sud dans la forêt, Villeneuve-Saint-Georges au nord-est : même équipe, mêmes prix de départ.' },
    { q: 'Que faire un dimanche si une procession bloque l’entrée de la maison ?', a: 'Sortez par un autre côté, gardez enfants et animaux à l’intérieur, puis écrivez-nous sur WhatsApp ou appelez le 07 68 07 72 19 : nous travaillons 7j/7. Précisez qu’il s’agit d’une **urgence** et joignez une image. Le prix vous est communiqué avant le départ du technicien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_VIGNEUX,
    WIKI_VIGNEUX,
    IGN_BDFORET,
    ARS_IDF,
    ARS_IDF_DEPLIANT,
    DSF_PIN,
    WIKI_PIN,
    WIKI_CHENE,
    SANTE_FR,
    ARS_ARA,
    PARIS_CHENILLES,
    SENAT_DECRET,
  ],
  blocs: {
    essentiel: {
      titre: 'L’essentiel sur les chenilles processionnaires à Vigneux-sur-Seine (91270)',
      points: [
        '**Où regarder** : conifères isolés des jardins et des résidences, cèdres compris, et écorce des chênes côté forêt.',
        '**Quand** : boules blanches de décembre à février, plaques de soie sur les chênes d’avril à juillet.',
        '**Aucune pinède** à Vigneux dans l’inventaire de l’IGN, mais des lisières et des arbres seuls.',
        '**Combien** : dès 89 € TTC pour un nid accessible, 149 € TTC à la perche, sur devis au-delà.',
        '**Comment** : retrait et destruction des nids, écopièges, pièges à phéromones, sans insecticide.',
        '**Qui commande** : le propriétaire de l’arbre ; pour un parc ou une rue, la commune.',
        '**Après** : traitement garanti un an, conseils pour la saison suivante, attestation pour les gestionnaires.',
      ],
    },
    barometre: 'Chaque durée, chaque taille et chaque numéro cités ici renvoient à un organisme public ou à Wikipédia, dont les liens sont regroupés après les questions. Pour comprendre l’enchaînement des stades, lisez [le cycle des processionnaires et leurs dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Vous voulez voir la perche à l’œuvre ? Notre vidéo a été tournée à Versailles : des nids y sont retirés d’un pin, puis de cèdres, depuis le sol. Un cas parlant pour les jardins de Vigneux qui possèdent ce type d’arbre.',
    methodes: {
      titre: 'Cinq moyens d’agir contre les chenilles processionnaires dans un jardin de Vigneux-sur-Seine',
      intro: 'On ne traite pas un cèdre de pelouse comme un chêne de lisière. Voici ce que nous utilisons, à quel moment, et ce que nous laissons de côté.',
      items: [
        { t: 'L’échenillage', x: 'C’est le geste de base : détacher le nid, le détruire, protéger tout ce qui se trouve autour. Il est le plus efficace tant que les chenilles sont dedans, donc avant les processions. L’année du conifère est racontée dans notre article sur la [processionnaire du pin](/blog/chenille-processionnaire-du-pin).' },
        { t: 'Le collier écopiège', x: 'Posé autour du tronc, il conduit les chenilles vers un sac au lieu de les laisser gagner la pelouse. Il se place avant la descente. Il ne sert à rien sur un chêne, puisque l’espèce du chêne ne va pas s’enterrer.' },
        { t: 'Le piège à phéromones', x: 'L’été, il attire les papillons mâles et diminue les accouplements. Dans une rue où plusieurs jardins ont un pin, il gagne à être posé chez chacun la même année.' },
        { t: 'Les prédateurs invités', x: 'Un nichoir pour les mésanges, un gîte pour les chauves-souris qui chassent les papillons : ce sont des renforts, utiles sur la durée, sans effet immédiat sur un nid en place.' },
        { t: 'Ce que nous écartons', x: 'Le Bacillus thuringiensis existe contre les jeunes chenilles, mais nous ne le proposons pas. Quant au jet d’eau et au feu, ils risquent de disperser les poils : ce ne sont pas des traitements.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir notre société de lutte contre les chenilles processionnaires à Vigneux-sur-Seine',
      items: [
        { t: 'Un prix écrit d’abord', x: 'Vous connaissez la somme avant de nous ouvrir le portail, y compris pour un arbre haut.' },
        { t: 'Un avis honnête', x: 'Si votre photo montre une autre chenille ou un arbre sain, nous vous le disons.' },
        { t: 'L’habitude des cèdres', x: 'À Versailles, nous avons retiré à la perche les nids de plusieurs cèdres, vidéo à l’appui.' },
        { t: 'La protection des poumons et des yeux', x: 'Masque et lunettes ne quittent pas le technicien, même pour un nid vide.' },
        { t: 'Des méthodes mécaniques', x: 'Nous retirons, nous piégeons, nous ne pulvérisons pas.' },
        { t: 'Sept jours sur sept', x: 'Le samedi et le dimanche sont des jours de travail, le soir aussi.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Vigneux-sur-Seine : ce qui protège, ce qui aggrave',
      faire: [
        'Fermer les **fenêtres** qui donnent sur l’arbre.',
        'Enfermer le **chien** et le chat, gamelles comprises.',
        'Déplacer la **table de jardin** et rentrer les coussins.',
        'Noter le **chemin** suivi par les chenilles au sol.',
        'Prévenir le **voisin** dont le jardin touche l’arbre.',
      ],
      eviter: [
        'Passer la **tondeuse** ou le souffleur sous l’arbre.',
        'Écraser la file avec les **roues** de la voiture.',
        'Secouer ou scier la **branche** qui porte le nid.',
        'Ramasser une chenille **morte** à mains nues.',
        'Envoyer un **jet d’eau** sur la soie.',
      ],
      note: 'Pour aller plus loin selon le mois de l’année : [traitement et prévention des chenilles processionnaires](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'Deux pavillons voisins à Vigneux peuvent recevoir deux prix de traitement différents : le premier a un petit pin dont le nid se prend depuis l’herbe, le second un cèdre plus haut que la cheminée. La hauteur, le nombre de nids et l’espèce expliquent l’écart. Le devis est gratuit et se fait sur photo.',
    garantie: {
      titre: 'Un an de garantie sur les chenilles processionnaires à Vigneux-sur-Seine : ce que cela veut dire',
      paras: [
        'La garantie porte sur les arbres que nous avons traités, pendant les douze mois qui suivent. Si un nid y réapparaît, vous nous envoyez une photo et nous revenons selon les conditions notées au devis. Gardez ce document : il précise quels arbres sont concernés.',
        'Elle ne promet pas que plus aucun papillon ne survolera Vigneux. Le ministère de l’Agriculture l’écrit : la lutte n’empêche pas une nouvelle pullulation, et les femelles volent sur plusieurs kilomètres. C’est pour cela que nous insistons sur le contrôle de décembre, même après un bon hiver.',
      ],
    },
    pros: {
      titre: 'Copropriétés, bailleurs, entreprises de Vigneux-sur-Seine : organiser le retrait des chenilles processionnaires',
      intro: 'Dès qu’un arbre surplombe un passage collectif, la question n’est plus seulement celle du nid, mais celle de l’information des occupants. Nous convenons d’un horaire de traitement et nous fournissons l’attestation.',
      items: [
        { t: 'Syndics des résidences de lisière', x: 'Un devis pour l’ensemble des arbres communs, avec l’espèce et la hauteur de chacun, à présenter aux copropriétaires avant l’hiver.' },
        { t: 'Bailleurs des grands ensembles', x: 'Retrait des nids sur les pelouses, attestation d’intervention, conseils à afficher dans les halls.' },
        { t: 'Zones d’activités de la Pierre à Mousseau et de la Fosse Montalbot', x: 'Arbres de parking et abords de bureaux, avec un passage prévu en dehors des heures d’arrivée du personnel.' },
        { t: 'Restaurants et commerces du boulevard Henri-Barbusse', x: 'Une terrasse ou une cour plantée se contrôle avant les beaux jours. Un conifère en pot se regarde aussi.' },
      ],
    },
    prevention: {
      titre: 'Garder une longueur d’avance sur les chenilles processionnaires à Vigneux-sur-Seine',
      items: [
        { t: 'Faire l’inventaire une bonne fois', x: 'Listez vos pins, cèdres et chênes, avec une photo de chacun. Les autres arbres du jardin sortent de l’équation.' },
        { t: 'Bloquer un rendez-vous d’hiver', x: 'Un tour de jardin entre Noël et la fin janvier permet de retirer les nids encore pleins.' },
        { t: 'Éloigner les jeux', x: 'Balançoire, trampoline et bac à sable trouvent leur place hors de l’aplomb des pins et des chênes.' },
        { t: 'Parler entre voisins', x: 'Un traitement chez l’un perd de sa portée si le pin d’à côté est oublié. Une rue qui s’organise obtient de meilleurs résultats.' },
        { t: 'Planter autrement', x: 'La Ville de Paris ne plante des pins que là où le public est peu exposé. Dans un petit jardin, choisissez une autre essence.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Vigneux-sur-Seine (91270) : les bons appels, dans l’ordre',
      paras: [
        'D’abord la santé. Une respiration sifflante, un visage qui enfle : **15** ou **112**. Un animal qui bave et dont la langue change de couleur : le vétérinaire, sans attendre de voir si cela passe. Aucune **urgence** de jardin ne passe avant ces deux-là.',
        'Ensuite l’arbre. Une branche cassée par le vent avec son nid, une colonne devant la porte, une plaque de soie au-dessus d’un berceau : téléphonez au **07 68 07 72 19** ou envoyez l’image sur WhatsApp. Un **exterminateur de chenilles processionnaires** vous dit quoi faire en attendant, vous donne le prix, puis vient à Vigneux le plus vite possible.',
      ],
    },
    mairieNote: 'Au bord d’un lac, dans le parc du Gros-Buisson ou le long d’une rue, l’arbre n’est pas à vous : la mairie de Vigneux-sur-Seine est le premier contact pour un nid sur le domaine public. L’ARS Île-de-France rappelle qu’un dispositif national de signalement existe aussi.',
  },
}
export default fiche
