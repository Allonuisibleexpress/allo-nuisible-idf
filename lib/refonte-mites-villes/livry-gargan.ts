// Mites à Livry-Gargan (25/12/2026). Angle : les deux mites en même temps, dans une ville née de deux noyaux (Livry et Gargan). Deux foyers, deux chantiers, un seul passage : comment les séparer, dans quel ordre traiter.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/livry-gargan.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93046', 'Livry-Gargan')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Des papillons dans la cuisine, des trous dans la penderie : à Livry-Gargan, ville au nom double, on peut aussi avoir deux mites à la fois. Elles ne se croisent pas, ne mangent pas la même chose et ne se traitent pas de la même façon. Nous menons les deux chantiers de front, chacun avec sa méthode, sans les mélanger.',
  societe: {
    titre: 'Société de désinsectisation à Livry-Gargan (93190) : une mite, ou bien deux ?',
    paras: [
      'Quand on découvre un pull percé la même semaine que des vers dans la semoule, on imagine une seule invasion qui aurait gagné tout le logement. C’est une erreur de lecture. La **mite alimentaire** ne touche pas à la laine, la **mite des vêtements** n’a que faire de la farine. Deux insectes, deux foyers : l’un ne disparaît pas quand on règle l’autre. Notre **société de désinsectisation** pose donc un diagnostic pièce par pièce avant d’annoncer un traitement.',
      'Livry-Gargan se comprend de la même manière. Selon Wikipédia, la ville a grandi autour de deux noyaux, le **vieux Livry**, issu d’une abbaye fondée en **1186**, et **Gargan**, quartier de la fin du XIXe siècle. Un seul nom, deux histoires. Du canal de l’Ourcq aux coteaux de l’Aulnoye, on y passe de la maison de village au pavillon, puis à l’immeuble, et chaque logement peut avoir sa réserve de bouche et sa réserve de laine.',
      'L’équipe vient de Saint-Maurice, avec des techniciens **Certibiocide**, sept jours sur sept et sans majoration le soir ou le week-end. Une troisième bête circule sur votre plan de travail, en file et sans ailes ? Ce sont probablement des [fourmis](/fourmis/livry-gargan), et cela relève d’un autre traitement.',
    ],
  },
  chiffres: [
    { valeur: '47 228', texte: 'Livryens sur 7,37 km², soit 6 410 par km² : assez de cuisines et de penderies pour que les deux mites y trouvent leur place.', source: GEO },
    { valeur: '1186', texte: 'la fondation de l’abbaye de Livry, point de départ du vieux bourg ; Gargan n’est venu qu’à la fin du XIXe siècle.', source: wiki('Livry-Gargan', 'histoire du vieux Livry et de Gargan') },
    { valeur: '2 à 14 jours', texte: 'pour l’éclosion des œufs de la mite alimentaire : côté cuisine, le chantier passe en premier.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'la température où les larves de la mite des vêtements se développent le mieux : côté penderie, méfiez-vous du radiateur.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Livry, mites à Gargan : cinq secteurs, deux réserves à inspecter dans chacun',
    intro: 'Pour chaque quartier, voici où nous allons côté denrées et côté textiles. Si une seule des deux colonnes vous parle, tant mieux : le traitement s’arrêtera là.',
    zones: [
      {
        nom: 'Le vieux Livry, près de Notre-Dame',
        texte: 'Le bourg d’origine garde quelques maisons anciennes aux **caves de pierre**. Côté denrées, nous regardons l’étagère de la cave où patienteraient noix, légumes secs ou sac de farine. Côté textiles, l’armoire de famille et le tapis du salon. Un mur ancien offre des joints creux aux larves qui cherchent où tisser leur cocon : l’aspirateur à embout fin y travaille plus que le pulvérisateur.',
        photo: photoVille('livry-gargan', 'notre-dame-clocher.jpg', 'L’église Notre-Dame-de-Livry, murs blancs, fronton et clocher carré à flèche d’ardoise', 'L’église **Notre-Dame-de-Livry** : dans une maison ancienne du bourg, la cave et l’armoire se contrôlent le même jour.', 'Maryanna', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:Livry_Gargan_Eglise_Notre_Dame.jpg'),
      },
      {
        nom: 'Gargan et sa gare de tram-train',
        texte: 'Le **T4** dessert ce quartier né à la fin du XIXe siècle, et des immeubles voisinent avec la gare. En appartement, les deux réserves sont parfois séparées par une simple cloison : cuisine d’un côté, placard d’entrée de l’autre. On peut alors prendre un papillon échappé de la farine pour une mite des manteaux. La couleur des ailes suffit à remettre chacun chez soi.',
        photo: photoVille('livry-gargan', 'gare-gargan.jpg', 'Le tram-train T4 en gare de Gargan, à Livry-Gargan', 'La **gare de Gargan** : dans un appartement compact, un papillon trouvé près des manteaux peut venir de la cuisine.', 'Oxam Hartog', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:U_25500_Gargan_station_01.jpg'),
      },
      {
        nom: 'Le centre et le château de la Forêt',
        texte: 'Bâti en **1864** dans le style Louis XIII, le **château de la Forêt** est entouré des pavillons du centre. Un pavillon avec garage et abri de jardin peut compter trois ou quatre points de stockage par mite. Croquettes et graines d’un côté ; couvertures, plaids et vieux tapis de l’autre. Nous dressons les deux listes dans l’entrée, avant d’ouvrir la première porte.',
        photo: photoVille('livry-gargan', 'chateau-foret.jpg', 'Le château de la Forêt à Livry-Gargan', 'Le **château de la Forêt** : dans les pavillons du centre, garage et abri de jardin peuvent nourrir l’une ou l’autre mite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_For%C3%AAt_-_Livry_Gargan_-_2020-08-22_-_8.jpg'),
      },
      {
        nom: 'Le lac de Sévigné et ses maisons basses',
        texte: 'Autour du **lac de Sévigné**, transformé en bassin de retenue, des maisons basses regardent l’eau et les saules. Beaux arbres, donc oiseaux, donc nids possibles sous une tuile. Un nid vide intéresse surtout la mite des vêtements, par ses **plumes**. Le sac de graines que vous offrez aux mésanges intéresse, lui, la mite alimentaire. Un même jardin peut alimenter les deux.',
        photo: photoVille('livry-gargan', 'lac-sevigne-saule.jpg', 'Le lac de Sévigné à Livry-Gargan, grand saule pleureur, platanes et maisons basses à l’arrière-plan', 'Le **lac de Sévigné** : nid vide sous le toit et graines pour oiseaux au garage, deux sources, deux mites.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Lac_Sevigne.jpg'),
      },
      {
        nom: 'Le parc Vincent-Auriol et les immeubles',
        texte: 'Une pelouse, un saule, des immeubles : le paysage du **parc Vincent-Auriol** est celui des résidences. L’un des deux insectes concerne ici vos voisins plus que l’autre. La mite alimentaire vole d’une cuisine à l’autre par une fenêtre ou une gaine. La mite des vêtements reste près de son lainage, et il est rare qu’un manteau troué vienne de l’étage du dessus.',
        photo: photoVille('livry-gargan', 'parc-vincent-auriol.jpg', 'Pelouse, saule pleureur et immeubles au parc Vincent-Auriol de Livry-Gargan', 'Le **parc Vincent-Auriol** et ses immeubles : entre voisins, c’est surtout la mite alimentaire qui voyage.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Livry-Gargan_Parc_Vincent-Auriol.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mite de Livry ou mite de Gargan ? Les deux espèces, face à face',
    intro: 'La plaisanterie s’arrête au titre : les deux insectes vivent dans toute la ville. Photographiez chaque papillon séparément, en notant la pièce, et classez-les d’après ces portraits.',
    items: [
      {
        nom: 'Dossier cuisine : le papillon à deux tons',
        texte: 'Base des ailes **gris pâle**, extrémité **cuivre**. La pyrale des fruits secs, de son vrai nom, est la responsable des grumeaux dans la farine et des fils dans les céréales. Une femelle peut laisser jusqu’à **300 œufs**, et le papillon se montre en toute saison dans un logement chauffé à **20 °C** environ.',
        photo: { ...PH_PYRALE, legende: 'Pièce n° 1 du dossier cuisine : la **mite alimentaire** et ses ailes en deux tons.' },
      },
      {
        nom: 'Dossier cuisine : l’exemplaire retrouvé mort',
        texte: 'Sous un sachet ou au fond d’un bol rangé, un papillon sec complète l’enquête. Même décoloré, il reste bicolore, ce qui l’attribue à la cuisine y compris si vous l’avez ramassé dans la chambre. Cherchez ensuite la larve : **blanc sale ou rosée**, une douzaine de millimètres, elle s’éloigne de la nourriture pour gagner le haut des murs.',
        photo: { ...PH_PLODIA, legende: 'Même sèche, la **mite alimentaire** garde deux couleurs : elle appartient au dossier cuisine.' },
      },
      {
        nom: 'Dossier penderie : le papillon uni',
        texte: 'Plus petit, **7 à 10 mm**, d’un **or pâle** sans dessin, il se tient dans l’obscurité et part à pied autant qu’en vol. Il ne grignote rien lui-même. Les œufs, **40 à 50**, sont déposés sur une matière d’origine animale : laine, soie, fourrure, plume, feutre ou cuir.',
        photo: { ...PH_TINEOLA, legende: 'Pièce n° 1 du dossier penderie : la **mite des vêtements**, dorée et sans motif.' },
      },
      {
        nom: 'Dossier penderie : les pièces abîmées',
        texte: 'Un trou ne prouve rien à lui seul. Regardez autour : **soie en tube ou en nappe**, crottes minuscules de la même teinte que l’étoffe, attaque concentrée sur un col ou une couture. Ces trois éléments réunis signent la mite des vêtements. Un cardigan percé sans soie, avec des dépouilles poilues à proximité, renvoie à l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **traces de larves** sur un lainage : la soie et les crottes comptent plus que le trou.' },
      },
    ],
  },
  local: {
    titre: 'Comment deux infestations de mites s’installent dans un même logement livryen',
    paras: [
      'Par coïncidence, et parce qu’on ne regarde pas tout chaque jour. La première est entrée dans un **paquet** : fruits secs, lait en poudre, chocolat, farine complète. La seconde est arrivée avec un **textile** : écharpe prêtée, tapis hérité, fauteuil ancien. Elles n’ont aucun lien, mais la vue de l’une vous fait chercher, et vous trouvez l’autre, installée depuis plus longtemps. Un traitement de la cuisine ne changera rien pour la penderie, et l’inverse est vrai aussi.',
      'La chaleur, elle, les réunit. Un logement chauffé convient à la reproduction de la **mite alimentaire** en plein hiver. Un placard adossé à une colonne d’eau chaude se rapproche des **28 °C** qui conviennent le mieux aux larves de la **mite des vêtements**. Une maison des coteaux de l’Aulnoye bien isolée et un appartement de Gargan se valent, de ce point de vue.',
      'Elles partagent aussi quelques lieux. Le **garage** accueille parfois le sac de croquettes et le tapis roulé, le **cellier** les conserves et la malle à couvertures. Dans ce type d’espace mixte, traiter d’un bloc serait maladroit : une denrée ne reçoit pas de produit, un lainage non plus. Nous séparons d’abord les deux stocks, puis nous nettoyons et nous traitons le local vide. Chaque objet reprend ensuite une place différente : les aliments pour animaux dans un bac à joint, les textiles propres dans une housse, et jamais plus sur la même étagère.',
      'Et puis il y a les fausses doubles infestations. Un papillon de cuisine se perd dans la chambre, un trou d’accroc passe pour une morsure, une tache de lessive pour une crotte. **La moitié du diagnostic consiste à retirer une hypothèse.** S’il n’y a qu’une mite chez vous, nous vous le disons, et vous ne payez pas pour la seconde.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Livry-Gargan : deux chantiers menés dans le bon ordre',
    etapes: [
      { t: 'Ouvrir deux dossiers', x: 'Vos photos sont triées en deux lots, cuisine et textiles. Chaque lot reçoit un verdict : infestation, simple passage ou fausse alerte. Le tarif démarre à **120 € TTC pour une pièce** ; si cuisine et penderie sont touchées toutes les deux, un devis gratuit les regroupe ([prix du traitement](/tarifs/mites)).' },
      { t: 'Commencer par la cuisine', x: 'Son cycle est le plus rapide. Paquets ouverts un à un, denrées infestées évacuées, étagères déposées quand c’est possible, cocons du plafond aspirés, **vapeur sèche** sur les joints. Rien n’est pulvérisé sur ce que vous mangez.' },
      { t: 'Poursuivre par les textiles', x: 'Penderie vidée, vêtements orientés vers le lavage à chaud, le nettoyage à sec ou le **froid**. Tapis aspirés sur l’envers, dessous de meubles contrôlés. Un **insecticide** peut être déposé dans les fentes du meuble et des plinthes, jamais sur une étoffe ni sur un lit.' },
      { t: 'Suivre deux courbes', x: 'Un piège par espèce, avec sa propre **phéromone**, permet de savoir laquelle recule. Les deux ne s’éteignent pas au même rythme. L’attestation mentionne les pièces traitées et la **garantie d’un an** couvre l’ensemble du chantier.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Livry-Gargan (93190) : cinq dossiers types',
    cas: [
      { t: 'Le double constat du week-end de rangement', x: 'Situation type : on trie les placards le matin, la garde-robe l’après-midi, et chacun livre son lot de larves. Il n’y a pas lieu de paniquer ni de tout mettre dehors. Nous proposerions un passage unique, en deux temps, avec une seule préparation du logement.' },
      { t: 'Le papillon de la chambre qui venait des noisettes', x: 'Imaginons une famille prête à jeter ses pulls. Les ailes sur la photo sont cuivrées au bout. La source serait un sachet de fruits secs glissé dans un tiroir de bureau. La penderie serait mise hors de cause, et le traitement limité au meuble concerné.' },
      { t: 'Le garage à tout faire', x: 'Croquettes, graines, plaids de laine, tapis de l’ancien salon : le garage type d’un pavillon peut entretenir les deux espèces. Nous séparerions les stocks, jetterions les denrées touchées, enverrions les textiles au nettoyage, puis nous traiterions le local une fois vide.' },
      { t: 'La maison ancienne aux joints creux', x: 'Dans une bâtisse de pierre du vieux Livry, on peut avoir vidé la cave et continuer à voir des papillons. Les cocons seraient alors dans la maçonnerie. Aspiration joint par joint, vapeur, application ciblée : un travail lent, que l’on ne règle pas avec une éponge.' },
      { t: 'La boulangerie et son vestiaire', x: 'Farine au fournil, vestes de laine dans le local du personnel : deux dossiers sous un même toit. Nous contrôlerions les deux à la fermeture, en gardant le matériel et les sacs de collecte bien séparés, et une attestation préciserait ce qui a été fait dans chaque zone.' },
    ],
  },
  quiPaie: {
    titre: 'Deux mites, deux payeurs ? Location et copropriété à Livry-Gargan',
    paras: [
      'Il arrive que la réponse diffère d’un foyer à l’autre. Des mites alimentaires apportées par vos provisions sont **à votre charge**. Une moquette de laine posée par le propriétaire et déjà rongée à votre arrivée ne l’est pas. D’où l’intérêt d’un constat qui distingue les deux.',
      'Le texte de référence est l’article 6 de la **loi du 6 juillet 1989** : le logement remis au locataire doit être libre de toute infestation. Les pages de service-public.fr sur le **logement décent** vont dans le même sens. Notez la date où vous avez vu le premier insecte, la pièce, et prévenez le bailleur par écrit si tout indique qu’il était là avant vous.',
      'Dans une copropriété, le **syndic** intervient si la source est commune : toiture, cave, local d’entretien. La désinsectisation de ces parties entre dans les charges récupérables par le bailleur. Notre article [nuisibles en location : qui règle ?](/blog/nuisibles-location-copropriete-qui-paie) reprend les situations une à une.',
    ],
  },
  faq: [
    { q: 'Peut-on avoir les deux sortes de mites en même temps ?', a: 'Oui. Elles n’ont pas le même régime et ne se gênent pas. Il s’agit alors de deux infestations indépendantes, avec deux points de départ. Notre article sur [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous aide à les séparer.' },
    { q: 'Les mites de ma cuisine peuvent-elles passer dans ma penderie ?', a: 'Un papillon peut s’y égarer, il n’y fera pas de dégâts : ses larves ont besoin de denrées. Si vos pulls sont percés, une autre espèce est en cause, à chercher dans la laine elle-même.' },
    { q: 'Quel prix pour traiter cuisine et chambre à Livry-Gargan ?', a: 'Le tarif débute à **120 € TTC la pièce**. Pour deux pièces ou plus, nous préparons un devis gratuit, après avoir vu vos photos ([tarifs mites](/tarifs/mites)). Vous pouvez aussi ne faire traiter que la pièce la plus atteinte.' },
    { q: 'Laquelle faut-il traiter en priorité ?', a: 'En général, la cuisine, car le cycle y est plus court et chaque paquet oublié relance l’infestation. Si une fourrure ou un tapis de valeur est menacé, nous inversons l’ordre : l’objet est isolé tout de suite, et le traitement de la cuisine vient après.' },
    { q: 'Ma cave du vieux Livry a des murs en pierre : les mites s’y cachent-elles ?', a: 'Les larves arrivées au terme de leur croissance cherchent une fente pour leur cocon, et un joint creux leur convient. Ne laissez en cave que des bocaux et des conserves. Si des papillons y volent, chaque joint proche du stock doit être aspiré.' },
    { q: 'Je vis près du lac de Sévigné et je nourris les mésanges : comment garder les graines ?', a: 'Dans un seau rigide à couvercle étanche, posé loin de la cuisine. Achetez des quantités modestes et regardez le fond du sac avant de le verser dans le seau. Des fils entre les graines : tout part à la poubelle, dehors.' },
    { q: 'Mon pavillon des coteaux a un nid vide sous une tuile : quelle mite faut-il craindre ?', a: 'Celle des vêtements, attirée par les plumes, ainsi que l’anthrène. Le nid se retire une fois les oiseaux partis, hors saison de nidification. Contrôlez ensuite les lainages de la chambre la plus proche du toit.' },
    { q: 'Un tapis et des croquettes partagent mon garage : que faire ce soir ?', a: 'Séparez-les. Les croquettes vont dans un bac fermé ou à la poubelle si vous voyez des fils. Le tapis s’enferme dans une housse, sans être secoué. Photographiez le sol et les angles avant de balayer.' },
    { q: 'Mon voisin du parc Vincent-Auriol a des mites alimentaires : suis-je exposé ?', a: 'Un peu, puisqu’elles volent. Des denrées en bocaux à joint ne leur offrent rien. Si vous en voyez arriver malgré tout, convenez avec lui d’un traitement rapproché : les deux cuisines la même semaine.' },
    { q: 'Existe-t-il un piège qui attrape les deux espèces ?', a: 'Une plaquette à phéromone vise une espèce donnée et ses mâles seulement. Il en faut donc deux modèles, et ni l’un ni l’autre n’élimine la population. Nous les choisissons et nous vous apprenons à les lire.' },
    { q: 'Mes enfants ont mangé des biscuits où j’ai vu des fils : dois-je m’inquiéter ?', a: 'Ces insectes ne sont liés à aucune maladie connue. Jetez le paquet et surveillez simplement vos enfants. Au moindre symptôme, ou si l’un d’eux est allergique, un médecin ou un pharmacien vous répondra mieux que nous.' },
    { q: 'La mite des vêtements abîme-t-elle les pulls en acrylique ?', a: 'Une fibre synthétique pure ne la nourrit pas, le coton non plus. Un mélange avec de la laine, lui, peut être attaqué. L’étiquette de composition vous dit quelles pièces inspecter en priorité.' },
    { q: 'Comment laver un lainage qui a peut-être des œufs ?', a: 'Si l’étiquette autorise le lavage à chaud ou le sèche-linge, c’est réglé. Sinon, nettoyage à sec, ou congélation en sac étanche pendant **deux semaines** à une température de −18 à −20 °C. Un lavage à froid ne donne aucune certitude. En attendant, gardez la pièce dans un sac fermé, à l’écart des autres lainages.' },
    { q: 'Faut-il vider toute la cuisine avant votre venue ?', a: 'Pas forcément. Regroupez les denrées sèches sur la table et laissez les étagères accessibles. Le technicien les examine avec vous, ce qui évite de jeter des produits sains par excès de prudence. Pour la penderie, posez les vêtements sur un drap propre, loin de la cuisine, sans les secouer.' },
    { q: 'La lavande et le savon éloignent-ils les larves déjà installées ?', a: 'Non. Une odeur ne déloge pas une larve d’un col de manteau. Les boîtes parfumées donnent surtout l’impression d’avoir agi, pendant que les trous s’agrandissent.' },
    { q: 'Peut-on dormir dans la chambre après le traitement de la penderie ?', a: 'Avec l’aspiration, la vapeur ou le froid, vous retrouvez la pièce rapidement. Si un insecticide a été appliqué dans les fentes, le technicien vous indique le délai à respecter et l’aération à prévoir.' },
    { q: 'Pourquoi revois-je des papillons dans la cuisine mais plus dans la penderie ?', a: 'Chaque espèce suit son propre calendrier. Des cocons de mite alimentaire peuvent encore s’ouvrir quand la penderie est déjà calme. Relevez les deux pièges séparément et prévenez-nous si l’un des deux continue de se remplir.' },
    { q: 'La garantie vaut-elle pour les deux infestations ?', a: 'Elle vaut un an pour chaque pièce comprise dans le traitement. Si une seule l’a été, l’autre n’est pas couverte : c’est une raison de nous montrer l’ensemble dès la première photo.' },
    { q: 'Allez-vous chez des clients à Sevran, Vaujours ou Coubron ?', a: 'Oui, comme dans toutes les communes qui bordent Livry-Gargan : [Sevran](/mites/sevran), [Vaujours](/mites/vaujours), [Coubron](/mites/coubron), [Clichy-sous-Bois](/mites/clichy-sous-bois), [Aulnay-sous-Bois](/mites/aulnay-sous-bois), [Le Raincy](/mites/le-raincy) et [Les Pavillons-sous-Bois](/mites/les-pavillons-sous-bois).' },
    { q: 'Quelles informations donner lors de l’appel ?', a: 'Les pièces où vous avez vu quelque chose, les matières ou les aliments touchés, et la date de la première observation. Au **07 68 07 72 19** ou par WhatsApp, un **exterminateur** ouvre un ou deux dossiers et vous donne un prix.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Livry-Gargan', 'vieux Livry, Gargan, coteaux de l’Aulnoye, lac de Sévigné'),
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
      titre: 'Mites à Livry-Gargan : les sept points qui évitent de tout confondre',
      points: [
        '**Une mite par régime** : jamais la même pour la farine et pour la laine.',
        '**Deux foyers possibles** sous un même toit, sans lien entre eux.',
        '**Cuisine d’abord**, sauf si un textile de valeur est menacé.',
        '**Une pièce : dès 120 € TTC.** Deux pièces ou plus : devis gratuit groupé.',
        '**Aucun produit** sur les aliments, les vêtements et les lits.',
        '**Un piège par espèce** pour suivre chaque traitement.',
        '**Urgence** possible 7j/7, soirs et week-ends compris, avec un an de garantie.',
      ],
    },
    barometre: 'Deux insectes, deux séries de chiffres : nous avons indiqué pour chacun la publication d’où ils sortent. Deux articles vont plus loin, l’un [sur les mites de la cuisine](/blog/mites-alimentaires-cuisine), l’autre [sur celles de la garde-robe](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous avez trois insectes sur trois photos et aucun ne se ressemble ? Passez-les dans notre outil [identifier un nuisible](/identifier-nuisible) : le garde-manger et la penderie ont d’autres locataires possibles.',
    methodes: {
      titre: 'Élimination des mites à Livry-Gargan : quel outil pour quel foyer ?',
      intro: 'Certains outils servent aux deux chantiers, d’autres à un seul. Le tri ci-dessous est celui que nous faisons en arrivant.',
      items: [
        { t: 'Pour les deux : l’aspiration', x: 'Rainures de placard, dessous de tapis, angle du plafond, fond d’armoire. On change de sac entre la cuisine et la chambre, pour ne rien transporter d’un foyer à l’autre.' },
        { t: 'Pour les deux : la vapeur sèche', x: 'Étagères et joints d’un côté, tapis et sièges solides de l’autre. Elle agit par la chaleur seule et laisse les surfaces presque sèches.' },
        { t: 'Côté textiles : le froid', x: 'Deux semaines de congélation pour les étoffes que l’on ne peut ni laver ni chauffer. Côté cuisine, quatre jours à −18 °C suffisent pour un petit sac de graines à conserver.' },
        { t: 'Côté bâti : l’insecticide localisé', x: 'Un trait dans la fissure, derrière le meuble, le long de la plinthe, et seulement si les larves s’y sont réfugiées. Appliqué par un professionnel certifié.' },
        { t: 'En fin de parcours : les phéromones', x: 'Deux plaquettes distinctes, deux lectures. Elles confirment que l’on peut refermer un dossier, puis l’autre.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre équipe apporte à un logement de Livry-Gargan envahi par les mites',
      items: [
        { t: 'Un vrai diagnostic différentiel', x: 'Nous ne traitons pas « des mites » en général. Nous disons laquelle, où, et depuis combien de temps environ.' },
        { t: 'Un seul rendez-vous', x: 'Cuisine et penderie peuvent être vues le même jour, ce qui vous épargne deux préparations.' },
        { t: 'Une étape à la fois', x: 'L’ordre des opérations est annoncé avant de commencer. Vous savez quelle pièce reste utilisable pendant que l’autre est traitée.' },
        { t: 'Un tarif sans zone d’ombre', x: 'Chaque pièce apparaît dans le devis. Vous retirez celle dont vous voulez vous occuper vous-même.' },
        { t: 'Des compétences certifiées', x: 'Le Certibiocide encadre l’usage professionnel des insecticides ; savoir s’en passer fait aussi partie du métier.' },
        { t: 'Une arrivée discrète', x: 'Véhicule sans marquage si vous le souhaitez, et une attestation qui reste entre vos mains.' },
      ],
    },
    attente: {
      titre: 'Mites à Livry-Gargan : préparer deux foyers sans les mélanger',
      faire: [
        'Utiliser **deux sacs** : un pour les denrées, un pour les textiles.',
        'Étiqueter vos **photos** : cuisine, chambre, garage.',
        'Écarter les croquettes et les **graines** des lainages.',
        'Relever la **matière** de chaque vêtement percé.',
        'Dire au téléphone si une pièce de **valeur** est concernée.',
      ],
      eviter: [
        'Poser les manteaux sur la **table de la cuisine** pendant le tri.',
        'Passer le même **aspirateur** partout sans changer le sac.',
        'Appliquer dans la penderie un **produit** prévu pour un autre insecte.',
        'Conclure à une double infestation pour un **papillon égaré**.',
        'Rapporter à la cave un **carton de laine** déjà touché.',
      ],
      note: 'Trous sans soie, petites dépouilles velues, larves poilues ? Le dossier penderie change de coupable : lisez [reconnaître et traiter l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Le devis d’un traitement contre les mites à Livry-Gargan se lit comme une addition : une ligne pour la cuisine, une pour les textiles, une pour les annexes s’il y en a. Vous gardez la main sur chacune.',
    garantie: {
      titre: 'La garantie d’un an à Livry-Gargan : un suivi pour chaque mite',
      paras: [
        'Les deux infestations ne finissent pas ensemble. Le rythme de la cuisine se compte en semaines, celui de la laine peut se compter en mois. Ne concluez donc pas trop vite, ni dans un sens ni dans l’autre, et tenez un petit relevé de chaque piège.',
        'Une hausse des prises, une larve nouvelle dans une étagère vide, un trou frais dans un pull propre : signalez-les-nous avec une photo. Nous comparons avec le premier constat et nous repassons si besoin, pendant **un an**. Les bocaux et les housses que nous conseillons font partie de l’accord.',
      ],
    },
    pros: {
      titre: 'Professionnels de Livry-Gargan : des mites dans les denrées, dans les textiles, ou les deux',
      intro: 'Certains métiers n’ont à craindre qu’une espèce, d’autres les deux. Notre [offre destinée aux professionnels](/professionnels) se chiffre sur devis, après visite ou sur photos.',
      items: [
        { t: 'Boulangeries, pizzerias, traiteurs', x: 'Farines, noix, épices : le stock sec est inspecté par lot. Le règlement (CE) n° 852/2004 oblige à maîtriser les nuisibles, et notre attestation documente le traitement réalisé.' },
        { t: 'Animaleries et jardineries', x: 'Graines pour oiseaux et croquettes figurent parmi les aliments recherchés par la mite alimentaire. Nous contrôlons les palettes, les bacs en vrac et la réserve.' },
        { t: 'Pressings et boutiques de prêt-à-porter', x: 'Lainages en attente de retrait, invendus de l’hiver : ces portants se vérifient couture par couture, puis le local est traité hors présence du public.' },
        { t: 'Hôtels et maisons d’hôtes', x: 'Office du petit déjeuner et couvertures de réserve : deux points sensibles dans un même bâtiment, vus lors d’une même visite.' },
      ],
    },
    prevention: {
      titre: 'Éviter les mites après le traitement : une règle par réserve, à Livry-Gargan',
      items: [
        { t: 'Au garde-manger : fermer', x: 'Joint en caoutchouc, couvercle vissé, boîte rigide. Un sachet replié avec une pince laisse passer une larve.' },
        { t: 'Dans la penderie : laver', x: 'Les traces de sueur attirent. Un lainage ne regagne l’étagère que propre, et y reste sous housse entre deux saisons.' },
        { t: 'Au garage : séparer', x: 'Jamais de textile à côté d’un sac d’aliments pour animaux. Deux étagères, deux contenants, deux contrôles.' },
        { t: 'Sous les meubles : aspirer', x: 'Le tapis se nettoie aussi sur l’envers, et la plinthe derrière le lit compte comme une surface à part entière.' },
        { t: 'À l’achat : regarder', x: 'Un paquet percé, un fil dans un sachet transparent, un étui sur un manteau d’occasion : l’objet ne passe pas la porte.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Livry-Gargan : par quel bout commencer ?',
      paras: [
        'Larves dans les réserves d’un commerce, tapis ancien qui se vide de ses poils, enfants qui refusent d’entrer dans la cuisine : une **urgence** se juge à ce qu’elle met en jeu. Décrivez la scène, nous vous disons quel foyer isoler en premier et lequel peut attendre le traitement.',
        'Le numéro est le **07 68 07 72 19**, week-ends et soirées compris, au tarif habituel. WhatsApp fonctionne aussi. Notre **exterminateur** rejoint Livry-Gargan depuis Saint-Maurice, une fois le prix accepté.',
      ],
    },
    mairieNote: 'Ni l’une ni l’autre des deux mites n’est du ressort de la **mairie de Livry-Gargan** quand elle se trouve chez vous. Le **bailleur** et le **syndic** sont les premiers à prévenir en location ou en copropriété. La commune peut agir, en revanche, face à un logement insalubre.',
  },
}

export default fiche
