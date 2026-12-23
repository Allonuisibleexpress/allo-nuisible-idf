import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

// Fourmis à Saint-Germain-en-Laye (78100), refonte du 23/12/2026. Fil de la page : le calendrier (la date d’apparition oriente vers l’espèce).
// Faits sur la ville : geo.api (78551 : 45 931 habitants, 53,09 km²), Insee RP 2023 (22 547 logements, 17 689 appartements soit 78,5 %,
// 4 454 maisons, 5 958 résidences principales de 5 pièces ou plus soit 28,9 %, 12 443 achevées de 1946 à 1990 = 6 019 + 6 424 sur 20 215
// soit 61,6 %, 46,2 % de locataires, 6 hôtels et 300 chambres, une résidence de tourisme) et article Wikipédia du dossier derat-blocs
// (forêt domaniale, plateau calcaire, Terrasse, ru de Buzot canalisé, immeubles puis lotissements du vallon, cités isolées, Fourqueux,
// rues étroites, communes voisines).
// Pages fourmis des voisines : Poissy (limitrophe) et Conflans-Sainte-Honorine (en face de la cité de la Garenne, limite nord).
// Page /fourmis/yvelines absente.
// Écartés : fourmis des bois (aucune source dans la liste), présence de fourmis dans un lieu nommé, état des façades photographiées.
const GEO = geo('78551', 'Saint-Germain-en-Laye')
const WIKI_VILLE = wiki('Saint-Germain-en-Laye', 'commune nouvelle avec Fourqueux, forêt domaniale, plateau et Terrasse, ru de Buzot, habitat du vallon, cités isolées, rues du centre, communes voisines')
const INSEE_SGL = { label: 'Insee, dossier complet, Saint-Germain-en-Laye (78551) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78551' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Mars, juin, août ou janvier ? À Saint-Germain-en-Laye, la date à laquelle vous voyez la première fourmi nous renseigne presque autant que sa couleur. Une file au printemps, des ailes en juin, des points jaunes en plein hiver : trois calendriers, trois espèces possibles, trois façons d’atteindre la reine.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Germain-en-Laye (78100) : la saison comme premier indice',
    paras: [
      'Quand vous nous appelez, la première question surprend un peu : « depuis quel mois ? » Elle nous fait pourtant gagner du temps. Les fourmis du jardin vivent au rythme du dehors, avec un réveil au printemps et une longue pause au froid. La fourmi pharaon ignore les saisons, puisqu’elle habite les immeubles chauffés. La charpentière, elle, envoie ses reproducteurs ailés surtout en **mai et juin**. Notre **société de désinsectisation** croise donc trois éléments : la date, la taille et la pièce.',
      'Le décor saint-germanois s’y prête. La commune, qui réunit depuis 2019 Saint-Germain et **Fourqueux**, est la plus vaste des Yvelines grâce à sa forêt domaniale (Wikipédia). L’Insee y compte **45 931 habitants** et **22 547 logements** en 2023 : **17 689 appartements** et **4 454 maisons**. Dans la même rue peuvent se succéder un immeuble au chauffage constant et une villa dont la terrasse suit la météo. Leurs fourmis n’auront pas le même agenda.',
      'Nous partons de Saint-Maurice et travaillons toute l’année, tous les jours, soirées et week-ends compris. Chaque technicien est titulaire du **Certibiocide**. Pour d’autres visiteurs de saison, voyez nos pages [nids de frelons à Saint-Germain-en-Laye](/destruction-nid-frelon/saint-germain-en-laye) et [chenilles processionnaires à Saint-Germain-en-Laye](/chenilles-processionnaires/saint-germain-en-laye) : elles ont, elles aussi, leurs mois de prédilection.',
    ],
  },
  chiffres: [
    { valeur: '61,6 %', texte: 'des résidences principales saint-germanoises ont été achevées entre 1946 et 1990, soit 12 443 logements (Insee, 2023). Derrière l’image de la ville royale, il y a donc surtout des logements d’après-guerre, avec leurs gaines et leurs colonnes d’eau à examiner.', source: INSEE_SGL },
    { valeur: '5 958', texte: 'résidences principales comptent cinq pièces ou plus (Insee, 2023). Dans un grand logement, une file peut passer inaperçue plusieurs jours : regardez aussi les pièces où l’on va peu.', source: INSEE_SGL },
    { valeur: '28 ans et 8 mois', texte: 'le record de longévité d’une reine de fourmi noire, en laboratoire ; une vingtaine d’années est plus courante. Sans l’atteindre, on revoit la même colonie à chaque printemps.', source: WIKI_LASIUS },
    { valeur: 'Mai et juin', texte: 'la période principale d’essaimage de la fourmi charpentière, qui peut se prolonger jusqu’en août. De grandes fourmis ailées dans un salon à cette date appellent un contrôle des boiseries.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Saint-Germain-en-Laye et Fourqueux : une saison, un lieu, un point à surveiller',
    intro: 'Plutôt qu’un classement des quartiers, voici une année de surveillance. Chaque étape associe un moment et un type d’adresse saint-germanoise. Les photos montrent des lieux de la ville pour situer le propos, sans dire que des fourmis y posent problème.',
    zones: [
      {
        nom: 'Mars et avril, dans le centre : le réveil au pied des façades',
        texte: 'Le noyau historique, dense, s’est étendu à partir du château, avec des rues étroites au tracé très ancien (Wikipédia). Les portes y donnent parfois directement sur le trottoir. Aux premiers jours doux, accroupissez-vous devant le seuil : un va-et-vient entre deux pavés, puis sous la porte, signale une entrée. C’est le moment le plus facile pour agir, car la file est encore courte et son entrée bien visible.',
        photo: photoVille('saint-germain-en-laye', 'rue-pavee.jpg', 'Rue pavée en pente bordée de bornes, de maisons anciennes à volets et de marronniers, à Saint-Germain-en-Laye', 'La **rue Saint-Nom**, pavée et en pente. Quand une porte donne sur le trottoir, le seuil est le premier endroit à regarder au printemps.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Saint_Nom_-_Saint-Germain-en-Laye_(FR78)_-_2024-06-08_-_2.jpg'),
      },
      {
        nom: 'Mai et juin, dans les villas : l’heure des ailes et de la sciure',
        texte: 'Volets, lucarnes, balcons, clôtures : une villa ancienne expose bien des bois à la pluie. Quand vient la période d’essaimage de la charpentière, ouvrez les volets en grand et passez un doigt dans leurs angles. Une poudre de bois, une lame qui s’enfonce, une grande fourmi sur l’appui : ces détails vous diront s’il faut nous appeler. S’il n’y a rien, un coup de peinture au bon endroit suffira pour l’année.',
        photo: photoVille('saint-germain-en-laye', 'villas-blanches.jpg', 'Rangée de villas blanches à toits d’ardoise et volets bleus derrière des grilles, à Saint-Germain-en-Laye', 'Des **villas de l’avenue Le Nôtre**. Sur ce type de maison, les volets et les lucarnes se contrôlent au moment où sortent les fourmis ailées.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Saint-Germain-en-Laye_(78)_Avenue_le_Notre_757.jpg'),
      },
      {
        nom: 'Juillet et août, côté coteau : le plein trafic dehors',
        texte: 'Le plateau calcaire se termine de façon abrupte vers l’est, et la Terrasse en marque en partie le rebord au-dessus du Pecq (Wikipédia). Un jardin en pente se tient grâce à des murets, et un muret sec offre des vides à toutes sortes d’insectes. L’été, les fourmis y circulent sans que cela mérite un traitement. Déjeunez dehors, secouez la nappe loin de la porte, et contrôlez seulement la baie que l’on laisse ouverte toute la journée.',
        photo: photoVille('saint-germain-en-laye', 'vigne.jpg', 'La vigne en pente plantée sous la Terrasse de Saint-Germain-en-Laye, ses rangs de ceps et le mur de soutènement', 'La **vigne sous la Terrasse** et son mur de soutènement. Dans un jardin en pente, surveillez la baie ouverte plutôt que chaque pierre du muret.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Germain-en-Laye_-_Vigne02.jpg'),
      },
      {
        nom: 'Septembre à novembre, à Fourqueux : ce que l’on rentre du jardin',
        texte: 'Fourqueux a rejoint la commune nouvelle en 2019 (Wikipédia). À l’automne, on y fait ce que l’on fait partout où il y a un jardin : on rentre les pots, on empile les bûches, on ferme l’abri. Une colonie installée dans une motte de terre ou dans une bûche creuse voyage avec l’objet. Inspectez avant de passer la porte, stockez le bois dehors, sous abri et loin du mur, et n’apportez au salon que la flambée du soir.',
        photo: photoVille('saint-germain-en-laye', 'fourqueux-mairie.jpg', 'La mairie de Fourqueux, bâtiment clair à fronton avec jardinières fleuries', 'La **mairie de Fourqueux** et ses jardinières. Chez vous, une jardinière se retourne et se vérifie avant de rentrer pour l’hiver.', 'Henry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Fourqueux_Mairie.JPG'),
      },
      {
        nom: 'Décembre à février, du vallon à la forêt : le froid dehors, l’activité dedans',
        texte: 'Le vallon du ru de Buzot s’est urbanisé après la guerre avec de grands immeubles, puis des lotissements ; quelques cités sont isolées au nord, au milieu ou au bord de la forêt (Wikipédia). En janvier, le sous-bois est au repos. Si des fourmis minuscules courent alors derrière un robinet, la forêt n’y est pour rien : regardez vers les gaines et les murs tièdes, et demandez à l’étage du dessous s’il a remarqué la même chose.',
        photo: photoVille('saint-germain-en-laye', 'foret-chene.jpg', 'Le tronc d’un vieux chêne dans la forêt de Saint-Germain-en-Laye en hiver, sous la neige', 'Un **chêne de la forêt domaniale** sous la neige. Une fourmi active chez vous à cette période profite du chauffage, pas du bois voisin.', 'Heurtelions', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Germain-en-Laye_for%C3%AAt_tronc_ch%C3%AAne05430.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Le calendrier de quatre fourmis à Saint-Germain-en-Laye : qui se montre, et quand ?',
    intro: 'La date ne remplace pas l’identification, elle l’oriente. Notez le jour de la première observation, puis comparez avec les quatre agendas ci-dessous. En cas de doute entre deux espèces, la taille aide à trancher.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger) : des beaux jours à l’automne',
        texte: 'Ses ouvrières de **3 à 5 mm** reprennent le chemin des maisons quand le sol se réchauffe. La colonie rassemble **5 000 à 15 000 individus**, un effectif qui varie justement avec la saison. Elle vit sous une dalle, dans un muret, au pied d’une haie. Dès que l’air fraîchit, la file s’amincit et l’on croit l’affaire classée ; la reine, elle, attend le printemps suivant.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : première file au printemps, dernière à l’automne, dans une maison de Fourqueux comme au centre.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis) : les douze mois de l’année',
        texte: 'Jaune pâle, **1,5 à 2,5 mm**, elle n’a pas de basse saison : le chauffage des immeubles, des hôpitaux et des résidences lui suffit. Une observation en décembre est donc un indice très fort. Elle peut se partager entre plusieurs logements, et la chasser d’un mur ne la chasse pas du bâtiment. Avec elle, la patience et l’appât donnent de meilleurs résultats que n’importe quel nuage d’insecticide.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : si elle se montre à Noël dans une salle de bains, prévenez le gestionnaire de l’immeuble.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda) : la visiteuse de mai',
        texte: 'La plus grande des quatre : **7 à 15 mm** pour l’ouvrière, **19 mm** environ pour la reine. Elle creuse le bois **humide ou abîmé** et rejette une sciure fine. Voir des ailées en mai ou en juin près d’une poutre ou d’un volet doit vous faire chercher l’eau : tuile glissée, chéneau bouché, joint de lucarne ouvert. Faire réparer cette arrivée d’eau compte autant que le traitement lui-même.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : en lisière comme au centre, elle choisit un bois mouillé, pas une belle adresse.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium) : l’habituée de la belle saison',
        texte: 'Brun foncé, discrète, elle occupe **les pelouses, les pavés et les dalles**. On la remarque surtout quand on s’assoit par terre. Elle n’a aucune raison d’être combattue au milieu d’un jardin. Une fissure au bas d’un mur peut toutefois l’amener dans un cellier ou une véranda ; dans ce cas, le traitement se limite à ce passage.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, **fourmi des gazons** : au pied d’une façade saint-germanoise, elle partage les joints avec la mousse.' },
      },
    ],
  },
  local: {
    titre: 'Forêt, plateau, vallon : ce qui influence vraiment les fourmis d’un logement saint-germanois',
    paras: [
      'Le territoire est rural à 73 %, et la **forêt** couvre la quasi-totalité de cet espace (Wikipédia). Vivre à sa lisière donne parfois l’impression d’être en première ligne. C’est oublier que les fourmis d’un chêne n’ont pas besoin de votre cuisine. Le risque, quand il existe, se trouve à quelques mètres : une branche posée sur le toit, un tas de bûches contre le mur, un abri de jardin dont le plancher touche la terre.',
      'Le **relief** joue un rôle plus discret. Vers le sud, le plateau est entaillé par la vallée du ru de Buzot, en grande partie canalisé et enterré (Wikipédia). Dans une rue en pente, l’eau de pluie peut s’accumuler contre le mur situé côté amont. Si votre maison est de ce côté, contrôlez après un orage le bas des portes, les soupiraux et les lambris du sous-sol. Un bois qui sèche en deux jours ne nous inquiète pas ; un bois encore sombre au bout d’une semaine, davantage.',
      'Les **habitudes** comptent autant que le lieu. Fenêtres ouvertes en juin, goûters au jardin, cuisine d’été, maison vide en août : une colonie profite de chaque nouveauté. Au retour des vacances, une file bien installée peut avoir vidé un pot de miel sans témoin. Rien d’inquiétant, à condition de ne pas tout laver avant d’avoir trouvé l’entrée.',
      'Dernier point, la **mesure**. L’université du Kentucky décrit les fourmis de jardin comme utiles, parce qu’elles aèrent la terre et recyclent les débris. Dans une commune aussi verte, vouloir les supprimer dehors serait vain. Notre travail se concentre donc sur la limite de la maison : le seuil, le cadre de fenêtre, le premier mur. L’article [tout savoir sur la vie des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) raconte ce qui se passe au-delà.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Saint-Germain-en-Laye (78100) : du premier jour à la dernière ouvrière',
    etapes: [
      { t: 'Jour zéro : la photo et la date', x: 'Envoyez par WhatsApp une photo de la fourmi et le jour où vous l’avez vue pour la première fois, ou téléphonez au **07 68 07 72 19**. Nous vous indiquons l’espèce la plus probable et le prix : **dès 120 € TTC** en appartement, devis gratuit pour une maison, un hôtel ou un commerce ([comprendre nos tarifs](/tarifs/fourmis)).' },
      { t: 'Le jour de la visite : confirmer et chercher', x: 'Le technicien compare la date avec l’insecte. Il suit la file, inspecte les points d’eau, sonde un bois suspect, puis fait le tour extérieur si vous en avez un. En hiver, il insiste sur les murs chauds ; en été, sur les ouvertures et les abords. Vous l’accompagnez si vous le souhaitez.' },
      { t: 'La pose : servir la colonie', x: 'Le **gel appât professionnel** est placé près des passages, hors de vue et hors de portée. Son attrait varie avec l’espèce, d’où l’importance du diagnostic. Les ouvrières le rapportent au nid et le donnent à la reine, ce qui conduit à l’élimination de la colonie. Un nid accessible dans un bois ou un sol reçoit un traitement direct.' },
      { t: 'Les semaines suivantes : laisser agir, puis fermer', x: 'Moins de fourmis en général sous **48 h**, un net recul en 5 à 10 jours selon l’université de Californie, et parfois plusieurs semaines pour une grande colonie. Nous contrôlons, repassons si besoin et rebouchons les accès. L’attestation vous est remise et la **garantie d’un an** démarre pour les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Saint-Germain-en-Laye (78100) : cinq cas types au fil de l’année',
    cas: [
      { t: 'Cas type de mars : la porte sur rue', x: 'Une famille du centre voit chaque matin dix fourmis noires sur le paillasson intérieur. Dehors, elles sortent d’un joint au bas de la façade. Un appât posé des deux côtés du seuil règle la question, et la barre de porte est changée ensuite. Agir à ce stade est plus simple qu’en plein été, quand plusieurs accès sont ouverts.' },
      { t: 'Cas type de juin : des ailes sur l’appui de fenêtre', x: 'Une vingtaine de grandes fourmis ailées sont retrouvées sous une lucarne. La poutre voisine sonne creux et la tache au plafond n’est pas récente. Nous traitons les galeries, puis conseillons de faire réparer la couverture avant l’automne. Peindre par-dessus la tache n’aurait rien arrangé.' },
      { t: 'Cas type d’août : le retour de congés', x: 'La maison est restée close quinze jours. Dans la cuisine, une route relie la porte-fenêtre à un sachet de sucre roux. Le sachet part à la poubelle dehors, la file reste en place, l’appât prend le relais. Deux gestes à retenir pour l’été suivant : vider les placards bas et contrôler ce seuil avant de partir.' },
      { t: 'Cas type d’octobre : la réserve de bûches', x: 'Un stère de bois est monté contre le mur du salon, sous l’auvent. De grosses fourmis passent de la pile à l’encadrement de la porte. Nous éloignons le bois, vérifions la menuiserie et ne traitons que si une galerie y a été ouverte. Le bois de chauffage, lui, n’est jamais aspergé de produit.' },
      { t: 'Cas type de janvier : la cuisine d’une résidence', x: 'De petites fourmis jaunes sortent sous le chauffe-eau d’un appartement, alors que les vitres sont couvertes de givre. La saison met tout de suite sur la voie de la pharaon. Nous posons un appât sans rien vaporiser, et l’occupant prévient le gestionnaire, pour que les appartements au-dessus et au-dessous soient regardés à leur tour.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Saint-Germain-en-Laye : bailleur, locataire, syndic, à chacun sa part de la facture',
    paras: [
      'La date a aussi une portée juridique. Des fourmis présentes **dès l’entrée dans les lieux** renvoient au devoir du bailleur : la loi du 6 juillet 1989 exige un logement décent, sans infestation de nuisibles ni de parasites. Notez-les sur l’état des lieux ou écrivez rapidement, photos à l’appui. En 2023, 46,2 % des ménages saint-germanois étaient locataires (Insee) : ce réflexe concerne donc près d’un foyer sur deux.',
      'Si la file apparaît **en cours de bail**, la cause devient déterminante. Une menuiserie pourrie ou une façade fissurée relève de l’entretien du propriétaire ; des denrées ouvertes sur un balcon, plutôt de l’occupant. Aucune règle ne tranche tout à l’avance. Commencez par un écrit daté, cherchez un accord, puis demandez conseil à l’ADIL ou à un conciliateur si la discussion se bloque.',
      'Quand la colonie occupe une **partie commune** (gaine, sous-sol, façade), le traitement se demande au syndic. Dans un immeuble loué, la désinsectisation des parties communes peut compter parmi les charges récupérables, selon service-public.fr. Le commerce de bouche, lui, gère son local et ses obligations d’hygiène. Le guide [location ou copropriété : qui paie contre les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie) complète ces repères.',
    ],
  },
  faq: [
    { q: 'Y a-t-il une meilleure saison pour traiter les fourmis à Saint-Germain-en-Laye ?', a: 'Le début du printemps est le plus confortable, car les files sont neuves et les entrées faciles à compter. Mais n’attendez pas mars si vous en voyez en hiver : cela oriente vers une colonie logée dans le bâtiment, qui se traite à n’importe quelle date.' },
    { q: 'Le prix d’un traitement change-t-il entre avril et décembre ?', a: 'Non, la saison ne modifie pas le tarif. Un appartement est traité **dès 120 € TTC**. Ce qui fait varier un devis, c’est l’espèce, la surface et l’accès au nid. Pour une villa, un hôtel ou un restaurant, il est calculé gratuitement sur photos ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'J’habite à la lisière de la forêt domaniale : aurai-je des fourmis tous les ans ?', a: 'Rien ne vous y condamne. Les colonies du sous-bois trouvent leur nourriture sur place. Vérifiez plutôt les ponts entre le dehors et la maison : branche appuyée sur le toit, bûches contre un mur, plancher d’abri posé sur la terre. Sans ces ponts, une lisière est une adresse comme une autre.' },
    { q: 'Puis-je rapporter une colonie avec du bois de chauffage ?', a: 'Oui, une bûche creuse peut en abriter. Cognez les bûches dehors, regardez l’écorce, et ne rentrez que la quantité d’une soirée. Quelques ouvrières tombées sur le parquet s’aspirent sans plus de cérémonie. Une sciure qui revient sous un meuble ou une poutre demande, elle, un vrai contrôle.' },
    { q: 'Ma rue est pavée et des fourmis en sortent devant la porte : qui dois-je appeler ?', a: 'Personne, tant qu’elles restent sur la chaussée : c’est un espace public et elles n’y font pas de mal. Si elles passent le seuil, appelez-nous pour traiter l’entrée du logement. Un pavage affaissé, lui, se signale à la mairie.' },
    { q: 'Pourquoi des fourmis dans ma cuisine en janvier, alors qu’il gèle ?', a: 'Parce qu’elles n’habitent probablement pas dehors. La fourmi pharaon vit toute l’année dans les bâtiments chauffés ; il se peut aussi qu’une autre espèce ait son nid dans une cloison tiède. La couleur et la taille diront laquelle, d’où l’intérêt d’une photo avant tout produit.' },
    { q: 'Des fourmis ailées volent dans l’escalier en juin : est-ce une invasion ?', a: 'Pas nécessairement. À cette période, des reproducteurs quittent leur nid pour fonder ailleurs, et une fenêtre ouverte suffit à les faire entrer. Le doute porte sur leur point de sortie : s’il s’agit d’une marche ou d’une poutre, demandez un contrôle. Voir aussi [fourmis volantes dans la maison](/blog/fourmis-volantes-maison).' },
    { q: 'Mes volets en bois sont anciens : comment les vérifier sans échelle ?', a: 'Depuis l’intérieur, fenêtre ouverte, passez la main sur la traverse basse et dans l’angle des lames. Vous cherchez un bois mou, une peinture qui cloque ou une poudre fine. Laissez les étages élevés à un professionnel équipé, et envoyez-nous simplement les photos de ce qui vous intrigue.' },
    { q: 'Au retour des vacances, la cuisine est envahie : par quoi commencer ?', a: 'Par une photo de la file, avant de toucher à quoi que ce soit. Jetez ensuite l’aliment visé, fermez les autres et laissez le trajet en place jusqu’à la visite. Votre absence n’a pas aggravé le nid : elle a seulement donné aux ouvrières le temps de tracer une bonne route.' },
    { q: 'Vous déplacez-vous à Fourqueux aux mêmes conditions que dans le centre ?', a: 'Oui, puisque c’est la même commune depuis 2019. Le devis suit les mêmes règles et la garantie aussi. Précisez simplement si la maison possède une dépendance, un potager ou une réserve de bois, afin que le technicien prévoie le tour complet.' },
    { q: 'Je loue un studio à l’année et je n’ai ni balcon ni jardin : d’où viennent-elles ?', a: 'De l’immeuble ou de la façade. Dans une petite surface, l’enquête est vite faite : tour de l’évier, plinthe du lit, gaine de la salle d’eau, cadre de fenêtre. Prévenez votre propriétaire par écrit dès la première photo, surtout si les fourmis sont très petites et claires.' },
    { q: 'La pluie fait-elle entrer les fourmis dans les maisons en pente ?', a: 'Une averse ne suffit pas à expliquer une file : la colonie était déjà là, tout près. Sur un terrain en pente, l’enjeu est surtout l’eau qui stagne contre un bois. Séchez, drainez, puis regardez si la file continue.' },
    { q: 'Les fourmis sont dans les fraisiers du potager : dois-je vous faire venir ?', a: 'Non, gardez votre budget. Au potager, elles remuent la terre et transforment les débris, et aucun insecticide n’a sa place près de vos récoltes. Appelez si elles remontent vers la maison ou si elles creusent une boiserie.' },
    { q: 'Combien de temps dois-je laisser le gel en place ?', a: 'Jusqu’à notre contrôle, ou jusqu’à la date que le technicien vous indique. Une goutte qui paraît sèche ou intacte ne doit pas être grattée. Si une fourmi y retourne au bout de deux semaines, c’est qu’elle a encore une colonie à nourrir, et l’appât fait toujours son travail.' },
    { q: 'Je tiens un hôtel avec petit-déjeuner en buffet : comment réagir à une file en pleine saison ?', a: 'Déplacez le miel, les confitures et la corbeille de fruits, essuyez la table, mais gardez intact le passage le long du mur. Nous intervenons entre deux services, sans produit visible dans la salle. Un véhicule sans enseigne est possible si vous le demandez.' },
    { q: 'La poutre est creusée : faut-il traiter avant ou après le charpentier ?', a: 'Avant, dans la mesure du possible. Le traitement vise les galeries occupées, puis l’artisan juge de la solidité et remplace ce qui doit l’être. Nous repérons les fourmis, nous ne nous prononçons pas sur la résistance de la charpente. Si elle paraît fragile, faites-la étayer sans attendre.' },
    { q: 'Notre syndic veut patienter jusqu’à l’assemblée générale : est-ce raisonnable ?', a: 'Pour quelques fourmis de cour, sans doute. Pour une fourmi pharaon qui passe d’un logement à l’autre, le délai joue contre l’immeuble. Rassemblez les signalements écrits des voisins, datés et illustrés, et demandez au syndic quelle décision il peut prendre d’ici là.' },
    { q: 'Mon chien lèche tout ce qui traîne : le traitement est-il compatible ?', a: 'Oui, à condition de nous prévenir. Les points de gel seront glissés derrière un meuble, dans une fente ou dans une boîte fermée, jamais au milieu d’une pièce. Déplacez la gamelle pour la durée de la pose et tenez l’animal à l’écart pendant la visite.' },
    { q: 'Quelles communes proches de Saint-Germain-en-Laye traitez-vous contre les fourmis ?', a: 'Toutes celles qui l’entourent. [Poissy](/fourmis/poissy) la borde à l’ouest, et [Conflans-Sainte-Honorine](/fourmis/conflans-sainte-honorine) se trouve en face, au nord de la forêt. Nous allons aussi au Pecq, à Mareil-Marly, au Mesnil-le-Roi, à Maisons-Laffitte et à Achères. La méthode complète figure sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'La garantie couvre-t-elle le printemps qui suit une intervention d’été ?', a: 'Oui, puisqu’elle dure un an à partir du traitement. C’est même un moment utile pour vérifier : si l’espèce traitée ressort dans une zone couverte au retour des beaux jours, envoyez une photo et nous revenons compléter le travail.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_SGL, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Saint-Germain-en-Laye (78100) : votre aide-mémoire',
      points: [
        '**Au printemps** : file noire de 3 à 5 mm, seuil ou terrasse à contrôler.',
        '**En mai et juin** : grandes ailées près d’un bois, cherchez la sciure et la fuite.',
        '**En hiver** : petites fourmis jaunes, pensez à la pharaon et prévenez l’immeuble.',
        '**Toute l’année** : un appât adapté vaut mieux qu’une bombe, car il voyage jusqu’à la reine.',
        '**Côté budget** : dès 120 € TTC l’appartement, sur devis gratuit pour le reste ([prix](/tarifs/fourmis)).',
        '**Après le traitement** : attestation remise, zones traitées garanties un an.',
        '**En cas d’urgence** : 07 68 07 72 19 ou WhatsApp, y compris le soir et le week-end.',
      ],
    },
    barometre: 'Les périodes, les tailles et les durées de vie mentionnées ici sont tirées de Wikipédia et de deux universités américaines, dont les fiches sont listées plus bas. Le climat d’une année peut avancer ou retarder de quelques semaines ce que nous décrivons.',
    interventionNote: 'Un insecte ailé en juin n’est pas forcément une fourmi. Vérifiez avec l’outil [identifier l’insecte](/identifier-nuisible), ou parcourez la galerie des [fourmis d’Île-de-France](/fourmis) avant de nous écrire.',
    methodes: {
      titre: 'Traitement anti-fourmis à Saint-Germain-en-Laye : adapter le geste au mois et au lieu',
      intro: 'Le principe reste identique, atteindre la reine par l’intermédiaire de ses ouvrières. Ce qui change au fil de l’année, c’est l’endroit où l’appât a une chance d’être trouvé.',
      items: [
        { t: 'Au printemps : l’appât sur le seuil', x: 'La colonie a faim et explore. Peu de points de gel suffisent, s’ils sont posés au bon endroit. Nous attendons la fin du trafic avant de changer un joint ou une barre de porte.' },
        { t: 'Au début de l’été : le bois passé en revue', x: 'Lucarne, volet, terrasse en lames, abri : le sondage localise une éventuelle galerie de charpentière. Le produit y est appliqué, et la source d’humidité est désignée.' },
        { t: 'En plein été : dedans oui, dehors non', x: 'Traiter une pelouse entière serait inutile. Nous protégeons les ouvertures de la maison et conseillons d’éloigner paillis et feuillage des murs, comme le recommande l’université de Californie.' },
        { t: 'En hiver : la recherche dans les murs tièdes', x: 'L’appât est réparti autour des tuyaux et des gaines, sans aérosol. Les logements voisins doivent être contrôlés si la fourmi pharaon est confirmée.' },
        { t: 'En toute saison : ce que nous écartons', x: 'Le diffuseur que l’on déclenche avant de sortir n’atteint pas les insectes cachés (université du Kentucky). Un appât laissé tranquille travaille mieux que lui.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Saint-Germain-en-Laye : six engagements simples',
      items: [
        { t: 'Vous écouter d’abord', x: 'La date, la pièce, l’heure : ce que vous avez remarqué vaut mieux qu’un traitement à l’aveugle.' },
        { t: 'Vous dire non parfois', x: 'Des fourmis au fond du jardin ne justifient pas notre venue. Nous préférons vous l’expliquer au téléphone.' },
        { t: 'Chiffrer sans surprise', x: 'Le devis est gratuit et vous parvient avant le rendez-vous. Vous décidez à tête reposée.' },
        { t: 'Employer des produits maîtrisés', x: 'Le Certibiocide encadre l’usage professionnel des biocides, et tous nos techniciens le détiennent.' },
        { t: 'Ménager les lieux', x: 'Tomettes, lambris, parquet : le gel se pose dans les creux, et rien n’est démonté sans votre feu vert.' },
        { t: 'Rester discrets', x: 'Pour un hôtel, un cabinet ou une résidence, demandez un véhicule banalisé lors de la réservation.' },
      ],
    },
    attente: {
      titre: 'Fourmis chez vous à Saint-Germain-en-Laye : que faire entre l’appel et le rendez-vous',
      faire: [
        'Écrire la **date** de la première fourmi et celle des suivantes.',
        'Glisser une **fourmi** dans un petit sachet transparent pour la montrer.',
        'Enfermer **miel, sirop et fruits** très mûrs, en boîte ou au réfrigérateur.',
        'Écarter les **bûches** et les pots posés contre la façade.',
        'Relever si le **chauffage** était allumé quand elles sont apparues.',
      ],
      eviter: [
        'Repeindre ou lasurer un **bois creusé** avant le diagnostic.',
        'Asperger la **pile de bûches** d’insecticide.',
        'Déclencher un **fumigène** avant de partir en week-end.',
        'Déplacer le **réfrigérateur** en arrachant la plinthe où elles passent.',
        'Verser du **sel** ou du détergent dans les joints de pavés.',
      ],
      note: 'Pour tenir la cuisine propre sans effacer le trajet, appuyez-vous sur notre article [que faire contre les fourmis en cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'Le devis saint-germanois varie selon l’espèce, la taille du logement et ce qu’il faut inspecter autour : lucarnes, dépendance, jardin en pente ou simple salle d’eau. Indiquez-nous le mois où tout a commencé, cela affine déjà l’estimation.',
    garantie: {
      titre: 'Douze mois de garantie contre les fourmis à Saint-Germain-en-Laye, printemps compris',
      paras: [
        'Un an, c’est la durée qui permet de traverser toutes les saisons au moins une fois. Si la fourmi visée reparaît dans une **zone traitée**, nous revenons constater, chercher ce qui a changé et compléter le traitement. Conservez l’attestation avec vos papiers de maison.',
        'Quelques retours s’expliquent par un détail oublié : une bûche rentrée trop vite, une gouttière jamais réparée, un appât nettoyé dès le lendemain. Nous en parlons avec vous sans détour. La garantie concerne la fourmi et les zones traitées ; elle ne remplace ni un couvreur, ni un menuisier.',
      ],
    },
    pros: {
      titre: 'Hôtels, restaurants et résidences de Saint-Germain-en-Laye : anticiper la saison des fourmis',
      intro: 'L’Insee recense 6 hôtels, 300 chambres et une résidence de tourisme dans la commune. Pour un professionnel, le bon moment n’est pas celui où un client photographie la file, mais quelques semaines plus tôt.',
      items: [
        { t: 'Hôtels et résidences de tourisme', x: 'Contrôle du buffet, des offices et des chambres de rez-de-chaussée avant les beaux jours, avec un passage aux heures creuses.' },
        { t: 'Restaurants avec terrasse', x: 'La file suit les miettes de la terrasse vers la salle. Nous traitons les seuils et la réserve, et remettons l’attestation à joindre au dossier d’hygiène (règlement (CE) 852/2004).' },
        { t: 'Gestionnaires d’immeubles', x: 'Une petite fourmi jaune signalée à deux étages différents mérite une visite des gaines et des logements concernés, avant la multiplication des bombes individuelles.' },
        { t: 'Ehpad, foyers et bureaux', x: 'Chambres, tisaneries et salles de repas sont inspectées. Les appâts sont placés hors d’atteinte, à une heure choisie avec l’établissement.' },
      ],
    },
    prevention: {
      titre: 'Une année sans fourmis dans la maison, à Saint-Germain-en-Laye comme à Fourqueux',
      items: [
        { t: 'Fin février : les seuils', x: 'Barres de porte, joints de baie, bas de fenêtre. Une demi-heure de contrôle avant le réveil des colonies.' },
        { t: 'Mai : les bois extérieurs', x: 'Volets, lucarnes, terrasse, abri. Un outil pointu ne doit pas s’enfoncer dans une pièce saine.' },
        { t: 'Juillet : les départs', x: 'Poubelle sortie, sucre en bocal, fruits donnés aux voisins, gamelles lavées. Une maison vide n’a rien à offrir.' },
        { t: 'Octobre : les gouttières et les branches', x: 'Feuilles retirées, rameaux coupés à distance du toit, bûches éloignées du mur : l’humidité et les passerelles disparaissent ensemble.' },
        { t: 'Décembre : les tuyaux', x: 'Sous l’évier, derrière le lavabo, autour du chauffe-eau, un joint neuf autour de chaque passage, comme le conseille l’université du Kentucky.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Saint-Germain-en-Laye (78100) : ce qui ne peut pas attendre la saison prochaine',
      paras: [
        'Trois situations relèvent de l’**urgence** : des fourmis dans la chambre d’un nourrisson ou d’une personne alitée, une file dans une cuisine professionnelle, des ailées qui sortent d’un plafond habité. Tout le reste peut patienter quelques jours sans que la maison s’en porte plus mal.',
        'Notre **exterminateur** se joint au **07 68 07 72 19**, tous les jours, soirée comprise. Donnez la date, la taille et la pièce : ces trois mots suffisent pour préparer l’appât et fixer un rendez-vous. Si vous hésitez, une photo sur WhatsApp remplacera une longue description.',
      ],
    },
    mairieNote: 'Un nid gênant dans un square, sur un trottoir ou près d’une école se signale à la mairie de Saint-Germain-en-Laye. La forêt domaniale est un milieu vivant, où les fourmis ont leur place. Dans un immeuble, l’interlocuteur reste le syndic ou le bailleur.',
  },
}

export default fiche
