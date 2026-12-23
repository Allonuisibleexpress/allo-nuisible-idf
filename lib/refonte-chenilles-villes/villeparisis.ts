// Chenilles processionnaires à Villeparisis : refonte des pages chenilles par ville (23/12/2026).
// Angle de la page : les clôtures et les limites (muret mitoyen, rue plantée, halage du canal, lisière), « à qui est l’arbre que je vois ? ».
// Faits sur la ville : geo.api.gouv.fr (77514, 26 946 habitants, 8,34 km²), dossier maquettes/outils/derat-blocs/dossiers/villeparisis.txt
// (extrait Wikipédia : quartiers, occupation des sols 2018, canal de l’Ourcq, Reneuse, gare au nord, parcs d’activités, marché, écoles,
// Vieux Pays en rénovation, ancien tracé de la RN 3), Insee RP 2023, espaces verts OpenStreetMap, IGN BD Forêt V2 (0 ha).
// Écartés : essences des bois et des berges (non précisées), liste des communes limitrophes (vide dans l’extrait), gestionnaire du canal.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('77514', 'Villeparisis')
const WIKI_VP = wiki('Villeparisis', 'quartiers, occupation des sols, hydrographie, transports, enseignement, commerces')
const INSEE_VP: Source = { label: 'Insee, dossier complet, Villeparisis (77514) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77514' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un muret, une haie, et derrière, la cime d’un pin qui n’est pas le vôtre : à Villeparisis, la chenille processionnaire se découvre par-dessus une clôture. Entre les pavillons du Boisparisis, les cités, le halage du canal de l’Ourcq et les bois qui touchent la commune, tout commence par deux questions : quel arbre, et à qui ? Envoyez une photo, nous répondons à la première et nous retirons les nids.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Villeparisis (77270) : regarder par-dessus la clôture',
    paras: [
      'Villeparisis réunit **26 946 habitants** sur **8,34 km²** (Insee). Maisons et immeubles s’y équilibrent presque : **4 963 maisons** et **6 367 appartements** au recensement de 2023. Dans une rue de pavillons, les parcelles se touchent, et l’arbre de l’un ombrage la terrasse de l’autre. Un nid de soie suspendu chez le voisin devient alors l’affaire de tout un bout de rue, car ses poils urticants ne s’arrêtent pas au grillage.',
      'La campagne n’est pas loin non plus. En 2018, Wikipédia comptait **11,3 % de forêts** et **20,8 % de terres arables** sur le territoire communal. Or la processionnaire du pin affectionne les arbres isolés et les bordures, là où la silhouette se découpe sur un fond clair, note le ministère de l’Agriculture. La BD Forêt de l’IGN ne recense pas de forêt de pins à Villeparisis : on cherche donc le pin d’ornement, planté seul au milieu d’une pelouse ou au fond d’un jardin.',
      'Allo Nuisible IDF, **société de lutte contre les chenilles processionnaires**, part de Saint-Maurice (94) et travaille à Villeparisis tous les jours de la semaine. Nous retirons et détruisons les nids, équipons les troncs, puis expliquons quoi surveiller l’année suivante : tout est décrit sur la page du [service chenilles processionnaires](/services/chenilles-processionnaires). Un nid à portée se traite **dès 89 € TTC**. Et si la boule suspendue bourdonne, ce n’est plus une chenille : voyez les [nids de frelons à Villeparisis](/destruction-nid-frelon/villeparisis).',
    ],
  },
  chiffres: [
    { valeur: '4 963', texte: 'maisons à Villeparisis en 2023, soit 42,5 % des logements. L’Insee compte des logements, pas des arbres : à chaque foyer de regarder ce qui pousse devant et derrière chez lui.', source: INSEE_VP },
    { valeur: '47,7 %', texte: 'des ménages occupent leur logement depuis dix ans ou plus. Ils connaissent leurs arbres et ceux d’à côté : de bons guetteurs pour repérer un nid nouveau d’un hiver à l’autre.', source: INSEE_VP },
    { valeur: '11,3 %', texte: 'du territoire communal en forêts en 2018. Une bordure de bois est l’un des endroits où se concentre la processionnaire du pin, quand l’essence lui convient.', source: WIKI_VP },
    { valeur: '30 à 45 jours', texte: 'entre la ponte et la naissance des chenilles du pin. Un pin qui paraît intact pendant les vacances d’été peut donc abriter une colonie à la rentrée.', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Villeparisis : cinq limites à surveiller, du muret au halage',
    intro: 'Le centre, les lotissements et les berges ne posent pas la même question. Ici l’arbre est privé, là il appartient à la commune, plus loin on ne sait pas. Voici cinq endroits où une limite passe entre l’arbre et la personne qui l’observe. Aucun n’est signalé comme infesté : ce sont des exemples pour apprendre à regarder.',
    zones: [
      {
        nom: 'L’avenue du Général-de-Gaulle : la rue, puis le jardin',
        texte: 'De petits arbres taillés en boule rythment les trottoirs, des murets et des haies ferment les jardins. Deux propriétaires se succèdent ainsi en quelques pas : la commune pour l’alignement, le particulier derrière sa grille. Depuis le trottoir, levez les yeux vers les conifères des jardins : une boule blanche au bout d’un rameau se remarque mieux de la rue que depuis la porte de la maison. Un mot aimable dans la boîte aux lettres vaut alors une alerte.',
        photo: photoVille('villeparisis', 'avenue-de-gaulle.jpg', 'Petits arbres taillés en boule, murets et haies le long de l’avenue du Général-de-Gaulle à Villeparisis', 'L’**avenue du Général-de-Gaulle** : l’arbre du trottoir est public, celui qui dépasse du muret est privé. Le nid se signale à deux portes différentes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_G%C3%A9n%C3%A9ral_Gaulle_-_Villeparisis_(FR77)_-_2023-10-29_-_3.jpg'),
      },
      {
        nom: 'Le Boisparisis : quand la pelouse est à tous',
        texte: 'Dans ce quartier, des résidences à tourelle ou à clocheton bordent des rues plantées de tilleuls. Le tilleul n’est l’hôte d’aucune des deux processionnaires : inutile de s’inquiéter pour lui. Ce sont les pins, les cèdres et les chênes d’une pelouse commune qu’il faut passer en revue. Quand l’arbre est partagé, personne ne se croit chargé de le surveiller. Un copropriétaire qui prend une photo chaque mois de décembre suffit à combler ce trou.',
        photo: photoVille('villeparisis', 'boisparisis-tilleuls.jpg', 'Tilleuls dorés le long d’une rue de résidences à clocheton au Boisparisis, à Villeparisis', 'Les **tilleuls du Boisparisis** ne nourrissent pas les processionnaires. Sur une pelouse commune, vérifiez plutôt s’il y a des pins, des cèdres ou des chênes.', 'Benjamin Smith', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Villeparisis_-_Boisparisis_-_2.jpg'),
      },
      {
        nom: 'Le canal de l’Ourcq : une piste, des talus, des chiens',
        texte: 'La piste cyclable file sous les arbres le long du canal, qui passe non loin de la place du Marché. On y court, on y pédale, on y promène son chien, et c’est lui le plus exposé : il renifle au ras du sol. L’essence des arbres de rive se vérifie sur place, feuille en main. S’il s’agit d’un chêne, regardez le tronc entre avril et juillet. Si une plaque de soie s’y accroche, on change de côté et on prévient la mairie.',
        photo: photoVille('villeparisis', 'piste-ourcq.jpg', 'Piste cyclable ombragée au bord du canal de l’Ourcq à Villeparisis', 'La **piste du canal de l’Ourcq** : au printemps, gardez le chien en laisse courte et ne posez pas le vélo contre un tronc couvert de soie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Piste_Cyclable_Ourcq_-_Villeparisis_%28FR77%29_-_2026-07-22_-_1.jpg'),
      },
      {
        nom: 'Le Vieux Pays : l’école, le chantier, la cour',
        texte: 'Depuis 2005, le quartier historique se transforme entre la rue de Ruzé, la rue de la République et la ruelle au Vin : plus de 300 logements y étaient prévus. Des cours neuves côtoient des murs anciens. Avant de planter un conifère au pied d’un immeuble récent, posez la question de la chenille du pin : c’est le moment le moins coûteux pour l’éviter. Pour un arbre déjà grand, nous regardons si des nids s’y trouvent et qui en a la charge.',
        photo: photoVille('villeparisis', 'vieux-pays.jpg', 'Bâtiment scolaire derrière un muret et maison ancienne dans une rue courbe du Vieux Pays de Villeparisis', 'Une rue du **Vieux Pays** : près d’un bâtiment scolaire, un nid ne se touche pas et ne se contourne pas en silence, il se signale.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_R%C3%A9publique_-_Villeparisis_(FR77)_-_2023-10-29_-_1.jpg'),
      },
      {
        nom: 'La route D 84 et ses talus boisés',
        texte: 'À la sortie des quartiers habités, la route descend entre un talus planté et des buissons. Le passant n’y fait que traverser. Pour la maison dont le jardin touche un bois, c’est autre chose : la femelle du pin peut parcourir quelques kilomètres afin de choisir où pondre, d’après le ministère de l’Agriculture. Traiter son arbre reste utile, mais il faut le recontrôler chaque hiver, car le bois voisin ne se traite pas depuis chez soi.',
        photo: photoVille('villeparisis', 'route-boisee.jpg', 'La route D 84 à Villeparisis, talus couvert d’arbres d’un côté, buissons de l’autre', 'La **D 84** et son talus arboré : un jardin qui touche une lisière se contrôle chaque année, même après un hiver sans nid.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_D84_-_Villeparisis_(FR77)_-_2023-10-29_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Pin ou chêne ? Reconnaître les chenilles processionnaires à Villeparisis',
    intro: 'Quatre images pour trancher avant de nous écrire. Regardez d’abord l’arbre, ensuite l’endroit du nid : au bout des branches pour le pin, contre le bois pour le chêne. Si rien ne correspond, l’outil [identifier un nuisible](/identifier-nuisible) aide à écarter les autres chenilles de jardin.',
    items: [
      {
        nom: 'Une guirlande brune sur l’allée du jardin',
        texte: 'Des chenilles qui se tiennent l’une derrière l’autre, sans espace, en ligne parfois sinueuse : c’est la descente du pin. Elles sont brunes, tachées de rougeâtre, et atteignent **40 mm** selon l’ARS Île-de-France. L’ARS Auvergne-Rhône-Alpes situe cette marche au sol entre février et avril. Le premier réflexe, saisir le balai, est le pire : il casse la file et disperse les poils.',
        photo: { ...PH_PROCESSION, legende: 'La **procession du pin** : dans une allée de pavillon à Villeparisis, on rentre le chien, on ferme le portail et on photographie de loin.' },
      },
      {
        nom: 'Un cocon blanc au soleil, tout au bout du rameau',
        texte: 'Compact, soyeux, placé du côté le plus ensoleillé : le nid d’hiver est tissé dès les premiers froids. Les chenilles s’y regroupent pour la mauvaise saison. Une colonie compte **200 individus en moyenne** à l’éclosion, d’après le ministère de l’Agriculture. Le pin noir est leur préféré, le cèdre vient en dernier. Avant tout traitement, comptez ces boules blanches : leur nombre et leur hauteur font le devis.',
        photo: { ...PH_NID_PIN, legende: 'Un **nid d’hiver sur un pin** : en décembre, il se repère du trottoir, par-dessus la clôture, sans entrer chez personne.' },
      },
      {
        nom: 'Une plaque grise collée au bois du chêne',
        texte: 'Ici, pas de boule en bout de branche. Le nid s’étale sur le tronc ou sous une grosse branche et prend la teinte de l’écorce, ce qui le rend difficile à voir. La chenille est jaunâtre, avec une ligne sombre sur le dos, et peut mesurer **50 mm** (ARS Île-de-France). Elle ne mange que du chêne. Notre article dédié détaille son cycle : [chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne sur leur nid** : la plaque se fond dans l’écorce. Faites le tour du tronc avant d’installer un banc ou un hamac.' },
      },
      {
        nom: 'Un ruban de chenilles qui monte le long du tronc',
        texte: 'Les chenilles du chêne se déplacent aussi en rang, mais sur l’arbre : l’ARS Auvergne-Rhône-Alpes précise qu’elles ne descendent pas s’enterrer. À Paris, les processions s’observent entre mai et la mi-juillet. Le risque vient alors du vent : ces poils d’environ **200 microns** peuvent voyager sur plusieurs dizaines à centaines de mètres, selon Wikipédia. Un chêne touché concerne donc aussi la terrasse d’en face.',
        photo: { ...PH_CHENE_TRONC, legende: 'La **procession du chêne** reste sur l’écorce : le jardin voisin est exposé par le vent, pas par une file qui traverserait la pelouse.' },
      },
    ],
  },
  local: {
    titre: 'Le nid est chez le voisin : bien réagir aux chenilles processionnaires à Villeparisis',
    paras: [
      'C’est la situation la plus délicate, et la plus banale dans une ville où pavillons et petits immeubles se font face. Vous voyez le nid, vous n’avez pas la main sur l’arbre. Commencez par le dire de vive voix, photo sur le téléphone : votre voisin ignore peut-être ce qui se passe au sommet de son pin. Proposez-lui de nous transférer l’image. Le devis est gratuit, et un prix connu désamorce bien des discussions.',
      'Pas de réponse ? Écrivez, avec la date et la photo, et gardez une copie. Prévenez aussi la mairie : c’est le maire qui fait appliquer sur la commune les règles de lutte contre ces deux espèces, rappelle l’ARS Île-de-France. Si le désaccord s’installe, l’ADIL ou un conciliateur de justice vous renseigne sur vos droits. N’allez jamais couper la branche qui dépasse : secouer un nid, c’est s’arroser soi-même de poils.',
      'En attendant, organisez votre côté de la clôture. Le linge sèche dedans, les jouets restent sous un abri, les légumes et les fruits passent sous l’eau avant la cuisine. Ces conseils de l’ARS visent les abords d’un arbre infesté. La période à risque court de **janvier à mai** sous les pins et d’**avril à juillet** sous les chênes : le calendrier familial peut s’y adapter, avec un goûter d’anniversaire déplacé de l’autre côté de la maison.',
      'La ville compte huit écoles maternelles, huit écoles élémentaires et trois collèges, d’après Wikipédia. Sur ces trajets, une règle simple suffit aux enfants : une chenille poilue se regarde, ne se ramasse pas, et surtout ne finit pas dans une poche. Expliquez-leur aussi que le nid tombé d’un arbre n’est pas un jouet. Pour une cour d’école publique, la commune ou la collectivité responsable décide du traitement ; un parent prévient la direction.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Villeparisis (77270) : ce qui se passe, de la photo au dernier nid',
    etapes: [
      { t: 'Vous photographiez, nous identifions', x: 'Deux images prises à distance : l’arbre entier, puis le nid agrandi au zoom. Indiquez si l’arbre est à vous, au voisin ou à la copropriété, et si un portail laisse passer une perche. Nous répondons pin, chêne ou autre chenille, avec un prix : **89 € TTC** pour un nid accessible, **149 € TTC** en hauteur à la perche.' },
      { t: 'Nous isolons le pied de l’arbre', x: 'Avant de toucher au nid, chacun s’écarte, animaux compris, et les fenêtres proches se ferment. Dans un petit jardin, le voisin est prévenu lui aussi. Le technicien enfile combinaison, gants, masque et lunettes.' },
      { t: 'Nous retirons et détruisons les nids', x: 'Le nid est détaché à la main ou à la **perche télescopique**, puis détruit de façon sécurisée pour que les poils ne se dispersent pas. Pour le pin, l’hiver est la bonne saison. Pour le chêne, c’est le printemps et l’été.' },
      { t: 'Nous préparons l’hiver prochain', x: 'Selon le cas, un écopiège autour du tronc ou un piège à phéromones pour l’été. Vous recevez des conseils sur le calendrier, les nichoirs à mésanges et les essences à planter. Le traitement est garanti **1 an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Villeparisis (77270) : cinq situations types et leur solution',
    cas: [
      { t: 'Situation type : le pin est au fond, le portail est étroit', x: 'Un pavillon mitoyen, deux nids à mi-hauteur, aucun accès pour un engin. La perche passe là où une nacelle ne passerait pas. Une photo de l’accès évite la mauvaise surprise : le technicien sait par où entrer et le devis tient compte du passage.' },
      { t: 'Situation type : deux jardins, deux pins, une seule visite', x: 'Le nid est chez l’un, mais le pin de l’autre en porte aussi. Les voisins nous écrivent ensemble et le devis couvre les deux arbres. Traiter un seul côté de la clôture laisserait descendre la seconde colonie au printemps.' },
      { t: 'Situation type : le chêne ombrage un parking de résidence', x: 'Une plaque de soie au-dessus des places de stationnement, en mai. Le syndic reçoit des photos, commande le retrait des nids et affiche une note dans le hall. Hauteur et nombre de nids déterminent le devis. Une **attestation d’intervention** complète le dossier de l’immeuble.' },
      { t: 'Situation type : la file sort sous le grillage', x: 'Mars, une procession traverse la limite entre deux terrains. On ne la pousse pas chez l’autre, on ne l’arrose pas. Chacun rentre son chien, le nid d’origine est recherché dans les arbres alentour, et l’endroit où les chenilles s’enterrent est noté pour ne pas y bêcher.' },
      { t: 'Situation type : le nid est vide et l’on croit l’affaire close', x: 'Une vieille boule grise pend encore en juin. Les occupantes sont parties, pas leurs poils : l’ARS Île-de-France prévient qu’ils irritent pendant plusieurs années. L’exterminateur la retire avec la même tenue de protection que pour un nid habité.' },
    ],
  },
  quiPaie: {
    titre: 'Rue, clôture, résidence : qui traite les chenilles processionnaires à Villeparisis ?',
    paras: [
      'La règle pratique tient en une phrase : on regarde où le tronc sort de terre. **Arbre dans un jardin** : son propriétaire fait venir une entreprise spécialisée. **Arbre de trottoir, de square ou d’école communale** : la commune fait intervenir des agents formés et équipés. Cette répartition est celle que décrit l’ARS Île-de-France. Pour les bords du canal ou d’une route départementale, décrivez l’endroit à la mairie, qui vous dira à quel service s’adresser.',
      'Dans une copropriété, la pelouse et ses arbres relèvent des parties communes : le syndic demande le devis et la dépense se partage. En location, prévenez le bailleur par écrit dès que vous voyez un nid. L’Insee compte **4 719 ménages locataires** à Villeparisis, dont 1 639 en logement HLM : pour eux, le bon interlocuteur est le gardien ou l’agence, avec une photo et le numéro du bâtiment. En cas de doute sur une facture, l’ADIL répond gratuitement.',
      'Et la loi ? Depuis le **décret du 25 avril 2022**, les processionnaires du pin et du chêne figurent parmi les espèces dont la prolifération nuit à la santé humaine. Le préfet peut fixer par arrêté des mesures de prévention ou de lutte, le maire les fait appliquer. Le ministère de la Santé cite la cour d’école et le parc municipal parmi les lieux où la destruction peut être imposée. Demandez en mairie si un arrêté vise votre secteur.',
    ],
  },
  faq: [
    { q: 'Le pin infesté est chez mon voisin à Villeparisis : puis-je faire retirer le nid ?', a: 'Pas sans son accord, puisque l’arbre lui appartient. Montrez-lui la photo et proposez-lui de demander un devis gratuit. Sans réponse, envoyez un courrier daté, informez la mairie, puis tournez-vous vers l’ADIL ou un conciliateur de justice. Nous n’intervenons sur une parcelle qu’avec l’accord de son propriétaire.' },
    { q: 'Combien coûte le retrait d’un nid dans un jardin du Boisparisis ou du Bois Fleuri ?', a: 'Comptez **dès 89 € TTC** si le nid est accessible et **149 € TTC** s’il faut la perche télescopique. Plusieurs arbres, un grand sujet à la nacelle ou une résidence : le prix est établi sur devis, gratuitement. Le détail est sur la page des [tarifs chenilles](/tarifs/chenilles-processionnaires).' },
    { q: 'Y a-t-il des chenilles processionnaires le long du canal de l’Ourcq à Villeparisis ?', a: 'C’est possible si des chênes ou des pins poussent sur la rive, mais aucune donnée publique ne recense de nids à cet endroit. Regardez les troncs en mai et la cime des conifères en hiver. Si vous voyez de la soie, notez le pont le plus proche et prévenez la mairie.' },
    { q: 'Je vais au marché avec mon chien : quel est le risque sur le trajet ?', a: 'Le risque vient des arbres sous lesquels vous passez, pas des étals. Entre janvier et mai, évitez de longer un pin avec un chien qui flaire tout. S’il se met à baver, si sa langue gonfle ou s’il respire mal, partez chez le vétérinaire sans attendre : c’est une **urgence**.' },
    { q: 'Les tilleuls et les platanes de nos rues peuvent-ils être colonisés ?', a: 'Non, pas par ces deux espèces. L’une vit sur les pins et parfois les cèdres, l’autre uniquement sur les chênes. Une toile dans un tilleul ou un platane a une autre origine. Envoyez une photo pour en avoir le cœur net avant de payer un traitement inutile.' },
    { q: 'Ma haie de thuyas porte une toile blanche : est-ce la processionnaire du pin ?', a: 'C’est peu probable, car le thuya ne figure pas parmi les arbres hôtes cités par l’ARS Île-de-France. Des araignées ou d’autres insectes tissent dans les haies. Ne glissez pas la main dedans pour vérifier : une photo nette suffit à nous orienter.' },
    { q: 'La ville a des bois sur son territoire : mon jardin est-il plus exposé ?', a: 'Un peu plus s’il touche une lisière et si vous avez un pin ou un chêne. Les processionnaires du pin se concentrent sur les bordures et les arbres isolés. Avec 11,3 % de forêts dans la commune, certains jardins peuvent être dans ce cas. Contrôlez vos arbres une fois en décembre et une fois en mai.' },
    { q: 'Les champs autour de Villeparisis abritent-ils des chenilles processionnaires ?', a: 'Non, une culture ne les nourrit pas : il leur faut un pin, un cèdre ou un chêne. Les champs jouent un autre rôle. En terrain dégagé, un arbre seul se voit de loin et le papillon femelle peut s’y diriger. Wikipédia évoque une dispersion de 5 à 6 km en milieu ouvert.' },
    { q: 'Que faire si un nid pend au-dessus du trottoir ?', a: 'Changez de trottoir et prévenez la mairie. Si l’arbre pousse derrière un muret, laissez aussi un mot à l’occupant avec la date. Précisez l’adresse, l’essence si vous la connaissez et la hauteur du nid. Ne tirez pas sur la branche, même si elle est basse.' },
    { q: 'Dans une cité de Villeparisis, à qui signaler un nid sur la pelouse ?', a: 'Au bailleur, par le gardien ou l’agence, avec une photo et le nom du bâtiment. Il organise le traitement des arbres de la résidence. Entre-temps, demandez qu’un périmètre soit posé autour du tronc et qu’aucune tonte n’ait lieu sous l’arbre.' },
    { q: 'Le parc Honoré-de-Balzac et le parc François-Mitterrand sont-ils surveillés ?', a: 'Pour le savoir, il faut interroger la mairie : ces deux parcs, que recense OpenStreetMap, sont des lieux publics et nous n’avons pas d’information sur leur surveillance. Si vous y remarquez une boule blanche dans un pin ou une plaque sur un chêne, transmettez une photo aux services municipaux.' },
    { q: 'Puis-je tailler moi-même la branche qui porte le nid ?', a: 'Non. Chaque secousse libère des poils invisibles, et vous vous trouvez juste dessous. Le nid reste irritant même déserté. Le recours à un professionnel est fortement recommandé par les autorités de santé. Si vous avez commencé, arrêtez, éloignez-vous et changez de vêtements.' },
    { q: 'Quand faut-il appeler pour un pin de jardin ?', a: 'Dès que vous voyez le nid, idéalement entre décembre et le début de février. Les chenilles sont alors regroupées à l’intérieur, et tout part d’un coup. Plus tard, elles peuvent être descendues : il reste à retirer le nid vide et à préparer la saison suivante.' },
    { q: 'Que valent les colliers posés autour du tronc ?', a: 'Un collier intercepte les chenilles du pin quand elles descendent, à condition d’être posé avant le départ. Il ne décroche pas les nids et ne protège pas du vent. Contre l’espèce du chêne, qui ne va pas s’enterrer au sol, il n’est pas la réponse : on retire le nid.' },
    { q: 'Combien de temps durent les démangeaisons après un contact ?', a: 'L’éruption apparaît en une à douze heures et peut durer de 10 à 18 jours, d’après l’ARS Auvergne-Rhône-Alpes. Prenez une douche, rincez bien les cheveux, lavez les vêtements au-dessus de 60 °C. Si l’œil est touché ou si la gêne s’aggrave, consultez un médecin.' },
    { q: 'Qui appeler en cas de réaction grave ?', a: 'Le **15** ou le **112** pour une gêne à respirer, un malaise ou un gonflement du visage ; le **114** est accessible aux personnes sourdes ou malentendantes. Pour un conseil sur un contact, le centre antipoison répond au 01 40 05 48 48.' },
    { q: 'Un pin entièrement dégarni va-t-il mourir ?', a: 'Non, en règle générale. Le ministère de l’Agriculture indique qu’une défoliation, même totale, ne tue pas l’arbre. L’abattage n’est donc pas la première solution. On retire les nids, on laisse le pin refaire ses aiguilles et on le surveille l’hiver suivant.' },
    { q: 'Travaillez-vous avec un produit pulvérisé dans les arbres ?', a: 'Non. Notre traitement est mécanique : retrait des nids, écopièges, pièges à phéromones, nichoirs. Une bactérie, le Bacillus thuringiensis, existe contre les jeunes chenilles, mais elle ne fait pas partie de nos prestations.' },
    { q: 'Intervenez-vous aussi autour de Villeparisis ?', a: 'Oui, vers Claye-Souilly à l’est comme du côté de Mitry, au-delà de la gare. Plus loin dans le département, sans limite commune avec Villeparisis, nous avons aussi des pages pour [Meaux](/chenilles-processionnaires/meaux), au bout de l’ancienne route nationale 3, et pour [Chelles](/chenilles-processionnaires/chelles).' },
    { q: 'Peut-on vous joindre un dimanche pour une procession ?', a: 'Oui, nous répondons 7j/7, soirs et week-ends compris, au **07 68 07 72 19** ou par WhatsApp. Dites où se trouve la file, s’il y a des enfants ou des animaux, et si vous avez vu un nid. Nous vous indiquons quoi faire, quoi ne pas toucher, et nous préparons le traitement.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_VP, WIKI_VP, IGN_BDFORET, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, WIKI_PIN, WIKI_CHENE, PARIS_CHENILLES, SENAT_DECRET],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Villeparisis (77270) : l’essentiel avant d’appeler',
      points: [
        '**Deux arbres seulement** à examiner : le pin (parfois le cèdre) et le chêne. Tilleuls, platanes et thuyas sont hors de cause.',
        '**Deux saisons** : de janvier à mai sous les pins, d’avril à juillet sous les chênes (ARS Île-de-France).',
        '**La limite de propriété** décide de tout : jardin privé, partie commune ou espace public.',
        '**Prix** : dès 89 € TTC pour un nid accessible, 149 € TTC à la perche, sur devis pour les grands arbres.',
        '**Ne rien secouer** : ni branche, ni nid, ni file de chenilles, même vide ou immobile.',
        '**Un chien qui bave** après une promenade sous les pins doit voir un vétérinaire sans délai.',
        '**Garantie 1 an**, devis gratuit sur photo, équipe joignable 7j/7.',
      ],
    },
    barometre: 'Les nombres de logements viennent du recensement de l’Insee et ne mesurent ni les jardins ni les nids. Les dates et les effets sur la santé proviennent des agences régionales de santé et du ministère de l’Agriculture. Pour voir le cycle mois par mois : [cycle et dangers des processionnaires](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Envie de voir la perche au travail ? Notre vidéo a été tournée à Versailles (78), sur un pin puis sur des cèdres, sans nacelle. Pour comprendre pourquoi le chêne demande d’autres gestes, lisez [le retrait manuel d’un nid sur le chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    methodes: {
      titre: 'Élimination des nids, colliers, pièges : quelle méthode de chaque côté de la clôture ?',
      intro: 'Le choix dépend de l’espèce, de la saison et de la place disponible au pied de l’arbre. Voici cinq réponses, avec leurs limites.',
      items: [
        { t: 'L’échenillage à la main ou à la perche', x: 'C’est la base de notre traitement : le nid est décroché, puis détruit. Il convient au pin de jardin, l’hiver, et au chêne pendant la belle saison. Sa limite : la hauteur. Au-delà de la perche, on passe à la nacelle, sur devis.' },
        { t: 'L’écopiège contre la descente', x: 'Ce collier ceinture le tronc du pin et capture les chenilles en route vers le sol. Il a du sens quand un nid reste hors de portée. Il faut l’installer avant la fin de l’hiver, sur un tronc dont on peut faire le tour, y compris côté voisin.' },
        { t: 'Le piège à phéromones, l’été', x: 'Il attire les papillons mâles et réduit les accouplements. Seul, il ne protège pas un arbre : il complète le retrait des nids de l’hiver, surtout si d’autres pins poussent dans la rue.' },
        { t: 'Le nichoir à mésanges', x: 'Une mésange peut manger jusqu’à 500 chenilles par jour, selon la Ville de Paris. Un petit jardin peut en accueillir un, loin des chats. C’est un soutien, pas un traitement.' },
        { t: 'La plantation réfléchie', x: 'Remplacer un pin malade par une autre essence supprime l’hôte. Avant de décider, montrez-nous l’emplacement : la distance avec la terrasse et la maison d’à côté compte autant que l’arbre.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos chenilles processionnaires à Allo Nuisible IDF à Villeparisis',
      items: [
        { t: 'Une réponse claire sur photo', x: 'Pin, chêne ou fausse alerte : nous le disons, même si aucune intervention n’est nécessaire.' },
        { t: 'Un tarif affiché', x: '89 € TTC pour un nid accessible, 149 € TTC à la perche. Au-delà, un devis écrit et gratuit.' },
        { t: 'Des gestes adaptés aux petits terrains', x: 'La perche télescopique travaille depuis le sol, sans engin sur la pelouse.' },
        { t: 'Une tenue complète', x: 'Combinaison, gants, masque et lunettes : le technicien se protège, et vous restez à distance.' },
        { t: 'Des papiers utiles', x: 'Syndics et bailleurs peuvent demander une attestation d’intervention.' },
        { t: 'Le même contact pour vos autres soucis de jardin', x: 'Une activité dans un mur ou une haie en été ? Voyez les [nids de guêpes à Villeparisis](/destruction-nid-guepes/villeparisis).' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Villeparisis : protéger les deux côtés de la clôture',
      faire: [
        'Prévenir le **voisin** dont le jardin touche l’arbre.',
        'Fermer les **fenêtres** exposées au vent venant du nid.',
        'Garder le **chien et le chat** à l’intérieur ou de l’autre côté de la maison.',
        'Déplacer **jouets, gamelles et linge** loin de l’arbre.',
        'Prendre une photo **au zoom**, sans passer sous les branches.',
      ],
      eviter: [
        'Passer la **tondeuse** ou le souffleur près d’une procession.',
        'Repousser les chenilles sous le **grillage**.',
        'Diriger le **jet d’eau** vers le nid.',
        'Tailler la **haie** qui pousse sous l’arbre touché.',
        'Ramasser un cocon tombé, même **sec et vide**.',
      ],
      note: 'Vous vous êtes approché ? Ne vous frottez pas les yeux, douchez-vous et lavez vos habits à part. La suite des bons gestes est dans [traitement et prévention des chenilles processionnaires](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Villeparisis, le prix dépend de ce que l’on voit et de ce que l’on atteint. Un nid à hauteur d’escabeau dans un pin de jardin coûte moins cher qu’une série de nids dans un grand chêne de résidence. Précisez la hauteur de l’arbre, le nombre de nids et la largeur du passage : le devis est gratuit.',
    garantie: {
      titre: 'Un an de garantie après le traitement d’un arbre à Villeparisis',
      paras: [
        'Le traitement des chenilles processionnaires est garanti un an. Gardez le devis et une photo de l’arbre après notre passage : si une boule réapparaît, la comparaison est immédiate et la discussion aussi.',
        'Soyons honnêtes sur ce qu’une garantie ne change pas : un papillon venu d’un autre jardin peut pondre l’été suivant sur un arbre nettoyé. Aucune lutte n’empêche une nouvelle pullulation, écrit le ministère de l’Agriculture. C’est pourquoi nous insistons sur le contrôle de décembre.',
      ],
    },
    pros: {
      titre: 'Copropriétés, bailleurs et entreprises de Villeparisis : gérer les arbres à chenilles',
      intro: 'Pelouse commune, parking planté, abords d’un magasin : dès que du public passe sous un arbre, une décision s’impose. Nous établissons un devis pour l’ensemble du site plutôt qu’arbre par arbre.',
      items: [
        { t: 'Syndics du Boisparisis et des résidences du centre', x: 'Faites photographier les conifères et les chênes avant l’assemblée générale. Joignez ces images au devis de traitement : le vote porte alors sur un problème que chacun a vu.' },
        { t: 'Bailleurs et gardiens', x: 'Un gardien qui connaît la boule blanche du pin évite des mois d’exposition. Nous lui montrons quoi regarder et remettons une attestation après le traitement.' },
        { t: 'Commerces et bureaux des parcs d’activités', x: 'L’Ambrésis, Salengro ou Sud-Montzaigle : si un pin borde votre parking, choisissez avec nous un horaire où la clientèle est absente.' },
        { t: 'Restaurants avec terrasse, foyers et Ehpad', x: 'Tables, bancs et fauteuils ne se placent pas sous un arbre touché. On déplace d’abord les personnes, on traite ensuite.' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des chenilles processionnaires à Villeparisis : cinq rendez-vous dans l’année',
      items: [
        { t: 'Décembre : le tour de clôture', x: 'Dix minutes, les yeux en l’air, chez soi puis depuis le trottoir. Les nids blancs ressortent dans le vert des aiguilles.' },
        { t: 'Fin janvier : la décision', x: 'C’est la bonne période de traitement pour le pin. Un nid trop haut justifie un écopiège autour du tronc.' },
        { t: 'Mai : le tronc des chênes', x: 'Faites le tour complet, y compris de la face cachée par la haie ou l’abri de jardin.' },
        { t: 'Juillet et août : les papillons', x: 'Ils volent la nuit. C’est la saison des pièges à phéromones près des pins touchés l’année précédente.' },
        { t: 'Automne : les nichoirs', x: 'Installez-les avant l’hiver pour que les mésanges les repèrent, et parlez-en à vos voisins : à plusieurs jardins, l’effort compte davantage.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Villeparisis (77270) : qui prévenir, dans quel ordre',
      paras: [
        'D’abord la personne ou l’animal, ensuite l’arbre. Une respiration difficile, un visage qui enfle : composez le **15** ou le **112**. Un chien à la langue gonflée part chez le vétérinaire, sans qu’on lui frotte la gueule, et on le manipule avec des gants. Le centre antipoison vétérinaire répond au 04 78 87 10 40.',
        'Une fois tout le monde à l’abri, appelez le **07 68 07 72 19** ou envoyez la photo par WhatsApp, y compris le week-end. Notre **exterminateur** identifie l’espèce, vous donne les consignes et fixe avec vous le rendez-vous du **traitement d’urgence**. Si l’arbre est public, la mairie doit être prévenue en même temps.',
      ],
    },
    mairieNote: 'Un nid sur un arbre de rue, dans un parc ou près d’une école publique de Villeparisis se signale à la mairie, avec l’adresse, une photo et la date. L’ARS Île-de-France rappelle qu’un dispositif national de signalement existe aussi.',
  },
}
export default fiche
