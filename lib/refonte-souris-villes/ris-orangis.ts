import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Ris-Orangis, refonte du 23/12/2026. Angle : la verticale. Une ville en pente (32 à 82 m), trois logements sur quatre en
// appartement, un parc bâti pour moitié entre 1946 et 1970 : la souris passe d’un étage à l’autre. Faits : geo.api (91521),
// Insee RP 2023, article Wikipédia (dossier derat-blocs). Seule limitrophe avec page souris : Évry-Courcouronnes.
const GEO = geo('91521', 'Ris-Orangis')
const WIKI_VILLE = wiki('Ris-Orangis', 'relief, Seine, lac des Docks, aqueducs, quartiers, gares, réunion de Ris et d’Orangis, occupation des sols, communes limitrophes')
const INSEE_RIS = { label: 'Insee, dossier complet, Ris-Orangis (91521) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91521' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Le bruit vient d’en haut, les crottes sont sous l’évier et la voisine du dessous a posé un piège la semaine dernière. Dans une ville où près de trois logements sur quatre sont des appartements, une souris se cherche à la verticale. À Ris-Orangis, nous suivons sa colonne, étage par étage, avant de lui fermer le chemin.',
  societe: {
    titre: 'Société de dératisation à Ris-Orangis (91130) : suivre la souris d’un étage à l’autre',
    paras: [
      'Ris était le village de la vallée, Orangis celui du plateau. Réunis en **1793** (Wikipédia), ils forment une ville en pente, de **32 mètres** au bord de la Seine à **82 mètres** près de l’ancien hippodrome. Elle compte **31 189 habitants** sur **8,36 km²** (Insee). Cette dénivellation, on la retrouve à l’intérieur des murs : ici, la souris dispose de plusieurs niveaux à parcourir. Elle monte, descend, change de palier sans jamais emprunter l’escalier.',
      'En 2023, l’Insee dénombrait **9 109 appartements** et **3 294 maisons**. Dans un immeuble, traiter une cuisine sans regarder ce qui la relie aux autres revient à écoper une barque percée. Notre **société de dératisation** commence donc par trois questions : à quel étage, dans quelle pièce, au-dessus et au-dessous de qui ? Les réponses désignent la gaine, le vide ou le plancher à inspecter, puis le traitement s’organise dans le bon ordre.',
      'L’équipe se déplace depuis Saint-Maurice, y compris en soirée et le week-end, avec des techniciens **Certibiocide**. Si vous avez vu un animal long et lourd dans un local à poubelles ou sur une berge, consultez [dératisation à Ris-Orangis](/deratisation/ris-orangis). Des boutons aux jambes et un chien qui se gratte orientent plutôt vers [les puces à Ris-Orangis](/puces/ris-orangis).',
    ],
  },
  chiffres: [
    { valeur: '73,1 %', texte: 'des logements de Ris-Orangis sont des appartements (Insee, 2023). Un plancher pour l’un, un plafond pour l’autre : le moindre passage autour d’un tuyau concerne deux foyers.', source: INSEE_RIS },
    { valeur: '52,4 %', texte: 'des résidences principales ont été terminées entre 1946 et 1970 (Insee, 2023), soit 6 076 logements. En plus de cinquante ans, une gaine a pu être ouverte, modifiée, puis mal refermée.', source: INSEE_RIS },
    { valeur: '25 cm', texte: 'c’est la hauteur qu’une souris atteint d’un bond, selon l’université du Nebraska. Une marche d’escalier ne la gêne pas, et un sac posé sur une chaise basse non plus.', source: NEBRASKA_G1105 },
    { valeur: '5 à 6 semaines', texte: 'suffisent à un souriceau pour devenir adulte (université de Californie). Entre deux réunions de copropriété, une nouvelle génération peut déjà avoir changé d’étage.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Ris-Orangis : de la Seine au plateau, la ville lue de bas en haut',
    intro: 'La commune descend vers le fleuve par paliers : le plateau et ses grands ensembles, la nationale 7, le coteau, puis les docks. Trois gares du RER D la desservent. Nous la remontons à l’envers, du plus bas au plus haut, en indiquant ce qui change pour la recherche des souris.',
    zones: [
      {
        nom: 'Les Docks de Ris et la gare, au niveau du fleuve',
        texte: 'Entre les **Docks de Ris** et le Val de Ris, la gare dessert la partie basse de la ville. À côté, le **lac des Docks**, ancienne réserve d’eau contre l’incendie de la zone industrielle, a été réaménagé en 2013 (Wikipédia). Dans ce secteur, nos contrôles partent du sol : porte de parking, local à vélos, arrivée des réseaux, trappe de rez-de-chaussée. Un seuil abîmé en bas peut ouvrir la voie à tout l’escalier. Avant de parler d’appartement infesté, nous vérifions donc comment on entre dans l’immeuble quand on mesure quelques centimètres.',
        photo: photoVille('ris-orangis', 'gare.jpg', 'Le bâtiment voyageurs de la gare de Ris-Orangis', 'La **gare de Ris-Orangis**, dans la partie basse de la ville : pour les logements voisins, l’inspection débute au rez-de-chaussée, porte après porte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Ris_Orangis_-_Ris-Orangis_(FR91)_-_2023-10-21_-_1.jpg'),
      },
      {
        nom: 'Les Hameaux de la Roche et le Parc de Fromont',
        texte: 'Au nord de la nationale 7, ces deux quartiers (cités par Wikipédia) se trouvent du côté où le terrain descend vers la Seine. Dans un logement à flanc de coteau, un même niveau peut être enterré côté rue et ouvert côté jardin. La souris peut alors entrer par le bas et ressortir à l’étage principal, derrière la chaudière ou le ballon d’eau chaude. En hiver, la chaleur d’un local technique suffit à la retenir. Nous inspectons d’abord la façade la plus basse, puis chaque traversée de dalle jusqu’à la cuisine.',
        photo: photoVille('ris-orangis', 'hameaux-roche.jpg', 'Rue enneigée de nuit éclairée par des lampadaires, vue depuis un balcon décoré d’une guirlande, aux Hameaux de la Roche à Ris-Orangis', 'Les **Hameaux de la Roche** sous la neige : c’est par un soir pareil qu’un logement chauffé devient la meilleure adresse du quartier pour une souris.', 'Romu91', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Neige_Hameaux_de_la_Roche_-_18_décembre_2010_-_panoramio.jpg'),
      },
      {
        nom: 'Orangis, le Plateau et le Moulin à Vent',
        texte: 'Là-haut, l’ancien village d’**Orangis** garde un château, des bâtiments de ferme et un pigeonnier. Autour, la ville a poussé vite dans les années 1960, avec les grands ensembles du **Plateau** et du **Moulin à Vent** (Wikipédia). Pour un appartement de cette génération, nous ouvrons la trappe des sanitaires, regardons derrière la baignoire et suivons les tuyaux de chauffage dans les angles. Si plusieurs paliers sont touchés, le bon périmètre de traitement est la colonne entière, à organiser avec le bailleur ou le syndic.',
        photo: photoVille('ris-orangis', 'domaine-orangis.jpg', 'Le pigeonnier rond et les bâtiments de la ferme du château d’Orangis à Ris-Orangis', 'Le **pigeonnier** et la ferme du château d’Orangis : dans une dépendance ancienne chez un particulier, nous examinons le pied des murs et la charpente.', 'Parisette', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Domaine_d%27orangis_%283%29.JPG'),
      },
      {
        nom: 'La Ferme du Temple, l’aqueduc et le Bois de l’Épine',
        texte: 'Au sud-ouest, les **aqueducs de la Vanne et du Loing** traversent la commune ; une voie verte accompagne la Vanne entre deux talus très végétalisés. Plus loin, au-delà de l’autoroute, s’étend la zone d’activités du **Bois de l’Épine** (Wikipédia). Deux mondes, deux méthodes : dans un pavillon proche d’un talus, nous surveillons l’abri, la terrasse sur plots et le garage ; dans un local professionnel, les quais, les palettes et la salle de pause. Une photo précise si le visiteur est une souris ou un mulot.',
        photo: photoVille('ris-orangis', 'voie-verte-vanne.jpg', 'Voie verte de terre battue entre des talus couverts de végétation dense, le long de l’aqueduc de la Vanne à Ris-Orangis', 'La **voie verte de l’aqueduc** : si votre clôture donne sur un talus aussi touffu, gardez le pied de la maison dégagé pour ne pas offrir un tunnel de verdure.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_Verte_Aqueduc_Vanne_-_Ris-Orangis_(FR91)_-_2024-05-18_-_1.jpg'),
      },
      {
        nom: 'Grand Bourg et le chemin de l’Écorne-Bœuf',
        texte: 'À la limite d’Évry-Courcouronnes, **Grand Bourg** est un secteur de pavillons partagé entre les deux communes, avec sa propre gare. Le chemin de l’**Écorne-Bœuf** y sert de frontière (Wikipédia). Dans une maison, la verticale existe aussi : cave ou vide sanitaire, rez-de-chaussée, combles. Une souris entrée par une grille basse peut s’installer sous la laine isolante et ne descendre que pour manger. Nous demandons toujours l’accès aux combles, même si les traces ne se voient que dans la cuisine.',
        photo: photoVille('ris-orangis', 'ecorne-boeuf.jpg', 'Chemin de l’Écorne-Bœuf entre un haut mur de meulière couvert de mousse et une palissade de bois, à Ris-Orangis', 'Le chemin de l’**Écorne-Bœuf** et son mur de meulière : dans une clôture ancienne, chaque pierre descellée peut abriter une souris avant qu’elle ne gagne la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Écorne_Bœuf_-_Ris-Orangis_(FR91)_-_2023-10-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Une souris à l’étage ? Les signes à relever dans un logement de Ris-Orangis',
    intro: 'En appartement, les bruits trompent : un tuyau claque, un voisin déplace une chaise, le plancher répercute tout. Les indices matériels sont plus fiables. Prenez une lampe, commencez par la cuisine, puis suivez les murs jusqu’aux pièces d’eau.',
    items: [
      {
        nom: 'Une silhouette au ras du mur',
        texte: 'Vous l’avez vue une seconde, collée à la plinthe. Une souris adulte mesure **13 à 18 cm** avec la queue, celle-ci comptant pour 7,5 à 10 cm (université de Californie), et ne pèse que **11 à 30 g** d’après Wikipédia. Ce faible poids lui permet de circuler sur un câble ou un tuyau. Un animal vu de jour en plein milieu d’une pièce, plus gros et plus lent, mérite une vérification : [reconnaître un rat d’une souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : sur un palier comme dans une cave de Ris-Orangis, elle garde un flanc contre la paroi, et c’est là que se posent les pièges.' },
      },
      {
        nom: 'Des crottes au pied des tuyaux',
        texte: 'Elles ont la taille d’un grain de riz, **3 à 6 mm**, et s’accumulent vite : jusqu’à **75 en une journée** pour une seule bête (université du Nebraska). Leur place parle. Sous l’évier, la souris arrive par l’évacuation ; derrière la cuvette, par la colonne ; au-dessus des placards hauts, par le plafond. Notez l’endroit avant tout ménage. La **salmonellose** et la **leptospirose** font partie des maladies liées à cet animal : gants obligatoires.',
        photo: { ...PH_CROTTES, legende: 'Des **crottes** comparées à des pièces de 10 et 20 centimes : relevées près d’un tuyau, elles aident à trouver par où arrive la souris.' },
      },
      {
        nom: 'Un placard visité, une odeur de musc',
        texte: 'Sachets percés, boîte de céréales réduite en confettis, parfum animal quand on ouvre la porte : le garde-manger est déjà sur sa tournée. Le nid, une boule de papier, de tissu ou d’isolant effiloché, se trouve à moins de **9 mètres** en règle générale. En appartement, cela peut vouloir dire chez vous, sur le palier ou chez le voisin. Pour parer au plus pressé : [une souris dans la cuisine, que faire](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Des traces **dans l’angle d’un placard** : la cloison du fond donne parfois sur une gaine, d’où l’intérêt de démonter le panneau avant de reboucher.' },
      },
      {
        nom: 'Le jour autour d’une canalisation',
        texte: 'Dans un immeuble, l’entrée tient à peu de chose : un tuyau de 4 cm dans un trou de 6. Un écart de **6 mm** suffit. Démontez la rosace, éclairez, regardez si la lumière se perd. L’élimination durable passe par une collerette et un remplissage que l’animal ne rongera pas, **cuivre**, **inox** ou **mortier** (université du Nebraska). Si les grattements viennent de la paroi, lisez [souris dans les murs et les cloisons](/blog/souris-dans-les-murs-cloisons).',
        photo: { ...PH_FENTE, legende: 'Une **souris glissée dans un interstice** : remplacez la pierre par un tuyau et le mur par une dalle, vous avez le passage typique entre deux étages.' },
      },
    ],
  },
  local: {
    titre: 'Souris à Ris-Orangis : ce que racontent les étages, les enfants, la pente et les bois',
    paras: [
      'La ville a grandi d’un bloc. Le recensement de 1968 y trouvait **7 841 logements**, celui de 2023 en compte **12 465** (Insee), et l’arrivée de l’autoroute et de deux lignes de RER a porté cette poussée, note Wikipédia. Des immeubles construits à la même période vieillissent ensemble : des joints peuvent sécher, des trappes se déformer, des tuyaux être remplacés à des dates différentes selon les paliers. Chaque réparation isolée peut laisser un jour dans la dalle, invisible depuis le logement.',
      'Les familles y sont bien présentes : les moins de 15 ans représentent **24,1 %** de la population (Insee, 2023). Goûters, biberons, paquets entamés, chambre où l’on mange un biscuit : les occasions de miettes se multiplient, et le choix du matériel aussi doit en tenir compte. Chez de jeunes enfants, nous travaillons avec des dispositifs cachés ou verrouillés, et nous expliquons aux parents ce qu’il ne faut pas toucher. Un traitement réussi est aussi un traitement que la maison supporte.',
      'Autour, le vert n’est jamais loin. En 2017, terres cultivées, forêts et milieux proches couvraient **29,92 %** du territoire (Wikipédia), et deux lieux-dits s’appellent toujours Bois du Temple et Bois du Kiosque. Pour un pavillon ou un rez-de-jardin, l’automne est le moment de vérifier les bas de porte. Une souris dehors vit moins d’un an ; à l’abri d’un bâtiment, deux ou trois. Elle a donc tout à gagner à trouver une grille cassée.',
      'Enfin, la moitié des ménages (**50,0 %**) sont installés depuis au moins dix ans, et 9,2 % depuis moins de deux ans (Insee, 2023). Les premiers connaissent l’historique de l’escalier, les seconds apportent des cartons et découvrent les défauts du logement. Faites-les se parler : savoir qu’un appartement a déjà été traité, ou qu’une cuisine vient d’être refaite deux étages plus bas, nous fait gagner un temps précieux au moment de l’inspection.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Ris-Orangis (91130) : du palier à la colonne, notre ordre de marche',
    etapes: [
      { t: 'Situer', x: 'Vous nous donnez l’étage, la pièce et une photo par WhatsApp, ou vous appelez le **07 68 07 72 19**. Le tarif commence **à 120 € TTC pour un appartement**. Une maison, une colonne d’immeuble ou un local professionnel reçoit un devis gratuit ; la [page des prix](/tarifs/deratisation) en donne le détail.' },
      { t: 'Remonter la piste', x: 'Le technicien part de l’endroit où les crottes sont le plus denses et progresse vers le tuyau, la trappe ou la plinthe d’où elles viennent. Dans une copropriété, il demande à voir aussi les parties communes accessibles, du sous-sol au dernier palier.' },
      { t: 'Capturer', x: 'Les pièges se placent par deux contre les parois, à moins de trois mètres les uns des autres. Plaques engluées dans les recoins secs, modèles connectés dans les locaux fermés, postes d’appâtage sous clé si la situation l’exige. L’option [sans raticide avec l’Ekomille](/services/deratisation-ecologique) peut être retenue.' },
      { t: 'Isoler le logement', x: 'Quand les prises cessent, nous rebouchons les traversées repérées pour que votre appartement ne communique plus avec le reste. Un second passage est programmé si besoin, selon le devis. Une attestation vous est délivrée et la **garantie court pendant un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Ris-Orangis (91130) : cinq cas types, du sous-sol aux combles',
    cas: [
      { t: 'Au rez-de-chaussée : la porte du parking', x: 'Des traces dans l’entrée, rien dans les étages. Le balai du bas de porte est usé et un local à vélos sert de relais. Traitement du logement et du local, remplacement du joint à demander au syndic, puis contrôle du faux plafond.' },
      { t: 'Au troisième : deux cuisines dos à dos', x: 'Deux voisins de palier entendent le même grattement, chacun accuse l’autre. La souris vit dans la gaine qui sépare les deux éviers. On piège des deux côtés le même jour et l’on ferme les deux traversées, sinon elle se contente de changer d’assiette.' },
      { t: 'Au dernier étage : le faux plafond', x: 'Courses rapides au-dessus de la chambre, crottes sur un caisson de ventilation. Nous cherchons une trappe, posons des pièges à plat sur un support stable et vérifions la sortie des conduits. L’accès au toit relève du gestionnaire.' },
      { t: 'En pavillon : la chambre sous les combles', x: 'L’isolant est creusé de galeries et un sac de couture a servi à garnir le nid. Le traitement couvre le grenier et le garage : pièges, retrait des matières souillées avec protection, puis grille fine sur la ventilation basse par laquelle tout a commencé.' },
      { t: 'En zone d’activités : la salle de pause', x: 'Un distributeur, des tiroirs à gâteaux, une palette de café : la souris loge à l’entrepôt et dîne au bureau. Nous séparons les deux espaces par un colmatage soigné et plaçons les pièges le long des cloisons, hors du passage des équipes.' },
    ],
  },
  quiPaie: {
    titre: 'Immeuble, HLM ou pavillon à Ris-Orangis : qui prend en charge le traitement des souris ?',
    paras: [
      'La ville est partagée en deux : **50,1 %** de ménages propriétaires, **49,0 %** de locataires (Insee, 2023). Un propriétaire qui habite chez lui règle l’intervention dans ses murs. Dans une copropriété, dès que la souris emprunte la gaine, la cave ou le hall, il faut prévenir le syndic pour qu’il traite ce qui appartient à tous.',
      'Un locataire, lui, s’adresse à son bailleur. La loi du 6 juillet 1989 (article 6) exige un logement sans infestation, et l’absence d’animaux nuisibles compte parmi les conditions du logement décent. Un courrier daté, avec l’étage, la pièce et des images, vaut mieux qu’un appel. Les locataires d’un logement social, **29,1 %** des ménages selon l’Insee, écrivent à leur organisme. L’ADIL ou un conciliateur de justice peut vous orienter en cas de désaccord.',
      'La dératisation des parties communes entre dans les charges récupérables listées par Service-public.fr : le bailleur peut donc la répercuter. Raison de plus pour agir groupés : pour se débarrasser des souris d’un escalier, un traitement préparé en commun vaut mieux que cinq appels dispersés. À lire avant d’écrire au syndic : [location, copropriété : qui paie les nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Je vis au cinquième étage au Plateau : une souris peut-elle vraiment monter jusque-là ?', a: 'Oui. Elle ne passe pas par la façade mais par l’intérieur, le long des tuyaux et des câbles, là où une dalle a été percée sans être rebouchée. L’étage ne protège donc pas. Regardez en premier sous l’évier, derrière les WC et autour des arrivées de chauffage.' },
    { q: 'Quel est le prix d’un traitement anti-souris à Ris-Orangis ?', a: 'En appartement, **dès 120 € TTC**. Pour une maison, plusieurs logements d’une même colonne ou un local d’activité, nous établissons un devis gratuit, à partir de photos ou après une visite. Retrouvez les cas de figure sur la page [prix de la dératisation](/tarifs/deratisation).' },
    { q: 'Mon voisin du dessous refuse de traiter : mon appartement peut-il quand même être protégé ?', a: 'Oui, en grande partie. Nous fermons les traversées entre son logement et le vôtre, puis nous capturons les souris déjà passées. L’idéal reste un traitement commun. Écrivez au syndic ou au bailleur avec les dates de vos observations, il est mieux placé que vous pour convaincre.' },
    { q: 'Habiter à côté du lac des Docks ou de la Seine expose-t-il davantage aux souris ?', a: 'Pas du fait de l’eau, dont la souris se passe. La berge concerne surtout le rat, et la page [dératisation à Ris-Orangis](/deratisation/ris-orangis) lui est consacrée. Autour de chez vous, surveillez plutôt les sacs-poubelle, les graines jetées aux oiseaux et la porte du parking.' },
    { q: 'La voie verte de l’aqueduc longe mon jardin : quelles précautions prendre ?', a: 'Laissez une bande sans végétation contre la maison, relevez les objets stockés sous la terrasse et fermez la grille du vide sanitaire avec une maille de 6 mm. Si un petit rongeur passe malgré tout, photographiez-le : la proximité d’un talus rend le mulot plausible.' },
    { q: 'À Grand Bourg, je suis à cheval sur deux communes : qui intervient ?', a: 'Nous, des deux côtés de la limite. Que votre adresse soit à Ris-Orangis ou à [Évry-Courcouronnes](/souris/evry-courcouronnes), la méthode et les conditions sont identiques. Seule change la mairie à prévenir si le problème vient de la voie publique.' },
    { q: 'Des souris au Moulin à Vent : faut-il appeler le bailleur ou une entreprise ?', a: 'Si vous louez, commencez par le bailleur, par écrit, et demandez que la colonne soit vérifiée. Si vous êtes propriétaire de votre appartement, vous pouvez nous appeler directement pour vos pièces et alerter le syndic en parallèle pour le reste de l’immeuble.' },
    { q: 'Comment savoir si la souris vient de chez moi ou de l’étage voisin ?', a: 'Nettoyez toutes les crottes à l’humide un soir, puis regardez le lendemain où elles réapparaissent en premier. Si c’est au pied d’un tuyau, l’arrivée se fait par la gaine. Si c’est autour d’un meuble chargé de tissus ou de papier, le nid est peut-être dans la pièce.' },
    { q: 'Une souris peut-elle passer par la bouche de ventilation ?', a: 'Elle peut circuler sur un conduit ou dans le vide qui l’entoure, moins facilement par une bouche en bon état. Ne la bouchez jamais, l’air doit passer. Demandez plutôt le contrôle de la collerette et signalez au gestionnaire une gaine déboîtée.' },
    { q: 'Je suis assistante maternelle à domicile : quelle méthode choisir ?', a: 'Une méthode sans appât accessible : pièges enfermés ou placés derrière des meubles fixes, rebouchage rapide, nettoyage désinfectant. Nous pouvons venir en dehors des heures d’accueil. Dites-nous quelles pièces servent aux enfants, afin de garder tout matériel hors de ces espaces.' },
    { q: 'Mon entreprise est au Bois de l’Épine : pouvez-vous venir hors des heures de bureau ?', a: 'Oui, nous travaillons aussi le soir et le week-end. Pour un local de ce secteur, prévoyez l’accès aux réserves, aux quais et à la cuisine du personnel. L’intervention se fait sur devis, avec une attestation que vous pouvez conserver avec vos documents d’hygiène.' },
    { q: 'Des travaux dans l’immeuble ont commencé, puis des souris sont arrivées : hasard ?', a: 'Peut-être pas. Percer une dalle ou déposer une cloison ouvre des chemins et dérange les occupants discrets de la gaine. Demandez que chaque traversée soit rebouchée avant la fin du chantier. Notre article [par où entrent les souris](/blog/souris-par-ou-entrent-elles) fournit une liste à remettre à l’artisan.' },
    { q: 'Où installer mes propres pièges dans un petit appartement ?', a: 'Sous l’évier, derrière le réfrigérateur et le long du mur où vous avez vu des crottes, toujours perpendiculaires à la paroi. Deux pièges proches valent mieux qu’un seul au centre. Le guide [où poser un piège à souris](/blog/ou-poser-piege-a-souris) montre les erreurs à éviter.' },
    { q: 'Que faire si une souris est collée sur une plaque et encore vivante ?', a: 'Ne la touchez pas à mains nues et tenez les enfants à distance. Appelez-nous si nous avons posé la plaque, nous vous dirons comment procéder. Si cette perspective vous gêne, demandez dès le départ un dispositif à pièges mécaniques.' },
    { q: 'Le chien peut-il rester dans l’appartement pendant le traitement ?', a: 'Oui, à condition de nous prévenir. Les appâts, s’il y en a, sont enfermés dans un poste à clé, et les pièges se placent là où un museau n’arrive pas. Rangez sa gamelle après le repas : des croquettes à disposition concurrencent les meilleurs appâts.' },
    { q: 'Comment nettoyer le dessous de l’évier après le passage des souris ?', a: 'Ouvrez les fenêtres une demi-heure, enfilez des gants, puis imbibez les crottes d’une solution de Javel (une dose pour neuf doses d’eau). Laissez agir cinq minutes et ramassez avec un essuie-tout. Les CDC américains déconseillent de balayer ou d’aspirer, car la poussière souillée se disperse.' },
    { q: 'Vous déplacez-vous en urgence à Ris-Orangis le week-end ?', a: 'Oui, sept jours sur sept, soirs compris. Une souris dans une chambre d’enfant, un fil électrique mordu ou une cuisine professionnelle touchée sont des situations à signaler dès le début de l’appel. Nous vous donnons les premiers gestes et organisons la venue du technicien.' },
    { q: 'Un propriétaire bailleur peut-il vous commander l’intervention à distance ?', a: 'Oui. Envoyez-nous l’adresse, l’étage et le contact de l’occupant ; le devis et l’attestation vous seront adressés. Prévenez votre locataire pour qu’il dégage l’évier, les placards bas et la trappe des sanitaires. Le même traitement peut être étendu à un second lot de l’immeuble.' },
    { q: 'Quelles communes autour de Ris-Orangis desservez-vous pour les souris ?', a: 'Au sud-est, [Évry-Courcouronnes](/souris/evry-courcouronnes). La commune touche aussi Draveil et Soisy-sur-Seine sur l’autre rive, Grigny, Fleury-Mérogis et Bondoufle. Toutes dépendent de notre secteur [souris dans l’Essonne](/souris/essonne), avec les mêmes techniciens.' },
    { q: 'La garantie d’un an s’applique-t-elle si la souris revient d’un autre étage ?', a: 'Appelez-nous dès que vous voyez une trace : nous vérifions si le passage traité a cédé ou si un autre s’est ouvert. La garantie dure un an, selon les conditions du devis. Si toute la colonne est touchée, notre attestation vous aidera à présenter la situation au gestionnaire.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_RIS, WIKI_VILLE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à Ris-Orangis (91130) : sept repères, du plus simple au plus utile',
      points: [
        '**Où regarder** : au pied des tuyaux, avant de regarder au milieu des pièces.',
        '**Qui prévenir** : les voisins du dessus, du dessous et du même palier.',
        '**À partir de quel trou** : 6 mm, soit moins que l’épaisseur d’un petit doigt.',
        '**Quoi garder** : une photo des crottes, avec l’étage et la date.',
        '**Combien** : dès 120 € TTC par appartement, sur devis dans les autres cas.',
        '**Comment** : captures d’abord, rebouchage des traversées ensuite.',
        '**Et après** : attestation, puis garantie d’un an.',
      ],
    },
    barometre: 'Les données de logement de Ris-Orangis proviennent de l’Insee (recensement 2023), la géographie de Wikipédia. Aucune ne mesure la présence de rongeurs. Les informations sur la souris s’appuient sur les travaux de deux universités américaines et d’agences de santé. Pour la vue d’ensemble de nos prestations, voyez [le service souris en Île-de-France](/services/souris).',
    interventionNote: 'Un exemple vécu en appartement, photos comprises : [la souris de Paris 11e prise sur une plaque](/blog/souris-plaque-engluee-paris-11). Il montre bien pourquoi l’emplacement au ras du mur compte plus que l’appât choisi.',
    methodes: {
      titre: 'Élimination des souris à Ris-Orangis : quel dispositif à quel étage ?',
      intro: 'Le sous-sol est froid et sale, les étages sont habités, les combles sont hauts et difficiles d’accès. Nous répartissons le matériel selon ces contraintes, sans multiplier les appareils.',
      items: [
        { t: 'Sous-sol et garage : pièges robustes', x: 'Des modèles mécaniques, fixés ou calés contre le mur, que ni la poussière ni un coup de balai ne dérèglent.' },
        { t: 'Local fermé : piège qui prévient', x: 'Un dispositif connecté dans une chaufferie ou un local technique indique la capture sans ronde quotidienne.' },
        { t: 'Cuisine et salle de bains : plaques et pièges plats', x: 'Ils tiennent derrière un socle, une machine ou un tablier de baignoire, hors de la vue et du passage.' },
        { t: 'Foyer étendu dans l’immeuble : postes sous clé', x: 'Des coffrets fermés contiennent l’appât professionnel, manipulé par un technicien Certibiocide. L’effet demande plusieurs jours.' },
        { t: 'Combles : captures puis grilles', x: 'On pose sur un support stable, jamais dans l’isolant, puis l’on protège les aérations avec un treillis fin.' },
      ],
    },
    pourquoi: {
      titre: 'Un dératiseur qui pense « colonne » : nos atouts à Ris-Orangis',
      items: [
        { t: 'Le voisinage pris en compte', x: 'Nous demandons ce qui se passe au-dessus et au-dessous, parce que la réponse change le traitement.' },
        { t: 'Un matériel adapté aux familles', x: 'Pièges cachés, postes verrouillés, consignes claires pour les enfants et les animaux.' },
        { t: 'Des passages supprimés', x: 'Autour des tuyaux, sous les plinthes, au bas des portes : l’exterminateur ne repart pas en laissant le trou ouvert.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide est exigé pour employer les produits professionnels, et notre équipe en est titulaire.' },
        { t: 'Un devis lisible', x: 'Gratuit, écrit, avec la zone traitée et ce qui est prévu ensuite. Vous décidez à tête reposée.' },
        { t: 'Un passage sans publicité', x: 'Sur demande, le véhicule est banalisé : inutile que tout l’escalier soit au courant.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Ris-Orangis : les bons gestes en appartement et en maison',
      faire: [
        'Sonner chez les **voisins de colonne** et comparer vos observations.',
        'Vider le **placard sous l’évier** pour libérer l’accès aux tuyaux.',
        'Descendre la **poubelle de cuisine** chaque soir.',
        'Glisser un **boudin de porte** côté palier.',
        'Garder les **emballages rongés** dans un sachet fermé, à nous montrer.',
      ],
      eviter: [
        'Remplir la gaine de **mousse** : la souris la creuse et le tuyau devient inaccessible.',
        'Condamner une **bouche d’aération**.',
        'Laisser traîner de l’**appât en sachet** derrière un meuble.',
        'Frapper sur la cloison, ce qui ne fait que **déplacer l’animal** d’un étage.',
        'Passer l’**aspirateur** sur les crottes.',
      ],
      note: 'Votre immeuble possède un gardien ? Prévenez-le, il sait quelles portes ferment mal et quels logements sont vides. Ces deux informations nous font gagner du temps le jour de la visite.',
    },
    tarifsIntro: 'Le traitement d’un appartement à Ris-Orangis est proposé dès 120 € TTC. Au-delà d’un logement (pavillon, cage d’escalier, bureau, commerce), le devis est gratuit et s’appuie sur le nombre de niveaux et de passages à fermer.',
    garantie: {
      titre: 'Souris de retour à Ris-Orangis ? Notre garantie dure un an',
      paras: [
        'Dans un immeuble, vous ne maîtrisez pas les travaux des autres : un plombier passe au quatrième, et la dalle du troisième se retrouve percée. Si des souris réapparaissent dans l’année, signalez-le-nous. La garantie prévoit que nous revenions sur le problème, aux conditions inscrites sur le devis.',
        'Pour que la recherche aille vite, notez le jour, la pièce et tout chantier récent dans l’escalier. Une photo de la trace, même floue, vaut mieux qu’un souvenir.',
      ],
    },
    pros: {
      titre: 'Syndics, bureaux et restaurants de Ris-Orangis : une réponse à l’échelle du bâtiment',
      intro: 'Une souris signalée dans un bureau ou une cage d’escalier concerne toujours plus de monde que la personne qui l’a vue. Nous proposons aux professionnels une intervention coordonnée, sur devis, avec attestation.',
      items: [
        { t: 'Copropriétés et logements sociaux', x: 'Une intervention pensée par colonne, avec un traitement groupé des logements reliés entre eux et des parties communes concernées.' },
        { t: 'Hôtel et hébergement', x: 'Contrôle de l’office, des gaines d’étage et du local à linge, avec un accès discret et un matériel invisible pour les clients.' },
        { t: 'Restauration et commerces de bouche', x: 'Le règlement européen 852/2004 demande des procédures adaptées contre les nuisibles : nous traitons réserve, cuisine et zone de déchets.' },
        { t: 'Bureaux et entrepôts', x: 'À l’Orme Pomponne, aux Terres Saint-Lazare ou au Bois de l’Épine, nous séparons les espaces de stockage des lieux où l’on mange.' },
      ],
    },
    prevention: {
      titre: 'Souris à Ris-Orangis : la prévention, niveau par niveau',
      items: [
        { t: 'Cave et parking', x: 'Ni croquettes, ni graines, ni literie en carton. Des caisses en plastique fermées, posées sur une étagère.' },
        { t: 'Hall et local à déchets', x: 'Une porte qui claque vraiment et des couvercles fermés. Un joint usé se signale par écrit au syndic.' },
        { t: 'Cuisine', x: 'Une rosace serrée autour de chaque tuyau, un plan de travail débarrassé le soir, le grille-pain vidé de ses miettes.' },
        { t: 'Salle de bains et WC', x: 'Une trappe qui ferme et un joint continu au pied de la colonne. Contrôle à faire après chaque passage de plombier.' },
        { t: 'Combles et toiture', x: 'En maison, une visite à l’automne et une autre en fin d’hiver, lampe en main, à la recherche d’isolant creusé.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Ris-Orangis (91130) : un appel, une photo, une marche à suivre',
      paras: [
        'Un disjoncteur qui saute sans raison alors que vous entendez ronger, une souris près d’un berceau, des crottes dans une cuisine de restaurant : appelez sans attendre. L’université de Californie rappelle que des fils électriques abîmés par les rongeurs peuvent déclencher un feu ; en cas de doute, coupez et faites contrôler par un électricien.',
        'Le **07 68 07 72 19** répond tous les jours, soirée et week-end inclus, et WhatsApp reçoit vos photos. Précisez l’étage, le code d’accès et le nom du gestionnaire si vous l’avez. L’**urgence** se règle plus vite quand le technicien sait à quelle porte sonner.',
      ],
    },
    mairieNote: 'Pour des rongeurs aperçus dans un parc, une rue ou près d’un dépôt sauvage à Ris-Orangis, prévenez la mairie, chargée de la salubrité de l’espace public. Pour un appartement, une gaine ou une cave, adressez-vous au syndic, au bailleur ou directement à une entreprise de dératisation.',
  },
}
export default fiche
