import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à La Queue-en-Brie (refonte du 22/12/2026). Faits sur la ville : infos.py (geo.api.gouv.fr 94060 : 12 241 habitants,
// 9,39 km², 1 304 hab/km²) et dossier maquettes/outils/derat-blocs/dossiers/la-queue-en-brie.txt : Insee, recensement 2023
// (4 631 logements, 65 % de maisons, 33,6 % d’appartements, 66,4 % de propriétaires occupants, 23,8 % de HLM, 54,6 % achevés de 1971 à
// 1990), article Wikipédia de la commune (vieux village, Pierre Lais, Marnières, Bordes, bois des Friches, Ormoies, Val Fleuri,
// Violettes, Chemin Vert, lavoirs, tour féodale, Hermitage, Marmousets, zones d’activités, hôpital, écoles, climat, limitrophes),
// article Wikipédia « Forêt de Notre-Dame » (390 ha sur la commune, une vingtaine de mares).
// Rue des Palombes au bord d’un champ : dossier et description de la photo Commons.
// Écartés : 68 % de propriétaires (« référence nécessaire » dans l’article, 66,4 % Insee retenu), « quartier le plus aisé » et
// revenus, seigneurs et personnalités, date du château des Marmousets (discutée), siècle de la tour (deux versions), numéros de
// bus, distance à Paris (18 ou 19 km), délais et base à 11,4 km (ancienne page), Lésigny (limitrophe mais sans page souris).
// Photos : pont du Morbras, allée Verte et groupe scolaire Jean-Jaurès inédits dans les familles refondues ; lavoir de la Pierre
// Lais et portail de l’Hermitage servent aussi sur la page puces (écrite en parallèle), avec une autre légende. L’allée Verte
// n’est pas située dans le texte.
const GEO = geo('94060', 'La Queue-en-Brie')
const WIKI_VILLE = wiki('La Queue-en-Brie', 'quartiers et lieux-dits, Morbras, patrimoine, zones d’activités, écoles, climat, communes limitrophes')
const WIKI_FORET = wiki('Forêt de Notre-Dame', 'surface sur la commune, mares, chênes et bouleaux')
const INSEE: Source = { label: 'Insee, dossier complet de La Queue-en-Brie (94060) : logements, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94060' }

const fiche: RefontePun = {
  maj: '2026-12-22',
  accroche: 'Moellons du vieux village, sous-sols des Marnières, pavillons des Bordes et des Ormoies, jardins adossés à la forêt de Notre-Dame : la souris grise trouve à La Queue-en-Brie un logis pour chaque saison. Nous remontons jusqu’à son nid, la capturons, puis condamnons ses accès, même ceux de 6 mm.',
  societe: {
    titre: 'Société de dératisation à La Queue-en-Brie (94510) : deux tiers de maisons, un tiers d’appartements, une même souris',
    paras: [
      'Commune la plus orientale du Val-de-Marne, La Queue-en-Brie loge **12 241 Caudaciens** sur **9,39 km²** (Insee). Son parc est double : **65 %** de maisons et **33,6 %** d’appartements au recensement de 2023. La souris domestique s’accommode des deux, mais pas de la même façon. En pavillon, elle arrive par le garage ou la grille d’un vide sanitaire ; en résidence, elle profite des caves et des gaines communes. Le plan d’attaque change donc d’une adresse à l’autre.',
      'Deux chiffres de l’université de Californie guident notre recherche. Le premier, **6 mm**, est la hauteur de la fente par laquelle l’animal se glisse. Le second, **9 mètres**, correspond à la distance qu’il met rarement entre lui et son nid. Une souris vue près de la chaudière dort donc sans doute au même niveau de la maison. Notre **société de dératisation** cherche cette cachette d’abord, et règle ensuite le traitement sur ce qu’elle a trouvé.',
      'Nos techniciens, tous détenteurs du **Certibiocide**, viennent de **Saint-Maurice**, semaine et week-end, en journée comme en soirée. Un trou net au pied d’un mur, au bord du Morbras, évoque un rat plus qu’une souris : lisez alors [dératisation à La Queue-en-Brie](/deratisation/la-queue-en-brie). Pour des insectes bruns derrière le réfrigérateur, voyez [cafards à La Queue-en-Brie](/cafards/la-queue-en-brie) ; pour des piqûres aux chevilles, [puces à La Queue-en-Brie](/puces/la-queue-en-brie).',
    ],
  },
  chiffres: [
    { valeur: '54,6 %', texte: 'des résidences principales caudaciennes ont été achevées entre 1971 et 1990 (Insee, 2023) : après quelques décennies, joints de gaines, bas de portes et grilles d’aération ont eu le temps de se dégrader.', source: INSEE },
    { valeur: '390 ha', texte: 'de forêt de Notre-Dame sur le seul territoire communal (Wikipédia), qui en compte 939 au total : pour bien des jardins, le sous-bois commence au bout de la rue.', source: WIKI_FORET },
    { valeur: '40 sorties', texte: 'par jour au maximum pour une même souris, observe l’université du Nebraska : à chaque trajet, elle longe le même mur, et c’est là que nos pièges l’attendent.', source: NEBRASKA_G1105 },
    { valeur: '2 à 3 ans', texte: 'de vie possible pour une souris logée au chaud, contre moins d’un an dehors (Wikipédia) : votre sous-sol lui rend un fier service.', source: WIKI_HOUSE_MOUSE },
  ],
  quartiers: {
    titre: 'Souris à La Queue-en-Brie : cinq secteurs, du lavoir d’hiver aux résidences des Marnières',
    intro: 'La ville a grandi en avalant un à un les hameaux qui entouraient le **vieux village**, raconte Wikipédia. Ce passé se lit encore : pierres anciennes au sud, domaines devenus fermes, forêt, puis quartiers résidentiels bâtis sur d’anciennes terres agricoles. Pour une souris, cela fait cinq terrains de jeu différents.',
    zones: [
      {
        nom: 'Le vieux village, de l’église à la place de la Tour',
        texte: 'Le **vieux village**, de type briard, est traversé par le **Morbras**. On y trouve l’église Saint-Nicolas, l’ancienne mairie-école de 1860 devenue école de musique, le lavoir couvert en 1843, et place de la Tour la base d’une **tour féodale** écroulée en 1866 (Wikipédia). L’église montre des murs en moellons, comme on en voit dans les bourgs anciens : entre deux pierres, le mortier se creuse et ouvre une galerie toute prête. Notre traitement y suit les façades mètre par mètre, puis descend dans les caves.',
        photo: photoVille('la-queue-en-brie', 'derat-pont-morbras-jean-jaures.jpg', 'Voûte de pierre du Morbras sous la rue Jean-Jaurès à La Queue-en-Brie', 'La **voûte de pierre du Morbras**, rue Jean-Jaurès : dans une maçonnerie ancienne, un joint manquant vaut une porte pour la souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pont_Morbras_Rue_Jean_Jaur%C3%A8s_Queue_Brie_2.jpg'),
      },
      {
        nom: 'La Pierre Lais et son lavoir d’hiver',
        texte: 'Une **fontaine** de 1873 alimente à la **Pierre Lais** le bassin d’un ancien lavoir ; son eau, moins froide que celle du ruisseau, y attirait les lavandières à la mauvaise saison (Wikipédia). Autour, murets, lierre, grands arbres et maisons claires. La souris n’y vient pas boire, elle s’en passe très bien. Elle y cherche plutôt le couvert des plantes et la cabane d’à côté. Dans ce secteur, nous vérifions en priorité les remises adossées aux murets et les tuyaux qui ressortent en façade.',
        photo: photoVille('la-queue-en-brie', 'lavoir-pierre-lais.jpg', 'Bassin du lavoir de la Pierre Lais couvert de plantes basses, entre murets et arbres, à La Queue-en-Brie', 'Le **lavoir de la Pierre Lais**, envahi de verdure : muret, lierre et haie composent un chemin couvert jusqu’aux remises voisines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_Pierre_Lais_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'L’Hermitage et les Marmousets, anciens domaines',
        texte: 'Du château de l’**Hermitage**, peu à peu converti en ferme, il ne subsiste qu’un pavillon d’angle au bord du Morbras ; le domaine des **Marmousets** garde un château et une glacière (Wikipédia). Portails de bois, toitures de tuiles, bâtiments d’exploitation : dans des volumes pareils, une souris passe l’hiver sans témoin. Le bas d’une vieille porte charretière laisse passer bien plus que 6 mm. Pour ce type de propriété, le traitement se découpe bâtiment par bâtiment, avec un relevé séparé pour chacun.',
        photo: photoVille('la-queue-en-brie', 'derat-portail-hermitage.jpg', 'Portail ancien et bâtiments couverts de lierre au domaine de l’Hermitage à La Queue-en-Brie', 'Le **portail de l’Hermitage** : sous des vantaux de bois usés et derrière un mur couvert de lierre, la souris circule sans être vue.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Domaine_Hermitage_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_2.jpg'),
      },
      {
        nom: 'La forêt de Notre-Dame et le bois des Friches',
        texte: 'Au sud, chênes et bouleaux de la **forêt domaniale** cachent une vingtaine de mares. Plus près des toits, le **bois des Friches** est un quartier résidentiel boisé dont les premières constructions datent de 1975 (Wikipédia). Quand on vit sous les arbres, on empile du bois, on garde un abri, on nourrit les oiseaux : trois habitudes qui profitent aux rongeurs. Le premier froid pousse ensuite la souris vers le garage. C’est la saison où un traitement précoce évite une colonie au printemps.',
        photo: photoVille('la-queue-en-brie', 'allee-verte.jpg', 'L’allée Verte, chemin stabilisé entre deux lisières boisées', 'L’**allée Verte**, entre deux lisières boisées : du sous-bois à une buanderie tiède, il n’y a parfois qu’un jardin à traverser.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Verte_-_La_Queue-en-Brie_(FR94)_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'Centre-ville, Marnières, Ormoies et quartiers scolaires',
        texte: 'La mairie a quitté le vieux village en 1975 pour le **centre-ville** actuel. Autour, les trois quartiers des **Ormoies**, les **Bordes**, le **Val Fleuri** et la résidence des **Marnières**, là depuis les années 1960 (Wikipédia), forment la ville des résidences et des pavillons. L’école du village, elle, a rejoint dès 1938 le site de l’actuelle école **Jean-Jaurès**. Caves partagées, locaux à vélos, cantines, vides sanitaires : chaque bâtiment a son point faible. En collectif, le traitement réunit logement touché, cave et local à déchets.',
        photo: photoVille('la-queue-en-brie', 'groupe-scolaire-jean-jaures.jpg', 'Bâtiment de brique et de pierre à toits de tuiles du groupe scolaire Jean-Jaurès à La Queue-en-Brie', 'Le **groupe scolaire Jean-Jaurès** : dans une école, réserve de cantine et placards de classe se contrôlent pendant les vacances.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89cole_Primaire_Jean_Jaur%C3%A8s_Queue_Brie_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à La Queue-en-Brie : quatre photos pour mettre un nom sur vos indices',
    intro: 'Un bruit au plafond du sous-sol, trois grains noirs sur l’établi, un paquet de biscottes entamé : le visiteur laisse sa carte avant de se montrer. Ses heures de pointe se situent juste après la nuit tombée et peu avant l’aube, selon l’université du Nebraska. Comparez vos trouvailles à ces images, ou faites-les-nous parvenir par WhatsApp.',
    items: [
      {
        nom: 'La souris domestique, un gabarit de poche',
        texte: 'Mètre en main, comptez **13 à 18 cm** de bout en bout, la queue occupant à elle seule **7,5 à 10 cm** (université de Californie). Elle pèse entre **11 et 30 g** (Wikipédia) et bondit jusqu’à **25 cm** environ (université du Nebraska). Pattes épaisses et grosse tête trahissent au contraire un raton : [distinguer un jeune rat d’une souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** sur un sol de béton : la scène classique d’un sous-sol de pavillon aux Bordes ou d’une cave de résidence.' },
      },
      {
        nom: 'Ses crottes, semées sur le trajet',
        texte: 'De **3 à 6 mm** de long, elles tombent au rythme de **50 à 75 par jour** (université du Nebraska). Leur alignement dessine le parcours de l’animal, information précieuse : prenez la photo avant de nettoyer. Côté santé, Santé publique France cite la souris parmi les réservoirs de la **leptospirose** ; la **salmonellose** et la **chorioméningite lymphocytaire** figurent, elles, dans la fiche de l’université de Californie. Voir aussi [crottes de rat ou de souris, le comparatif en images](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à l’échelle d’une pièce de 10 centimes : si les vôtres sont bien plus longues, pensez au rat des berges du Morbras.' },
      },
      {
        nom: 'Le placard du bas et le nid de papier',
        texte: 'Un tiroir qui sent le **musc**, des confettis de mouchoir, un sac de farine percé à l’angle : la réserve a été adoptée. Avec ces fibres, auxquelles s’ajoutent isolant et vieux tissus, l’animal façonne son nid. Nous le cherchons derrière un tiroir, au dos d’un four encastré ou dans un carton de décorations de Noël. Conseils pour la cuisine : [réagir quand une souris s’invite en cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Des **crottes au fond d’un placard** : dans un appartement des Marnières, cette image nous envoie droit vers la gaine technique la plus proche.' },
      },
      {
        nom: 'Les entrées : un joint, une grille, une porte',
        texte: 'La liste varie selon l’âge de la maison. Vieux village : joints de pierre, soupiraux, seuils usés. Pavillons des années 1970 et 1980 : porte de garage affaissée, grille de vide sanitaire percée, tuyau mal calfeutré. L’université du Nebraska conseille de fermer dès **6 mm**, avec du **mortier**, du **treillis de cuivre**, de la **fibre d’inox** ou un **grillage à mailles serrées**. Tour complet : [les points d’entrée d’une souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une jeune **souris dans l’épaisseur d’un vieux mur** : au vieux village caudacien, nous sondons ce genre de creux à la lampe avant de les maçonner.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des souris à La Queue-en-Brie ? Forêt, champs, sous-sols et zones d’activités',
    paras: [
      'Commençons par la carte. La forêt occupe **390 hectares**, le Morbras coupe la ville, et certaines rues butent encore sur des cultures : rue des Palombes, les pavillons regardent un champ. Tout ce vert héberge des rongeurs l’été. Quand la nourriture se raréfie dehors, les clôtures ne les arrêtent pas. La maison située en première ligne reçoit les visites d’abord, puis ses voisines, de haie en haie.',
      'Vient ensuite le calendrier. Wikipédia, qui cite Météo-France, parle d’un hiver froid et de printemps peu arrosés. Or une souris bien au chaud ne connaît pas de trêve : **5 à 10 portées** dans l’année, de 5 ou 6 petits environ, après **18 à 21 jours** de gestation (université de Californie). Les jeunes de novembre sont parents avant février. Entre un traitement lancé à la Toussaint et un autre reporté à Pâques, l’ampleur du chantier n’a rien à voir.',
      'Troisième raison : le bâti. Plus de la moitié des résidences principales datent de la période 1971 à 1990, d’après l’Insee. Ces maisons ont un sous-sol ou un vide sanitaire, des percements ajoutés au fil des travaux (alarme, fibre, climatisation), et un garage devenu cellier. Chaque câble tiré après coup a pu laisser un trou non rebouché. Nous les recensons un par un, car un traitement sans fermeture ne fait que libérer la place.',
      'Enfin, la ville travaille. Zone industrielle de la **Croix Saint-Nicolas**, zone de la **RN 4**, **Chemin de la Montagne**, centres commerciaux de **Pince-Vent** et du **Morbras** (Wikipédia) : les palettes y circulent, et une souris voyage très bien dans un carton. À la maison aussi, un colis resté deux semaines au garage peut livrer un passager. Ouvrez les emballages dehors, aplatissez-les, sortez-les le jour de la collecte.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à La Queue-en-Brie (94510) : quatre temps, un seul fil conducteur',
    etapes: [
      { t: 'Vous décrivez, nous chiffrons', x: 'Envoyez la photo d’un indice sur WhatsApp ou racontez-nous au **07 68 07 72 19** ce que vous avez vu, et où. Un appartement se traite **dès 120 € TTC**. Pavillon, immeuble entier, entrepôt ou école : devis gratuit, communiqué avant tout rendez-vous ([les prix détaillés](/tarifs/deratisation)).' },
      { t: 'Nous lisons les lieux', x: 'Sous-sol, garage, cuisine, combles, puis l’extérieur : le technicien relie les indices entre eux jusqu’à situer le nid. Il marque au passage les ouvertures à fermer. En immeuble, il demande l’accès aux caves et au local technique, sans lesquels le diagnostic reste incomplet.' },
      { t: 'Nous capturons', x: 'Des pièges **en duo**, mécaniques ou connectés, jalonnent le trajet tous les **3 mètres** ou moins (université de Californie). S’y ajoutent des plaques engluées plaquées au bas des murs et, si le foyer le justifie, des **postes d’appâtage** fermés à clé, avec un biocide destiné aux professionnels. Vous préférez vous passer de raticide ? Le [multicapture Ekomille](/services/deratisation-ecologique) répond à cette demande.' },
      { t: 'Nous fermons et nous contrôlons', x: 'Plus de prise, plus de crotte fraîche : place au rebouchage, matériau choisi selon la pierre, le parpaing ou la tôle. Un contrôle valide le traitement, et un second passage a lieu si besoin, selon ce que prévoit le devis. L’attestation est remise, la **garantie d’un an** démarre.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à La Queue-en-Brie (94510) : cinq scénarios, cinq réponses',
    cas: [
      { t: 'Un sous-sol de pavillon aux Bordes ou aux Ormoies', x: 'Les croquettes baissent plus vite que le chien n’en mange, et l’établi se couvre de grains noirs. La faute, en général, à un joint de porte de garage durci. Nous équipons le pied des murs, changeons la réserve de contenant avec vous, puis fermons le jour sous la porte. Le traitement s’étend à la buanderie si elle communique.' },
      { t: 'Une cave de résidence', x: 'Quand un appartement du rez-de-chaussée signale une souris, la cave peut déjà en abriter plusieurs. Postes numérotés le long des boxes, trappes refermées, affichage dans le hall : nous travaillons avec le gestionnaire. Si les crottes dépassent nettement 6 mm, on change de rongeur : voyez [notre page rats pour la commune](/deratisation/la-queue-en-brie).' },
      { t: 'Une maison de moellons au vieux village', x: 'Épaisseur des murs, planchers sur lambourdes, combles perdus : la souris dispose de plusieurs étages de galeries. Nous écoutons, repérons les sorties actives, piégeons là, puis reprenons les joints au mortier. Tout fil grignoté est signalé, car l’université de Californie y voit une cause possible d’incendie.' },
      { t: 'Un entrepôt ou un atelier de zone d’activités', x: 'À la Croix Saint-Nicolas comme au Chemin de la Montagne, une porte de quai reste levée une partie de la journée. Nous ceinturons les murs de dispositifs repérés sur un plan, traitons la salle de pause, oubliée classique, et programmons les relevés hors production.' },
      { t: 'Une cuisine de collectivité', x: 'Cantine d’école ou cuisine d’établissement de soins : le règlement (CE) 852/2004 attend des procédures contre les nuisibles, écrites et suivies. Chaque visite alimente un registre, chaque poste porte un numéro, et rien n’est posé à portée des convives. Intervention avant l’arrivée des équipes ou après la plonge.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à La Queue-en-Brie : propriétaire occupant, HLM, copropriété, la règle dans chaque cas',
    paras: [
      'Deux tiers des résidences principales (**66,4 %**, Insee 2023) sont habitées par leur propriétaire : le traitement est alors à sa charge, sans intermédiaire. Pensez à conserver le compte rendu. Il précise quelles pièces ont été équipées et quels passages fermés, ce qui rassure un futur acquéreur ou un locataire.',
      'Près d’un quart des résidences principales (**23,8 %**) sont louées en HLM. Dans le parc social comme dans le privé, l’article 6 de la loi du 6 juillet 1989 s’applique : pas de location d’un logement infesté par des nuisibles ou des parasites. Service-public.fr en fait aussi une condition du logement décent. Décrivez les faits au bailleur dans un courrier daté, joignez vos photos, gardez un double.',
      'Reste le cas des caves, des gaines et des locaux à poubelles : ce sont des parties communes, donc l’affaire du syndic ou du bailleur. La dépense de dératisation peut ensuite apparaître dans les charges récupérables (service-public.fr). Pour savoir qui avance quoi, reportez-vous à [notre guide location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour une maison avec sous-sol à La Queue-en-Brie ?', a: 'Il s’établit sur devis gratuit, car un sous-sol complet, un garage et des combles n’exigent pas le même équipement qu’un deux-pièces. L’appartement, lui, se traite **dès 120 € TTC**. Quelques photos suffisent pour vous donner un prix avant le rendez-vous ([voir les tarifs](/tarifs/deratisation)).' },
    { q: 'Urgence un dimanche aux Marnières : quelqu’un peut-il venir ?', a: 'Oui, l’équipe tourne sept jours sur sept. Dites-nous l’étage, l’âge des enfants, ce qui a été rongé : nous classons l’urgence, réservons un horaire et annonçons le prix. Le technicien part de Saint-Maurice avec son matériel complet.' },
    { q: 'Mon jardin touche la forêt de Notre-Dame : dois-je traiter l’extérieur ?', a: 'Traiter la forêt n’aurait aucun sens, et traiter tout le jardin guère plus. Nous nous concentrons sur la bande qui longe la maison : tas de bois, abri, composteur, grilles basses. Un traitement ciblé à cet endroit, plus des ouvertures refermées, change la donne.' },
    { q: 'Rue des Palombes, face au champ : les souris arrivent-elles après la moisson ?', a: 'Une parcelle fauchée offre moins de couvert, et les rongeurs se rabattent sur les haies puis sur les bâtiments. Faites le tour de vos aérations et de la porte du garage à la fin de l’été, avant que la première souris ne le fasse pour vous.' },
    { q: 'Je vis dans une résidence des Marnières : dois-je prévenir mes voisins ?', a: 'Oui, et le gardien ou le gestionnaire aussi. Une colonne technique dessert plusieurs cuisines : si un seul appartement s’équipe, l’animal change simplement de palier. Un mot dans le hall permet de savoir en deux jours quels logements sont concernés.' },
    { q: 'Ma maison du vieux village a des murs en pierre : le rebouchage va-t-il les abîmer ?', a: 'Non. Nous garnissons le joint creusé avec un mortier accordé à la maçonnerie, et nous glissons un treillis de cuivre là où le mur doit continuer de respirer. Les soupiraux gardent leur fonction derrière un grillage à mailles de 6 mm.' },
    { q: 'Le Morbras passe derrière chez moi : est-ce un aimant à souris ?', a: 'Pas l’eau elle-même : une souris peut vivre sans boire, d’après l’université de Californie. La végétation des berges, en revanche, lui offre un couvert. Au bord du ruisseau, méfiez-vous davantage du rat et consultez la page [dératisation à La Queue-en-Brie](/deratisation/la-queue-en-brie).' },
    { q: 'Que vérifier dans un pavillon caudacien des années 1970 ou 1980 ?', a: 'Cinq points : le joint bas de la porte de garage, les grilles du vide sanitaire, le percement du tuyau de gaz ou d’eau, la trappe du grenier et l’arrivée des câbles récents. Une lampe allumée dans le garage, la nuit, révèle de l’extérieur les jours à combler.' },
    { q: 'Une souris au collège ou à l’école : que doit faire l’établissement ?', a: 'Alerter le service gestionnaire, isoler les denrées et noter les lieux d’observation. La commune compte plusieurs groupes scolaires et un collège (Wikipédia) : nous y travaillons sans élèves, avec des dispositifs verrouillés, et livrons un plan annoté à la direction.' },
    { q: 'Mon atelier est à la Croix Saint-Nicolas : un suivi régulier est-il utile ?', a: 'Dès que des marchandises entrent et sortent, oui. Un contrôle périodique repère une arrivée avant qu’elle ne devienne une colonie, et le registre sert de preuve auprès d’un client ou d’un inspecteur. Le rythme dépend de ce que vous stockez.' },
    { q: 'Je pose des graines pour les mésanges : est-ce que cela nourrit aussi les souris ?', a: 'Ce qui tombe au sol, oui. Installez un plateau sous la mangeoire, videz-le le soir et éloignez l’ensemble de la façade. Le sac de graines, quant à lui, va dans un seau métallique à couvercle, pas sur le sol du garage.' },
    { q: 'Que risque-t-on à repousser le traitement au printemps ?', a: 'De multiplier les nids. Avec des petits capables de se reproduire à 5 ou 6 semaines (université de Californie), deux souris de l’automne deviennent un groupe installé dans plusieurs pièces. Le travail reste possible, mais il réclame plus de pièges et plus de temps.' },
    { q: 'Faut-il jeter la nourriture du placard visité ?', a: 'Tout emballage percé ou souillé part à la poubelle. Conserves et bocaux intacts se gardent après lavage. Rangez ensuite farine, pâtes et biscuits dans du verre ou du métal : le carton et le plastique mince ne résistent pas aux incisives.' },
    { q: 'Comment assainir une cave pleine de crottes ?', a: 'Portes ouvertes trente minutes, gants enfilés, puis un mélange d’eau de Javel (une dose pour neuf doses d’eau) déposé sur les salissures, à laisser cinq minutes. On essuie, on emballe, on jette. Ni balayage ni aspiration à sec, préviennent les centres américains de contrôle des maladies ([se protéger de la leptospirose](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Le bruit vient d’un mur, sans aucune crotte visible : où est la souris ?', a: 'Probablement dans le vide du doublage, où elle a pu emporter de l’isolant pour son nid. Nous cherchons la sortie : prise mal jointe, plinthe décollée, coffre de volet. Le piège se pose devant cette issue plutôt qu’au milieu de la pièce ([une souris derrière la cloison](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'J’ai attrapé une souris dans une boîte : jusqu’où faut-il l’emmener ?', a: 'La question est piégeuse : à 800 mètres environ, certaines retrouvent encore leur logis, rapporte l’université de Californie. Et relâcher l’animal en forêt n’empêche pas sa famille de rester dans le garage. Mieux vaut traiter le groupe entier et fermer derrière lui.' },
    { q: 'Mon fromage ne donne rien sur la tapette : que changer ?', a: 'L’emplacement avant l’appât. Un piège isolé au centre d’une pièce reste ignoré ; deux pièges côte à côte, perpendiculaires au mur, sur la ligne des crottes, prennent bien mieux. Notre article détaille [où placer un piège à souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'De la paille de fer dans le trou, est-ce une bonne idée ?', a: 'Pour quelques jours seulement. Elle rouille, note l’université de Californie, puis s’effrite et le passage se rouvre. Le treillis de cuivre ou la fibre d’inox tiennent dans la durée, surtout dans un sous-sol humide.' },
    { q: 'Vous déplacez-vous dans les villes autour de La Queue-en-Brie ?', a: 'Oui : [Le Plessis-Trévise](/souris/le-plessis-trevise) au nord, [Chennevières-sur-Marne](/souris/chennevieres-sur-marne) et [Ormesson-sur-Marne](/souris/ormesson-sur-marne) côté ouest, [Noiseau](/souris/noiseau) et [Sucy-en-Brie](/souris/sucy-en-brie) au sud-ouest, [Santeny](/souris/santeny) au sud, [Pontault-Combault](/souris/pontault-combault) à l’est. Pour les autres communes, voyez [le Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Que se passe-t-il si j’entends de nouveau gratter après votre départ ?', a: 'Vous nous rappelez au **07 68 07 72 19**. Pendant douze mois, la garantie couvre les pièces traitées : nous revenons, cherchons l’accès nouveau ou oublié et reprenons les captures. Notre voiture peut arriver sans marquage si vous tenez à la discrétion.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_VILLE, WIKI_FORET, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à La Queue-en-Brie (94510) : l’essentiel avant de décrocher le téléphone',
      points: [
        '**Combien ?** Dès 120 € TTC en appartement ; devis offert pour un pavillon, une école ou un entrepôt ([tarifs](/tarifs/deratisation)).',
        '**Par où ?** Un jour de 6 mm : bas de garage, grille basse, joint de moellon, gaine d’immeuble.',
        '**Où dort-elle ?** À quelques mètres de vos placards, car elle s’éloigne peu de son nid.',
        '**Quand ?** Dès les premières nuits froides, surtout près de la forêt et des champs.',
        '**Avec quoi ?** Pièges, plaques engluées, postes sous clé, ou Ekomille si vous refusez les raticides.',
        '**Et après ?** Les accès sont rebouchés, une attestation vous est remise, la garantie court un an.',
        '**Qui vient ?** Un technicien Certibiocide, tous les jours, y compris le soir.',
      ],
    },
    barometre: 'Nos données locales proviennent de l’Insee et de Wikipédia (commune et forêt de Notre-Dame), celles sur l’animal des universités de Californie et du Nebraska et de Santé publique France. Pour la méthode générale : [notre page consacrée aux souris](/services/souris).',
    interventionNote: 'Curieux de voir comment se déroule une capture ? Nous avons raconté [un chantier souris dans le 11e arrondissement de Paris](/blog/souris-plaque-engluee-paris-11), de la première crotte à la dernière plaque.',
    methodes: {
      titre: 'Souris à La Queue-en-Brie : cinq outils et l’endroit où chacun sert',
      intro: 'Un box de cave, une grange de l’Hermitage et une cuisine de pavillon n’ont ni les mêmes accès ni les mêmes occupants. Nous composons donc le traitement sur place.',
      items: [
        { t: 'Le piège mécanique', x: 'Pour les cuisines et les buanderies : rapide, sans produit, posé en duo contre la plinthe. Sa version connectée surveille à distance un sous-sol ou un local technique.' },
        { t: 'La plaque engluée', x: 'Pour les passages étroits, derrière un meuble ou le long d’un mur de cave. Elle est relevée à chaque visite et jamais laissée à portée d’un chat ou d’un enfant.' },
        { t: 'Le poste d’appâtage', x: 'Pour les caves de résidence et les entrepôts : un coffret à clé, un biocide professionnel, une manipulation réservée aux titulaires du **Certibiocide**. L’appât agit en plusieurs jours.' },
        { t: 'Le multicapture Ekomille', x: 'Pour les jardins avec animaux ou potager : l’appareil [capture à la chaîne sans raticide](/services/deratisation-ecologique), un rongeur après l’autre.' },
        { t: 'Le calfeutrage', x: 'Pour tout le monde. Mortier sur la pierre, grillage sur les aérations, inox ou cuivre autour des tuyaux : c’est lui qui fait durer le traitement.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à La Queue-en-Brie : six engagements de notre équipe',
      items: [
        { t: 'Annoncer avant de venir', x: 'Le montant est fixé d’après vos photos ; vous décidez ensuite, sans pression.' },
        { t: 'Chercher avant de poser', x: 'Notre dératiseur ne sort un piège qu’une fois le trajet et le nid situés.' },
        { t: 'Employer des gens certifiés', x: 'La certification Certibiocide est exigée pour appliquer les biocides professionnels ; toute l’équipe la possède.' },
        { t: 'Refermer derrière la souris', x: 'Un traitement sans rebouchage prépare la visite suivante. Nous faisons les deux.' },
        { t: 'Écrire ce qui a été fait', x: 'Votre attestation nomme les pièces, les accès et les dispositifs : bailleur, syndic et contrôleur y trouvent leur compte.' },
        { t: 'Répondre à l’urgence', x: 'Soir, samedi ou dimanche, au départ de Saint-Maurice, avec un véhicule neutre sur demande.' },
      ],
    },
    attente: {
      titre: 'La souris est là, le technicien arrive : que faire à La Queue-en-Brie d’ici là ?',
      faire: [
        'Mettre sous **verre ou métal** tout ce qui se grignote, y compris les croquettes du garage.',
        'Dégager **trente centimètres** le long des murs du sous-sol pour laisser voir les traces.',
        'Photographier l’**alignement des crottes** avant tout nettoyage.',
        'Prévenir le **gestionnaire** si vous partagez une cave ou une gaine.',
        'Garder sous la main les clés de la **cave**, du local technique et de l’abri de jardin.',
      ],
      eviter: [
        'Passer un coup de **balai à sec** dans le garage.',
        'Reboucher **dans la précipitation** : la souris resterait enfermée chez vous.',
        'Laisser un **raticide en sachet** à même le sol, à la merci du chien.',
        'Déménager les **cartons de la cave** vers la chambre, nid compris.',
        'Dépenser dans un **boîtier à ultrasons** ([ce qu’en dit la recherche](/blog/ultrasons-anti-rongeurs-efficaces)).',
      ],
      note: 'Vous recevez des voyageurs dans une annexe ou un studio ? La marche à suivre diffère un peu : [une souris dans un logement loué à la nuit](/blog/souris-airbnb-saint-maur-des-fosses).',
    },
    tarifsIntro: 'Pour La Queue-en-Brie, le prix dépend d’abord du type d’adresse : appartement (dès 120 € TTC), pavillon avec sous-sol, ancienne ferme, local d’activité. Le nombre d’accès à fermer et la surface à équiper font le reste, sur devis gratuit.',
    garantie: {
      titre: 'Garantie souris à La Queue-en-Brie : un an de tranquillité, noir sur blanc',
      paras: [
        'Pourquoi une souris reviendrait-elle ? Parce qu’un artisan a percé un mur depuis, qu’une grille a été heurtée par la tondeuse, ou que la cave de l’immeuble n’a pas été traitée en même temps que l’appartement.',
        'La garantie couvre **douze mois** les lieux inscrits au devis. Un appel suffit : nous revoyons les accès, reposons des pièges et complétons le traitement. Quand l’origine se situe dans une partie commune, notre compte rendu vous aide à saisir le gestionnaire.',
      ],
    },
    pros: {
      titre: 'Entrepôts, commerces, écoles et soins à La Queue-en-Brie : tenir la souris à distance',
      intro: 'Une palette de denrées souillée ou une gaine de machine rongée coûte plus cher qu’un contrôle régulier. Nous bâtissons le suivi avec votre responsable de site.',
      items: [
        { t: 'Zones d’activités et logistique', x: 'Ceinture de postes autour des murs, attention aux quais et aux salles de pause, relevés datés.' },
        { t: 'Boutiques des centres commerciaux', x: 'Réserves et faux plafonds contrôlés avant l’ouverture, coordination possible avec la galerie.' },
        { t: 'Établissements scolaires', x: 'Travail pendant les vacances ou le mercredi soir, schéma des dispositifs remis au gestionnaire.' },
        { t: 'Établissements de soins et résidences pour aînés', x: 'Cuisines, lingeries et locaux de service équipés de matériel fermé, avec l’accord des équipes.' },
      ],
    },
    prevention: {
      titre: 'Prévention à La Queue-en-Brie : cinq gestes pour que la souris reste en forêt',
      items: [
        { t: 'En septembre, le tour du pavillon', x: 'Grilles, seuils, percements de câbles : ce qui atteint 6 mm se ferme avant les premières gelées.' },
        { t: 'Au jardin, de l’air', x: 'Laissez une bande nue entre la haie et la façade. Le bois se range sur palette, à l’écart de la maison.' },
        { t: 'Au garage, du métal', x: 'Un seau à couvercle pour les graines, un autre pour les croquettes, des cartons sur étagère.' },
        { t: 'En résidence, de la vigilance', x: 'Porte du local à déchets fermée, cave vidée des papiers et vieux textiles, signalement rapide au gardien.' },
        { t: 'Toute l’année, un témoin', x: 'Un piège sans appât toxique, posé derrière la chaudière et regardé chaque mois, donne l’alerte.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à La Queue-en-Brie (94510) : un exterminateur au bout du fil',
      paras: [
        'Trois situations passent devant les autres : une souris dans la chambre d’un tout-petit ou d’une personne fragile, des câbles mis à nu, une cuisine professionnelle à quelques heures d’un contrôle. Signalez-le d’emblée, nous adaptons l’horaire.',
        'Composez le **07 68 07 72 19** ou envoyez vos photos par WhatsApp. Le prix est donné pendant l’échange, le technicien part de Saint-Maurice équipé pour débuter l’élimination aussitôt sur place. Pour se débarrasser des souris, chaque nuit gagnée compte.',
      ],
    },
    mairieNote: 'Terrain délaissé, dépôt d’ordures, maison abandonnée d’où sortent des rongeurs : à La Queue-en-Brie, signalez-le à la mairie, qui veille à la salubrité et peut rappeler ses obligations au propriétaire.',
  },
}
export default fiche
