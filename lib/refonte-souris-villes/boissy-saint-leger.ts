import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Boissy-Saint-Léger (refonte du 19/12/2026). Faits sur la ville : infos.py ; dossier
// maquettes/outils/derat-blocs/dossiers/boissy-saint-leger.txt, dont l’extrait Wikipédia ne porte que sur le château de Grosbois ;
// faute d’extrait sur la commune, article Wikipédia « Boissy-Saint-Léger » (RN 19, environ 18 km de Notre-Dame, altitude de
// 37 à 102 m, grands ensembles au nord de la gare à partir des années 1960, Haie Griselle 2 480 logements, Hêtraie, RER A,
// château du Piple inscrit en 1975, Boissy-la-Montagne, Bucciacus) ; coulée verte et terminus du RER A : dossier limeil-brevannes ;
// lavoir, bains-douches, ferme, presbytère, école, allée des Vignes, parc du Piple : descriptions des photos Wikimedia.
// Écartés : personnages historiques de Grosbois, films tournés au château, musée du trot présenté comme « le plus important »
// (palmarès), plate-forme d’un opérateur de transport (société), population « triplée » (formulation prudente de Wikipédia).
// Voisine dite limitrophe : Villecresnes seule (dossier villecresnes) ; Limeil-Brévannes citée comme reliée par la coulée verte.
// Photos : 5 inédites pour la ville (lac de la Haie Griselle, presbytère, château de Grosbois, château du Piple, allée des Vignes) ;
// grosbois-facade.jpg écartée (même fichier Commons que chateau-de-grosbois.jpg).
const GEO = geo('94004', 'Boissy-Saint-Léger')
const WIKI = wiki('Boissy-Saint-Léger', 'situation sur la RN 19, altitude, grands ensembles, Haie Griselle, Hêtraie, RER A, château du Piple, histoire')
const WIKI_GROSBOIS = wiki('Château de Grosbois', 'domaine royal, corps de logis de 1597, mur d’enceinte, centre d’entraînement, protections')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Immeubles de la Haie Griselle autour de leur plan d’eau, maisons de pierre du vieux bourg, communs et parc du domaine de Grosbois, château du Piple et ses marronniers, allées de pavillons fermées de haies : Boissy-Saint-Léger offre à la souris grise un menu d’abris très varié. Notre méthode : suivre ses crottes jusqu’au nid, tendre nos pièges sur son passage, puis condamner une à une ses entrées de 6 mm.',
  societe: {
    titre: 'Société de dératisation à Boissy-Saint-Léger (94470) : du terminus du RER aux allées de Grosbois, la souris à toutes les altitudes',
    paras: [
      'On recense **17 325 habitants** à Boissy-Saint-Léger pour une superficie de **8,92 km²** (Insee), au sud-est de Paris, à environ 18 km de Notre-Dame, le long de la RN 19. Son relief va de **37 à 102 mètres** d’altitude, d’après Wikipédia. La commune juxtapose trois paysages que la souris exploite différemment : les **grands ensembles** édifiés dès les années 1960 au nord de la gare, le **vieux bourg** et ses maisons anciennes, et de vastes **domaines** arborés, Grosbois et le Piple, bordés de rues pavillonnaires.',
      'Pour s’établir, la souris grise a besoin de trois fois rien : un interstice d’à peu près **6 mm**, des fibres à déchiqueter pour son nid (carton, isolant, vieux pull) et une source de nourriture ; l’eau, elle la tire de ses aliments, explique l’université de Californie. Elle vit en outre sur un territoire minuscule, rarement plus de **9 mètres** autour du nid. Si elle traverse votre buanderie, son refuge est dans le mur d’à côté, sous un meuble ou au fond du sous-sol. Notre **société de dératisation** cherche ce refuge en premier ; le traitement en découle.',
      'L’équipe, formée et certifiée **Certibiocide**, rallie Boissy depuis notre base de **Saint-Maurice**, sept jours sur sept et tard le soir si nécessaire. Pour les surmulots des jardins et des talus, voyez la [dératisation à Boissy-Saint-Léger](/deratisation/boissy-saint-leger) ; pour les blattes des colonnes d’eau, la page [cafards à Boissy-Saint-Léger](/cafards/boissy-saint-leger). Quand un logement croule sous les objets au point que les rongeurs y trouvent mille cachettes, un [nettoyage Diogène à Boissy-Saint-Léger](/nettoyage-diogene/boissy-saint-leger) ouvre la voie au piégeage.',
    ],
  },
  chiffres: [
    { valeur: '1 943 hab/km²', texte: 'en moyenne à Boissy-Saint-Léger (Insee) : une densité modérée, les logements se regroupant au nord de la gare et dans le bourg, à côté de grands domaines arborés.', source: GEO },
    { valeur: '2 480', texte: 'logements à la Haie Griselle, ensemble de près de 5 000 habitants selon Wikipédia : des caves, des locaux poubelles et des gaines partagés par des centaines de foyers.', source: WIKI },
    { valeur: '18 à 21 jours', texte: 'suffisent à une femelle pour mener sa portée à terme (université de Californie), cinq ou six petits à chaque fois, jusqu’à dix fois l’an. Une poignée de souris en octobre fait une colonie en mars.', source: UC_IPM_SOURIS },
    { valeur: '50 à 75', texte: 'crottes par souris et par jour, longues de 3 à 6 mm, compte l’université du Nebraska : le fond d’un tiroir ou d’une étagère de cellier en est vite constellé.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Boissy-Saint-Léger : de la Haie Griselle à Grosbois, cinq terrains très différents',
    intro: 'Boissy-Saint-Léger n’a pas un visage mais plusieurs. Pour la souris, nous en retenons cinq : les **immeubles du nord** autour de la gare et du plan d’eau, le **vieux bourg**, le **domaine de Grosbois**, le **Piple** et les **allées pavillonnaires** qui relient le tout.',
    zones: [
      {
        nom: 'Haie Griselle et Hêtraie, au nord de la gare',
        texte: 'Bâtis à partir des années 1960 au nord de la gare RER, les grands ensembles de Boissy comprennent la **Haie Griselle**, 2 480 logements classés quartier prioritaire, et la **Hêtraie** (Wikipédia). Un plan d’eau bordé de roseaux s’étend au pied des immeubles. Pour une souris, ces bâtiments offrent des kilomètres de couloirs cachés : caves alignées, vide-ordures, gaines techniques, locaux à encombrants. Elle niche au sous-sol et monte aux étages par les colonnes. D’où un traitement à décider avec le bailleur, cage d’escalier par cage d’escalier, sous-sol compris.',
        photo: photoVille('boissy-saint-leger', 'lac-haie-griselle.jpg', 'Le plan d’eau bordé de roseaux, avec des immeubles en arrière-plan, au nord de Boissy-Saint-Léger', 'Le **plan d’eau de la Haie Griselle** et ses roseaux : derrière, les caves et les gaines des immeubles forment un réseau où la souris circule à l’abri.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lac_Haie_Griselle_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Vieux bourg : pierre, presbytère et maisons anciennes',
        texte: 'Le bourg ancien garde un **presbytère en pierre** (photo Wikimedia) ; la commune possède aussi l’**église Saint-Léger** et un temple protestant rue Mercière (Wikipédia). Le nom du village est attesté dès le VIe siècle sous la forme Bucciacus. Ces vieilles bâtisses ont des murs épais aux joints parfois creusés, des caves voûtées ou en terre battue, des greniers sous charpente. La souris s’y glisse par un soupirail, un seuil usé ou une fissure du soubassement, puis s’installe derrière un lambris. Le traitement d’une maison de ce type comprend une inspection complète, du sol des caves au grenier, avant tout rebouchage.',
        photo: photoVille('boissy-saint-leger', 'presbytere.jpg', 'Le presbytère en pierre du vieux bourg de Boissy-Saint-Léger', 'Le **presbytère du vieux bourg** : dans une maison de pierre, une souris trouve sa porte au premier joint dégarni du soubassement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Presbyt%C3%A8re_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'Domaine de Grosbois, communs et lisières',
        texte: 'Mentionné comme domaine royal dès 1226, Grosbois s’organise autour d’un château Renaissance ; son corps de logis central fut bâti en 1597, le mur d’enceinte élevé en 1623 et l’ensemble achevé vers 1640 (Wikipédia). Façades, communs, grille d’entrée, pavillons et parc sont protégés au titre des monuments historiques, et le domaine abrite des installations où s’entraînent des **chevaux de course**. Écuries, réserves de grain et de fourrage, sellerie : ce type d’installation intéresse toujours les rongeurs. Les maisons proches des murs du domaine surveillent donc garages et abris, par où arrive la souris des lisières.',
        photo: photoVille('boissy-saint-leger', 'chateau-de-grosbois.jpg', 'Le château de Grosbois à Boissy-Saint-Léger', 'Le **château de Grosbois** : autour du domaine, prairies et lisières abritent des souris qui viennent tenter leur chance dans les garages voisins.', 'Thesupermat', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Boissy-Saint-L%C3%A9ger_-_Ch%C3%A2teau_de_Grosbois_-_003.jpg'),
      },
      {
        nom: 'Piple : château, marronniers et maisons alentour',
        texte: 'Inscrit aux monuments historiques en 1975 (Wikipédia), le **château du Piple** se dresse au milieu d’un parc planté de marronniers et de massifs, traversé de chemins herbeux (photos Wikimedia). Un grand parc ombragé, c’est de la litière, des racines et des tas de feuilles où la petite faune passe l’année. Lorsque le froid arrive, les souris qui y vivent cherchent un abri bâti : abri de jardin, garage, sous-sol des maisons qui bordent le parc. Nous inspectons alors les grilles d’aération, les bas de porte et les passages de câbles côté jardin, avant de poser nos pièges à l’intérieur.',
        photo: photoVille('boissy-saint-leger', 'chateau-du-piple.jpg', 'Façade et lucarnes du château du Piple', 'La façade du **château du Piple** : le parc boisé qui l’entoure héberge une petite faune que l’hiver pousse vers les sous-sols du voisinage.', 'Racinaire', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_du_ch%C3%A2teau_du_Piple_%C3%A0_Boissy-Saint-L%C3%A9ger.JPG'),
      },
      {
        nom: 'Allées pavillonnaires et jardins clos',
        texte: 'Une bonne partie de Boissy, ce sont des allées de **pavillons** : crépi clair, lucarne sous le toit, clôture à lattes et haie taillée, comme dans l’allée des Vignes (photo Wikimedia). Derrière chaque clôture : garage, cave ou vide sanitaire, et un abri de jardin. La souris y suit un circuit prévisible : la haie, le tas de bois, le composteur, puis la grille d’aération ou la porte de garage, enfin la cuisine. Fermer ce circuit compte autant que les pièges : grillage à maille de 6 mm sur les grilles trop larges, barre de seuil sous la porte, mortier dans les fissures.',
        photo: photoVille('boissy-saint-leger', 'allee-des-vignes.jpg', 'Pavillon crépi avec lucarne, clôture de lattes blanches et haie dans l’allée des Vignes à Boissy-Saint-Léger', 'Un pavillon de l’**allée des Vignes**, sa haie et sa clôture : de la haie au garage puis à la cuisine, la souris suit toujours le même trajet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Vignes_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-06_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Boissy-Saint-Léger : l’animal et ses traces, photos à l’appui',
    intro: 'Croiser la souris en plein jour reste rare : elle sort surtout à la brune et à l’approche du petit matin, jusqu’à une quarantaine de fois en vingt-quatre heures (université du Nebraska). Dans un appartement de la Haie Griselle comme dans une maison du bourg, on la débusque donc à ses indices, que voici.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Pelage gris-brun, grandes oreilles, queue presque nue. Sur une règle, la bête affiche **13 à 18 cm** de long, sa queue représentant **7,5 à 10 cm** de ce total ; sur une balance, **11 à 30 g** (sources : université de Californie, Wikipédia). L’université du Nebraska la crédite d’un bond d’environ **25 cm** et d’un passage possible par **6 mm** d’ouverture. Jeune rat ou souris adulte ? [Nos repères pour trancher](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : elle longe les murs, au sous-sol d’un immeuble du nord de la ville comme dans la cuisine d’un pavillon.' },
      },
      {
        nom: 'Ses crottes',
        texte: 'Sombres, en forme de grain de riz, de **3 à 6 mm** : l’université du Nebraska estime qu’un seul animal en sème **50 à 75** en vingt-quatre heures. Elles jalonnent les plinthes, l’arrière de la gazinière, un tiroir de cellier, un sac de terreau au garage. Rangez l’aspirateur : Santé publique France inscrit la souris sur la liste des rongeurs porteurs de **leptospirose**, tandis que l’université de Californie signale aussi la **salmonellose** et la **chorioméningite lymphocytaire** ([crotte de souris ou de rat ?](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).',
        photo: { ...PH_CROTTES, legende: 'Quelques **crottes** posées à côté de deux pièces : cadrez votre photo de la même manière, l’identification se fait à distance.' },
      },
      {
        nom: 'Le placard visité et le nid',
        texte: 'Emballage de pâtes percé, croquettes éparpillées, morceaux de papier mâchonné, **odeur musquée** à l’ouverture d’un meuble : une souris s’est servie. Son nid, un amas de fibres arrachées (papier, isolant, laine, tissu), se loge dans un meuble bas, derrière un lave-linge, dans un carton du sous-sol ou sous le plancher d’un abri de jardin ([une souris dans la cuisine, et maintenant ?](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Ce **placard criblé de crottes** au pied d’une cloison résume nos premières vérifications à Boissy : recoins bas, évier, arrière de l’électroménager.' },
      },
      {
        nom: 'La fente qui lui ouvre la maison',
        texte: 'Une brèche de **6 mm** suffit : joint de pierre creusé, gaine électrique qui perce un mur, grille d’aération déformée, seuil de garage usé, tuyau de chauffage mal jointé. Pour les obturer durablement, l’université du Nebraska liste quatre matériaux : **cuivre tressé**, **laine d’inox**, **grillage** à mailles de 6 mm et **mortier** ([les brèches favorites des souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Blottie dans un interstice de pierre, une **souris** guette : sur une maison du vieux bourg, nous passons le soubassement au peigne fin.' },
      },
    ],
  },
  local: {
    titre: 'Boissy-Saint-Léger côté souris : bâti ancien, terminus du RER, coulée verte et hiver',
    paras: [
      'Le patrimoine modeste de Boissy raconte une commune longtemps rurale : un **lavoir** couvert de tuiles sur poteaux de bois, boulevard Léon-Révillon, de petits **bains-douches** en pierres apparentes et briques, les bâtiments anciens de la **ferme de Boissy**, une ancienne école communale de filles au portail de pierre (photos Wikimedia). Pendant la Révolution, le village s’est même appelé Boissy-la-Montagne (Wikipédia). Ce bâti ancien a des murs de moellons, des planchers de bois et des dépendances où la souris se cache à merveille. Un traitement réussi y commence par la maçonnerie.',
      'Au nord, la **gare de Boissy-Saint-Léger**, terminus de la ligne A du RER, est prolongée par des voies de garage ; au-delà démarre la **coulée verte**, tracée sur l’emprise de l’ancienne ligne qui unissait Paris-Bastille à Marles-en-Brie, en direction de Limeil-Brévannes (dossier de Limeil-Brévannes). Talus, friches et haies le long des voies forment des corridors pour la petite faune. Les immeubles et maisons qui les longent sont les premiers visités quand le froid s’installe.',
      'Une souris dehors vit moins d’un an ; installée dans un bâtiment chauffé, deux ou trois (Wikipédia). Et au chaud, elle se reproduit sans pause : **5 à 10 portées** par an, cinq ou six petits chacune, et une maturité atteinte en **5 ou 6 semaines**, selon les données de l’université de Californie. Le relief de Boissy, plus élevé au sud, n’y change rien : ce sont les sous-sols tièdes, les chaufferies et les garages attenants qui décident de son installation. Un couple entré en automne par un soupirail suffit à peupler un sous-sol avant le printemps, d’où l’intérêt d’un traitement précoce.',
      'La commune vit aussi au rythme de la RN 19, qui la traverse, et des bus qui convergent vers la gare (Wikipédia). Commerces, entrepôts et équipements reçoivent livraisons et cartons ; une palette restée au sol des semaines dans une réserve fait un nid parfait. Stocker sur étagères métalliques, ouvrir et contrôler les colis dès leur arrivée, évacuer les emballages chaque soir : ces habitudes privent la souris d’abri et allègent tout traitement à venir.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Boissy-Saint-Léger (94470) : quatre étapes, du diagnostic au colmatage',
    etapes: [
      { t: 'Le chiffrage sur photo', x: 'Photographiez une crotte ou un paquet rongé et envoyez-le par WhatsApp, ou composez le **07 68 07 72 19** : l’identification et le prix se font à distance. Comptez **dès 120 € TTC** pour le traitement d’un appartement ; maisons, boutiques et parties communes sont chiffrées gratuitement ([barème](/tarifs/deratisation)).' },
      { t: 'L’inspection des lieux', x: 'Notre dératiseur remonte la traînée de crottes jusqu’au nid : meubles bas de la cuisine, doublages, sous-sol, garage, vide sanitaire, combles. Dehors, il fait le tour des façades pour noter soupiraux, grilles et percements ; en immeuble, il repère les colonnes, les trappes et le chemin des gaines.' },
      { t: 'La mise en place', x: 'Les pièges, mécaniques ou connectés, s’installent en couple, jamais à plus de 3 mètres d’écart sur un même parcours, comme le conseille l’université de Californie. Plaques engluées contre les murs, et si nécessaire **postes d’appâtage sécurisés** verrouillés, garnis d’un produit biocide que seuls les professionnels peuvent employer. Pour éviter tout raticide : [le multicapture Ekomille](/services/deratisation-ecologique).' },
      { t: 'Colmatage, contrôle, attestation', x: 'Les prises obtenues, les accès sont scellés : mortier, cuivre, inox, grillage serré. Lors de la visite de contrôle, nous vérifions qu’aucune souris ne se fait plus prendre ; s’y ajoute un second passage si besoin. Restent entre vos mains une **attestation** et un traitement garanti **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Boissy-Saint-Léger (94470) : cinq situations type, du grand ensemble au domaine',
    cas: [
      { t: 'Un appartement de la Haie Griselle', x: 'Crottes dans le placard sous l’évier, sachets éventrés : elle monte des caves en longeant la descente d’eau. Traitement du logement par pièges, pourtour des tuyaux fermé au mortier, puis signalement écrit au bailleur pour que caves et gaines soient traitées à leur tour.' },
      { t: 'Une maison ancienne du bourg', x: 'Bruits de course sous le plancher, crottes au grenier : la souris a trouvé un joint de pierre dégarni. Inspection de la cave au comble, pièges sur les passages, rejointoiement du soubassement et grille fine sur le soupirail.' },
      { t: 'Un pavillon en bordure de parc', x: 'Garage visité, puis cuisine : la souris vient de la haie et du tas de bois. Traitement au garage et dans la maison, barre de seuil sous la porte, grillage à maille de 6 mm sur les grilles d’aération du vide sanitaire.' },
      { t: 'Un local près de la gare', x: 'Réserve, cartons, emballages : la souris profite des marchandises stockées au sol. Pièges connectés, stockage repensé sur étagères, fermeture des passages de câbles. Si les crottes dépassent le centimètre, le coupable est un rat, et la page [dératisation à Boissy-Saint-Léger](/deratisation/boissy-saint-leger) vous concerne.' },
      { t: 'Une cuisine professionnelle', x: 'Depuis le règlement (CE) 852/2004, toute entreprise alimentaire doit organiser sa défense contre les nuisibles. Concrètement, nous numérotons les postes, consignons chaque relevé et rédigeons l’attestation demandée par les inspecteurs, en passant hors service.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Boissy-Saint-Léger : bailleur, syndic ou locataire, à qui revient la dépense ?',
    paras: [
      'Louer, c’est garantir un logement sain : la loi du 6 juillet 1989 (article 6) proscrit toute infestation par des nuisibles ou des parasites dans les lieux loués, et service-public.fr rattache cette exigence à la décence du logement. Vous trouvez des souris en emménageant ? Prévenez le bailleur par lettre, photos datées à l’appui.',
      'Dans un grand ensemble, caves, vide-ordures, locaux poubelles et gaines sont communs : le bailleur ou le syndic fait procéder à la dératisation, dépense que service-public.fr autorise à reporter sur les charges. Un appartement traité seul, au-dessus d’un sous-sol infesté, retombe vite ; alertez gestionnaire et voisins.',
      'Chez vous, en pavillon, la décision vous appartient ; en restauration ou en commerce, la traçabilité est exigée. Notre attestation consigne accès et pièces traitées. Pour tout savoir : [nuisibles en location et en copropriété : la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte le traitement d’un logement infesté de souris à Boissy-Saint-Léger ?', a: 'Pour un appartement, le traitement se facture **dès 120 € TTC**, studio proche de la gare ou trois-pièces de la Haie Griselle. Pavillon avec sous-sol, boutique, parties communes : nous chiffrons gratuitement sur photo ou après visite, et le montant vous est communiqué avant l’intervention ([grille tarifaire](/tarifs/deratisation)).' },
    { q: 'Un dimanche ou en soirée, venez-vous en urgence à Boissy-Saint-Léger ?', a: 'Oui, l’équipe intervient sept jours sur sept, tard le soir comme le week-end. Rongeur dans une chambre d’enfant, cuisine de restaurant inspectée le lendemain, gaine mordue à côté du compteur : un appel ou un message WhatsApp, et nous vous proposons créneau et prix.' },
    { q: 'J’habite la Haie Griselle : pourquoi les souris reviennent-elles d’un étage à l’autre ?', a: 'Parce qu’elles vivent dans le bâtiment plus que dans votre logement : caves, gaines et vide-ordures relient tous les étages. Faute de traitement des caves, une souris capturée chez vous laisse place à une autre. Écrivez au bailleur en joignant des photos, et mettez vos denrées en boîtes hermétiques.' },
    { q: 'Ma maison du vieux bourg est en pierre : comment les souris entrent-elles ?', a: 'Par le soubassement : moellons déjointoyés, soupirail ouvert, porte de cave gauchie, vieux conduit abandonné. Une fente de 6 mm leur suffit. Nous inspectons chaque façade à la lampe et rejointoyons au mortier, ou posons un treillis métallique là où le mortier ne tient pas.' },
    { q: 'Je vis près du domaine de Grosbois : faut-il craindre les souris ?', a: 'Les grands domaines avec écuries, prairies et lisières abritent une petite faune abondante, et les maisons riveraines servent de premier relais. Inutile de s’inquiéter, mais il faut fermer la maison : bas de porte de garage, grilles de vide sanitaire, abri de jardin. Au premier indice, un piégeage ciblé évite l’installation.' },
    { q: 'Mon jardin donne sur le parc du Piple : les souris viennent-elles du parc ?', a: 'Certaines, oui : litière de feuilles, racines et massifs y hébergent des rongeurs qui gagnent les sous-sols voisins quand il fait froid. Elle se passe de point d’eau, l’humidité de sa nourriture lui suffisant (université de Californie) ; ce qui la retient chez vous, c’est la chaleur et les provisions. Grillagez soupiraux et grilles, et rangez les graines pour oiseaux.' },
    { q: 'Mon immeuble est proche du terminus du RER : les voies attirent-elles les souris ?', a: 'Talus, friches et haies qui bordent les voies et la coulée verte servent de corridors à la petite faune. Les bâtiments riverains doivent surtout soigner leurs caves et locaux poubelles : portes qui ferment, bacs couverts, soupiraux grillagés. Signalez toute trace au syndic ou au bailleur.' },
    { q: 'J’ai des crottes dans mon abri de jardin, allée des Vignes : que faire ?', a: 'Videz l’abri de tout ce qui se mange (graines, semences, croquettes) ou stockez-le en bidon étanche, posez les sacs sur une étagère et fermez les jours de plus de 6 mm au grillage fin ; la paille de fer, elle, rouille à l’extérieur. Des crottes au garage ou dans la maison ? Place au piégeage.' },
    { q: 'Restaurateur à Boissy-Saint-Léger, que m’impose la loi face aux souris ?', a: 'Le droit européen (règlement CE 852/2004) vous oblige à organiser par écrit la lutte contre les nuisibles et à en garder les traces pour l’inspection. Nous mettons en place des postes numérotés, consignons chaque contrôle et rédigeons l’attestation, avant ou après le service.' },
    { q: 'Puis-je relâcher une souris capturée vivante près de Grosbois ?', a: 'À quoi bon : jusqu’à 800 mètres environ, une souris libérée sait revenir, observe l’université de Californie, et des maisons entourent le domaine. Le piège vivant n’a de sens qu’accompagné du colmatage immédiat des accès.' },
    { q: 'Comment savoir si les crottes de mon sous-sol sont celles d’une souris ?', a: 'Regardez trois choses : la longueur (3 à 6 mm), l’emplacement (pied des murs, arrière des appareils) et la vitesse à laquelle elles s’accumulent, l’université du Nebraska comptant 50 à 75 crottes quotidiennes par souris. Au-delà d’un centimètre, pensez au rat. Une photo prise à côté d’une pièce nous suffit pour confirmer.' },
    { q: 'J’entends gratter dans la cloison de ma chambre : est-ce une souris ?', a: 'Fort possible. Ses heures de pointe se situent à la tombée du jour et peu avant l’aurore, et l’université du Nebraska lui prête jusqu’à 40 escapades quotidiennes ; un doublage isolé lui offre le gîte. Nous localisons ses trous de sortie, puis y tendons les pièges ([quand la souris loge dans les cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Quelles précautions pour ramasser des crottes de souris ?', a: 'Les recommandations des centres américains de contrôle des maladies tiennent en cinq gestes : ventiler trente minutes, enfiler des gants, imbiber les crottes d’eau de Javel diluée (1 volume de Javel pour 9 volumes d’eau), patienter cinq minutes, ramasser au papier et jeter le tout dans un sac noué. Ni aspirateur ni balai ([leptospirose : comment s’en prémunir](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Les souris abîment-elles les fils électriques ?', a: 'Oui : leurs incisives attaquent l’isolant des câbles, ce qui peut aller jusqu’au départ de feu selon l’université de Californie. Nous notons pendant la visite les fils entamés (sous-sol, combles, garage) afin que vous les fassiez contrôler par un électricien.' },
    { q: 'Un appareil à ultrasons peut-il éloigner les souris ?', a: 'Guère : l’université de Californie juge son efficacité très limitée ([les ultrasons passés au crible](/blog/ultrasons-anti-rongeurs-efficaces)). Retirer la nourriture, piéger sur les passages et murer les entrées avec du cuivre, de l’inox ou du mortier donne des résultats autrement solides.' },
    { q: 'Se débarrasser des souris à Boissy-Saint-Léger : quel délai prévoir ?', a: 'Tout tient à la taille de la colonie et au nombre de brèches. Le piège mécanique fonctionne dès qu’une souris passe, l’appât d’un poste en plusieurs jours (université de Californie). Une visite de contrôle constate la fin des prises, complétée d’un second passage si besoin, et le colmatage tient les nouvelles venues à distance.' },
    { q: 'Puis-je tendre un piège moi-même avant votre venue ?', a: 'Oui, contre une paroi, à l’endroit des crottes, pas au milieu de la pièce, et à l’abri des enfants et des animaux. Notre guide détaillé : [bien placer son piège à souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'Je loue une maison meublée aux vacanciers : comment éviter les souris ?', a: 'Entre deux séjours, placards vidés des denrées ouvertes, poubelle sortie et coup d’œil aux recoins pendant le ménage ; un piège témoin au garage alerte au besoin. Notre récit d’un cas réel : [souris et logement loué à la nuitée](/blog/souris-airbnb-saint-maur-des-fosses).' },
    { q: 'Couvrez-vous aussi les communes autour de Boissy-Saint-Léger ?', a: 'Oui. Boissy-Saint-Léger touche [Villecresnes](/souris/villecresnes) au sud, et la coulée verte la relie à [Limeil-Brévannes](/souris/limeil-brevannes). Tout le [Val-de-Marne](/souris/val-de-marne) est couvert.' },
    { q: 'Comment fonctionne votre garantie, et comment obtenir un prix ?', a: 'Douze mois de garantie sur les pièces traitées : si des souris se manifestent de nouveau, nous revenons constater et reprendre le traitement. Devis offert au **07 68 07 72 19** ou sur photo par WhatsApp ; véhicule banalisé à la demande.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_GROSBOIS,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Boissy-Saint-Léger (94470) : sept repères pour agir vite',
      points: [
        '**Appartement traité dès 120 € TTC** ; pavillon, commerce et copropriété chiffrés gratuitement ([tarifs](/tarifs/deratisation)).',
        '**6 mm d’ouverture** suffisent à la souris ; nous condamnons chaque brèche une fois les captures faites.',
        '**Le nid est voisin** : dans un rayon de 9 mètres environ autour de l’endroit où elle apparaît.',
        '**Grands ensembles** : caves, gaines et vide-ordures se traitent avec le bailleur.',
        '**Pavillons et maisons du bourg** : soubassement, garage, vide sanitaire et abri de jardin.',
        '**Quatre armes** : piège, glu, poste à clé, multicapture sans produit.',
        '**Une équipe Certibiocide** disponible chaque jour, le soir aussi, et un an de garantie.',
      ],
    },
    barometre: 'Sur l’animal, nous citons les universités de Californie et du Nebraska, les centres américains de contrôle des maladies et Santé publique France ; sur la commune, l’Insee et Wikipédia. Aucun chiffre sans source. Méthodes détaillées : [nos interventions contre les souris](/services/souris).',
    interventionNote: 'Récit d’une capture réelle, étape par étape : [plaque engluée et souris dans le 11e arrondissement](/blog/souris-plaque-engluee-paris-11). Vous louez aux vacanciers ? [Souris, glu et gîte](/blog/souris-piege-glu-gite-location).',
    methodes: {
      titre: 'Pièges, plaques, postes ou multicapture : comment nous chassons les souris à Boissy-Saint-Léger',
      intro: 'Cave de grand ensemble, maison de pierre, garage au bord d’un parc : à chaque terrain son matériel. Voici la trousse de l’exterminateur pour l’élimination des souris.',
      items: [
        { t: 'Pièges mécaniques et connectés', x: 'En binôme, espacés de 3 mètres au plus sur un même passage ; le modèle connecté signale chaque capture à distance, précieux au fond d’un sous-sol.' },
        { t: 'Plaques engluées', x: 'Couchées au pied des murs, sur l’itinéraire de la souris, relevées à chaque visite et tenues loin des enfants comme des animaux.' },
        { t: 'Postes d’appâtage sécurisés', x: 'Des boîtiers verrouillés qu’un technicien **Certibiocide** garnit d’un biocide professionnel ; comptez plusieurs jours d’action. Leur domaine : caves, garages, parkings.' },
        { t: 'Multicapture sans raticide', x: 'Aucune substance avec le [système Ekomille](/services/deratisation-ecologique) : un choix sensé près d’un potager, d’une école ou d’animaux de compagnie.' },
        { t: 'Colmatage', x: 'Cuivre tressé, inox, grillage de 6 mm, mortier : la liste de l’université du Nebraska, sans laquelle aucun résultat ne dure.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à Boissy-Saint-Léger : pourquoi confier le chantier à notre société de dératisation',
      items: [
        { t: 'Un prix connu à l’avance', x: 'Avant tout déplacement, par photo ou au téléphone ; un appartement se traite dès 120 € TTC.' },
        { t: 'Un diagnostic avant le piège', x: 'Pas de pose au hasard : nid, parcours et garde-manger sont identifiés d’abord.' },
        { t: 'Des techniciens certifiés', x: 'Chacun détient le Certibiocide, sans lequel les biocides professionnels sont interdits d’usage.' },
        { t: 'Des accès fermés', x: 'Une brèche laissée ouverte rappelle la souris suivante : nous les bouchons toutes après les captures.' },
        { t: 'Un document pour vos démarches', x: 'Une attestation datée, accès trouvés compris, à transmettre au bailleur, au syndic ou à l’inspecteur.' },
        { t: 'Une équipe disponible, même en urgence', x: 'Partie de Saint-Maurice, tous les jours, dans une voiture sans inscription si vous le préférez.' },
      ],
    },
    attente: {
      titre: 'Boissy-Saint-Léger : préparer la venue du technicien, et les faux pas à éviter',
      faire: [
        'Enfermer riz, pâtes, gâteaux et croquettes dans des **boîtes en métal ou en verre**.',
        'Descendre la **poubelle** chaque soir, bien fermée.',
        'Photographier les **crottes** posées près d’une clé ou d’une pièce.',
        'Noter **l’heure et la pièce** où la souris se manifeste.',
        'Dégager l’entrée du **sous-sol**, du garage, du vide sanitaire et le dessous de l’évier.',
      ],
      eviter: [
        'Retirer les crottes **à sec**, aspirateur ou balai en main.',
        'Combler les trous **avant notre diagnostic**, qui a besoin du trajet intact.',
        'Semer des **raticides de grande surface** à portée des enfants.',
        'Remplir le **bol** du chat ou du chien pour la nuit.',
        'Miser sur un **boîtier à ultrasons**.',
      ],
      note: 'D’où vient l’intruse ? Réponse dans [les accès que la souris préfère](/blog/souris-par-ou-entrent-elles).',
    },
    tarifsIntro: 'Nature du lieu (appartement, maison ancienne, pavillon avec sous-sol, commerce, parties communes), surface touchée et nombre d’accès à condamner : voilà ce qui fait le prix à Boissy-Saint-Léger. Un appartement démarre dès 120 € TTC, le reste fait l’objet d’un devis gratuit.',
    garantie: {
      titre: 'Les souris sont revenues à Boissy-Saint-Léger ? Ce que couvre la garantie',
      paras: [
        'Un retour trahit une entrée oubliée : joint de soubassement, grille de vide sanitaire, gaine commune, trou masqué par un meuble ou une cave voisine laissée sans soin.',
        'Durant les douze mois qui suivent, nous revenons voir, trouvons la faille et relançons le traitement sur les lieux inscrits au devis. Quand la faille se situe dans les communs, notre compte rendu écrit pèse dans vos échanges avec le bailleur ou le syndic.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces, bailleurs : le suivi anti-souris des professionnels de Boissy-Saint-Léger',
      intro: 'Stock souillé, câbles rongés, avis défavorable lors d’une inspection : une souris coûte cher à un professionnel. Le suivi est réglé sur votre activité.',
      items: [
        { t: 'Restauration et commerces de bouche', x: 'Plan de postes, cahier de suivi, attestation et passages en dehors du coup de feu, selon le règlement 852/2004.' },
        { t: 'Bailleurs et syndics', x: 'Sous-sols complets traités (caves, vide-ordures, locaux poubelles), bilan remis cage par cage.' },
        { t: 'Équipements recevant du public', x: 'Cuisines, réserves, locaux techniques : interventions planifiées en dehors des heures d’ouverture.' },
        { t: 'Activités équestres et agricoles', x: 'Réserves de grain et de fourrage, selleries, abris : postes sécurisés et contrôle régulier des passages.' },
      ],
    },
    prevention: {
      titre: 'Boissy-Saint-Léger, après le traitement : les bons réflexes pour que la souris ne revienne pas',
      items: [
        { t: 'Les accès', x: 'Surveillez le soubassement, les grilles et les passages de tuyaux ; bouchez sans tarder toute ouverture de 6 mm ou plus.' },
        { t: 'Le jardin', x: 'Bûcher et composteur à bonne distance des murs, mangeoire à oiseaux vidée le soir.' },
        { t: 'Les provisions', x: 'Contenants hermétiques, croquettes en bidon fermé, aucun sac posé au sol.' },
        { t: 'Le sous-sol et le garage', x: 'Des rayonnages et des caisses closes, pas de cartons ni de vêtements entassés au sol.' },
        { t: 'La surveillance', x: 'Un piège témoin le long d’un mur du garage ou de la cave : le premier signal en cas de retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Boissy-Saint-Léger (94470) : un exterminateur mobilisable chaque jour',
      paras: [
        'Souris aperçue près d’un berceau, cuisine de restaurant souillée à la veille d’une visite sanitaire, câble rongé près du compteur : ces **urgences** passent avant le reste, le soir et le week-end inclus.',
        'Joignez-nous au **07 68 07 72 19**, ou photographiez les dégâts et envoyez l’image sur WhatsApp : prix et rendez-vous arrivent vite. Notre technicien quitte Saint-Maurice le coffre chargé de pièges, de boîtiers verrouillés et de quoi colmater ; l’élimination démarre au premier rendez-vous.',
      ],
    },
    mairieNote: 'Dans un immeuble de Boissy-Saint-Léger, c’est au bailleur ou au syndic qu’il faut signaler les souris en premier. Si l’origine est un logement voisin ou un terrain abandonné et que la situation s’enlise, la mairie peut être saisie pour un motif d’hygiène.',
  },
}
export default fiche
