// Fourmis à Athis-Mons (91200), refonte du 23/12/2026. Fil de la page : à chacun son rôle (ouvrières, reine, ailés d’un côté ;
// guetteur, rangeur, voisin, bailleur et technicien de l’autre). La page souris de la ville suit la pente et les étages.
// Faits sur la ville : geo.api (91027 : 36 613 habitants, 8,61 km²), Insee RP 2023 (16 024 logements, 10 960 appartements, 4 737 maisons,
// 9 454 ménages avec famille soit 63,1 %, 8 107 habitants de moins de 15 ans soit 22,1 %, 8 009 ménages locataires soit 54,0 %,
// 2 hôtels et 150 chambres, 35,3 % de résidences principales de 1946 à 1970) et article Wikipédia du dossier derat-blocs.
// Limitrophes avec page fourmis : Villeneuve-le-Roi, Ablon-sur-Seine, Savigny-sur-Orge, Vigneux-sur-Seine (autre rive, sans pont sur
// la commune). Page /fourmis/essonne absente.
// Écartés : bailleur et promoteur nommés, projet de pont, prolongement du tramway, personnes nommées, surface de 8,56 km² (autre source),
// quartier exact de la rue du Chanoine-Laurent, texte alternatif « allée pavée » de escalier-coteau.jpg (allée en enrobé sur la photo).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('91027', 'Athis-Mons')
const INSEE_ATH = { label: 'Insee, dossier complet, Athis-Mons (91027) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91027' }
const WIKI_VILLE = wiki('Athis-Mons', 'fusion de 1817, quartiers, plateau et coteau, Orge et Seine, vignes et céréales, sols, gare de triage, aéroport, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Des ouvrières ouvrent la route, d’autres transportent, la reine pond : une colonie de fourmis tient par l’équipe. Pour la battre, mieux vaut en former une aussi. À Athis-Mons, où près de deux ménages sur trois sont des familles, chacun peut avoir sa tâche : repérer, ranger, prévenir. La nôtre consiste à trouver le nid et à atteindre la reine.',
  societe: {
    titre: 'Société de désinsectisation à Athis-Mons (91200) : contre une colonie organisée, une équipe organisée',
    paras: [
      'Dans une maison, tout le monde voit les fourmis et personne ne sait qui doit agir. L’un passe l’éponge, l’autre sort un aérosol, le troisième ferme le sucrier après le dessert. Ces gestes isolés se contrarient. Un **traitement** réussi demande l’inverse : une personne qui observe, une qui range, une qui nous parle, et un technicien qui pose l’appât au bon endroit.',
      'Athis-Mons sait ce que donne une union : la commune est née en 1817 de deux villages, Athis-sur-Orge et Mons-sur-Orge. Elle compte aujourd’hui **36 613 habitants**, dont **8 107 ont moins de quinze ans**. Le recensement y relève **9 454 ménages avec famille**. Des enfants, un chat, des plannings qui se croisent : notre façon d’intervenir tient compte de cette vie-là, parce qu’un gel essuyé par erreur ne sert plus à rien.',
      'Notre **société de désinsectisation** part de Saint-Maurice et travaille sept jours sur sept, le soir et le week-end aussi. Le devis est gratuit, sur photo ou par téléphone. Nous traitons d’autres indésirables dans la commune : [cafards à Athis-Mons](/cafards/athis-mons), [acariens](/acariens/athis-mons), [puces](/puces/athis-mons), [nids de guêpes](/destruction-nid-guepes/athis-mons) et [chenilles processionnaires](/chenilles-processionnaires/athis-mons).',
    ],
  },
  chiffres: [
    { valeur: '63,1 %', texte: 'des ménages d’Athis-Mons sont des familles, avec ou sans enfant à la maison. À plusieurs, on peut se répartir la surveillance et le rangement au lieu de tout confier au hasard.', source: INSEE_ATH },
    { valeur: '22,1 %', texte: 'des habitants ont moins de quinze ans. Dans un logement où l’on joue par terre, l’emplacement de chaque goutte de gel se choisit avec les parents.', source: INSEE_ATH },
    { valeur: '5 000 à 15 000', texte: 'individus dans une colonie de fourmis noires des jardins, selon la saison. En écraser trente sur le carrelage ne change donc pas le rapport de force.', source: WIKI_LASIUS },
    { valeur: '7 à 15 mm', texte: 'pour une ouvrière charpentière. Un enfant qui a de bons yeux la remarque avant tout le monde, surtout si elle sort d’un cadre de porte.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Athis-Mons : dans chaque quartier, qui fait quoi ?',
    intro: 'Ozonville, le Val d’Athis, Mons et la Plaine basse, le Plateau et la Pyramide, le Noyer-Renard : la ville se partage en cinq grands secteurs. Entre une maison, une copropriété et une résidence, les personnes à mobiliser ne sont pas les mêmes. Les cinq décors ci-dessous servent d’exemples ; aucun n’est désigné comme infesté.',
    zones: [
      {
        nom: 'Le centre-ville et la place de l’hôtel de ville',
        texte: 'Pavés, pelouses, ifs taillés : devant l’ancien château d’Avaucourt, la terre et la pierre se côtoient partout. C’est le décor de la fourmi noire et de la petite fourmi des gazons, qui peuvent vivre là sans gêner quiconque. Dans l’espace public, le bon interlocuteur est la mairie. Le rôle de l’habitant commence à sa porte : regarder le seuil, noter l’heure des passages, ne pas chercher à traiter le trottoir. Si une file entre dans l’immeuble, le syndic prend le relais pour le hall, et nous pour l’appât.',
        photo: photoVille('athis-mons', 'hdv-2024.jpg', 'La grande allée pavée de l’hôtel de ville d’Athis-Mons, ifs taillés en cône, pelouses et façade blanche à toit d’ardoise', 'L’**hôtel de ville** et son allée pavée : dehors, l’affaire regarde la mairie ; passé votre seuil, elle devient la vôtre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Athis-Mons_%28FR91%29_-_2024-04-14_-_1.jpg'),
      },
      {
        nom: 'Le coteau et ses escaliers',
        texte: 'Une allée, quelques marches de béton, un grillage et une bande d’herbe : ce passage du coteau montre combien de lisières se glissent entre deux propriétés. Autour d’un jardin en pente, la colonie peut vivre chez vous, chez le voisin ou dans un talus qui n’est à aucun des deux. Discuter par-dessus la clôture fait gagner du temps. Demandez simplement : voyez-vous la même file, et de quel côté ? La réponse oriente notre recherche avant même que nous sortions la lampe.',
        photo: photoVille('athis-mons', 'escalier-coteau.jpg', 'Allée et escalier de béton montant le coteau à Athis-Mons, pelouse ombragée à gauche, long grillage à droite', 'Un **escalier du coteau** entre pelouse et grillage : quand le terrain se partage, un mot au voisin vaut une demi-enquête.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Montagne_Athis_-_Athis-Mons_(FR91)_-_2024-04-14_-_2.jpg'),
      },
      {
        nom: 'Mons et son lavoir',
        texte: 'Charpente de bois sombre, bassin de pierre, pavés envahis d’herbe : le lavoir rappelle le village de Mons. Une structure de ce type demande un entretien régulier, comme une pergola ou un abri de jardin. Chez vous, confiez à une personne la ronde des bois extérieurs, deux fois par an. Elle touche les poteaux au ras du sol, regarde sous les appuis, cherche de la sciure. La fourmi charpentière ne choisit pas un bois sain et sec : elle s’attaque à celui qui est humide ou déjà abîmé.',
        photo: photoVille('athis-mons', 'lavoir-mons.jpg', 'Le lavoir couvert de Mons à Athis-Mons, auvent de planches brunes sur poteaux, murets de pierre et rue pavée', 'Le **lavoir de Mons** et ses poteaux de bois : dans un jardin, la même attention protège une pergola ou un abri.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_Mons_-_Athis-Mons_(FR91)_-_2024-04-14_-_1.jpg'),
      },
      {
        nom: 'Le Val d’Athis au bord de l’Orge',
        texte: 'Le bras nord de l’Orge traverse la commune sur deux kilomètres et demi avant de rejoindre la Seine. Berges en herbe, haies, fleurs blanches au printemps : des fourmis y ont leur place et n’ont besoin de personne. Dans une maison proche, l’équipe se concentre sur l’étroite bande au pied de la façade. Un occupant taille ce qui touche le mur, un autre dégage le paillage, conformément aux conseils de l’université de Californie. Notre part vient ensuite, si des ouvrières franchissent encore une porte ou une fenêtre.',
        photo: photoVille('athis-mons', 'orge-2024-2.jpg', 'L’Orge à Athis-Mons entre deux rives herbeuses, arbustes, plantes à fleurs blanches et haie taillée au fond', 'L’**Orge** au Val d’Athis : sur la berge, on laisse les fourmis à leur travail ; au pied du mur, on dégage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Orge_-_Athis-Mons_%28FR91%29_-_2024-04-21_-_1.jpg'),
      },
      {
        nom: 'Les pavillons de meulière',
        texte: 'Pignon de meulière, volets bleus, arbres au ras de la clôture : la rue du Chanoine-Laurent garde l’allure des premiers pavillons de banlieue. Athis-Mons compte **4 737 maisons**. Dans l’une d’elles, il n’y a ni gardien ni syndic : la famille tient tous les postes. Commencez par en nommer un, celui de la personne qui observe. Elle suit la file sans la déranger, repère la fente et photographie. Entre deux pierres de meulière, un joint creusé peut servir d’entrée, et il se répare une fois l’appât consommé.',
        photo: photoVille('athis-mons', 'pavillons-chanoine-laurent.jpg', 'Pavillons de meulière à toits de tuiles et volets bleus derrière des arbres, rue du Chanoine-Laurent à Athis-Mons', 'La **rue du Chanoine-Laurent** : dans un pavillon, la famille est à la fois guetteur, syndic et propriétaire des joints.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Chanoine_Laurent_-_Athis-Mons_(FR91)_-_2024-04-14_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis à Athis-Mons, et la bonne personne à prévenir pour chacune',
    intro: 'Selon l’espèce, la solution tient dans votre jardin, dans l’immeuble entier ou chez un menuisier. La reconnaître permet d’appeler la bonne personne dès le premier jour, au lieu de faire le tour des numéros.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '**À prévenir : la famille, puis nous pour le traitement.** Ces ouvrières brun-noir de **3 à 5 mm** viennent du sol, d’une bordure ou du dessous d’une dalle. Leur reine vit une vingtaine d’années ; tant qu’elle pond, les pertes sont remplacées. Chez soi, on range le sucre, on laisse la file intacte, et l’appât part avec les ouvrières. C’est le cas où une bonne répartition des gestes donne les résultats les plus nets.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : autour d’une maison d’Athis-Mons, c’est la famille qui la voit en premier.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**À prévenir : le bailleur ou le syndic, sans attendre.** Minuscule (**1,5 à 2,5 mm**), jaune pâle, elle passe toute l’année dans les bâtiments chauffés : immeubles, résidences, hôpitaux. Aucun foyer ne peut en venir à bout seul si la colonie se tient dans une gaine commune. Le premier qui l’identifie rend service à toute la cage d’escalier, à condition de ne pas vider un aérosol entre-temps.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble chauffé d’Athis-Mons, une alerte écrite au gestionnaire passe avant la bombe.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '**À prévenir : nous, puis la personne qui réparera le bois.** Une ouvrière atteint **15 mm**, une reine environ **19 mm**. Elle creuse le bois humide ou abîmé et rejette une sciure fine au pied de la boiserie. Les ailés s’envolent surtout entre mai et juin, parfois en août. Le technicien traite le nid ; un couvreur, un plombier ou un menuisier supprime la cause. Sans ce second métier, la place reste libre pour une autre colonie.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : à Athis-Mons, le traitement s’arrête au nid, la réparation du bois prend la suite.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: '**À prévenir : personne, sauf si elle entre.** Petite et brun foncé, elle vit sous les pelouses, les dalles et les pavés. Un enfant qui la suit du doigt sur la terrasse découvre un petit monde très occupé, et cela peut en rester là. Son dossier ne s’ouvre que le jour où la file passe la porte-fenêtre : on appâte à l’entrée, puis on refait le joint.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sur une terrasse d’Athis-Mons, l’observer suffit tant qu’elle ne franchit pas la porte.' },
      },
    ],
  },
  local: {
    titre: 'Anciennes vignes, voies ferrées, plateau : à Athis-Mons, tout le monde ne voit pas les mêmes fourmis',
    paras: [
      'Autrefois, la vigne couvrait le coteau de Mons et les céréales le plateau d’Athis. Les pavillons, les lotissements et les grands ensembles sont venus après, avec le chemin de fer puis l’aéroport. Il en reste une ville aux métiers et aux rythmes variés, où la même colonie peut être décrite de trois façons par trois occupants. Celui qui part à cinq heures ne voit rien, celui qui rentre à midi voit une armée. Réunissez les récits avant de nous appeler : ils se complètent.',
      'Les logements non plus ne se ressemblent pas. L’Insee dénombre **10 960 appartements** pour **4 737 maisons**, et plus d’un tiers des résidences principales datent des années **1946 à 1970**. Dans un immeuble, une fourmi peut suivre une gaine que personne n’a jamais ouverte. Dans une maison, elle passe par un seuil que l’on enjambe dix fois par jour. L’université du Kentucky résume bien la méthode : suivre la piste jusqu’à l’entrée, puis calfeutrer seuils, fenêtres et passages de tuyaux ou de câbles.',
      'Un enfant est un excellent observateur, à condition de lui donner une mission claire. Compter les fourmis qui passent devant une croix de papier collant pendant une minute, dessiner le chemin, tenir la règle pour la photo : c’est utile, et cela l’éloigne du flacon d’insecticide. Une limite toutefois : une fois l’appât posé, sa zone se regarde de loin. On ne touche ni aux gouttes, ni aux boîtes.',
      'Enfin, il y a celles dont le rôle est dehors. L’université du Kentucky rappelle qu’au jardin les fourmis aèrent le sol et recyclent les débris. Un nid sous un prunier, à Ozonville ou ailleurs, n’a pas à faire l’objet d’un **traitement anti-fourmis** s’il ne menace rien. Pour raconter aux plus jeunes comment vit une colonie, notre article [fourmis, mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) fait un bon support.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Athis-Mons (91200) : quatre temps, et votre part dans chacun',
    etapes: [
      { t: 'Vous montrez, nous identifions', x: 'Une personne se charge du contact : photo de la fourmi près d’une règle, vue large de la file, pièce concernée. Par WhatsApp ou au **07 68 07 72 19**, nous donnons un premier avis et un devis gratuit pour le traitement. En appartement, le prix démarre à **120 € TTC**. Maison, jardin et locaux professionnels se chiffrent sur devis, comme l’explique la page [tarifs fourmis](/tarifs/fourmis).' },
      { t: 'Vous racontez, nous remontons la piste', x: 'Qui a vu la première file, à quelle heure, après quel changement ? Pendant que vous parlez, le technicien Certibiocide suit les ouvrières jusqu’au point où elles disparaissent. Il regarde ensuite l’envers du décor : terrasse, vide technique, placard du voisin s’il est d’accord, bois exposé à la pluie.' },
      { t: 'Vous rangez, nous appâtons', x: 'La table est nette, la gamelle levée, la poubelle fermée. Alors seulement, le gel professionnel adapté à l’espèce devient le meilleur choix pour l’ouvrière. Elle le rapporte au nid, et il atteint la reine. Si la fourmilière est accessible, un **traitement** ciblé du nid s’ajoute. Les premiers effets se voient en général sous 48 h.' },
      { t: 'Vous surveillez, nous refermons', x: 'Pendant plusieurs jours, quelqu’un vérifie la file sans l’essuyer. Une colonie complète peut demander plusieurs semaines. Quand l’entrée ne sert plus, elle est colmatée. Un second passage est organisé si besoin. Vous recevez une attestation, et la garantie court **un an** sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Athis-Mons (91200) : cinq cas types où chacun a fait sa part',
    cas: [
      { t: 'Cas type 1 : la famille aux trois remèdes', x: 'Vinaigre le matin, aérosol à midi, craie le soir. La file change de place chaque jour et personne n’y comprend plus rien. On arrête tout, on nomme un seul responsable, on laisse les ouvrières reprendre leur chemin. L’appât est posé quand la piste redevient lisible.' },
      { t: 'Cas type 2 : l’enfant qui a trouvé l’entrée', x: 'Les parents surveillaient l’évier. Leur fille, assise par terre, a vu les fourmis sortir d’un angle du parquet, derrière un coffre à jouets. Le coffre est déplacé, la goutte de gel glissée dans la fente, puis le meuble remis en place. La fente sera bouchée une fois le traitement terminé.' },
      { t: 'Cas type 3 : le palier qui compare ses notes', x: 'Au quatrième, on voit de petites fourmis claires dans la salle de bains. Au troisième, on les croyait venues d’un colis. Un mot affiché dans l’entrée révèle un autre logement encore. Le bailleur reçoit une seule liste, avec étages et photos, et le **traitement** peut couvrir la bonne colonne d’appartements.' },
      { t: 'Cas type 4 : les deux jardins et la haie mitoyenne', x: 'La fourmilière est au pied de la haie, l’entrée dans une seule des deux maisons. Les voisins s’accordent : l’un nous laisse regarder son côté, l’autre dégage la façade. L’**exterminateur** traite l’entrée et, si c’est possible, le nid. Personne n’a eu à chercher un coupable.' },
      { t: 'Cas type 5 : le commerce et son équipe du matin', x: 'Dans une boutique alimentaire de l’ancienne nationale, l’équipe d’ouverture balaie chaque jour une file que celle du soir n’a jamais vue. Un cahier partagé règle le malentendu. Le gel est placé loin des produits, la livraison ne reste plus au sol, et l’attestation est classée avec les documents d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Athis-Mons : la part du bailleur, celle du locataire, celle de l’immeuble',
    paras: [
      'Partager les gestes n’oblige pas à partager la facture au hasard. La loi du 6 juillet 1989 fait obligation au bailleur de louer un logement décent, exempt d’infestation d’espèces nuisibles et parasites. Un bois pourri, une fissure, une colonie logée dans la structure plaident pour une prise en charge par le **propriétaire**. Au locataire revient l’entretien ordinaire : ranger, nettoyer, signaler vite.',
      'La question concerne plus d’un foyer sur deux : **54,0 % des ménages** d’Athis-Mons sont locataires, soit **8 009 foyers**. Écrivez au bailleur dès que l’espèce est connue, avec la date, la pièce et une photo. Gardez une copie. Si la réponse tarde ou si vous n’êtes pas d’accord sur l’origine, l’ADIL renseigne sur les droits de chacun et un conciliateur de justice peut aider à trouver un accord.',
      'Dans les parties communes, c’est au syndic ou au bailleur d’organiser l’opération ; la désinsectisation y compte parmi les charges récupérables. Chez lui, un copropriétaire paie pour son lot. Reste le nid qui dessert deux logements : un traitement coordonné évite des dépenses en double. Notre article [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) aide à préparer cette discussion.',
    ],
  },
  faq: [
    { q: 'Qui doit s’occuper des fourmis dans une famille d’Athis-Mons : tout le monde ou une seule personne ?', a: 'Une seule personne pour décider, plusieurs pour aider. Un responsable évite que l’un efface la piste pendant que l’autre la photographie. Les autres rangent, regardent et préviennent. C’est aussi cette personne qui nous parle au téléphone et qui reçoit les consignes.' },
    { q: 'Mon enfant de deux ans touche à tout : où le technicien met-il le gel ?', a: 'Dans des fentes, derrière un socle ou en hauteur sur le trajet des fourmis, jamais au milieu du sol. Montrez-lui les endroits que votre enfant atteint et ceux où il joue. L’emplacement est choisi avec vous, et il vous est indiqué avant notre départ.' },
    { q: 'Combien faut-il prévoir pour des fourmis dans un appartement d’Athis-Mons ?', a: 'Le tarif commence à **120 € TTC** pour un appartement. Une maison, une terrasse ou un local d’activité fait l’objet d’un devis gratuit, calculé d’après l’espèce et les accès. Trois images suffisent pour une première estimation : l’insecte, la file, la pièce.' },
    { q: 'Au Noyer-Renard, plusieurs voisins ont des fourmis : qui doit appeler ?', a: 'Le mieux est de prévenir le bailleur ou le syndic avec une liste commune des étages touchés. Il peut faire intervenir dans les logements et les parties communes en une fois. Si vous souhaitez agir seulement chez vous, contactez-nous en précisant que d’autres portes sont concernées.' },
    { q: 'Les travaux des voies ou le passage des trains peuvent-ils pousser des fourmis vers le Val d’Athis ?', a: 'Rien ne permet de l’affirmer. Dans une maison proche des voies, la recherche reste la même : une file, une entrée, un nid. Un bas de porte usé ou un joint de terrasse ouvert explique plus simplement leur présence.' },
    { q: 'J’habite près de l’Orge : dois-je m’attendre à davantage de fourmis charpentières ?', a: 'La rivière ne suffit pas. Cette espèce recherche un bois humide ou abîmé, que l’on trouve aussi loin de toute berge. Contrôlez les poteaux au contact du sol, les appuis de fenêtre et les bois sous une gouttière. De la sciure au même endroit mérite une photo.' },
    { q: 'Ma maison d’Ozonville a un potager : faut-il traiter les fourmis entre les rangs ?', a: 'Pas si elles restent là. Elles aèrent la terre et recyclent des débris, selon l’université du Kentucky. Concentrez-vous sur la maison et sur les bacs collés au mur. Ne versez aucun insecticide au milieu des légumes.' },
    { q: 'Le balcon de mon voisin déborde de plantes : puis-je lui demander d’agir ?', a: 'Oui, en lui montrant ce que vous voyez plutôt qu’en l’accusant. Une photo de la file qui descend de la jardinière ouvre mieux la discussion. S’il accepte, nous pouvons examiner les deux balcons ; sinon, nous traitons l’entrée de votre côté et le gestionnaire peut être informé.' },
    { q: 'À Mons, notre maison ancienne a une charpente apparente : qui doit la vérifier ?', a: 'Vous pouvez commencer par chercher de la sciure, une tache d’humidité ou un bois qui sonne creux. Nous identifions ensuite l’insecte et traitons le nid s’il est accessible. L’état de la pièce de bois, lui, s’apprécie avec un charpentier ou un menuisier.' },
    { q: 'La nourrice de mes enfants a nettoyé les gouttes de gel : que faire ?', a: 'Appelez-nous et ne remettez rien vous-même. Une partie de l’appât a peut-être déjà été emportée. Le technicien vous dira s’il faut en reposer. Jusqu’à la fin du traitement, une étiquette sur le meuble (« ne pas nettoyer ici ») évite l’accident.' },
    { q: 'Pourquoi les fourmis se suivent-elles alors qu’une seule a trouvé le sucre ?', a: 'Parce que la recherche de nourriture est collective. Une ouvrière qui a trouvé revient au nid, et d’autres empruntent le même chemin. C’est ce fonctionnement que l’appât utilise : plus elles se relaient, plus le produit voyage vers la reine.' },
    { q: 'Peut-on écraser celles qui passent en attendant le rendez-vous ?', a: 'Quelques-unes, si elles sont dans une assiette. Mais ne videz pas la file. Avec une colonie de plusieurs milliers d’individus, la perte est vite compensée, et vous retirez au technicien la piste qui mène à l’entrée.' },
    { q: 'Un diffuseur d’insecticide dans chaque chambre réglerait-il tout d’un coup ?', a: 'Non. L’université du Kentucky constate que ces appareils n’atteignent pas les insectes cachés. Vous auriez dérangé toute la famille sans toucher au nid. Un gel posé dans deux fentes bien choisies demande moins d’efforts et vise la colonie.' },
    { q: 'Au bout de combien de jours peut-on relâcher la surveillance ?', a: 'Gardez l’œil ouvert une dizaine de jours : avec un appât, l’université de Californie situe la baisse nette entre 5 et 10 jours. Contrôlez ensuite une fois par semaine pendant le mois. Pour certaines colonies, l’extinction complète demande plusieurs semaines.' },
    { q: 'Des fourmis avec des ailes sont sorties du salon : est-ce une autre espèce ?', a: 'Pas forcément. Les ailés sont des reproducteurs, produits par la colonie elle-même. Leur sortie dans une pièce fait penser à un nid dans le bâtiment. Mettez-en deux sous un verre, photographiez-les, et lisez notre article [fourmis volantes](/blog/fourmis-volantes-maison) en attendant notre avis.' },
    { q: 'Mon chien peut-il rester dans la pièce traitée ?', a: 'Dites-nous qu’il y a un animal dès la prise de rendez-vous. Le technicien choisit des emplacements qu’il ne peut pas lécher et vous donne la consigne adaptée au produit posé. Sa gamelle se retire après le repas, sinon elle attire aussi les ouvrières.' },
    { q: 'Pendant le traitement, faut-il faire le ménage plus ou moins que d’habitude ?', a: 'Laver la table et le sol, oui ; laver la piste et les points d’appât, non. Tracez une limite simple avec un ruban de papier. Au-delà, chacun nettoie comme d’habitude. En deçà, on attend le feu vert du technicien.' },
    { q: 'Que prévoit la garantie si un membre de la famille revoit des fourmis dans six mois ?', a: 'Elle dure un an sur les zones traitées. Il suffit de nous appeler avec une photo et le nom de la pièce. Nous vérifions s’il s’agit de la même espèce et du même passage, puis nous complétons le **traitement**.' },
    { q: 'Quelles villes autour d’Athis-Mons ont leur propre page fourmis ?', a: 'Au nord, [Villeneuve-le-Roi](/fourmis/villeneuve-le-roi) et [Ablon-sur-Seine](/fourmis/ablon-sur-seine) ; au sud-ouest, [Savigny-sur-Orge](/fourmis/savigny-sur-orge) ; sur l’autre rive de la Seine, [Vigneux-sur-Seine](/fourmis/vigneux-sur-seine). Juvisy-sur-Orge, Paray-Vieille-Poste et Draveil bordent aussi la commune : téléphonez-nous pour ces adresses.' },
    { q: 'Peut-on vous appeler à plusieurs, par exemple pour toute une cage d’escalier ?', a: 'Oui, et cela simplifie le diagnostic. Désignez un porte-parole qui rassemble les étages, les photos et les horaires possibles. Pour un traitement des parties communes, l’accord du syndic ou du bailleur est nécessaire. La page [traitement des fourmis](/services/fourmis) peut circuler entre voisins avant la visite.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_ATH,
    WIKI_VILLE,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Athis-Mons (91200) : la feuille de route en 7 lignes',
      points: [
        '**Un responsable** par foyer : il observe, photographie et appelle.',
        '**Un rangeur** : sucre, miel, fruits et croquettes sous couvercle.',
        '**Un voisin prévenu** : la même file existe peut-être de son côté.',
        '**Un gestionnaire informé** si de petites fourmis jaunes circulent dans un immeuble chauffé.',
        '**Un technicien Certibiocide** pour identifier l’espèce et viser la reine avec un gel.',
        '**Un prix clair** : dès 120 € TTC en appartement, devis gratuit pour le reste.',
        '**Une garantie d’un an** sur les zones traitées, et une ligne ouverte 7j/7.',
      ],
    },
    barometre: 'Familles, enfants, maisons, appartements : ces données viennent de l’Insee et décrivent la population, jamais la présence d’insectes. Ce qui concerne la biologie des fourmis et l’action des appâts provient d’encyclopédies et d’universités citées en fin de page. Le portrait détaillé de chaque espèce figure sur la page [fourmis](/fourmis).',
    interventionNote: 'Un débat familial sur le nom de l’insecte ? Départagez-vous avec l’outil [identifier un nuisible](/identifier-nuisible), puis envoyez-nous la photo gagnante.',
    methodes: {
      titre: 'Traitement anti-fourmis à Athis-Mons : cinq moyens, cinq responsables',
      intro: 'Un bon produit posé au mauvais moment déçoit, et un traitement lancé à trois mains se contredit. Voici qui fait quoi, et pourquoi dans cet ordre.',
      items: [
        { t: 'Le gel : le technicien le pose, les ouvrières le livrent', x: 'Personne d’autre n’y touche. Choisi selon l’espèce, déposé en petites gouttes, il passe de fourmi en fourmi jusqu’à la reine. L’élimination de la colonie dépend de ce relais, d’où l’interdiction de l’essuyer.' },
        { t: 'Le nid accessible : le technicien, avec votre aide', x: 'Vous soulevez le pot, déplacez le banc, ouvrez l’abri. Il vérifie que la fourmilière est bien là et la traite directement, dans la terre ou dans le bois. Creuser au hasard ne laisserait qu’un trou dans la pelouse.' },
        { t: 'Le colmatage : à la fin, et à deux', x: 'Le technicien désigne l’entrée ; seuil, fenêtre ou passage de tuyau, elle est refermée lorsque la file a disparu. Pour une façade ou une menuiserie à reprendre, un artisan prend le relais.' },
        { t: 'La façade : l’affaire du jardinier de la maison', x: 'Branches coupées, paillis écarté, pots éloignés du mur. L’université de Californie range ces gestes parmi les bonnes habitudes. Ils ne coûtent rien et ne demandent aucun produit.' },
        { t: 'L’aérosol : l’affaire de personne', x: 'Il supprime les ouvrières visibles et laisse le nid en place. Employé en cachette par un membre de la maisonnée, il peut aussi gâcher une pose de gel. Rangez-le hors de portée, des enfants comme des impatients.' },
      ],
    },
    pourquoi: {
      titre: 'Notre rôle à Athis-Mons : six engagements d’une société de désinsectisation',
      items: [
        { t: 'Écouter tout le monde', x: 'Avant tout traitement, nous recueillons le récit de l’enfant, du gardien, du voisin : une piste se reconstitue avec plusieurs témoins.' },
        { t: 'Dire ce qui ne nous revient pas', x: 'Une gouttière, une poutre, une décision de copropriété : nous indiquons qui appeler au lieu de tout promettre.' },
        { t: 'Expliquer les consignes simplement', x: 'Deux ou trois règles claires, que l’on peut répéter à la baby-sitter ou aux grands-parents.' },
        { t: 'Employer des produits encadrés', x: 'Le Certibiocide atteste la formation de nos techniciens aux biocides professionnels et à leurs précautions.' },
        { t: 'Remettre une attestation', x: 'Bailleur, syndic ou service d’hygiène : chacun reçoit de vous un document clair sur l’intervention.' },
        { t: 'Rester discrets', x: 'Un véhicule sans marquage peut venir sur demande. C’est à vous de choisir qui, dans la rue, est au courant.' },
      ],
    },
    attente: {
      titre: 'Avant l’arrivée du technicien à Athis-Mons : cinq missions, cinq interdits',
      faire: [
        'Le guetteur : noter **l’heure** et la direction de la file.',
        'Le photographe : cadrer la fourmi près d’une **règle**.',
        'Le rangeur : mettre **miel, sucre et goûters** en boîte.',
        'Le messager : prévenir le **voisin** ou le gardien.',
        'Le déménageur : dégager l’accès à la **plinthe** suspecte.',
      ],
      eviter: [
        'Changer de **remède** chaque jour.',
        'Asperger la file pendant que l’autre **la photographie**.',
        'Laisser un enfant manipuler un **insecticide**.',
        'Boucher le trou **avant** le traitement.',
        'Accuser le **palier d’en face** sans avoir regardé.',
      ],
      note: 'La cuisine est le poste le plus exposé. L’article [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) donne de quoi occuper l’équipe jusqu’à la visite.',
    },
    tarifsIntro: 'Le prix ne dépend pas du nombre de personnes à la maison, mais de l’espèce, des pièces où passe la file, de l’accès au nid et de la surface extérieure à inspecter. Pour une cage d’escalier ou deux maisons mitoyennes, indiquez-le dès le premier message : le devis sera préparé pour l’ensemble.',
    garantie: {
      titre: 'Garantie d’un an à Athis-Mons : le rôle de chacun après le traitement',
      paras: [
        'Le nôtre : revenir vers vous si des fourmis réapparaissent dans une zone traitée au cours des douze mois, reprendre l’identification, compléter l’appât et vérifier la fermeture. Le vôtre : nous avertir aux premières ouvrières, avec une photo, sans avoir pulvérisé quoi que ce soit entre-temps.',
        'La garantie s’attache aux zones traitées. Une pièce, une dépendance ou un appartement voisin qui n’a pas été inspecté n’est pas couvert. Quand une réparation est conseillée (joint, gouttière, bois abîmé), la faire rapidement reste le meilleur soutien que vous puissiez apporter au résultat.',
      ],
    },
    pros: {
      titre: 'Hôtels, commerces, bureaux et résidences d’Athis-Mons : organiser l’équipe contre les fourmis',
      intro: 'Dans un établissement, l’information se perd entre deux services. Un référent, une liste et une consigne commune changent la suite.',
      items: [
        { t: 'Hôtels', x: 'Deux hôtels et 150 chambres sont recensés par l’Insee dans la commune. Étages, réception, maintenance : le premier qui voit une file doit savoir à qui le dire, et ne pas la traiter à l’éponge.' },
        { t: 'Commerces alimentaires et restaurants', x: 'Passage en dehors du service, gel à distance des denrées, réserve inspectée du sol au plafond. L’attestation s’ajoute aux documents prévus par votre démarche d’hygiène, règlement (CE) 852/2004.' },
        { t: 'Bailleurs et syndics', x: 'Le gardien recueille les signalements, le gestionnaire ouvre les accès, nous comparons les étages. Une colonie de pharaons peut dépasser un seul logement : la carte des portes touchées est notre premier outil.' },
        { t: 'Bureaux et zones d’activités', x: 'Aux Guyards comme près de la gare, une tisanerie partagée n’a parfois aucun responsable. Désignez-en un : il range, il photographie et il prévient les collègues de ne pas toucher au gel.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Athis-Mons : le tableau de service de la maison',
      items: [
        { t: 'Chaque soir : la table', x: 'Celui qui débarrasse passe aussi l’éponge sous le grille-pain et referme le pot de confiture.' },
        { t: 'Chaque semaine : la poubelle', x: 'Bac rincé, couvercle qui ferme, bouteilles sucrées vidées avant le tri.' },
        { t: 'Au début du printemps : les seuils', x: 'Quelqu’un s’accroupit devant chaque porte et regarde si le jour passe dessous. Un joint se change en quelques minutes.' },
        { t: 'Avant l’été : la végétation', x: 'Une taille autour des fenêtres et un pied de mur dégagé, pots compris. Un bon travail pour un samedi matin.' },
        { t: 'À l’automne : les bois et l’eau', x: 'Gouttières vidées, poteaux touchés à la main, appuis repeints. Un bois sain et sec ne convient pas à la charpentière.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Athis-Mons (91200) : une personne appelle, les autres protègent',
      paras: [
        'Une file dans un lit d’enfant, des ailés qui s’échappent d’une cloison, une vitrine alimentaire touchée juste avant l’ouverture : ces **urgences** demandent du calme et deux paires de mains. Pendant que l’un éloigne l’enfant ou les denrées, l’autre prend la photo et compose le **07 68 07 72 19**.',
        'Nous répondons chaque jour, soir et week-end compris, et WhatsApp accepte aussi une courte vidéo. En **urgence**, dites où, depuis quand, et si quelqu’un a déjà utilisé un produit. L’**exterminateur** saura quel matériel prendre avant de quitter Saint-Maurice.',
      ],
    },
    mairieNote: 'Sur un trottoir, une berge de l’Orge ou une pelouse municipale d’Athis-Mons, la mairie est l’interlocuteur. Dans un hall, une cave ou un appartement, il faut s’adresser au syndic, au bailleur ou au propriétaire.',
  },
}

export default fiche
