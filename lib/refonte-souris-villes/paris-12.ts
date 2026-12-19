import type { RefontePun } from '@/lib/refonte-punaises'
import { wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Paris 12e (refonte du 19/12/2026). Faits sur l’arrondissement : infos.py (arrondissement municipal 75112) et
// dossier maquettes/outils/derat-blocs/dossiers/paris-12.txt (extrait Wikipédia « 12e arrondissement de Paris ») ; faits sur
// la souris : lib/refonte-souris-commun.ts. Rue Crémieux, sentier des Merisiers, avenue Daumesnil : descriptions des photos.
// Écartés : surface sans le bois (absente de l’extrait), rattachement du bois en 1929, « 6 jours sur 7 » du marché d’Aligre,
// 4 000 interventions de la Ville, règlement sanitaire de Paris (chiffres et règles de l’ancienne page, hors sources permises),
// rang de l’arrondissement par la surface et point culminant (palmarès).
// Voisins : Saint-Mandé et Charenton-le-Pont (dossier paris-12), Saint-Maurice (dossier saint-maurice : « Paris au nord avec le
// Bois de Vincennes ») ; 11e, 20e et 4e cités sans lien (pas de page souris).
const GEO = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : arrondissement municipal 75112, Paris 12e', url: 'https://geo.api.gouv.fr/communes?code=75112&type=arrondissement-municipal&fields=nom,code,codesPostaux,population,surface' }
const WIKI = wiki('12e arrondissement de Paris', 'situation, quartiers, gare de Lyon, viaduc des Arts et coulée verte, Bercy, bois de Vincennes, écoles, transports')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Halle du marché Beauvau place d’Aligre, abords animés de la gare de Lyon, arches de brique du viaduc des Arts, caves des immeubles anciens, rives du lac Daumesnil : le 12e arrondissement tend à la souris domestique un abri à chaque coin de rue. Notre équipe la piste jusqu’à son nid, la piège sur son trajet du soir, puis bouche une à une les fentes de 6 mm qu’elle emprunte.',
  societe: {
    titre: 'Société de dératisation à Paris 12e (75012) : de la Seine aux allées du bois, un arrondissement taillé pour la souris',
    paras: [
      'Le 12e arrondissement réunit **138 024 habitants** sur **16,37 km²**, bois de Vincennes compris (Insee). Posé au sud-est de la capitale, sur la rive droite, il touche le 11e et le 20e au nord, le 4e à l’ouest, la **Seine** au sud et, côté est, les communes de **Saint-Mandé** et de **Charenton-le-Pont** (Wikipédia). Quatre quartiers administratifs le composent, **Bel-Air**, **Picpus**, **Bercy** et les **Quinze-Vingts**, auxquels s’ajoutent des noms que chacun connaît : **Aligre**, **Reuilly**, le **faubourg Saint-Antoine**. Vue par une souris, cette mosaïque se résume à trois ressources : des sous-sols, des commerces de bouche et des espaces verts.',
      'La souris grise vit de presque rien. Il lui faut une brèche d’environ **6 mm**, de quoi tapisser un nid (papier déchiqueté, laine isolante, chiffon) et des miettes : elle tire l’humidité dont elle a besoin de sa nourriture et se passe de robinet (université de Californie). Elle reste aussi dans un périmètre réduit, son rayon d’action dépassant rarement **9 mètres** autour du nid. Celle qui file sur le carrelage de votre cuisine, à Daumesnil ou vers Nation, dort donc derrière une plinthe ou sous un meuble voisin. Notre **société de dératisation** localise d’abord ce refuge et ce trajet ; le choix du traitement vient ensuite.',
      'L’équipe, certifiée **Certibiocide**, part de **Saint-Maurice**, commune qui touche Paris par le bois de Vincennes, 7j/7, soirées et week-ends compris. Les rats des cours et des égouts ont leur propre page, la [dératisation à Paris 12e](/deratisation/paris-12) ; les blattes des colonnes d’eau, celle des [cafards à Paris 12e](/cafards/paris-12). Quand un appartement déborde de journaux et de cartons au point que les souris y nichent dans chaque pile, un [nettoyage Diogène dans le 12e](/nettoyage-diogene/paris-12) prépare le terrain avant le piégeage.',
    ],
  },
  chiffres: [
    { valeur: '8 431 hab/km²', texte: 'en moyenne dans le 12e, bois de Vincennes inclus (Insee). Hors du bois, caves, cours et gaines s’y touchent d’une adresse à la suivante.', source: GEO },
    { valeur: '40 sorties', texte: 'par jour au maximum pour une souris, surtout au crépuscule et peu avant l’aube, selon l’université du Nebraska.', source: NEBRASKA_G1105 },
    { valeur: '5 à 6 semaines', texte: 'suffisent à un souriceau pour devenir adulte, indique l’université de Californie ; une femelle peut avoir de 5 à 10 portées par an, raison de réagir sans attendre que les crottes se multiplient.', source: UC_IPM_SOURIS },
    { valeur: '3 m', texte: 'au plus entre deux pièges posés par paires le long d’un trajet, recommande l’université de Californie : il faut venir à elle.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Paris 12e : d’Aligre au lac Daumesnil, les cachettes secteur par secteur',
    intro: 'Les quatre quartiers administratifs du 12e couvrent de **123,6 hectares** (Quinze-Vingts) à **190,3 hectares** (Bercy), d’après Wikipédia. Côté souris, nous préférons cinq paysages : **Aligre**, la **gare de Lyon**, le **viaduc des Arts**, **Bercy** et le **bois de Vincennes**.',
    zones: [
      {
        nom: 'Aligre et la halle du marché Beauvau',
        texte: 'Place d’Aligre se dresse la halle couverte du **marché Beauvau**. Un marché alimentaire, pour une souris, c’est une suite d’aubaines : cagettes empilées, sacs entamés, déchets qui attendent la collecte, réserves de commerçants aménagées en rez-de-chaussée ou au sous-sol des immeubles qui l’entourent. Le traitement vise donc les **réserves**, les caves louées comme entrepôts et les locaux poubelles partagés. Postes verrouillés le long des murs, pièges sur les trajets, puis fermeture des trous laissés autour des canalisations.',
        photo: photoVille('paris-12', 'marche-beauvau.jpg', 'La halle du marché Beauvau, place d’Aligre, dans le 12e arrondissement de Paris', 'La halle du **marché Beauvau**, place d’Aligre : cagettes, sacs et réserves des commerces alentour sont les premiers endroits où une souris vient se servir.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1010871_Paris_XII_Place_Aligre_March%C3%A9_Beauvau_reductwk.JPG'),
      },
      {
        nom: 'Autour de la gare de Lyon',
        texte: 'Reconstruite en **1900**, la **gare de Lyon** rassemble grandes lignes, RER et métro ; trois lignes de bus y ont leur terminus et les bus de nuit en partent (Wikipédia). Ce va-et-vient charrie livraisons, colis et emballages. Dans un immeuble de bureaux du secteur, la souris profite des espaces que nul ne regarde : dessus des faux plafonds, planchers techniques, chemins de câbles, locaux de stockage. Le traitement s’y cale après le départ des salariés, chaque piège portant un numéro reporté sur un plan.',
        photo: photoVille('paris-12', 'gare-de-lyon.jpg', 'La façade de la gare de Lyon et sa tour de l’horloge, à Paris', 'La façade de la **gare de Lyon** et sa tour de l’horloge : cartons et colis qui transitent par le quartier peuvent déplacer une souris d’un sous-sol à un autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_ouest_Gare_Lyon_Paris_10.jpg'),
      },
      {
        nom: 'Le viaduc des Arts et la coulée verte René-Dumont',
        texte: 'L’ancien viaduc qui conduisait à la gare de Paris-Bastille, démolie en 1984, a conservé ses arcades : dessous, les ateliers du **viaduc des Arts** ; dessus, la **coulée verte René-Dumont**, aménagée sur les anciennes voies (Wikipédia). Voûtes en maçonnerie et terrasses au pied de l’avenue Daumesnil offrent à la souris des joints creusés par le temps et des ateliers remplis de cartons. Le traitement d’un local sous arche part du fond de la voûte, des arrivées d’eau et du seuil ; chaque joint ouvert est ensuite comblé au mortier.',
        photo: photoVille('paris-12', 'viaduc-des-arts.jpg', 'Les arches en brique du viaduc des Arts et leurs terrasses, avenue Daumesnil', 'Les **arches du viaduc des Arts**, avenue Daumesnil : une voûte de brique aux joints usés laisse filer une souris jusque dans l’atelier qu’elle abrite.', 'David McSpadden', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Viaduc_des_arts,_Paris_23_May_2014.jpg'),
      },
      {
        nom: 'Bercy, entre la Seine et le parc',
        texte: 'Côté Bercy, la halle aux vins a été restructurée dans les années 1980 ; autour du **parc de Bercy** se sont implantés un palais omnisports, un centre culturel et, à proximité, un musée des arts forains, tandis que la **gare de Bercy** dessert le quartier (Wikipédia). Une école de boulangerie et de pâtisserie occupe la rue des Pirogues-de-Bercy : farine et denrées ne sont jamais loin. Pelouses, bassins et massifs d’un côté, immeubles riverains de l’autre : la souris passe des uns aux autres, et le traitement porte sur les deux.',
        photo: photoVille('paris-12', 'parc-de-bercy.jpg', 'Un bassin et sa passerelle dans le parc de Bercy, devant des immeubles', 'Un bassin et sa passerelle au **parc de Bercy** : les massifs nourrissent la souris aux beaux jours, les sous-sols des immeubles riverains l’hébergent quand il fait froid.', 'DiscoA340', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pond_in_the_Parc_de_Bercy.jpg'),
      },
      {
        nom: 'Lac Daumesnil, parc floral : la lisière du bois de Vincennes',
        texte: 'Avec le bois de Vincennes, l’arrondissement s’étend jusqu’au **lac Daumesnil**, au parc floral, au parc zoologique ouvert en 1934 sur 14 hectares, au jardin d’agronomie tropicale et aux théâtres de la Cartoucherie (Wikipédia). Dans ce vaste ensemble boisé, la souris vit dehors, sous la litière de feuilles et dans les talus. Elle s’approche des constructions dès qu’un abri tiède et des restes s’y présentent : cabanes, locaux techniques, loges, rez-de-chaussée des immeubles qui bordent le bois. Le bois relève de la Ville de Paris ; le traitement d’un immeuble riverain revient à son propriétaire ou à son syndic.',
        photo: photoVille('paris-12', 'lac-daumesnil.jpg', 'Le lac Daumesnil et ses rives boisées dans le bois de Vincennes', 'Le **lac Daumesnil** et ses rives boisées : au bois, la souris vit sous les feuilles ; c’est en gagnant les bâtiments alentour qu’elle devient un souci.', 'Julien Magne', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Le_Lac_Daumesnil_2010.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Paris 12e : quatre photos pour reconnaître la bête et ses traces',
    intro: 'Discrète, la souris sort de préférence quand la lumière baisse, puis de nouveau juste avant le lever du soleil, jusqu’à une quarantaine d’allers-retours par jour (université du Nebraska). Dans un deux-pièces de Picpus comme dans une réserve proche de la gare de Lyon, ce sont donc ses traces que l’on remarque en premier. Comparez-les à ces images.',
    items: [
      {
        nom: 'La souris grise (Mus musculus)',
        texte: 'Mesurez-la de la truffe à l’extrémité de la queue : **13 à 18 cm**, dont **7,5 à 10 cm** rien que pour la queue, et un poids de **11 à 30 g** selon l’université de Californie et Wikipédia. Une marche de **25 cm** environ se franchit d’un bond, et une brèche de **6 mm** lui ouvre le passage (université du Nebraska). Un doute avec un jeune surmulot : [distinguer un rat d’une souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris grise** : celle qui longe la plinthe d’un appartement ancien de l’arrondissement ou d’un logement neuf de Bercy, toujours au ras du mur.' },
      },
      {
        nom: 'Ses crottes, premier signal',
        texte: 'Une seule souris en abandonne **50 à 75** chaque jour, minuscules (**3 à 6 mm**) et sombres, d’après l’université du Nebraska : elles s’accumulent derrière la cuisinière ou dans le tiroir à torchons. Ni balai ni aspirateur pour les ramasser : pour Santé publique France, la souris figure au nombre des réservoirs de **leptospirose**, et l’université de Californie cite en plus **salmonellose** et **chorioméningite lymphocytaire**. Pour les distinguer de celles du rat : [reconnaître les crottes de rongeurs](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** voisinant avec deux pièces (10 et 20 centimes) : glissez une pièce dans le cadre, et la photo suffit pour confirmer l’intrus.' },
      },
      {
        nom: 'Placards, réserves et nid',
        texte: 'Paquet de riz entamé, coin de carton grignoté, boulettes de papier déchiré, **odeur musquée** quand on ouvre un placard : ces indices signalent une souris installée. Le nid ressemble à une boule de charpie : papier, isolant ou chiffon réduits en lanières ; il se loge sous l’évier, derrière un tiroir bas ou au fond d’une cave encombrée ([que faire quand la souris est dans la cuisine](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Au fond d’un placard, contre une cloison, des **crottes** alignées : dans une cuisine du 12e, c’est ce recoin, avec le dessous de l’évier, que le technicien inspecte d’emblée.' },
      },
      {
        nom: 'Les fentes qui lui servent de porte',
        texte: 'Une ouverture de **6 mm** ou davantage lui suffit : jour autour d’une colonne d’eau, trou de gaine électrique, lame de parquet disjointe, soupirail, joint de brique creusé sous une arche. L’université du Nebraska conseille **treillis de cuivre**, **laine d’acier inoxydable**, **grillage à maille de 6 mm** ou **mortier** ([comment une souris s’invite chez vous](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Coincée entre une pierre et une façade, une **souris à l’affût** : dans un immeuble ancien du 12e, chaque joint dégradé peut lui ouvrir le passage.' },
      },
    ],
  },
  local: {
    titre: 'Paris 12e côté souris : caves, métiers de bouche, hiver et petites maisons',
    paras: [
      'Un immeuble ancien du 12e possède en général une cave, une cour, un local poubelles et des colonnes qui montent jusqu’aux derniers étages. Pour une souris, cet empilement fonctionne comme un escalier de service : elle niche dans un carton de cave, longe la gaine qui accompagne la colonne d’eau et ressort sous un évier du troisième. Notre traitement comprend donc, quand le syndic l’accepte, une visite des parties communes.',
      'L’arrondissement nourrit aussi la souris par ses métiers de bouche : la halle Beauvau place d’Aligre, une école professionnelle de la boucherie boulevard Soult, une école de boulangerie et de pâtisserie à Bercy (Wikipédia). Denrée stockée au sol, sac de farine ouvert, poubelle de cuisine qui attend la collecte : chacun devient une ressource. Le règlement européen (CE) n° 852/2004 oblige d’ailleurs chaque professionnel du secteur alimentaire à organiser sa lutte contre les nuisibles, et nos visites en laissent une trace écrite.',
      'À l’air libre, une souris ne passe pas sa première année ; abritée et au chaud, elle tient deux à trois ans (Wikipédia). La gestation dure **18 à 21 jours**, une femelle enchaîne de **5 à 10** mises bas par an, chacune d’environ cinq ou six souriceaux, lesquels deviennent reproducteurs au bout de **5 ou 6 semaines**, toujours selon l’université de Californie. Dans une cave tiède du faubourg Saint-Antoine ou un faux plafond de bureau, l’hiver ne ralentit rien : deux ou trois souris aperçues en novembre peuvent former une colonie bien installée au printemps.',
      'Le 12e garde enfin des îlots aux allures de village : la **rue Crémieux**, pavée et bordée de maisons basses aux façades pastel, ou le **sentier des Merisiers**, entre grilles, mur enduit et maison à colombages (photos Wikimedia). Seuils, soupiraux et jardinets y offrent à la souris couvert et entrée. Le traitement d’une maison de ville se chiffre sur devis, une fois chaque niveau visité, sous-sol et comble compris.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Paris 12e (75012) : notre méthode en quatre étapes, du cliché au rebouchage',
    etapes: [
      { t: 'Le premier contact', x: 'Un cliché des crottes ou d’un sachet percé sur WhatsApp, ou un coup de fil au **07 68 07 72 19** : l’espèce est confirmée et le prix fixé à distance. Pour un appartement, le traitement s’affiche **dès 120 € TTC** ; boutique, maison de ville ou parties communes reçoivent un chiffrage personnalisé ([notre grille](/tarifs/deratisation)).' },
      { t: 'Sur place, la recherche du nid', x: 'Torche allumée, le technicien suit les crottes comme un fil d’Ariane jusqu’au gîte. Il retire les plinthes amovibles des meubles de cuisine, ouvre la trappe de baignoire, descend à la cave et, dans un bureau, regarde au-dessus des dalles. Toute brèche d’au moins 6 mm figure ensuite sur un plan.' },
      { t: 'Le piégeage', x: 'Sur chaque trajet, le technicien dispose ses pièges mécaniques ou connectés en duo, avec **3 mètres** d’écart maximum comme le préconise l’université de Californie ; contre les murs empruntés, il ajoute des plaques engluées ; là où il le faut, des **postes d’appâtage sécurisés**, verrouillés, reçoivent un biocide destiné aux seuls professionnels. Vous préférez éviter le raticide ? Le [piège multicapture Ekomille](/services/deratisation-ecologique) reste possible.' },
      { t: 'Boucher, vérifier, attester', x: 'Les captures faites, nous fermons les accès repérés : treillis métallique, inox, grillage fin, mortier. Vient ensuite une visite de contrôle, et un second passage si besoin. L’**attestation** remise au syndic, au bailleur ou au service d’hygiène décrit les entrées trouvées, et les pièces traitées restent **garanties un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Paris 12e (75012) : cinq demandes typiques de l’arrondissement',
    cas: [
      { t: 'Un appartement ancien du côté de Nation', x: 'Grattements derrière le tablier de la baignoire, crottes dans le tiroir du four : la souris a trouvé le jour laissé autour d’une évacuation et monte de la cave par le coffrage. Le traitement se fait d’abord dans le logement : pièges, puis passage fermé au mortier ; si le sous-sol est en cause, un constat écrit part chez le syndic.' },
      { t: 'La réserve d’un commerce alimentaire à Aligre', x: 'Sacs percés, cartons grignotés au pied des rayonnages : dispositif numéroté installé avant l’ouverture, registre tenu à chaque visite, stockage sur palettes conseillé, attestation prête pour le contrôle sanitaire.' },
      { t: 'Des bureaux près de la gare de Lyon', x: 'Crottes sur un poste de travail le lundi matin, câbles mordillés sous un plancher technique. Le risque dépasse l’hygiène : l’université de Californie range l’incendie parmi les suites possibles d’une gaine grignotée. Intervention en soirée, pièges au-dessus des dalles, goulottes refermées.' },
      { t: 'Un atelier sous les arches du viaduc', x: 'Boutique ou atelier logé sous une voûte : la souris arrive par les joints de brique, les gaines et le seuil. Nous inspectons le fond de l’arche, posons des pièges contre les parois et comblons les joints ouverts une fois les prises obtenues.' },
      { t: 'Une petite maison ou un rez-de-chaussée sur jardin', x: 'Rue pavée, sentier ou cour arborée : la souris passe du jardinet à la cuisine par un soupirail, une porte de cave mal ajustée ou une grille d’aération. Pièges dedans et dehors, grilles doublées d’un grillage à maille de 6 mm. Des terriers plus gros trahissent un rat : voyez alors la [dératisation à Paris 12e](/deratisation/paris-12).' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Paris 12e : à qui revient la facture dans un immeuble parisien ?',
    paras: [
      'Côté location, la règle tient en une phrase : le propriétaire qui loue doit fournir, selon l’article 6 de la loi n° 89-462 (6 juillet 1989), des lieux où aucune espèce nuisible ni aucun parasite ne prolifère, et service-public.fr exclut tout animal nuisible d’un logement décent. Des souris dès vos premiers jours dans les lieux ? Un courrier au propriétaire, photos datées jointes, s’impose.',
      'En copropriété, caves, cours, locaux poubelles et colonnes techniques sont des parties communes : le syndic commande leur dératisation ; d’après service-public.fr, le bailleur a le droit de refacturer ce poste à ses locataires au titre des charges. Sans ce volet collectif, les souris de la cave reprennent la place libérée.',
      'Commerçant ou artisan, vous devez pouvoir justifier vos mesures ; notre attestation liste les entrées repérées et les pièces traitées. Les règles en détail : [qui règle la note des nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte le traitement d’un appartement envahi par les souris dans le 12e ?', a: 'Comptez **dès 120 € TTC** pour le traitement d’un appartement, qu’il s’agisse d’un studio de Bel-Air ou d’un grand logement de Picpus. Boutique, restaurant, maison de ville ou caves : devis gratuit, communiqué avant toute visite ([prix de la dératisation](/tarifs/deratisation)).' },
    { q: 'Un dimanche ou un soir de semaine, pouvez-vous intervenir en urgence dans le 12e ?', a: 'Oui : l’équipe tourne 7j/7, soirées et samedis-dimanches inclus. Décrivez-nous la scène au téléphone ou sur WhatsApp : vous obtenez un horaire et un prix, et le technicien part de Saint-Maurice.' },
    { q: 'Je vis près du marché d’Aligre : les souris viennent-elles de la halle ?', a: 'Pas forcément de la halle elle-même, mais un marché alimentaire entretient une offre de nourriture régulière dans le voisinage. Ce qui compte, c’est votre immeuble : porte de cave qui ferme, local poubelles propre, soupiraux grillagés, et un syndic prévenu dès la première trace.' },
    { q: 'Dans mon immeuble ancien vers Nation, les souris passent-elles par la cave ?', a: 'C’est un chemin classique : depuis la cave, elles remontent en suivant colonnes montantes et gaines, puis entrent dans les logements par le pourtour des tuyaux. Nous les fermons chez vous et signalons au syndic ce qui relève des parties communes.' },
    { q: 'Mon bureau est près de la gare de Lyon : comment traitez-vous un faux plafond ?', a: 'Après la fermeture des bureaux. Les dalles sont déposées une à une pour trouver crottes et nid ; des pièges suivent les chemins de câbles et, au besoin, des postes verrouillés complètent le dispositif. Les goulottes ouvertes sont refermées.' },
    { q: 'J’ai un atelier sous les arches du viaduc des Arts : par où entre la souris ?', a: 'Par le fond de la voûte, les joints de brique creusés, les arrivées d’eau et d’électricité, le seuil de la porte. Une ouverture de 6 mm lui suffit. Nous inspectons ces points et les fermons au mortier ou avec un treillis de métal quand les captures sont terminées.' },
    { q: 'J’habite en bordure du bois de Vincennes : ces souris arrivent-elles de sous les arbres ?', a: 'C’est possible pour une partie d’entre elles : talus, feuillages et cabanes y abritent des rongeurs, qui tentent leur chance dans les bâtiments riverains. Inutile pour elle de trouver une flaque, sa nourriture l’hydrate (université de Californie) ; ce sont la chaleur et la nourriture de votre logement qui la retiennent. Grillager soupiraux et grilles d’aération est une parade efficace.' },
    { q: 'Ma résidence près du parc de Bercy est récente : peut-elle avoir des souris ?', a: 'Oui. Un bâtiment neuf n’arrête pas une souris si des fourreaux électriques, des traversées de dalle ou des bouches de ventilation restent ouverts. Prévenez le syndic : le traitement d’un sous-sol passe par des boîtiers d’appât verrouillés.' },
    { q: 'Boulanger ou boucher dans le 12e, que m’impose la réglementation ?', a: 'Le texte européen de référence, le règlement (CE) n° 852/2004, exige de chaque professionnel de l’alimentation une organisation contre les nuisibles, avec surveillance et preuves écrites. Concrètement : postes numérotés, registre rempli à chaque visite, attestation, passages hors des heures de vente.' },
    { q: 'Je loue un meublé de courte durée dans l’arrondissement : comment éviter les souris ?', a: 'Videz les placards de toute denrée entamée, sortez la poubelle à chaque départ et cherchez les crottes au moment du ménage. Notre article [un logement de vacances visité par une souris](/blog/souris-airbnb-saint-maur-des-fosses) décrit un cas vécu.' },
    { q: 'Une souris capturée vivante peut-elle être lâchée au bois de Vincennes ?', a: 'Mauvaise idée : à moins d’environ 800 mètres, une souris lâchée peut retrouver son logis (université de Californie), et le bois est bordé d’habitations. Le piège vivant ne sert que si les accès sont murés juste après.' },
    { q: 'Comment être sûr que les crottes trouvées sont celles d’une souris ?', a: 'Trois indices : une taille de 3 à 6 mm, une concentration au pied des murs ou derrière l’électroménager, et un nombre qui grimpe vite, puisqu’une souris en dépose 50 à 75 quotidiennement (université du Nebraska). Chez le rat, elles atteignent une tout autre taille.' },
    { q: 'Des grattements le soir dans une cloison : souris ou autre chose ?', a: 'Rien n’est certain sans indice, mais la souris bouge surtout en début de soirée et en fin de nuit, et peut quitter son nid jusqu’à 40 fois entre deux levers de soleil, note l’université du Nebraska. Un doublage garni d’isolant lui fait un abri tout trouvé : nous cherchons par où elle en sort, et c’est là que vont les pièges ([une souris entre deux cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Comment nettoyer proprement les crottes de souris ?', a: 'Fenêtres ouvertes pendant trente minutes, mains gantées, crottes mouillées d’une solution de Javel (une part pour neuf parts d’eau) que l’on laisse travailler cinq minutes, puis ramassage à l’essuie-tout glissé dans un sac noué : voilà le protocole des centres américains de contrôle des maladies. L’aspirateur et le balai restent au placard ([prévenir la leptospirose](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Les souris représentent-elles un danger pour les câbles électriques ?', a: 'Oui. Ses incisives entament les gaines, et l’université de Californie cite le départ de feu parmi les conséquences possibles. Pendant la visite, nous relevons les fils abîmés (faux plafond, combles, abords du tableau) pour que vous puissiez les faire vérifier par un électricien.' },
    { q: 'Ultrasons, paille de fer : ces astuces valent-elles quelque chose ?', a: 'Peu. L’université de Californie leur prête une portée très limitée ([les ultrasons à l’épreuve](/blog/ultrasons-anti-rongeurs-efficaces)) ; la paille de fer, elle, s’oxyde et se délite. Cuivre en treillis, fibre d’inox ou mortier résistent bien mieux, encore faut-il avoir localisé le nid avant de boucher.' },
    { q: 'Au bout de combien de temps peut-on se débarrasser des souris dans un logement parisien ?', a: 'Une petite colonie entrée par un seul trou se règle plus vite qu’une famille installée dans tout l’immeuble. Le piège agit dès qu’une souris s’y aventure, l’appât des postes en plusieurs jours (université de Californie). La visite de contrôle vérifie l’absence de nouvelles prises et de consommation ; s’y ajoute un second passage si besoin, et les brèches murées empêchent la relève.' },
    { q: 'Puis-je placer un piège avant l’arrivée du technicien ?', a: 'Oui : contre un mur, là où vous avez vu des crottes, plutôt qu’au milieu de la pièce, loin des mains des enfants et du museau des animaux. Notre guide : [où poser un piège à souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'Intervenez-vous autour du 12e arrondissement ?', a: 'Oui. À l’est, le 12e touche [Saint-Mandé](/souris/saint-mande) et [Charenton-le-Pont](/souris/charenton-le-pont) ; par le bois de Vincennes, notre commune de [Saint-Maurice](/souris/saint-maurice) partage aussi sa limite avec Paris. Côté parisien, le 11e, le 20e et le 4e bordent l’arrondissement, et toute la capitale est couverte : [souris à Paris](/souris/paris).' },
    { q: 'Votre garantie couvre quoi, et comment recevoir un devis ?', a: 'Les lieux traités sont garantis **un an** : si les rongeurs refont surface, un technicien revient faire le constat et relancer le traitement. Le devis, gratuit et sans engagement, s’obtient au **07 68 07 72 19**, ou bien d’une simple photo transmise par WhatsApp.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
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
      titre: 'Souris à Paris 12e (75012) : sept repères avant d’appeler',
      points: [
        '**Pour un appartement, dès 120 € TTC**, traitement complet du logement ; boutique, maison de ville et parties communes sur devis gratuit ([tarifs](/tarifs/deratisation)).',
        '**6 mm** : la largeur qui laisse entrer une souris ; chaque accès est bouché une fois les captures obtenues.',
        '**Son nid est à quelques pas** : dans un rayon de 9 mètres, en principe.',
        '**Immeuble ancien** : cave, colonnes et gaines s’inspectent en même temps que le logement.',
        '**Commerce de bouche** : registre, postes numérotés et attestation pour le contrôle d’hygiène.',
        '**Quatre outils** au choix selon le lieu : piège, glu, boîtier verrouillé, capture multiple sans raticide.',
        '**Équipe Certibiocide** sur le pont 7j/7, soirées et week-ends inclus, avec un an de garantie.',
      ],
    },
    barometre: 'Taille, poids, rythme des portées, nombre de crottes : nous n’avançons aucun chiffre sans référence publique ; ici, l’Insee, Wikipédia, Santé publique France et deux universités américaines, en Californie et dans le Nebraska. Pour aller plus loin : [notre page consacrée aux souris](/services/souris).',
    interventionNote: 'Juste au nord de l’arrondissement, un chantier raconté pas à pas : [la glu à l’œuvre dans un appartement du 11e](/blog/souris-plaque-engluee-paris-11). Pour un logement loué à la nuitée : [souris, glu et gîte de location](/blog/souris-piege-glu-gite-location).',
    methodes: {
      titre: 'Pièges, glu, postes ou multicapture : nos outils contre les souris dans le 12e',
      intro: 'Réserve de marché, voûte de viaduc, cave ancienne : à chaque lieu ses moyens pour l’élimination des souris. Le choix se fait avec un exterminateur qui a vu les lieux.',
      items: [
        { t: 'Pièges mécaniques ou connectés', x: 'Toujours en binôme, avec 3 mètres au plus entre deux postes de piégeage. Le modèle connecté prévient à distance dès qu’une souris est prise : commode pour une cave où l’on ne descend guère.' },
        { t: 'Plaques engluées', x: 'À plat contre la paroi, sur le chemin de la souris ; nous les relevons à chaque visite et ne les posons jamais là où passent enfants et animaux.' },
        { t: 'Postes d’appâtage verrouillés', x: 'Des boîtiers à clé, que seul un technicien **Certibiocide** peut garnir de biocide professionnel ; leur effet s’étale sur plusieurs jours. Leur place : sous-sols et parkings.' },
        { t: 'Multicapture sans raticide', x: 'Aucun produit avec le [système Ekomille](/services/deratisation-ecologique), qui enferme les rongeurs capturés : une réponse pour une crèche, un potager partagé ou un foyer avec chat.' },
        { t: 'Rebouchage durable', x: 'Cuivre, inox, grillage à maille de 6 mm, mortier : la liste de l’université du Nebraska pour que la porte reste close.' },
      ],
    },
    pourquoi: {
      titre: 'Paris 12e : ce qui distingue notre société de dératisation face aux souris',
      items: [
        { t: 'Un tarif connu d’avance', x: 'Une photo ou un appel, et le prix tombe avant toute visite (dès 120 € TTC pour un appartement).' },
        { t: 'Un dératiseur qui enquête d’abord', x: 'Repérer le nid, la route et le garde-manger passe avant toute pose de piège.' },
        { t: 'Des techniciens certifiés', x: 'Sans Certibiocide, pas de biocide professionnel : chacun de nos techniciens est titulaire de ce certificat.' },
        { t: 'Des accès bouchés', x: 'Capturer ne suffit pas : nous refermons les brèches, sans quoi la place libérée attire d’autres souris.' },
        { t: 'Un document utile', x: 'Une attestation qui décrit les entrées trouvées, à remettre au syndic, au propriétaire ou au contrôleur sanitaire.' },
        { t: 'Une base à deux pas, même en urgence', x: 'Saint-Maurice, juste derrière le bois de Vincennes, 7j/7, et, pour la discrétion, une voiture banalisée à votre demande.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien dans le 12e : à faire, à éviter',
      faire: [
        'Mettre pâtes, farine, gâteaux secs et nourriture du chien à l’abri dans du **verre ou du métal** bien fermé.',
        'Sortir les **ordures** tous les soirs, couvercle clos.',
        'Prendre en photo les **crottes**, avec un objet courant pour donner l’échelle.',
        'Repérer **à quelle heure et où** la souris apparaît ou gratte.',
        'Dégager l’**évier**, le chauffe-eau, la trappe de baignoire et l’accès à la cave.',
      ],
      eviter: [
        'Ramasser les crottes **à sec**, au balai comme à l’aspirateur.',
        'Colmater les trous **avant notre venue** : le trajet doit rester lisible.',
        'Semer des **granulés du commerce** là où jouent les enfants.',
        'Laisser des **croquettes** dans le bol jusqu’au matin.',
        'Se fier à un diffuseur d’**ultrasons**.',
      ],
      note: 'L’article [les entrées favorites de la souris](/blog/souris-par-ou-entrent-elles) aide à repérer les accès probables.',
    },
    tarifsIntro: 'Trois éléments fixent le prix dans le 12e : la nature du lieu (appartement, maison de ville, boutique, réserve, parties communes), la surface concernée et la quantité de brèches à fermer. Un appartement démarre dès 120 € TTC ; ailleurs, nous chiffrons gratuitement après photo ou visite.',
    garantie: {
      titre: 'Les souris reviennent dans le 12e ? Notre garantie d’un an en pratique',
      paras: [
        'Une réapparition signe un accès oublié : trou caché derrière un meuble scellé, colonne commune, soupirail, cave voisine restée sans traitement.',
        'Pendant **douze mois**, nous repassons pour constater, trouver la brèche et reprendre le traitement des pièces prévues au devis. Si tout part d’une cave ou d’une gaine commune, notre rapport écrit appuie votre réclamation au syndic ou au bailleur.',
      ],
    },
    pros: {
      titre: 'Professionnels du 12e : commerces, bureaux et copropriétés sous surveillance anti-souris',
      intro: 'Dans un commerce ou un bureau, une souris coûte cher : stock à jeter, câblage à refaire, parfois un avis sanitaire défavorable. Le rythme du suivi s’accorde à votre activité.',
      items: [
        { t: 'Commerces de bouche et halle', x: 'Plan des postes, registre à jour, attestation, visites hors service : de quoi répondre au règlement 852/2004.' },
        { t: 'Bureaux et administrations', x: 'Faux plafonds, planchers techniques, kitchenettes d’étage : interventions en soirée.' },
        { t: 'Syndics et bailleurs', x: 'Caves, cours, locaux poubelles : traitement de l’ensemble du sous-sol, compte rendu zone par zone.' },
        { t: 'Ateliers et boutiques sous arches', x: 'Voûtes, seuils et arrivées de fluides contrôlés, joints refermés après les captures.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder votre logement du 12e à l’abri des souris',
      items: [
        { t: 'Les accès', x: 'Un coup d’œil de temps à autre au bas des murs, autour des tuyaux et sur les grilles ; toute brèche dépassant 6 mm se rebouche.' },
        { t: 'Les provisions', x: 'Contenants étanches, mangeoire à oiseaux loin de la façade, gamelle vidée avant la nuit.' },
        { t: 'Les déchets', x: 'Sacs fermés, local poubelles nettoyé ; signalez au gestionnaire tout bac fendu.' },
        { t: 'La cave', x: 'Cartons et textiles sur étagères ou en bacs fermés, jamais à même le sol.' },
        { t: 'La veille', x: 'Laissez un piège témoin en place (arrière du frigo, cave) : il trahit le moindre retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Paris 12e (75012) : un exterminateur joignable tous les jours',
      paras: [
        'Souris repérée près du lit d’un bébé, réserve souillée juste avant une visite d’hygiène, gaine électrique mise à nu : ces **urgences** passent devant le reste du planning, y compris un samedi soir ou un dimanche.',
        'Composez le **07 68 07 72 19** ou faites-nous parvenir une photo par WhatsApp : prix et horaire suivent sans tarder. Depuis Saint-Maurice, le technicien emporte pièges, boîtiers sécurisés et matériaux de colmatage ; l’élimination démarre à sa première visite.',
      ],
    },
    mairieNote: 'Dans le 12e, le premier interlocuteur pour des souris dans un immeuble reste le syndic ou le propriétaire. Si un local voisin ou une parcelle à l’abandon entretient le problème sans réaction, la mairie d’arrondissement et les services de la Ville de Paris peuvent être alertés au titre de l’hygiène.',
  },
}
export default fiche
