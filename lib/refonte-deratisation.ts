// Refonte des pages dératisation + ville (22/11/2026, demande de l'utilisateur : « je suis très mal placé », refonte
// page par page, contenu original, plein de photos, sous-titres « société de dératisation », « intervention de
// dératisation », « dératiseur »). Une entrée par ville, écrite à la main, chaque fait vérifié sur la source citée.
// Quand une ville a une entrée ici, la page affiche ce dossier et n'affiche plus les blocs communs répétés d'une
// ville à l'autre (voir app/deratisation/[ville]/page.tsx). Pas de tiret long, pas de chiffre inventé.

export type Source = { label: string; url: string }
export type PhotoVille = { src: string; alt: string; legende: string; credit: string; licence: string; page: string }

export type RefonteDerat = {
  maj: string // date de la refonte (ISO)
  accroche: string // sous le titre du haut de page
  societe: { titre: string; paras: string[] } // sous-titre « Société de dératisation à … »
  chiffres: { valeur: string; texte: string; source: Source }[]
  quartiers: { titre: string; intro: string; zones: { nom: string; texte: string; photo?: PhotoVille }[] }
  intervention: { titre: string; etapes: { t: string; x: string }[] }
  dératiseur: { titre: string; cas: { t: string; x: string }[] }
  mairie: { titre: string; paras: string[]; contact?: { label: string; tel?: string; lien?: { href: string; label: string } } }
  faq: { q: string; a: string }[]
  sources: Source[]
  quiPaie?: string // page département : point « Qui paie » complet de « L’essentiel » quand le règlement diffère du 94
  reglement?: string // page département : règlement sanitaire cité dans « L’essentiel » (défaut : Val-de-Marne, article 119)
}

const W = 'https://commons.wikimedia.org/wiki/File:'

const VITRY_MAIRIE: Source = { label: 'Ville de Vitry-sur-Seine, Dératisation, désinsectisation (modifié le 12 juillet 2025)', url: 'https://www.vitry94.fr/deratisation-desinsectisation/' }
const VITRY_WIKI: Source = { label: 'Wikipédia, Vitry-sur-Seine (quartiers, Seine, logement, espaces verts, transports)', url: 'https://fr.wikipedia.org/wiki/Vitry-sur-Seine' }
const VITRY_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94081, Vitry-sur-Seine', url: 'https://geo.api.gouv.fr/communes?code=94081&fields=nom,code,codesPostaux,population,surface' }
const SPF_LEPTO: Source = { label: 'Santé publique France, Leptospirose en France en 2024', url: 'https://www.santepubliquefrance.fr/leptospirose/bulletin-national/leptospirose-en-france-en-2024-donnees-de-la-declaration-obligatoire' }

export const REFONTE_DERATISATION: Record<string, RefonteDerat> = {
  'vitry-sur-seine': {
    maj: '2026-11-22',
    accroche: 'De la Seine au plateau, des grandes résidences aux pavillons : nous trouvons par où passent les rats, nous traitons et nous rebouchons les accès.',
    societe: {
      titre: 'Société de dératisation à Vitry-sur-Seine (94400) : une ville entre Seine, cités et pavillons',
      paras: [
        'Avec **93 963 habitants** sur **11,67 km²**, Vitry-sur-Seine est l’une des villes les plus peuplées du Val-de-Marne. Elle est bordée à l’est par la **Seine sur 3,8 km**, et son paysage passe en quelques rues d’une **grande résidence** à un **quartier de pavillons**, puis à une **zone d’activités**. Pour une société de dératisation, ce mélange change tout : les rats n’arrivent pas par le même chemin dans une tour, un pavillon ou un entrepôt.',
        '**Plus de 40 %** des logements de la ville sont des HLM et **près de 60 %** ont été construits entre **1949 et 1974**. Dans ces immeubles, les rongeurs circulent par les **caves**, les **colonnes de vide-ordures** et les **gaines techniques**. Dans le parc privé, qui compte une forte part de **maisons individuelles**, ils s’installent plutôt dans les **jardins**, les **vides sanitaires** et les **garages**.',
        'Notre base est à **Saint-Maurice**, à environ **5 km** à vol d’oiseau : nous intervenons à Vitry 7 jours sur 7, souvent le jour même, sans majoration la nuit ni le week-end, comme dans les villes voisines : [Ivry-sur-Seine](/deratisation/ivry-sur-seine), [Villejuif](/deratisation/villejuif), [Choisy-le-Roi](/deratisation/choisy-le-roi), [Thiais](/deratisation/thiais) et [Alfortville](/deratisation/alfortville).',
        'Nos autres pages pour la ville : [punaises de lit à Vitry-sur-Seine](/punaises-de-lit/vitry-sur-seine), [souris à Vitry-sur-Seine](/souris/vitry-sur-seine), [cafards à Vitry-sur-Seine](/cafards/vitry-sur-seine) et [fourmis à Vitry-sur-Seine](/fourmis/vitry-sur-seine).',
      ],
    },
    chiffres: [
      { valeur: '93 963', texte: 'habitants (population légale Insee), code postal 94400.', source: VITRY_INSEE },
      { valeur: '3,8 km', texte: 'de berges de Seine, sur toute la limite est de la commune.', source: VITRY_WIKI },
      { valeur: '+ 40 %', texte: 'de logements sociaux (HLM) ; près de 60 % des logements datent de 1949 à 1974.', source: VITRY_WIKI },
      { valeur: '2', texte: 'campagnes de dératisation par an dans les bâtiments communaux, au printemps et à l’automne.', source: VITRY_MAIRIE },
    ],
    quartiers: {
      titre: 'Où se cachent les rats à Vitry : la ville quartier par quartier',
      intro: 'Vitry est découpée en **onze quartiers** : Centre-ville, Clos-Langlois, Commune-de-Paris, Vitry Sud-Ardoines, Paul-Froment-8-mai-1945, Port-à-l’Anglais, Gare-Jean-Jaurès, Fort, Coteau-Malassis, Plateau et Moulin-Vert. Voici ce que chaque type de secteur implique pour une dératisation.',
      zones: [
        {
          nom: 'Port-à-l’Anglais et les bords de Seine',
          texte: 'Le **surmulot**, le rat d’égout, nage et suit les berges, les réseaux d’eaux pluviales et les égouts. Les immeubles et maisons proches des quais, autour du **pont suspendu du Port-à-l’Anglais** et du barrage éclusé, sont les premiers exposés : il faut contrôler les **regards**, les **caves** et les **soupiraux**, et vérifier que les grilles d’évacuation sont en bon état.',
          photo: { src: '/villes/vitry-sur-seine/pont-port-a-l-anglais.jpg', alt: 'Pont suspendu du Port-à-l’Anglais sur la Seine, à Vitry-sur-Seine', legende: 'Le pont suspendu du Port-à-l’Anglais : sur 3,8 km, la Seine longe Vitry. Les berges et les réseaux d’eau sont les autoroutes du surmulot.', credit: 'Pline', licence: 'CC BY-SA 3.0', page: W + 'Suspension_bridge_near_Paris_P1050243.JPG' },
        },
        {
          nom: 'Vitry Sud-Ardoines et les zones d’activités',
          texte: 'Autour de la **gare des Ardoines** (RER C), entrepôts, ateliers et quais de livraison offrent abri et nourriture : palettes stockées au sol, déchets en attente, portes de quai mal jointives. Pour un professionnel, nous posons des **postes numérotés**, tenons un **registre des passages** et remettons une **attestation** utile lors des contrôles.',
        },
        {
          nom: 'Les grandes résidences et les cités',
          texte: 'Dans les immeubles des années 1950 à 1970, un rat vu dans un hall vient presque toujours des **caves** ou du **local vide-ordures**. Traiter un seul appartement ne règle rien : le traitement utile couvre les **parties communes** et les logements touchés, en lien avec le **bailleur** ou le **syndic**, avec un suivi des postes. Les mêmes colonnes font circuler les [cafards à Vitry-sur-Seine](/cafards/vitry-sur-seine).',
          photo: { src: '/villes/vitry-sur-seine/habitations-bon-marche.jpg', alt: 'Habitations à bon marché Désiré Granet, cité des Combattants, à Vitry-sur-Seine', legende: 'Les Habitations à bon marché Désiré Granet, cité des Combattants : dans l’habitat collectif ancien, caves et gaines relient les logements entre eux.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Habitations_Bon_March%C3%A9_D%C3%A9sir%C3%A9_Granet_-_Vitry-sur-Seine_(FR94)_-_2021-03-11_-_3.jpg' },
        },
        {
          nom: 'Le Plateau, le Coteau et les pavillons',
          texte: 'Sur le plateau, autour du **parc départemental des Lilas** (100 hectares), et dans les secteurs pavillonnaires, les rats creusent des **terriers au pied des murs**, s’installent sous les **abris de jardin** et profitent des **composteurs** et des graines tombées des mangeoires. Vitry compte aussi environ **5 000 jardins privatifs** : chacun peut devenir un garde-manger si les déchets restent accessibles.',
        },
        {
          nom: 'Le centre-ville et ses commerces',
          texte: 'Autour de la mairie, du **MAC VAL** et du tracé du **tram T9**, les commerces de bouche et les restaurants concentrent la nourriture. Une souris ou un rat dans une réserve est un vrai problème d’hygiène : nous intervenons **hors des heures d’ouverture** et laissons un plan de prévention simple à l’équipe.',
          photo: { src: '/villes/vitry-sur-seine/mac-val.jpg', alt: 'Le MAC VAL, musée d’art contemporain du Val-de-Marne, en centre-ville de Vitry-sur-Seine', legende: 'Le MAC VAL, en centre-ville : autour des places et des commerces, réserves et locaux poubelles sont les points à surveiller.', credit: 'Didier B (Sam67fr)', licence: 'CC BY 2.5', page: W + 'Vitry_-_Musee_d%27art_contemporain_00.jpg' },
        },
      ],
    },
    intervention: {
      titre: 'Intervention contre les rats à Vitry-sur-Seine (94400) : notre dératisation, étape par étape',
      etapes: [
        { t: 'Vous nous appelez ou envoyez une photo', x: 'Une photo des crottes, d’un trou ou d’un emballage rongé suffit souvent pour savoir s’il s’agit de rats ou de souris. Vous avez le prix avant notre déplacement.' },
        { t: 'Le technicien cherche les entrées', x: 'Cave, vide sanitaire, garage, gaines, bas de portes, regards : à Vitry, nous regardons aussi le chemin depuis la rue ou le jardin, car les rongeurs viennent souvent de l’extérieur.' },
        { t: 'Le traitement adapté au lieu', x: 'Postes d’appâtage sécurisés et fermés à clé, pièges mécaniques, ou piège Ekomille sans raticide quand il y a des enfants, des animaux ou un jardin potager : c’est notre [dératisation écologique](/services/deratisation-ecologique).' },
        { t: 'Le rebouchage et le suivi', x: 'Sans colmatage, d’autres rats reviennent. Nous rebouchons les passages trouvés, contrôlons les postes et vous laissons une garantie d’un an. Les [prix d’une dératisation](/tarifs/deratisation) sont détaillés ici.' },
      ],
    },
    dératiseur: {
      titre: 'Dératiseur à Vitry-sur-Seine (94400) : les situations que nous traitons le plus',
      cas: [
        { t: 'Un rat dans le hall ou la cave de la résidence', x: 'C’est le signe d’une colonie dans les parties communes. Prévenez par écrit le bailleur ou le syndic : le traitement doit couvrir caves, local poubelles et vide-ordures.' },
        { t: 'Des terriers dans le jardin du pavillon', x: 'Trous au pied d’un mur ou sous une dalle, coulées dans la pelouse : le surmulot creuse. Nous traitons le terrier et protégeons le composteur. Voir aussi [les rats dans le vide sanitaire](/blog/rat-vide-sanitaire).' },
        { t: 'Des grattements dans les cloisons la nuit', x: 'Souvent des souris, parfois des rats qui montent par les gaines. Nous trouvons le passage avant de traiter, pour ne pas laisser un rongeur mourir dans un mur. Uniquement des souris ? Voir notre page [souris à Vitry-sur-Seine](/souris/vitry-sur-seine), et [comment distinguer un rat d’une souris](/blog/rat-ou-souris-comment-reconnaitre).' },
        { t: 'Un rongeur dans la réserve d’un commerce', x: 'Postes sécurisés, pièges, colmatage des arrivées de tuyaux et attestation pour vos contrôles d’hygiène. Notre guide : [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
        { t: 'Un rat qui remonte par les toilettes', x: 'Rare mais réel près des réseaux d’égout : nous traitons le point d’entrée et vous conseillons sur le clapet anti-retour. Tout est expliqué dans [rat dans les toilettes : que faire](/blog/rat-dans-les-toilettes).' },
      ],
    },
    mairie: {
      titre: 'Entreprise de dératisation, mairie, bailleur : qui fait quoi à Vitry-sur-Seine',
      paras: [
        'La ville de Vitry organise **deux campagnes de dératisation par an** dans l’ensemble des **bâtiments communaux** : celle du **printemps** et celle de l’**automne**, conseillée. Elle intervient aussi de façon curative dans les **parcs et espaces verts** dès qu’une présence de rongeurs lui est signalée.',
        'Les **réseaux d’assainissement** ne sont pas traités par la ville : l’établissement public territorial **Grand-Orly Seine Bièvre** dératise ses réseaux **deux fois par an**, et le **Conseil départemental du Val-de-Marne** une fois par an.',
        'Pour les logements, commerces et terrains privés, la dératisation est une **obligation** du règlement sanitaire départemental : elle revient aux **propriétaires de pavillons**, aux **syndics et gérants d’immeubles**, aux **commerçants** et aux propriétaires de **terrains non bâtis**. La ville leur demande de traiter aux **mêmes périodes** que ses campagnes. C’est là que nous intervenons.',
      ],
      contact: { label: 'Rats sur un bâtiment public ou dans un parc : signalez-les à la ville (secteur Hygiène et Santé) ou sur la plateforme Vitry Ma Rue.', tel: '01 46 82 84 04', lien: { href: 'https://www.vitry94.fr/deratisation-desinsectisation/', label: 'La page officielle de la ville' } },
    },
    faq: [
      { q: 'Combien coûte une dératisation à Vitry-sur-Seine ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pour une maison, un commerce ou une copropriété, le prix est fixé sur devis gratuit, avant l’intervention. Garantie 1 an.' },
      { q: 'La mairie de Vitry dératise-t-elle chez les particuliers ?', a: 'Non. La ville traite ses bâtiments communaux (deux campagnes par an) et intervient dans les parcs et espaces verts sur signalement. Dans un logement, un commerce ou un terrain privé, la dératisation revient au propriétaire, au syndic ou à l’occupant.' },
      { q: 'Qui dératise les égouts à Vitry-sur-Seine ?', a: 'L’établissement public territorial Grand-Orly Seine Bièvre traite ses réseaux deux fois par an, et le Conseil départemental du Val-de-Marne une fois par an, selon la ville de Vitry.' },
      { q: 'À quelle période faire dératiser à Vitry ?', a: 'La ville demande aux propriétaires privés de traiter aux mêmes périodes que ses campagnes : au printemps et à l’automne. En cas d’infestation, n’attendez pas : un [rat vu en plein jour](/blog/rat-mode-de-vie) signale souvent une colonie installée.' },
      { q: 'Je suis locataire en HLM à Vitry : qui appeler ?', a: 'Pour les caves, halls, locaux poubelles et vide-ordures, prévenez par écrit votre bailleur, avec photos : les parties communes relèvent de lui. Dans le logement, demandez-lui comment il organise le traitement.' },
      { q: 'Les rats viennent-ils de la Seine ?', a: 'Le [surmulot](/blog/rat-mode-de-vie) vit volontiers près de l’eau et circule par les berges et les réseaux. Les logements proches des quais, autour du Port-à-l’Anglais, sont plus exposés : regards, caves et soupiraux sont à contrôler en priorité.' },
      { q: 'Peut-on dératiser sans poison dans un pavillon avec jardin ?', a: 'Oui : pièges mécaniques, [piège multicapture Ekomille sans raticide](/services/deratisation-ecologique) et colmatage des accès. C’est la solution que nous proposons quand il y a des enfants, des animaux ou un potager.' },
      { q: 'Intervenez-vous vite à Vitry-sur-Seine ?', a: 'Oui. Notre base de Saint-Maurice est à environ 5 km : nous intervenons 7j/7, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
    ],
    sources: [VITRY_MAIRIE, VITRY_WIKI, VITRY_INSEE, SPF_LEPTO],
  },
}

// ── Champigny-sur-Marne (22/11/2026) ──
const CHAMPIGNY_WIKI: Source = { label: 'Wikipédia, Champigny-sur-Marne (quartiers, Marne, logement, parcs, transports)', url: 'https://fr.wikipedia.org/wiki/Champigny-sur-Marne' }
const CHAMPIGNY_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94017, Champigny-sur-Marne', url: 'https://geo.api.gouv.fr/communes?code=94017&fields=nom,code,codesPostaux,population,surface' }
const RSD_94: Source = { label: 'Ville de Fresnes, arrêté n° 2026-213 sur la lutte contre les rongeurs, visant l’article 119 du règlement sanitaire départemental du Val-de-Marne (arrêté préfectoral n° 85-115 du 26 février 1985)', url: 'https://www.fresnes94.fr/app/uploads/1/2026/07/2026-213-arrete-portant-obligation-de-lutte-contre-proliferation-rongeurs-fresnes.pdf' }

REFONTE_DERATISATION['champigny-sur-marne'] = {
  maj: '2026-11-22',
  accroche: 'Bords de Marne, grands ensembles du Bois-l’Abbé, pavillons du Plateau et de Coeuilly : à Champigny, les rats ne passent pas par les mêmes chemins. Nous trouvons les leurs.',
  societe: {
    titre: 'Société de dératisation à Champigny-sur-Marne (94500) : une ville prise entre deux bras de Marne',
    paras: [
      'Champigny-sur-Marne compte **78 072 habitants** sur **11,30 km²**. Sa particularité : la ville est **bordée des deux côtés par la Marne**, avec **quatre îles classées réserves naturelles régionales**. L’eau, les berges et les réseaux qui y descendent sont l’habitat préféré du **surmulot**, le rat d’égout, qui nage très bien et remonte vers les jardins et les caves.',
      'Le reste de la ville est très contrasté : **37 % de logements sociaux**, de grands ensembles comme au **Bois-l’Abbé** ou aux **Mordacs**, mais aussi **près d’un logement sur trois en maison individuelle**. Pour une société de dératisation, c’est deux métiers : traiter les **parties communes** d’une résidence avec le bailleur, ou chercher un **terrier sous un abri de jardin**.',
      'Nous connaissons bien Champigny : nous y avons détruit un [nid de frelons asiatiques à 12 mètres en nacelle](/blog/nid-frelons-asiatiques-12-metres-nacelle-champigny-sur-marne#video) et traité les lits d’un [établissement de tout-petits contre les punaises de lit, par le froid](/punaises-de-lit/champigny-sur-marne). Notre base de **Saint-Maurice** est à quelques minutes.',
      'Nos autres pages pour la ville : [punaises de lit à Champigny-sur-Marne](/punaises-de-lit/champigny-sur-marne), [souris à Champigny-sur-Marne](/souris/champigny-sur-marne) et [fourmis à Champigny-sur-Marne](/fourmis/champigny-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '78 072', texte: 'habitants (population légale Insee), code postal 94500.', source: CHAMPIGNY_INSEE },
    { valeur: '4 îles', texte: 'de la Marne classées réserves naturelles régionales depuis 1999 : la ville est bordée par la Marne des deux côtés.', source: CHAMPIGNY_WIKI },
    { valeur: '37 %', texte: 'de logements sociaux (11 241 logements en 2018) ; 30,9 % des logements sont des maisons individuelles.', source: CHAMPIGNY_WIKI },
    { valeur: '73 ha', texte: 'pour le parc départemental du Tremblay, sur l’ancien champ de courses ; 19 ha pour le parc départemental du Plateau.', source: CHAMPIGNY_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Champigny : la ville quartier par quartier',
    intro: 'Champigny compte **huit conseils de quartier** : Tremblay-Polangis-Plant, Maroc, Centre-Ville-Coteaux, Quatre-Cités-Simonettes, Plateau-VDO, Coeuilly-Village Parisien, les Mordacs et le Bois-l’Abbé. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les bords de Marne : Tremblay, Polangis, le Plant',
        texte: 'Le long de la rivière et autour du **parc du Tremblay**, le surmulot trouve l’eau, les berges et la nourriture laissée par les promeneurs. Les **maisons proches des quais** sont les plus exposées : nous contrôlons les **regards d’eaux pluviales**, les **soupiraux** et les **vides sanitaires**, puis nous rebouchons les passages au ras du sol.',
        photo: { src: '/villes/champigny-sur-marne/pont-de-champigny.jpg', alt: 'Le pont de Champigny au-dessus de la Marne', legende: 'Le pont de Champigny : la Marne borde la ville des deux côtés. Berges et réseaux d’eau sont le domaine du surmulot.', credit: 'Lecheminlu', licence: 'Domaine public', page: W + 'Pont_de_Champigny.jpg' },
      },
      {
        nom: 'Le Maroc et les anciens marécages',
        texte: 'Le nom du quartier viendrait des **marécages** que travaillaient autrefois les **maraîchers**. Sur ces terrains bas et humides, les rongeurs creusent facilement : nous cherchons les **terriers au pied des murs** et des clôtures, et nous vérifions que l’eau des gouttières ne crée pas de zones boueuses où ils s’installent.',
      },
      {
        nom: 'Le Bois-l’Abbé, les Mordacs et les grandes résidences',
        texte: 'Dans les tours et les barres, un rat vu dans un hall vient presque toujours des **caves**, des **parkings** ou du **local à déchets**. Le bon traitement couvre les **parties communes** et les logements touchés, en lien avec le **bailleur** ou le **syndic** : postes sécurisés numérotés, contrôle régulier et rebouchage des gaines.',
        photo: { src: '/villes/champigny-sur-marne/tour-rodin-bois-l-abbe.jpg', alt: 'La tour Rodin et les immeubles du quartier du Bois-l’Abbé à Champigny-sur-Marne', legende: 'La tour Rodin, au Bois-l’Abbé : dans l’habitat collectif, caves, parkings et locaux à déchets relient tous les logements.', credit: 'Siciliathisma', licence: 'CC BY-SA 4.0', page: W + 'Tour_Rodin.png' },
      },
      {
        nom: 'Le Plateau, Coeuilly et les pavillons',
        texte: 'Sur le plateau, autour du **parc départemental du Plateau**, et dans les rues pavillonnaires de **Coeuilly** et du **Village Parisien**, les rats et les souris visent les **abris de jardin**, les **composteurs**, les **poulaillers** et les **garages**. Quand il y a des enfants, des animaux ou un potager, nous privilégions les **pièges sans raticide**.',
      },
      {
        nom: 'Le centre-ville et les Coteaux',
        texte: 'Autour de l’**église Saint-Saturnin**, de la mairie et des rues commerçantes, les **réserves** et les **locaux poubelles** des commerces de bouche attirent rats et souris. Nous intervenons **hors des heures d’ouverture** et remettons une **attestation** pour les contrôles d’hygiène.',
        photo: { src: '/villes/champigny-sur-marne/eglise-saint-saturnin.jpg', alt: 'L’église Saint-Saturnin, au centre-ville de Champigny-sur-Marne', legende: 'L’église Saint-Saturnin, au centre-ville : réserves et locaux poubelles des commerces sont les points à surveiller.', credit: 'Gabriel y Galan', licence: 'CC BY-SA 3.0', page: W + 'Champigny-sur-Marne_(94)_%C3%89glise_Saint-Saturnin.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Champigny-sur-Marne (94500) : notre dératisation, sans surprise',
    etapes: [
      { t: 'Photo et prix avant de venir', x: 'Envoyez une photo des crottes, d’un trou ou d’un sac rongé : nous identifions le rongeur et vous donnons le prix. Devis gratuit, dès 120 € pour un appartement.' },
      { t: 'Recherche des entrées', x: 'Près de la Marne, nous commençons par les regards et le vide sanitaire ; en résidence, par les caves et le local à déchets ; en pavillon, par le jardin et le garage.' },
      { t: 'Traitement adapté', x: 'Postes d’appâtage sécurisés et verrouillés, pièges mécaniques, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et garantie', x: 'Les passages trouvés sont rebouchés, les postes contrôlés. Garantie 1 an. Le détail des [prix d’une dératisation](/tarifs/deratisation) est ici.' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Champigny-sur-Marne (94500) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats sur la berge, au fond du jardin', x: 'Un jardin qui descend vers la Marne reçoit la visite des surmulots. Nous traitons les terriers et protégeons le composteur, puis nous fermons les passages vers la maison. Voir aussi [les rats dans le vide sanitaire](/blog/rat-vide-sanitaire).' },
      { t: 'Un rat dans la cave de la résidence', x: 'Prévenez par écrit le bailleur ou le syndic : les caves et le local à déchets relèvent des parties communes. Le traitement doit couvrir tout le bâtiment.' },
      { t: 'Des bruits dans le plafond ou les cloisons', x: 'Souvent des souris, qui passent par des trous de la taille d’un stylo. Notre page [souris à Champigny-sur-Marne](/souris/champigny-sur-marne) explique comment nous les trouvons sans casser les murs.' },
      { t: 'Un rongeur dans la réserve d’un commerce', x: 'Postes numérotés, registre des passages et attestation : voir notre guide [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
      { t: 'Un rat qui remonte par les toilettes', x: 'Près des réseaux d’égout, cela arrive : nous traitons le point d’entrée et conseillons un clapet anti-retour. Tout est expliqué dans [rat dans les toilettes : que faire](/blog/rat-dans-les-toilettes).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Champigny-sur-Marne',
    paras: [
      'Dans le Val-de-Marne, le **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) consacre son **article 119** à la lutte contre les rongeurs. Il revient aux **propriétaires**, **syndics**, **bailleurs**, **gestionnaires** et **occupants** d’empêcher l’installation des rats dans leurs propriétés. À Champigny comme ailleurs, la dératisation d’un pavillon, d’un immeuble ou d’un commerce est donc à leur charge, pas à celle de la mairie.',
      'Locataire, vous signalez le problème **par écrit** au propriétaire ou au bailleur, avec photos. Pour des rats sur la voie publique, dans un parc ou un bâtiment communal, c’est la **mairie** qu’il faut prévenir.',
      'Nous intervenons aussi dans les villes voisines : [Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses), [Joinville-le-Pont](/deratisation/joinville-le-pont), [Chennevières-sur-Marne](/deratisation/chennevieres-sur-marne), [Villiers-sur-Marne](/deratisation/villiers-sur-marne) et [Bry-sur-Marne](/deratisation/bry-sur-marne).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Champigny-sur-Marne ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison, commerce ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Les rats viennent-ils de la Marne ?', a: 'Le [surmulot](/blog/rat-mode-de-vie) vit volontiers près de l’eau et circule par les berges et les réseaux. Champigny étant bordée par la Marne des deux côtés, les maisons proches des quais sont plus exposées : regards, soupiraux et vide sanitaire sont à contrôler en premier.' },
    { q: 'Qui doit payer la dératisation d’un immeuble à Champigny ?', a: 'Les parties communes (caves, parkings, local à déchets) relèvent du propriétaire ou du syndic. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Je suis locataire au Bois-l’Abbé ou aux Mordacs : que faire ?', a: 'Signalez les rats par écrit à votre bailleur, avec des photos et la date. Il organise le traitement des parties communes. Gardez une copie de votre courrier.' },
    { q: 'Peut-on dératiser sans poison dans un pavillon ?', a: 'Oui : pièges mécaniques, [piège multicapture Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès. Nous le proposons quand il y a des enfants, des animaux ou un potager.' },
    { q: 'Mon poulailler ou mon composteur attire-t-il les rats ?', a: 'Oui, s’ils donnent accès à la nourriture. Stockez les graines dans des bacs fermés, ramassez les restes le soir et [fermez le composteur](/blog/rat-compost) : le traitement tient beaucoup mieux.' },
    { q: 'Traitez-vous les commerces et restaurants de Champigny ?', a: 'Oui, hors des heures d’ouverture, avec postes numérotés, suivi et attestation pour vos contrôles d’hygiène : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    { q: 'Intervenez-vous vite à Champigny-sur-Marne ?', a: 'Oui, 7j/7, souvent le jour même, depuis notre base de Saint-Maurice, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [CHAMPIGNY_INSEE, CHAMPIGNY_WIKI, RSD_94, SPF_LEPTO],
}

// ── Créteil (22/11/2026) ──
const CRETEIL_WIKI: Source = { label: 'Wikipédia, Créteil (quartiers, lac, Marne, espaces verts, transports, commerces)', url: 'https://fr.wikipedia.org/wiki/Cr%C3%A9teil' }
const CRETEIL_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94028, Créteil', url: 'https://geo.api.gouv.fr/communes?code=94028&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['creteil'] = {
  maj: '2026-11-22',
  accroche: 'Lac, bords de Marne, Mont-Mesly, centre commercial et hôpital : à Créteil, chaque quartier a ses rongeurs. Nous trouvons d’où ils viennent avant de traiter.',
  societe: {
    titre: 'Société de dératisation à Créteil (94000) : la préfecture entre lac et Marne',
    paras: [
      'Préfecture du Val-de-Marne, Créteil compte **93 397 habitants** sur **11,42 km²**. Sa géographie explique une bonne partie des appels que nous recevons : un **lac artificiel d’une quarantaine d’hectares** au sud-ouest, des **bords de Marne** aménagés en promenade, et environ **180 hectares d’espaces verts**. L’eau et la végétation attirent le **surmulot**, qui vit près des berges et circule dans les réseaux.',
      'La ville s’est aussi beaucoup construite à partir de **1955**, avec le quartier du **Mont-Mesly**, puis le « Nouveau Créteil » autour de la préfecture. Résultat : beaucoup d’**habitat collectif**, avec ses **caves**, ses **parkings** et ses **locaux à déchets**, à côté du **vieux village** et de ses maisons.',
      'Notre base est à **Saint-Maurice**, juste au nord : nous sommes à Créteil en quelques minutes, 7 jours sur 7. Nous y sommes déjà intervenus, par exemple pour des [punaises cachées dans les lattes d’un sommier](/blog/punaises-de-lit-creteil-sommier-lattes#video), un chantier filmé.',
      'Nos autres pages pour la ville : [souris à Créteil](/souris/creteil), [cafards à Créteil](/cafards/creteil), [punaises de lit à Créteil](/punaises-de-lit/creteil) et [fourmis à Créteil](/fourmis/creteil).',
    ],
  },
  chiffres: [
    { valeur: '93 397', texte: 'habitants (population légale Insee), code postal 94000.', source: CRETEIL_INSEE },
    { valeur: '≈ 40 ha', texte: 'pour le lac de Créteil, plan d’eau artificiel au sud-ouest de la ville.', source: CRETEIL_WIKI },
    { valeur: '180 ha', texte: 'd’espaces verts : île de loisirs, parc Dupeyroux, jardin de la Côte-d’Or, parc de la Brèche.', source: CRETEIL_WIKI },
    { valeur: '25 M', texte: 'de visiteurs par an à Créteil Soleil, centre commercial de 124 100 m² ouvert en 1974.', source: CRETEIL_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Créteil : la ville secteur par secteur',
    intro: 'Créteil est découpée en **vingt quartiers**, des **Bords de Marne** au **Front de Lac**, de l’**Échat** au **Mont-Mesly**. Voici ce que chaque grand secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le lac, le Front de Lac et la Pointe du Lac',
        texte: 'Autour du **lac** et de l’**île de loisirs**, l’eau, les pelouses et les restes de pique-nique attirent les rongeurs. Les résidences du **Front de Lac** et les immeubles proches de la **Pointe du Lac** (terminus de la ligne 8) doivent surveiller leurs **locaux à déchets** et leurs **parkings souterrains**, où un rat trouve abri et nourriture.',
        photo: { src: '/villes/creteil/lac-ile-de-loisirs.jpg', alt: 'Prairie de l’île de loisirs du lac de Créteil', legende: 'La prairie de l’île de loisirs, au bord du lac : eau, pelouses et poubelles de promenade attirent les rongeurs.', credit: 'Sebfun', licence: 'CC BY-SA 3.0', page: W + 'Cr%C3%A9teil_parc_du_lac.jpg' },
      },
      {
        nom: 'Les Bords de Marne et le vieux Créteil',
        texte: 'Le long de la **Marne**, qui a connu de nombreuses crues, les maisons anciennes ont souvent des **caves voûtées**, des **soupiraux** et des **regards** au ras du sol. Le surmulot remonte par là. Nous contrôlons chaque ouverture et rebouchons les passages, en plus du traitement.',
        photo: { src: '/villes/creteil/colombier-vieux-creteil.jpg', alt: 'Le colombier de Créteil', legende: 'Le colombier de Créteil : dans le bâti ancien, caves et soupiraux sont les premières portes d’entrée des rats.', credit: 'Poulpy', licence: 'CC BY-SA 3.0', page: W + 'Colombier,_Cr%C3%A9teil_-_01.jpg' },
      },
      {
        nom: 'Le Mont-Mesly et les grands ensembles',
        texte: 'Construit à partir de 1955 sur la colline du **Mont-Mesly**, point culminant de la ville, ce secteur compte de nombreux immeubles collectifs. Un rat aperçu dans un hall vient presque toujours des **caves**, des **gaines** ou du **local à déchets** : le traitement doit couvrir les **parties communes**, en lien avec le **bailleur** ou le **syndic**.',
        photo: { src: '/villes/creteil/mont-mesly-place-abbaye.jpg', alt: 'La place de l’Abbaye, au Mont-Mesly, à Créteil', legende: 'La place de l’Abbaye, au Mont-Mesly : dans l’habitat collectif, caves et gaines relient tous les logements.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Place_Abbaye_-_Cr%C3%A9teil_(FR94)_-_2021-03-26_-_2.jpg' },
      },
      {
        nom: 'Préfecture, Créteil Soleil et les zones commerciales',
        texte: 'Autour de la **préfecture** et de **Créteil Soleil**, la restauration et les commerces de bouche produisent beaucoup de déchets alimentaires. Pour un professionnel, nous posons des **postes numérotés**, tenons un **registre** et remettons une **attestation** pour les contrôles d’hygiène, avec des passages **hors des heures d’ouverture**.',
      },
      {
        nom: 'L’Échat, l’université et l’hôpital',
        texte: 'Autour du **CHU Henri-Mondor** et de l’**université Paris-Est Créteil**, qui accueille plus de **25 000 étudiants**, les **résidences étudiantes**, les cuisines collectives et les locaux techniques demandent un suivi régulier : un dispositif **sécurisé**, fermé à clé, et un plan de prévention simple pour les équipes.',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Créteil (94000) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et vous donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'La recherche des entrées', x: 'Près du lac et de la Marne, regards et soupiraux ; en résidence, caves, gaines et local à déchets ; en maison, jardin, garage et vide sanitaire.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage sécurisés et verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Le rebouchage et le suivi', x: 'Les passages sont rebouchés, les postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Créteil (94000) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Un rat dans le parking ou le local à déchets', x: 'C’est le signe d’une colonie dans les parties communes. Prévenez le syndic ou le bailleur par écrit : le traitement doit couvrir tout le sous-sol, pas un seul box.' },
      { t: 'Des souris dans la cuisine d’un appartement', x: 'Elles passent par les gaines et les arrivées d’eau. Notre page [souris à Créteil](/souris/creteil) détaille comment nous trouvons leur passage. Pour faire la différence, voir [rat ou souris : comment reconnaître](/blog/rat-ou-souris-comment-reconnaitre).' },
      { t: 'Des terriers dans le jardin d’une maison', x: 'Trous au pied des murs, coulées dans l’herbe : nous traitons les terriers, protégeons le composteur et fermons l’accès au vide sanitaire. Voir aussi [rats dans le vide sanitaire](/blog/rat-vide-sanitaire).' },
      { t: 'Un rongeur dans un restaurant ou un commerce', x: 'Postes numérotés, suivi et attestation : notre guide [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles) explique ce que vérifient les contrôles.' },
      { t: 'Les blattes qui suivent les mêmes gaines', x: 'Dans les grandes résidences, les cafards empruntent les mêmes colonnes que les souris : voir notre page [cafards à Créteil](/cafards/creteil).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Créteil',
    paras: [
      'Dans le Val-de-Marne, le **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) consacre son **article 119** à la lutte contre les rongeurs : il revient aux **propriétaires**, **syndics**, **bailleurs**, **gestionnaires** et **occupants** d’empêcher l’installation des rats dans leurs propriétés. La dératisation d’une maison, d’un immeuble ou d’un commerce de Créteil est donc à leur charge.',
      'Locataire, prévenez votre propriétaire ou votre bailleur **par écrit**, avec des photos. Pour des rats sur la voie publique ou dans un parc, c’est la **mairie de Créteil** qu’il faut alerter.',
      'Nous intervenons aussi tout autour : [Maisons-Alfort](/deratisation/maisons-alfort), [Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses), [Bonneuil-sur-Marne](/deratisation/bonneuil-sur-marne), [Choisy-le-Roi](/deratisation/choisy-le-roi), [Alfortville](/deratisation/alfortville) et [Limeil-Brévannes](/deratisation/limeil-brevannes).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Créteil ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison, commerce ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Y a-t-il plus de rats près du lac de Créteil ?', a: 'Les plans d’eau et les berges sont favorables au surmulot : eau, abri et restes de nourriture. Les résidences proches du lac et de la Marne doivent surveiller leurs locaux à déchets, parkings et regards.' },
    { q: 'Qui paie la dératisation d’une résidence au Mont-Mesly ?', a: 'Les parties communes (caves, parkings, local à déchets) relèvent du bailleur ou du syndic. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Intervenez-vous dans les commerces de Créteil Soleil et du centre ?', a: 'Oui, hors des heures d’ouverture, avec postes numérotés, registre des passages et attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    { q: 'Je suis étudiant en résidence à Créteil : que faire ?', a: 'Signalez les rats ou souris au gestionnaire de la résidence, par écrit et avec photos. Il organise le traitement des parties communes et des logements touchés.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Regardez les crottes : celles du [rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de la souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Peut-on dératiser sans poison à Créteil ?', a: 'Oui : pièges mécaniques, [piège multicapture Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants, des animaux ou un jardin potager.' },
    { q: 'Intervenez-vous vite à Créteil ?', a: 'Oui. Notre base de Saint-Maurice est voisine : nous intervenons 7j/7, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [CRETEIL_INSEE, CRETEIL_WIKI, RSD_94, SPF_LEPTO],
}

// ── Villejuif (22/11/2026) ──
const VILLEJUIF_WIKI: Source = { label: 'Wikipédia, Villejuif (relief, logement, hôpitaux, parcs, transports)', url: 'https://fr.wikipedia.org/wiki/Villejuif' }
const VILLEJUIF_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94076, Villejuif', url: 'https://geo.api.gouv.fr/communes?code=94076&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['villejuif'] = {
  maj: '2026-11-22',
  accroche: 'Sur le plateau de Villejuif, pas de rivière : les rats arrivent par les égouts, les caves des grands ensembles et les jardins. Nous trouvons leur chemin avant de traiter.',
  societe: {
    titre: 'Société de dératisation à Villejuif (94800) : une ville sur le plateau',
    paras: [
      'Villejuif compte **60 183 habitants** sur **5,28 km²**, au nord-ouest du Val-de-Marne. La ville est posée sur le **plateau de Longboyau**, entre les vallées de la Seine et de la Bièvre, et **aucun cours d’eau ne la traverse**. Ici, le rat ne vient donc pas des berges : il remonte par le **réseau d’égouts**, les **regards** et les **canalisations**, puis s’installe là où il trouve à manger.',
      'C’est aussi une ville d’**immeubles** : en 2022, **81,2 % des logements** étaient des appartements, avec de grands ensembles comme les **Lozaits**, **Robert-Lebon** ou **Alexandre-Dumas**. Un rongeur repéré dans un hall vient presque toujours des **sous-sols communs**. À côté, le **Bas-Villejuif**, sur les coteaux, garde des **pavillons** avec jardin, cave et vide sanitaire.',
      'Notre base est à **Saint-Maurice** : nous intervenons à Villejuif 7 jours sur 7. Nos autres pages pour la ville : [punaises de lit à Villejuif](/punaises-de-lit/villejuif), [souris à Villejuif](/souris/villejuif), [fourmis à Villejuif](/fourmis/villejuif) et [puces à Villejuif](/puces/villejuif).',
    ],
  },
  chiffres: [
    { valeur: '60 183', texte: 'habitants (population légale Insee), code postal 94800.', source: VILLEJUIF_INSEE },
    { valeur: '81,2 %', texte: 'des logements sont des appartements (2022) : caves, gaines et locaux à déchets partagés.', source: VILLEJUIF_WIKI },
    { valeur: '120 m', texte: 'd’altitude au parc des Hautes-Bruyères, point le plus haut du Val-de-Marne.', source: VILLEJUIF_WIKI },
    { valeur: '10 %', texte: 'du territoire occupé par trois centres hospitaliers : Paul-Guiraud, Paul-Brousse et Gustave-Roussy.', source: VILLEJUIF_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Villejuif : la ville secteur par secteur',
    intro: 'Du **Haut-Villejuif**, sur le plateau, au **Bas-Villejuif**, sur les coteaux, des grands ensembles aux hôpitaux : voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les grands ensembles : Lozaits, Robert-Lebon, Alexandre-Dumas',
        texte: 'Ces cités de **logements sociaux** concentrent beaucoup de foyers autour des mêmes **caves**, **vide-ordures** et **locaux à poubelles**. Le traitement d’un seul appartement ne sert à rien si la colonie vit au sous-sol : nous travaillons avec le **bailleur** sur l’ensemble des **parties communes**, puis nous rebouchons les passages vers les logements.',
        photo: { src: '/villes/villejuif/coulee-verte-robert-lebon.jpg', alt: 'La coulée verte au pied de la cité Robert-Lebon à Villejuif', legende: 'La coulée verte au niveau de la cité Robert-Lebon : végétation au pied des immeubles et locaux communs à surveiller.', credit: 'besopha', licence: 'CC BY-SA 2.0', page: W + 'Villejuif_coulee_verte_a_Robert-Lebon.jpg' },
      },
      {
        nom: 'Le parc des Hautes-Bruyères et les jardins familiaux',
        texte: 'Le plus grand parc de la ville (plus de **14 hectares**) a été aménagé sur une ancienne **carrière de sablons** et compte **85 parcelles de jardins familiaux**. Potagers, **composteurs** et cabanes de jardin attirent les rongeurs. Pour un jardin, nous privilégions les **pièges** et le **rebouchage**, sans laisser d’appât accessible : voir [rat dans le compost](/blog/rat-compost).',
        photo: { src: '/villes/villejuif/parc-hautes-bruyeres.jpg', alt: 'Le parc départemental des Hautes-Bruyères à Villejuif', legende: 'Le parc départemental des Hautes-Bruyères, point le plus haut du Val-de-Marne.', credit: 'besopha', licence: 'CC BY-SA 2.0', page: W + 'Villejuif_parc_des_Hautes-Bruyeres.jpg' },
      },
      {
        nom: 'Monsivry et les hôpitaux',
        texte: 'Au nord-ouest, le quartier de **Monsivry** accueille les hôpitaux **Paul-Guiraud** et **Paul-Brousse**, et l’institut **Gustave-Roussy** est desservi par la **ligne 14** depuis janvier 2025. Cuisines collectives, internats, laboratoires : ces sites exigent des postes **sécurisés et verrouillés**, un **plan de localisation** et un **registre** des passages, que nous fournissons.',
        photo: { src: '/villes/villejuif/hopital-paul-brousse.jpg', alt: 'Entrée principale de l’hôpital Paul-Brousse à Villejuif', legende: 'L’hôpital Paul-Brousse, ouvert en 1913 : un site hospitalier demande un dispositif sécurisé et tracé.', credit: 'besopha', licence: 'CC BY-SA 2.0', page: W + 'Hopital_Paul-Brousse_Villejuif.jpg' },
      },
      {
        nom: 'La RD7, Louis-Aragon et les commerces',
        texte: 'Le long de la **RD7** (ancienne RN7), autour des stations **Louis-Aragon** (métro 7 et tramway T7) et **Paul-Vaillant-Couturier**, restaurants et commerces de bouche produisent des déchets toute la journée. Nous intervenons **hors des heures d’ouverture**, avec postes numérotés et **attestation** pour les contrôles d’hygiène.',
        photo: { src: '/villes/villejuif/rd7-louis-aragon.jpg', alt: 'La RD7 vue depuis la station Louis-Aragon à Villejuif', legende: 'La RD7 vue depuis la station Louis-Aragon : un axe de commerces et de restaurants.', credit: 'besopha', licence: 'CC BY-SA 2.0', page: W + 'Villejuif_RD7_Aragon.jpg' },
      },
      {
        nom: 'Le Bas-Villejuif et les pavillons',
        texte: 'Sur les **coteaux**, à l’est et à l’ouest, les maisons ont souvent un **sous-sol**, une **cave** ou un **vide sanitaire**. Un bruit de grattement dans un plafond ou une cloison, et c’est souvent un rat qui circule dans le bâti : voir [rat dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Villejuif (94800) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le chemin des rongeurs', x: 'Regards, siphons et canalisations, caves et vide-ordures en immeuble, vide sanitaire et jardin en pavillon : nous trouvons par où ils passent.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Villejuif (94800) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Un rat qui sort des toilettes', x: 'Sur une commune sans rivière, l’égout est la première voie d’entrée. Un rat peut remonter par la cuvette : nous traitons la colonie et vous conseillons sur la pose d’un **clapet anti-rongeurs** par un plombier. Voir [rat dans les toilettes](/blog/rat-dans-les-toilettes).' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines techniques et le pourtour des tuyaux. Notre page [souris à Villejuif](/souris/villejuif) explique comment nous trouvons leur passage, et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des rats dans la cave ou le local à poubelles', x: 'Le signe d’une colonie dans les parties communes. Prévenez le bailleur ou le syndic par écrit : le traitement doit couvrir tout le sous-sol.' },
      { t: 'Des terriers dans un jardin ou un potager', x: 'Trous au pied des murs, coulées dans l’herbe, composteur visité : pièges, protection du compost et fermeture du vide sanitaire. Pour faire la différence, voir [rat ou souris : comment reconnaître](/blog/rat-ou-souris-comment-reconnaitre).' },
      { t: 'Un rongeur dans une cuisine professionnelle', x: 'Restaurant, cantine ou internat : postes numérotés, registre et attestation. Voir notre guide [plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles), et notre page [cafards et blattes](/services/cafards-blattes), qui suivent souvent les mêmes gaines.' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à Villejuif',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Avec près d’un tiers de **logements sociaux** à Villejuif, c’est souvent le **bailleur** qui organise et paie la dératisation des parties communes.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique ou dans un square, alertez la **mairie de Villejuif**.',
      'Nous intervenons aussi tout autour : [Le Kremlin-Bicêtre](/deratisation/le-kremlin-bicetre), [Vitry-sur-Seine](/deratisation/vitry-sur-seine), [Cachan](/deratisation/cachan), [L’Haÿ-les-Roses](/deratisation/l-hay-les-roses), [Chevilly-Larue](/deratisation/chevilly-larue), [Arcueil](/deratisation/arcueil) et [Gentilly](/deratisation/gentilly).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Villejuif ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon, commerce ou résidence : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Pourquoi des rats à Villejuif alors qu’il n’y a pas de rivière ?', a: 'Le rat d’égout (surmulot) vit dans le réseau d’assainissement. Il remonte par les regards, les canalisations et parfois les toilettes, puis s’installe près de la nourriture : poubelles, caves, composteurs.' },
    { q: 'J’habite une cité HLM : qui paie la dératisation ?', a: 'Les parties communes (caves, vide-ordures, local à poubelles) relèvent du bailleur. Signalez-lui le problème par écrit avec photos.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs, par un plombier, pour éviter que cela recommence.' },
    { q: 'Intervenez-vous dans les hôpitaux et établissements de santé ?', a: 'Oui, avec des postes sécurisés et verrouillés, un plan de localisation, un registre des passages et une attestation, en accord avec les services techniques.' },
    { q: 'Rats dans mon jardin familial : peut-on éviter le poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique), protection du composteur et rebouchage des terriers. C’est la solution que nous recommandons près d’un potager.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Villejuif ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [VILLEJUIF_INSEE, VILLEJUIF_WIKI, RSD_94, SPF_LEPTO],
}

// ── Choisy-le-Roi (22/11/2026) ──
const CHOISY_WIKI: Source = { label: 'Wikipédia, Choisy-le-Roi (Seine, tours de la dalle, logement, transports, parcs)', url: 'https://fr.wikipedia.org/wiki/Choisy-le-Roi' }
const CHOISY_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94022, Choisy-le-Roi', url: 'https://geo.api.gouv.fr/communes?code=94022&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['choisy-le-roi'] = {
  maj: '2026-11-22',
  accroche: 'Une ville coupée en deux par la Seine, des tours de 80 mètres sur la dalle, des pavillons et des quais : à Choisy-le-Roi, nous adaptons la dératisation à chaque rive.',
  societe: {
    titre: 'Société de dératisation à Choisy-le-Roi (94600) : une ville sur les deux rives',
    paras: [
      'Choisy-le-Roi compte **45 946 habitants** sur **5,42 km²**. C’est, avec Paris, **la seule commune de la petite couronne qui s’étend des deux côtés de la Seine**. Le fleuve, ses **quais** et ses **berges** offrent au **surmulot** de l’eau et des abris, et le réseau d’égouts relie les deux rives.',
      'La ville a aussi un centre très vertical : sur la « **dalle** », trois tours de **88, 81 et 68 mètres**, et **huit autres immeubles de plus de 50 mètres**. Dans un immeuble de grande hauteur, un rongeur circule par les **gaines techniques**, les **vide-ordures** et les **colonnes** : il faut traiter à la source, au sous-sol, pas seulement à l’étage où on le voit.',
      'Notre base est à **Saint-Maurice**, de l’autre côté de Créteil : nous intervenons à Choisy-le-Roi 7 jours sur 7. Nos autres pages pour la ville : [souris à Choisy-le-Roi](/souris/choisy-le-roi) et [punaises de lit à Choisy-le-Roi](/punaises-de-lit/choisy-le-roi).',
    ],
  },
  chiffres: [
    { valeur: '45 946', texte: 'habitants (population légale Insee), code postal 94600.', source: CHOISY_INSEE },
    { valeur: '2 rives', texte: 'la seule commune de la petite couronne, avec Paris, à s’étendre de part et d’autre de la Seine.', source: CHOISY_WIKI },
    { valeur: '88 m', texte: 'pour la tour de l’Église, la plus haute des trois tours de la dalle ; huit autres immeubles dépassent 50 m.', source: CHOISY_WIKI },
    { valeur: '4', texte: 'stations du tramway T9 sur la commune depuis avril 2021, en plus de la gare du RER C.', source: CHOISY_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Choisy-le-Roi : la ville secteur par secteur',
    intro: 'Des **quais de Seine** au **quartier des Gondoles**, de la **dalle** et ses tours au quartier **Barbusse**, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les quais de Seine et les Gondoles',
        texte: 'Le long du **quai des Gondoles** et du parc des Gondoles, la Seine, la végétation des berges et les poubelles de promenade attirent les rats. Les maisons et résidences proches doivent surveiller leurs **soupiraux**, **regards** et **caves**, premières portes d’entrée depuis le fleuve.',
        photo: { src: '/villes/choisy-le-roi/quai-des-gondoles.jpg', alt: 'Le quai des Gondoles au bord de la Seine à Choisy-le-Roi', legende: 'Le quai des Gondoles : berges végétalisées et eau toute proche, un milieu favorable au surmulot.', credit: '1quidam', licence: 'CC BY-SA 3.0', page: W + 'Quai_des_Gondoles_de_Choisy-le-Roi.JPG' },
      },
      {
        nom: 'La dalle, la gare et le centre',
        texte: 'Autour de la **gare du RER C** et de la dalle, commerces, restauration rapide et immeubles de grande hauteur se partagent les mêmes **sous-sols**, **parkings** et **locaux à déchets**. Nous posons des postes numérotés au sous-sol, contrôlons les **vide-ordures** et remettons une **attestation** aux commerçants et aux syndics.',
        photo: { src: '/villes/choisy-le-roi/gare-rer-c.jpg', alt: 'La gare RER C de Choisy-le-Roi', legende: 'La gare de Choisy-le-Roi (RER C), au cœur du centre : commerces et immeubles autour des mêmes sous-sols.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Gare_Choisy_Roi_1.jpg' },
      },
      {
        nom: 'Le quartier Barbusse et les résidences',
        texte: 'Le quartier **Barbusse**, quartier prioritaire de la politique de la ville, compte de nombreux immeubles collectifs. Le traitement doit couvrir les **parties communes** : caves, local à poubelles, espaces verts au pied des bâtiments. Nous travaillons avec le **bailleur** pour que la dératisation tienne dans le temps.',
        photo: { src: '/villes/choisy-le-roi/square-salvador-allende-barbusse.jpg', alt: 'Le square Salvador-Allende dans le quartier Barbusse à Choisy-le-Roi', legende: 'Le square Salvador-Allende, quartier Barbusse : massifs et pieds d’immeubles sont des zones à surveiller.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Square_Salvador_Allende_-_Choisy-le-Roi_(FR94)_-_2022-04-07_-_1.jpg' },
      },
      {
        nom: 'Les pavillons et le parc interdépartemental des sports',
        texte: 'Vers Thiais et Orly, les zones pavillonnaires ont des **jardins**, des **abris** et des **vide sanitaires**. Près du **parc interdépartemental des sports**, des parcs de la Mairie et Maurice-Thorez, les rongeurs trouvent couvert et nourriture. Pour un jardin, nous privilégions les **pièges** et le **rebouchage** : voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Choisy-le-Roi (94600) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le point d’entrée', x: 'Près de la Seine, regards et soupiraux ; dans les tours, sous-sols, gaines et vide-ordures ; en pavillon, jardin, garage et vide sanitaire.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Choisy-le-Roi (94600) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Un rat dans une tour, à un étage élevé', x: 'Il n’est pas arrivé par la fenêtre : il monte par les **gaines** et les **vide-ordures**. Nous traitons le sous-sol et le local à déchets, puis rebouchons les passages autour des colonnes.' },
      { t: 'Des rats près des quais et des berges', x: 'Maison ou résidence proche de la Seine : contrôle des soupiraux et des regards, traitement des terriers, conseils sur les poubelles. Voir [le mode de vie du rat](/blog/rat-mode-de-vie).' },
      { t: 'Des souris dans la cuisine', x: 'Elles passent par le pourtour des tuyaux et les gaines. Notre page [souris à Choisy-le-Roi](/souris/choisy-le-roi) détaille notre méthode, et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Un rongeur dans un commerce du centre', x: 'Restauration rapide, boulangerie, supérette : postes numérotés, registre, attestation. Voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles) et notre page [cafards et blattes](/services/cafards-blattes).' },
      { t: 'Des rats sous la terrasse d’un pavillon', x: 'Terriers sous une dalle ou un abri de jardin : pièges, traitement des galeries et fermeture des accès. Pour faire la différence, voir [rat ou souris : comment reconnaître](/blog/rat-ou-souris-comment-reconnaitre).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Choisy-le-Roi',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Dans une tour ou une copropriété de Choisy-le-Roi, la dératisation des parties communes est donc organisée par le **syndic** ou le **bailleur**.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur les quais, dans un parc ou sur la voie publique, alertez la **mairie de Choisy-le-Roi**.',
      'Nous intervenons aussi tout autour : [Orly](/deratisation/orly), [Thiais](/deratisation/thiais), [Vitry-sur-Seine](/deratisation/vitry-sur-seine), [Créteil](/deratisation/creteil), [Alfortville](/deratisation/alfortville), [Valenton](/deratisation/valenton) et [Villeneuve-Saint-Georges](/deratisation/villeneuve-saint-georges).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Choisy-le-Roi ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon, commerce ou immeuble : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Comment un rat peut-il arriver dans un appartement en hauteur ?', a: 'Par les gaines techniques, les vide-ordures et les colonnes d’évacuation (voir aussi [rats dans les combles](/blog/rats-dans-les-combles)). Le traitement se fait au sous-sol et dans le local à déchets, puis les passages sont rebouchés.' },
    { q: 'La Seine attire-t-elle les rats à Choisy-le-Roi ?', a: 'Les berges et l’eau sont favorables au surmulot (voir [le mode de vie du rat](/blog/rat-mode-de-vie)). Les logements proches des quais doivent surveiller soupiraux, regards et caves, et garder leurs poubelles fermées.' },
    { q: 'Qui paie la dératisation d’une tour ou d’une résidence ?', a: 'Les parties communes relèvent du syndic ou du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Intervenez-vous dans les commerces du centre-ville ?', a: 'Oui, hors des heures d’ouverture, avec postes numérotés, registre des passages et attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    { q: 'Peut-on dératiser sans poison dans un jardin ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, si vous avez des enfants, des animaux ou un potager.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Choisy-le-Roi ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [CHOISY_INSEE, CHOISY_WIKI, RSD_94, SPF_LEPTO],
}

// ── Maisons-Alfort (22/11/2026) ──
const MA_WIKI: Source = { label: 'Wikipédia, Maisons-Alfort (quartiers, Marne, crue de 1910, école vétérinaire, transports)', url: 'https://fr.wikipedia.org/wiki/Maisons-Alfort' }
const MA_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94046, Maisons-Alfort', url: 'https://geo.api.gouv.fr/communes?code=94046&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['maisons-alfort'] = {
  maj: '2026-11-22',
  accroche: 'Nous avons dératisé un logement envahi à Maisons-Alfort, et nous l’avons filmé. Bords de Marne, pavillons de Charentonneau, immeubles du centre : nous connaissons le terrain.',
  societe: {
    titre: 'Société de dératisation à Maisons-Alfort (94700) : un chantier que nous avons filmé',
    paras: [
      'À Maisons-Alfort, nous ne parlons pas en théorie : nous y avons mené une **dératisation dans un logement touché par le syndrome de Diogène**, avec ramassage des rats en tenue de protection, pose de postes et suivi. Le chantier est en vidéo : [voir l’intervention à Maisons-Alfort](/blog/deratisation-logement-syndrome-diogene#video). Les trous laissés par les rats dans les cloisons, les postes deux jours après : tout y est.',
      'La ville compte **56 799 habitants** sur **5,35 km²**. Elle est bordée au nord par la **Marne** et à l’ouest par la voie ferrée qui la sépare d’Alfortville. L’ancienne **RN19** la coupe en deux : à l’est, des **quartiers pavillonnaires** et les **bords de Marne** ; à l’ouest, le centre, l’**École vétérinaire**, le **Fort de Charenton** et la mairie.',
      'Notre base de **Saint-Maurice** est juste de l’autre côté de la Marne : nous sommes à Maisons-Alfort en quelques minutes, 7 jours sur 7. Nos autres pages pour la ville : [souris à Maisons-Alfort](/souris/maisons-alfort), [cafards à Maisons-Alfort](/cafards/maisons-alfort) et [punaises de lit à Maisons-Alfort](/punaises-de-lit/maisons-alfort).',
    ],
  },
  chiffres: [
    { valeur: '56 799', texte: 'habitants (population légale Insee), code postal 94700.', source: MA_INSEE },
    { valeur: '1910', texte: 'année de la grande crue : une partie de Maisons-Alfort, le long de la voie ferrée, fut inondée.', source: MA_WIKI },
    { valeur: '12 ha', texte: 'pour l’École nationale vétérinaire d’Alfort, fondée en 1765, au cœur du quartier d’Alfort.', source: MA_WIKI },
    { valeur: '886', texte: 'cas de leptospirose en France en 2024, maladie transmise surtout par l’urine des rats.', source: SPF_LEPTO },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Maisons-Alfort : la ville quartier par quartier',
    intro: 'Maisons-Alfort se partage entre **Charentonneau**, **les Planètes**, **les Juilliottes**, **Hector-Berlioz**, **Liberté-Vert-de-Maisons**, **le centre** et **Alfort**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Charentonneau, les Planètes et les bords de Marne',
        texte: 'Au nord-est, entre la Marne et Créteil, ces quartiers résidentiels sont faits de **pavillons** avec jardin, souvent construits sur d’anciens domaines lotis. L’eau toute proche, l’**île de Charentonneau** et la végétation des berges favorisent le **surmulot**. Terriers au pied des murs, rats dans le **garage** ou le **vide sanitaire** : nous traitons et rebouchons les accès.',
        photo: { src: '/villes/maisons-alfort/moulin-brule-ile-charentonneau.jpg', alt: 'Le parc du Moulin Brûlé sur l’île de Charentonneau à Maisons-Alfort', legende: 'Le parc du Moulin Brûlé, sur l’île de Charentonneau : la Marne et la végétation des berges sont à deux pas des pavillons.', credit: 'thesupermat', licence: 'CC BY-SA 3.0', page: W + 'Maisons-Alfort_France_Le_parc_du_Moulin_Br%C3%BBl%C3%A9_sur_l%27Ile_de_Charentonneau.jpg' },
      },
      {
        nom: 'Les Juilliottes et Hector-Berlioz',
        texte: 'Aux **Juilliottes**, les anciennes **champignonnières** et **carrières** ont été comblées au début des années 1970 pour construire logements, bureaux et un petit centre commercial. Dans ces ensembles, les rongeurs empruntent les **parkings souterrains**, les **gaines** et les **locaux à déchets** : le traitement se fait avec le **syndic** sur les parties communes.',
        photo: { src: '/villes/maisons-alfort/orangerie-charentonneau.jpg', alt: 'Vestiges de l’orangerie du château de Charentonneau devant un immeuble à Maisons-Alfort', legende: 'Les vestiges de l’orangerie de Charentonneau, au pied des immeubles : à Maisons-Alfort, pavillons et collectifs se côtoient.', credit: 'Thesupermat', licence: 'CC BY-SA 3.0', page: W + 'Ch%C3%A2teau_de_Charentonneau_-_Vestiges_de_l%27orangeraie.JPG' },
      },
      {
        nom: 'Le centre, Alfort et l’École vétérinaire',
        texte: 'Le **Vieux Maisons**, ancien quartier industriel, et **Alfort**, autour de l’**École vétérinaire** et de la station de **métro 8**, concentrent commerces, restaurants et immeubles anciens. **Caves** reliées entre elles, **cours intérieures**, **local à poubelles** : un rat trouvé dans un commerce vient souvent des sous-sols voisins.',
      },
      {
        nom: 'Liberté-Vert-de-Maisons et la voie ferrée',
        texte: 'À l’ouest, ce quartier d’anciens **maraîchers**, loti après la Première Guerre mondiale, longe la **voie ferrée** (RER D) et le **parc** créé en 2005 sur une ancienne imprimerie. Talus, friches et jardins offrent des abris : nous contrôlons les clôtures, les **abris de jardin** et les **regards**.',
        photo: { src: '/villes/maisons-alfort/rer-metro-pont-marne.jpg', alt: 'Les ponts du RER D et de la ligne 8 au-dessus de la Marne à Maisons-Alfort', legende: 'Le RER D et la ligne 8 enjambent la Marne : rivière, talus et voies ferrées forment des corridors pour les rongeurs.', credit: 'R-0-m-a-ii-n', licence: 'CC BY-SA 3.0', page: W + 'RER-M%C3%A9tro-Maisons-Alfort.png' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Maisons-Alfort (94700) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic sur place', x: 'Bords de Marne : regards, soupiraux, terriers. Immeubles : caves, parkings, gaines. Logement encombré : évaluation de l’ampleur, comme sur [notre chantier Diogène](/blog/deratisation-logement-syndrome-diogene#video).' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Maisons-Alfort (94700) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Un logement encombré envahi par les rats', x: 'C’est le chantier que nous avons filmé à Maisons-Alfort : ramassage en tenue de protection, postes sécurisés, suivi, puis rebouchage des trous dans les cloisons. Nous travaillons avec discrétion, en lien avec la famille, le bailleur ou le tuteur.' },
      { t: 'Des rats dans le jardin d’un pavillon près de la Marne', x: 'Terriers, coulées, composteur visité : pièges, traitement des galeries, protection du compost. Voir [rat dans le compost](/blog/rat-compost) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).' },
      { t: 'Des bruits dans les cloisons ou les combles', x: 'Un rat peut circuler dans le bâti ancien : voir [rat dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons) et [rats dans les combles](/blog/rats-dans-les-combles). Nous trouvons le point d’entrée avant de traiter.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux. Voir notre page [souris à Maisons-Alfort](/souris/maisons-alfort) et [rat ou souris : comment reconnaître](/blog/rat-ou-souris-comment-reconnaitre).' },
      { t: 'Un rongeur dans un commerce du centre', x: 'Postes numérotés, registre, attestation pour les contrôles : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Maisons-Alfort',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Un pavillon se traite à la charge de son propriétaire ; les parties communes d’un immeuble, à celle de la copropriété ou du bailleur.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique, en bord de Marne ou dans un square, alertez la **mairie de Maisons-Alfort**. Pour un logement insalubre ou très encombré, la mairie ou l’Agence régionale de santé peuvent aussi être saisies.',
      'Nous intervenons aussi tout autour : [Alfortville](/deratisation/alfortville), [Créteil](/deratisation/creteil), [Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses), [Charenton-le-Pont](/deratisation/charenton-le-pont), [Saint-Maurice](/deratisation/saint-maurice) et [Vitry-sur-Seine](/deratisation/vitry-sur-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Maisons-Alfort ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon, commerce, immeuble ou logement encombré : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Avez-vous déjà dératisé à Maisons-Alfort ?', a: 'Oui. Nous y avons notamment traité un logement touché par le syndrome de Diogène et envahi par les rats. [L’intervention est filmée](/blog/deratisation-logement-syndrome-diogene#video) et visible sur notre blog.' },
    { q: 'Les bords de Marne attirent-ils les rats ?', a: 'L’eau et la végétation des berges sont favorables au surmulot. Les pavillons de Charentonneau et des Planètes doivent surveiller terriers, regards, garages et vide sanitaires.' },
    { q: 'Que faire face à un logement encombré envahi par les rats ?', a: 'Ne pas déblayer seul : les rats et leurs déjections présentent un risque sanitaire, dont la [leptospirose](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026). Nous intervenons en tenue de protection, avec dératisation, ramassage et suivi, en lien avec la famille ou le bailleur.' },
    { q: 'Qui paie la dératisation d’une copropriété ?', a: 'Les parties communes relèvent du syndic. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Peut-on dératiser sans poison dans un jardin ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, si vous avez des enfants, des animaux ou un potager.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Maisons-Alfort ?', a: 'Oui : notre base de Saint-Maurice est voisine. Nous intervenons 7j/7, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [MA_INSEE, MA_WIKI, RSD_94, SPF_LEPTO],
}

// ── Saint-Maur-des-Fossés (23/11/2026) ──
const SM_WIKI: Source = { label: 'Wikipédia, Saint-Maur-des-Fossés (boucle de la Marne, quartiers, crues, logement, transports)', url: 'https://fr.wikipedia.org/wiki/Saint-Maur-des-Foss%C3%A9s' }
const SM_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94068, Saint-Maur-des-Fossés', url: 'https://geo.api.gouv.fr/communes?code=94068&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['saint-maur-des-fosses'] = {
  maj: '2026-11-23',
  accroche: 'Une presqu’île entourée par la Marne, un tiers de maisons avec jardin, des caves inondées en 1910 : à Saint-Maur et à La Varenne, les rats viennent de la rivière. Nous les arrêtons à l’entrée.',
  societe: {
    titre: 'Société de dératisation à Saint-Maur-des-Fossés (94100) : une presqu’île dans la boucle de la Marne',
    paras: [
      'Saint-Maur-des-Fossés compte **76 572 habitants** sur **11,26 km²**, avec deux codes postaux : **94100** pour Saint-Maur et **94210** pour **La Varenne-Saint-Hilaire**. La ville est une **presqu’île** entourée par la **dernière boucle de la Marne** : presque partout, la rivière n’est jamais loin. Or le **surmulot**, le rat d’égout, vit près de l’eau, nage très bien et remonte des berges vers les **jardins**, les **caves** et les **réseaux**.',
      'C’est aussi une ville de **maisons** : en 2021, **33,7 % des logements** étaient des maisons individuelles, une part élevée pour la petite couronne. Jardins, abris, composteurs, poulaillers, vide sanitaires : pour une société de dératisation, Saint-Maur, c’est d’abord le traitement d’un **pavillon** et de son terrain.',
      'Nous connaissons la ville : nous y avons traité des [souris dans un logement loué sur Airbnb](/blog/souris-airbnb-saint-maur-des-fosses), après des remarques de voyageurs. Notre base de **Saint-Maurice** est voisine : nous sommes à Saint-Maur en quelques minutes, 7 jours sur 7. Nos autres pages pour la ville : [souris à Saint-Maur-des-Fossés](/souris/saint-maur-des-fosses), [cafards à Saint-Maur-des-Fossés](/cafards/saint-maur-des-fosses) et [punaises de lit à Saint-Maur-des-Fossés](/punaises-de-lit/saint-maur-des-fosses).',
    ],
  },
  chiffres: [
    { valeur: '76 572', texte: 'habitants (population légale Insee), codes postaux 94100 et 94210 (La Varenne).', source: SM_INSEE },
    { valeur: '33,7 %', texte: 'des logements sont des maisons individuelles (2021) : jardins, caves et vide sanitaires à protéger.', source: SM_WIKI },
    { valeur: '+ 2 m', texte: 'd’eau dans les rues lors de la crue de 1910, la plus forte que la ville ait connue.', source: SM_WIKI },
    { valeur: '8', texte: 'quartiers, ou « villages », de la presqu’île : du Vieux Saint-Maur à La Varenne.', source: SM_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Saint-Maur-des-Fossés : la presqu’île quartier par quartier',
    intro: 'Saint-Maur se partage en **huit quartiers** : **le Vieux Saint-Maur**, **Saint-Maur-Créteil**, **le Parc**, **Adamville**, **Champignol**, **La Varenne**, **les Mûriers** et **La Pie**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les bords de Marne et le chemin de halage',
        texte: 'Tout autour de la presqu’île, les maisons qui donnent sur la **Marne** et le **chemin de halage** sont les plus exposées. Le rat remonte des berges par les **jardins**, les **regards** et les **soupiraux**, surtout quand l’eau monte. Nous contrôlons chaque ouverture, traitons les **terriers** et posons des grilles là où il le faut.',
        photo: { src: '/villes/saint-maur-des-fosses/pont-de-saint-maur.jpg', alt: 'Le pont de Saint-Maur au-dessus de la Marne', legende: 'Le pont de Saint-Maur, vu du côté de Joinville : berges boisées et eau, l’habitat préféré du surmulot.', credit: 'Lecheminlu', licence: 'FAL', page: W + 'Pont_St-Maur.jpg' },
      },
      {
        nom: 'La Varenne-Saint-Hilaire et les Mûriers (94210)',
        texte: 'À l’est de la boucle, **La Varenne** et **les Mûriers** sont des quartiers de grandes **maisons avec jardin**, près de la **place du Marché** et de la gare RER. Composteurs, abris de jardin, potagers, piscines et leurs locaux techniques : nous privilégions les **pièges** et le **rebouchage**, avec des postes **verrouillés** si besoin. Voir [rat dans le compost](/blog/rat-compost).',
      },
      {
        nom: 'Saint-Maur-Créteil, la Pie et le barrage',
        texte: 'Au sud, face à Créteil, le quartier **Saint-Maur-Créteil** compte davantage d’**immeubles**, dont le quartier prioritaire « **Rives de la Marne** », et la Marne y est aménagée avec le **barrage** et sa passerelle. Caves, parkings et locaux à déchets d’immeubles proches de l’eau : le traitement se fait avec le **syndic** ou le **bailleur**.',
        photo: { src: '/villes/saint-maur-des-fosses/marne-passerelle-barrage.jpg', alt: 'La Marne et la passerelle du barrage de Créteil, face à Saint-Maur', legende: 'La Marne et la passerelle du barrage de Créteil : immeubles et berges aménagées au sud de la presqu’île.', credit: 'Akiry', licence: 'CC BY-SA 4.0', page: W + 'Barrage_de_cr%C3%A9teil_-_mars_2015_(4).jpg' },
      },
      {
        nom: 'Adamville, le Parc et le Vieux Saint-Maur',
        texte: 'Autour de la **place d’Adamville**, de la mairie et du cinéma **Le Lido**, comme près de l’**abbaye** du Vieux Saint-Maur et de la gare du **Parc de Saint-Maur**, commerces, restaurants et maisons anciennes partagent **caves**, **cours** et **réseaux**. Un rongeur repéré dans une boutique vient souvent d’un sous-sol voisin.',
        photo: { src: '/villes/saint-maur-des-fosses/adamville-cinema-lido.jpg', alt: 'Le cinéma Le Lido, place d’Adamville, à Saint-Maur-des-Fossés', legende: 'Le cinéma Le Lido, à Adamville : un quartier de commerces et de restaurants où nous intervenons hors des heures d’ouverture.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Cin%C3%A9ma_Lido_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-23_-_2.jpg' },
      },
      {
        nom: 'Champignol et les abords du RER A',
        texte: 'Vers Champigny, **Champignol** s’organise autour de la gare **Saint-Maur-Champigny** du RER A. Maisons, petits immeubles et **talus ferroviaires** : nous vérifions les **vide sanitaires**, les clôtures et les **regards**, chemins habituels des rats entre les voies et les jardins.',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Saint-Maur-des-Fossés (94100) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes, des terriers ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le tour du terrain', x: 'Bords de Marne : berges, regards, soupiraux. Pavillon : jardin, abri, composteur, garage, vide sanitaire. Immeuble : caves, parkings et local à déchets.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide, près des enfants, des chiens et des potagers.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Saint-Maur-des-Fossés et La Varenne (94210) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des terriers dans le jardin, près de la Marne', x: 'Trous au pied des murs, sous la terrasse ou l’abri, coulées dans la pelouse : nous traitons les galeries et fermons les accès. Voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats), qui explique pourquoi il ne faut pas attendre.' },
      { t: 'Des rats dans le vide sanitaire ou le garage', x: 'Bruits sous le plancher, isolant arraché, odeur : voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire). Nous traitons, puis posons des grilles sur les aérations.' },
      { t: 'Des souris dans une location ou un appartement', x: 'Comme dans [le logement Airbnb que nous avons traité à Saint-Maur](/blog/souris-airbnb-saint-maur-des-fosses) : pièges adaptés à un logement occupé, rebouchage, résultat rapide. Voir aussi [souris à Saint-Maur-des-Fossés](/souris/saint-maur-des-fosses).' },
      { t: 'Les rats attirés par le poulailler, les oiseaux ou le compost', x: 'Graines au sol, mangeoires, compost ouvert : voir [nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats) et [rat dans le compost](/blog/rat-compost).' },
      { t: 'Un rongeur dans un commerce d’Adamville ou de La Varenne', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Saint-Maur-des-Fossés',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. À Saint-Maur, où les maisons sont nombreuses, c’est donc le plus souvent le **propriétaire du pavillon** qui fait appel à une entreprise de dératisation ; pour un immeuble, le **syndic**.',
      'Locataire, prévenez votre propriétaire **par écrit**, avec photos. Pour des rats sur la voie publique, en bord de Marne ou dans un square, alertez la **mairie de Saint-Maur-des-Fossés**. Les rats ne connaissent pas les clôtures : prévenir vos voisins aide à traiter le secteur.',
      'Nous intervenons aussi tout autour : [Joinville-le-Pont](/deratisation/joinville-le-pont), [Saint-Maurice](/deratisation/saint-maurice), [Maisons-Alfort](/deratisation/maisons-alfort), [Créteil](/deratisation/creteil), [Bonneuil-sur-Marne](/deratisation/bonneuil-sur-marne), [Sucy-en-Brie](/deratisation/sucy-en-brie), [Chennevières-sur-Marne](/deratisation/chennevieres-sur-marne) et [Champigny-sur-Marne](/deratisation/champigny-sur-marne).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Saint-Maur-des-Fossés ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon avec jardin, commerce ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Intervenez-vous aussi à La Varenne-Saint-Hilaire (94210) ?', a: 'Oui, La Varenne fait partie de Saint-Maur-des-Fossés : même équipe, mêmes prix, mêmes délais, 7j/7.' },
    { q: 'Pourquoi tant de rats près de la Marne ?', a: 'Le surmulot vit près de l’eau, nage très bien et se déplace le long des berges. Les maisons au bord de la Marne doivent surveiller jardins, regards et soupiraux (voir [le mode de vie du rat](/blog/rat-mode-de-vie)).' },
    { q: 'J’ai des trous dans ma pelouse : rats ou taupes ?', a: 'Un terrier de rat est un trou net, souvent au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo, nous vous répondons gratuitement.' },
    { q: 'Mon compost ou mon poulailler attire-t-il les rats ?', a: 'Oui, s’ils donnent accès à la nourriture. Fermez le composteur, ramassez les graines le soir et rangez-les en bacs fermés (voir [rat dans le compost](/blog/rat-compost)).' },
    { q: 'Peut-on dératiser sans poison dans un jardin avec chien ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès. S’il faut un appât, il est placé dans des postes verrouillés.' },
    { q: 'Qui paie la dératisation d’une copropriété ?', a: 'Les parties communes relèvent du syndic. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Intervenez-vous vite à Saint-Maur-des-Fossés ?', a: 'Oui : notre base de Saint-Maurice est voisine. Nous intervenons 7j/7, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [SM_INSEE, SM_WIKI, RSD_94, SPF_LEPTO],
}

// ── Vincennes (23/11/2026) ──
const VINCENNES_WIKI: Source = { label: 'Wikipédia, Vincennes (quartiers, logement, métro, RER A et jardins couverts)', url: 'https://fr.wikipedia.org/wiki/Vincennes' }
const VINCENNES_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94080, Vincennes', url: 'https://geo.api.gouv.fr/communes?code=94080&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['vincennes'] = {
  maj: '2026-11-23',
  accroche: 'À Vincennes, on vit en immeuble, serrés, à deux pas du bois. Les rats et les souris passent de cave en cave : nous traitons l’immeuble, pas seulement votre appartement.',
  societe: {
    titre: 'Société de dératisation à Vincennes (94300) : 25 000 habitants au km²',
    paras: [
      'Vincennes compte **48 193 habitants** sur seulement **1,90 km²**, soit plus de **25 000 habitants au km²** : c’est une ville d’**immeubles** collés les uns aux autres, avec **93,7 % d’appartements** selon le dernier détail publié. Pour un rongeur, c’est un réseau continu de **caves**, de **cours**, de **gaines** et de **locaux à poubelles**. Une souris dans votre cuisine vient rarement de chez vous seulement.',
      'Au sud, la ville touche le **bois de Vincennes** et son **château** ; au centre, la **ligne 1** du métro et le **RER A**, dont les voies ont été couvertes entre 2004 et 2006 pour créer trois jardins. Bois, talus, jardins et commerces de bouche : les rongeurs trouvent ici à la fois abri et nourriture.',
      'Nous connaissons Vincennes : nous y avons traité un logement contre les punaises de lit, chantier filmé dans [notre vidéo des punaises mortes après traitement à Vincennes](/blog/punaises-de-lit-vincennes-punaises-mortes#video). Notre base de **Saint-Maurice** est à quelques minutes, de l’autre côté du bois.',
      'Nos autres pages pour la ville : [souris à Vincennes](/souris/vincennes), [cafards à Vincennes](/cafards/vincennes), [punaises de lit à Vincennes](/punaises-de-lit/vincennes) et [fourmis à Vincennes](/fourmis/vincennes).',
    ],
  },
  chiffres: [
    { valeur: '48 193', texte: 'habitants (population légale Insee), code postal 94300.', source: VINCENNES_INSEE },
    { valeur: '1,90 km²', texte: 'de superficie, soit plus de 25 000 habitants au km² (calcul sur les chiffres Insee).', source: VINCENNES_INSEE },
    { valeur: '93,7 %', texte: 'des logements sont des appartements (détail Insee de 2009) : caves et parties communes partagées.', source: VINCENNES_WIKI },
    { valeur: '3', texte: 'stations de la ligne 1 (Saint-Mandé, Bérault, Château de Vincennes), plus la gare du RER A.', source: VINCENNES_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Vincennes : la ville quartier par quartier',
    intro: 'Vincennes se compose de **sept quartiers** : **Saint-Louis**, **Vignerons**, **République**, **Sorano**, **Centre-ville**, **Diderot** et **Domaine du bois**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Domaine du bois, le château et les abords du bois de Vincennes',
        texte: 'Au sud et à l’est, les immeubles qui bordent le **bois de Vincennes** et le **château** sont au contact d’un grand espace vert. Les rats y vivent dans les talus et la végétation, et s’approchent des **locaux à poubelles** et des **caves** des résidences voisines. Nous traitons le pourtour des bâtiments et rebouchons les **soupiraux**.',
        photo: { src: '/villes/vincennes/donjon-chateau.jpg', alt: 'Le donjon du château de Vincennes', legende: 'Le donjon du château de Vincennes, au bord du bois : un grand espace vert au contact des immeubles.', credit: 'Pierre Camateros', licence: 'CC BY-SA 2.5', page: W + 'Donjon_du_Ch%C3%A2teau_de_Vincennes.jpg' },
      },
      {
        nom: 'Le Centre-ville, Diderot et les commerces',
        texte: 'Autour de la **mairie**, de la rue de Fontenay et du quartier **Diderot**, restaurants, boulangeries et commerces de bouche partagent souvent les mêmes **caves** et **cours intérieures**. Un rat vu dans une réserve vient presque toujours d’un sous-sol voisin. Nous intervenons **hors des heures d’ouverture**, avec postes numérotés et **attestation** pour les contrôles d’hygiène.',
        photo: { src: '/villes/vincennes/hotel-de-ville.jpg', alt: 'Façade de l’hôtel de ville de Vincennes', legende: 'L’hôtel de ville de Vincennes, en 2026 : autour, un centre-ville de commerces et d’immeubles anciens.', credit: 'Bretwa', licence: 'CC0', page: W + 'Vincennes_Town_Hall_in_France_-_2026-04-23.jpg' },
      },
      {
        nom: 'Les jardins sur le RER A : Levant, Midi et Couchant',
        texte: 'Entre 2004 et 2006, les voies du **RER A** ont été couvertes sur trois tronçons d’environ 100 mètres, où sont nés les jardins du **Levant**, du **Midi** et du **Couchant**. Massifs, bassins et talus ferroviaires au pied des immeubles : ce sont des zones de passage à surveiller pour les copropriétés riveraines.',
        photo: { src: '/villes/vincennes/jardin-du-midi-rer.jpg', alt: 'Le jardin du Midi, aménagé sur la couverture du RER A à Vincennes', legende: 'Le jardin du Midi, sur la couverture des voies du RER A : végétation et immeubles se touchent.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Jardin_Midi_-_Vincennes_(FR94)_-_2022-06-30_-_1.jpg' },
      },
      {
        nom: 'Vignerons, Saint-Louis, République et Sorano',
        texte: 'Ces quartiers résidentiels sont faits d’**immeubles anciens** et de quelques **maisons** avec petite cour. Dans le bâti ancien, souris et rats circulent par les **planchers**, les **gaines** et le pourtour des **canalisations**. Nous trouvons le passage, traitons, puis rebouchons les accès.',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Vincennes (94300) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'L’enquête dans l’immeuble', x: 'Cuisine, gaines, plinthes chez vous ; caves, local à poubelles et cour dans les parties communes : nous trouvons d’où viennent les rongeurs.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Vincennes (94300) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des souris dans la cuisine d’un appartement', x: 'Le cas le plus fréquent à Vincennes. Elles passent derrière l’électroménager et le long des tuyaux : voir [rat piégé derrière l’électroménager](/blog/rat-piege-cuisine-electromenager), [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et notre page [souris à Vincennes](/souris/vincennes).' },
      { t: 'Des rats dans la cave ou le local à poubelles', x: 'Le signe d’une colonie dans les sous-sols, souvent reliés à ceux des immeubles voisins. Le traitement doit couvrir les parties communes : prévenez le syndic par écrit.' },
      { t: 'Des bruits dans les murs ou le plafond', x: 'Dans le bâti ancien, les rongeurs circulent dans les cloisons et les planchers : voir [rat dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).' },
      { t: 'Un rongeur dans un restaurant ou un commerce', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles), et [cafards à Vincennes](/cafards/vincennes), qui suivent les mêmes gaines.' },
      { t: 'Un devis anormalement cher ou un démarchage', x: 'Méfiez-vous des prix annoncés au téléphone puis multipliés sur place : voir [les arnaques à la dératisation](/blog/arnaques-deratisation-nuisibles). Chez nous, le prix est donné avant de venir.' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Vincennes',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. À Vincennes, où presque tout le monde vit en copropriété, c’est le plus souvent au **syndic** de faire traiter les **parties communes**, et à chacun de traiter son logement.',
      'Locataire, prévenez votre propriétaire **par écrit**, avec photos. Pour des rats sur la voie publique, dans un square ou un jardin, alertez la **mairie de Vincennes** ; pour le bois de Vincennes, qui appartient à Paris, la **Ville de Paris**.',
      'Nous intervenons aussi tout autour : [Saint-Mandé](/deratisation/saint-mande), [Fontenay-sous-Bois](/deratisation/fontenay-sous-bois), [Montreuil](/deratisation/montreuil), [Paris 12e](/deratisation/paris-12), [Paris 20e](/deratisation/paris-20), [Nogent-sur-Marne](/deratisation/nogent-sur-marne) et [Charenton-le-Pont](/deratisation/charenton-le-pont).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Vincennes ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Commerce, restaurant ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'J’ai des souris dans mon appartement : faut-il traiter tout l’immeuble ?', a: 'Pas toujours, mais souvent. Si les souris viennent des caves ou des gaines, nous traitons votre logement et conseillons au syndic de traiter les parties communes, sinon elles reviennent (voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles)).' },
    { q: 'Le bois de Vincennes attire-t-il les rats ?', a: 'Un grand espace vert offre abri et nourriture aux rongeurs. Les immeubles en bordure du bois doivent surveiller caves, soupiraux et locaux à poubelles.' },
    { q: 'Qui paie la dératisation des caves d’une copropriété ?', a: 'Le syndicat des copropriétaires, par le syndic. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Intervenez-vous dans les restaurants et commerces de Vincennes ?', a: 'Oui, hors des heures d’ouverture, avec postes numérotés, registre et attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    { q: 'Peut-on dératiser sans poison dans un appartement avec chat ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès. S’il faut un appât, il est placé dans des postes verrouillés, hors de portée.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Vincennes ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [VINCENNES_INSEE, VINCENNES_WIKI, RSD_94, SPF_LEPTO],
}

// ── Ablon-sur-Seine (23/11/2026) ──
const ABLON_WIKI: Source = { label: 'Wikipédia, Ablon-sur-Seine (Seine, écluse, logement, gare)', url: 'https://fr.wikipedia.org/wiki/Ablon-sur-Seine' }
const ABLON_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94001, Ablon-sur-Seine', url: 'https://geo.api.gouv.fr/communes?code=94001&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['ablon-sur-seine'] = {
  maj: '2026-11-23',
  accroche: 'Une petite ville au bord de la Seine, des pavillons avec jardin et des quais : à Ablon-sur-Seine, les rats remontent du fleuve. Nous fermons leur chemin.',
  societe: {
    titre: 'Société de dératisation à Ablon-sur-Seine (94480) : une ville au bord de la Seine',
    paras: [
      'Ablon-sur-Seine est une petite commune du Val-de-Marne : **5 988 habitants** sur **1,14 km²**, tout au sud du département. Elle est posée sur la **rive gauche de la Seine**, qui la sépare de l’Essonne, avec ses **quais**, sa **gare du RER C** et l’**écluse d’Ablon**. Le **surmulot**, le rat d’égout, vit près de l’eau et remonte des berges vers les jardins et les caves.',
      'C’est une commune **traditionnellement pavillonnaire** : en 2019, **un logement sur trois** était une maison individuelle. Jardin, abri, garage, vide sanitaire, composteur : une dératisation à Ablon, c’est souvent le traitement d’une **maison et de son terrain**, plus rarement d’un immeuble.',
      'Nous intervenons à Ablon depuis notre base de **Saint-Maurice**, 7 jours sur 7. Nos autres pages pour la ville : [punaises de lit à Ablon-sur-Seine](/punaises-de-lit/ablon-sur-seine) et [nos interventions à Ablon-sur-Seine](/zones/val-de-marne/ablon-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '5 988', texte: 'habitants (population légale Insee), code postal 94480.', source: ABLON_INSEE },
    { valeur: '1,14 km²', texte: 'de superficie : une petite ville entre la Seine, Villeneuve-le-Roi et Athis-Mons.', source: ABLON_INSEE },
    { valeur: '32,9 %', texte: 'des logements sont des maisons individuelles (2019) : jardins, garages et vide sanitaires.', source: ABLON_WIKI },
    { valeur: '1', texte: 'écluse sur la Seine, avec barrage et passerelle, à hauteur de la Saussaie des Gobelins.', source: ABLON_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Ablon-sur-Seine : la ville secteur par secteur',
    intro: 'Entre le **fleuve**, la **voie ferrée** du RER C et les quartiers de **pavillons**, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les quais de Seine et l’écluse',
        texte: 'Le long des **quais**, jusqu’à l’**écluse** et la Saussaie des Gobelins, l’eau, les berges et la végétation offrent au rat un habitat idéal. Les maisons qui donnent sur la Seine doivent surveiller leurs **soupiraux**, leurs **regards** et le pied de leurs murs : c’est par là que les rongeurs entrent.',
        photo: { src: '/villes/ablon-sur-seine/ecluse.jpg', alt: 'La Seine et les écluses d’Ablon-sur-Seine', legende: 'La Seine et les écluses d’Ablon : les berges sont le territoire préféré du surmulot.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + '%C3%89cluses_Ablon_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg' },
      },
      {
        nom: 'Le vieux village et le quai Magne',
        texte: 'Face à la Seine, la **tour du chatel**, seul vestige d’un château construit en 1348, rappelle l’ancienneté du bâti. Dans les maisons anciennes, les **caves voûtées**, les **murs de pierre** et les **soupiraux** laissent passer les rongeurs : nous les repérons et les rebouchons après le traitement.',
        photo: { src: '/villes/ablon-sur-seine/tour-du-chatel-quai.jpg', alt: 'La tour du chatel d’Ablon, quai Magne, face à la Seine', legende: 'La tour du chatel, quai Magne : dans le bâti ancien, caves et soupiraux sont les portes d’entrée des rats.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Ch%C3%A2teau_Ablon_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_2.jpg' },
      },
      {
        nom: 'La gare du RER C et les quartiers de pavillons',
        texte: 'Autour de la **gare d’Ablon** et sur le coteau, les **pavillons avec jardin** dominent. Talus ferroviaires, haies, abris et composteurs : nous traitons les **terriers**, protégeons le compost et fermons l’accès au **vide sanitaire**. Voir [rat dans le compost](/blog/rat-compost) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: { src: '/villes/ablon-sur-seine/gare-rer-c.jpg', alt: 'La gare d’Ablon sur la ligne C du RER', legende: 'La gare d’Ablon (RER C) : voies ferrées et talus servent de corridors aux rongeurs.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Gare_Ablon_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_4.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Ablon-sur-Seine (94480) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes, des terriers ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le tour de la maison', x: 'Jardin, abri, garage, vide sanitaire, soupiraux côté Seine : nous trouvons par où les rongeurs entrent et où ils nichent.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Ablon-sur-Seine (94480) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans le jardin d’un pavillon', x: 'Trous au pied des murs, sous la terrasse ou l’abri, coulées dans l’herbe : nous traitons les galeries et fermons les accès. Voir [le mode de vie du rat](/blog/rat-mode-de-vie).' },
      { t: 'Des bruits sous le plancher ou dans les combles', x: 'Un rat dans le vide sanitaire ou sous le toit : voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire) et [rats dans les combles](/blog/rats-dans-les-combles).' },
      { t: 'Un rat qui sort des toilettes', x: 'Près de la Seine, le réseau d’assainissement est un chemin direct : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes).' },
      { t: 'Des souris dans la maison en automne', x: 'Quand il fait froid, les souris entrent par le moindre interstice : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [rat ou souris : comment reconnaître](/blog/rat-ou-souris-comment-reconnaitre).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Ablon-sur-Seine',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. À Ablon, c’est donc le plus souvent au **propriétaire de la maison** de faire appel à une entreprise de dératisation ; pour une résidence, au **syndic** ou au **bailleur**.',
      'Pour des rats sur la voie publique ou sur les quais, alertez la **mairie d’Ablon-sur-Seine**. Les rats ne connaissent pas les clôtures : prévenir vos voisins aide à traiter le secteur.',
      'Nous intervenons aussi tout autour : [Villeneuve-le-Roi](/deratisation/villeneuve-le-roi), [Athis-Mons](/deratisation/athis-mons), [Orly](/deratisation/orly), [Villeneuve-Saint-Georges](/deratisation/villeneuve-saint-georges) et [Paray-Vieille-Poste](/deratisation/paray-vieille-poste).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Ablon-sur-Seine ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison avec jardin ou résidence : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'La Seine attire-t-elle les rats à Ablon ?', a: 'Les berges et l’eau sont favorables au surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Les maisons proches des quais doivent surveiller soupiraux, regards et jardins.' },
    { q: 'J’ai des trous dans mon jardin : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'Peut-on dératiser sans poison dans un jardin avec enfants ou chien ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès. S’il faut un appât, il est placé dans des postes verrouillés.' },
    { q: 'Qui paie la dératisation d’une résidence ?', a: 'Les parties communes relèvent du syndic ou du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Mon composteur attire-t-il les rats ?', a: 'Oui, s’il est ouvert ou mal fermé. Évitez viande, poisson et restes cuisinés, et fermez-le bien (voir [rat dans le compost](/blog/rat-compost)).' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Ablon-sur-Seine ?', a: 'Oui, 7j/7, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [ABLON_INSEE, ABLON_WIKI, RSD_94, SPF_LEPTO],
}

// ── Alfortville (23/11/2026) ──
const ALFORT_WIKI: Source = { label: 'Wikipédia, Alfortville (confluent, crues, zone inondable, logement, quartiers)', url: 'https://fr.wikipedia.org/wiki/Alfortville' }
const ALFORT_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94002, Alfortville', url: 'https://geo.api.gouv.fr/communes?code=94002&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['alfortville'] = {
  maj: '2026-11-28',
  accroche: 'Alfortville est bordée par la Seine et par la Marne, et classée tout entière en zone inondable. Pour les rats, c’est un terrain idéal ; pour nous, un terrain que nous connaissons par cœur.',
  societe: {
    titre: 'Société de dératisation à Alfortville (94140) : la ville du confluent',
    paras: [
      'Alfortville compte **45 531 habitants** sur **3,67 km²**. Elle est installée au **confluent de la Seine et de la Marne** : une bande de terre de **4,5 km de long** sur **0,5 à 1 km de large**, à une altitude de seulement 27 à 37 mètres. Depuis les années 2010, **100 % de la commune** est classée en **zone inondable**. Le **surmulot**, le rat d’égout, vit justement près de l’eau, nage très bien et suit les berges et les réseaux.',
      'C’est aussi une ville d’**immeubles** : en 2020, **85,4 % des logements** étaient des appartements, dont les grands ensembles de **Chantereine** et du **Grand Ensemble**. Les **caves**, les **parkings** et les **locaux à déchets** proches de l’eau sont les premiers endroits que nous contrôlons.',
      'Notre base de **Saint-Maurice** est juste de l’autre côté de la Marne : nous sommes à Alfortville en quelques minutes, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Alfortville](/souris/alfortville), [cafards à Alfortville](/cafards/alfortville), [punaises de lit à Alfortville](/punaises-de-lit/alfortville) et [puces à Alfortville](/puces/alfortville).',
    ],
  },
  chiffres: [
    { valeur: '45 531', texte: 'habitants (population légale Insee), code postal 94140.', source: ALFORT_INSEE },
    { valeur: '100 %', texte: 'du territoire classé en zone inondable par les plans de prévention des années 2010.', source: ALFORT_WIKI },
    { valeur: '2 m', texte: 'de submersion possible en cas de crue exceptionnelle, comme en 1910, la plus forte connue.', source: ALFORT_WIKI },
    { valeur: '85,4 %', texte: 'des logements sont des appartements (2020) : caves, parkings et locaux à déchets partagés.', source: ALFORT_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Alfortville : la ville secteur par secteur',
    intro: 'Du **confluent** au nord jusqu’au **Port-à-l’Anglais** au sud, entre les **quais de Seine**, la **Marne**, les **cités ouvrières** et la voie ferrée du **RER D**, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le confluent, Chinagora et les bords de Marne',
        texte: 'Au nord, là où la Marne rejoint la Seine, les berges, les pontons et les espaces verts des quais sont un refuge tout trouvé pour le rat. Les immeubles proches de **Chinagora** et des bords de Marne doivent surveiller leurs **parkings souterrains**, leurs **regards** et leurs **locaux à poubelles**.',
        photo: { src: '/villes/alfortville/chinagora-confluent.jpg', alt: 'Le complexe Chinagora au confluent de la Seine et de la Marne à Alfortville', legende: 'Chinagora, au confluent de la Seine et de la Marne, vu depuis le pont d’Ivry : l’eau borde la ville.', credit: 'Benj54', licence: 'Domaine public', page: W + 'Chinagora-alfortville.jpg' },
      },
      {
        nom: 'Les quais de Seine et l’île Saint-Pierre',
        texte: 'Le long de la Seine, les maisons et petits immeubles anciens ont souvent des **caves** et des **soupiraux** au ras du sol, et ont été inondés en 1910. Quand l’eau monte, les rats remontent avec elle vers les sous-sols. Nous contrôlons chaque ouverture, traitons, puis rebouchons et posons des grilles.',
        photo: { src: '/villes/alfortville/crue-1910-ile-saint-pierre.jpg', alt: 'Carte postale de la crue de 1910 à Alfortville, rue de Rome, île Saint-Pierre', legende: 'Rue de Rome, île Saint-Pierre, pendant la crue de 1910 : à Alfortville, l’eau n’est jamais loin des caves.', credit: 'Auteur inconnu', licence: 'Domaine public', page: W + 'Alfortville.1910.Ile_Saint-Pierre.Rue_de_Rome.jpg' },
      },
      {
        nom: 'Cités ouvrières, cours communes et maisons de brique',
        texte: 'Entre les quais et la voie ferrée, Alfortville garde son tissu ouvrier : petites maisons de brique comme celles de la **villa Saint-Louis**, immeubles autour d’une **cour commune**, ateliers transformés. Caves anciennes, murets, jardinets et canalisations vieillissantes offrent autant de passages. Nous repérons les trous et les **soupiraux**, traitons, puis rebouchons au mortier ou au grillage fin. Voir [le mode de vie du rat](/blog/rat-mode-de-vie).',
        photo: { src: '/villes/alfortville/villa-saint-louis.jpg', alt: 'Les maisons de brique de la cité ouvrière de la villa Saint-Louis à Alfortville', legende: 'La cité ouvrière de la villa Saint-Louis : maisons de brique, jardinets et murets, typiques du vieil Alfortville.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Cit%C3%A9_Ouvri%C3%A8re_Villa_Saint_Louis_-_Alfortville_(FR94)_-_2021-03-05_-_1.jpg' },
      },
      {
        nom: 'Chantereine et le Grand Ensemble',
        texte: 'Ces deux quartiers prioritaires rassemblent près de **4 000 habitants** dans de grands immeubles, en pleine rénovation : trois tours de 18 étages de Chantereine ont été démolies en octobre 2024. Démolitions et chantiers **dérangent les colonies** de rongeurs, qui se déplacent vers les bâtiments voisins. Le traitement se fait avec le **bailleur**, sur toutes les **parties communes**.',
      },
      {
        nom: 'Le sud : le barrage-écluse du Port-à-l’Anglais',
        texte: 'Au sud, la ville rejoint la Seine au **barrage-écluse du Port-à-l’Anglais**, ouvrage du XIXe siècle qui relie Alfortville à Vitry-sur-Seine. Berges engazonnées, talus, promenades et pavillons proches de l’eau : les rats circulent le long du fleuve et remontent vers les **jardins** et les **vides sanitaires**. Nous traitons les terriers des jardins, puis bouchons les accès des maisons. Côté Vitry : [dératisation à Vitry-sur-Seine](/deratisation/vitry-sur-seine).',
        photo: { src: '/villes/alfortville/ecluse-port-a-l-anglais.jpg', alt: 'Le barrage-écluse du Port-à-l’Anglais sur la Seine à Alfortville', legende: 'Le barrage-écluse du Port-à-l’Anglais : au sud d’Alfortville, berges et promenades au bord de la Seine.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Barrage_%C3%89cluse_Port_Anglais_Alfortville_1.jpg' },
      },
      {
        nom: 'Le centre, les squares et la voie ferrée',
        texte: 'Autour de la **mairie**, de la Halle Carnot, des squares comme **Camélinat** et le long de la voie ferrée du **RER D** (gares Maisons-Alfort-Alfortville et Vert de Maisons), massifs, talus et commerces de bouche attirent les rongeurs. Pour un commerce, nous intervenons hors des heures d’ouverture, avec **attestation**.',
        photo: { src: '/villes/alfortville/square-camelinat.jpg', alt: 'Le square Camélinat à Alfortville', legende: 'Le square Camélinat : massifs et pergolas au pied des immeubles, des zones de passage à surveiller.', credit: 'Citoyennedu94', licence: 'CC BY-SA 4.0', page: W + 'Square_Cam%C3%A9linat_-_Alfortville_-_France.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Alfortville (94140) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le chemin de l’eau', x: 'Regards, soupiraux, caves et parkings souterrains, colonnes et vide-ordures : à Alfortville, nous suivons le chemin que l’eau et les rats empruntent.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Alfortville (94140) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans le parking ou la cave après de fortes pluies', x: 'Quand la Seine ou la Marne montent, les rats quittent les berges et les égouts pour les sous-sols. Nous traitons, puis fermons les accès pour que cela ne recommence pas.' },
      { t: 'Un rat qui sort des toilettes', x: 'Dans une ville au bord de l’eau, le réseau d’assainissement est un chemin direct : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes).' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir notre page [souris à Alfortville](/souris/alfortville) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des rongeurs après une démolition ou un chantier voisin', x: 'Quand un immeuble est démoli, la colonie cherche un nouvel abri. Prévenez votre syndic ou bailleur dès les premières traces : un traitement rapide évite l’installation.' },
      { t: 'Un rongeur dans un commerce ou un restaurant', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles), et [cafards à Alfortville](/cafards/alfortville).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Alfortville',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Les parties communes d’un immeuble d’Alfortville se traitent donc à la demande du **syndic** ou du **bailleur**.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur les quais, dans un square ou sur la voie publique, alertez la **mairie d’Alfortville**.',
      'Nous intervenons aussi tout autour : [Maisons-Alfort](/deratisation/maisons-alfort), [Vitry-sur-Seine](/deratisation/vitry-sur-seine), [Ivry-sur-Seine](/deratisation/ivry-sur-seine), [Charenton-le-Pont](/deratisation/charenton-le-pont), [Créteil](/deratisation/creteil), [Choisy-le-Roi](/deratisation/choisy-le-roi) et [Saint-Maurice](/deratisation/saint-maurice).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Alfortville ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Commerce, maison ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Pourquoi tant de rats à Alfortville ?', a: 'La ville est bordée par la Seine et la Marne, et le surmulot vit près de l’eau ([mode de vie du rat](/blog/rat-mode-de-vie)). Quand l’eau monte, il remonte vers les caves et les parkings.' },
    { q: 'Les crues font-elles venir les rats dans les immeubles ?', a: 'Oui, la montée des eaux chasse les rats des berges et des égouts vers les sous-sols. Après une crue ou de fortes pluies, surveillez caves, parkings et locaux à poubelles.' },
    { q: 'Qui paie la dératisation d’une résidence à Chantereine ou au Grand Ensemble ?', a: 'Les parties communes relèvent du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Alfortville ?', a: 'Oui : notre base de Saint-Maurice est voisine. Nous intervenons 7j/7, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [ALFORT_INSEE, ALFORT_WIKI, RSD_94, SPF_LEPTO],
}

// ── Arcueil (23/11/2026) ──
const ARCUEIL_WIKI: Source = { label: 'Wikipédia, Arcueil (vallée de la Bièvre, aqueducs, logement, quartiers, transports)', url: 'https://fr.wikipedia.org/wiki/Arcueil' }
const ARCUEIL_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94003, Arcueil', url: 'https://geo.api.gouv.fr/communes?code=94003&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['arcueil'] = {
  maj: '2026-11-28',
  accroche: 'Arcueil est construite dans la vallée de la Bièvre, une rivière longtemps en partie enterrée et rendue à l’air libre en 2022. Entre cités, pavillons et coteaux, nous suivons le chemin des rats.',
  societe: {
    titre: 'Société de dératisation à Arcueil (94110) : une ville dans la vallée de la Bièvre',
    paras: [
      'Arcueil compte **22 200 habitants** sur **2,33 km²**, entre l’A6 et l’ancienne RN20. La ville occupe en grande partie la **vallée de la Bièvre**, une rivière **en partie couverte à partir de 1900** et **remise à l’air libre en 2022** au parc du Coteau. Une rivière enterrée, c’est un réseau de **canalisations** et de **collecteurs** : le chemin préféré du **surmulot**, le rat d’égout.',
      'La ville est **urbanisée à plus de 90 %**, avec une forte part d’**habitat social** : environ **38 % du parc locatif** en HLM, et des résidences comme le **Chaperon-Vert** ou la **Vache-Noire**. On y trouve aussi une **cité-jardin** et des **pavillons** sur les coteaux. Pour une société de dératisation, c’est autant de parties communes à traiter que de jardins.',
      'Nous intervenons à Arcueil depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Arcueil](/souris/arcueil), [punaises de lit à Arcueil](/punaises-de-lit/arcueil) et [fourmis à Arcueil](/fourmis/arcueil).',
    ],
  },
  chiffres: [
    { valeur: '22 200', texte: 'habitants (population légale Insee), code postal 94110.', source: ARCUEIL_INSEE },
    { valeur: '1900', texte: 'la Bièvre commence à être couverte dans Arcueil ; elle est de nouveau découverte en 2022 au parc du Coteau.', source: ARCUEIL_WIKI },
    { valeur: '77,5 %', texte: 'des logements sont des appartements (2020), sur 11 030 logements.', source: ARCUEIL_WIKI },
    { valeur: '400 m', texte: 'de long pour l’aqueduc Médicis (1613-1624), qui enjambe la vallée de la Bièvre.', source: ARCUEIL_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Arcueil : la ville secteur par secteur',
    intro: 'Arcueil compte six quartiers : **Henri-Barbusse**, **Jean-Macé et la Cité-jardins**, **Joliot-Curie**, **Jules-Ferry**, **Laplace** et le **plateau Kergomard**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'La vallée de la Bièvre et le parc du Coteau',
        texte: 'Au fond de la vallée, la **Bièvre** a longtemps coulé sous la ville, dans des ouvrages enterrés. Là où elle réapparaît, au **parc du Coteau**, l’eau et la végétation attirent les rongeurs. Les immeubles et maisons du fond de vallée doivent surveiller **regards**, **caves** et **soupiraux**.',
        photo: { src: '/villes/arcueil/bievre-parc-du-coteau.jpg', alt: 'La Bièvre remise à l’air libre au parc du Coteau à Arcueil', legende: 'La Bièvre, de nouveau découverte en 2022 au parc du Coteau : eau et végétation en pleine ville.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Ruisseau_Bi%C3%A8vre_Parc_Coteau_Bi%C3%A8vre_-_Arcueil_(FR94)_-_2022-05-19_-_1.jpg' },
      },
      {
        nom: 'Le centre historique et les aqueducs',
        texte: 'Autour des **aqueducs Médicis et Belgrand** et du centre ancien, le bâti mêle maisons de maître, immeubles en brique et commerces de proximité. Les **caves anciennes**, les **cours** et les **murs de pierre** offrent abris et passages : nous les inspectons un par un.',
        photo: { src: '/villes/arcueil/aqueducs-medicis-belgrand.jpg', alt: 'Les aqueducs Médicis et Belgrand à Arcueil', legende: 'Les aqueducs Médicis et Belgrand, au-dessus de la vallée : autour, un centre ancien avec caves et cours.', credit: 'DurandMatthieu', licence: 'CC BY 2.5', page: W + 'AqueducArcueilBelMed.JPG' },
      },
      {
        nom: 'Les cités : Chaperon-Vert, Vache-Noire et les résidences',
        texte: 'Environ **38 %** du parc locatif d’Arcueil est en HLM, surtout dans des cités de **sept étages au plus**, qui servent de repères dans la ville. Le **Chaperon-Vert**, la résidence de la **Vache-Noire** (en renouvellement urbain) et les autres résidences sociales partagent **caves**, **vide-ordures** et **locaux à poubelles**. Le traitement d’un logement seul ne suffit pas : nous travaillons avec le **bailleur** sur toutes les **parties communes**.',
        photo: { src: '/villes/arcueil/avenue-chaperon-vert.jpg', alt: 'L’avenue du Chaperon-Vert à Arcueil', legende: 'L’avenue du Chaperon-Vert : à Arcueil, environ 38 % des logements locatifs sont des HLM.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Avenue_Chaperon_Vert_-_Arcueil_(FR94)_-_2022-05-15_-_1.jpg' },
      },
      {
        nom: 'Parcs, squares et jardins',
        texte: 'Du **parc Paul-Vaillant-Couturier** aux squares de quartier, pelouses, massifs et haies offrent aux rats des terriers faciles à creuser, près des poubelles et des aires de pique-nique. Quand un terrier apparaît au pied d’un immeuble voisin, nous traitons les abords et bouchons les passages vers les **caves**. Pour la voie publique ou un parc, prévenez la mairie ; pour votre résidence, c’est au syndic ou au bailleur d’agir. Voir [trou dans le jardin : rat ou autre ?](/blog/trou-dans-le-jardin).',
        photo: { src: '/villes/arcueil/parc-paul-vaillant-couturier.jpg', alt: 'Les pelouses et les arbres du parc Paul-Vaillant-Couturier à Arcueil', legende: 'Le parc Paul-Vaillant-Couturier : pelouses et massifs, à surveiller quand un terrier apparaît.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Parc_Paul_Vaillant_Couturier_-_Arcueil_(FR94)_-_2026-10-18_-_1.jpg' },
      },
      {
        nom: 'Laplace, la Vache-Noire et les commerces',
        texte: 'Autour de la gare **Laplace** du RER B, de l’avenue Laplace et du centre commercial de la **Vache-Noire**, ouvert en 2007, restaurants et commerces de bouche produisent des déchets toute la journée. Nous intervenons **hors des heures d’ouverture**, avec postes numérotés et **attestation**.',
        photo: { src: '/villes/arcueil/gare-rer-b-laplace.jpg', alt: 'La gare de Laplace, RER B, à Arcueil', legende: 'La gare de Laplace (RER B) : un pôle de commerces et de passage.', credit: 'ArséniureDeGallium', licence: 'CC BY-SA 2.5', page: W + 'RER_B-Laplace1.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Arcueil (94110) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Fond de vallée : regards et caves. Cités : vide-ordures, caves et local à poubelles. Pavillons des coteaux : jardin, abri et vide sanitaire.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Arcueil (94110) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans la cave ou au vide-ordures', x: 'Le signe d’une colonie dans les parties communes. Prévenez le bailleur ou le syndic par écrit : le traitement doit couvrir tout le sous-sol.' },
      { t: 'Un rat qui sort des toilettes', x: 'Dans une vallée où la rivière a longtemps été canalisée, le réseau d’assainissement est un chemin direct : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes).' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [souris à Arcueil](/souris/arcueil) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des terriers dans le jardin d’un pavillon', x: 'Sur les coteaux et à la Cité-jardins : pièges, traitement des galeries, protection du compost. Voir [rat dans le compost](/blog/rat-compost).' },
      { t: 'Un rongeur dans un commerce', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à Arcueil',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Avec une forte part de logements sociaux à Arcueil, c’est souvent le **bailleur** qui organise la dératisation des parties communes.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique, dans un parc ou un square, alertez la **mairie d’Arcueil**.',
      'Nous intervenons aussi tout autour : [Cachan](/deratisation/cachan), [Gentilly](/deratisation/gentilly), [Le Kremlin-Bicêtre](/deratisation/le-kremlin-bicetre), [Villejuif](/deratisation/villejuif), [L’Haÿ-les-Roses](/deratisation/l-hay-les-roses), [Bagneux](/deratisation/bagneux), [Montrouge](/deratisation/montrouge) et [Paris 14e](/deratisation/paris-14).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Arcueil ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon, commerce ou résidence : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'La Bièvre attire-t-elle les rats à Arcueil ?', a: 'L’eau, les berges et les anciens ouvrages enterrés sont favorables au surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Les logements du fond de vallée doivent surveiller regards, caves et soupiraux.' },
    { q: 'J’habite au Chaperon-Vert : qui paie la dératisation ?', a: 'Les parties communes (caves, vide-ordures, local à poubelles) relèvent du bailleur. Signalez-lui le problème par écrit, avec photos et dates.' },
    { q: 'Qui paie la dératisation d’une copropriété ?', a: 'Les parties communes relèvent du syndic. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Intervenez-vous dans les commerces de la Vache-Noire et de l’avenue Laplace ?', a: 'Oui, hors des heures d’ouverture, avec postes numérotés, registre et attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Arcueil ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [ARCUEIL_INSEE, ARCUEIL_WIKI, RSD_94, SPF_LEPTO],
}

// ── Boissy-Saint-Léger (23/11/2026) ──
const BOISSY_WIKI: Source = { label: 'Wikipédia, Boissy-Saint-Léger (RN19, grands ensembles, Haie Griselle)', url: 'https://fr.wikipedia.org/wiki/Boissy-Saint-L%C3%A9ger' }
const GROSBOIS_WIKI: Source = { label: 'Wikipédia, Château de Grosbois (domaine de 450 ha, centre d’entraînement, musée du trot)', url: 'https://fr.wikipedia.org/wiki/Ch%C3%A2teau_de_Grosbois' }
const BOISSY_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94004, Boissy-Saint-Léger', url: 'https://geo.api.gouv.fr/communes?code=94004&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['boissy-saint-leger'] = {
  maj: '2026-11-28',
  accroche: 'Un domaine de 450 hectares avec des écuries, une grande cité au nord de la gare, un vieux bourg et des pavillons : à Boissy-Saint-Léger, chaque secteur a ses rongeurs.',
  societe: {
    titre: 'Société de dératisation à Boissy-Saint-Léger (94470) : entre bois, écuries et cités',
    paras: [
      'Boissy-Saint-Léger compte **17 325 habitants** sur **8,92 km²**, sur la **RN19**, à 18 km de Notre-Dame de Paris. La commune abrite le **château de Grosbois** et son domaine : **450 hectares** achetés en 1962 pour y installer un **centre d’entraînement de chevaux de course**. Paddocks, écuries, fourrage et céréales : un milieu que les rats et les souris recherchent, et qui touche les quartiers voisins.',
      'La ville a beaucoup changé à partir des années 1960 : sa population a **triplé** avec la construction de **grands ensembles** au nord de la gare du **RER A**. Les cités de la **Haie Griselle** et de la **Hêtraie** comptent plus de **4 000 habitants**. Le reste de la commune est fait du **vieux bourg** et de quartiers de **pavillons** avec jardin.',
      'Nous intervenons à Boissy depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Boissy-Saint-Léger](/souris/boissy-saint-leger), [punaises de lit à Boissy-Saint-Léger](/punaises-de-lit/boissy-saint-leger), [fourmis à Boissy-Saint-Léger](/fourmis/boissy-saint-leger) et [chenilles processionnaires à Boissy-Saint-Léger](/chenilles-processionnaires/boissy-saint-leger).',
    ],
  },
  chiffres: [
    { valeur: '17 325', texte: 'habitants (population légale Insee), code postal 94470.', source: BOISSY_INSEE },
    { valeur: '450 ha', texte: 'pour le domaine de Grosbois, centre d’entraînement de chevaux de course depuis 1962.', source: GROSBOIS_WIKI },
    { valeur: '2 480', texte: 'logements à la cité de la Haie Griselle, près de 5 000 habitants, quartier prioritaire.', source: BOISSY_WIKI },
    { valeur: '× 3', texte: 'la population a triplé à partir des années 1960 avec les grands ensembles au nord de la gare.', source: BOISSY_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Boissy-Saint-Léger : la ville secteur par secteur',
    intro: 'Du **domaine de Grosbois** aux cités de la **Haie Griselle** et de la **Hêtraie**, du **vieux bourg** aux pavillons, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le domaine de Grosbois et les lisières',
        texte: 'Le **château de Grosbois** et son domaine de 450 hectares abritent un centre d’entraînement de chevaux de course et, depuis 2010, un **musée du trot**. Écuries, stocks de fourrage et de céréales, bois et prairies : les maisons en **lisière** voient souvent passer rats et souris, surtout à l’automne. Nous traitons les abords, les **abris de jardin** et les **garages**.',
        photo: { src: '/villes/boissy-saint-leger/chateau-de-grosbois.jpg', alt: 'Le château de Grosbois à Boissy-Saint-Léger', legende: 'Le château de Grosbois, au cœur d’un domaine de 450 hectares : écuries, fourrage et bois en bordure de la ville.', credit: 'Thesupermat', licence: 'CC BY-SA 3.0', page: W + 'Boissy-Saint-L%C3%A9ger_-_Ch%C3%A2teau_de_Grosbois_-_003.jpg' },
      },
      {
        nom: 'La Haie Griselle et la Hêtraie',
        texte: 'Au nord de la gare, ces deux cités des années 1960 rassemblent des milliers de logements autour des mêmes **caves**, **vide-ordures** et **locaux à poubelles**. Un rat vu dans un hall vient presque toujours du sous-sol. Le traitement se fait avec le **bailleur**, sur toutes les **parties communes**, puis nous rebouchons les passages vers les logements.',
        photo: { src: '/villes/boissy-saint-leger/haie-griselle-place-des-erables.jpg', alt: 'Place des Érables, cité de la Haie Griselle à Boissy-Saint-Léger', legende: 'Place des Érables, cité de la Haie Griselle : dans les grands ensembles, caves et locaux à poubelles sont partagés.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Place_%C3%89rables_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-06_-_1.jpg' },
      },
      {
        nom: 'Le vieux bourg, l’église Saint-Léger et les commerces',
        texte: 'Autour de l’**église Saint-Léger**, de la mairie et du château du **Piple**, le bourg ancien garde des maisons en pierre avec **caves** et **soupiraux**, et des commerces de proximité. Nous inspectons chaque ouverture et intervenons dans les commerces **hors des heures d’ouverture**, avec **attestation**.',
        photo: { src: '/villes/boissy-saint-leger/eglise-saint-leger.jpg', alt: 'L’église Saint-Léger de Boissy-Saint-Léger', legende: 'L’église Saint-Léger, au cœur du vieux bourg : maisons anciennes, caves et soupiraux.', credit: 'FGarg', licence: 'CC0', page: W + 'IMG_4607_(Eglise_Boissy).JPG' },
      },
      {
        nom: 'La gare du RER A et ses abords',
        texte: 'Boissy-Saint-Léger est desservie par le **RER A** ; au nord de la gare s’étendent les grands ensembles de la Haie Griselle et de la Hêtraie, et des immeubles bordent le parvis. Commerces, restauration rapide, bennes et parkings attirent les rongeurs. Dans les immeubles, nous traitons les **caves**, les **parkings** et les **locaux à poubelles**, et dans les commerces nous intervenons **hors des heures d’ouverture**, avec **attestation**.',
        photo: { src: '/villes/boissy-saint-leger/parvis-gare-rer-a.jpg', alt: 'Le parvis de la gare de Boissy-Saint-Léger', legende: 'Le parvis de la gare de Boissy-Saint-Léger, sur la ligne A du RER, avec ses immeubles.', credit: 'Bmazerolles', licence: 'CC BY-SA 4.0', page: W + 'Gare_de_Boissy-St-Leger_-_parvis.jpg' },
      },
      {
        nom: 'Les quartiers pavillonnaires',
        texte: 'Dans les quartiers de **pavillons**, jardins, composteurs, poulaillers et abris attirent les rongeurs. Nous traitons les **terriers**, protégeons le compost et fermons l’accès au **vide sanitaire**. Voir [rat dans le compost](/blog/rat-compost) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: { src: '/villes/boissy-saint-leger/rue-stephanie-pavillons.jpg', alt: 'Une rue de pavillons à Boissy-Saint-Léger', legende: 'Rue Stéphanie : pavillons, murets et jardins, le paysage le plus courant de Boissy-Saint-Léger.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Rue_St%C3%A9phanie_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-06_-_1.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Boissy-Saint-Léger (94470) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes, des terriers ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Pavillon : jardin, abri, garage, vide sanitaire. Cité : caves, vide-ordures, local à poubelles. Écuries et stocks : points d’alimentation et passages.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide, près des animaux.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Boissy-Saint-Léger (94470) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans un box, une écurie ou un stock de grain', x: 'Le grain et le fourrage attirent rats et souris. Postes sécurisés hors de portée des chevaux et des chiens, pièges, stockage en bacs fermés : nous adaptons le dispositif aux animaux présents.' },
      { t: 'Des rats dans la cave ou au vide-ordures d’une cité', x: 'Le signe d’une colonie dans les parties communes. Prévenez le bailleur par écrit : le traitement doit couvrir tout le sous-sol.' },
      { t: 'Des souris dans la maison en automne', x: 'Quand les champs et les bois se refroidissent, les souris cherchent la chaleur : voir [souris à Boissy-Saint-Léger](/souris/boissy-saint-leger) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des terriers dans le jardin', x: 'Trous au pied des murs, coulées dans l’herbe : voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats).' },
      { t: 'Des rats attirés par les mangeoires et le poulailler', x: 'Graines au sol, mangeoires, compost ouvert : voir [nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à Boissy-Saint-Léger',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Un pavillon se traite à la charge de son propriétaire ; les parties communes d’une cité, à celle du **bailleur**.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique ou dans un espace vert, alertez la **mairie de Boissy-Saint-Léger**.',
      'Nous intervenons aussi tout autour : [Sucy-en-Brie](/deratisation/sucy-en-brie), [Limeil-Brévannes](/deratisation/limeil-brevannes), [Valenton](/deratisation/valenton), [Santeny](/deratisation/santeny), [Bonneuil-sur-Marne](/deratisation/bonneuil-sur-marne) et [Créteil](/deratisation/creteil).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Boissy-Saint-Léger ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon, écurie, commerce ou résidence : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Pourquoi des souris dans ma maison chaque automne ?', a: 'Près des bois et des prairies, les souris cherchent la chaleur quand il fait froid. Elles passent par le moindre interstice : nous trouvons et bouchons leurs entrées ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).' },
    { q: 'Traitez-vous les écuries et les stocks de grain ?', a: 'Oui, avec des postes sécurisés hors de portée des chevaux, des chiens et des chats, des pièges et des conseils de stockage. Le dispositif est adapté aux animaux présents.' },
    { q: 'J’habite à la Haie Griselle : qui paie la dératisation ?', a: 'Les parties communes (caves, vide-ordures, local à poubelles) relèvent du bailleur. Signalez-lui le problème par écrit, avec photos et dates.' },
    { q: 'Qui paie la dératisation d’une copropriété ?', a: 'Les parties communes relèvent du syndic. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Peut-on dératiser sans poison avec des animaux ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès. S’il faut un appât, il est placé dans des postes verrouillés.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Boissy-Saint-Léger ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [BOISSY_INSEE, BOISSY_WIKI, GROSBOIS_WIKI, RSD_94, SPF_LEPTO],
}

// ── Bonneuil-sur-Marne (23/11/2026) ──
const BONNEUIL_WIKI: Source = { label: 'Wikipédia, Bonneuil-sur-Marne (Marne, port, quartiers, logement)', url: 'https://fr.wikipedia.org/wiki/Bonneuil-sur-Marne' }
const PORT_BONNEUIL_WIKI: Source = { label: 'Wikipédia, Port de Bonneuil-sur-Marne (2e plateforme multimodale d’Île-de-France, HAROPA)', url: 'https://fr.wikipedia.org/wiki/Port_de_Bonneuil-sur-Marne' }
const BONNEUIL_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94011, Bonneuil-sur-Marne', url: 'https://geo.api.gouv.fr/communes?code=94011&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['bonneuil-sur-marne'] = {
  maj: '2026-11-23',
  accroche: 'Un grand port fluvial, des entrepôts, des voies ferrées et des cités : à Bonneuil-sur-Marne, les rongeurs ont de quoi manger et se cacher. Nous traitons les logements comme les entreprises.',
  societe: {
    titre: 'Société de dératisation à Bonneuil-sur-Marne (94380) : la ville du port',
    paras: [
      'Bonneuil-sur-Marne compte **18 270 habitants** sur **5,49 km²**, au bord de la **Marne**. Entre la rivière et la ville s’étend le **port de Bonneuil**, **deuxième plateforme multimodale d’Île-de-France** : deux darses, des convois fluviaux, **22 km de voies ferrées** et de nombreux entrepôts. Quais, marchandises, palettes et déchets d’activité : un port est un milieu que le **surmulot** connaît bien.',
      'Côté habitat, Bonneuil est une ville d’**immeubles** : **79,5 % d’appartements** en 2018, et en 2015 le **plus fort taux de logements sociaux du Val-de-Marne** (76,9 %). La cité **Verdun-Saint-Exupéry** (la « cité jaune ») et la cité **Fabien** forment un quartier prioritaire d’environ **4 800 habitants**.',
      'Nous intervenons à Bonneuil depuis notre base de **Saint-Maurice**, de l’autre côté de la boucle de la Marne, 7 jours sur 7, pour les **particuliers** comme pour les **entreprises du port**.',
      'Nos autres pages pour la ville : [souris à Bonneuil-sur-Marne](/souris/bonneuil-sur-marne), [punaises de lit à Bonneuil-sur-Marne](/punaises-de-lit/bonneuil-sur-marne) et [fourmis à Bonneuil-sur-Marne](/fourmis/bonneuil-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '18 270', texte: 'habitants (population légale Insee), code postal 94380.', source: BONNEUIL_INSEE },
    { valeur: '2e', texte: 'plateforme multimodale d’Île-de-France : le port de Bonneuil, avec 22 km de voies ferrées.', source: PORT_BONNEUIL_WIKI },
    { valeur: '76,9 %', texte: 'de logements sociaux en 2015, le taux le plus élevé du Val-de-Marne.', source: BONNEUIL_WIKI },
    { valeur: '4 800', texte: 'habitants environ dans le quartier prioritaire des cités Verdun-Saint-Exupéry et Fabien (2020).', source: BONNEUIL_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Bonneuil-sur-Marne : la ville secteur par secteur',
    intro: 'Bonneuil compte cinq quartiers : le **Vieux-Bonneuil**, **République**, la **place des Libertés**, la cité **Verdun-Saint-Exupéry** et la cité **Fabien**, auxquels s’ajoute la zone du **port**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le port, les darses et les entrepôts',
        texte: 'Le long de la Marne, le **port de Bonneuil** concentre entrepôts, quais, voies ferrées et zones de stockage. Les rongeurs y trouvent abri sous les palettes et nourriture dans les déchets d’activité. Pour une **entreprise**, nous posons des **postes numérotés** avec **plan de localisation**, tenons un **registre** des passages et remettons une **attestation** pour vos audits et assureurs.',
        photo: { src: '/villes/bonneuil-sur-marne/port-de-bonneuil-marne.jpg', alt: 'La Marne et l’entrée du port de Bonneuil', legende: 'La Marne et l’entrée du port de Bonneuil : quais, entrepôts et voies ferrées au bord de l’eau.', credit: 'Akiry', licence: 'CC BY-SA 4.0', page: W + 'Entree_port_de_bonneuil_(2).jpg' },
      },
      {
        nom: 'Les cités Verdun-Saint-Exupéry et Fabien',
        texte: 'Ces deux cités, dont la « **cité jaune** », regroupent un quart de la population. Les rongeurs circulent par les **caves**, les **vide-ordures** et les **locaux à poubelles**, communs à des dizaines de logements. Le traitement se fait avec le **bailleur**, sur toutes les **parties communes**, puis nous rebouchons les passages.',
        photo: { src: '/villes/bonneuil-sur-marne/cite-jaune-rue-maconnes.jpg', alt: 'Rue Maçonnes, cité jaune, à Bonneuil-sur-Marne', legende: 'Rue Maçonnes, dans la « cité jaune » : dans l’habitat collectif, caves et locaux à poubelles sont partagés.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Rue_Ma%C3%A7onnes_-_Bonneuil-sur-Marne_(FR94)_-_2022-04-15_-_1.jpg' },
      },
      {
        nom: 'Le Vieux-Bonneuil et le château du Rancy',
        texte: 'Autour du **château du Rancy**, inscrit aux monuments historiques, et de la mairie, le vieux bourg garde des maisons anciennes avec **caves** et **soupiraux**. Nous inspectons chaque ouverture, traitons, puis rebouchons.',
        photo: { src: '/villes/bonneuil-sur-marne/chateau-du-rancy.jpg', alt: 'Façade du château du Rancy à Bonneuil-sur-Marne', legende: 'Le château du Rancy, dans le Vieux-Bonneuil : autour, un bâti ancien avec caves et soupiraux.', credit: 'Racinaire', licence: 'CC BY-SA 3.0', page: W + 'Fa%C3%A7ade_du_ch%C3%A2teau_du_Rancy_%C3%A0_Bonneuil-sur-Marne.JPG' },
      },
      {
        nom: 'République, place des Libertés et les pavillons',
        texte: 'Dans ces quartiers, immeubles et **pavillons** se côtoient. Jardins, abris et composteurs attirent les rongeurs : nous traitons les **terriers** et fermons l’accès au **vide sanitaire**. Voir [rat dans le compost](/blog/rat-compost).',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Bonneuil-sur-Marne (94380) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Logement : cuisine, gaines, plinthes. Cité : caves, vide-ordures, local à poubelles. Entrepôt : quais, stockage, bennes et accès.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés et numérotés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations, contrat de suivi pour les entreprises. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Bonneuil-sur-Marne (94380) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans un entrepôt ou sur un quai', x: 'Marchandises rongées, crottes sur les palettes : postes numérotés autour du bâtiment, pièges à l’intérieur, registre et attestation. Voir notre page [dératisation pour les professionnels](/professionnels).' },
      { t: 'Des rats dans la cave ou au vide-ordures d’une cité', x: 'Le signe d’une colonie dans les parties communes. Prévenez le bailleur par écrit : le traitement doit couvrir tout le sous-sol.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [souris à Bonneuil-sur-Marne](/souris/bonneuil-sur-marne) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Un rongeur dans un restaurant ou une cantine', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
      { t: 'Des terriers dans un jardin', x: 'Trous au pied des murs, coulées dans l’herbe : voir [le mode de vie du rat](/blog/rat-mode-de-vie).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à Bonneuil-sur-Marne',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Dans une ville où la grande majorité des logements sont sociaux, c’est le plus souvent le **bailleur** qui organise la dératisation des parties communes ; dans une entreprise, l’**exploitant** du site.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique ou dans un espace vert, alertez la **mairie de Bonneuil-sur-Marne**.',
      'Nous intervenons aussi tout autour : [Créteil](/deratisation/creteil), [Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses), [Sucy-en-Brie](/deratisation/sucy-en-brie), [Limeil-Brévannes](/deratisation/limeil-brevannes), [Boissy-Saint-Léger](/deratisation/boissy-saint-leger) et [Valenton](/deratisation/valenton).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Bonneuil-sur-Marne ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Entrepôt, commerce ou résidence : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Intervenez-vous dans les entreprises du port de Bonneuil ?', a: 'Oui : postes numérotés, plan de localisation, registre des passages et attestation pour vos audits, avec un contrat de suivi si besoin (voir [nos services aux professionnels](/professionnels)).' },
    { q: 'J’habite la cité jaune ou la cité Fabien : qui paie la dératisation ?', a: 'Les parties communes (caves, vide-ordures, local à poubelles) relèvent du bailleur. Signalez-lui le problème par écrit, avec photos et dates.' },
    { q: 'La Marne et le port attirent-ils les rats ?', a: 'L’eau, les quais et les zones de stockage sont favorables au surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Les bâtiments proches doivent surveiller regards, caves et locaux à déchets.' },
    { q: 'Qui paie la dératisation d’une copropriété ?', a: 'Les parties communes relèvent du syndic. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Bonneuil-sur-Marne ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [BONNEUIL_INSEE, BONNEUIL_WIKI, PORT_BONNEUIL_WIKI, RSD_94, SPF_LEPTO],
}

// ── Bry-sur-Marne (23/11/2026) ──
const BRY_WIKI: Source = { label: 'Wikipédia, Bry-sur-Marne (Marne, îles, coteaux, logement, INA et studios)', url: 'https://fr.wikipedia.org/wiki/Bry-sur-Marne' }
const BRY_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94015, Bry-sur-Marne', url: 'https://geo.api.gouv.fr/communes?code=94015&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['bry-sur-marne'] = {
  maj: '2026-11-23',
  accroche: 'Bordée par la Marne sur deux côtés, avec deux îles, des coteaux et un tiers de maisons : à Bry-sur-Marne, les rats viennent de la rivière vers les jardins. Nous leur fermons la porte.',
  societe: {
    titre: 'Société de dératisation à Bry-sur-Marne (94360) : des coteaux et des bords de Marne',
    paras: [
      'Bry-sur-Marne compte **18 503 habitants** sur **3,34 km²**. La **Marne** borde la ville **au nord et à l’ouest**, et **deux îles** font partie de la commune : l’**île d’Amour** et l’**île du Moulin**. Le **surmulot**, le rat d’égout, vit près de l’eau, nage très bien et remonte des berges vers les jardins, les caves et les réseaux.',
      'C’est une ville de **coteaux** et de **maisons** : l’ancien domaine seigneurial, qui couvrait les deux tiers de la commune, a été **loti dès 1859**, et en 2020 encore **35,3 % des logements** étaient des maisons individuelles. Jardins, abris, composteurs, vide sanitaires : une dératisation à Bry, c’est souvent le traitement d’une **maison et de son terrain**.',
      'Nous intervenons à Bry depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Bry-sur-Marne](/souris/bry-sur-marne), [cafards à Bry-sur-Marne](/cafards/bry-sur-marne), [punaises de lit à Bry-sur-Marne](/punaises-de-lit/bry-sur-marne) et [chenilles processionnaires à Bry-sur-Marne](/chenilles-processionnaires/bry-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '18 503', texte: 'habitants (population légale Insee), code postal 94360.', source: BRY_INSEE },
    { valeur: '2 îles', texte: 'de la Marne sur la commune : l’île d’Amour et l’île du Moulin.', source: BRY_WIKI },
    { valeur: '35,3 %', texte: 'des logements sont des maisons individuelles (2020) : jardins, garages et vide sanitaires.', source: BRY_WIKI },
    { valeur: '13 ha', texte: 'pour les studios de Bry, 8 plateaux de tournage ; l’INA y a aussi son siège.', source: BRY_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Bry-sur-Marne : la ville secteur par secteur',
    intro: 'Des **quais de Marne** aux **hauts de Bry**, du **vieux village** à la gare du **RER A**, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les quais de Marne et les îles',
        texte: 'Le long des quais **Adrien-Mentienne** et **Louis-Ferber**, au bord de la Marne, les maisons ont souvent jardin, haies et sous-sol. L’eau et la végétation des berges attirent le rat. Nous contrôlons **soupiraux**, **regards** et pied des murs, et traitons les **terriers**.',
        photo: { src: '/villes/bry-sur-marne/quai-adrien-mentienne-marne.jpg', alt: 'Le quai Adrien-Mentienne au bord de la Marne à Bry-sur-Marne', legende: 'Le quai Adrien-Mentienne, en bord de Marne : haies, jardins et maisons à deux pas de la rivière.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Quai_Adrien_Mentienne_-_Bry-sur-Marne_(FR94)_-_2021-10-04_-_1.jpg' },
      },
      {
        nom: 'Le vieux village et la Grande Rue',
        texte: 'Autour de la **Grande Rue**, de l’église et de la **place Daguerre**, le bâti ancien garde **caves**, **cours** et commerces de proximité. Un rongeur repéré dans une boutique vient souvent d’un sous-sol voisin : nous inspectons chaque ouverture et intervenons **hors des heures d’ouverture**.',
        photo: { src: '/villes/bry-sur-marne/grande-rue.jpg', alt: 'La Grande Rue de Bry-sur-Marne', legende: 'La Grande Rue, dans le vieux Bry : maisons anciennes, caves et commerces.', credit: 'Aridd', licence: 'CC BY-SA 3.0', page: W + 'Bry-sur-Marne_grande_rue.jpg' },
      },
      {
        nom: 'Les coteaux et les lotissements',
        texte: 'Sur les **coteaux**, les lotissements nés du découpage de l’ancien domaine sont faits de **pavillons** avec jardin. Composteurs, poulaillers, abris et vide sanitaires : nous traitons les galeries et fermons les accès. Voir [rat dans le compost](/blog/rat-compost) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: { src: '/villes/bry-sur-marne/place-daguerre.jpg', alt: 'La place Daguerre et son monument à Bry-sur-Marne', legende: 'La place Daguerre : à Bry, le bâti ancien et les jardins se côtoient.', credit: 'Lecheminlu', licence: 'CC BY-SA 3.0', page: W + 'Place_Daguerre.jpg' },
      },
      {
        nom: 'Les hauts de Bry, l’INA et les studios',
        texte: 'Sur le plateau, l’**INA** et les **studios de Bry** (13 hectares, 8 plateaux) côtoient résidences et immeubles près de la gare du **RER A**. Pour un site d’activité ou une résidence : postes **numérotés**, **registre** et **attestation**, et traitement des **parties communes** avec le **syndic**.',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Bry-sur-Marne (94360) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes, des terriers ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le tour de la maison', x: 'Jardin, abri, garage, vide sanitaire, soupiraux côté Marne ; en résidence, caves, parkings et local à poubelles.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Bry-sur-Marne (94360) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des terriers dans le jardin, près de la Marne', x: 'Trous au pied des murs, sous la terrasse ou l’abri, coulées dans la pelouse : voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats).' },
      { t: 'Des bruits sous le plancher ou dans les combles', x: 'Un rat dans le vide sanitaire ou sous le toit : voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire) et [rats dans les combles](/blog/rats-dans-les-combles).' },
      { t: 'Des souris dans la maison en automne', x: 'Elles entrent par le moindre interstice quand il fait froid : voir [souris à Bry-sur-Marne](/souris/bry-sur-marne) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des rats attirés par les mangeoires ou le poulailler', x: 'Graines au sol, mangeoires, compost ouvert : voir [nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
      { t: 'Un rongeur dans un commerce ou un site d’activité', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles) et [nos services aux professionnels](/professionnels).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Bry-sur-Marne',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. À Bry, c’est donc le plus souvent au **propriétaire de la maison** de faire appel à une entreprise de dératisation ; pour un immeuble, au **syndic**.',
      'Pour des rats sur les quais, dans un parc ou sur la voie publique, alertez la **mairie de Bry-sur-Marne**. Les rats ne connaissent pas les clôtures : prévenir vos voisins aide à traiter le secteur.',
      'Nous intervenons aussi tout autour : [Le Perreux-sur-Marne](/deratisation/le-perreux-sur-marne), [Champigny-sur-Marne](/deratisation/champigny-sur-marne), [Villiers-sur-Marne](/deratisation/villiers-sur-marne), [Nogent-sur-Marne](/deratisation/nogent-sur-marne) et [Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Bry-sur-Marne ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison avec jardin, commerce ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Les bords de Marne attirent-ils les rats à Bry ?', a: 'L’eau et la végétation des berges sont favorables au surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Les maisons des quais doivent surveiller jardins, regards et soupiraux.' },
    { q: 'J’ai des trous dans ma pelouse : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'Mon compost ou mon poulailler attire-t-il les rats ?', a: 'Oui, s’ils donnent accès à la nourriture. Fermez le composteur, ramassez les graines le soir et rangez-les en bacs fermés (voir [rat dans le compost](/blog/rat-compost)).' },
    { q: 'Peut-on dératiser sans poison dans un jardin avec chien ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès. S’il faut un appât, il est placé dans des postes verrouillés.' },
    { q: 'Qui paie la dératisation d’une copropriété ?', a: 'Les parties communes relèvent du syndic. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Bry-sur-Marne ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [BRY_INSEE, BRY_WIKI, RSD_94, SPF_LEPTO],
}

// ── Cachan (23/11/2026) ──
const CACHAN_WIKI: Source = { label: 'Wikipédia, Cachan (vallée de la Bièvre, quartiers, logement, aqueducs)', url: 'https://fr.wikipedia.org/wiki/Cachan' }
const CACHAN_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94016, Cachan', url: 'https://geo.api.gouv.fr/communes?code=94016&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['cachan'] = {
  maj: '2026-11-23',
  accroche: 'Cachan s’étend d’un coteau à l’autre de la vallée de la Bièvre : immeubles en bas, pavillons sur les pentes. Nous traitons les deux, avec la même méthode : trouver le passage, puis le fermer.',
  societe: {
    titre: 'Société de dératisation à Cachan (94230) : d’un coteau à l’autre de la Bièvre',
    paras: [
      'Cachan compte **31 103 habitants** sur **2,79 km²**. La ville occupe **toute la largeur de la vallée de la Bièvre**, d’un coteau à l’autre, entre 42 et 111 mètres d’altitude. Au fond de la vallée, la rivière a longtemps été canalisée : un réseau d’**ouvrages enterrés** et de **collecteurs** que le **surmulot**, le rat d’égout, emprunte volontiers.',
      'Sur **10 828 résidences principales**, Cachan compte **75 % de logements collectifs** et **23 % de pavillons**, avec un parc social réparti entre **onze bailleurs**. Immeubles en fond de vallée, maisons sur les coteaux et à la **Cité-Jardins** : une société de dératisation y traite aussi bien des **caves d’immeuble** que des **jardins**.',
      'Nous intervenons à Cachan depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Cachan](/souris/cachan), [punaises de lit à Cachan](/punaises-de-lit/cachan) et [fourmis à Cachan](/fourmis/cachan).',
    ],
  },
  chiffres: [
    { valeur: '31 103', texte: 'habitants (population légale Insee), code postal 94230.', source: CACHAN_INSEE },
    { valeur: '75 %', texte: 'de logements collectifs et 23 % de pavillons, sur 10 828 résidences principales.', source: CACHAN_WIKI },
    { valeur: '11', texte: 'bailleurs sociaux se partagent 3 729 logements sociaux à Cachan.', source: CACHAN_WIKI },
    { valeur: '69 m', texte: 'de dénivelé entre le fond de la vallée de la Bièvre (42 m) et le haut des coteaux (111 m).', source: CACHAN_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Cachan : la ville quartier par quartier',
    intro: 'Cachan compte sept quartiers : le **Centre-ville**, le **Coteau**, la **Cité-Jardins**, la **Plaine-la Prairie**, la **Grange Ory**, **Saint-Jean** et **les Lumières**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le fond de vallée, la Plaine et la Prairie',
        texte: 'En bas de la ville, là où coulait la **Bièvre**, les immeubles et les rues reposent sur d’anciens ouvrages hydrauliques et des réseaux d’assainissement. Les rongeurs y circulent puis remontent par les **regards**, les **caves** et les **parkings**. Nous traitons au plus près de leur point d’entrée.',
        photo: { src: '/villes/cachan/aqueduc-de-la-vanne.jpg', alt: 'L’aqueduc de la Vanne traversant la vallée de la Bièvre à Cachan', legende: 'L’aqueduc de la Vanne traverse la vallée de la Bièvre, vu depuis le jardin panoramique : immeubles en bas, pavillons sur les coteaux.', credit: 'Ze miguel', licence: 'CC BY-SA 3.0', page: W + 'Aqueduc_de_la_Vanne.jpg' },
      },
      {
        nom: 'Le Coteau et la Cité-Jardins',
        texte: 'Sur les pentes, les **pavillons** avec jardin dominent, comme à la **Cité-Jardins**. Composteurs, abris, haies et vide sanitaires attirent les rongeurs : nous traitons les **terriers**, protégeons le compost et fermons les accès. Voir [rat dans le compost](/blog/rat-compost) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: { src: '/villes/cachan/chateau-des-arcs.jpg', alt: 'Le château des Arcs à Cachan, façade sud', legende: 'Le château des Arcs : sur les coteaux de Cachan, maisons anciennes et jardins.', credit: 'Patrbe', licence: 'CC BY-SA 4.0', page: W + 'Ch%C3%A2teau_des_Arcs_-_Cachan_-_fa%C3%A7ade_sud.jpg' },
      },
      {
        nom: 'Le Centre-ville et la gare Arcueil-Cachan',
        texte: 'Autour de la mairie et de la gare **Arcueil-Cachan** du **RER B**, commerces, restaurants et immeubles partagent **caves** et **locaux à déchets**. Pour un commerce, nous intervenons **hors des heures d’ouverture**, avec postes numérotés et **attestation**.',
        photo: { src: '/villes/cachan/gare-arcueil-cachan.jpg', alt: 'L’accès à la gare Arcueil-Cachan, rue de la Gare, à Cachan', legende: 'L’accès à la gare Arcueil-Cachan (RER B) : talus, murets et végétation au bord des voies.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Acc%C3%A8s_Gare_Arcueil_Cachan_Rue_Gare_-_Cachan_(FR94)_-_2026-10-18_-_1.jpg' },
      },
      {
        nom: 'La Grange Ory, Saint-Jean et les Lumières',
        texte: 'Ces quartiers mêlent résidences, logements sociaux et petits collectifs. Le traitement se fait avec le **bailleur** ou le **syndic**, sur les **parties communes** : caves, vide-ordures et locaux à poubelles, puis nous rebouchons les passages vers les logements.',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Cachan (94230) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble : caves, parkings, local à poubelles, gaines. Pavillon : jardin, abri, garage, vide sanitaire. Commerce : réserves et cuisine.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Cachan (94230) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans la cave ou le parking', x: 'Le signe d’une colonie dans les parties communes. Prévenez le syndic ou le bailleur par écrit : le traitement doit couvrir tout le sous-sol.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [souris à Cachan](/souris/cachan) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des terriers dans le jardin d’un pavillon', x: 'Sur les coteaux et à la Cité-Jardins : voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats).' },
      { t: 'Un rat qui sort des toilettes', x: 'En fond de vallée, le réseau d’assainissement est un chemin direct : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes).' },
      { t: 'Un rongeur dans un commerce ou une résidence étudiante', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Cachan',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. À Cachan, un pavillon se traite à la charge de son propriétaire ; les parties communes d’un immeuble, à celle du **syndic** ou du **bailleur**.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique ou dans un parc, alertez la **mairie de Cachan**.',
      'Nous intervenons aussi tout autour : [Arcueil](/deratisation/arcueil), [Villejuif](/deratisation/villejuif), [L’Haÿ-les-Roses](/deratisation/l-hay-les-roses), [Bagneux](/deratisation/bagneux), [Bourg-la-Reine](/deratisation/bourg-la-reine) et [Sceaux](/deratisation/sceaux).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Cachan ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon, commerce ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Pourquoi des rats dans le bas de Cachan ?', a: 'Le fond de la vallée de la Bièvre est parcouru par des réseaux enterrés que le surmulot emprunte ([mode de vie du rat](/blog/rat-mode-de-vie)). Il remonte ensuite par les regards, les caves et les parkings.' },
    { q: 'J’ai des trous dans mon jardin : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'Qui paie la dératisation d’une résidence sociale ?', a: 'Les parties communes relèvent du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Intervenez-vous dans les commerces du centre de Cachan ?', a: 'Oui, hors des heures d’ouverture, avec postes numérotés, registre et attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Cachan ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [CACHAN_INSEE, CACHAN_WIKI, RSD_94, SPF_LEPTO],
}

// ── Charenton-le-Pont (23/11/2026) ──
const CHARENTON_WIKI: Source = { label: 'Wikipédia, Charenton-le-Pont (quartiers, densité, logement, carrières, Bercy)', url: 'https://fr.wikipedia.org/wiki/Charenton-le-Pont' }
const CHARENTON_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94018, Charenton-le-Pont', url: 'https://geo.api.gouv.fr/communes?code=94018&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['charenton-le-pont'] = {
  maj: '2026-11-23',
  accroche: 'Entre le bois de Vincennes, la Seine et la Marne, sur d’anciennes carrières : à Charenton-le-Pont, presque tout le monde vit en immeuble, et les rongeurs passent par les sous-sols. Nous sommes vos voisins directs.',
  societe: {
    titre: 'Société de dératisation à Charenton-le-Pont (94220) : notre ville voisine',
    paras: [
      'Charenton-le-Pont compte **28 830 habitants** sur **1,85 km²**, soit plus de **15 000 habitants au km²**, l’une des densités les plus fortes du Val-de-Marne. En 2021, **97,8 % des logements** étaient des appartements. Pour les rats et les souris, c’est un réseau continu de **caves**, de **parkings**, de **gaines** et de **locaux à poubelles**.',
      'La ville est prise entre le **bois de Vincennes** au nord, la **Seine** et la **Marne** au sud, et traversée par l’**A4**. Son nom vient de l’extraction de la pierre : le sous-sol garde d’**anciennes carrières**, dont certaines ont encore été comblées en 2021 sous le square Jules-Noël. Eau, bois, sous-sols et grands axes : tout ce que le **surmulot** apprécie.',
      'Notre base est à **Saint-Maurice**, la commune juste à côté : nous sommes à Charenton en quelques minutes, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Charenton-le-Pont](/souris/charenton-le-pont), [cafards à Charenton-le-Pont](/cafards/charenton-le-pont), [punaises de lit à Charenton-le-Pont](/punaises-de-lit/charenton-le-pont) et [puces à Charenton-le-Pont](/puces/charenton-le-pont).',
    ],
  },
  chiffres: [
    { valeur: '28 830', texte: 'habitants (population légale Insee), code postal 94220.', source: CHARENTON_INSEE },
    { valeur: '97,8 %', texte: 'des logements sont des appartements (2021) : la quasi-totalité de la ville vit en immeuble.', source: CHARENTON_WIKI },
    { valeur: '15 349', texte: 'habitants au km², l’une des densités les plus élevées du Val-de-Marne.', source: CHARENTON_WIKI },
    { valeur: '2021', texte: 'comblement d’anciennes carrières souterraines sous le square Jules-Noël, par injection de coulis.', source: CHARENTON_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Charenton-le-Pont : la ville quartier par quartier',
    intro: 'La ville compte cinq quartiers : **Valmy**, **Bercy**, **Centre**, **Pasteur** et **Pont**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le Pont et les bords de Marne et de Seine',
        texte: 'Au sud, le quartier du **Pont**, qui doit son nom au pont de Charenton sur la Marne, et les rues riveraines longent la **Marne** et la **Seine**. Quais, berges et réseaux d’assainissement : c’est le chemin habituel du rat d’égout. Les immeubles proches de l’eau doivent surveiller **caves**, **regards** et **locaux à poubelles**.',
        photo: { src: '/villes/charenton-le-pont/marne-passerelle.jpg', alt: 'La Marne entre Charenton-le-Pont et Alfortville, vue depuis la passerelle', legende: 'La Marne vue depuis la passerelle d’Alfortville : à droite, les immeubles de Charenton au bord de l’eau.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Marne_vue_depuis_Passerelle_Alfortville_Charenton_Pont_6.jpg' },
      },
      {
        nom: 'Le Centre et l’ancien bourg des Carrières',
        texte: 'Autour de la mairie et de l’église, le centre ancien repose sur d’**anciennes carrières**. Caves profondes, vieux murs et réseaux : un rongeur repéré dans une boutique ou un hall vient souvent d’un **sous-sol voisin**. Nous inspectons, traitons, puis rebouchons les passages.',
        photo: { src: '/villes/charenton-le-pont/comblement-carrieres.jpg', alt: 'Panneau des travaux de comblement des carrières sous le square Jules-Noël à Charenton-le-Pont', legende: 'Travaux de comblement des carrières sous le square Jules-Noël, en 2021 : à Charenton, le sous-sol est creux par endroits.', credit: 'VVVCFFrance', licence: 'CC BY-SA 4.0', page: W + 'Travaux_de_comblement_de_carri%C3%A8res_sous_l%27ancien_S%C3%A9jour_du_Roi.jpg' },
      },
      {
        nom: 'Bercy, l’A4 et le centre commercial',
        texte: 'Le quartier **Bercy**, autour du centre commercial **Bercy 2** et de l’**autoroute A4**, mêle immeubles de grande hauteur, parkings, restaurants et anciennes zones d’entrepôts. Pour un commerce ou une résidence : postes **numérotés**, **registre**, **attestation**, et traitement des **parkings souterrains**.',
        photo: { src: '/villes/charenton-le-pont/autoroute-a4.jpg', alt: 'L’autoroute A4 à Charenton-le-Pont', legende: 'L’A4 traverse Charenton : talus, ouvrages et immeubles de grande hauteur.', credit: 'FrancoisFC', licence: 'CC BY-SA 3.0', page: W + 'Charenton_A4.jpg' },
      },
      {
        nom: 'Valmy, Pasteur et la lisière du bois de Vincennes',
        texte: 'Au nord, le long de l’**avenue de Gravelle**, les immeubles et hôtels particuliers bordent le **bois de Vincennes**. Les rongeurs vivent dans le bois et s’approchent des **locaux à poubelles** et des **soupiraux** des résidences. Nous traitons le pourtour des bâtiments et fermons les accès.',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Charenton-le-Pont (94220) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'L’enquête dans l’immeuble', x: 'Cuisine, gaines et plinthes chez vous ; caves, parkings et local à poubelles dans les parties communes : nous trouvons d’où viennent les rongeurs.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Charenton-le-Pont (94220) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des souris dans la cuisine d’un appartement', x: 'Le cas le plus fréquent dans une ville d’immeubles : voir [souris à Charenton-le-Pont](/souris/charenton-le-pont), [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [rat derrière l’électroménager](/blog/rat-piege-cuisine-electromenager).' },
      { t: 'Des rats dans la cave ou le parking', x: 'Le signe d’une colonie dans les sous-sols, souvent reliés entre immeubles. Prévenez le syndic par écrit : le traitement doit couvrir les parties communes.' },
      { t: 'Un rat qui sort des toilettes', x: 'Au bord de la Seine et de la Marne, le réseau d’assainissement est un chemin direct : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes).' },
      { t: 'Un rongeur dans un restaurant ou un commerce', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles), et [cafards à Charenton-le-Pont](/cafards/charenton-le-pont).' },
      { t: 'Des bruits dans les murs ou le plafond', x: 'Dans le bâti ancien, les rongeurs circulent dans les cloisons et les planchers : voir [rat dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Charenton-le-Pont',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. À Charenton, où presque tout le monde vit en copropriété, c’est le plus souvent au **syndic** de faire traiter les parties communes, et à chacun son logement.',
      'Locataire, prévenez votre propriétaire **par écrit**, avec photos. Pour des rats sur la voie publique, sur les quais ou dans un square, alertez la **mairie de Charenton-le-Pont** ; pour le bois de Vincennes, la **Ville de Paris**.',
      'Nous intervenons aussi tout autour : [Saint-Maurice](/deratisation/saint-maurice), [Maisons-Alfort](/deratisation/maisons-alfort), [Alfortville](/deratisation/alfortville), [Ivry-sur-Seine](/deratisation/ivry-sur-seine), [Paris 12e](/deratisation/paris-12), [Vincennes](/deratisation/vincennes) et [Saint-Mandé](/deratisation/saint-mande).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Charenton-le-Pont ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Commerce, restaurant ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Êtes-vous vraiment à côté de Charenton ?', a: 'Oui : notre base est à Saint-Maurice, la commune voisine. Nous intervenons 7j/7, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
    { q: 'J’ai des souris dans mon appartement : faut-il traiter tout l’immeuble ?', a: 'Souvent, oui. Si elles viennent des caves ou des gaines, nous traitons votre logement et conseillons au syndic de traiter les parties communes ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).' },
    { q: 'Les anciennes carrières favorisent-elles les rats ?', a: 'Un sous-sol ancien, avec caves profondes et vieux réseaux, offre des abris aux rongeurs. Le traitement se fait au plus près des points d’entrée, puis nous rebouchons.' },
    { q: 'Qui paie la dératisation des caves d’une copropriété ?', a: 'Le syndicat des copropriétaires, par le syndic. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Intervenez-vous dans les restaurants de Charenton et de Bercy 2 ?', a: 'Oui, hors des heures d’ouverture, avec postes numérotés, registre et attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    { q: 'Peut-on dératiser sans poison dans un appartement avec chat ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès. S’il faut un appât, il est placé dans des postes verrouillés.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
  ],
  sources: [CHARENTON_INSEE, CHARENTON_WIKI, RSD_94, SPF_LEPTO],
}

// ── Chennevières-sur-Marne (23/11/2026) ──
const CHENNEVIERES_WIKI: Source = { label: 'Wikipédia, Chennevières-sur-Marne (coteaux, Marne et îles, quartiers, logement)', url: 'https://fr.wikipedia.org/wiki/Chennevi%C3%A8res-sur-Marne' }
const CHENNEVIERES_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94019, Chennevières-sur-Marne', url: 'https://geo.api.gouv.fr/communes?code=94019&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['chennevieres-sur-marne'] = {
  maj: '2026-11-23',
  accroche: 'Des coteaux classés au-dessus de la Marne, deux îles, des pavillons et le Bois-l’Abbé : à Chennevières-sur-Marne, les rats montent de la rivière vers les jardins. Nous les arrêtons.',
  societe: {
    titre: 'Société de dératisation à Chennevières-sur-Marne (94430) : des coteaux au-dessus de la Marne',
    paras: [
      'Chennevières-sur-Marne compte **18 710 habitants** sur **5,22 km²**. La ville **surplombe la rive gauche de la Marne**, jusqu’à 104 mètres d’altitude, et ses **coteaux sont un site classé**. **Deux îles** font partie de la commune : l’**île des Vignerons** et l’**île d’Amour**. En bas, la rivière et ses berges, terrain du **surmulot** ; en haut, le plateau qui prolonge la plaine de la Brie.',
      'C’est une ville de **propriétaires** (57,6 % des ménages) et de **pavillons** avec jardin, sur les coteaux et sur le plateau, mais aussi d’ensembles collectifs comme le **Bois-l’Abbé**, quartier prioritaire partagé avec Champigny. Une société de dératisation y traite autant des **jardins** et des **vide sanitaires** que des **caves d’immeuble**.',
      'Nous intervenons à Chennevières depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Chennevières-sur-Marne](/souris/chennevieres-sur-marne), [punaises de lit à Chennevières-sur-Marne](/punaises-de-lit/chennevieres-sur-marne), [fourmis à Chennevières-sur-Marne](/fourmis/chennevieres-sur-marne) et [chenilles processionnaires à Chennevières-sur-Marne](/chenilles-processionnaires/chennevieres-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '18 710', texte: 'habitants (population légale Insee), code postal 94430.', source: CHENNEVIERES_INSEE },
    { valeur: '104 m', texte: 'd’altitude : la ville surplombe la rive gauche de la Marne, sur des coteaux classés.', source: CHENNEVIERES_WIKI },
    { valeur: '2 îles', texte: 'de la Marne sur la commune : l’île des Vignerons et l’île d’Amour.', source: CHENNEVIERES_WIKI },
    { valeur: '57,6 %', texte: 'des ménages sont propriétaires de leur logement : beaucoup de maisons avec jardin.', source: CHENNEVIERES_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Chennevières-sur-Marne : la ville quartier par quartier',
    intro: 'La ville compte six quartiers : **Moulin-Coteaux Sud**, **Bords de Marne**, **Centre-Ville-Belvédère**, **Paris Chennevières-le Fort-Mon Idée**, **Bois-l’Abbé** et **Hauts-de-Chennevières-les Bordes**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les Bords de Marne et les îles',
        texte: 'En bas des coteaux, les maisons des **bords de Marne**, près de l’île des Vignerons et de l’île d’Amour, sont les plus exposées : l’eau, les berges et la végétation sont le territoire préféré du rat. Nous contrôlons **soupiraux**, **regards** et pied des murs, et traitons les **terriers**.',
        photo: { src: '/villes/chennevieres-sur-marne/pissarro-la-marne-a-chennevieres.jpg', alt: 'La Marne à Chennevières, tableau de Camille Pissarro (1864-1865)', legende: 'La Marne à Chennevières, peinte par Camille Pissarro vers 1864 : les berges n’ont pas cessé d’attirer la faune.', credit: 'Camille Pissarro, Galeries nationales d’Écosse', licence: 'Domaine public', page: W + 'Camille_Pissarro_-_The_Marne_at_Chennevi%C3%A8res_-_Google_Art_Project.jpg' },
      },
      {
        nom: 'Les coteaux et le centre ancien',
        texte: 'Sur les **coteaux** classés et autour de l’**église Saint-Pierre**, les maisons anciennes ont jardins en pente, murets de pierre, **caves** et **soupiraux**. Les rongeurs y circulent à couvert : nous inspectons chaque ouverture et rebouchons après le traitement.',
        photo: { src: '/villes/chennevieres-sur-marne/eglise-saint-pierre.jpg', alt: 'Chevet de l’église Saint-Pierre de Chennevières-sur-Marne', legende: 'L’église Saint-Pierre, sur les hauteurs : autour, le bâti ancien des coteaux.', credit: 'Melusane', licence: 'CC BY-SA 3.0', page: W + 'Eglise_Ss_Pierre_et_Paul_de_Chennevi%C3%A8res.jpg' },
      },
      {
        nom: 'Le Bois-l’Abbé',
        texte: 'Partagé avec Champigny, ce **quartier prioritaire** rassemble de grands immeubles autour des mêmes **caves**, **vide-ordures** et **locaux à poubelles**. Le traitement se fait avec le **bailleur**, sur toutes les **parties communes**, puis nous rebouchons les passages vers les logements.',
        photo: { src: '/villes/chennevieres-sur-marne/bois-l-abbe-villa-ile-de-france.jpg', alt: 'Villa Île-de-France, quartier du Bois-l’Abbé à Chennevières-sur-Marne', legende: 'Villa Île-de-France, au Bois-l’Abbé : dans l’habitat collectif, caves et locaux à poubelles sont partagés.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Villa_%C3%8Ele_France_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2022-04-09_-_1.jpg' },
      },
      {
        nom: 'Les Hauts-de-Chennevières, les Bordes et le plateau',
        texte: 'Sur le plateau, vers la Brie, les **lotissements de pavillons** et la zone d’activités côtoient champs et espaces verts. Composteurs, abris, garages : à l’automne, les souris des champs cherchent la chaleur des maisons. Voir [rat dans le compost](/blog/rat-compost) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Chennevières-sur-Marne (94430) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes, des terriers ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le tour de la maison', x: 'Jardin, abri, garage, vide sanitaire, soupiraux côté Marne ; en résidence, caves, vide-ordures et local à poubelles.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Chennevières-sur-Marne (94430) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des terriers dans un jardin en pente', x: 'Trous au pied des murets, sous la terrasse ou l’abri : voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats).' },
      { t: 'Des souris dans la maison en automne', x: 'Près des champs du plateau, elles cherchent la chaleur : voir [souris à Chennevières-sur-Marne](/souris/chennevieres-sur-marne).' },
      { t: 'Des bruits sous le plancher ou dans les combles', x: 'Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire) et [rats dans les combles](/blog/rats-dans-les-combles).' },
      { t: 'Des rats dans la cave au Bois-l’Abbé', x: 'Le signe d’une colonie dans les parties communes. Prévenez le bailleur par écrit : le traitement doit couvrir tout le sous-sol.' },
      { t: 'Des rats attirés par les mangeoires ou le poulailler', x: 'Graines au sol, mangeoires, compost ouvert : voir [nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à Chennevières-sur-Marne',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. À Chennevières, c’est donc le plus souvent au **propriétaire de la maison** de faire appel à une entreprise de dératisation ; pour une résidence, au **bailleur** ou au **syndic**.',
      'Pour des rats sur les berges, dans un parc ou sur la voie publique, alertez la **mairie de Chennevières-sur-Marne**. Les rats ne connaissent pas les clôtures : prévenir vos voisins aide à traiter le secteur.',
      'Nous intervenons aussi tout autour : [Champigny-sur-Marne](/deratisation/champigny-sur-marne), [Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses), [Sucy-en-Brie](/deratisation/sucy-en-brie) et [Le Plessis-Trévise](/deratisation/le-plessis-trevise).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Chennevières-sur-Marne ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison avec jardin ou résidence : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Les bords de Marne attirent-ils les rats ?', a: 'L’eau et la végétation des berges sont favorables au surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Les maisons des bords de Marne doivent surveiller jardins, regards et soupiraux.' },
    { q: 'Pourquoi des souris chaque automne dans ma maison ?', a: 'Près des champs et des espaces verts du plateau, les souris cherchent la chaleur quand il fait froid. Nous trouvons et bouchons leurs entrées ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).' },
    { q: 'J’ai des trous dans mon jardin : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'J’habite au Bois-l’Abbé : qui paie la dératisation ?', a: 'Les parties communes relèvent du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Peut-on dératiser sans poison dans un jardin avec chien ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès. S’il faut un appât, il est placé dans des postes verrouillés.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Chennevières-sur-Marne ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [CHENNEVIERES_INSEE, CHENNEVIERES_WIKI, RSD_94, SPF_LEPTO],
}

// ── Chevilly-Larue (23/11/2026) ──
const CHEVILLY_WIKI: Source = { label: 'Wikipédia, Chevilly-Larue (secteurs, MIN de Rungis, logement, transports)', url: 'https://fr.wikipedia.org/wiki/Chevilly-Larue' }
const MIN_RUNGIS_WIKI: Source = { label: 'Wikipédia, Marché d’intérêt national de Rungis (situé sur Rungis et Chevilly-Larue)', url: 'https://fr.wikipedia.org/wiki/March%C3%A9_d%27int%C3%A9r%C3%AAt_national_de_Rungis' }
const CHEVILLY_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94021, Chevilly-Larue', url: 'https://geo.api.gouv.fr/communes?code=94021&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['chevilly-larue'] = {
  maj: '2026-11-23',
  accroche: 'La moitié nord du marché de Rungis, le plus grand marché de produits agricoles au monde, est à Chevilly-Larue. Autour, des cités, des pavillons et des commerces de bouche : un terrain que les rongeurs adorent.',
  societe: {
    titre: 'Société de dératisation à Chevilly-Larue (94550) : la ville du marché de Rungis',
    paras: [
      'Chevilly-Larue compte **19 826 habitants** sur **4,22 km²**, sur le **plateau de Longboyau**, sans aucun cours d’eau. Sa particularité : au centre de la commune se trouve **la moitié nord du marché d’intérêt national de Rungis**, partagé à parts presque égales avec Rungis. C’est le **plus grand marché de produits agricoles au monde**. Fruits, légumes, viandes, poissons, emballages : partout où l’on stocke et manipule de la nourriture, les rats et les souris cherchent à s’installer.',
      'De part et d’autre du marché, deux secteurs d’habitation : **Larue** à l’ouest, à dominante **pavillonnaire**, et **Chevilly** à l’est, avec l’ancien village, les cités des **Sorbiers** et de la **Saussaie** et le quartier de villas **Bretagne**. En 2022, **80,1 % des logements** étaient des appartements. Une société de dératisation y traite aussi bien des **entrepôts alimentaires** que des **caves** et des **jardins**.',
      'Nous intervenons à Chevilly-Larue depuis notre base de **Saint-Maurice**, 7 jours sur 7, pour les **particuliers** comme pour les **professionnels de l’alimentaire**.',
      'Nos autres pages pour la ville : [souris à Chevilly-Larue](/souris/chevilly-larue), [punaises de lit à Chevilly-Larue](/punaises-de-lit/chevilly-larue) et [fourmis à Chevilly-Larue](/fourmis/chevilly-larue).',
    ],
  },
  chiffres: [
    { valeur: '19 826', texte: 'habitants (population légale Insee), code postal 94550.', source: CHEVILLY_INSEE },
    { valeur: '1er', texte: 'marché de produits agricoles au monde : le MIN de Rungis, situé pour moitié à Chevilly-Larue.', source: MIN_RUNGIS_WIKI },
    { valeur: '80,1 %', texte: 'des logements sont des appartements (2022), sur 9 188 logements.', source: CHEVILLY_WIKI },
    { valeur: '5', texte: 'stations du tramway T7 dans la commune, et le métro 14 depuis 2024.', source: CHEVILLY_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Chevilly-Larue : la ville secteur par secteur',
    intro: 'Chevilly-Larue se découpe en **trois grands secteurs** : **Larue** à l’ouest, le **marché de Rungis** au centre et **Chevilly** à l’est. Voici ce que chacun implique pour une dératisation.',
    zones: [
      {
        nom: 'Le marché de Rungis et les entreprises alimentaires',
        texte: 'Au centre, la zone du **MIN** concentre entrepôts, quais de chargement, chambres froides et bennes de déchets alimentaires. C’est la principale concentration d’entreprises de la commune. Pour un grossiste, un transporteur ou un restaurant : **postes numérotés** autour des bâtiments, **plan de localisation**, **registre** des passages et **attestation** pour vos audits d’hygiène.',
      },
      {
        nom: 'Chevilly, le village et la RN7',
        texte: 'À l’est, autour de l’**église Sainte-Colombe**, ancien centre du village, et jusqu’à la **RN7**, maisons anciennes, commerces et immeubles se partagent **caves**, **cours** et **réseaux**. Un rongeur repéré dans une boutique vient souvent d’un sous-sol voisin.',
        photo: { src: '/villes/chevilly-larue/eglise-sainte-colombe.jpg', alt: 'L’église Sainte-Colombe de Chevilly-Larue', legende: 'L’église Sainte-Colombe, autrefois centre du village : autour, maisons anciennes et commerces.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + '%C3%89glise_Ste_Colombe_Chevilly_Larue_16.jpg' },
      },
      {
        nom: 'Les Sorbiers, la Saussaie et les résidences',
        texte: 'Construites pendant les Trente Glorieuses, notamment pour les employés des PTT, ces **cités** ont été réhabilitées ou reconstruites. Caves, vide-ordures et locaux à poubelles restent communs à de nombreux logements : le traitement se fait avec le **bailleur**, sur les **parties communes**.',
        photo: { src: '/villes/chevilly-larue/metro-14-tramway-t7.jpg', alt: 'La station Chevilly-Larue du métro 14, en correspondance avec le tramway T7', legende: 'La station Chevilly-Larue (métro 14 et tramway T7), ouverte en 2024 : un quartier en pleine transformation.', credit: 'Idris2000', licence: 'CC BY 4.0', page: W + 'Chevilly-Larue_M%C3%A9tro_14_Tramway_T7_2024_07.jpg' },
      },
      {
        nom: 'Larue, Bretagne et les pavillons',
        texte: 'À l’ouest, **Larue** et le quartier **Bretagne** sont faits de **pavillons** avec jardin. Composteurs, abris, garages : nous traitons les **terriers** et fermons l’accès au **vide sanitaire**. Voir [rat dans le compost](/blog/rat-compost) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: { src: '/villes/chevilly-larue/chapelle-des-spiritains.jpg', alt: 'La chapelle des Spiritains à Chevilly-Larue', legende: 'La chapelle des Spiritains, héritage du séminaire installé à Chevilly : la ville garde de grands jardins et des pavillons.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Chapelle_Spiritains_Chevilly_Larue_5.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Chevilly-Larue (94550) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Logement : cuisine, gaines, plinthes. Cité : caves, vide-ordures, local à poubelles. Entrepôt alimentaire : quais, stockage, bennes et points d’entrée.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés et numérotés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide, près des denrées.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations, contrat de suivi pour les professionnels. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Chevilly-Larue (94550) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rongeurs dans un entrepôt ou une chambre froide', x: 'Emballages rongés, crottes près des palettes : postes numérotés à l’extérieur, pièges à l’intérieur près des denrées, registre et attestation. Voir [nos services aux professionnels](/professionnels).' },
      { t: 'Un rongeur dans un restaurant ou une cuisine', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
      { t: 'Des rats dans la cave ou au vide-ordures d’une cité', x: 'Le signe d’une colonie dans les parties communes. Prévenez le bailleur par écrit : le traitement doit couvrir tout le sous-sol.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [souris à Chevilly-Larue](/souris/chevilly-larue) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des terriers dans le jardin d’un pavillon', x: 'À Larue et à Bretagne : voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à Chevilly-Larue',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Un pavillon se traite à la charge de son propriétaire, une résidence à celle du **bailleur** ou du **syndic**, et un entrepôt à celle de l’**exploitant**.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique ou dans un parc, alertez la **mairie de Chevilly-Larue**.',
      'Nous intervenons aussi tout autour : [Rungis](/deratisation/rungis), [Thiais](/deratisation/thiais), [Fresnes](/deratisation/fresnes), [L’Haÿ-les-Roses](/deratisation/l-hay-les-roses), [Villejuif](/deratisation/villejuif) et [Vitry-sur-Seine](/deratisation/vitry-sur-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Chevilly-Larue ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Entrepôt, restaurant, pavillon ou résidence : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Intervenez-vous pour les entreprises du marché de Rungis ?', a: 'Oui : postes numérotés, plan de localisation, registre des passages et attestation pour vos audits, avec contrat de suivi si besoin (voir [nos services aux professionnels](/professionnels)).' },
    { q: 'Le marché de Rungis attire-t-il les rats vers les habitations ?', a: 'Les zones où l’on stocke de la nourriture attirent les rongeurs ([mode de vie du rat](/blog/rat-mode-de-vie)). Les logements proches doivent garder poubelles et caves bien fermées et signaler toute trace rapidement.' },
    { q: 'J’habite aux Sorbiers ou à la Saussaie : qui paie la dératisation ?', a: 'Les parties communes relèvent du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Peut-on dératiser sans poison près des denrées alimentaires ?', a: 'Oui : pièges mécaniques et [piège Ekomille sans raticide](/services/deratisation-ecologique) à l’intérieur, appâts uniquement en postes verrouillés à l’extérieur.' },
    { q: 'J’ai des trous dans mon jardin : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Chevilly-Larue ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [CHEVILLY_INSEE, CHEVILLY_WIKI, MIN_RUNGIS_WIKI, RSD_94, SPF_LEPTO],
}

// ── Fontenay-sous-Bois (23/11/2026) ──
const FONTENAY_WIKI: Source = { label: 'Wikipédia, Fontenay-sous-Bois (sources, carrières, quartiers, logement, Val de Fontenay)', url: 'https://fr.wikipedia.org/wiki/Fontenay-sous-Bois' }
const FONTENAY_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94033, Fontenay-sous-Bois', url: 'https://geo.api.gouv.fr/communes?code=94033&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['fontenay-sous-bois'] = {
  maj: '2026-11-23',
  accroche: 'Une ville de sources, d’anciennes carrières et d’anciens marais, entre le bois de Vincennes et le Val de Fontenay : à Fontenay-sous-Bois, le sous-sol est humide et les rongeurs le savent.',
  societe: {
    titre: 'Société de dératisation à Fontenay-sous-Bois (94120) : la ville des fontaines',
    paras: [
      'Fontenay-sous-Bois compte **53 757 habitants** sur **5,56 km²**, entre 44 et 111 mètres d’altitude, à la pointe du plateau de Belleville. La ville doit son nom à ses **nombreuses sources**, nées des couches d’**argile** à flanc de coteau. Le sous-sol a aussi été creusé par des **carrières de gypse et de calcaire**, exploitées jusqu’en 1928, et le nord-est était autrefois un **marais**. Humidité, galeries, réseaux : un terrain favorable au **surmulot**.',
      'La ville est très contrastée : des **maisons** qui bordent le **bois de Vincennes**, le **grand ensemble des Larris**, véritable « ville verticale », et le **Val de Fontenay**, premier pôle tertiaire de l’Est parisien. En 2021, **75,7 % des logements** étaient des appartements et **23,5 %** des maisons. Une société de dératisation y traite autant des **caves d’immeuble** que des **jardins** et des **bureaux**.',
      'Nous intervenons à Fontenay depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Fontenay-sous-Bois](/souris/fontenay-sous-bois), [cafards à Fontenay-sous-Bois](/cafards/fontenay-sous-bois), [punaises de lit à Fontenay-sous-Bois](/punaises-de-lit/fontenay-sous-bois) et [puces à Fontenay-sous-Bois](/puces/fontenay-sous-bois).',
    ],
  },
  chiffres: [
    { valeur: '53 757', texte: 'habitants (population légale Insee), code postal 94120.', source: FONTENAY_INSEE },
    { valeur: '1928', texte: 'fin de l’exploitation des carrières de gypse et de calcaire sous la commune.', source: FONTENAY_WIKI },
    { valeur: '160 ha', texte: 'pour le pôle d’affaires du Val de Fontenay, avec bureaux et centre commercial régional.', source: FONTENAY_WIKI },
    { valeur: '75,7 %', texte: 'des logements sont des appartements et 23,5 % des maisons (2021).', source: FONTENAY_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Fontenay-sous-Bois : la ville secteur par secteur',
    intro: 'Fontenay juxtapose des quartiers très différents : **Fontenay-Bois**, le **Plateau**, le **village**, les **Rigollots**, les **Larris** et le **Val de Fontenay**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le village, les sources et les fontaines',
        texte: 'Autour de la **mairie**, de l’église et du **marché Moreau-David**, le vieux Fontenay garde ses **fontaines**, ses caves anciennes et ses commerces de bouche. Sources, réseaux d’eau et sous-sols humides : nous contrôlons **regards**, **caves** et **soupiraux**, et intervenons dans les commerces **hors des heures d’ouverture**.',
        photo: { src: '/villes/fontenay-sous-bois/fontaine-des-rosettes.jpg', alt: 'La fontaine des Rosettes à Fontenay-sous-Bois', legende: 'La fontaine des Rosettes : Fontenay doit son nom à ses sources, et son sous-sol reste humide.', credit: 'Bruno Barral', licence: 'CC BY-SA 3.0', page: W + 'Fontaine_des_Rosettes_Fontenay.jpg' },
      },
      {
        nom: 'Le marché et les commerces de bouche',
        texte: 'Un marché, ce sont des déchets alimentaires chaque semaine, des cagettes et des bennes. Les commerces voisins doivent garder leurs **réserves** et **locaux à déchets** fermés. Pour un professionnel : postes **numérotés**, **registre** et **attestation** pour les contrôles d’hygiène.',
        photo: { src: '/villes/fontenay-sous-bois/marche-moreau-david.jpg', alt: 'Le marché Moreau-David à Fontenay-sous-Bois', legende: 'Le marché Moreau-David : autour des marchés, les déchets alimentaires attirent les rongeurs.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'March%C3%A9_Moreau_David_Fontenay_Bois_1.jpg' },
      },
      {
        nom: 'Les Larris et les grandes résidences',
        texte: 'Le **grand ensemble des Larris**, quartier prioritaire, partage **caves**, **vide-ordures** et **locaux à poubelles** entre des centaines de logements. Le traitement se fait avec le **bailleur**, sur toutes les **parties communes**, puis nous rebouchons les passages vers les appartements.',
        photo: { src: '/villes/fontenay-sous-bois/quartier-des-larris.jpg', alt: 'Vue sur le quartier des Larris à Fontenay-sous-Bois', legende: 'Le quartier des Larris vu depuis l’avenue Victor-Hugo : tours et pavillons se côtoient.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Vue_Quartier_Larris_depuis_Avenue_Victor_Hugo_Fontenay_Bois_4.jpg' },
      },
      {
        nom: 'Fontenay-Bois et la lisière du bois de Vincennes',
        texte: 'Au sud-ouest, les **maisons** et les villas qui jouxtent le **bois de Vincennes** ont jardin, cave et sous-sol. Les rongeurs du bois s’approchent des composteurs et des abris : nous traitons les **terriers** et fermons les accès. Voir [rat dans le compost](/blog/rat-compost).',
      },
      {
        nom: 'Le Val de Fontenay et les Alouettes',
        texte: 'À l’est, le **Val de Fontenay** concentre bureaux, centre commercial et gares des **RER A et E**. Pour un immeuble de bureaux ou un restaurant d’entreprise : dispositif **sécurisé**, **registre** et **attestation**. Voir [nos services aux professionnels](/professionnels).',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Fontenay-sous-Bois (94120) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble : caves, vide-ordures, local à poubelles. Maison : jardin, abri, sous-sol, vide sanitaire. Commerce ou bureaux : réserves, cuisines, locaux techniques.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Fontenay-sous-Bois (94120) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans une cave humide', x: 'Sur un sous-sol de sources et d’argile, les caves restent humides et attirent le surmulot. Nous traitons, rebouchons et conseillons sur l’aération et le rangement.' },
      { t: 'Des rats dans les parties communes aux Larris', x: 'Le signe d’une colonie au sous-sol. Prévenez le bailleur par écrit : le traitement doit couvrir tout l’immeuble.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [souris à Fontenay-sous-Bois](/souris/fontenay-sous-bois) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des terriers dans un jardin près du bois', x: 'Voir [le mode de vie du rat](/blog/rat-mode-de-vie), [la reproduction des rats](/blog/reproduction-des-rats) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).' },
      { t: 'Un rongeur dans un restaurant ou un commerce du marché', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles) et [cafards à Fontenay-sous-Bois](/cafards/fontenay-sous-bois).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à Fontenay-sous-Bois',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Une maison se traite à la charge de son propriétaire, une résidence à celle du **bailleur** ou du **syndic**.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique ou dans un square, alertez la **mairie de Fontenay-sous-Bois** ; pour le bois de Vincennes, la **Ville de Paris**.',
      'Nous intervenons aussi tout autour : [Vincennes](/deratisation/vincennes), [Montreuil](/deratisation/montreuil), [Nogent-sur-Marne](/deratisation/nogent-sur-marne), [Le Perreux-sur-Marne](/deratisation/le-perreux-sur-marne), [Saint-Mandé](/deratisation/saint-mande) et [Paris 12e](/deratisation/paris-12).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Fontenay-sous-Bois ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison, commerce, bureaux ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Pourquoi des rats dans les caves à Fontenay ?', a: 'Le sous-sol de Fontenay est riche en sources, en argile et en anciennes carrières : les caves restent humides, ce que le surmulot apprécie ([mode de vie du rat](/blog/rat-mode-de-vie)).' },
    { q: 'J’habite aux Larris : qui paie la dératisation ?', a: 'Les parties communes relèvent du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Intervenez-vous dans les bureaux du Val de Fontenay ?', a: 'Oui : dispositif sécurisé, postes numérotés, registre et attestation, avec contrat de suivi si besoin (voir [nos services aux professionnels](/professionnels)).' },
    { q: 'J’ai des trous dans mon jardin : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Fontenay-sous-Bois ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [FONTENAY_INSEE, FONTENAY_WIKI, RSD_94, SPF_LEPTO],
}

// ── Fresnes (23/11/2026) ──
const FRESNES_WIKI: Source = { label: 'Wikipédia, Fresnes (Bièvre, A6 et A86, grands ensembles, logement, centre pénitentiaire)', url: 'https://fr.wikipedia.org/wiki/Fresnes_(Val-de-Marne)' }
const FRESNES_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94034, Fresnes', url: 'https://geo.api.gouv.fr/communes?code=94034&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['fresnes'] = {
  maj: '2026-11-23',
  accroche: 'À Fresnes, la mairie a pris en 2026 un arrêté pour obliger chacun à lutter contre les rongeurs. Bièvre, autoroutes, grands ensembles et pavillons : voici comment nous vous aidons à le respecter.',
  societe: {
    titre: 'Société de dératisation à Fresnes (94260) : une ville qui a pris les rats au sérieux',
    paras: [
      'Fresnes compte **29 528 habitants** sur **3,55 km²**. En 2026, la Ville a pris l’**arrêté n° 2026-213** portant **obligation de lutte contre la prolifération des rongeurs**, qui rappelle l’article 119 du règlement sanitaire du Val-de-Marne : propriétaires, syndics, bailleurs et occupants doivent agir. Une société de dératisation vous permet d’être en règle, avec une **attestation** à la clé.',
      'La ville est traversée par la **Bièvre**, remise à l’air libre sur 200 mètres depuis 2003 dans le **parc des Prés de la Bièvre**, et par le **ru de Rungis**. Elle est aussi découpée par l’**A6** et l’**A86** : talus, ouvrages et terrains délaissés le long des voies sont autant de couloirs pour le **surmulot**.',
      'Côté habitat, Fresnes est surtout une ville d’**immeubles** : **85,4 % d’appartements** en 2019, avec de grands ensembles construits entre 1955 et 1967 (Tourvoie, Val de Bièvre, La Butte Fleurie, les Thibaudes…). Nous intervenons à Fresnes depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Fresnes](/souris/fresnes), [punaises de lit à Fresnes](/punaises-de-lit/fresnes) et [fourmis à Fresnes](/fourmis/fresnes).',
    ],
  },
  chiffres: [
    { valeur: '29 528', texte: 'habitants (population légale Insee), code postal 94260.', source: FRESNES_INSEE },
    { valeur: 'n° 2026-213', texte: 'arrêté de la Ville de Fresnes portant obligation de lutte contre la prolifération des rongeurs.', source: RSD_94 },
    { valeur: '200 m', texte: 'de Bièvre remise à l’air libre depuis 2003, dans le parc des Prés de la Bièvre.', source: FRESNES_WIKI },
    { valeur: '85,4 %', texte: 'des logements sont des appartements (2019), sur 12 004 logements.', source: FRESNES_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Fresnes : la ville secteur par secteur',
    intro: 'Les autoroutes **A6** et **A86** partagent Fresnes en plusieurs secteurs : la **plaine de Montjean** et les zones d’activités à l’est, l’**éco-quartier de la Cerisaie**, et à l’ouest les **quartiers résidentiels** nord et sud, autour du centre pénitentiaire. Voici ce que chacun implique pour une dératisation.',
    zones: [
      {
        nom: 'La Bièvre et le parc des Prés de la Bièvre',
        texte: 'Le long de la **Bièvre** et du **ru de Rungis**, l’eau, les berges et la végétation offrent au rat un refuge tout trouvé. Les immeubles et maisons proches doivent surveiller **regards**, **caves** et **soupiraux**, surtout après de fortes pluies.',
        photo: { src: '/villes/fresnes/bievre-pres-de-la-bievre.jpg', alt: 'La Bièvre dans le parc des Prés de la Bièvre à Fresnes', legende: 'La Bièvre à l’air libre dans le parc des Prés de la Bièvre : eau et berges boisées en pleine ville.', credit: 'VVVCFFrance', licence: 'CC BY-SA 4.0', page: W + 'Fresnes_Bi%C3%A8vre_dans_le_parc_des_pr%C3%A9s_de_la_Bi%C3%A8vre.jpg' },
      },
      {
        nom: 'Les grands ensembles du centre et du sud',
        texte: 'Le **Clos La Garenne**, le **Val de Bièvre**, les **Thibaudes** et les autres résidences partagent **caves**, **vide-ordures** et **locaux à poubelles** entre des centaines de logements. Le traitement se fait avec le **bailleur**, sur toutes les **parties communes**, puis nous rebouchons les passages vers les logements.',
      },
      {
        nom: 'Les autoroutes A6 et A86 et les zones d’activités',
        texte: 'Talus, bassins, délaissés et clôtures le long des **autoroutes** servent de couloirs aux rongeurs, jusqu’aux **parcs d’activités** Médicis et de la Cerisaie. Pour une entreprise : postes **numérotés**, **plan de localisation**, **registre** et **attestation**.',
        photo: { src: '/villes/fresnes/autoroute-a6.jpg', alt: 'L’autoroute A6 vue depuis un pont de Fresnes', legende: 'L’A6 vue depuis un pont de Fresnes : talus et ouvrages forment des couloirs pour les rongeurs.', credit: 'Lionel Allorge', licence: 'CC BY-SA 3.0', page: W + 'Highway_A6_France_2011_03.jpg' },
      },
      {
        nom: 'Le centre ancien, les parcs et les pavillons',
        texte: 'Autour de l’église Saint-Éloi, de la **ferme de Cottinville** (aujourd’hui écomusée) et du **parc André-Villette**, maisons anciennes et pavillons ont jardins, caves et abris. Nous traitons les **terriers** et fermons les accès. Voir [rat dans le compost](/blog/rat-compost) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: { src: '/villes/fresnes/parc-andre-villette.jpg', alt: 'Le parc André-Villette à Fresnes', legende: 'Le parc André-Villette, au centre : parcs et jardins attirent aussi les rongeurs.', credit: 'Lionel Allorge', licence: 'CC BY-SA 3.0', page: W + 'Fresnes_Parc_Andre_Villette_01.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Fresnes (94260) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble : caves, vide-ordures, local à poubelles. Maison : jardin, abri, vide sanitaire. Entreprise : quais, stockage, locaux techniques.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage, suivi et attestation', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations, attestation remise pour prouver que vous avez agi. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Fresnes (94260) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Un propriétaire qui doit se mettre en règle', x: 'Après un signalement ou un courrier de la mairie : nous traitons, rebouchons et remettons une **attestation d’intervention** qui prouve que vous avez agi, comme le demande l’arrêté.' },
      { t: 'Des rats dans la cave ou au vide-ordures', x: 'Le signe d’une colonie dans les parties communes. Prévenez le bailleur ou le syndic par écrit : le traitement doit couvrir tout le sous-sol.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [souris à Fresnes](/souris/fresnes) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des terriers dans un jardin', x: 'Voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats), qui explique pourquoi il ne faut pas attendre.' },
      { t: 'Un rongeur dans un commerce ou une entreprise', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles) et [nos services aux professionnels](/professionnels).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Fresnes',
    paras: [
      'À Fresnes, l’**arrêté municipal n° 2026-213** rappelle l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) : la lutte contre les rongeurs incombe aux **propriétaires**, **syndics**, **bailleurs**, **gestionnaires** et **occupants**. Une maison se traite à la charge de son propriétaire, les parties communes d’un immeuble à celle du **syndic** ou du **bailleur**.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique, dans un parc ou le long de la Bièvre, alertez la **mairie de Fresnes**.',
      'Nous intervenons aussi tout autour : [Antony](/deratisation/antony), [L’Haÿ-les-Roses](/deratisation/l-hay-les-roses), [Chevilly-Larue](/deratisation/chevilly-larue), [Rungis](/deratisation/rungis) et [Wissous](/deratisation/wissous).',
    ],
    contact: { label: 'Arrêté de la Ville de Fresnes n° 2026-213 portant obligation de lutte contre la prolifération des rongeurs.', lien: { href: 'https://www.fresnes94.fr/app/uploads/1/2026/07/2026-213-arrete-portant-obligation-de-lutte-contre-proliferation-rongeurs-fresnes.pdf', label: 'Lire l’arrêté (PDF)' } },
  },
  faq: [
    { q: 'Combien coûte une dératisation à Fresnes ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison, commerce, entreprise ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Que dit l’arrêté de Fresnes sur les rongeurs ?', a: 'L’arrêté municipal n° 2026-213 rappelle que la lutte contre les rongeurs est une obligation des propriétaires, syndics, bailleurs, gestionnaires et occupants, en application de l’article 119 du règlement sanitaire du Val-de-Marne ([nos chiffres et sources](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)).' },
    { q: 'Me remettez-vous une attestation ?', a: 'Oui, sur simple demande : une attestation d’intervention qui prouve que vous avez agi, à présenter à la mairie, à un syndic ou à un assureur.' },
    { q: 'La Bièvre attire-t-elle les rats à Fresnes ?', a: 'L’eau et les berges sont favorables au surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Les logements proches de la Bièvre et du ru de Rungis doivent surveiller regards, caves et soupiraux.' },
    { q: 'J’habite un grand ensemble : qui paie la dératisation ?', a: 'Les parties communes (caves, vide-ordures, local à poubelles) relèvent du bailleur ou du syndic. Signalez-lui le problème par écrit, avec photos et dates.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Fresnes ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [FRESNES_INSEE, FRESNES_WIKI, RSD_94, SPF_LEPTO],
}

// ── Gentilly (23/11/2026) ──
const GENTILLY_WIKI: Source = { label: 'Wikipédia, Gentilly (Bièvre couverte, quartiers, logement, autoroutes, transports)', url: 'https://fr.wikipedia.org/wiki/Gentilly_(Val-de-Marne)' }
const GENTILLY_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94037, Gentilly', url: 'https://geo.api.gouv.fr/communes?code=94037&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['gentilly'] = {
  maj: '2026-11-23',
  accroche: 'Collée à Paris, coupée par le périphérique et l’A6, posée sur une Bièvre enterrée : à Gentilly, les rongeurs circulent sous la ville. Nous traitons là où ils passent.',
  societe: {
    titre: 'Société de dératisation à Gentilly (94250) : une ville bâtie sur la Bièvre',
    paras: [
      'Gentilly compte **19 963 habitants** sur seulement **1,18 km²**, juste au sud de Paris, entre le **boulevard périphérique** et les branches **A6A et A6B** de l’autoroute. La **Bièvre** traverse la ville, mais son cours est **couvert sur toute la commune** ; seul un tronçon de **600 mètres** a été rouvert en 2022 avec Arcueil. Une rivière enterrée, ce sont des **collecteurs** et des **canalisations** : le chemin préféré du **surmulot**.',
      'Gentilly est une ville d’**immeubles** : **90,6 % d’appartements** en 2020, avec de grandes cités comme le **Chaperon-Vert**, **Gabriel-Péri**, **Frileuse** ou **Reine-Blanche**. Seuls le **Plateau** et le **Val-de-Bièvre** gardent un caractère **pavillonnaire**. Pour une société de dératisation, ce sont avant tout des **parties communes** à traiter.',
      'Nous intervenons à Gentilly depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Gentilly](/souris/gentilly), [punaises de lit à Gentilly](/punaises-de-lit/gentilly) et [fourmis à Gentilly](/fourmis/gentilly).',
    ],
  },
  chiffres: [
    { valeur: '19 963', texte: 'habitants (population légale Insee), code postal 94250.', source: GENTILLY_INSEE },
    { valeur: '1,18 km²', texte: 'de superficie : près de 17 000 habitants au km² (calcul sur les chiffres Insee).', source: GENTILLY_INSEE },
    { valeur: '600 m', texte: 'de Bièvre rouverts en 2022 avec Arcueil ; ailleurs, la rivière reste couverte.', source: GENTILLY_WIKI },
    { valeur: '90,6 %', texte: 'des logements sont des appartements (2020), sur 9 835 logements.', source: GENTILLY_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Gentilly : la ville quartier par quartier',
    intro: 'Gentilly se partage entre le **Chaperon-Vert**, la cité **Gabriel-Péri**, le quartier **Victor-Hugo**, la cité **Frileuse**, la cité **Reine-Blanche**, le **centre-ville**, le **Plateau** et le **Val-de-Bièvre**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le cours enterré de la Bièvre',
        texte: 'Sous les rues et les parcs, comme le **parc Picasso**, la Bièvre coule dans des ouvrages couverts. Les rongeurs y circulent et remontent par les **regards**, les **caves** et les **parkings** des immeubles voisins. Nous traitons au plus près du point d’entrée, puis nous rebouchons.',
        photo: { src: '/villes/gentilly/allee-rene-cassin-bievre.jpg', alt: 'L’allée René-Cassin, sur le cours de la Bièvre, à Gentilly', legende: 'L’allée René-Cassin suit le cours de la Bièvre, enterrée sous la ville.', credit: 'VVVCFFrance', licence: 'CC BY-SA 4.0', page: W + 'Gentilly_all%C3%A9e_Ren%C3%A9_Cassin_2.jpg' },
      },
      {
        nom: 'Les cités le long des autoroutes',
        texte: 'Le **Chaperon-Vert** (1 500 logements, partagé avec Arcueil), la cité **Gabriel-Péri** et la cité **Reine-Blanche** longent l’**A6A** et l’**A6B**. Talus, ouvrages et délaissés servent de couloirs aux rongeurs vers les **caves** et **locaux à poubelles**. Le traitement se fait avec le **bailleur**, sur toutes les **parties communes**.',
        photo: { src: '/villes/gentilly/a6a-passerelle-chaperon-vert.jpg', alt: 'L’autoroute A6a vue depuis la passerelle du Chaperon-Vert à Gentilly', legende: 'L’A6a vue depuis la passerelle du Chaperon-Vert : talus et ouvrages bordent les cités.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Autoroute_A6a_vue_depuis_Passerelle_Chaperon_Vert_-_Gentilly_(FR94)_-_2021-11-06_-_2.jpg' },
      },
      {
        nom: 'Le centre-ville, Frileuse et la gare',
        texte: 'Autour de la **mairie**, du marché de la cité **Frileuse** (les « 4 tours ») et de la gare **RER B**, commerces, restaurants et immeubles partagent **caves** et **locaux à déchets**. Nous intervenons dans les commerces **hors des heures d’ouverture**, avec **attestation**.',
        photo: { src: '/villes/gentilly/gare-rer-b-gentilly.jpg', alt: 'La gare RER B de Gentilly', legende: 'La gare de Gentilly (RER B) : voies ferrées et talus au cœur de la ville.', credit: 'ArséniureDeGallium', licence: 'CC BY-SA 2.5', page: W + 'RER_B-Gentilly1.jpg' },
      },
      {
        nom: 'Le Plateau et le Val-de-Bièvre',
        texte: 'Les deux quartiers **pavillonnaires** de la ville : le Plateau, vers Montrouge, et le Val-de-Bièvre, où se trouve aussi le siège de Sanofi. Jardins, abris et vide sanitaires : nous traitons les **terriers** et fermons les accès. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Gentilly (94250) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'L’enquête dans l’immeuble', x: 'Cuisine, gaines, plinthes chez vous ; caves, vide-ordures, parkings et local à poubelles dans les parties communes.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Gentilly (94250) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans la cave ou au vide-ordures', x: 'Le signe d’une colonie dans les parties communes. Prévenez le bailleur ou le syndic par écrit : le traitement doit couvrir tout le sous-sol.' },
      { t: 'Un rat qui sort des toilettes', x: 'Sur une rivière canalisée, le réseau d’assainissement est un chemin direct : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes).' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [souris à Gentilly](/souris/gentilly) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des bruits dans les murs ou le plafond', x: 'Voir [rat dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons) et [rats dans les combles](/blog/rats-dans-les-combles).' },
      { t: 'Un rongeur dans un commerce', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à Gentilly',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Dans les cités de Gentilly, c’est le **bailleur** qui organise la dératisation des parties communes ; dans une copropriété, le **syndic**.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique ou dans un parc, alertez la **mairie de Gentilly**.',
      'Nous intervenons aussi tout autour : [Arcueil](/deratisation/arcueil), [Le Kremlin-Bicêtre](/deratisation/le-kremlin-bicetre), [Villejuif](/deratisation/villejuif), [Montrouge](/deratisation/montrouge), [Paris 13e](/deratisation/paris-13) et [Paris 14e](/deratisation/paris-14).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Gentilly ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Commerce, pavillon ou résidence : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Pourquoi des rats à Gentilly alors que la Bièvre ne se voit pas ?', a: 'La Bièvre coule sous la ville dans des ouvrages couverts, reliés aux réseaux d’assainissement. Le surmulot y circule et remonte par les regards et les caves ([mode de vie du rat](/blog/rat-mode-de-vie)).' },
    { q: 'J’habite au Chaperon-Vert ou à Reine-Blanche : qui paie la dératisation ?', a: 'Les parties communes relèvent du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Intervenez-vous dans les commerces de Gentilly ?', a: 'Oui, hors des heures d’ouverture, avec postes numérotés, registre et attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Gentilly ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [GENTILLY_INSEE, GENTILLY_WIKI, RSD_94, SPF_LEPTO],
}

// ── Ivry-sur-Seine (23/11/2026) ──
const IVRY_WIKI: Source = { label: 'Wikipédia, Ivry-sur-Seine (quartiers, Ivry Confluences, carrières, logement, Syctom)', url: 'https://fr.wikipedia.org/wiki/Ivry-sur-Seine' }
const IVRY_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94041, Ivry-sur-Seine', url: 'https://geo.api.gouv.fr/communes?code=94041&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['ivry-sur-seine'] = {
  maj: '2026-11-23',
  accroche: 'Quais de Seine, anciennes carrières, grands chantiers à Ivry Confluences, cités et centre brutaliste : à Ivry-sur-Seine, les rongeurs ont mille chemins. Nous connaissons la ville, nous y avons déjà travaillé.',
  societe: {
    titre: 'Société de dératisation à Ivry-sur-Seine (94200) : une ville au bord de la Seine en pleine transformation',
    paras: [
      'Ivry-sur-Seine compte **65 064 habitants** sur **6,11 km²**, entre le **boulevard périphérique** au nord et la **Seine** à l’est, jusqu’à la confluence avec la Marne. Son sous-sol a été creusé de **carrières de calcaire grossier**, exploitées jusqu’au début du XXe siècle, et ses bords de Seine ont accueilli usines, entrepôts et réseaux. Eau, sous-sol et friches : un terrain que le **surmulot** connaît bien.',
      'Depuis 2008, le grand projet **Ivry Confluences** transforme l’ancien quartier industriel d’**Ivry-Port** : démolitions, terrassements et nouveaux immeubles. Les chantiers **dérangent les colonies** de rongeurs, qui se déplacent vers les bâtiments voisins. La ville compte **87,9 % d’appartements** et **plus de 8 800 logements HLM**.',
      'Nous connaissons Ivry : nous y avons traité une personne âgée contre les **punaises de lit**, jusque dans son **lit médicalisé**, un chantier filmé : [voir l’intervention à Ivry-sur-Seine](/blog/punaises-de-lit-ivry-sur-seine-personne-agee#video). Notre base de **Saint-Maurice** est à quelques minutes, de l’autre côté de la Seine.',
      'Nos autres pages pour la ville : [souris à Ivry-sur-Seine](/souris/ivry-sur-seine), [cafards à Ivry-sur-Seine](/cafards/ivry-sur-seine), [punaises de lit à Ivry-sur-Seine](/punaises-de-lit/ivry-sur-seine) et [puces à Ivry-sur-Seine](/puces/ivry-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '65 064', texte: 'habitants (population légale Insee), code postal 94200.', source: IVRY_INSEE },
    { valeur: '87,9 %', texte: 'des logements sont des appartements, sur 31 595 logements.', source: IVRY_WIKI },
    { valeur: '8 813', texte: 'logements HLM en 2019, soit 30,6 % des résidences principales.', source: IVRY_WIKI },
    { valeur: '2008', texte: 'lancement d’Ivry Confluences, grand chantier de 15 à 20 ans sur l’ancien Ivry-Port.', source: IVRY_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Ivry-sur-Seine : la ville quartier par quartier',
    intro: 'Ivry se partage entre le **Centre-ville**, **Ivry-Port**, **Louis-Bertrand-Mirabeau-Sémard**, **Marat-Parmentier**, **Monmousseau-Vérollot** et le **Petit-Ivry**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Ivry-Port, Ivry Confluences et les quais de Seine',
        texte: 'Entre les voies ferrées et la Seine, l’ancien quartier industriel se reconstruit. Les **chantiers** et les **démolitions** délogent les rats, qui cherchent refuge dans les **caves**, **parkings** et **locaux à poubelles** voisins. Les résidences neuves comme anciennes doivent fermer leurs accès dès les premières traces.',
        photo: { src: '/villes/ivry-sur-seine/ivry-confluences.jpg', alt: 'Le quartier Ivry Confluences en chantier, en 2022', legende: 'Ivry Confluences en 2022 : chantiers et terrassements délogent les colonies de rongeurs.', credit: 'Guillaume70', licence: 'CC BY-SA 4.0', page: W + 'Ivry_Confluences_Fabien_Gambetta.jpg' },
      },
      {
        nom: 'Le Centre-ville et les immeubles de Renaudie',
        texte: 'Autour de la **mairie** et du centre commercial **Jeanne-Hachette**, les immeubles en étoile de Jean Renaudie et Renée Gailhoustet (années 1970) multiplient terrasses plantées, **parkings**, **coursives** et **locaux techniques**. Les rongeurs y trouvent abris et passages : nous traitons les **parties communes** avec le **bailleur** ou le **syndic**.',
        photo: { src: '/villes/ivry-sur-seine/centre-ville-renaudie.jpg', alt: 'La mairie d’Ivry-sur-Seine et les immeubles du centre-ville', legende: 'La mairie et le centre-ville d’Ivry : immeubles des années 1970, parkings et locaux techniques.', credit: 'H4stings', licence: 'CC BY-SA 4.0', page: W + 'Mairie_d%27Ivry_et_centre_ville.jpg' },
      },
      {
        nom: 'Le plateau et les anciennes carrières',
        texte: 'Sur le plateau, vers Villejuif et le Kremlin-Bicêtre, le sous-sol garde d’**anciennes carrières**, comme la cave-carrière Delacroix, découverte en 1983 avenue du Général-Leclerc. Maisons, petits immeubles et caves profondes : nous inspectons **soupiraux**, **regards** et **caves**, puis rebouchons après le traitement.',
      },
      {
        nom: 'Le parc des Cormailles et les espaces verts',
        texte: 'Le **parc des Cormailles** et les grands espaces verts de la ville attirent les rongeurs vers les immeubles qui les bordent, surtout près des **poubelles**. Les résidences riveraines doivent garder leurs **locaux à déchets** fermés.',
        photo: { src: '/villes/ivry-sur-seine/parc-des-cormailles.jpg', alt: 'Le parc départemental des Cormailles à Ivry-sur-Seine', legende: 'Le parc des Cormailles : les espaces verts en pleine ville attirent aussi les rongeurs.', credit: 'Pascal3012', licence: 'CC BY-SA 3.0', page: W + 'Parc_des_Cormailles1.JPG' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Ivry-sur-Seine (94200) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'L’enquête dans l’immeuble', x: 'Cuisine, gaines, plinthes chez vous ; caves, parkings, coursives et local à poubelles dans les parties communes ; chantier voisin si besoin.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Ivry-sur-Seine (94200) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats apparus après un chantier voisin', x: 'Quand un terrain est terrassé ou un bâtiment démoli, la colonie cherche un nouvel abri. Prévenez votre syndic ou bailleur dès les premières traces : un traitement rapide évite l’installation.' },
      { t: 'Des rats dans la cave ou le parking', x: 'Le signe d’une colonie dans les parties communes. Le traitement doit couvrir tout le sous-sol, puis les accès sont fermés.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [souris à Ivry-sur-Seine](/souris/ivry-sur-seine) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Un rat qui sort des toilettes', x: 'Au bord de la Seine, le réseau d’assainissement est un chemin direct : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes).' },
      { t: 'Un rongeur dans un commerce ou un restaurant', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles) et [cafards à Ivry-sur-Seine](/cafards/ivry-sur-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à Ivry-sur-Seine',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. À Ivry, les parties communes se traitent à la demande du **bailleur** ou du **syndic** ; un chantier relève de son **maître d’ouvrage**.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique, sur les quais ou dans un parc, alertez la **mairie d’Ivry-sur-Seine**.',
      'Nous intervenons aussi tout autour : [Vitry-sur-Seine](/deratisation/vitry-sur-seine), [Alfortville](/deratisation/alfortville), [Charenton-le-Pont](/deratisation/charenton-le-pont), [Le Kremlin-Bicêtre](/deratisation/le-kremlin-bicetre), [Villejuif](/deratisation/villejuif), [Maisons-Alfort](/deratisation/maisons-alfort) et [Paris 13e](/deratisation/paris-13).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Ivry-sur-Seine ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Commerce, résidence ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Les chantiers d’Ivry Confluences font-ils venir les rats ?', a: 'Les démolitions et terrassements délogent les colonies, qui cherchent refuge dans les bâtiments voisins. Fermez caves et locaux à poubelles, et faites traiter dès les premières traces ([mode de vie du rat](/blog/rat-mode-de-vie)).' },
    { q: 'Avez-vous déjà travaillé à Ivry-sur-Seine ?', a: 'Oui, notamment chez une personne âgée contre les punaises de lit, jusque dans son lit médicalisé : [l’intervention est filmée](/blog/punaises-de-lit-ivry-sur-seine-personne-agee#video).' },
    { q: 'Qui paie la dératisation d’une résidence HLM ?', a: 'Les parties communes relèvent du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Ivry-sur-Seine ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [IVRY_INSEE, IVRY_WIKI, RSD_94, SPF_LEPTO],
}

// ── Joinville-le-Pont (24/11/2026) ──
const JOINVILLE_WIKI: Source = { label: 'Wikipédia, Joinville-le-Pont (Marne, îles, canal de Saint-Maur, quartiers, logement)', url: 'https://fr.wikipedia.org/wiki/Joinville-le-Pont' }
const JOINVILLE_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94042, Joinville-le-Pont', url: 'https://geo.api.gouv.fr/communes?code=94042&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['joinville-le-pont'] = {
  maj: '2026-11-24',
  accroche: 'Une ville coupée en deux par la Marne, avec deux îles, un canal, un port de plaisance et des guinguettes : à Joinville-le-Pont, l’eau est partout, et le rat aussi. Nous sommes juste à côté, à Saint-Maurice.',
  societe: {
    titre: 'Société de dératisation à Joinville-le-Pont (94340) : une ville traversée par la Marne',
    paras: [
      'Joinville-le-Pont compte **20 525 habitants** sur **2,29 km²**. La **Marne** la traverse en son milieu et la sépare en deux : **Joinville-le-Haut** à l’ouest, **Joinville-le-Bas** à l’est. L’**île Fanac** occupe le lit de la rivière, l’**île des Saints-Pères** est bordée par le **canal de Saint-Maur**, et le **ru de Polangis**, creusé pour les rameurs, serpente dans le quartier du même nom. Berges, quais, port de plaisance et réseaux : tout ce que le **surmulot** recherche.',
      'Autrefois lieu de **guinguettes** et de maisons de week-end au bord de l’eau, Joinville compte aujourd’hui **77,5 % d’appartements** et **22,2 % de maisons** (2022). Restaurants des quais, résidences et pavillons de Polangis : une société de dératisation y traite autant les **commerces au bord de l’eau** que les **caves** et les **jardins**.',
      'Notre base est à **Saint-Maurice**, la commune voisine : nous sommes à Joinville en quelques minutes, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Joinville-le-Pont](/souris/joinville-le-pont), [cafards à Joinville-le-Pont](/cafards/joinville-le-pont), [punaises de lit à Joinville-le-Pont](/punaises-de-lit/joinville-le-pont) et [puces à Joinville-le-Pont](/puces/joinville-le-pont).',
    ],
  },
  chiffres: [
    { valeur: '20 525', texte: 'habitants (population légale Insee), code postal 94340.', source: JOINVILLE_INSEE },
    { valeur: '2 îles', texte: 'sur la commune : l’île Fanac et l’île des Saints-Pères, bordée par le canal de Saint-Maur.', source: JOINVILLE_WIKI },
    { valeur: '130', texte: 'pavillons et plusieurs restaurants des bords de Marne démolis en 1971 pour construire l’A4.', source: JOINVILLE_WIKI },
    { valeur: '77,5 %', texte: 'des logements sont des appartements et 22,2 % des maisons (2022), sur 10 047 logements.', source: JOINVILLE_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Joinville-le-Pont : la ville quartier par quartier',
    intro: 'La Marne sépare **Joinville-le-Haut** (centre, Vautier, Canadiens, résidence Espérance, quai de la Marne) de **Joinville-le-Bas** (Polangis et Palissy). Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les quais de Marne, le pont et l’île Fanac',
        texte: 'Autour du **pont de Joinville**, des quais et de l’**île Fanac**, l’eau, les berges et le **port de plaisance** offrent au rat un habitat idéal. Les immeubles et maisons des quais doivent surveiller **caves**, **soupiraux** et **regards**, surtout quand la Marne monte.',
        photo: { src: '/villes/joinville-le-pont/pont-de-joinville-marne.jpg', alt: 'Le pont de Joinville sur la Marne', legende: 'Le pont de Joinville sur la Marne : quais, berges et port de plaisance au cœur de la ville.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Pont_Joinville_-_Joinville-le-Pont_(FR94)_-_2021-02-07_-_1.jpg' },
      },
      {
        nom: 'Les guinguettes et les restaurants du bord de l’eau',
        texte: 'Les restaurants des bords de Marne, comme la célèbre guinguette **Chez Gégène**, combinent terrasses, cuisines, réserves et déchets alimentaires au plus près de la rivière. Pour un restaurateur : postes **numérotés**, **registre**, **attestation** et passages **hors service**.',
        photo: { src: '/villes/joinville-le-pont/guinguette-chez-gegene.jpg', alt: 'La guinguette Chez Gégène à Joinville-le-Pont', legende: 'Chez Gégène, guinguette des bords de Marne : un restaurant au bord de l’eau demande une protection permanente.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Restaurant_Chez_G%C3%A9g%C3%A8ne_-_Joinville-le-Pont_(FR94)_-_2021-02-07_-_2.jpg' },
      },
      {
        nom: 'Polangis, Palissy et le ru de Polangis',
        texte: 'À **Joinville-le-Bas**, le quartier de **Polangis**, traversé par son petit canal, et celui de **Palissy** comptent de nombreux **pavillons** avec jardin. Eau, haies, composteurs et abris attirent les rongeurs : nous traitons les **terriers** et fermons l’accès au **vide sanitaire**. Voir [rat dans le compost](/blog/rat-compost).',
        photo: { src: '/villes/joinville-le-pont/eglise-sainte-anne-polangis.jpg', alt: 'L’église Sainte-Anne de Polangis à Joinville-le-Pont', legende: 'L’église Sainte-Anne de Polangis : un quartier de pavillons traversé par le ru de Polangis.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + '%C3%89glise_Ste_Anne_Polangis_Joinville_Pont_1.jpg' },
      },
      {
        nom: 'Le centre, les Canadiens et la lisière du bois de Vincennes',
        texte: 'À **Joinville-le-Haut**, le centre, le quartier **Vautier** et celui des **Canadiens**, en bordure du **bois de Vincennes**, mêlent immeubles, commerces et espaces verts ; l’**A4** traverse aussi la commune. Les rongeurs du bois et des talus s’approchent des **locaux à poubelles** et des **parkings** : le traitement se fait avec le **syndic**.',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Joinville-le-Pont (94340) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le chemin de l’eau', x: 'Quais : regards, soupiraux, caves. Pavillons de Polangis : jardin, abri, vide sanitaire. Restaurants : réserves, cuisine, local à déchets.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Joinville-le-Pont (94340) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans la cave d’un immeuble des quais', x: 'Quand la Marne monte, les rats quittent les berges pour les sous-sols. Nous traitons, puis fermons soupiraux et regards pour que cela ne recommence pas.' },
      { t: 'Un rongeur dans un restaurant ou une guinguette', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles) et [cafards à Joinville-le-Pont](/cafards/joinville-le-pont).' },
      { t: 'Des terriers dans un jardin de Polangis', x: 'Voir [le mode de vie du rat](/blog/rat-mode-de-vie), [la reproduction des rats](/blog/reproduction-des-rats) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [souris à Joinville-le-Pont](/souris/joinville-le-pont) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Un rat qui sort des toilettes', x: 'Au bord de l’eau, le réseau d’assainissement est un chemin direct : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Joinville-le-Pont',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Une maison se traite à la charge de son propriétaire, les parties communes d’un immeuble à celle du **syndic** ou du **bailleur**, un restaurant à celle de l’**exploitant**.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur les quais ou la voie publique, alertez la **mairie de Joinville-le-Pont** ; pour le bois de Vincennes, la **Ville de Paris**.',
      'Nous intervenons aussi tout autour : [Saint-Maurice](/deratisation/saint-maurice), [Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses), [Champigny-sur-Marne](/deratisation/champigny-sur-marne), [Nogent-sur-Marne](/deratisation/nogent-sur-marne), [Fontenay-sous-Bois](/deratisation/fontenay-sous-bois), [Vincennes](/deratisation/vincennes) et [Charenton-le-Pont](/deratisation/charenton-le-pont).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Joinville-le-Pont ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison, restaurant ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'La Marne fait-elle venir les rats à Joinville ?', a: 'Oui, les berges et l’eau sont l’habitat du surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Quand la rivière monte, il remonte vers les caves et les parkings des quais.' },
    { q: 'Intervenez-vous dans les restaurants et guinguettes des bords de Marne ?', a: 'Oui, hors service, avec postes numérotés, registre des passages et attestation pour vos contrôles d’hygiène.' },
    { q: 'J’ai des trous dans mon jardin à Polangis : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'Qui paie la dératisation d’une copropriété ?', a: 'Les parties communes relèvent du syndic. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Peut-on dératiser sans poison près de l’eau ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès. S’il faut un appât, il est placé dans des postes verrouillés.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Joinville-le-Pont ?', a: 'Oui : notre base de Saint-Maurice est voisine. Nous intervenons 7j/7, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [JOINVILLE_INSEE, JOINVILLE_WIKI, RSD_94, SPF_LEPTO],
}

// ── L'Haÿ-les-Roses (25/11/2026) ──
const LHAY_WIKI: Source = { label: 'Wikipédia, L’Haÿ-les-Roses (Bièvre, quartiers, quartiers prioritaires, logement)', url: 'https://fr.wikipedia.org/wiki/L%27Ha%C3%BF-les-Roses' }
const ROSERAIE_WIKI: Source = { label: 'Wikipédia, Roseraie du Val-de-Marne (1894, 3 300 variétés, 1,52 ha)', url: 'https://fr.wikipedia.org/wiki/Roseraie_du_Val-de-Marne' }
const LHAY_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94038, L’Haÿ-les-Roses', url: 'https://geo.api.gouv.fr/communes?code=94038&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['l-hay-les-roses'] = {
  maj: '2026-11-25',
  accroche: 'La ville des roses a aussi ses rats : une Bièvre en partie enterrée, des cités, des pavillons avec jardin et 40 hectares d’espaces verts. Nous traitons chaque secteur à sa manière.',
  societe: {
    titre: 'Société de dératisation à L’Haÿ-les-Roses (94240) : la ville des roses et de la Bièvre',
    paras: [
      'L’Haÿ-les-Roses, sous-préfecture du Val-de-Marne, compte **31 188 habitants** sur **3,90 km²**. Elle doit son nom à sa **roseraie**, la première roseraie moderne, fondée en 1894 par Jules Gravereaux, et compte environ **40 hectares d’espaces verts**. Elle est aussi traversée par la **Bièvre**, longtemps **enterrée** : remise au jour en 2016 sur **600 mètres** dans le parc La Fontaine, elle coule encore sous des jardins et des rues ailleurs. Ouvrages enterrés, berges et parcs : le chemin du **surmulot**.',
      'Côté habitat, la ville est mixte : **71,7 % d’appartements** et **25,6 % de maisons** en 2021, avec **cinq quartiers prioritaires** (Jardins Parisiens, Vallée-aux-Renards, Lebon-Hochart-Mermoz, les Sorbiers-Lallier…). Une société de dératisation y traite autant les **parties communes** des résidences que les **jardins** des pavillons.',
      'Nous intervenons à L’Haÿ-les-Roses depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à L’Haÿ-les-Roses](/souris/l-hay-les-roses), [punaises de lit à L’Haÿ-les-Roses](/punaises-de-lit/l-hay-les-roses) et [fourmis à L’Haÿ-les-Roses](/fourmis/l-hay-les-roses).',
    ],
  },
  chiffres: [
    { valeur: '31 188', texte: 'habitants (population légale Insee), code postal 94240.', source: LHAY_INSEE },
    { valeur: '600 m', texte: 'de Bièvre remis au jour en 2016 dans le parc La Fontaine ; ailleurs, la rivière reste enterrée.', source: LHAY_WIKI },
    { valeur: '40 ha', texte: 'd’espaces verts environ, dont la roseraie et ses 3 300 variétés de rosiers.', source: ROSERAIE_WIKI },
    { valeur: '5', texte: 'quartiers prioritaires de la ville en 2024, avec de grandes résidences collectives.', source: LHAY_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à L’Haÿ-les-Roses : la ville quartier par quartier',
    intro: 'La ville compte six quartiers : le **Centre**, le **Jardin Parisien**, **Lallier-Bicêtre**, les **Blondeaux**, le **Petit Robinson** et la **Vallée-aux-Renards**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'La vallée de la Bièvre et ses parcs',
        texte: 'Le long de l’**avenue Flouquet**, du parc La Fontaine et du parc de la Bièvre, la rivière coule tantôt à l’air libre, tantôt sous terre. Les maisons et immeubles du fond de vallée doivent surveiller **regards**, **caves** et **soupiraux** : c’est par là que remontent les rats.',
        photo: { src: '/villes/l-hay-les-roses/bievre-parc-la-fontaine.jpg', alt: 'La Bièvre remise à l’air libre le long de l’avenue Flouquet à L’Haÿ-les-Roses', legende: 'La Bièvre remise au jour dans le parc La Fontaine, le long de l’avenue Flouquet : eau et berges au pied des immeubles.', credit: 'VVVCFFrance', licence: 'CC BY-SA 4.0', page: W + 'L%27Ha%C3%BF-les-Roses_Bi%C3%A8vre_av._Flouquet_sud_3.jpg' },
      },
      {
        nom: 'Le Centre, la roseraie et les pavillons',
        texte: 'Autour du centre ancien, de l’église Saint-Léonard et de la **roseraie**, les **pavillons** avec jardin sont nombreux. Haies, massifs, composteurs et abris attirent les rongeurs : nous traitons les **terriers**, protégeons le compost et fermons l’accès au **vide sanitaire**. Voir [rat dans le compost](/blog/rat-compost).',
        photo: { src: '/villes/l-hay-les-roses/roseraie-du-val-de-marne.jpg', alt: 'Le dôme de la roseraie du Val-de-Marne à L’Haÿ-les-Roses', legende: 'Le dôme de la roseraie du Val-de-Marne : la ville compte une quarantaine d’hectares d’espaces verts.', credit: 'C. Potez-Delpuech', licence: 'CC BY-SA 3.0', page: W + 'Dome_roseraie.jpg' },
      },
      {
        nom: 'Les grandes résidences : Jardin Parisien, Lallier, Vallée-aux-Renards',
        texte: 'Les quartiers prioritaires (Jardins Parisiens, Vallée-aux-Renards, Lebon-Hochart-Mermoz, Sorbiers-Lallier) partagent **caves**, **vide-ordures** et **locaux à poubelles** entre des centaines de logements. Le traitement se fait avec le **bailleur**, sur toutes les **parties communes**, puis nous rebouchons les passages vers les logements.',
      },
      {
        nom: 'Le métro 14 et les nouveaux quartiers',
        texte: 'Autour de la station L’Haÿ-les-Roses de la **ligne 14**, le quartier se transforme. Quand il y a des **chantiers**, les terrassements délogent les colonies, qui cherchent refuge dans les **parkings** et **caves** voisins : il faut agir dès les premières traces.',
        photo: { src: '/villes/l-hay-les-roses/metro-ligne-14.jpg', alt: 'Entrée de la station L’Haÿ-les-Roses de la ligne 14', legende: 'La station L’Haÿ-les-Roses de la ligne 14 : un secteur en transformation, avec ses chantiers.', credit: 'Matgrt', licence: 'CC BY 4.0', page: W + 'Entr%C3%A9e_L%27Ha%C3%BF-les-Roses_(ligne_14).jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à L’Haÿ-les-Roses (94240) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes, des terriers ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Pavillon : jardin, abri, garage, vide sanitaire. Résidence : caves, vide-ordures, local à poubelles. Fond de vallée : regards et soupiraux.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à L’Haÿ-les-Roses (94240) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des terriers dans un jardin de pavillon', x: 'Trous au pied des murs, sous la terrasse ou l’abri : voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats).' },
      { t: 'Des rats dans la cave ou au vide-ordures', x: 'Le signe d’une colonie dans les parties communes. Prévenez le bailleur ou le syndic par écrit : le traitement doit couvrir tout le sous-sol.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [souris à L’Haÿ-les-Roses](/souris/l-hay-les-roses) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des bruits sous le plancher', x: 'Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire) et [rats dans les combles](/blog/rats-dans-les-combles).' },
      { t: 'Des rats attirés par les mangeoires ou le compost', x: 'Graines au sol, compost ouvert : voir [nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à L’Haÿ-les-Roses',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Un pavillon se traite à la charge de son propriétaire, une résidence à celle du **bailleur** ou du **syndic**.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique, dans un parc ou le long de la Bièvre, alertez la **mairie de L’Haÿ-les-Roses**.',
      'Nous intervenons aussi tout autour : [Chevilly-Larue](/deratisation/chevilly-larue), [Fresnes](/deratisation/fresnes), [Villejuif](/deratisation/villejuif), [Cachan](/deratisation/cachan), [Arcueil](/deratisation/arcueil), [Bourg-la-Reine](/deratisation/bourg-la-reine) et [Antony](/deratisation/antony).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à L’Haÿ-les-Roses ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon ou résidence : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'La Bièvre attire-t-elle les rats à L’Haÿ ?', a: 'Oui, à l’air libre comme sous terre, la rivière et ses ouvrages sont favorables au surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Le fond de vallée doit surveiller regards, caves et soupiraux.' },
    { q: 'J’ai des trous dans mon jardin : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'J’habite une résidence du Jardin Parisien ou de Lallier : qui paie ?', a: 'Les parties communes relèvent du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Peut-on dératiser sans poison dans un jardin avec chien ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès. S’il faut un appât, il est placé dans des postes verrouillés.' },
    { q: 'Les chantiers autour du métro 14 font-ils venir les rats ?', a: 'Les terrassements délogent les colonies, qui cherchent un nouvel abri dans les bâtiments voisins. Fermez caves et locaux à poubelles, et faites traiter dès les premières traces.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à L’Haÿ-les-Roses ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [LHAY_INSEE, LHAY_WIKI, ROSERAIE_WIKI, RSD_94, SPF_LEPTO],
}

// ── Le Kremlin-Bicêtre (25/11/2026) ──
const KB_WIKI: Source = { label: 'Wikipédia, Le Kremlin-Bicêtre (carrières, avenue de Fontainebleau, logement, transports)', url: 'https://fr.wikipedia.org/wiki/Le_Kremlin-Bic%C3%AAtre' }
const KB_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94043, Le Kremlin-Bicêtre', url: 'https://geo.api.gouv.fr/communes?code=94043&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['le-kremlin-bicetre'] = {
  maj: '2026-11-25',
  accroche: 'Collé à Paris, entre le périphérique, l’avenue de Fontainebleau et l’hôpital Bicêtre, sur d’anciennes carrières : au Kremlin-Bicêtre, presque tout le monde vit en immeuble, et les rongeurs passent par les sous-sols.',
  societe: {
    titre: 'Société de dératisation au Kremlin-Bicêtre (94270) : une ville dense aux portes de Paris',
    paras: [
      'Le Kremlin-Bicêtre compte **24 110 habitants** sur seulement **1,54 km²**, soit plus de **15 000 habitants au km²**. La ville touche Paris par le **boulevard périphérique** et l’**A6b**, et s’organise autour de l’**avenue de Fontainebleau**, ancienne grande route vers le sud, bordée d’immeubles et de commerces. Son histoire se confond avec celle de l’**hôpital de Bicêtre**, qui occupe une grande partie du territoire.',
      'Le sous-sol a été creusé de **carrières de calcaire grossier**, souterraines et à ciel ouvert, et de **carrières d’argile** dans la vallée. Aujourd’hui, **93,6 % des logements** sont des appartements (2020), dont **31,2 % de HLM**. Pour une société de dératisation, ce sont avant tout des **caves**, des **parkings** et des **locaux à poubelles** à traiter, souvent reliés d’un immeuble à l’autre.',
      'Nous intervenons au Kremlin-Bicêtre depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris au Kremlin-Bicêtre](/souris/le-kremlin-bicetre), [punaises de lit au Kremlin-Bicêtre](/punaises-de-lit/le-kremlin-bicetre), [fourmis au Kremlin-Bicêtre](/fourmis/le-kremlin-bicetre) et [puces au Kremlin-Bicêtre](/puces/le-kremlin-bicetre).',
    ],
  },
  chiffres: [
    { valeur: '24 110', texte: 'habitants (population légale Insee), code postal 94270.', source: KB_INSEE },
    { valeur: '1,54 km²', texte: 'de superficie : plus de 15 000 habitants au km² (calcul sur les chiffres Insee).', source: KB_INSEE },
    { valeur: '93,6 %', texte: 'des logements sont des appartements (2020), sur 13 170 logements.', source: KB_WIKI },
    { valeur: '31,2 %', texte: 'de logements HLM en 2020 (3 612 logements).', source: KB_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats au Kremlin-Bicêtre : la ville secteur par secteur',
    intro: 'De l’**avenue de Fontainebleau** au **périphérique**, des abords de l’**hôpital Bicêtre** aux résidences et au **parc Pinel**, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'L’avenue de Fontainebleau et les commerces',
        texte: 'Axe principal de la ville, l’**avenue de Fontainebleau** concentre immeubles, restaurants, commerces de bouche et le centre commercial **Okabé**. Réserves, cuisines et locaux à déchets attirent rats et souris. Pour un commerce : postes **numérotés**, **registre**, **attestation** et passages **hors des heures d’ouverture**.',
        photo: { src: '/villes/le-kremlin-bicetre/avenue-de-fontainebleau.jpg', alt: 'L’avenue de Fontainebleau au Kremlin-Bicêtre', legende: 'L’avenue de Fontainebleau : immeubles, commerces et restaurants sur l’axe principal de la ville.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Avenue_Fontainebleau_-_Le_Kremlin-Bic%C3%AAtre_(FR94)_-_2021-10-24_-_1.jpg' },
      },
      {
        nom: 'Les abords de l’hôpital Bicêtre et la ligne 14',
        texte: 'Autour du grand domaine hospitalier et de la station **Hôpital Bicêtre** de la **ligne 14**, résidences, commerces et chantiers se côtoient. Les terrassements délogent les colonies : les immeubles voisins doivent fermer **caves**, **soupiraux** et **locaux à poubelles** dès les premières traces.',
        photo: { src: '/villes/le-kremlin-bicetre/station-hopital-bicetre.jpg', alt: 'La station Hôpital Bicêtre de la ligne 14 au Kremlin-Bicêtre', legende: 'La station Hôpital Bicêtre (ligne 14), ouverte en 2024 : un secteur en pleine transformation.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Station_H%C3%B4pital_Bic%C3%AAtre_M%C3%A9tro_Paris_-_Le_Kremlin-Bic%C3%AAtre_(FR94)_-_2024-06-26_-_1.jpg' },
      },
      {
        nom: 'Le centre, la mairie et les anciennes carrières',
        texte: 'Autour de la **mairie** et de son jardin, immeubles anciens et petits collectifs reposent sur un sous-sol creusé par d’**anciennes carrières**. Caves profondes et vieux réseaux offrent des abris aux rongeurs : nous inspectons **soupiraux**, **regards** et **caves**, puis rebouchons.',
        photo: { src: '/villes/le-kremlin-bicetre/mairie-et-jardin.jpg', alt: 'La mairie du Kremlin-Bicêtre et son jardin', legende: 'La mairie et son jardin : autour, un bâti ancien sur d’anciennes carrières.', credit: 'Guillaume « Frozman » Calas', licence: 'CC BY 2.5', page: W + 'Kremlin-bicetre-france-mairie-02.jpg' },
      },
      {
        nom: 'Les résidences et le long du périphérique',
        texte: 'Près du **périphérique** et de l’**A6b**, les grandes résidences et HLM partagent **caves**, **vide-ordures** et **locaux à poubelles**. Talus et ouvrages routiers servent de couloirs aux rongeurs. Le traitement se fait avec le **bailleur**, sur toutes les **parties communes**.',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats au Kremlin-Bicêtre (94270) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'L’enquête dans l’immeuble', x: 'Cuisine, gaines, plinthes chez vous ; caves, parkings, vide-ordures et local à poubelles dans les parties communes.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur au Kremlin-Bicêtre (94270) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des souris dans la cuisine d’un appartement', x: 'Le cas le plus fréquent dans une ville d’immeubles : voir [souris au Kremlin-Bicêtre](/souris/le-kremlin-bicetre), [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [rat derrière l’électroménager](/blog/rat-piege-cuisine-electromenager).' },
      { t: 'Des rats dans la cave ou le parking', x: 'Le signe d’une colonie dans les sous-sols, souvent reliés entre immeubles. Prévenez le syndic ou le bailleur par écrit : le traitement doit couvrir les parties communes.' },
      { t: 'Des rats apparus après un chantier voisin', x: 'Quand un terrain est terrassé, la colonie cherche un nouvel abri. Agissez dès les premières traces pour éviter l’installation.' },
      { t: 'Un rongeur dans un restaurant ou un commerce', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
      { t: 'Des bruits dans les murs ou le plafond', x: 'Dans le bâti ancien, les rongeurs circulent dans les cloisons : voir [rat dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi au Kremlin-Bicêtre',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Au Kremlin-Bicêtre, les parties communes se traitent à la demande du **syndic** ou du **bailleur**, et chacun traite son logement.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique ou dans un parc, alertez la **mairie du Kremlin-Bicêtre**.',
      'Nous intervenons aussi tout autour : [Gentilly](/deratisation/gentilly), [Arcueil](/deratisation/arcueil), [Villejuif](/deratisation/villejuif), [Ivry-sur-Seine](/deratisation/ivry-sur-seine), [Vitry-sur-Seine](/deratisation/vitry-sur-seine) et [Paris 13e](/deratisation/paris-13).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation au Kremlin-Bicêtre ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Commerce, restaurant ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'J’ai des souris dans mon appartement : faut-il traiter tout l’immeuble ?', a: 'Souvent, oui. Si elles viennent des caves ou des gaines, nous traitons votre logement et conseillons au syndic de traiter les parties communes ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).' },
    { q: 'Les anciennes carrières favorisent-elles les rats ?', a: 'Un sous-sol ancien, avec caves profondes et vieux réseaux, offre des abris aux rongeurs ([mode de vie du rat](/blog/rat-mode-de-vie)). Le traitement se fait au plus près des points d’entrée, puis nous rebouchons.' },
    { q: 'Qui paie la dératisation d’une résidence HLM ?', a: 'Les parties communes relèvent du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Intervenez-vous dans les commerces de l’avenue de Fontainebleau ?', a: 'Oui, hors des heures d’ouverture, avec postes numérotés, registre et attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    { q: 'Peut-on dératiser sans poison dans un appartement avec chat ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès. S’il faut un appât, il est placé dans des postes verrouillés.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite au Kremlin-Bicêtre ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [KB_INSEE, KB_WIKI, RSD_94, SPF_LEPTO],
}

// ── Le Perreux-sur-Marne (25/11/2026) ──
const PERREUX_WIKI: Source = { label: 'Wikipédia, Le Perreux-sur-Marne (Marne, crue de 1910, logement, Parc du Perreux, transports)', url: 'https://fr.wikipedia.org/wiki/Le_Perreux-sur-Marne' }
const PERREUX_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94058, Le Perreux-sur-Marne', url: 'https://geo.api.gouv.fr/communes?code=94058&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['le-perreux-sur-marne'] = {
  maj: '2026-11-25',
  accroche: 'Pavillons, villas et jardins le long de la Marne, sur des terrains qui furent inondés en 1910 : au Perreux-sur-Marne, les rats montent de la rivière vers les maisons. Nous les arrêtons à l’entrée.',
  societe: {
    titre: 'Société de dératisation au Perreux-sur-Marne (94170) : une ville de maisons au bord de la Marne',
    paras: [
      'Le Perreux-sur-Marne compte **35 260 habitants** sur **3,96 km²**, entre 35 et 70 mètres d’altitude. La **Marne** borde la commune **à l’est et au sud**, face à Bry-sur-Marne et Champigny. Lors de la **crue de janvier 1910**, l’eau est montée de plus de **5 mètres** au-dessus de son lit et **un quart de la commune** s’est retrouvé sous les eaux pendant plusieurs semaines. Berges, caves et sous-sols proches de l’eau : un terrain que le **surmulot**, le rat d’égout, connaît bien.',
      'Le Perreux s’est construit à la fin du XIXe siècle avec l’arrivée du chemin de fer : des Parisiens y ont bâti **pavillons et villas**, souvent sur les terrains bas et inondables du sud, près de la gare. Aujourd’hui encore, **29,1 % des logements** sont des maisons individuelles et les logements sociaux sont peu nombreux. Pour une société de dératisation, Le Perreux, c’est d’abord des **jardins**, des **caves** et des **vide sanitaires** de maisons, et des **copropriétés** gérées par un syndic.',
      'Nous intervenons au Perreux depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris au Perreux-sur-Marne](/souris/le-perreux-sur-marne), [cafards au Perreux-sur-Marne](/cafards/le-perreux-sur-marne), [punaises de lit au Perreux-sur-Marne](/punaises-de-lit/le-perreux-sur-marne) et [chenilles processionnaires au Perreux-sur-Marne](/chenilles-processionnaires/le-perreux-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '35 260', texte: 'habitants (population légale Insee), code postal 94170.', source: PERREUX_INSEE },
    { valeur: '1/4', texte: 'de la commune sous les eaux lors de la crue de janvier 1910, pendant plusieurs semaines.', source: PERREUX_WIKI },
    { valeur: '29,1 %', texte: 'des logements sont des maisons individuelles, sur 16 032 logements.', source: PERREUX_WIKI },
    { valeur: '≈ 100', texte: 'pavillons dans le lotissement du Parc du Perreux, sur l’ancien domaine du château.', source: PERREUX_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats au Perreux-sur-Marne : la ville secteur par secteur',
    intro: 'Des **bords de Marne** au **Parc du Perreux**, des **terrains bas du sud** au **centre** et aux abords de la **gare RER E**, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les bords de Marne, du pont de Bry à la passerelle',
        texte: 'À l’est, le long de la Marne, entre le **pont de Bry** et la **passerelle de Bry**, les maisons ont souvent un jardin qui descend vers l’eau, un sous-sol et des **soupiraux**. Le surmulot remonte des berges par les jardins et les regards. Nous contrôlons chaque ouverture, traitons les **terriers** et posons des grilles.',
        photo: { src: '/villes/le-perreux-sur-marne/la-marne-pont-de-bry.jpg', alt: 'La Marne au pont de Bry, avec le repère de la crue de 1910 sur la pile', legende: 'La Marne au pont de Bry : la ligne rouge marque la hauteur de la crue de 1910 (39,07 m), bien au-dessus des jardins riverains.', credit: 'Georges Le Gars', licence: 'CC BY-SA 3.0', page: W + '4_la_Marne_au_Pont_de_Bry.JPG' },
      },
      {
        nom: 'Les terrains bas du sud, inondés en 1910',
        texte: 'Au sud, près de la Marne et de la limite avec Nogent, les quartiers bâtis sur des terrains bas ont été les plus touchés en 1910. Caves humides, vide sanitaires et réseaux y attirent les rongeurs, surtout après de fortes pluies. Nous inspectons les **sous-sols** et fermons les passages.',
        photo: { src: '/villes/le-perreux-sur-marne/crue-1910-zones-inondees.jpg', alt: 'Carte des zones du Perreux-sur-Marne inondées lors de la crue de 1910', legende: 'Les zones inondées en janvier 1910 (en vert), le long de la Marne : ce sont aussi les secteurs où les caves restent les plus humides.', credit: 'Georges Le Gars', licence: 'CC BY-SA 3.0', page: W + 'Crue_de_janvier_1910,_Le_Perreux,_zones_inond%C3%A9es.jpg' },
      },
      {
        nom: 'Le Parc du Perreux et les quartiers de villas',
        texte: 'Au cœur de la ville, le **Parc du Perreux**, lotissement d’une centaine de pavillons sur l’ancien domaine du château, et les rues de **villas** anciennes, dont plusieurs maisons Art nouveau, ont de grands jardins, des caves et des dépendances. Composteurs, abris et haies : nous traitons et fermons l’accès au **vide sanitaire**. Voir [rat dans le compost](/blog/rat-compost).',
        photo: { src: '/villes/le-perreux-sur-marne/villa-art-nouveau.jpg', alt: 'Villa Art nouveau avec jardin au Perreux-sur-Marne', legende: 'Une villa Art nouveau du Perreux : jardin, sous-sol et dépendances, autant de cachettes possibles pour les rongeurs.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Villa_Jacques_-_Le_Perreux-sur-Marne_(FR94)_-_2021-03-20_-_3.jpg' },
      },
      {
        nom: 'Le centre, la gare et les copropriétés',
        texte: 'Autour de la mairie, de l’église Saint-Jean-Baptiste et de la gare **Nogent-Le Perreux** (RER E), immeubles et commerces partagent **caves**, **cours** et **locaux à poubelles**. Le traitement des parties communes se fait avec le **syndic** ; pour un commerce, nous intervenons hors des heures d’ouverture, avec **attestation**.',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats au Perreux-sur-Marne (94170) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes, des terriers ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le tour de la maison', x: 'Jardin, abri, garage, sous-sol, vide sanitaire, soupiraux côté Marne ; en copropriété, caves et local à poubelles.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur au Perreux-sur-Marne (94170) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des terriers dans un jardin au bord de la Marne', x: 'Trous au pied des murs, sous la terrasse ou l’abri, coulées vers la rivière : nous traitons les galeries et fermons les accès. Voir [le mode de vie du rat](/blog/rat-mode-de-vie).' },
      { t: 'Des rats dans une cave humide après la pluie', x: 'Quand la Marne monte, les rats cherchent des abris plus hauts, souvent dans les caves et les sous-sols. Nous traitons, puis bouchons soupiraux et passages.' },
      { t: 'Des bruits sous le plancher ou dans les combles', x: 'Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire) et [rats dans les combles](/blog/rats-dans-les-combles).' },
      { t: 'Des souris dans la maison en automne', x: 'Elles entrent par le moindre interstice : voir [souris au Perreux-sur-Marne](/souris/le-perreux-sur-marne) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des rats attirés par les mangeoires ou le poulailler', x: 'Graines au sol, mangeoires, compost ouvert : voir [nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi au Perreux-sur-Marne',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Au Perreux, ville de maisons, c’est le plus souvent au **propriétaire** de faire appel à une entreprise de dératisation ; pour un immeuble, au **syndic**.',
      'Locataire, prévenez votre propriétaire **par écrit**, avec photos. Pour des rats sur les berges ou la voie publique, alertez la **mairie du Perreux-sur-Marne**. Les rats ne connaissent pas les clôtures : prévenir vos voisins aide à traiter le secteur.',
      'Nous intervenons aussi tout autour : [Nogent-sur-Marne](/deratisation/nogent-sur-marne), [Bry-sur-Marne](/deratisation/bry-sur-marne), [Champigny-sur-Marne](/deratisation/champigny-sur-marne), [Fontenay-sous-Bois](/deratisation/fontenay-sous-bois), [Villiers-sur-Marne](/deratisation/villiers-sur-marne) et [Joinville-le-Pont](/deratisation/joinville-le-pont).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation au Perreux-sur-Marne ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison avec jardin ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Les bords de Marne attirent-ils les rats au Perreux ?', a: 'Oui, l’eau et les berges sont le territoire du surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Les maisons proches de la rivière doivent surveiller jardins, regards et soupiraux.' },
    { q: 'Ma cave est humide et j’entends des rats : est-ce lié ?', a: 'Souvent. Les terrains bas du Perreux, inondés en 1910, gardent des caves humides où les rats trouvent abri. Nous traitons et bouchons les passages, et vous conseillons sur l’aération et le rangement.' },
    { q: 'J’ai des trous dans ma pelouse : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'Mon compost ou mes mangeoires attirent-ils les rats ?', a: 'Oui, s’ils donnent accès à la nourriture. Fermez le composteur, ramassez les graines le soir et rangez-les en bacs fermés (voir [rat dans le compost](/blog/rat-compost)).' },
    { q: 'Qui paie la dératisation d’une copropriété ?', a: 'Les parties communes relèvent du syndic. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Peut-on dératiser sans poison dans un jardin ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, si vous avez des enfants, des animaux ou un potager.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
  ],
  sources: [PERREUX_INSEE, PERREUX_WIKI, RSD_94, SPF_LEPTO],
}

// ── Le Plessis-Trévise (25/11/2026) ──
const PLESSIS_WIKI: Source = { label: 'Wikipédia, Le Plessis-Trévise (lotissements, Bois Saint-Martin, logement, transports)', url: 'https://fr.wikipedia.org/wiki/Le_Plessis-Tr%C3%A9vise' }
const BOIS_ST_MARTIN_WIKI: Source = { label: 'Wikipédia, Bois Saint-Martin (forêt sur Noisy-le-Grand, Le Plessis-Trévise, Villiers-sur-Marne)', url: 'https://fr.wikipedia.org/wiki/Bois_Saint-Martin' }
const PLESSIS_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94059, Le Plessis-Trévise', url: 'https://geo.api.gouv.fr/communes?code=94059&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['le-plessis-trevise'] = {
  maj: '2026-11-25',
  accroche: 'Une ville née de la forêt, lotie en pavillons avec jardin, au bord du Bois Saint-Martin : au Plessis-Trévise, souris et rats viennent des bois et des jardins. Nous protégeons votre maison.',
  societe: {
    titre: 'Société de dératisation au Plessis-Trévise (94420) : une ville de lotissements au bord des bois',
    paras: [
      'Le Plessis-Trévise compte **21 112 habitants** sur **4,32 km²**, sur le plateau, entre 88 et 111 mètres d’altitude. Au milieu du XIXe siècle, le territoire était **presque entièrement boisé** et ne comptait qu’une cinquantaine d’habitants. En 1857, les héritiers de la duchesse de Trévise font **lotir le domaine** : les grandes propriétés boisées deviennent peu à peu des quartiers de **pavillons**. Une partie du **Bois Saint-Martin** se trouve encore sur la commune.',
      'Cette histoire explique la plupart des appels que nous recevons : **jardins**, haies, abris, composteurs et **vide sanitaires** de maisons, au contact des espaces boisés. En 2018, **32 % des logements** étaient des maisons individuelles, le reste des appartements. À l’automne, quand il fait froid, les **souris** des bois et des jardins cherchent la chaleur des maisons.',
      'Nous intervenons au Plessis-Trévise depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris au Plessis-Trévise](/souris/le-plessis-trevise), [punaises de lit au Plessis-Trévise](/punaises-de-lit/le-plessis-trevise), [fourmis au Plessis-Trévise](/fourmis/le-plessis-trevise) et [chenilles processionnaires au Plessis-Trévise](/chenilles-processionnaires/le-plessis-trevise).',
    ],
  },
  chiffres: [
    { valeur: '21 112', texte: 'habitants (population légale Insee), code postal 94420.', source: PLESSIS_INSEE },
    { valeur: '1857', texte: 'début du lotissement de l’ancien domaine boisé, qui comptait alors une cinquantaine d’habitants.', source: PLESSIS_WIKI },
    { valeur: '32 %', texte: 'des logements sont des maisons individuelles (2018), sur 8 442 logements.', source: PLESSIS_WIKI },
    { valeur: 'Bois', texte: 'Saint-Martin : une forêt partagée entre Le Plessis-Trévise, Villiers-sur-Marne et Noisy-le-Grand.', source: BOIS_ST_MARTIN_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats au Plessis-Trévise : la ville secteur par secteur',
    intro: 'Des **lisières du Bois Saint-Martin** aux **lotissements pavillonnaires**, du **centre** et de l’**avenue Ardouin** aux résidences, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les lisières du Bois Saint-Martin',
        texte: 'Au nord, les maisons qui bordent le **Bois Saint-Martin** sont au contact direct d’un grand espace boisé. Mulots, souris et rats y vivent et s’approchent des **abris de jardin**, des **garages** et des **tas de bois**. Nous protégeons les points d’entrée de la maison et traitons les **terriers** du jardin.',
      },
      {
        nom: 'Les lotissements pavillonnaires',
        texte: 'La ville s’est construite par **lotissements successifs**, dès 1857 puis surtout dans les années 1970. Jardins, haies, composteurs, poulaillers et vide sanitaires : c’est là que nous intervenons le plus. Voir [rat dans le compost](/blog/rat-compost) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: { src: '/villes/le-plessis-trevise/chateau-des-tourelles.jpg', alt: 'Le château des Tourelles au Plessis-Trévise', legende: 'Le château des Tourelles, maison bourgeoise entourée de jardins : au Plessis-Trévise, les grandes propriétés ont laissé place aux pavillons.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Ch%C3%A2teau_Tourelles_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_2.jpg' },
      },
      {
        nom: 'Le centre-ville et les résidences',
        texte: 'Le cœur de ville, aménagé à partir de 1984, rassemble **résidences**, commerces et équipements. Caves, parkings et **locaux à poubelles** partagés : le traitement des parties communes se fait avec le **syndic** ou le **bailleur**, puis nous rebouchons les passages vers les logements.',
        photo: { src: '/villes/le-plessis-trevise/centre-ville.jpg', alt: 'Le centre-ville du Plessis-Trévise et ses résidences', legende: 'Le centre-ville et ses résidences : caves, parkings et locaux à poubelles à surveiller.', credit: 'besopha', licence: 'CC BY-SA 2.0', page: W + 'Le_Plessis-Tr%C3%A9vise_-_Centre_ville.jpg' },
      },
      {
        nom: 'L’avenue Ardouin, le marché et les commerces',
        texte: 'Sur l’**avenue Ardouin**, la **place du marché** et les commerces de bouche produisent des déchets alimentaires. Pour un commerçant : postes **numérotés**, **registre**, **attestation** et passages hors des heures d’ouverture.',
        photo: { src: '/villes/le-plessis-trevise/place-du-marche-avenue-ardouin.jpg', alt: 'La place du marché, avenue Ardouin, au Plessis-Trévise', legende: 'La place du marché, avenue Ardouin : autour des marchés, les déchets alimentaires attirent les rongeurs.', credit: 'Eunostos', licence: 'CC BY-SA 4.0', page: W + 'Place_du_march%C3%A9,_avenue_Ardouin,_Le_Plessis-Tr%C3%A9vise.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats au Plessis-Trévise (94420) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes, des terriers ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le tour de la maison', x: 'Jardin, haies, abri, garage, tas de bois, vide sanitaire ; en résidence, caves, parkings et local à poubelles.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur au Plessis-Trévise (94420) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des souris dans la maison dès les premiers froids', x: 'Près des bois, elles cherchent la chaleur à l’automne et passent par le moindre interstice : voir [souris au Plessis-Trévise](/souris/le-plessis-trevise) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des terriers dans le jardin', x: 'Trous au pied des murs, sous la terrasse ou l’abri : voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats).' },
      { t: 'Des bruits dans les combles ou le vide sanitaire', x: 'Voir [rats dans les combles](/blog/rats-dans-les-combles) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire). Nous trouvons l’entrée avant de traiter.' },
      { t: 'Des rongeurs attirés par le poulailler ou les mangeoires', x: 'Graines au sol, mangeoires, compost ouvert : voir [nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
      { t: 'Un rongeur dans un commerce du centre', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi au Plessis-Trévise',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Au Plessis-Trévise, ville de pavillons, c’est le plus souvent au **propriétaire** de faire appel à une entreprise de dératisation ; pour une résidence, au **syndic** ou au **bailleur**.',
      'Pour des rats sur la voie publique, dans un parc ou en lisière de bois, alertez la **mairie du Plessis-Trévise**. Les rongeurs ne connaissent pas les clôtures : prévenir vos voisins aide à traiter le secteur.',
      'Nous intervenons aussi tout autour : [Villiers-sur-Marne](/deratisation/villiers-sur-marne), [Champigny-sur-Marne](/deratisation/champigny-sur-marne), [Chennevières-sur-Marne](/deratisation/chennevieres-sur-marne) et [Pontault-Combault](/deratisation/pontault-combault).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation au Plessis-Trévise ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon avec jardin ou résidence : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Pourquoi des souris chaque automne dans ma maison ?', a: 'Près du Bois Saint-Martin et des jardins, les souris cherchent la chaleur quand il fait froid. Nous trouvons et bouchons leurs entrées ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).' },
    { q: 'Le Bois Saint-Martin fait-il venir les rongeurs ?', a: 'Un grand espace boisé abrite de nombreux rongeurs, qui s’approchent des maisons en lisière, surtout l’hiver. Abris, garages et tas de bois sont les premiers endroits à surveiller.' },
    { q: 'J’ai des trous dans ma pelouse : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'Mon poulailler attire-t-il les rats ?', a: 'Oui, s’il donne accès aux graines. Rangez-les en bacs fermés, ramassez les restes le soir et grillagez le bas du poulailler (voir [nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats)).' },
    { q: 'Qui paie la dératisation d’une résidence ?', a: 'Les parties communes relèvent du syndic ou du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Peut-on dératiser sans poison dans un jardin avec enfants ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès. S’il faut un appât, il est placé dans des postes verrouillés.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
  ],
  sources: [PLESSIS_INSEE, PLESSIS_WIKI, BOIS_ST_MARTIN_WIKI, RSD_94, SPF_LEPTO],
}

// ── Limeil-Brévannes (25/11/2026) ──
const LIMEIL_WIKI: Source = { label: 'Wikipédia, Limeil-Brévannes (forêt de la Grange, parcs, quartiers, hôpital Émile-Roux, Câble 1)', url: 'https://fr.wikipedia.org/wiki/Limeil-Br%C3%A9vannes' }
const LIMEIL_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94044, Limeil-Brévannes', url: 'https://geo.api.gouv.fr/communes?code=94044&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['limeil-brevannes'] = {
  maj: '2026-11-25',
  accroche: 'Une forêt de 110 hectares, des parcs, des quartiers neufs et des pavillons, entre le plateau de Limeil et le bas de Brévannes : à Limeil-Brévannes, les rongeurs ne manquent pas d’abris. Nous les en privons.',
  societe: {
    titre: 'Société de dératisation à Limeil-Brévannes (94450) : une ville entre forêt et quartiers neufs',
    paras: [
      'Limeil-Brévannes compte **27 406 habitants** sur **6,95 km²**. La commune est née de la réunion de deux villages : **Brévannes**, en bas de la ville, et **Limeil**, sur le plateau. Sa particularité : la **forêt de la Grange** couvre **110 hectares**, soit **18 % du territoire**. Classée forêt de protection et gérée par l’Office national des forêts, elle fait partie du massif de l’**Arc boisé**. Une forêt aussi proche des habitations, c’est un réservoir de **souris**, de **mulots** et de **rats** qui s’approchent des maisons à la mauvaise saison.',
      'La ville se transforme aussi : l’**écoquartier des Temps Durables**, le nouveau parc urbain du quartier **Saint-Martin** et, depuis 2025, le téléphérique **Câble 1** vers Créteil. Chantiers et terrassements délogent les colonies de rongeurs, qui cherchent un nouvel abri dans les bâtiments voisins. Pour une société de dératisation, Limeil-Brévannes, ce sont autant des **pavillons en lisière de bois** que des **résidences neuves** et des **parties communes**.',
      'Nous intervenons à Limeil-Brévannes depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Limeil-Brévannes](/souris/limeil-brevannes), [punaises de lit à Limeil-Brévannes](/punaises-de-lit/limeil-brevannes), [fourmis à Limeil-Brévannes](/fourmis/limeil-brevannes) et [chenilles processionnaires à Limeil-Brévannes](/chenilles-processionnaires/limeil-brevannes).',
    ],
  },
  chiffres: [
    { valeur: '27 406', texte: 'habitants (population légale Insee), code postal 94450.', source: LIMEIL_INSEE },
    { valeur: '110 ha', texte: 'pour la forêt de la Grange, soit 18 % du territoire, classée forêt de protection.', source: LIMEIL_WIKI },
    { valeur: '2,5 ha', texte: 'pour le parc Léon-Bernard, axe vert qui relie le haut et le bas de la ville depuis 2008.', source: LIMEIL_WIKI },
    { valeur: '2', texte: 'stations du téléphérique Câble 1 dans la commune : Plage Bleue et La Végétale Fontaine Saint-Martin.', source: LIMEIL_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Limeil-Brévannes : la ville secteur par secteur',
    intro: 'De la **forêt de la Grange** au **quartier Saint-Martin**, de l’**écoquartier des Temps Durables** au **parc de l’hôpital Émile-Roux**, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'La forêt de la Grange et ses lisières',
        texte: 'Avec 110 hectares de châtaigniers, de chênes et de bouleaux, la **forêt de la Grange** abrite de nombreux petits rongeurs. Les maisons en lisière voient arriver souris et mulots dès l’automne, dans les **garages**, les **abris de jardin** et les **tas de bois**. Nous protégeons les entrées de la maison et traitons le jardin.',
        photo: { src: '/villes/limeil-brevannes/foret-de-la-grange.jpg', alt: 'Allée de la forêt de la Grange à Limeil-Brévannes', legende: 'La forêt de la Grange, 110 hectares en pleine commune : un réservoir de petits rongeurs à deux pas des maisons.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Route_Grand_Wirtemberg_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg' },
      },
      {
        nom: 'Le quartier Saint-Martin et les résidences',
        texte: 'Quartier prioritaire de la ville, **Saint-Martin** rassemble des résidences autour des mêmes **caves**, **parkings** et **locaux à poubelles**. Le traitement se fait avec le **bailleur** sur toutes les **parties communes**, puis nous rebouchons les passages vers les logements.',
        photo: { src: '/villes/limeil-brevannes/quartier-saint-martin.jpg', alt: 'Rue du Docteur-Calmette dans le quartier Saint-Martin à Limeil-Brévannes', legende: 'Rue du Docteur-Calmette, quartier Saint-Martin : résidences avec caves et parkings partagés.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Rue_Docteur_Calmette_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg' },
      },
      {
        nom: 'L’écoquartier des Temps Durables et les quartiers neufs',
        texte: 'Les immeubles récents ont des **parkings souterrains**, des **locaux techniques** et des espaces verts au pied des bâtiments. Pendant les chantiers, les rongeurs délogés s’y installent vite. Il faut agir dès les premières traces, avec le **syndic** de la résidence.',
        photo: { src: '/villes/limeil-brevannes/ecoquartier-temps-durables.jpg', alt: 'Allée Blaise-Cendrars dans l’écoquartier des Temps Durables à Limeil-Brévannes', legende: 'L’écoquartier des Temps Durables : résidences récentes, parkings souterrains et espaces verts.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'All%C3%A9e_Blaise_Cendrars_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg' },
      },
      {
        nom: 'Brévannes, l’hôpital Émile-Roux et le Câble 1',
        texte: 'En bas de la ville, autour de l’**hôpital Émile-Roux** de l’AP-HP, installé dans l’ancien château de Brévannes et son parc arboré, et des nouvelles stations du **Câble 1**, on trouve pavillons, commerces et équipements. Parcs et talus offrent couvert aux rongeurs : les maisons voisines doivent surveiller jardins et soupiraux.',
        photo: { src: '/villes/limeil-brevannes/telepherique-cable-1.jpg', alt: 'Station du téléphérique Câble 1 à Limeil-Brévannes', legende: 'Une station du Câble 1, mis en service en 2025 : un secteur en pleine transformation.', credit: 'Matgrt', licence: 'CC BY-SA 4.0', page: W + 'C1_Limeil-Brevannes(2025).jpg' },
      },
      {
        nom: 'Le plateau de Limeil et les pavillons',
        texte: 'Sur le **plateau**, le vieux Limeil et ses quartiers de **pavillons** ont jardins, haies et composteurs. Nous traitons les **terriers** et fermons l’accès au **vide sanitaire**. Voir [rat dans le compost](/blog/rat-compost) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Limeil-Brévannes (94450) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes, des terriers ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Pavillon en lisière : garage, abri, tas de bois, vide sanitaire. Résidence : caves, parkings, local à poubelles. Chantier voisin : points d’entrée.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Limeil-Brévannes (94450) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des souris ou des mulots dans la maison à l’automne', x: 'Près de la forêt, ils cherchent la chaleur dès les premiers froids : voir [souris à Limeil-Brévannes](/souris/limeil-brevannes) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des rats dans les parkings d’une résidence neuve', x: 'Les chantiers voisins délogent les colonies. Prévenez le syndic par écrit dès les premières traces : le traitement doit couvrir tout le sous-sol.' },
      { t: 'Des rats dans la cave ou au local à poubelles', x: 'Le signe d’une colonie dans les parties communes : le bailleur ou le syndic organise le traitement, nous rebouchons ensuite les passages.' },
      { t: 'Des terriers dans le jardin', x: 'Voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats).' },
      { t: 'Des rongeurs attirés par le compost ou les mangeoires', x: 'Voir [rat dans le compost](/blog/rat-compost) et [nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à Limeil-Brévannes',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Un pavillon se traite à la charge de son propriétaire, une résidence à celle du **bailleur** ou du **syndic**, un chantier à celle de son **maître d’ouvrage**.',
      'Pour des rats sur la voie publique ou dans un parc, alertez la **mairie de Limeil-Brévannes** ; la forêt de la Grange est entretenue par l’**Office national des forêts**.',
      'Nous intervenons aussi tout autour : [Valenton](/deratisation/valenton), [Bonneuil-sur-Marne](/deratisation/bonneuil-sur-marne), [Créteil](/deratisation/creteil), [Boissy-Saint-Léger](/deratisation/boissy-saint-leger) et [Villeneuve-Saint-Georges](/deratisation/villeneuve-saint-georges).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Limeil-Brévannes ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon ou résidence : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'La forêt de la Grange fait-elle venir les rongeurs ?', a: 'Une forêt de 110 hectares abrite beaucoup de petits rongeurs, qui s’approchent des maisons en lisière à l’automne et l’hiver. Garages, abris et tas de bois sont à surveiller en priorité.' },
    { q: 'Souris ou mulot : quelle différence pour le traitement ?', a: 'Le mulot vit plutôt dehors et entre surtout à la mauvaise saison ; la souris s’installe durablement dans la maison. Dans les deux cas, nous trouvons et bouchons les entrées et posons des pièges adaptés.' },
    { q: 'J’habite une résidence neuve et je vois des rats : pourquoi ?', a: 'Les chantiers voisins délogent les colonies, qui cherchent un nouvel abri dans les parkings et locaux des immeubles récents. Signalez-le vite au syndic : un traitement rapide évite l’installation.' },
    { q: 'Qui paie la dératisation d’une résidence à Saint-Martin ?', a: 'Les parties communes relèvent du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Peut-on dératiser sans poison près d’un jardin ou d’un bois ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès. S’il faut un appât, il est placé dans des postes verrouillés.' },
    { q: 'J’ai des trous dans ma pelouse : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
  ],
  sources: [LIMEIL_INSEE, LIMEIL_WIKI, RSD_94, SPF_LEPTO],
}

// ── Nogent-sur-Marne (25/11/2026) ──
const NOGENT_WIKI: Source = { label: 'Wikipédia, Nogent-sur-Marne (coteau, Marne, port de plaisance, quartiers, logement, viaduc)', url: 'https://fr.wikipedia.org/wiki/Nogent-sur-Marne' }
const NOGENT_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94052, Nogent-sur-Marne', url: 'https://geo.api.gouv.fr/communes?code=94052&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['nogent-sur-marne'] = {
  maj: '2026-11-25',
  accroche: 'Un coteau qui descend vers la Marne, un port de plaisance, des guinguettes et le bois de Vincennes à l’ouest : à Nogent-sur-Marne, les rats ont l’eau, le bois et la ville. Nous connaissons le terrain, nous y sommes déjà intervenus.',
  societe: {
    titre: 'Société de dératisation à Nogent-sur-Marne (94130) : une ville en pente vers la Marne',
    paras: [
      'Nogent-sur-Marne compte **32 455 habitants** sur **2,80 km²**. La ville est bâtie **au flanc d’un coteau** qui domine une boucle de la **Marne**, entre 36 et 99 mètres d’altitude, avec beaucoup de rues en pente. Elle touche le **bois de Vincennes** à l’ouest et la Marne au sud, où se trouve le **port de plaisance**, deuxième d’Île-de-France avec **170 emplacements**. Eau, berges, bois et réseaux qui descendent vers la rivière : un terrain que le **surmulot** connaît bien.',
      'Côté habitat, Nogent est surtout une ville d’**appartements** (84,6 % au dernier détail publié), avec des maisons sur les coteaux et en bord de Marne. Restaurants des bords de l’eau, marché, résidences : une société de dératisation y traite autant des **commerces** que des **caves** et des **jardins**.',
      'Nous connaissons Nogent : nous y avons retiré un [nid de frelons dans une cheminée](/blog/nid-frelons-cheminee-nogent-sur-marne#video), un chantier filmé. Notre base de **Saint-Maurice** est à quelques minutes, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Nogent-sur-Marne](/souris/nogent-sur-marne), [cafards à Nogent-sur-Marne](/cafards/nogent-sur-marne), [punaises de lit à Nogent-sur-Marne](/punaises-de-lit/nogent-sur-marne) et [frelons à Nogent-sur-Marne](/destruction-nid-frelon/nogent-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '32 455', texte: 'habitants (population légale Insee), code postal 94130.', source: NOGENT_INSEE },
    { valeur: '170', texte: 'emplacements au port de plaisance, le deuxième d’Île-de-France après celui de l’Arsenal à Paris.', source: NOGENT_WIKI },
    { valeur: '63 m', texte: 'de dénivelé entre les bords de Marne (36 m) et le haut de la ville (99 m), près du fort de Nogent.', source: NOGENT_WIKI },
    { valeur: '6', texte: 'quartiers : Beauté Baltard, le Bois-Porte de Nogent, Nogent Village, Plaisance, le Port sous la Lune et les Viselets.', source: NOGENT_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Nogent-sur-Marne : la ville quartier par quartier',
    intro: 'Nogent compte six quartiers : **Beauté Baltard**, **le Bois-Porte de Nogent**, **Nogent Village**, **Plaisance** (avec les Maréchaux), **le Port sous la Lune** et **les Viselets**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le Port sous la Lune et les bords de Marne',
        texte: 'Au sud, le long de la Marne, du **port de plaisance** et des **guinguettes**, l’eau, les berges et les restaurants attirent les rats. Les immeubles et maisons des bords de l’eau doivent surveiller **caves**, **soupiraux** et **locaux à poubelles** ; les restaurants, leurs **réserves**.',
        photo: { src: '/villes/nogent-sur-marne/bords-de-marne-ile-de-beaute.jpg', alt: 'Les bords de Marne à Nogent-sur-Marne vus depuis le quartier de l’île de Beauté', legende: 'Les bords de Marne vus depuis l’île de Beauté : bateaux, berges boisées et guinguettes au bord de l’eau.', credit: 'Contributeur Wikimedia Commons', licence: 'CC BY-SA 1.0', page: W + 'Marne_Nogent.JPG' },
      },
      {
        nom: 'Beauté Baltard et le centre',
        texte: 'Autour du **pavillon Baltard**, du marché et des commerces du centre, la restauration et les commerces de bouche produisent des déchets toute la journée. Pour un professionnel : postes **numérotés**, **registre**, **attestation** et passages hors des heures d’ouverture.',
        photo: { src: '/villes/nogent-sur-marne/pavillon-baltard.jpg', alt: 'Le pavillon Baltard à Nogent-sur-Marne', legende: 'Le pavillon Baltard : autour, marché, commerces et restaurants du centre.', credit: 'Nogent94130', licence: 'CC BY-SA 3.0', page: W + 'Nogent-sur-Marne_Pavillon_Baltard_20110707.jpg' },
      },
      {
        nom: 'Nogent Village et les rues en pente',
        texte: 'Dans le vieux Nogent, autour de l’**église Saint-Saturnin**, les maisons anciennes à flanc de coteau ont des **caves**, de vieux murs et des jardins en pente. Les rongeurs y circulent à couvert : nous inspectons chaque ouverture et rebouchons après le traitement.',
        photo: { src: '/villes/nogent-sur-marne/eglise-saint-saturnin.jpg', alt: 'L’église Saint-Saturnin de Nogent-sur-Marne', legende: 'L’église Saint-Saturnin, au cœur du vieux Nogent : maisons anciennes, caves et jardins en pente.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + '%C3%89glise_Saint_Saturnin_-_Nogent-sur-Marne_(FR94)_-_2023-02-27_-_1.jpg' },
      },
      {
        nom: 'Le Bois-Porte de Nogent et le viaduc',
        texte: 'À l’ouest, en lisière du **bois de Vincennes**, et près du **viaduc** de 1854 qui franchit la vallée, immeubles et maisons côtoient espaces verts, talus ferroviaires et voies du **RER A**. Les rongeurs du bois et des talus s’approchent des **locaux à poubelles** et des jardins.',
        photo: { src: '/villes/nogent-sur-marne/viaduc-vers-1900.jpg', alt: 'Carte postale du viaduc de Nogent-sur-Marne vers 1900', legende: 'Le viaduc de Nogent vers 1900 : construit en 1854, il marque toujours le paysage de la ville.', credit: 'Carte postale ancienne, scan Claude Shoshany', licence: 'Domaine public', page: W + 'NOGENT_-_Vue_panoramique_du_Viaduc.jpg' },
      },
      {
        nom: 'Plaisance, les Maréchaux et les Viselets',
        texte: 'Au nord-est, vers le **fort de Nogent** et le point culminant de la ville, résidences et pavillons partagent caves, parkings et jardins. Le traitement des parties communes se fait avec le **syndic** ou le **bailleur**. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Nogent-sur-Marne (94130) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Bords de Marne : regards, soupiraux, caves. Coteau : murs, jardins en pente, vide sanitaire. Restaurant : réserves et cuisine.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Nogent-sur-Marne (94130) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Un rongeur dans un restaurant des bords de Marne', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles) et [cafards à Nogent-sur-Marne](/cafards/nogent-sur-marne).' },
      { t: 'Des rats dans la cave d’un immeuble proche de l’eau', x: 'Le signe d’une colonie dans les sous-sols. Prévenez le syndic par écrit : le traitement doit couvrir les parties communes.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [souris à Nogent-sur-Marne](/souris/nogent-sur-marne) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des terriers dans un jardin en pente', x: 'Vieux murs, haies et jardins en pente offrent des abris : voir [le mode de vie du rat](/blog/rat-mode-de-vie).' },
      { t: 'Un rat qui sort des toilettes', x: 'En bas du coteau, près de la Marne, le réseau d’assainissement est un chemin direct : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Nogent-sur-Marne',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Les parties communes d’un immeuble nogentais se traitent donc à la demande du **syndic** ; une maison ou un restaurant, à celle du propriétaire ou de l’exploitant.',
      'Locataire, prévenez votre propriétaire **par écrit**, avec photos. Pour des rats sur les quais ou la voie publique, alertez la **mairie de Nogent-sur-Marne** ; pour le bois de Vincennes, la **Ville de Paris**.',
      'Nous intervenons aussi tout autour : [Le Perreux-sur-Marne](/deratisation/le-perreux-sur-marne), [Fontenay-sous-Bois](/deratisation/fontenay-sous-bois), [Joinville-le-Pont](/deratisation/joinville-le-pont), [Champigny-sur-Marne](/deratisation/champigny-sur-marne), [Vincennes](/deratisation/vincennes), [Bry-sur-Marne](/deratisation/bry-sur-marne) et [Paris 12e](/deratisation/paris-12).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Nogent-sur-Marne ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Restaurant, maison ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Avez-vous déjà travaillé à Nogent-sur-Marne ?', a: 'Oui, notamment pour un nid de frelons dans une cheminée : [l’intervention est filmée](/blog/nid-frelons-cheminee-nogent-sur-marne#video). Notre base de Saint-Maurice est toute proche.' },
    { q: 'Le port et les bords de Marne attirent-ils les rats ?', a: 'Oui : l’eau, les berges et les restaurants sont favorables au surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Les immeubles proches doivent surveiller caves, soupiraux et locaux à poubelles.' },
    { q: 'Intervenez-vous dans les restaurants et guinguettes ?', a: 'Oui, hors service, avec postes numérotés, registre et attestation pour vos contrôles d’hygiène : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    { q: 'Qui paie la dératisation d’une copropriété ?', a: 'Les parties communes relèvent du syndic. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Le bois de Vincennes fait-il venir les rongeurs ?', a: 'Un grand espace boisé abrite des rongeurs, qui s’approchent des immeubles et maisons en lisière. Locaux à poubelles, caves et jardins sont à surveiller en priorité.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
  ],
  sources: [NOGENT_INSEE, NOGENT_WIKI, RSD_94, SPF_LEPTO],
}

// ── Orly (25/11/2026) ──
const ORLY_WIKI: Source = { label: 'Wikipédia, Orly (quartiers, grand ensemble, aéroport, bords de Seine, logement, transports)', url: 'https://fr.wikipedia.org/wiki/Orly' }
const ORLY_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94054, Orly', url: 'https://geo.api.gouv.fr/communes?code=94054&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['orly'] = {
  maj: '2026-11-25',
  accroche: 'Entre l’aéroport à l’ouest et la Seine à l’est, un grand ensemble, un vieux village et des quartiers pavillonnaires : à Orly, chaque secteur a ses rongeurs. Nous savons où les chercher.',
  societe: {
    titre: 'Société de dératisation à Orly (94310) : une ville entre aéroport et Seine',
    paras: [
      'Orly compte **24 658 habitants** sur **6,69 km²**. Une partie de son territoire est occupée par l’**aéroport de Paris-Orly**, à l’ouest ; à l’est, la commune touche la **Seine**, où les anciens terrains des bords de fleuve sont en renouvellement. Entre les deux : le **vieil Orly**, le **grand ensemble** et plusieurs quartiers de **pavillons**. Berges, friches, réseaux et zones d’activités : autant de terrains favorables au **surmulot**.',
      'Le **grand ensemble d’Orly** pèse lourd : la **Pierre au Prêtre** compte **1 138 logements sociaux**, les **Aviateurs** **1 564**, sans oublier les Navigateurs, les Hautes Bornes, Calmette ou les Tilleuls. En 2019, **80,4 % des logements** de la ville étaient des appartements. Pour une société de dératisation, ce sont avant tout des **caves**, des **vide-ordures** et des **locaux à poubelles** à traiter avec les bailleurs, et des **jardins** dans les quartiers pavillonnaires.',
      'Nous intervenons à Orly depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Orly](/souris/orly), [punaises de lit à Orly](/punaises-de-lit/orly) et [fourmis à Orly](/fourmis/orly).',
    ],
  },
  chiffres: [
    { valeur: '24 658', texte: 'habitants (population légale Insee), code postal 94310.', source: ORLY_INSEE },
    { valeur: '1 564', texte: 'logements sociaux aux Aviateurs, l’un des quartiers du grand ensemble d’Orly.', source: ORLY_WIKI },
    { valeur: '1 138', texte: 'logements sociaux à la Pierre au Prêtre, autre quartier du grand ensemble.', source: ORLY_WIKI },
    { valeur: '80,4 %', texte: 'des logements sont des appartements (2019), sur 9 946 logements.', source: ORLY_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Orly : la ville quartier par quartier',
    intro: 'Orly compte de nombreux quartiers : le **vieil Orly**, le **centre** autour de la place Gaston-Viens, le **grand ensemble** (Pierre au Prêtre, Aviateurs, Navigateurs, Hautes Bornes, Calmette, Tilleuls), les pavillons de **Georges-Méliès**, de la **Cité Jardin** et du **Bas Clos**, les **bords de Seine** et les zones d’activités. Voici ce que chaque secteur implique.',
    zones: [
      {
        nom: 'Le grand ensemble : Pierre au Prêtre, Aviateurs, Navigateurs',
        texte: 'À l’est et au nord-est, ces quartiers d’habitat collectif rassemblent des milliers de logements autour des mêmes **caves**, **vide-ordures** et **locaux à poubelles**, en pleine rénovation. Un traitement efficace couvre toutes les **parties communes**, en lien avec le **bailleur**, puis nous rebouchons les passages vers les logements.',
        photo: { src: '/villes/orly/vue-aerienne-grand-ensemble.jpg', alt: 'Vue aérienne des quartiers est d’Orly et du parc des sports du Grand-Godet', legende: 'Vue aérienne des quartiers est d’Orly, devant le parc des sports du Grand-Godet : le grand ensemble et ses espaces verts.', credit: 'Suaudeau', licence: 'CC BY-SA 4.0', page: W + 'Vue-aerienne-Orly-Grand-godet-Choisy-le-Roi-au-fond.jpg' },
      },
      {
        nom: 'Le vieil Orly et le centre',
        texte: 'Dans le **vieil Orly**, centre ancien de la ville, les maisons ont des **caves** et des murs anciens ; autour de la **place Gaston-Viens** et des gares du **RER C**, commerces et immeubles partagent sous-sols et locaux à déchets. Nous inspectons chaque ouverture et intervenons dans les commerces hors des heures d’ouverture.',
        photo: { src: '/villes/orly/ancienne-mairie-vieil-orly.jpg', alt: 'L’ancienne mairie dans le vieil Orly', legende: 'L’ancienne mairie, dans le vieil Orly : un centre ancien avec caves et vieux murs.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Ancienne_mairie_Orly_4.jpg' },
      },
      {
        nom: 'Le parc, Georges-Méliès, la Cité Jardin et le Bas Clos',
        texte: 'Les quartiers **pavillonnaires**, entre le centre et l’aéroport ou à l’est du centre ancien, ont jardins, abris et vide sanitaires, et le parc du **château** offre de grands espaces verts. Nous traitons les **terriers** et fermons les accès. Voir [rat dans le compost](/blog/rat-compost) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: { src: '/villes/orly/chateau-du-parc.jpg', alt: 'Le château du parc d’Orly', legende: 'Le château du parc d’Orly : parcs et jardins sont aussi des abris pour les rongeurs.', credit: 'besopha', licence: 'CC BY-SA 2.0', page: W + 'Le_ch%C3%A2teau_du_parc_d%27Orly_(94).jpg' },
      },
      {
        nom: 'Les bords de Seine et les zones d’activités',
        texte: 'À l’extrême est, les **bords de Seine** sont d’anciennes friches en renouvellement ; à l’ouest, les zones d’activités du **SENIA** et des **Chaudronniers** jouxtent l’aéroport. Entrepôts, quais de chargement et friches attirent les rongeurs : pour une entreprise, postes **numérotés**, **registre** et **attestation**. Voir [nos services aux professionnels](/professionnels).',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Orly (94310) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Grand ensemble : caves, vide-ordures, local à poubelles. Pavillon : jardin, abri, vide sanitaire. Entreprise : quais, stockage, locaux techniques.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Orly (94310) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans la cave ou au vide-ordures d’une cité', x: 'Le signe d’une colonie dans les parties communes. Prévenez le bailleur par écrit : le traitement doit couvrir tout le sous-sol, sinon les rats reviennent.' },
      { t: 'Des rats après des travaux de rénovation', x: 'Démolitions et chantiers délogent les colonies, qui cherchent refuge dans les bâtiments voisins. Agissez dès les premières traces.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [souris à Orly](/souris/orly) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des terriers dans le jardin d’un pavillon', x: 'Voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats).' },
      { t: 'Un rongeur dans un entrepôt ou un commerce', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles) et [nos services aux professionnels](/professionnels).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à Orly',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Dans le grand ensemble, c’est le **bailleur** qui organise la dératisation des parties communes ; un pavillon se traite à la charge de son propriétaire ; une entreprise, à celle de l’exploitant.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique ou dans un parc, alertez la **mairie d’Orly**.',
      'Nous intervenons aussi tout autour : [Choisy-le-Roi](/deratisation/choisy-le-roi), [Thiais](/deratisation/thiais), [Villeneuve-le-Roi](/deratisation/villeneuve-le-roi), [Villeneuve-Saint-Georges](/deratisation/villeneuve-saint-georges), [Rungis](/deratisation/rungis), [Ablon-sur-Seine](/deratisation/ablon-sur-seine) et [Paray-Vieille-Poste](/deratisation/paray-vieille-poste).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Orly ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon, entreprise ou résidence : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'J’habite aux Aviateurs ou à la Pierre au Prêtre : qui paie la dératisation ?', a: 'Les parties communes (caves, vide-ordures, local à poubelles) relèvent du bailleur. Signalez-lui le problème par écrit, avec photos et dates.' },
    { q: 'Les travaux de rénovation font-ils venir les rats ?', a: 'Les démolitions et chantiers délogent les colonies, qui cherchent un nouvel abri dans les immeubles voisins. Fermez caves et locaux à poubelles, et faites traiter dès les premières traces ([mode de vie du rat](/blog/rat-mode-de-vie)).' },
    { q: 'Intervenez-vous dans les entreprises proches de l’aéroport ?', a: 'Oui : postes numérotés, plan de localisation, registre des passages et attestation pour vos audits, avec contrat de suivi si besoin (voir [nos services aux professionnels](/professionnels)).' },
    { q: 'Qui paie la dératisation d’une copropriété ?', a: 'Les parties communes relèvent du syndic. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'J’ai des trous dans mon jardin : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
  ],
  sources: [ORLY_INSEE, ORLY_WIKI, RSD_94, SPF_LEPTO],
}

// ── Rungis (25/11/2026) ──
const RUNGIS_WIKI: Source = { label: 'Wikipédia, Rungis (MIN, zone Icade, village, plaine de Montjean, logement, transports)', url: 'https://fr.wikipedia.org/wiki/Rungis' }
const RUNGIS_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94065, Rungis', url: 'https://geo.api.gouv.fr/communes?code=94065&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['rungis'] = {
  maj: '2026-11-25',
  accroche: 'Un petit village de 5 600 habitants entouré du plus grand marché de produits frais au monde, d’une zone d’affaires de 350 entreprises et de la plaine de Montjean : à Rungis, la dératisation concerne autant les pavillons que les professionnels.',
  societe: {
    titre: 'Société de dératisation à Rungis (94150) : un village au cœur d’un pôle économique',
    paras: [
      'Rungis ne compte que **5 611 habitants** sur **4,20 km²**, mais la commune est connue dans le monde entier pour son **marché d’intérêt national**, le plus grand marché de produits frais au monde, partagé avec Chevilly-Larue. Elle accueille aussi la zone d’activités **Icade** (ancien Silic) : **350 entreprises** et **12 000 emplois** sur **63 hectares**, le centre commercial **Belle Épine**, une plateforme logistique et une zone hôtelière, à deux kilomètres de l’aéroport d’Orly. Denrées, entrepôts, quais et bennes : un milieu où les rongeurs trouvent à manger toute l’année.',
      'À côté de ce pôle économique, Rungis reste un **village** : connu depuis 1124, il garde son centre ancien et une forte part de **maisons**, **41,7 % des logements** en 2018. Au sud, la **plaine de Montjean**, longtemps agricole, accueille un nouveau quartier. Une société de dératisation y traite donc des **pavillons avec jardin** autant que des **sites professionnels**.',
      'Nous intervenons à Rungis depuis notre base de **Saint-Maurice**, 7 jours sur 7, pour les particuliers comme pour les entreprises.',
      'Nos autres pages pour la ville : [punaises de lit à Rungis](/punaises-de-lit/rungis) et [nos interventions à Rungis](/zones/val-de-marne/rungis).',
    ],
  },
  chiffres: [
    { valeur: '5 611', texte: 'habitants (population légale Insee), code postal 94150.', source: RUNGIS_INSEE },
    { valeur: '350', texte: 'entreprises et 12 000 emplois sur les 63 hectares de la zone Icade, ancien Silic.', source: RUNGIS_WIKI },
    { valeur: '41,7 %', texte: 'des logements sont des maisons individuelles (2018), sur 2 503 logements.', source: RUNGIS_WIKI },
    { valeur: '1124', texte: 'première mention du village, dont la source alimentait Paris par les aqueducs d’Arcueil.', source: RUNGIS_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Rungis : la commune secteur par secteur',
    intro: 'Du **marché d’intérêt national** à la **zone Icade**, du **village** et de la **place Louis-XIII** à la **plaine de Montjean**, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le marché d’intérêt national et la logistique',
        texte: 'Fruits, légumes, viandes, poissons, emballages et bennes : le **MIN** et les plateformes logistiques concentrent des quantités de denrées. Pour un grossiste, un transporteur ou un restaurant d’entreprise : **postes numérotés** autour des bâtiments, **pièges** près des stocks, **plan de localisation**, **registre** et **attestation** pour vos audits d’hygiène.',
        photo: { src: '/villes/rungis/marche-interet-national.jpg', alt: 'Étalage de fruits et légumes au marché d’intérêt national de Rungis', legende: 'Le marché d’intérêt national de Rungis : des denrées en quantité, qui exigent une protection permanente contre les rongeurs.', credit: 'Nick Saltmarsh', licence: 'CC BY 2.0', page: W + 'Wholesale_display_Rungis.jpg' },
      },
      {
        nom: 'La zone Icade, Belle Épine et les hôtels',
        texte: 'Bureaux, sièges sociaux, restaurants d’entreprise, hôtels et centre commercial **Belle Épine** : chaque site a ses cuisines, ses réserves et ses locaux à déchets. Nous proposons un **contrat de suivi** avec visites régulières et rapport, adapté aux exigences des grandes entreprises. Voir [nos services aux professionnels](/professionnels).',
      },
      {
        nom: 'Le village et la place Louis-XIII',
        texte: 'Le **centre ancien** de Rungis, autour de la **place Louis-XIII** et de ses commerces, garde des maisons avec **caves** et jardins. Les rongeurs des zones voisines s’en approchent : nous inspectons les **soupiraux**, les **regards** et les abris, et intervenons dans les commerces hors des heures d’ouverture.',
        photo: { src: '/villes/rungis/place-louis-xiii-village.jpg', alt: 'La place Louis-XIII au centre de Rungis', legende: 'La place Louis-XIII, au cœur du village : commerces, terrasses et maisons anciennes.', credit: 'besopha', licence: 'CC BY-SA 2.0', page: W + 'Place_Louis_XIII_Rungis.jpg' },
      },
      {
        nom: 'Les quartiers pavillonnaires et le parc de la Colline Cacao',
        texte: 'Avec près de quatre logements sur dix en maison, Rungis compte de nombreux **jardins**, des haies et des espaces verts comme le parc de la **Colline Cacao**. Composteurs, abris, vide sanitaires : nous traitons les **terriers** et fermons les accès. Voir [rat dans le compost](/blog/rat-compost).',
        photo: { src: '/villes/rungis/parc-colline-cacao.jpg', alt: 'Le parc de la Colline Cacao à Rungis', legende: 'Le parc de la Colline Cacao : espaces verts et jardins au contact des quartiers de maisons.', credit: 'besopha', licence: 'CC BY-SA 2.0', page: W + 'Parc_Colline_Cacao_Rungis.jpg' },
      },
      {
        nom: 'La plaine de Montjean et le nouveau quartier',
        texte: 'Au sud, la **plaine de Montjean**, longtemps cultivée, accueille un nouveau quartier en construction. Champs, friches et terrassements délogent **mulots**, **souris** et **rats**, qui cherchent un abri dans les bâtiments voisins, surtout à l’automne. Il faut fermer les accès dès les premières traces.',
        photo: { src: '/villes/rungis/plaine-de-montjean.jpg', alt: 'La rigole gallo-romaine dans la plaine de Montjean, avec le nouveau quartier en construction', legende: 'La plaine de Montjean, avec la rigole gallo-romaine et le nouveau quartier en construction : les terrassements délogent les rongeurs des champs.', credit: 'Like tears in rain', licence: 'CC BY-SA 4.0', page: W + 'Rigole_gallo-romaine_dans_la_plaine_de_Montjean_(3),_Rungis.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Rungis (94150) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Pavillon : jardin, abri, garage, vide sanitaire. Entrepôt ou bureau : quais, stocks, cuisines, locaux techniques, abords extérieurs.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés et numérotés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide, près des denrées.' },
      { t: 'Rebouchage, suivi et rapport', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations, contrat de suivi pour les entreprises. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Rungis (94150) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rongeurs dans un entrepôt alimentaire ou une chambre froide', x: 'Emballages rongés, crottes près des palettes : postes à l’extérieur, pièges à l’intérieur près des denrées, registre et attestation. Voir [nos services aux professionnels](/professionnels).' },
      { t: 'Un rongeur dans un restaurant d’entreprise ou un hôtel', x: 'Postes numérotés, passages hors service, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
      { t: 'Des souris ou des mulots dans la maison à l’automne', x: 'Près des champs et des espaces verts, ils cherchent la chaleur : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des terriers dans le jardin', x: 'Voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats).' },
      { t: 'Des bruits dans les combles ou le vide sanitaire', x: 'Voir [rats dans les combles](/blog/rats-dans-les-combles) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, exploitant : qui fait quoi à Rungis',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. À Rungis, une maison se traite à la charge de son propriétaire, une résidence à celle du **syndic**, et un site professionnel à celle de son **exploitant**, qui doit souvent pouvoir présenter un plan de lutte lors des contrôles.',
      'Pour des rats sur la voie publique ou dans un parc, alertez la **mairie de Rungis**.',
      'Nous intervenons aussi tout autour : [Chevilly-Larue](/deratisation/chevilly-larue), [Thiais](/deratisation/thiais), [Orly](/deratisation/orly), [Fresnes](/deratisation/fresnes), [Wissous](/deratisation/wissous) et [Paray-Vieille-Poste](/deratisation/paray-vieille-poste).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Rungis ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon, entrepôt, bureau ou restaurant : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Proposez-vous des contrats aux entreprises de Rungis ?', a: 'Oui : contrat de suivi avec visites régulières, postes numérotés, plan de localisation, registre et rapport après chaque passage (voir [nos services aux professionnels](/professionnels)).' },
    { q: 'Intervenez-vous près des denrées alimentaires ?', a: 'Oui, avec des méthodes adaptées : pièges mécaniques et [piège Ekomille sans raticide](/services/deratisation-ecologique) à l’intérieur, appâts uniquement en postes verrouillés à l’extérieur.' },
    { q: 'Le marché et la zone d’activités attirent-ils les rats vers les maisons ?', a: 'Les zones où l’on stocke de la nourriture attirent les rongeurs ([mode de vie du rat](/blog/rat-mode-de-vie)). Les maisons voisines doivent garder poubelles, compost et caves bien fermés.' },
    { q: 'Les travaux de la plaine de Montjean font-ils venir des rongeurs ?', a: 'Les terrassements délogent mulots, souris et rats des anciens champs. Fermez garages et abris, et signalez-nous les premières traces : un traitement rapide évite l’installation.' },
    { q: 'J’ai des trous dans mon jardin : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'Qui paie la dératisation d’une résidence ?', a: 'Les parties communes relèvent du syndic ou du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
  ],
  sources: [RUNGIS_INSEE, RUNGIS_WIKI, MIN_RUNGIS_WIKI, RSD_94, SPF_LEPTO],
}

// ── Saint-Mandé (25/11/2026) ──
const STMANDE_WIKI: Source = { label: 'Wikipédia, Saint-Mandé (superficie, bois de Vincennes, lac, logement, transports)', url: 'https://fr.wikipedia.org/wiki/Saint-Mand%C3%A9' }
const STMANDE_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94067, Saint-Mandé', url: 'https://geo.api.gouv.fr/communes?code=94067&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['saint-mande'] = {
  maj: '2026-11-25',
  accroche: 'Une des plus petites communes d’Île-de-France, presque entièrement en appartements, collée au bois de Vincennes et au lac de Saint-Mandé : ici, les rongeurs passent du bois aux caves des immeubles. Nous fermons le passage.',
  societe: {
    titre: 'Société de dératisation à Saint-Mandé (94160) : une petite ville d’immeubles au bord du bois',
    paras: [
      'Saint-Mandé compte **21 071 habitants** sur **0,92 km²** seulement : c’est la **cinquième plus petite commune d’Île-de-France** par sa superficie, soit plus de **22 000 habitants au km²**. La ville a été amputée au XIXe siècle et a perdu le bois de Vincennes, rattaché à Paris en 1929. Il reste une ville d’**immeubles** serrés, avec **95,7 % d’appartements** en 2022, collée au **bois de Vincennes** et au **lac de Saint-Mandé**.',
      'Cette configuration explique la plupart des appels : des **souris** dans les cuisines, des **rats** dans les **caves** et les **locaux à poubelles** des immeubles qui bordent le bois, le long de la **chaussée de l’Étang**. Dans des immeubles anciens aux caves reliées entre elles, un traitement isolé ne suffit pas : il faut traiter les **parties communes** avec le **syndic**.',
      'Notre base de **Saint-Maurice** est de l’autre côté du bois : nous sommes à Saint-Mandé en quelques minutes, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Saint-Mandé](/souris/saint-mande), [cafards à Saint-Mandé](/cafards/saint-mande), [punaises de lit à Saint-Mandé](/punaises-de-lit/saint-mande) et [puces à Saint-Mandé](/puces/saint-mande).',
    ],
  },
  chiffres: [
    { valeur: '21 071', texte: 'habitants (population légale Insee), code postal 94160.', source: STMANDE_INSEE },
    { valeur: '0,92 km²', texte: 'de superficie : la cinquième plus petite commune d’Île-de-France.', source: STMANDE_WIKI },
    { valeur: '95,7 %', texte: 'des logements sont des appartements (2022), sur 11 902 logements.', source: STMANDE_WIKI },
    { valeur: '1929', texte: 'année où le bois de Vincennes, jusque-là dépendant de Saint-Mandé, est rattaché à Paris.', source: STMANDE_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Saint-Mandé : la ville secteur par secteur',
    intro: 'De la **chaussée de l’Étang** et du **lac** au centre et aux avenues proches de Paris, voici ce que chaque secteur implique pour une dératisation dans cette ville très dense.',
    zones: [
      {
        nom: 'Le lac de Saint-Mandé et la lisière du bois',
        texte: 'Le **lac de Saint-Mandé**, dans le bois de Vincennes, et les pelouses qui l’entourent attirent les rongeurs : eau, végétation et restes de pique-nique. Les immeubles en bordure du bois sont les premiers à voir arriver rats et souris, par les **soupiraux**, les **caves** et les **locaux à poubelles**.',
        photo: { src: '/villes/saint-mande/lac-de-saint-mande.jpg', alt: 'Le lac de Saint-Mandé dans le bois de Vincennes', legende: 'Le lac de Saint-Mandé, dans le bois de Vincennes : eau et végétation à deux pas des immeubles.', credit: 'stone40', licence: 'CC BY-SA 3.0', page: W + 'Lac_de_Saint-Mand%C3%A9_in_2014_(1).jpg' },
      },
      {
        nom: 'La chaussée de l’Étang et les immeubles en bordure du bois',
        texte: 'La **chaussée de l’Étang** longe le bois au niveau du lac, bordée de grands immeubles d’un côté et d’arbres de l’autre. Les rongeurs passent du bois aux sous-sols : nous traitons les **caves** et les **cours**, posons des grilles sur les soupiraux et rebouchons les passages.',
        photo: { src: '/villes/saint-mande/chaussee-de-l-etang.jpg', alt: 'La chaussée de l’Étang à Saint-Mandé, entre immeubles et bois de Vincennes', legende: 'La chaussée de l’Étang : les immeubles d’un côté, le bois de Vincennes de l’autre.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Chauss%C3%A9e_%C3%89tang_-_Saint-Mand%C3%A9_(FR94)_-_2023-03-23_-_1.jpg' },
      },
      {
        nom: 'Le centre, les commerces et la ligne 1',
        texte: 'Autour des stations **Saint-Mandé** et **Bérault** de la ligne 1, de la mairie et de l’**avenue Gambetta**, restaurants, boulangeries et commerces de bouche partagent caves et cours intérieures. Pour un commerce : postes **numérotés**, **registre**, **attestation** et passages hors des heures d’ouverture.',
        photo: { src: '/villes/saint-mande/station-metro-saint-mande.jpg', alt: 'La station de métro Saint-Mandé et les immeubles voisins', legende: 'La station Saint-Mandé (ligne 1) et ses immeubles : commerces au rez-de-chaussée, caves en dessous.', credit: 'Contributeur Wikimedia Commons', licence: 'Domaine public', page: W + 'St-mande_13.JPG' },
      },
      {
        nom: 'Les grandes institutions et les résidences',
        texte: 'La ville accueille l’**hôpital Bégin**, le siège de l’**IGN** et de **Météo-France** : de grands sites avec cuisines collectives, locaux techniques et espaces verts. Côté habitat, les copropriétés anciennes et récentes demandent un traitement des **parties communes** organisé par le **syndic**.',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Saint-Mandé (94160) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'L’enquête dans l’immeuble', x: 'Cuisine, gaines et plinthes chez vous ; caves, cour, local à poubelles et soupiraux côté bois dans les parties communes.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Saint-Mandé (94160) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des souris dans la cuisine d’un appartement', x: 'Le cas le plus fréquent : voir [souris à Saint-Mandé](/souris/saint-mande), [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [rat derrière l’électroménager](/blog/rat-piege-cuisine-electromenager).' },
      { t: 'Des rats dans la cave d’un immeuble proche du bois', x: 'Les rongeurs du bois rejoignent les sous-sols par les soupiraux. Prévenez le syndic par écrit : le traitement doit couvrir toutes les caves.' },
      { t: 'Des bruits dans les murs ou le plafond', x: 'Dans les immeubles anciens, les rongeurs circulent dans les cloisons et les planchers : voir [rat dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).' },
      { t: 'Un rongeur dans un restaurant ou un commerce', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles) et [cafards à Saint-Mandé](/cafards/saint-mande).' },
      { t: 'Un devis anormalement cher', x: 'Méfiez-vous des prix annoncés au téléphone puis multipliés sur place : voir [les arnaques à la dératisation](/blog/arnaques-deratisation-nuisibles).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Saint-Mandé',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. À Saint-Mandé, presque tout le monde vit en copropriété : c’est au **syndic** de faire traiter les parties communes, et à chacun son logement.',
      'Locataire, prévenez votre propriétaire **par écrit**, avec photos. Pour des rats sur la voie publique, alertez la **mairie de Saint-Mandé** ; pour le bois de Vincennes et le lac, la **Ville de Paris**.',
      'Nous intervenons aussi tout autour : [Vincennes](/deratisation/vincennes), [Montreuil](/deratisation/montreuil), [Fontenay-sous-Bois](/deratisation/fontenay-sous-bois), [Charenton-le-Pont](/deratisation/charenton-le-pont), [Paris 12e](/deratisation/paris-12) et [Paris 20e](/deratisation/paris-20).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Saint-Mandé ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Commerce ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Le bois de Vincennes et le lac font-ils venir les rats ?', a: 'Oui : un grand espace boisé avec un lac abrite des rongeurs, qui s’approchent des immeubles en lisière ([mode de vie du rat](/blog/rat-mode-de-vie)). Caves, soupiraux et locaux à poubelles sont à surveiller.' },
    { q: 'J’ai des souris : faut-il traiter tout l’immeuble ?', a: 'Souvent, oui. Si elles viennent des caves ou des gaines, nous traitons votre logement et conseillons au syndic de traiter les parties communes ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).' },
    { q: 'Qui paie la dératisation des caves d’une copropriété ?', a: 'Le syndicat des copropriétaires, par le syndic. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Intervenez-vous dans les commerces de Saint-Mandé ?', a: 'Oui, hors des heures d’ouverture, avec postes numérotés, registre et attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    { q: 'Peut-on dératiser sans poison dans un appartement avec chat ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès. S’il faut un appât, il est placé dans des postes verrouillés.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Saint-Mandé ?', a: 'Oui : notre base de Saint-Maurice est de l’autre côté du bois. Nous intervenons 7j/7, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [STMANDE_INSEE, STMANDE_WIKI, RSD_94, SPF_LEPTO],
}

// ── Saint-Maurice (25/11/2026) : la ville de notre base ──
const STMAURICE_WIKI: Source = { label: 'Wikipédia, Saint-Maurice (Val-de-Marne) (Marne, plateau de Gravelle, A4, hôpitaux, quartiers)', url: 'https://fr.wikipedia.org/wiki/Saint-Maurice_(Val-de-Marne)' }
const STMAURICE_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94069, Saint-Maurice', url: 'https://geo.api.gouv.fr/communes?code=94069&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['saint-maurice'] = {
  maj: '2026-11-25',
  accroche: 'Saint-Maurice, c’est chez nous : notre base est ici. Entre la Marne, l’A4, le plateau de Gravelle et le bois de Vincennes, nous connaissons chaque rue, et nous intervenons en quelques minutes.',
  societe: {
    titre: 'Société de dératisation à Saint-Maurice (94410) : notre ville, notre base',
    paras: [
      'Allo Nuisible IDF est **basé à Saint-Maurice**. Pour vous, cela veut dire un technicien chez vous en quelques minutes, 7 jours sur 7, souvent le jour même, **sans majoration** la nuit, le week-end ni les jours fériés, et une équipe qui connaît le terrain par cœur.',
      'La ville compte **14 506 habitants** sur **1,45 km²**. Elle s’étire le long de la **Marne** sur **plus de 3 km**, jusqu’à Charenton, avec le **chemin de halage du Moulin des Corbeaux** et le **bras de Gravelle**. Au-dessus, le **plateau de Gravelle** domine la vallée d’une trentaine de mètres et touche le **bois de Vincennes**. Entre les deux passe l’**A4**, construite en 1974-1975 sur le tracé de l’ancien **canal de Saint-Maurice**, remblayé dans les années 1950. Eau, talus, bois et sous-sols : tout ce que le **surmulot** recherche.',
      'Nos autres pages pour la ville : [souris à Saint-Maurice](/souris/saint-maurice), [cafards à Saint-Maurice](/cafards/saint-maurice), [punaises de lit à Saint-Maurice](/punaises-de-lit/saint-maurice) et [frelons à Saint-Maurice](/destruction-nid-frelon/saint-maurice).',
    ],
  },
  chiffres: [
    { valeur: '14 506', texte: 'habitants (population légale Insee), code postal 94410.', source: STMAURICE_INSEE },
    { valeur: '3 km', texte: 'de bords de Marne, avec le chemin de halage du Moulin des Corbeaux et le bras de Gravelle.', source: STMAURICE_WIKI },
    { valeur: '30 m', texte: 'de dénivelé entre la vallée et le plateau de Gravelle, en bordure du bois de Vincennes.', source: STMAURICE_WIKI },
    { valeur: '7', texte: 'quartiers : Plateau, Centre, Val d’Osne, Ancienne gendarmerie, Gravelle, Écluse et Panoramis.', source: STMAURICE_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Saint-Maurice : la ville quartier par quartier',
    intro: 'Saint-Maurice se partage entre le **Plateau**, le **Centre**, le **Val d’Osne**, l’**Ancienne gendarmerie**, **Gravelle**, l’**Écluse** et le **Panoramis**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les bords de Marne, l’Écluse et l’île aux Corbeaux',
        texte: 'Le long du **chemin du Moulin des Corbeaux**, sous les ponts de l’A4, l’eau, les berges et les talus forment un corridor idéal pour les rats. Les immeubles et maisons des **quais** et du quartier de l’**Écluse** doivent surveiller **caves**, **soupiraux** et **regards**, surtout quand la Marne monte.',
        photo: { src: '/villes/saint-maurice/chemin-du-moulin-des-corbeaux.jpg', alt: 'Le chemin du Moulin des Corbeaux le long de la Marne à Saint-Maurice, sous l’A4', legende: 'Le chemin du Moulin des Corbeaux, entre la Marne et les talus, sous le viaduc de l’A4 : un corridor pour les rongeurs.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'All%C3%A9e_Moulin_Corbeaux_-_Saint-Maurice_(FR94)_-_2020-08-24_-_4.jpg' },
      },
      {
        nom: 'Le quai de la République et le Centre',
        texte: 'Sur le **quai de la République** et dans le centre, immeubles anciens et récents bordent la rivière et l’autoroute. Caves, cours et locaux à poubelles partagés : le traitement des parties communes se fait avec le **syndic**, puis nous rebouchons les passages vers les logements.',
        photo: { src: '/villes/saint-maurice/quai-de-la-republique.jpg', alt: 'Le quai de la République à Saint-Maurice', legende: 'Le quai de la République : des immeubles à quelques mètres de la Marne et de ses berges.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Quai_R%C3%A9publique_-_Saint-Maurice_(FR94)_-_2021-01-30_-_1.jpg' },
      },
      {
        nom: 'Le Plateau, Gravelle et la lisière du bois',
        texte: 'Sur le **plateau de Gravelle**, au contact du **bois de Vincennes**, maisons, petites résidences et équipements côtoient un grand espace boisé. Souris et rats du bois s’approchent des **jardins**, des **garages** et des **locaux à poubelles**. Nous traitons et fermons les accès. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: { src: '/villes/saint-maurice/maison-natale-delacroix.jpg', alt: 'La maison natale d’Eugène Delacroix à Saint-Maurice', legende: 'La maison natale d’Eugène Delacroix : Saint-Maurice garde un bâti ancien avec caves et jardins.', credit: 'Parisette', licence: 'Domaine public', page: W + 'Maison_natale_Delacroix.JPG' },
      },
      {
        nom: 'Les hôpitaux et les grands sites',
        texte: 'Les **Hôpitaux de Saint-Maurice**, dont l’**hôpital Esquirol**, réunis depuis 2024 dans les Hôpitaux Paris Est Val-de-Marne, occupent un vaste domaine avec cuisines collectives, locaux techniques et espaces verts. Pour ce type de site : postes **sécurisés** et **numérotés**, **plan de localisation**, **registre** et **attestation**.',
        photo: { src: '/villes/saint-maurice/chapelle-hopital-esquirol.jpg', alt: 'La chapelle de l’hôpital Esquirol à Saint-Maurice', legende: 'La chapelle de l’hôpital Esquirol : un grand domaine hospitalier, avec ses espaces verts et ses locaux techniques.', credit: '74laprune', licence: 'CC0', page: W + 'Chapelle_hopital_St-Maurice.jpg' },
      },
      {
        nom: 'Le Panoramis, le Val d’Osne et l’Ancienne gendarmerie',
        texte: 'Au **Panoramis**, pavillons et bureaux ont laissé place à de nouveaux immeubles ; les chantiers délogent les colonies, qui cherchent refuge dans les bâtiments voisins. Au **Val d’Osne** et à l’**Ancienne gendarmerie**, résidences et maisons partagent caves, parkings et jardins.',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Saint-Maurice (94410) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Un appel, un technicien tout de suite', x: 'Nous sommes sur place : envoyez une photo, vous avez le prix, et nous venons souvent le jour même. Dès 120 € pour un appartement.' },
      { t: 'Le chemin des rongeurs', x: 'Bords de Marne : regards, soupiraux, caves. Plateau : jardin, garage, vide sanitaire. Immeuble : caves, parkings, local à poubelles.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi de proximité', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations : à Saint-Maurice, les visites de contrôle sont rapides. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Saint-Maurice (94410) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans la cave d’un immeuble des quais', x: 'Quand la Marne monte, les rats quittent les berges pour les sous-sols. Nous traitons, puis bouchons soupiraux et passages.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [souris à Saint-Maurice](/souris/saint-maurice) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des rongeurs après un chantier voisin', x: 'Les démolitions et terrassements délogent les colonies : agissez dès les premières traces, avec le syndic.' },
      { t: 'Des terriers dans un jardin du plateau', x: 'Voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats).' },
      { t: 'Un rat qui sort des toilettes', x: 'Au bord de la Marne, le réseau d’assainissement est un chemin direct : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Saint-Maurice',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Les parties communes d’un immeuble se traitent à la demande du **syndic** ou du **bailleur**, une maison à celle de son propriétaire.',
      'Locataire, prévenez votre propriétaire **par écrit**, avec photos. Pour des rats sur les berges ou la voie publique, alertez la **mairie de Saint-Maurice** ; pour le bois de Vincennes, la **Ville de Paris**.',
      'Depuis Saint-Maurice, nous intervenons aussi dans toutes les villes voisines : [Charenton-le-Pont](/deratisation/charenton-le-pont), [Joinville-le-Pont](/deratisation/joinville-le-pont), [Maisons-Alfort](/deratisation/maisons-alfort), [Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses), [Alfortville](/deratisation/alfortville), [Vincennes](/deratisation/vincennes) et [Paris 12e](/deratisation/paris-12).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Saint-Maurice ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison, commerce ou copropriété : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Êtes-vous vraiment basés à Saint-Maurice ?', a: 'Oui, notre base est à Saint-Maurice. C’est pour cela que nous intervenons très vite ici et dans les villes voisines, 7j/7, sans majoration la nuit, le week-end ni les jours fériés.' },
    { q: 'La Marne et l’A4 attirent-elles les rats ?', a: 'Les berges, l’eau et les talus de l’autoroute forment un corridor pour le surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Les immeubles des quais doivent surveiller caves, soupiraux et locaux à poubelles.' },
    { q: 'Le bois de Vincennes fait-il venir les rongeurs sur le plateau ?', a: 'Un grand espace boisé abrite des rongeurs, qui s’approchent des maisons et résidences en lisière, surtout l’hiver. Garages, abris et caves sont à surveiller.' },
    { q: 'Qui paie la dératisation d’une copropriété ?', a: 'Les parties communes relèvent du syndic. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Intervenez-vous dans les établissements de santé ?', a: 'Oui, avec des postes sécurisés et numérotés, un plan de localisation, un registre des passages et une attestation, en accord avec les services techniques.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
  ],
  sources: [STMAURICE_INSEE, STMAURICE_WIKI, RSD_94, SPF_LEPTO],
}

// ── Santeny (25/11/2026) ──
const SANTENY_WIKI: Source = { label: 'Wikipédia, Santeny (Plateau briard, forêt de Notre-Dame, Réveillon, logement)', url: 'https://fr.wikipedia.org/wiki/Santeny' }
const FORET_ND_WIKI: Source = { label: 'Wikipédia, Forêt de Notre-Dame (2 200 ha, forêt domaniale, Arc boisé)', url: 'https://fr.wikipedia.org/wiki/For%C3%AAt_de_Notre-Dame' }
const SANTENY_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94070, Santeny', url: 'https://geo.api.gouv.fr/communes?code=94070&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['santeny'] = {
  maj: '2026-11-25',
  accroche: 'Un village de la Brie, aux trois quarts en maisons, entre la forêt de Notre-Dame et la rivière du Réveillon : à Santeny, ce sont surtout les souris, les mulots et les rats des champs qui frappent à la porte à l’automne.',
  societe: {
    titre: 'Société de dératisation à Santeny (94440) : un village de maisons entre forêt et rivière',
    paras: [
      'Santeny compte **3 913 habitants** sur **10 km²**, sur le **Plateau briard**, à 22 km de Notre-Dame de Paris. C’est une commune encore très rurale : elle est **bordée au nord par la forêt de Notre-Dame**, un massif domanial de **2 200 hectares**, et **traversée par le Réveillon**, une rivière qui file vers l’Yerres. Champs, bois, berges et jardins : les petits rongeurs y sont nombreux.',
      'Le village est aussi très pavillonnaire : en 2020, **76,9 % des logements** étaient des **maisons individuelles**. Pour une société de dératisation, Santeny, ce sont donc des **maisons avec jardin**, des **garages**, des **combles** et des **vide sanitaires**, plus rarement des parties communes. Les problèmes arrivent surtout à l’**automne**, quand souris et mulots quittent les champs pour la chaleur des maisons.',
      'Nous intervenons à Santeny depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Santeny](/souris/santeny), [cafards à Santeny](/cafards/santeny), [punaises de lit à Santeny](/punaises-de-lit/santeny) et [chenilles processionnaires à Santeny](/chenilles-processionnaires/santeny).',
    ],
  },
  chiffres: [
    { valeur: '3 913', texte: 'habitants (population légale Insee), code postal 94440.', source: SANTENY_INSEE },
    { valeur: '76,9 %', texte: 'des logements sont des maisons individuelles (2020), sur 1 652 logements.', source: SANTENY_WIKI },
    { valeur: '2 200 ha', texte: 'pour la forêt de Notre-Dame, qui borde Santeny au nord.', source: FORET_ND_WIKI },
    { valeur: '1138', texte: 'première mention du bourg, qui garde la ferme des Lyons et son colombier.', source: SANTENY_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats et les souris à Santeny : le village secteur par secteur',
    intro: 'Des **lisières de la forêt de Notre-Dame** aux **bords du Réveillon**, du **centre ancien** aux **quartiers de pavillons**, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les lisières de la forêt de Notre-Dame',
        texte: 'Au nord, la **forêt de Notre-Dame** et ses mares abritent une petite faune abondante. Les maisons en lisière voient arriver **mulots**, **souris** et parfois **rats** dans les **garages**, les **abris** et les **tas de bois**. Nous protégeons les points d’entrée de la maison et traitons le jardin.',
        photo: { src: '/villes/santeny/foret-de-notre-dame-mare.jpg', alt: 'Une mare dans la forêt de Notre-Dame, qui borde Santeny', legende: 'Une mare dans la forêt de Notre-Dame, massif de 2 200 hectares qui borde Santeny au nord.', credit: 'Thesupermat', licence: 'CC BY-SA 3.0', page: W + 'For%C3%AAt_de_Notre-Dame_-_une_mare_-_001.jpg' },
      },
      {
        nom: 'Les bords du Réveillon',
        texte: 'Le **Réveillon** traverse la commune entre murs de pierre et végétation. Les berges offrent au **surmulot** de l’eau et des abris ; les maisons riveraines doivent surveiller **soupiraux**, **regards** et pied des murs, surtout après de fortes pluies.',
        photo: { src: '/villes/santeny/riviere-reveillon.jpg', alt: 'La rivière du Réveillon sous un pont de pierre à Santeny', legende: 'Le Réveillon près de l’avenue du Général-Leclerc : berges boisées et vieux murs, des abris pour les rongeurs.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Rivi%C3%A8re_R%C3%A9veillon_pr%C3%A8s_Avenue_G%C3%A9n%C3%A9ral_Leclerc_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg' },
      },
      {
        nom: 'Le centre ancien et la ferme des Lyons',
        texte: 'Au cœur du village, l’ancienne **ferme des Lyons** et son colombier rappellent le passé agricole de Santeny. Dans le bâti ancien, **granges**, **caves**, **dépendances** et murs de pierre offrent de nombreuses cachettes : nous les inspectons une à une et rebouchons après le traitement.',
        photo: { src: '/villes/santeny/ferme-des-lyons-colombier.jpg', alt: 'L’ancienne ferme des Lyons et son colombier à Santeny', legende: 'L’ancienne ferme des Lyons et son colombier, au centre du village : dépendances et murs anciens.', credit: 'Pline', licence: 'CC BY-SA 3.0', page: W + 'Dovecote_of_the_ancien_farm_builiding_des_Lyons_in_Santeny_P1080961.JPG' },
      },
      {
        nom: 'Les quartiers de pavillons et les champs',
        texte: 'Les quartiers de **maisons individuelles**, souvent en bordure de **champs**, voient les rongeurs entrer dès les premiers froids. Composteurs, poulaillers, abris et vide sanitaires : nous traitons et fermons les accès. Voir [rat dans le compost](/blog/rat-compost) et [rats dans les combles](/blog/rats-dans-les-combles).',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Santeny (94440) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes, des terriers ou des dégâts : nous identifions rat, souris ou mulot et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le tour de la maison', x: 'Garage, abri, combles, vide sanitaire, cave, jardin et composteur : nous trouvons par où les rongeurs entrent.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Santeny (94440) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des souris dans la maison à l’automne', x: 'Le cas le plus fréquent dans un village entouré de champs et de bois : voir [souris à Santeny](/souris/santeny) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des bruits dans les combles', x: 'Grattements la nuit sous le toit : voir [rats dans les combles](/blog/rats-dans-les-combles). Nous trouvons l’entrée avant de traiter.' },
      { t: 'Des rongeurs dans une grange, un garage ou un abri', x: 'Grain, croquettes, foin et objets stockés attirent les rongeurs : rangement en bacs fermés, pièges et postes sécurisés.' },
      { t: 'Des terriers dans le jardin', x: 'Voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats).' },
      { t: 'Des rats attirés par le poulailler ou les mangeoires', x: 'Voir [nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats) et [rat dans le compost](/blog/rat-compost).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire : qui fait quoi à Santeny',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. À Santeny, où les trois quarts des logements sont des maisons, c’est le plus souvent au **propriétaire** de faire appel à une entreprise de dératisation.',
      'Pour des rats sur la voie publique ou le long du Réveillon, alertez la **mairie de Santeny** ; la forêt de Notre-Dame est une forêt domaniale.',
      'Nous intervenons aussi tout autour : [Sucy-en-Brie](/deratisation/sucy-en-brie), [Boissy-Saint-Léger](/deratisation/boissy-saint-leger) et [Limeil-Brévannes](/deratisation/limeil-brevannes).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Santeny ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison avec jardin, grange ou dépendances : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Pourquoi des souris chaque automne dans ma maison ?', a: 'Entre champs et forêt, les souris et les mulots cherchent la chaleur quand il fait froid. Nous trouvons et bouchons leurs entrées ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).' },
    { q: 'Souris ou mulot : quelle différence ?', a: 'Le mulot vit surtout dehors et entre à la mauvaise saison ; la souris domestique s’installe durablement dans la maison. Dans les deux cas, nous bouchons les entrées et posons des pièges adaptés.' },
    { q: 'La forêt de Notre-Dame fait-elle venir les rongeurs ?', a: 'Un massif de 2 200 hectares abrite beaucoup de petits rongeurs, qui s’approchent des maisons en lisière. Garages, abris et tas de bois sont à surveiller.' },
    { q: 'J’ai des trous dans mon jardin : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'Mon poulailler attire-t-il les rats ?', a: 'Oui, s’il donne accès aux graines. Rangez-les en bacs fermés, ramassez les restes le soir et grillagez le bas du poulailler (voir [nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats)).' },
    { q: 'Peut-on dératiser sans poison avec des animaux ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès. S’il faut un appât, il est placé dans des postes verrouillés.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
  ],
  sources: [SANTENY_INSEE, SANTENY_WIKI, FORET_ND_WIKI, RSD_94, SPF_LEPTO],
}

// ── Sucy-en-Brie (25/11/2026) ──
const SUCY_WIKI: Source = { label: 'Wikipédia, Sucy-en-Brie (plateau, Morbras, bois Notre-Dame, parcs, grands ensembles, logement)', url: 'https://fr.wikipedia.org/wiki/Sucy-en-Brie' }
const SUCY_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94071, Sucy-en-Brie', url: 'https://geo.api.gouv.fr/communes?code=94071&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['sucy-en-brie'] = {
  maj: '2026-11-25',
  accroche: 'Un plateau couvert de forêt, un coteau sur la Marne, la vallée du Morbras et d’anciens marais en bas de ville : à Sucy-en-Brie, 35 % du territoire est vert, et les rongeurs en profitent. Nous protégeons maisons et résidences.',
  societe: {
    titre: 'Société de dératisation à Sucy-en-Brie (94370) : une ville verte entre forêt, Morbras et Marne',
    paras: [
      'Sucy-en-Brie compte **27 764 habitants** sur **10,39 km²**. La ville est posée à la rupture du **plateau de Brie**, à une centaine de mètres d’altitude, dont toute la partie est est couverte par le **bois Notre-Dame** (306 hectares dans Sucy). À l’ouest, un **coteau** domine la vallée de la **Marne** ; au nord, la vallée du **Morbras** creuse le plateau. En bas, vers la gare, d’**anciennes zones marécageuses** asséchées ont longtemps posé des problèmes d’inondation par fortes pluies. Au total, **35 % du territoire** est fait d’espaces verts.',
      'Côté habitat, Sucy est à mi-chemin : **51,5 % de maisons** et **48,1 % d’appartements** (2018). Les grands ensembles de la **Cité Verte**, de la **Fosse Rouge** (812 appartements, sur la rive du Morbras), des Noyers et de la Procession côtoient de nombreux quartiers **pavillonnaires**. Une société de dératisation y traite autant les **jardins en lisière de forêt** que les **caves** et **locaux à poubelles** des résidences.',
      'Nous intervenons à Sucy depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Sucy-en-Brie](/souris/sucy-en-brie), [cafards à Sucy-en-Brie](/cafards/sucy-en-brie), [punaises de lit à Sucy-en-Brie](/punaises-de-lit/sucy-en-brie) et [chenilles processionnaires à Sucy-en-Brie](/chenilles-processionnaires/sucy-en-brie).',
    ],
  },
  chiffres: [
    { valeur: '27 764', texte: 'habitants (population légale Insee), code postal 94370.', source: SUCY_INSEE },
    { valeur: '35 %', texte: 'du territoire en espaces verts, dont 306 hectares de bois Notre-Dame et un parc de 44 hectares.', source: SUCY_WIKI },
    { valeur: '51,5 %', texte: 'des logements sont des maisons individuelles et 48,1 % des appartements (2018).', source: SUCY_WIKI },
    { valeur: '812', texte: 'appartements à la Fosse Rouge, grand ensemble construit sur la rive du Morbras.', source: SUCY_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Sucy-en-Brie : la ville quartier par quartier',
    intro: 'Sucy s’organise autour du **centre-ville**, du **centre gare**, du **Fort**, des **Bruyères** dans le bois, des **Berges** sur la Marne et des grands ensembles de la vallée du **Morbras**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'La vallée du Morbras et la Fosse Rouge',
        texte: 'Au nord, le **Morbras** coule au pied de la **Fosse Rouge**, construite sur sa rive. L’eau, la végétation des berges et les grands immeubles aux **caves**, **vide-ordures** et **locaux à poubelles** partagés forment un terrain favorable. Le traitement se fait avec le **bailleur**, sur toutes les **parties communes**.',
        photo: { src: '/villes/sucy-en-brie/ruisseau-du-morbras.jpg', alt: 'Le ruisseau du Morbras près du chemin du Vallon à Sucy-en-Brie', legende: 'Le Morbras, près du chemin du Vallon : un petit cours d’eau bordé de végétation, au pied des quartiers.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Ruisseau_Morbras_pr%C3%A8s_Chemin_Vallon_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_2.jpg' },
      },
      {
        nom: 'Les grands ensembles : Cité Verte, Fosse Rouge, Noyers, Procession',
        texte: 'Construits dans les années 1960 et 1970 à la place des champs, ces ensembles rassemblent des centaines de logements autour des mêmes sous-sols. Un rat vu dans un hall vient presque toujours des **caves** : nous traitons tout le sous-sol, puis rebouchons les passages vers les logements.',
        photo: { src: '/villes/sucy-en-brie/cite-de-la-fosse-rouge.jpg', alt: 'Allée Rubens, cité de la Fosse Rouge à Sucy-en-Brie', legende: 'La cité de la Fosse Rouge, allée Rubens : un grand ensemble aux caves et locaux à poubelles partagés.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'All%C3%A9e_Rubens_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_1.jpg' },
      },
      {
        nom: 'Le bois Notre-Dame, les Bruyères et le Parc de Sucy',
        texte: 'À l’est, le quartier des **Bruyères** est situé dans le **bois Notre-Dame**, et le **Parc de Sucy** (44 hectares) le borde. Souris, mulots et rats des bois s’approchent des maisons à l’automne : garages, abris, tas de bois et **vide sanitaires** sont à protéger.',
      },
      {
        nom: 'Le centre-ville, le centre gare et les anciens marais',
        texte: 'Le **centre-ville**, autour de l’**église Saint-Martin** et des anciens parcs de châteaux, garde des maisons avec caves ; en bas, le **centre gare**, près de la gare **Sucy-Bonneuil** du RER A, est bâti sur d’anciens **marais asséchés**. Caves humides après les fortes pluies et commerces de bouche : nous inspectons et traitons.',
        photo: { src: '/villes/sucy-en-brie/eglise-saint-martin.jpg', alt: 'L’église Saint-Martin de Sucy-en-Brie', legende: 'L’église Saint-Martin, au cœur du bourg historique : maisons anciennes, caves et jardins.', credit: 'Mgiraud', licence: 'CC BY-SA 3.0', page: W + 'Sucy-en-Brie_-_%C3%89glise_Saint-Martin.jpg' },
      },
      {
        nom: 'Le Fort, les Berges et les pavillons du coteau',
        texte: 'Le quartier du **Fort**, né d’une ZAC, mêle collectifs et pavillons autour d’un centre commercial ; les **Berges** longent la Marne au pied du coteau. Jardins, haies et composteurs : nous traitons les **terriers** et fermons les accès. Voir [rat dans le compost](/blog/rat-compost).',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Sucy-en-Brie (94370) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes, des terriers ou des dégâts : nous identifions rat, souris ou mulot et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Maison en lisière : garage, abri, vide sanitaire. Résidence : caves, vide-ordures, local à poubelles. Bas de ville : caves humides et regards.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Sucy-en-Brie (94370) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des souris ou des mulots dans la maison à l’automne', x: 'Près du bois Notre-Dame, ils cherchent la chaleur dès les premiers froids : voir [souris à Sucy-en-Brie](/souris/sucy-en-brie) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des rats dans la cave ou au vide-ordures d’une cité', x: 'Le signe d’une colonie dans les parties communes. Prévenez le bailleur par écrit : le traitement doit couvrir tout le sous-sol.' },
      { t: 'Des rats dans une cave humide du bas de la ville', x: 'Sur les anciens marais, les caves restent humides après la pluie. Nous traitons, bouchons les passages et conseillons sur l’aération.' },
      { t: 'Des terriers dans le jardin', x: 'Voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats).' },
      { t: 'Des bruits dans les combles', x: 'Voir [rats dans les combles](/blog/rats-dans-les-combles) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à Sucy-en-Brie',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Une maison se traite à la charge de son propriétaire, une résidence à celle du **bailleur** ou du **syndic**.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique ou dans un parc, alertez la **mairie de Sucy-en-Brie** ; le bois Notre-Dame est une forêt domaniale.',
      'Nous intervenons aussi tout autour : [Bonneuil-sur-Marne](/deratisation/bonneuil-sur-marne), [Boissy-Saint-Léger](/deratisation/boissy-saint-leger), [Chennevières-sur-Marne](/deratisation/chennevieres-sur-marne), [Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses) et [Santeny](/deratisation/santeny).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Sucy-en-Brie ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison avec jardin ou résidence : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Le bois Notre-Dame fait-il venir les rongeurs ?', a: 'Un grand massif boisé abrite beaucoup de petits rongeurs, qui s’approchent des maisons en lisière, surtout à l’automne. Garages, abris et tas de bois sont à surveiller.' },
    { q: 'Pourquoi des souris chaque automne ?', a: 'Avec 35 % d’espaces verts, Sucy offre de nombreux abris aux souris et mulots, qui cherchent la chaleur quand il fait froid. Nous bouchons leurs entrées ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).' },
    { q: 'J’habite à la Fosse Rouge ou à la Cité Verte : qui paie la dératisation ?', a: 'Les parties communes relèvent du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Ma cave est humide en bas de la ville : est-ce un risque ?', a: 'Le bas de Sucy est bâti sur d’anciens marais : les caves humides attirent les rats. Nous traitons, bouchons les passages et vous conseillons sur l’aération ([mode de vie du rat](/blog/rat-mode-de-vie)).' },
    { q: 'J’ai des trous dans mon jardin : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
  ],
  sources: [SUCY_INSEE, SUCY_WIKI, FORET_ND_WIKI, RSD_94, SPF_LEPTO],
}

// ── Thiais (25/11/2026) ──
const THIAIS_WIKI: Source = { label: 'Wikipédia, Thiais (relief, cimetière parisien, Belle Épine, Grands Champs, logement, transports)', url: 'https://fr.wikipedia.org/wiki/Thiais' }
const THIAIS_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94073, Thiais', url: 'https://geo.api.gouv.fr/communes?code=94073&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['thiais'] = {
  maj: '2026-11-28',
  accroche: 'Un plateau commercial avec Belle Épine, un cimetière de 103 hectares, un coteau de pavillons et la vallée de la Seine : à Thiais, chaque niveau de la ville a ses rongeurs. Nous savons où chercher.',
  societe: {
    titre: 'Société de dératisation à Thiais (94320) : une ville sur trois niveaux',
    paras: [
      'Thiais compte **32 918 habitants** sur **6,43 km²** et s’étend sur **trois milieux** : le **plateau de Longboyau** à l’ouest et au nord, autrefois agricole, aujourd’hui occupé par les commerces, le **cimetière parisien** et le grand ensemble des **Grands Champs** ; le **coteau** de la vallée de la Seine, berceau du village et des quartiers pavillonnaires des années 1980 ; et la **vallée alluviale**, aux sols sablonneux, où la ville s’est étendue au XXe siècle, avec **Grignon**.',
      'La commune vit au cœur d’un grand bassin d’activités : le centre commercial **Belle Épine**, le **marché de Rungis** et l’**aéroport d’Orly** sont tout proches, et elle est traversée par l’**A86**, la **RD7** et la RD5. Côté habitat, **72,5 % des logements** sont des appartements et **24 %** des maisons. Pour une société de dératisation, Thiais, ce sont des **commerces**, des **résidences** et des **pavillons**.',
      'Nous intervenons à Thiais depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Thiais](/souris/thiais), [punaises de lit à Thiais](/punaises-de-lit/thiais) et [fourmis à Thiais](/fourmis/thiais).',
    ],
  },
  chiffres: [
    { valeur: '32 918', texte: 'habitants (population légale Insee), code postal 94320.', source: THIAIS_INSEE },
    { valeur: '103 ha', texte: 'pour le cimetière parisien de Thiais, soit environ 16 % de la commune, le deuxième de la région en superficie.', source: THIAIS_WIKI },
    { valeur: '72,5 %', texte: 'des logements sont des appartements et 24 % des maisons.', source: THIAIS_WIKI },
    { valeur: '3', texte: 'milieux : le plateau de Longboyau, le coteau de la Seine et la vallée alluviale.', source: THIAIS_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Thiais : la ville secteur par secteur',
    intro: 'De **Belle Épine** et de la **RD7** au **cimetière parisien** et aux **Grands Champs** sur le plateau, du **vieux village** sur le coteau au pôle **Thiais-Orly** du métro, jusqu’à **Grignon** dans la vallée, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Belle Épine, Thiais Village et la RD7',
        texte: 'À l’ouest, le long de la **RD7** (l’ancienne nationale 7, limite occidentale de la ville), le centre commercial **Belle Épine**, ouvert en 1971, et son extension **Thiais Village** (2007) concentrent restaurants, réserves et bennes : de quoi nourrir des rongeurs toute l’année. Pour un commerce : postes **numérotés**, **registre**, **attestation** pour vos contrôles d’hygiène et passages **hors des heures d’ouverture**. Voir [nos services aux professionnels](/professionnels).',
        photo: { src: '/villes/thiais/rd7-belle-epine.jpg', alt: 'La RD7 à Thiais vue depuis la passerelle de Belle Épine', legende: 'La RD7 vue depuis la passerelle de Belle Épine : à l’ouest de Thiais, la zone commerciale borde l’ancienne nationale 7.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Route_D7_vue_depuis_Passerelle_Belle_%C3%89pine_-_Thiais_(FR94)_-_2021-12-31_-_1.jpg' },
      },
      {
        nom: 'Le plateau : cimetière parisien et Grands Champs',
        texte: 'Sur le **plateau de Longboyau**, autrefois agricole, le **cimetière parisien** forme un très grand espace arboré. Tout près, le grand ensemble des **Grands Champs**, en réaménagement avec l’Agence nationale pour la rénovation urbaine, rassemble des immeubles autour des mêmes **caves** et **locaux à poubelles**. Les chantiers délogent les colonies : le traitement se fait avec le **bailleur**, sur toutes les **parties communes**.',
        photo: { src: '/villes/thiais/cimetiere-parisien.jpg', alt: 'Une allée arborée du cimetière parisien de Thiais', legende: 'Une allée du cimetière parisien de Thiais : 103 hectares d’espaces arborés sur le plateau.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Avenue_A_Cimeti%C3%A8re_Parisien_Thiais_-_Thiais_(FR94)_-_2024-08-31_-_1.jpg' },
      },
      {
        nom: 'Le vieux village et le coteau',
        texte: 'Sur le **coteau**, berceau de la paroisse, le centre ancien garde des maisons avec **caves**, des cours et sa **fontaine-lavoir**. Plus loin, les lotissements de la **Vallée verte** et de **Green Valley**, construits dans les années 1980, ont jardins et vides sanitaires. Voir [rat dans le compost](/blog/rat-compost).',
        photo: { src: '/villes/thiais/fontaine-lavoir.jpg', alt: 'La fontaine-lavoir du vieux Thiais', legende: 'La fontaine-lavoir, dans le vieux Thiais : un centre ancien avec maisons, caves et cours.', credit: 'besopha', licence: 'CC BY-SA 2.0', page: W + 'Le_lavoir_(6499516531).jpg' },
      },
      {
        nom: 'Le pôle Thiais-Orly : métro 14 et tramway T7',
        texte: 'Thiais est desservie par la **ligne 14** du métro, avec les stations **Thiais-Orly** et **Chevilly-Larue**, et par le **tramway T7**, avec cinq stations sur la commune ou à proximité. Autour des gares, les travaux de voirie et de réseaux dérangent les rongeurs, qui cherchent alors refuge dans les immeubles et les pavillons voisins. Dès les premières traces, un diagnostic évite qu’une colonie s’installe dans les caves.',
        photo: { src: '/villes/thiais/station-thiais-orly.jpg', alt: 'Les abords de la station de métro Thiais-Orly', legende: 'Les abords de la station Thiais-Orly de la ligne 14 : un nouveau pôle de transport au sud de la ville.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Voie_Nord_Station_Thiais_Orly_M%C3%A9tro_Paris_-_Thiais_(FR94)_-_2026-07-28_-_1.jpg' },
      },
      {
        nom: 'Grignon et la vallée de la Seine',
        texte: 'Au sud, **Grignon**, hameau attesté dès le Moyen Âge et partagé avec Orly, a gardé sa vocation agricole jusqu’aux années 1980 et la fermeture de sa dernière ferme. Dans la **vallée**, sur des sols sablonneux, les quartiers sud et est, dont les cités des **Vergers de Grignon**, mêlent résidences, maisons et jardins ouvriers, à proximité de la Seine et d’Orly. Caves, parkings et jardins : nous traitons au plus près des points d’entrée, puis rebouchons.',
        photo: { src: '/villes/thiais/eglise-rue-de-grignon.jpg', alt: 'Carte postale ancienne de l’église et de la rue de Grignon à Thiais', legende: 'Carte postale ancienne : l’église et la rue de Grignon, au temps où Thiais était encore un bourg agricole.', credit: 'Auteur inconnu', licence: 'Domaine public', page: W + 'Thiais.Eglise_et_rue_de_Grignon.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Thiais (94320) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Commerce : réserves, cuisine, bennes. Résidence : caves, local à poubelles, parkings. Pavillon : jardin, abri, vide sanitaire.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Thiais (94320) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Un rongeur dans un restaurant ou un commerce', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles) et [nos services aux professionnels](/professionnels).' },
      { t: 'Des rats dans la cave d’une résidence', x: 'Le signe d’une colonie dans les parties communes. Prévenez le bailleur ou le syndic par écrit : le traitement doit couvrir tout le sous-sol.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [souris à Thiais](/souris/thiais) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des terriers dans le jardin d’un pavillon', x: 'Voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats).' },
      { t: 'Des rongeurs après un chantier voisin', x: 'Les travaux de réaménagement délogent les colonies : agissez dès les premières traces, avec le syndic ou le bailleur.' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à Thiais',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Un pavillon se traite à la charge de son propriétaire, une résidence à celle du **bailleur** ou du **syndic**, un commerce à celle de l’**exploitant**.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique ou dans un parc, alertez la **mairie de Thiais**.',
      'Nous intervenons aussi tout autour : [Vitry-sur-Seine](/deratisation/vitry-sur-seine), [Choisy-le-Roi](/deratisation/choisy-le-roi), [Orly](/deratisation/orly), [Rungis](/deratisation/rungis), [Chevilly-Larue](/deratisation/chevilly-larue) et [Paray-Vieille-Poste](/deratisation/paray-vieille-poste).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Thiais ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Commerce, pavillon ou résidence : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Intervenez-vous dans les commerces de Belle Épine et des zones commerciales ?', a: 'Oui, hors des heures d’ouverture, avec postes numérotés, registre et attestation pour vos contrôles d’hygiène, et contrat de suivi si besoin ([services aux professionnels](/professionnels)).' },
    { q: 'J’habite aux Grands Champs : qui paie la dératisation ?', a: 'Les parties communes relèvent du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Les travaux de réaménagement font-ils venir les rats ?', a: 'Les démolitions et chantiers délogent les colonies, qui cherchent refuge dans les bâtiments voisins. Fermez caves et locaux à poubelles, et faites traiter dès les premières traces ([mode de vie du rat](/blog/rat-mode-de-vie)).' },
    { q: 'J’ai des trous dans mon jardin : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Thiais ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [THIAIS_INSEE, THIAIS_WIKI, RSD_94, SPF_LEPTO],
}

// ── Valenton (25/11/2026) ──
const VALENTON_WIKI: Source = { label: 'Wikipédia, Valenton (quartiers, Plage bleue, station Seine-Amont du SIAAP, transports)', url: 'https://fr.wikipedia.org/wiki/Valenton' }
const VALENTON_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94074, Valenton', url: 'https://geo.api.gouv.fr/communes?code=94074&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['valenton'] = {
  maj: '2026-11-25',
  accroche: 'Un parc de 27 hectares autour d’un plan d’eau, une grande station d’épuration, des cités, un coteau de pavillons et des quartiers neufs : à Valenton, les rats ont de l’eau et des réseaux. Nous traitons secteur par secteur.',
  societe: {
    titre: 'Société de dératisation à Valenton (94460) : une ville de parcs et de réseaux',
    paras: [
      'Valenton compte **14 406 habitants** sur **5,31 km²**, dont environ **84 hectares d’espaces verts publics**. Le plus grand est le **parc départemental de la Plage bleue** (26,88 hectares), aménagé à partir de 1987 autour d’un plan d’eau. La commune accueille aussi la **station d’épuration Seine-Amont** du SIAAP, qui traite les eaux usées de la majeure partie du Val-de-Marne : Valenton est donc traversée par un **réseau d’assainissement** important, le chemin habituel du **surmulot**, le rat d’égout.',
      'La ville mêle des quartiers d’**habitat social** (la Lutèce, les Polognes), un **coteau pavillonnaire** (le Coteau, les Tourelles), une **zone commerciale** (le Champ-Saint-Julien), une **gare de triage** et des quartiers neufs au **Val Pompadour**, desservi depuis 2025 par le téléphérique **Câble 1**. Une société de dératisation y traite autant les **parties communes** des résidences que les **jardins** et les **commerces**.',
      'Nous intervenons à Valenton depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Valenton](/souris/valenton), [punaises de lit à Valenton](/punaises-de-lit/valenton) et [fourmis à Valenton](/fourmis/valenton).',
    ],
  },
  chiffres: [
    { valeur: '14 406', texte: 'habitants (population légale Insee), code postal 94460.', source: VALENTON_INSEE },
    { valeur: '84 ha', texte: 'd’espaces verts publics sur 531 hectares, dont le parc de la Plage bleue.', source: VALENTON_WIKI },
    { valeur: '26,88 ha', texte: 'pour le parc départemental de la Plage bleue, Trophée du paysage en 1993.', source: VALENTON_WIKI },
    { valeur: '1,6 M', texte: 'équivalent-habitants pour la station d’épuration Seine-Amont, qui traite les eaux usées de la majeure partie du 94.', source: VALENTON_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Valenton : la ville quartier par quartier',
    intro: 'Valenton compte le **Fonx**, le **Centre-ville**, la **Lutèce**, le **Coteau**, les **Polognes**, les **Tourelles**, le **Champ-Saint-Julien** et le **Val Pompadour**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'La Lutèce et la Plage bleue',
        texte: 'En bordure du **parc de la Plage bleue**, le quartier de la **Lutèce** est composé majoritairement de logements sociaux. Le plan d’eau, les pelouses et les poubelles du parc attirent les rongeurs vers les **caves** et **locaux à poubelles** voisins. Le traitement des parties communes se fait avec le **bailleur**.',
        photo: { src: '/villes/valenton/parc-de-la-plage-bleue.jpg', alt: 'Le parc départemental de la Plage bleue à Valenton, avec son plan d’eau', legende: 'Le parc de la Plage bleue et son plan d’eau : 27 hectares d’espaces verts au bord des quartiers.', credit: 'Rémih', licence: 'CC BY-SA 4.0', page: W + 'Parc_d%C3%A9partemental_de_la_Plage-Bleue_08.jpg' },
      },
      {
        nom: 'Le Val Pompadour et les quartiers neufs',
        texte: 'Au nord, le **Val Pompadour** est en pleine expansion, avec plus de 600 logements nouveaux et la station **Valenton** du **Câble 1**. Les chantiers délogent les colonies, qui cherchent un abri dans les **parkings** et **locaux techniques** des immeubles récents : il faut agir dès les premières traces, avec le **syndic**.',
        photo: { src: '/villes/valenton/vue-aerienne-val-pompadour.jpg', alt: 'Vue aérienne du nord de Valenton et du Val Pompadour', legende: 'Vue aérienne du nord de Valenton : le Val Pompadour, les voies ferrées et les grands axes.', credit: 'Suaudeau', licence: 'CC BY-SA 4.0', page: W + 'Vue-aerienne-de-Valenton-nord.jpg' },
      },
      {
        nom: 'Le Centre-ville, le Fonx et le château',
        texte: 'Le **centre-ville**, avec son marché principal et ses commerces, et le **Fonx** voisin mêlent immeubles et maisons anciennes ; la ville garde aussi son **château**. Marché, commerces de bouche et caves : nous intervenons hors des heures d’ouverture et inspectons soupiraux et cours.',
        photo: { src: '/villes/valenton/chateau-de-valenton.jpg', alt: 'Le château de Valenton', legende: 'Le château de Valenton : un bâti ancien, avec caves et dépendances.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Ch%C3%A2teau_Valenton_15.jpg' },
      },
      {
        nom: 'Le Coteau, les Polognes et les Tourelles',
        texte: 'Sur le **plateau**, le **Coteau** et les **Tourelles** sont des quartiers **pavillonnaires** ; les **Polognes** comptent des logements sociaux. Jardins, composteurs, abris et vide sanitaires d’un côté, caves partagées de l’autre : nous adaptons le traitement. Voir [rat dans le compost](/blog/rat-compost).',
      },
      {
        nom: 'Le Champ-Saint-Julien, le triage et les réseaux',
        texte: 'La zone commerciale du **Champ-Saint-Julien**, avec ses moyennes surfaces et ses restaurants, la **gare de triage** et les **réseaux d’assainissement** offrent couvert et nourriture aux rongeurs. Pour une entreprise : postes **numérotés**, **registre** et **attestation**.',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Valenton (94460) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Résidence : caves, vide-ordures, local à poubelles. Pavillon : jardin, abri, vide sanitaire. Commerce : réserves, cuisine, bennes.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Valenton (94460) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans la cave ou au local à poubelles d’une cité', x: 'Le signe d’une colonie dans les parties communes. Prévenez le bailleur par écrit : le traitement doit couvrir tout le sous-sol.' },
      { t: 'Un rat qui sort des toilettes', x: 'Avec un réseau d’assainissement aussi important, l’égout est un chemin direct : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes).' },
      { t: 'Des rats dans les parkings d’une résidence neuve', x: 'Les chantiers voisins délogent les colonies : prévenez le syndic dès les premières traces.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [souris à Valenton](/souris/valenton) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des terriers dans le jardin d’un pavillon', x: 'Voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à Valenton',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Une résidence sociale se traite à la demande du **bailleur**, une copropriété à celle du **syndic**, un pavillon à celle de son propriétaire.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique, alertez la **mairie de Valenton** ; le parc de la Plage bleue est un parc départemental.',
      'Nous intervenons aussi tout autour : [Villeneuve-Saint-Georges](/deratisation/villeneuve-saint-georges), [Choisy-le-Roi](/deratisation/choisy-le-roi), [Créteil](/deratisation/creteil), [Limeil-Brévannes](/deratisation/limeil-brevannes) et [Bonneuil-sur-Marne](/deratisation/bonneuil-sur-marne).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Valenton ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon, commerce ou résidence : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'La Plage bleue attire-t-elle les rats vers les immeubles ?', a: 'Un grand parc avec un plan d’eau offre abri et nourriture aux rongeurs ([mode de vie du rat](/blog/rat-mode-de-vie)). Les résidences voisines doivent garder caves et locaux à poubelles fermés.' },
    { q: 'J’habite à la Lutèce ou aux Polognes : qui paie la dératisation ?', a: 'Les parties communes relèvent du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Je vis au Val Pompadour et je vois des rats : pourquoi ?', a: 'Les chantiers voisins délogent les colonies, qui cherchent un nouvel abri dans les immeubles récents. Signalez-le vite au syndic : un traitement rapide évite l’installation.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Valenton ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [VALENTON_INSEE, VALENTON_WIKI, RSD_94, SPF_LEPTO],
}

// ── Villeneuve-le-Roi (25/11/2026) ──
const VLR_WIKI: Source = { label: 'Wikipédia, Villeneuve-le-Roi (coteau, Seine, aéroport, pavillons, Haut-Pays, Faisanderie)', url: 'https://fr.wikipedia.org/wiki/Villeneuve-le-Roi' }
const VLR_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94077, Villeneuve-le-Roi', url: 'https://geo.api.gouv.fr/communes?code=94077&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['villeneuve-le-roi'] = {
  maj: '2026-11-25',
  accroche: 'Une ville de pavillons qui descend du plateau de l’aéroport jusqu’à la Seine : à Villeneuve-le-Roi, les rats remontent des berges et des voies ferrées vers les jardins. Nous protégeons votre maison.',
  societe: {
    titre: 'Société de dératisation à Villeneuve-le-Roi (94290) : une ville de pavillons sur le coteau de la Seine',
    paras: [
      'Villeneuve-le-Roi compte **21 000 habitants** sur **8,44 km²**, entre l’**aéroport d’Orly** à l’ouest, sur le plateau, et la **Seine** à l’est, en contrebas. La ville **s’étire à flanc de coteau** entre les deux, de 91 à 30 mètres d’altitude, traversée par la **ligne ferroviaire Paris-Bordeaux** et le **RER C**. Berges, talus ferroviaires et réseaux qui descendent vers le fleuve : le terrain du **surmulot**.',
      'Contrairement à ses voisines Orly et Villeneuve-Saint-Georges, Villeneuve-le-Roi se caractérise par un **fort taux de pavillons**. Dès 1898, le **lotissement du parc de la Faisanderie**, sur 102 hectares, a attiré des Parisiens ; le **Haut-Pays** garde des maisons de l’ancien village agricole. Pour une société de dératisation, Villeneuve-le-Roi, ce sont surtout des **jardins**, des **garages**, des **caves** et des **vide sanitaires**.',
      'Nous intervenons à Villeneuve-le-Roi depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Villeneuve-le-Roi](/souris/villeneuve-le-roi), [punaises de lit à Villeneuve-le-Roi](/punaises-de-lit/villeneuve-le-roi) et [fourmis à Villeneuve-le-Roi](/fourmis/villeneuve-le-roi).',
    ],
  },
  chiffres: [
    { valeur: '21 000', texte: 'habitants (population légale Insee), code postal 94290.', source: VLR_INSEE },
    { valeur: '102 ha', texte: 'pour le lotissement du parc de la Faisanderie, lancé dès 1898.', source: VLR_WIKI },
    { valeur: '61 m', texte: 'de dénivelé entre le plateau de l’aéroport (91 m) et les bords de Seine (30 m).', source: VLR_WIKI },
    { valeur: '1910', texte: 'construction du kiosque Art nouveau, symbole de la ville, place Amédée-Soupault.', source: VLR_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Villeneuve-le-Roi : la ville secteur par secteur',
    intro: 'Des **bords de Seine** au **Haut-Pays**, du **centre** et de son kiosque aux lotissements de la **Faisanderie**, le long des **voies ferrées**, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les quartiers pavillonnaires et la Faisanderie',
        texte: 'Les grands lotissements, dont celui de la **Faisanderie**, offrent des rues entières de **maisons avec jardin**. Composteurs, poulaillers, abris et vide sanitaires : c’est là que nous intervenons le plus. Voir [rat dans le compost](/blog/rat-compost) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: { src: '/villes/villeneuve-le-roi/vue-aerienne-seine-coteau.jpg', alt: 'Vue aérienne des quartiers pavillonnaires de Villeneuve-le-Roi et de la voie ferrée', legende: 'Vue aérienne de Villeneuve-le-Roi : des rues de pavillons le long de la voie ferrée Paris-Bordeaux.', credit: 'Poudou99', licence: 'CC BY 3.0', page: W + 'Vue_a%C3%A9rienne_de_Villeneuve_le_Roi_IMG_9996.JPG' },
      },
      {
        nom: 'Les bords de Seine et le bas de la ville',
        texte: 'À l’est, au pied du coteau, les maisons proches de la **Seine** et de ses berges, en cours d’aménagement, sont les plus exposées : l’eau et la végétation attirent le rat. Nous contrôlons **soupiraux**, **regards** et pied des murs, surtout après de fortes pluies.',
      },
      {
        nom: 'Le centre et le kiosque',
        texte: 'Autour de la **place Amédée-Soupault** et de son **kiosque Art nouveau** de 1910, commerces et immeubles partagent caves et locaux à déchets. Pour un commerce : postes **numérotés**, **registre** et **attestation**, avec passages hors des heures d’ouverture.',
        photo: { src: '/villes/villeneuve-le-roi/kiosque-place-amedee-soupault.jpg', alt: 'Le kiosque Art nouveau de la place Amédée-Soupault à Villeneuve-le-Roi', legende: 'Le kiosque de 1910, place Amédée-Soupault : le cœur de la ville et ses commerces.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Kiosque_Place_Am%C3%A9d%C3%A9e_Soupault_-_Villeneuve-le-Roi_(FR94)_-_2022-06-05_-_4.jpg' },
      },
      {
        nom: 'Le Haut-Pays et le vieux village',
        texte: 'Le **Haut-Pays** garde les maisons de l’ancien **village agricole** : murs de pierre, **caves**, dépendances et jardins. Les rongeurs y trouvent de nombreuses cachettes ; nous inspectons chaque ouverture et rebouchons après le traitement.',
        photo: { src: '/villes/villeneuve-le-roi/eglise-saint-pierre-saint-paul.jpg', alt: 'L’église Saint-Pierre-Saint-Paul de Villeneuve-le-Roi', legende: 'L’église Saint-Pierre-Saint-Paul : Villeneuve-le-Roi garde un bâti ancien avec caves et murs de pierre.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + '%C3%89glise_Saints_Pierre_Paul_-_Villeneuve-le-Roi_(FR94)_-_2022-06-05_-_3.jpg' },
      },
      {
        nom: 'Les voies ferrées et la lisière de l’aéroport',
        texte: 'Les **talus ferroviaires** de la ligne Paris-Bordeaux et les abords de l’**aéroport** forment des couloirs de végétation où circulent les rongeurs. Les jardins qui les bordent doivent surveiller clôtures, abris et **terriers**.',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Villeneuve-le-Roi (94290) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes, des terriers ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le tour de la maison', x: 'Jardin, abri, garage, cave, vide sanitaire, combles ; près de la Seine, soupiraux et regards.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Villeneuve-le-Roi (94290) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des terriers dans le jardin d’un pavillon', x: 'Trous au pied des murs, sous la terrasse ou l’abri : voir [le mode de vie du rat](/blog/rat-mode-de-vie) et [la reproduction des rats](/blog/reproduction-des-rats).' },
      { t: 'Des souris dans la maison à l’automne', x: 'Elles entrent par le moindre interstice : voir [souris à Villeneuve-le-Roi](/souris/villeneuve-le-roi) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des bruits sous le plancher ou dans les combles', x: 'Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire) et [rats dans les combles](/blog/rats-dans-les-combles).' },
      { t: 'Des rats attirés par le poulailler ou les mangeoires', x: 'Voir [nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
      { t: 'Un rongeur dans un commerce du centre', x: 'Postes numérotés, registre, attestation : voir [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Villeneuve-le-Roi',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Dans une ville de pavillons comme Villeneuve-le-Roi, c’est le plus souvent au **propriétaire** de faire appel à une entreprise de dératisation ; pour une résidence, au **syndic** ou au **bailleur**.',
      'Pour des rats sur la voie publique ou les berges, alertez la **mairie de Villeneuve-le-Roi**. Les rats ne connaissent pas les clôtures : prévenir vos voisins aide à traiter le secteur.',
      'Nous intervenons aussi tout autour : [Orly](/deratisation/orly), [Ablon-sur-Seine](/deratisation/ablon-sur-seine), [Villeneuve-Saint-Georges](/deratisation/villeneuve-saint-georges), [Choisy-le-Roi](/deratisation/choisy-le-roi), [Athis-Mons](/deratisation/athis-mons) et [Paray-Vieille-Poste](/deratisation/paray-vieille-poste).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Villeneuve-le-Roi ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon avec jardin : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Les bords de Seine attirent-ils les rats ?', a: 'L’eau et la végétation des berges sont favorables au surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Les maisons du bas de la ville doivent surveiller jardins, regards et soupiraux.' },
    { q: 'J’ai des trous dans ma pelouse : rats ou taupes ?', a: 'Un terrier de rat est un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe. Une taupe laisse des monticules de terre. Envoyez-nous une photo.' },
    { q: 'Pourquoi des souris chaque automne dans ma maison ?', a: 'Quand il fait froid, les souris cherchent la chaleur et passent par le moindre interstice. Nous trouvons et bouchons leurs entrées ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).' },
    { q: 'Mon compost ou mon poulailler attire-t-il les rats ?', a: 'Oui, s’ils donnent accès à la nourriture. Fermez le composteur, ramassez les graines le soir et rangez-les en bacs fermés (voir [rat dans le compost](/blog/rat-compost)).' },
    { q: 'Qui paie la dératisation d’une résidence ?', a: 'Les parties communes relèvent du syndic ou du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Peut-on dératiser sans poison dans un jardin avec chien ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès. S’il faut un appât, il est placé dans des postes verrouillés.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
  ],
  sources: [VLR_INSEE, VLR_WIKI, RSD_94, SPF_LEPTO],
}

// ── Villeneuve-Saint-Georges (25/11/2026) ──
const VSG_WIKI: Source = { label: 'Wikipédia, Villeneuve-Saint-Georges (Seine et Yerres, crue de 1910, quartiers, gare de triage, logement)', url: 'https://fr.wikipedia.org/wiki/Villeneuve-Saint-Georges' }
const VSG_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94078, Villeneuve-Saint-Georges', url: 'https://geo.api.gouv.fr/communes?code=94078&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['villeneuve-saint-georges'] = {
  maj: '2026-11-25',
  accroche: 'Au confluent de la Seine et de l’Yerres, avec un centre ancien inondé sous 3,20 m d’eau en 1910, une immense gare de triage et des grands ensembles sur le plateau : à Villeneuve-Saint-Georges, les rats ont tous les terrains. Nous les traitons un par un.',
  societe: {
    titre: 'Société de dératisation à Villeneuve-Saint-Georges (94190) : une ville au confluent de la Seine et de l’Yerres',
    paras: [
      'Villeneuve-Saint-Georges compte **36 221 habitants** sur **8,07 km²**, entre 30 et 97 mètres d’altitude. Deux cours d’eau la traversent : la **Seine** et l’**Yerres**, qui s’y jette. Lors de la **crue de 1910**, l’eau est montée jusqu’à **3,20 mètres** dans le centre, à l’angle de la rue des Écoles et de l’avenue Carnot, où l’on circulait en bateau. Berges, quais et caves inondables : un terrain idéal pour le **surmulot**, le rat d’égout.',
      'La ville réunit des quartiers très différents : un **centre ancien** en revitalisation, la **gare de triage**, autrefois l’une des plus grandes d’Europe, des **grands ensembles** au Nord et sur le Plateau, et des quartiers de **pavillons**. En 2021, **68,5 % des logements** étaient des appartements et **27,8 %** des maisons. Pour une société de dératisation, ce sont autant de **caves anciennes**, de **parties communes** et de **jardins** à traiter.',
      'Nous intervenons à Villeneuve-Saint-Georges depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Villeneuve-Saint-Georges](/souris/villeneuve-saint-georges), [punaises de lit à Villeneuve-Saint-Georges](/punaises-de-lit/villeneuve-saint-georges) et [fourmis à Villeneuve-Saint-Georges](/fourmis/villeneuve-saint-georges).',
    ],
  },
  chiffres: [
    { valeur: '36 221', texte: 'habitants (population légale Insee), code postal 94190.', source: VSG_INSEE },
    { valeur: '3,20 m', texte: 'd’eau dans le centre-ville lors de la crue de 1910, à l’angle de la rue des Écoles et de l’avenue Carnot.', source: VSG_WIKI },
    { valeur: '2', texte: 'cours d’eau : la Seine et l’Yerres, qui s’y jette sur le territoire de la commune.', source: VSG_WIKI },
    { valeur: '68,5 %', texte: 'des logements sont des appartements et 27,8 % des maisons (2021), sur 13 991 logements.', source: VSG_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Villeneuve-Saint-Georges : la ville quartier par quartier',
    intro: 'Villeneuve compte sept quartiers, dont le **Centre**, **Blandin-Belleplace**, **Villeneuve-Triage**, le **Plateau-Hauts de Villeneuve**, le **Val Saint-Georges** et le **quartier Nord**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le Centre et les quais de Seine',
        texte: 'Au sud, bordé par la **Seine**, le centre ancien concentre commerces, marché et immeubles anciens ; il bénéficie d’un programme de revitalisation des quartiers anciens dégradés. **Caves voûtées**, cours, réseaux anciens et proximité du fleuve : nous traitons les sous-sols, rebouchons les passages et contrôlons les **regards**.',
        photo: { src: '/villes/villeneuve-saint-georges/quais-de-seine.jpg', alt: 'Les quais de Seine à Villeneuve-Saint-Georges', legende: 'Les quais de Seine à Villeneuve-Saint-Georges : péniches, berges et le centre ancien sur le coteau.', credit: 'Stéphane Abélard', licence: 'CC BY-SA 4.0', page: W + 'Quais_de_Seine_%C3%A0_Villeneuve-Saint-Georges.jpg' },
      },
      {
        nom: 'Les secteurs inondables',
        texte: 'Lors de la crue de 1910, la **gare**, sa place, l’avenue Carnot et la rue de Paris ont été inondées. Ces secteurs bas gardent des **caves humides** où les rats se réfugient, surtout quand la Seine ou l’Yerres montent. Nous inspectons les sous-sols après les épisodes de pluie.',
        photo: { src: '/villes/villeneuve-saint-georges/crue-1910-place-de-la-gare.jpg', alt: 'Carte postale de la place de la gare de Villeneuve-Saint-Georges inondée en 1910', legende: 'La place de la gare inondée lors de la crue de 1910 : les secteurs bas gardent des caves humides.', credit: 'Carte postale ancienne, scan Claude_villetaneuse', licence: 'Domaine public', page: W + 'ELD_-_CRUE_DE_LA_SEINE_-_VILLENEUVE-SAINT-GEORGES_-_Place_de_la_Gare.JPG' },
      },
      {
        nom: 'Villeneuve-Triage et la gare de triage',
        texte: 'Entre la **Seine** à l’ouest et l’immense **gare de triage** à l’est, ce quartier isolé est relié par une passerelle de près de 400 mètres. Voies, friches ferroviaires et talus forment de vastes couloirs de végétation pour les rongeurs, qui s’approchent des maisons voisines.',
        photo: { src: '/villes/villeneuve-saint-georges/gare-de-triage.jpg', alt: 'Vue aérienne de la gare de triage de Villeneuve-Saint-Georges', legende: 'La gare de triage vue du ciel : voies, friches et talus sur des dizaines d’hectares.', credit: 'Vertounoir', licence: 'CC BY-SA 4.0', page: W + 'Villeneuve_saint_Georges_triage_juillet_2006.jpg' },
      },
      {
        nom: 'Le quartier Nord et le Plateau',
        texte: 'Au **Nord**, les grands ensembles des Graviers, Sellier, La Passerelle, Guynemer et Thimmonier, et sur le **Plateau**, le Bois Matar et la Cité SNCF, sont des quartiers prioritaires en réhabilitation. Caves, vide-ordures et locaux à poubelles partagés : le traitement se fait avec le **bailleur**, sur toutes les **parties communes**.',
        photo: { src: '/villes/villeneuve-saint-georges/quartier-nord.jpg', alt: 'Rue Jean-Guyonnet dans le quartier Nord de Villeneuve-Saint-Georges', legende: 'Rue Jean-Guyonnet, quartier Nord : immeubles et locaux à poubelles partagés.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Rue_Jean_Guyonnet_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-11_-_1.jpg' },
      },
      {
        nom: 'Blandin-Belleplace et le Val Saint-Georges',
        texte: 'Blandin-Belleplace, quartier surtout **pavillonnaire** à la limite de Montgeron et de Crosne, a été touché avec Triage par les **inondations de juin 2016 et de janvier 2018**. Jardins, abris et vide sanitaires humides attirent les rongeurs. Nous traitons les **terriers** et fermons les accès. Voir [rat dans le compost](/blog/rat-compost) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Villeneuve-Saint-Georges (94190) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Centre ancien : caves, cours, regards. Grand ensemble : vide-ordures, caves, local à poubelles. Pavillon : jardin, abri, vide sanitaire.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Villeneuve-Saint-Georges (94190) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans la cave d’un immeuble ancien du centre', x: 'Caves anciennes, réseaux vétustes et proximité de la Seine : nous traitons le sous-sol entier, puis rebouchons. Prévenez le syndic ou le bailleur par écrit.' },
      { t: 'Des rats après une montée des eaux', x: 'Quand la Seine ou l’Yerres montent, les rats quittent les berges pour les caves. Faites contrôler les sous-sols après les fortes pluies.' },
      { t: 'Des rats au vide-ordures d’une cité', x: 'Le signe d’une colonie dans les parties communes : le bailleur organise le traitement, nous rebouchons ensuite les passages vers les logements.' },
      { t: 'Un rat qui sort des toilettes', x: 'Près du fleuve, le réseau d’assainissement est un chemin direct : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes).' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [souris à Villeneuve-Saint-Georges](/souris/villeneuve-saint-georges) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à Villeneuve-Saint-Georges',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Les grands ensembles se traitent à la demande du **bailleur**, les immeubles en copropriété du centre à celle du **syndic**, les pavillons à celle de leur propriétaire.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur les quais ou la voie publique, alertez la **mairie de Villeneuve-Saint-Georges**. Pour un logement insalubre, la mairie ou l’Agence régionale de santé peuvent aussi être saisies.',
      'Nous intervenons aussi tout autour : [Valenton](/deratisation/valenton), [Villeneuve-le-Roi](/deratisation/villeneuve-le-roi), [Limeil-Brévannes](/deratisation/limeil-brevannes), [Choisy-le-Roi](/deratisation/choisy-le-roi) et [Ablon-sur-Seine](/deratisation/ablon-sur-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Villeneuve-Saint-Georges ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Immeuble, pavillon ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'La Seine et l’Yerres font-elles venir les rats ?', a: 'Oui : l’eau, les berges et les caves inondables sont le territoire du surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Les immeubles et maisons proches doivent surveiller caves, soupiraux et regards.' },
    { q: 'J’habite un immeuble ancien du centre : pourquoi des rats ?', a: 'Les caves anciennes, les réseaux vétustes et la proximité de la Seine leur offrent abri et passages. Le traitement doit couvrir tout le sous-sol, avec rebouchage des accès.' },
    { q: 'J’habite aux Graviers ou au Bois Matar : qui paie la dératisation ?', a: 'Les parties communes relèvent du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Villeneuve-Saint-Georges ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [VSG_INSEE, VSG_WIKI, RSD_94, SPF_LEPTO],
}

// ── Villiers-sur-Marne (26/11/2026) ──
const VSM_WIKI: Source = { label: 'Wikipédia, Villiers-sur-Marne (ru de la Lande, sous-sol de marne, quartiers, Hautes-Noues, logement, bois Saint-Martin)', url: 'https://fr.wikipedia.org/wiki/Villiers-sur-Marne' }
const VSM_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94079, Villiers-sur-Marne', url: 'https://geo.api.gouv.fr/communes?code=94079&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['villiers-sur-marne'] = {
  maj: '2026-11-26',
  accroche: 'À Villiers-sur-Marne, la Marne ne coule pas : le ruisseau de la ville, le ru de la Lande, a été transformé en égout souterrain. Ajoutez un sol de marne qui fissure les maisons, des grands ensembles et le chantier de la ligne 15 : les rats ont de quoi faire. Nous aussi.',
  societe: {
    titre: 'Société de dératisation à Villiers-sur-Marne (94350) : une ville sur la marne, sans la Marne',
    paras: [
      'Villiers-sur-Marne compte **33 162 habitants** sur **4,32 km²**, entre 66 et 103 mètres d’altitude, sur le plateau de Brie. Surprise : la **Marne ne traverse pas** la commune, elle passe à moins de 800 mètres, à Bry-sur-Marne. Le nom vient du **sous-sol de marne bleue**, une glaise qui gonfle et se rétracte : les constructions bougent et des **fissures** apparaissent régulièrement. Pour un rongeur, chaque fissure est une porte d’entrée.',
      'Le ruisseau local, le **ru de la Lande**, a été **canalisé et transformé en égout souterrain**, sous la voie ferrée. Les égouts sont l’habitat du **surmulot** : c’est par ce réseau que les rats circulent sous la ville. En 2020, **65,7 % des logements** étaient des appartements et **32,1 %** des maisons : à Villiers, nous traitons autant de **caves d’immeubles** que de **jardins de pavillons**.',
      'Nous intervenons à Villiers-sur-Marne depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [souris à Villiers-sur-Marne](/souris/villiers-sur-marne), [punaises de lit à Villiers-sur-Marne](/punaises-de-lit/villiers-sur-marne) et [fourmis à Villiers-sur-Marne](/fourmis/villiers-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '33 162', texte: 'habitants (population légale Insee), code postal 94350.', source: VSM_INSEE },
    { valeur: '800 m', texte: 'à peine séparent Villiers de la Marne, qui ne traverse pas la commune : le nom vient de son sous-sol de marne bleue.', source: VSM_WIKI },
    { valeur: '7 000', texte: 'habitants environ aux Hautes-Noues, quartier prioritaire depuis 2015, soit près d’un quart de la ville.', source: VSM_WIKI },
    { valeur: '32,1 %', texte: 'des logements sont des maisons individuelles et 65,7 % des appartements (2020).', source: VSM_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Villiers-sur-Marne : la ville quartier par quartier',
    intro: 'Villiers compte une douzaine de quartiers, des **Hautes-Noues** au **Bois de Gaumont**, des **Boutareines** aux **Fontaines Giroux**. Beaucoup sont nés dans les années 1960 et 1970 avec la ville nouvelle de **Marne-la-Vallée**, d’autres sont des lotissements des années 1930. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les Hautes-Noues et les grands ensembles',
        texte: 'Quartier prioritaire depuis 2015, à la limite de **Noisy-le-Grand**, les Hautes-Noues réunissent près de 7 000 habitants. Caves, vide-ordures, locaux à poubelles et espaces verts entre les immeubles : le traitement se fait avec le **bailleur**, sur toutes les **parties communes**, puis nous rebouchons les passages vers les logements.',
        photo: { src: '/villes/villiers-sur-marne/hautes-noues.jpg', alt: 'Immeubles du quartier des Hautes-Noues à Villiers-sur-Marne', legende: 'Les Hautes-Noues, quartier prioritaire : immeubles, parkings et locaux à poubelles partagés.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + "Arr%C3%AAt_Bus_Ferdinand_Buisson_Boulevard_Bishop%27s_Stortford_-_Villiers-sur-Marne_(FR94)_-_2022-03-17_-_3.jpg" },
      },
      {
        nom: 'Le secteur de la gare et le chantier de la ligne 15',
        texte: 'Le **ru de la Lande** coule désormais en égout sous la voie ferrée. Autour de la gare du **RER E** et du futur pôle **Villiers - Champigny - Bry** de la ligne 15, les grands travaux de terrassement remuent le sous-sol et peuvent déloger les rongeurs vers les immeubles et pavillons voisins. Nous contrôlons caves, regards et jardins proches.',
        photo: { src: '/villes/villiers-sur-marne/chantier-ligne-15.jpg', alt: 'Chantier de la gare Villiers - Champigny - Bry de la ligne 15 à Villiers-sur-Marne', legende: 'Le chantier de la gare Villiers - Champigny - Bry de la ligne 15, en 2020.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Chantier_Station_M%C3%A9tro_Ligne_15_Bry_Villiers_Champigny_Villiers_Marne_10.jpg' },
      },
      {
        nom: 'Le bois Saint-Martin et ses pavillons',
        texte: 'Au sud-est, le **bois Saint-Martin** est partagé avec Noisy-le-Grand, Le Plessis-Trévise, Émerainville et Pontault-Combault ; la ville compte près de **14 hectares** d’espaces naturels, avec le parc du Bois-Saint-Denis. Les pavillons en lisière ont jardins, composts et abris : nous traitons les **terriers** et fermons les accès. Voir [rat dans le compost](/blog/rat-compost).',
        photo: { src: '/villes/villiers-sur-marne/avenue-bois-saint-martin.jpg', alt: 'Avenue du Bois-Saint-Martin, pavillons à Villiers-sur-Marne', legende: 'Avenue du Bois-Saint-Martin : pavillons, haies et jardins près du bois.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Avenue_Bois_Saint_Martin_-_Villiers-sur-Marne_(FR94)_-_2021-10-02_-_1.jpg' },
      },
      {
        nom: 'Les Perroquets, le Bois de Gaumont et le Centre',
        texte: 'Les lotissements des années 1930, notamment au **Bois de Gaumont**, et les ruelles pavillonnaires comme le **Cottage des Perroquets** ont des maisons anciennes, des **vide sanitaires** et des murs que la marne fait bouger. Les souris et les rats passent par les fissures : nous les repérons et les rebouchons. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: { src: '/villes/villiers-sur-marne/cottage-perroquets.jpg', alt: 'Ruelle pavillonnaire du Cottage des Perroquets à Villiers-sur-Marne', legende: 'Le Cottage des Perroquets : ruelle de pavillons, murets et jardins.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Cottage_Perroquets_-_Villiers-sur-Marne_(FR94)_-_2022-03-14_-_1.jpg' },
      },
      {
        nom: 'Les Boutareines, les Portes de Villiers et les zones commerciales',
        texte: 'Vers **Champigny-sur-Marne**, les Boutareines accueillent grandes enseignes et entrepôts, et les Portes de Villiers un espace commercial le long de l’**A4**. Quais de livraison, bennes et restauration : nous proposons un **contrat de suivi** aux professionnels. Voir [dératisation pour les professionnels](/professionnels).',
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Villiers-sur-Marne (94350) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Grand ensemble : vide-ordures, caves, local à poubelles. Pavillon : jardin, abri, vide sanitaire, fissures. Commerce : réserves et quais.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Fissures et passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Villiers-sur-Marne (94350) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans le jardin d’un pavillon', x: 'Terriers au pied des haies, sous l’abri ou le compost : nous traitons la colonie et fermons les accès à la maison.' },
      { t: 'Des souris par les fissures d’une maison', x: 'Le sol de marne fait bouger les murs : une fissure de quelques millimètres suffit à une souris. Voir [souris à Villiers-sur-Marne](/souris/villiers-sur-marne) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des rats au vide-ordures d’un immeuble', x: 'Le signe d’une colonie dans les parties communes : le bailleur ou le syndic organise le traitement, nous rebouchons ensuite les passages.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’égouts, dont l’ancien ru de la Lande, est leur autoroute : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes).' },
      { t: 'Des rats derrière un commerce', x: 'Bennes et réserves des zones commerciales : un contrat de suivi avec passages réguliers évite le retour des rongeurs.' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, bailleur : qui fait quoi à Villiers-sur-Marne',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** d’empêcher l’installation des rongeurs. Les grands ensembles se traitent à la demande du **bailleur**, les copropriétés à celle du **syndic**, les pavillons à celle de leur propriétaire.',
      'Locataire, signalez les rats **par écrit**, avec photos et dates. Pour des rats sur la voie publique ou dans un parc, alertez la **mairie de Villiers-sur-Marne**. Pour un logement insalubre, la mairie ou l’Agence régionale de santé peuvent aussi être saisies.',
      'Nous intervenons aussi tout autour : [Champigny-sur-Marne](/deratisation/champigny-sur-marne), [Bry-sur-Marne](/deratisation/bry-sur-marne), [Le Plessis-Trévise](/deratisation/le-plessis-trevise) et [Chennevières-sur-Marne](/deratisation/chennevieres-sur-marne).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Villiers-sur-Marne ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Immeuble, pavillon ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Pourquoi y a-t-il des rats à Villiers alors que la Marne n’y passe pas ?', a: 'Parce que les rats vivent surtout dans les égouts, et le ruisseau de la ville, le ru de la Lande, est devenu un égout souterrain. Ajoutez jardins, composts et locaux à poubelles : ils ont abri et nourriture ([mode de vie du rat](/blog/rat-mode-de-vie)).' },
    { q: 'Les fissures de ma maison laissent-elles entrer les rongeurs ?', a: 'Oui : le sous-sol de marne fait bouger les constructions. Une souris passe par un trou de la taille d’un crayon, un rat par une ouverture à peine plus large. Le rebouchage fait partie de notre traitement.' },
    { q: 'J’habite aux Hautes-Noues : qui paie la dératisation ?', a: 'Les parties communes relèvent du bailleur. Le règlement sanitaire du Val-de-Marne ([article 119](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026)) fait de la lutte contre les rongeurs une obligation des propriétaires, syndics, bailleurs et occupants.' },
    { q: 'Le chantier de la ligne 15 fait-il fuir les rats vers les maisons ?', a: 'Les grands terrassements peuvent déranger les rongeurs installés dans le sol. Si vous voyez des rats apparaître près des travaux, faites contrôler cave, jardin et regards.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Villiers-sur-Marne ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [VSM_INSEE, VSM_WIKI, RSD_94, SPF_LEPTO],
}

// ── Hauts-de-Seine (92) : sources communes (27/11/2026). Pas de texte officiel lisible donnant le numéro de l'article
// « rongeurs » du règlement sanitaire du 92 : on cite la loi de 1989 et les articles 26 et 120 rappelés par Meudon.
const LOI_89: Source = { label: 'Loi n° 89-462 du 6 juillet 1989 tendant à améliorer les rapports locatifs, article 6 (Légifrance)', url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000509310' }
const MEUDON_RSD92: Source = { label: 'Ville de Meudon, Animaux nuisibles et sauvages (dératisation, assainissement par GPSO, règlement sanitaire départemental des Hauts-de-Seine)', url: 'https://meudon.fr/mon-quotidien/environnement/animaux/animaux-nuisibles-et-sauvages/' }
const QUI_PAIE_92 = '**Qui paie** : dans un logement loué, le bailleur doit fournir un logement exempt de nuisibles (loi du 6 juillet 1989, **article 6**) ; en copropriété, les parties communes relèvent du **syndic** ; une maison, de son propriétaire.'
const REGLEMENT_92 = 'loi du 6 juillet 1989 et règlement sanitaire départemental des Hauts-de-Seine'

// ── Boulogne-Billancourt (27/11/2026) ──
const BB_WIKI: Source = { label: 'Wikipédia, Boulogne-Billancourt (boucle de la Seine, crues, quartiers, île Seguin, Trapèze, logement, parcs)', url: 'https://fr.wikipedia.org/wiki/Boulogne-Billancourt' }
const BB_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92012, Boulogne-Billancourt', url: 'https://geo.api.gouv.fr/communes?code=92012&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['boulogne-billancourt'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Une plaine basse enserrée par la Seine, 96 % d’appartements, l’île Seguin, ancien site Renault, et le bois de Boulogne au nord : à Boulogne-Billancourt, les rats passent du fleuve aux caves d’immeubles. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Boulogne-Billancourt (92100) : la ville la plus peuplée du 92, dans une boucle de la Seine',
    paras: [
      'Boulogne-Billancourt compte **119 019 habitants** sur **6,15 km²** : c’est la commune la plus peuplée des Hauts-de-Seine, avec près de **19 300 habitants au km²**. Elle occupe une **plaine basse**, entre 28 et 40 mètres d’altitude, bordée au sud et à l’ouest par une **boucle de la Seine** et au nord par le **bois de Boulogne**. Sols de sables et d’alluvions, eau peu profonde : la ville est exposée aux **crues**, comme celle de **1910**.',
      'Les logements sont à **96,6 % des appartements** : immeubles haussmanniens, grands ensembles, immeubles récents du Trapèze. Pour une société de dératisation, ce sont surtout des **caves**, des **parkings souterrains**, des **locaux à poubelles** et des **gaines** à traiter, avec le **syndic**. Les quais, les parcs et les anciens terrains Renault offrent aux rats des passages vers les immeubles riverains.',
      'Nous intervenons à Boulogne-Billancourt depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Boulogne-Billancourt](/punaises-de-lit/boulogne-billancourt) et [fourmis à Boulogne-Billancourt](/fourmis/boulogne-billancourt).',
    ],
  },
  chiffres: [
    { valeur: '119 019', texte: 'habitants (population légale Insee) : la ville la plus peuplée des Hauts-de-Seine, code postal 92100.', source: BB_INSEE },
    { valeur: '96,6 %', texte: 'des logements sont des appartements : caves, parkings et locaux à poubelles partagés sont les premiers points à contrôler.', source: BB_WIKI },
    { valeur: '28 à 40 m', texte: 'd’altitude seulement : une plaine basse entourée par la Seine, exposée aux crues comme celle de 1910.', source: BB_WIKI },
    { valeur: '≈ 19 300', texte: 'habitants au km² (119 019 habitants sur 6,15 km²), l’une des plus fortes densités d’Île-de-France hors Paris.', source: BB_INSEE },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Boulogne-Billancourt : la ville quartier par quartier',
    intro: 'Boulogne-Billancourt compte six quartiers, de **Parchamp-Albert-Kahn** au nord à **Billancourt-Rives de Seine** au sud, en passant par les **Princes-Marmottan**, **Silly-Gallieni**, le **Centre-Ville** et **République-Point du Jour**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Billancourt, Rives de Seine et le Trapèze',
        texte: 'Au sud, sur les anciens terrains des usines Renault, l’écoquartier du **Trapèze** (74 hectares) a remplacé l’industrie par des immeubles récents, des parcs et des quais. Parkings souterrains, locaux techniques et berges : nous contrôlons les sous-sols et rebouchons les passages vers les logements.',
        photo: { src: '/villes/boulogne-billancourt/quai-de-stalingrad.jpg', alt: 'Immeubles du quai de Stalingrad au bord de la Seine à Boulogne-Billancourt', legende: 'Le quai de Stalingrad : immeubles riverains et berges de la Seine.', credit: 'GFreihalter', licence: 'CC BY-SA 4.0', page: W + 'Boulogne-Billancourt_(92)_Quai_de_Stalingrad_214.jpg' },
      },
      {
        nom: 'L’île Seguin et le Point du Jour',
        texte: 'L’**île Seguin**, ancien centre historique de Renault, est aujourd’hui en réaménagement ; le quartier **République-Point du Jour** accueille de nombreuses entreprises. Chantiers, bureaux et restaurants d’entreprise : les travaux déplacent les rongeurs, les cuisines les attirent. Voir [dératisation pour les professionnels](/professionnels).',
        photo: { src: '/departements/hauts-de-seine/ile-seguin-boulogne.jpg', alt: 'Vue aérienne de l’île Seguin et de la Seine à Boulogne-Billancourt', legende: 'L’île Seguin et la boucle de la Seine vues du ciel.', credit: 'David.Monniaux', licence: 'CC BY-SA 3.0', page: W + 'Ile_Seguin_Boulogne_Billancourt_P1190130.jpg' },
      },
      {
        nom: 'Les Princes-Marmottan et la lisière du bois',
        texte: 'Au nord, près du **bois de Boulogne** et du stade Roland-Garros : hôtels particuliers, maisons et immeubles avec jardin. Les rongeurs du bois se rapprochent des jardins et des caves à l’automne : nous traitons les **terriers** et fermons les accès. Voir [rat dans le compost](/blog/rat-compost).',
        photo: { src: '/villes/boulogne-billancourt/boulevard-d-auteuil.jpg', alt: 'Hôtel particulier et grilles boulevard d’Auteuil à Boulogne-Billancourt', legende: 'Boulevard d’Auteuil : hôtels particuliers et jardins en bordure du bois de Boulogne.', credit: 'Bledard92', licence: 'CC BY-SA 3.0', page: W + 'Boulevard_auteuil_boulogne_billancourt.JPG' },
      },
      {
        nom: 'Parchamp-Albert-Kahn et le parc Edmond-de-Rothschild',
        texte: 'Le **parc Edmond-de-Rothschild**, au nord-ouest, représente près de la moitié des espaces verts de la ville ; autour, des rues résidentielles et les jardins Albert-Kahn. Pelouses, massifs et pavillons : les rats creusent au pied des haies et des murs. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: { src: '/villes/boulogne-billancourt/parc-rothschild.jpg', alt: 'Le château Rothschild dans le parc Edmond-de-Rothschild à Boulogne-Billancourt', legende: 'Le château Rothschild, au cœur du parc Edmond-de-Rothschild.', credit: 'Traumrune', licence: 'CC BY-SA 3.0', page: W + 'Boulogne-parc-Rothschild_18.JPG' },
      },
      {
        nom: 'Le Centre-Ville et Silly-Gallieni',
        texte: 'Cœur historique, immeubles haussmanniens, commerces, marchés et restaurants le long de la route de la Reine : la dératisation s’y fait surtout en **copropriété**, cave par cave, et chez les **commerçants**. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: { src: '/villes/boulogne-billancourt/route-de-la-reine.jpg', alt: 'La route de la Reine, immeubles et commerces à Boulogne-Billancourt', legende: 'La route de la Reine : immeubles anciens et commerces en rez-de-chaussée.', credit: 'Benjism89', licence: 'CC BY-SA 3.0', page: W + 'Boulogne-Billancourt_-_Cours_de_la_Reine_-_2.JPG' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Boulogne-Billancourt (92100) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble : caves, parking, local à poubelles, gaines. Maison du nord de la ville : jardin, abri, vide sanitaire. Commerce : réserves et cuisine.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Boulogne-Billancourt (92100) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans les caves ou le parking d’un immeuble', x: 'Le cas le plus fréquent dans une ville d’appartements : nous traitons tout le sous-sol avec le syndic, puis rebouchons les passages vers les logements.' },
      { t: 'Des rats après une montée de la Seine', x: 'Dans une plaine basse entourée par le fleuve, les crues et les fortes pluies chassent les rats des berges et des réseaux vers les caves. Faites contrôler votre sous-sol après ces épisodes.' },
      { t: 'Des rongeurs dans un restaurant ou des bureaux', x: 'Postes numérotés, plan de localisation, passages hors service, registre et attestation pour vos contrôles d’hygiène.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Boulogne-Billancourt',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves, parkings et locaux à poubelles relèvent du **syndic** ; une maison, de son propriétaire. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Boulogne-Billancourt fait partie du territoire **Grand Paris Seine Ouest (GPSO)**. À Meudon, ville du même territoire, la Ville indique que le réseau d’assainissement est traité par GPSO et que la commune agit sur l’espace public. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120) : une source de nourriture pour les rats.',
      'Nous intervenons aussi tout autour : [Issy-les-Moulineaux](/deratisation/issy-les-moulineaux), [Meudon](/deratisation/meudon) et [Paris 16e](/deratisation/paris-16). Toutes nos villes du département : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Boulogne-Billancourt ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Immeuble, maison ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Pourquoi des rats dans une ville aussi urbaine que Boulogne ?', a: 'La Seine entoure la ville au sud et à l’ouest : le surmulot vit près de l’eau et circule par les égouts jusqu’aux caves d’immeubles ([mode de vie du rat](/blog/rat-mode-de-vie)). Les locaux à poubelles et les commerces de bouche le nourrissent.' },
    { q: 'J’habite en copropriété : qui paie la dératisation de la cave ?', a: 'Les caves, parkings et locaux à poubelles sont des parties communes : c’est au syndic d’organiser et de financer le traitement. Prévenez-le par écrit, avec photos.' },
    { q: 'Je suis locataire à Boulogne-Billancourt : que faire ?', a: 'Le bailleur doit fournir un logement décent, exempt de nuisibles (loi du 6 juillet 1989, article 6). Signalez le problème par écrit, avec photos et dates, et gardez une copie.' },
    { q: 'Les travaux de l’île Seguin et du Trapèze font-ils sortir les rats ?', a: 'Les grands terrassements peuvent déranger les rongeurs installés dans le sol. Si des rats apparaissent près d’un chantier, faites contrôler cave, parking et regards.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Boulogne-Billancourt ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [BB_INSEE, BB_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Nanterre (27/11/2026) ──
const NAN_WIKI: Source = { label: 'Wikipédia, Nanterre (Seine, plaine de Nanterre, quartiers, quartiers prioritaires, Les Groues, logement, parcs)', url: 'https://fr.wikipedia.org/wiki/Nanterre' }
const NAN_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92050, Nanterre', url: 'https://geo.api.gouv.fr/communes?code=92050&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['nanterre'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Une plaine qui descend du mont Valérien jusqu’à la Seine, des tours de cité, un vieux bourg, un parc alimenté par l’eau du fleuve et le grand chantier des Groues : à Nanterre, les rats ont tous les terrains. Nous les traitons un par un.',
  societe: {
    titre: 'Société de dératisation à Nanterre (92000) : la préfecture des Hauts-de-Seine, entre Seine et mont Valérien',
    paras: [
      'Nanterre compte **97 783 habitants** sur **12,2 km²**. La ville occupe la **plaine de Nanterre**, qui s’étend de la **Seine**, au nord-ouest, jusqu’au **mont Valérien** et à la colline de **La Défense**. Berges, chemin de halage, réseaux d’eaux pluviales et grands parcs : le **surmulot**, le rat d’égout, y trouve eau et passages.',
      'En 2018, **84,4 % des logements** étaient des appartements et **14,1 %** des maisons ; seuls **26,6 %** des habitants étaient propriétaires de leur logement. La ville compte **six quartiers prioritaires**, avec environ **29 000 habitants**. Pour une société de dératisation, cela veut dire beaucoup de **caves**, de **vide-ordures** et de **locaux à poubelles** à traiter avec les **bailleurs**, et des pavillons avec jardin dans le vieux Nanterre.',
      'Nous intervenons à Nanterre depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Nanterre](/punaises-de-lit/nanterre) et [fourmis à Nanterre](/fourmis/nanterre).',
    ],
  },
  chiffres: [
    { valeur: '97 783', texte: 'habitants (population légale Insee), code postal 92000.', source: NAN_INSEE },
    { valeur: '84,4 %', texte: 'des logements sont des appartements et 14,1 % des maisons ; 26,6 % des habitants sont propriétaires (2018).', source: NAN_WIKI },
    { valeur: '≈ 29 000', texte: 'habitants vivent dans les six quartiers prioritaires de la ville, presque un tiers de la population.', source: NAN_WIKI },
    { valeur: '65 ha', texte: 'pour le nouveau quartier des Groues, en chantier jusqu’en 2032 : les terrassements déplacent les rongeurs.', source: NAN_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Nanterre : la ville quartier par quartier',
    intro: 'Nanterre compte dix quartiers, du **Centre** au **Petit-Nanterre**, en passant par le **Parc**, l’**Université**, le **Chemin de l’Île** et le **Plateau-Mont-Valérien**, et un onzième en construction, **les Groues**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le Chemin de l’Île et les bords de Seine',
        texte: 'Au nord-ouest, la Seine borde la ville. Le **parc départemental du Chemin de l’Île** a des bassins alimentés par l’eau du fleuve et donne accès au chemin de halage. Berges, roselières et cités voisines : les rats circulent entre l’eau et les caves. Nous traitons les sous-sols avec les bailleurs et rebouchons les passages.',
        photo: { src: '/villes/nanterre/parc-chemin-de-l-ile.jpg', alt: 'Bassins et passerelle de dalles au parc du Chemin de l’Île à Nanterre', legende: 'Le parc du Chemin de l’Île : bassins alimentés par l’eau de la Seine.', credit: 'Ariel Kogan', licence: 'CC BY-SA 3.0', page: W + "Parc_du_Chemin-de-l%27Ile._CC_by_Ariel_Kogan.jpg" },
      },
      {
        nom: 'Le Parc et le parc André-Malraux',
        texte: 'Le **Parc** est le plus peuplé des quartiers prioritaires, avec environ 12 000 habitants. Tours, caves et vide-ordures d’un côté, les 25 hectares du **parc André-Malraux** de l’autre : le traitement se fait avec le **bailleur**, sur toutes les **parties communes**, puis nous rebouchons les passages vers les logements.',
        photo: { src: '/villes/nanterre/tours-aillaud-parc-malraux.jpg', alt: 'Les tours Aillaud vues depuis le parc André-Malraux à Nanterre', legende: 'Les tours Aillaud vues depuis le parc André-Malraux.', credit: 'Guilhem Vellut', licence: 'CC BY 2.0', page: W + 'Tours_Aillaud_@_Parc_Andr%C3%A9_Malraux_@_La_D%C3%A9fense_@_Paris_(34799539710).jpg' },
      },
      {
        nom: 'Le Centre et le Vieux-Pont',
        texte: 'Autour du vieux bourg et du **parc des Anciennes-Mairies**, maisons anciennes, petits immeubles et commerces : caves, cours et jardins de ville. Nous cherchons les passages au pied des murs et autour des canalisations. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: { src: '/villes/nanterre/rue-du-vieux-pont.jpg', alt: 'La rue du Vieux-Pont, maisons et immeubles à Nanterre', legende: 'La rue du Vieux-Pont : maisons de ville, murets et petits immeubles.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Rue_Vieux_Pont_-_Nanterre_(FR92)_-_2023-09-14_-_1.jpg' },
      },
      {
        nom: 'Les Groues et le Petit-Nanterre',
        texte: 'Le nouveau quartier des **Groues**, 65 hectares détachés du Parc Nord et du Petit-Nanterre, est en chantier jusqu’en 2032, le long des voies ferrées. Les grands terrassements dérangent les rongeurs installés dans le sol, qui peuvent gagner les immeubles voisins : faites contrôler caves et regards si des rats apparaissent.',
        photo: { src: '/villes/nanterre/chantier-les-groues.jpg', alt: 'Chantier du quartier des Groues le long des voies ferrées à Nanterre', legende: 'Le chantier des Groues, le long des voies ferrées.', credit: 'CrayzC00kie', licence: 'CC0', page: W + 'Construction_Les_Groues.jpg' },
      },
      {
        nom: 'Le Plateau-Mont-Valérien et la Boule',
        texte: 'Sur les pentes du **mont Valérien**, partagé avec Suresnes et Rueil-Malmaison, et autour de la **Boule**, des quartiers de pavillons avec jardin et des résidences : les rats creusent au pied des haies et des abris, puis entrent dans les garages. Voir [rat dans le compost](/blog/rat-compost).',
        photo: { src: '/villes/nanterre/place-de-la-boule.jpg', alt: 'La place de la Boule et les maisons alentour à Nanterre', legende: 'La place de la Boule : carrefour, maisons et petits immeubles.', credit: 'Auteur inconnu', licence: 'CC0', page: W + 'Place_de_la_Boule_de_Nanterre_dans_les_ann%C3%A9es_2010.jpeg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Nanterre (92000) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Cité : vide-ordures, caves, local à poubelles. Vieux Nanterre : caves, cours, vide sanitaire. Pavillon du Plateau : jardin, abri, garage.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Nanterre (92000) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats au vide-ordures ou dans les caves d’une cité', x: 'Le signe d’une colonie dans les parties communes : le bailleur organise le traitement de tout l’immeuble, nous rebouchons ensuite les passages vers les logements.' },
      { t: 'Des rats près d’un chantier', x: 'Les Groues, les nouvelles lignes et les immeubles en construction remuent le sol : les rongeurs se déplacent vers les caves et jardins voisins. Un contrôle rapide évite qu’ils s’installent.' },
      { t: 'Des terriers dans le jardin d’un pavillon', x: 'Sous l’abri, au pied de la haie ou près du compost : nous traitons la colonie et fermons l’accès au vide sanitaire.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, bailleur, syndic : qui fait quoi à Nanterre',
    paras: [
      'À Nanterre, près des trois quarts des habitants ne sont pas propriétaires de leur logement. La **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. Dans les cités, les caves, vide-ordures et locaux à poubelles se traitent à la demande du **bailleur** ; en copropriété, à celle du **syndic** ; une maison, à celle de son propriétaire.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [La Défense](/deratisation/la-defense), [Rueil-Malmaison](/deratisation/rueil-malmaison), [Suresnes](/deratisation/suresnes), [Puteaux](/deratisation/puteaux), [Courbevoie](/deratisation/courbevoie), [La Garenne-Colombes](/deratisation/la-garenne-colombes) et [Colombes](/deratisation/colombes). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Nanterre ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Immeuble, maison ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'J’habite une cité à Nanterre : qui paie la dératisation ?', a: 'Les parties communes (caves, vide-ordures, locaux à poubelles) relèvent du bailleur. Dans votre logement, le bailleur doit vous fournir un logement exempt de nuisibles (loi du 6 juillet 1989, article 6). Signalez-le par écrit.' },
    { q: 'La Seine fait-elle venir les rats à Nanterre ?', a: 'Oui : le surmulot vit près de l’eau et circule par les égouts et les réseaux d’eaux pluviales ([mode de vie du rat](/blog/rat-mode-de-vie)). Les quartiers proches des berges, comme le Chemin de l’Île, doivent surveiller caves et regards.' },
    { q: 'Le chantier des Groues fait-il sortir les rats ?', a: 'Les grands terrassements peuvent déranger les rongeurs installés dans le sol. Si des rats apparaissent près du chantier, faites contrôler cave, jardin et regards.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Nanterre ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [NAN_INSEE, NAN_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Asnières-sur-Seine (27/11/2026) ──
const ASN_WIKI: Source = { label: 'Wikipédia, Asnières-sur-Seine (bras de Seine remblayés, sols humides et demi-sous-sols, crue de 1910, quartiers)', url: 'https://fr.wikipedia.org/wiki/Asni%C3%A8res-sur-Seine' }
const ASN_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92004, Asnières-sur-Seine', url: 'https://geo.api.gouv.fr/communes?code=92004&fields=nom,code,codesPostaux,population,surface' }

REFONTE_DERATISATION['asnieres-sur-seine'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Des bras de Seine remblayés, des îles disparues, des immeubles posés sur un ancien fond marécageux et des rues inondées en 1910 : à Asnières-sur-Seine, le sous-sol est humide et les rats s’y plaisent. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Asnières-sur-Seine (92600) : une ville bâtie sur d’anciens bras de Seine',
    paras: [
      'Asnières-sur-Seine compte **93 941 habitants** sur **4,82 km²**, soit près de **19 500 habitants au km²**, sur la rive gauche de la **Seine**. Son territoire est plat : les anciens bras du fleuve ont été **remblayés**, faisant disparaître l’île des Ravageurs et l’île Robinson. Le sous-sol garde les **nappes humides de l’ancien fond marécageux**.',
      'Au bord de la Seine, la plupart des immeubles n’ont que des **demi-sous-sols** pris dans la couche de remblais, qui jouent le rôle de **vide sanitaire**. Humidité, réseaux et caves basses : c’est le milieu préféré du **surmulot**, le rat d’égout. Lors de la **crue de 1910**, des rues entières comme la rue Dusseau ou la rue de Normandie ont été inondées. Pour une société de dératisation, ces sous-sols sont les premiers points à contrôler.',
      'Nous intervenons à Asnières-sur-Seine depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Asnières-sur-Seine](/punaises-de-lit/asnieres-sur-seine) et [fourmis à Asnières-sur-Seine](/fourmis/asnieres-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '93 941', texte: 'habitants (population légale Insee), code postal 92600.', source: ASN_INSEE },
    { valeur: '≈ 19 500', texte: 'habitants au km² (93 941 habitants sur 4,82 km²) : immeubles serrés, caves et locaux à poubelles partagés.', source: ASN_INSEE },
    { valeur: '3 îles', texte: 'aujourd’hui disparues ou rattachées à la terre ferme : des Ravageurs, Robinson et Vailard. Les bras de Seine ont été remblayés.', source: ASN_WIKI },
    { valeur: '1910', texte: 'crue de la Seine : les rues Dusseau et de Normandie, entre autres, ont été inondées. Les sous-sols bas restent humides.', source: ASN_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Asnières-sur-Seine : la ville quartier par quartier',
    intro: 'L’Insee découpe la ville en sept grands quartiers : **Bécon-Flachat**, **Champs-Magenta**, **Alma-Philosophes**, **Mairie**, **Grésillons**, **Renoir-Métro** et **Nord**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les bords de Seine et les anciennes îles',
        texte: 'Sur les terrains sableux et humides gagnés sur les anciens bras du fleuve, les immeubles reposent sur des **demi-sous-sols** qui servent de vide sanitaire. Lors des crues, comme en 1910, l’eau chasse les rats vers ces sous-sols. Nous traitons les vides sanitaires, posons des grilles sur les aérations et rebouchons les passages vers les logements.',
        photo: { src: '/villes/asnieres-sur-seine/crue-1910-rue-dusseau.jpg', alt: 'Carte postale de la rue Dusseau inondée à Asnières en janvier 1910', legende: 'La rue Dusseau inondée en janvier 1910 : on y circulait en barque.', credit: 'Carte postale ancienne, scan Claude_villetaneuse', licence: 'Domaine public', page: W + 'BF_193_-_ASNIERES_-_Les_inondations_de_Janvier_1910_-_Rue_Dusseau.JPG' },
      },
      {
        nom: 'La Mairie, le château et le parc Voyer-d’Argenson',
        texte: 'Autour de l’hôtel de ville, du château d’Asnières et du **parc Voyer-d’Argenson** : immeubles anciens, cours et jardins. Pelouses, massifs et caves voûtées : les rats creusent au pied des murs et passent par les soupiraux. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: { src: '/villes/asnieres-sur-seine/parc-voyer-d-argenson.jpg', alt: 'Statue, passerelle et massifs du parc Voyer-d’Argenson à Asnières-sur-Seine', legende: 'Le parc Voyer-d’Argenson : pelouses, massifs et passerelle.', credit: 'Parisette', licence: 'CC BY-SA 3.0', page: W + 'Square_Voyer_d%27Argenson.jpg' },
      },
      {
        nom: 'Les Grésillons et le nord de la ville',
        texte: 'Au nord, vers Gennevilliers, la **cité-jardin des Grésillons** et des quartiers d’habitat social : caves, vide-ordures et locaux à poubelles partagés. Le traitement se fait avec le **bailleur**, sur toutes les **parties communes**, puis nous rebouchons les passages vers les logements.',
        photo: { src: '/villes/asnieres-sur-seine/cite-jardin-gresillons.jpg', alt: 'Carte postale ancienne de la cité-jardin des Grésillons', legende: 'La cité-jardin des Grésillons, entre Asnières et Gennevilliers.', credit: 'Carte postale ancienne, scan Claude Shoshany', licence: 'Domaine public', page: W + 'Asni%C3%A8res_Gennevilliers_-_Cit%C3%A9_Jardin_des_Gr%C3%A9sillons_(dans_le_fond,_l%27Hopital_Beaujon).JPG' },
      },
      {
        nom: 'Alma-Philosophes et Seine Est',
        texte: 'Le cœur historique, le long du boulevard Voltaire et de l’avenue Gabriel-Péri, est en rénovation ; à l’est, l’ancien site industriel de 7 hectares de **Seine Est** devient un quartier de bureaux, de commerces et de logements. Chantiers et démolitions dérangent les rongeurs : faites contrôler caves et regards si des rats apparaissent.',
        photo: { src: '/villes/asnieres-sur-seine/boulevard-voltaire.jpg', alt: 'Le boulevard Voltaire et ses immeubles à Asnières-sur-Seine', legende: 'Le boulevard Voltaire, au cœur du quartier des Philosophes.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Boulevard_Voltaire_-_Asni%C3%A8res-sur-Seine_(FR92)_-_2024-04-06_-_1.jpg' },
      },
      {
        nom: 'Bécon-Flachat et Champs-Magenta',
        texte: 'Autour de la gare de **Bécon-les-Bruyères**, rues résidentielles, immeubles et maisons de ville : la dératisation se fait surtout en **copropriété**, cave par cave, et dans les jardins. Voir [rat dans le compost](/blog/rat-compost).',
        photo: { src: '/villes/asnieres-sur-seine/gare-de-becon.jpg', alt: 'La gare de Bécon-les-Bruyères et les immeubles voisins à Asnières-sur-Seine', legende: 'La gare de Bécon-les-Bruyères : voies ferrées, talus et immeubles riverains.', credit: 'Benjism89', licence: 'CC BY-SA 3.0', page: W + 'Gare_de_B%C3%A9con-les-Bruy%C3%A8res_-_2.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Asnières-sur-Seine (92600) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Bord de Seine : demi-sous-sol, vide sanitaire, aérations. Cité : vide-ordures, caves, local à poubelles. Maison : jardin, abri, garage.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Asnières-sur-Seine (92600) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans le demi-sous-sol d’un immeuble', x: 'Près de la Seine, les demi-sous-sols humides servent de vide sanitaire et attirent les surmulots. Nous traitons tout le sous-sol avec le syndic, puis posons grilles et rebouchages.' },
      { t: 'Des rats après une montée de la Seine', x: 'Les crues et les fortes pluies chassent les rats des berges et des réseaux vers les caves. Faites contrôler votre sous-sol après ces épisodes.' },
      { t: 'Des rats au vide-ordures d’une cité', x: 'Le signe d’une colonie dans les parties communes : le bailleur organise le traitement de tout l’immeuble, nous rebouchons ensuite les passages.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Asnières-sur-Seine',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves, demi-sous-sols et locaux à poubelles relèvent du **syndic** ; dans les cités, du **bailleur** ; une maison, de son propriétaire.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Gennevilliers](/deratisation/gennevilliers), [Colombes](/deratisation/colombes), [Clichy](/deratisation/clichy), [Levallois-Perret](/deratisation/levallois-perret), [Courbevoie](/deratisation/courbevoie) et [La Garenne-Colombes](/deratisation/la-garenne-colombes). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Asnières-sur-Seine ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Immeuble, maison ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Pourquoi tant de rats près de la Seine à Asnières ?', a: 'Les bords de Seine sont bâtis sur des terrains sableux et humides, d’anciens bras du fleuve remblayés. Le surmulot aime l’humidité et circule par les égouts jusqu’aux demi-sous-sols ([mode de vie du rat](/blog/rat-mode-de-vie)).' },
    { q: 'Mon immeuble n’a qu’un demi-sous-sol : peut-on le dératiser ?', a: 'Oui. Ce demi-sous-sol joue le rôle de vide sanitaire : nous y posons des postes sécurisés, contrôlons les aérations et rebouchons les passages vers les logements. Le syndic organise le traitement des parties communes.' },
    { q: 'J’habite aux Grésillons : qui paie la dératisation ?', a: 'Les parties communes (caves, vide-ordures, locaux à poubelles) relèvent du bailleur ou du syndic. Dans votre logement, le bailleur doit vous fournir un logement exempt de nuisibles (loi du 6 juillet 1989, article 6). Signalez-le par écrit.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Asnières-sur-Seine ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [ASN_INSEE, ASN_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Colombes (27/11/2026) ──
const COL_WIKI: Source = { label: 'Wikipédia, Colombes (plateau calcaire et bords de Seine inondables, carrières, quartiers, logement, crue de 1910)', url: 'https://fr.wikipedia.org/wiki/Colombes' }
const COL_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92025, Colombes', url: 'https://geo.api.gouv.fr/communes?code=92025&fields=nom,code,codesPostaux,population,surface' }
const wc = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/colombes/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['colombes'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Au nord, des bords de Seine inondables où la digue a cédé en 1910 ; au sud, un plateau calcaire creusé d’anciennes carrières ; entre les deux, des milliers de pavillons et de grands ensembles : à Colombes, les rats ont des jardins et des caves partout. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Colombes (92700) : la première commune pavillonnaire de la petite couronne',
    paras: [
      'Colombes compte **91 053 habitants** sur **7,8 km²**, dans la **boucle nord** des Hauts-de-Seine. Son territoire réunit deux ensembles : au sud, un **plateau calcaire** ; au nord, des **bords de Seine** alluviaux, de basse altitude, situés en **zone inondable**. Entre les deux, on a exploité des **carrières** et des **sablières**, comme aux Côtes d’Auty, jusqu’au début du XXe siècle.',
      'Colombes est présentée comme la **première commune pavillonnaire de la petite couronne** : en 2018, **25,2 % des logements** étaient des maisons et **73,8 %** des appartements, et **45,8 %** des habitants étaient propriétaires. Pour une société de dératisation, cela veut dire autant de **jardins**, de **vide sanitaires** et de **garages** que de **caves d’immeubles** et de **locaux à poubelles**.',
      'Nous intervenons à Colombes depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Colombes](/punaises-de-lit/colombes) et [fourmis à Colombes](/fourmis/colombes).',
    ],
  },
  chiffres: [
    { valeur: '91 053', texte: 'habitants (population légale Insee), code postal 92700.', source: COL_INSEE },
    { valeur: '25,2 %', texte: 'des logements sont des maisons individuelles (2018) : jardins, abris et vide sanitaires à surveiller.', source: COL_WIKI },
    { valeur: '1910', texte: 'rupture de la digue lors de la crue de la Seine : le nord de la commune reste en zone inondable.', source: COL_WIKI },
    { valeur: '3 quartiers', texte: 'en renouvellement urbain : les Grèves, les Fossés-Jean et Europe-Île-Marante.', source: COL_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Colombes : la ville quartier par quartier',
    intro: 'L’Insee découpe Colombes en quatre grands quartiers : **Wiener-Centre-ville-Champarons**, **Europe-Gare du Stade-Fossés-Jean**, **les Grèves-Plateau-Moslard** et **Petit-Colombes**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le nord inondable et les bords de Seine',
        texte: 'Au nord, les terrains bas au bord de la Seine sont en **zone inondable** ; en janvier 1910, la digue a cédé. Berges, réseaux et sous-sols humides : le surmulot y circule et remonte vers les caves. Nous contrôlons sous-sols et regards, puis rebouchons les passages, en particulier après une montée des eaux.',
        photo: wc('crue-1910-digue.jpg', 'Carte postale de la rupture de la digue à Colombes en janvier 1910', 'Janvier 1910 : la digue cède et le nord de Colombes est inondé.', 'Carte postale ancienne, versée par G. Garitan', 'CC BY-SA 4.0', 'Janv_1910_Colombes_rupture_digue_1404858.jpg'),
      },
      {
        nom: 'Les Grèves, les Côtes d’Auty et les anciennes carrières',
        texte: 'Sur le coteau entre plateau et Seine, d’anciennes carrières et sablières ont laissé place à des **grands ensembles**, comme la cité des Côtes d’Auty. Caves, vide-ordures et locaux à poubelles : le traitement se fait avec le **bailleur**, sur toutes les **parties communes**.',
        photo: wc('cite-cotes-d-auty.jpg', 'Les immeubles de la cité des Côtes d’Auty à Colombes', 'La cité des Côtes d’Auty, grand ensemble bâti sur le coteau.', 'AL', 'CC BY 3.0', "Cit%C3%A9_c%C3%B4te_d%27Auty.JPG"),
      },
      {
        nom: 'Le Plateau et les quartiers pavillonnaires',
        texte: 'Au sud, sur le plateau calcaire, des rues entières de **pavillons avec jardin**. Les rats creusent sous les abris, au pied des haies et près des composts, puis entrent par le vide sanitaire ou le garage. Voir [rat dans le compost](/blog/rat-compost) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wc('quartier-du-plateau.jpg', 'Vue sur les toits des pavillons du quartier du Plateau à Colombes', 'Le quartier du Plateau : une mer de pavillons avec jardin.', 'AL', 'CC BY 3.0', 'Colombesplateau.JPG'),
      },
      {
        nom: 'Le Centre-ville et la gare',
        texte: 'Autour de la gare, créée en 1854, l’habitat est dense : immeubles anciens, commerces et restaurants. La dératisation s’y fait surtout en **copropriété**, cave par cave, et chez les **commerçants**. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: wc('gare-de-colombes.jpg', 'Les voies ferrées et les immeubles près de la gare de Colombes', 'Les abords de la gare de Colombes : voies, talus et immeubles riverains.', 'Clicsouris', 'CC BY-SA 3.0', 'Gare_de_Colombes_01.jpg'),
      },
      {
        nom: 'Europe, Île-Marante et le stade Yves-du-Manoir',
        texte: 'Au nord-ouest, le quartier Europe-Île-Marante, en rénovation, et le stade olympique **Yves-du-Manoir**, en reconversion. Chantiers, grands espaces verts et résidences : les travaux dérangent les rongeurs, qui gagnent les immeubles voisins. Faites contrôler caves et regards si des rats apparaissent.',
        photo: wc('stade-yves-du-manoir.jpg', 'Les tribunes et la pelouse du stade Yves-du-Manoir à Colombes', 'Le stade olympique Yves-du-Manoir.', 'Dr.Clint.Beans', 'CC BY-SA 3.0', 'Stade_Yves_du_Manoir_Colombes6.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Colombes (92700) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Pavillon : jardin, abri, vide sanitaire, garage. Grand ensemble : vide-ordures, caves, local à poubelles. Bord de Seine : sous-sols et regards.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Colombes (92700) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans le jardin d’un pavillon', x: 'Le cas le plus fréquent à Colombes : terriers sous l’abri, au pied de la haie ou près du compost. Nous traitons la colonie et fermons l’accès au vide sanitaire.' },
      { t: 'Des rats au vide-ordures d’un grand ensemble', x: 'Le signe d’une colonie dans les parties communes : le bailleur organise le traitement de tout l’immeuble, nous rebouchons ensuite les passages vers les logements.' },
      { t: 'Des rats dans une cave après une crue', x: 'Au nord de la ville, la montée de la Seine chasse les rats des berges vers les sous-sols : nous traitons la cave entière puis rebouchons les passages.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans une maison', x: 'Elles passent par les bas de portes, les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Colombes',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. Dans les grands ensembles, les caves, vide-ordures et locaux à poubelles se traitent à la demande du **bailleur** ; en copropriété, à celle du **syndic** ; un pavillon, à celle de son propriétaire.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [La Garenne-Colombes](/deratisation/la-garenne-colombes), [Nanterre](/deratisation/nanterre), [Gennevilliers](/deratisation/gennevilliers), [Asnières-sur-Seine](/deratisation/asnieres-sur-seine), [Courbevoie](/deratisation/courbevoie) et [Bezons](/deratisation/bezons). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Colombes ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon, immeuble ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'J’ai des rats dans mon jardin à Colombes : que faire ?', a: 'Fermez le compost, rentrez croquettes et graines, puis faites traiter les terriers. Nous fermons aussi l’accès au vide sanitaire pour que les rats n’entrent pas dans la maison ([rat dans le compost](/blog/rat-compost)).' },
    { q: 'J’habite près de la Seine : suis-je plus exposé ?', a: 'Oui : le nord de Colombes est en zone inondable, et le surmulot vit près de l’eau ([mode de vie du rat](/blog/rat-mode-de-vie)). Après une crue ou de fortes pluies, faites contrôler caves et regards.' },
    { q: 'J’habite aux Fossés-Jean ou aux Grèves : qui paie la dératisation ?', a: 'Les parties communes (caves, vide-ordures, locaux à poubelles) relèvent du bailleur. Dans votre logement, le bailleur doit vous fournir un logement exempt de nuisibles (loi du 6 juillet 1989, article 6). Signalez-le par écrit.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Colombes ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [COL_INSEE, COL_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Courbevoie (27/11/2026) ──
const CBV_WIKI: Source = { label: 'Wikipédia, Courbevoie (rive gauche de la Seine, La Défense, quartiers, ancien port, logement social)', url: 'https://fr.wikipedia.org/wiki/Courbevoie' }
const CBV_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92026, Courbevoie', url: 'https://geo.api.gouv.fr/communes?code=92026&fields=nom,code,codesPostaux,population,surface' }
const wcb = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/courbevoie/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['courbevoie'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Les tours de La Défense, un ancien port devenu promenade, des immeubles serrés le long de la Seine et le parc de Bécon : à Courbevoie, les rats vivent sous la dalle, dans les parkings et au bord du fleuve. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Courbevoie (92400) : entre la Seine et les tours de La Défense',
    paras: [
      'Courbevoie compte **82 902 habitants** sur **4,16 km²**, soit près de **19 900 habitants au km²**, à deux kilomètres de Paris. La ville s’étend sur la **rive gauche de la Seine**, du quartier d’affaires de **La Défense**, au sud, jusqu’à Asnières-sur-Seine, au nord ; le fleuve la borde au sud-est. Avant de devenir une ville de bureaux, Courbevoie vivait de la Seine et de son **port**.',
      'Tours de bureaux, **parkings souterrains**, **restaurants d’entreprise**, immeubles d’habitation serrés et grands parcs : pour une société de dératisation, Courbevoie est d’abord une ville de **sous-sols**. Les rats y trouvent les réseaux, les locaux à poubelles et la nourriture des commerces ; les quais et les parcs leur offrent des terriers.',
      'Nous intervenons à Courbevoie depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Courbevoie](/punaises-de-lit/courbevoie) et [fourmis à Courbevoie](/fourmis/courbevoie).',
    ],
  },
  chiffres: [
    { valeur: '82 902', texte: 'habitants (population légale Insee), code postal 92400.', source: CBV_INSEE },
    { valeur: '≈ 19 900', texte: 'habitants au km² (82 902 habitants sur 4,16 km²) : immeubles, caves et parkings partagés.', source: CBV_INSEE },
    { valeur: '2 km', texte: 'seulement séparent Courbevoie de Paris : la ville s’étend de La Défense à Asnières, le long de la Seine.', source: CBV_WIKI },
    { valeur: '886', texte: 'cas de leptospirose signalés en France en 2024, une maladie transmise surtout par l’urine des rats ; 74 % des malades ont été hospitalisés.', source: SPF_LEPTO },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Courbevoie : la ville quartier par quartier',
    intro: 'La ville compte quatre quartiers : le **Faubourg de l’Arche**, **Bécon**, le **Cœur de Ville** et **Gambetta**, avec une partie du quartier d’affaires de **La Défense** et les bords de Seine. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les bords de Seine et l’ancien port',
        texte: 'L’ancien port de Courbevoie a été transformé en **promenade piétonne**, avec un belvédère sur la Seine. Berges, pelouses et immeubles riverains : le surmulot vit au bord de l’eau et circule par les réseaux jusqu’aux caves. Nous contrôlons sous-sols et regards, puis rebouchons les passages.',
        photo: wcb('ancien-port-promenade.jpg', 'La promenade aménagée sur l’ancien port de Courbevoie, au bord de la Seine', 'L’ancien port de Courbevoie, devenu promenade piétonne avec un belvédère sur la Seine.', 'Agfrbr', 'CC BY-SA 4.0', "L%27ancien_port_de_Courbevoie_transform%C3%A9_en_promenade_pi%C3%A9tonne.JPG"),
      },
      {
        nom: 'La Défense : tours, dalle et parkings',
        texte: 'Une partie du quartier d’affaires de **La Défense** est sur le territoire de Courbevoie. Sous la dalle : parkings, livraisons, locaux techniques et restaurants. Pour les entreprises, nous proposons un **plan de lutte** avec postes numérotés, passages hors des heures de service et attestation. Notre page dédiée : [dératisation à La Défense](/deratisation/la-defense).',
        photo: wcb('courbevoie-la-defense-seine.jpg', 'Courbevoie et les tours de La Défense vus depuis le pont de Levallois', 'Courbevoie et La Défense vus du pont de Levallois, au bord de la Seine.', 'Poissons1957', 'CC BY 4.0', 'Courbevoie_et_La_D%C3%A9fense_vus_du_pont_de_Levallois.jpg'),
      },
      {
        nom: 'Le Faubourg de l’Arche et le parc du Millénaire',
        texte: 'Aménagé sur l’ancienne ZAC Danton, le **Faubourg de l’Arche** associe immeubles récents, bureaux et le **parc du Millénaire**. Parkings souterrains, locaux à poubelles et massifs : nous traitons les sous-sols avec le syndic et les jardins de résidence.',
        photo: wcb('parc-du-millenaire.jpg', 'Le parc du Millénaire et les immeubles du Faubourg de l’Arche à Courbevoie', 'Le parc du Millénaire, au Faubourg de l’Arche, en janvier 2026.', 'Bretwa', 'CC0', 'Parc_du_Mill%C3%A9naire_at_Courbevoie_-_2026-01-03.jpg'),
      },
      {
        nom: 'Bécon et son parc',
        texte: 'Au nord, vers Asnières, le quartier de **Bécon** et son parc en terrasses : maisons, immeubles anciens et jardins. Les rats creusent au pied des murs et des massifs, puis passent par les soupiraux. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wcb('parc-de-becon.jpg', 'Escalier et façade en pierre dans le parc de Bécon à Courbevoie', 'Le parc de Bécon : terrasses, escaliers et massifs.', 'Moonik', 'CC BY-SA 3.0', 'Parc_de_B%C3%A9con_Courbevoie_002.jpg'),
      },
      {
        nom: 'Le Cœur de Ville et Gambetta',
        texte: 'Autour de l’ancien boulevard de Courbevoie, aujourd’hui boulevard de Verdun : immeubles anciens, commerces, marchés et restaurants. La dératisation s’y fait surtout en **copropriété**, cave par cave, et chez les **commerçants**. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: wcb('boulevard-de-courbevoie-ancien.jpg', 'Carte postale ancienne du boulevard de Courbevoie et de son tramway', 'Le boulevard de Courbevoie, actuel boulevard de Verdun, sur une carte postale ancienne.', 'Carte postale ancienne, scan Claude_villetaneuse', 'Domaine public', 'ND_95_-_COURBEVOIE_-_Le_Boulevard_de_Courbevoie_et_la_Passerelle_de_la_Rue_Saint-Denis.JPG'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Courbevoie (92400) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble : caves, parking, local à poubelles, gaines. Bureaux ou restaurant : réserves, cuisine, quais de livraison. Maison : jardin, abri, vide sanitaire.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Courbevoie (92400) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans un parking souterrain', x: 'Le cas typique de Courbevoie : les parkings et locaux techniques communiquent avec les réseaux. Nous posons des postes numérotés sur tout le sous-sol, avec le syndic ou le gestionnaire.' },
      { t: 'Des rongeurs dans un restaurant ou des bureaux', x: 'Restaurants d’entreprise, cafés et commerces : plan de lutte, passages hors service, registre et attestation pour vos contrôles d’hygiène.' },
      { t: 'Des rats dans la cave d’un immeuble ancien', x: 'Près de la Seine, caves et réseaux anciens offrent abri et passages : nous traitons tout le sous-sol puis rebouchons les accès.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Courbevoie',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves, parkings et locaux à poubelles relèvent du **syndic** ; dans un immeuble de bureaux, du **gestionnaire** ou du propriétaire ; une maison, de son propriétaire.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Puteaux](/deratisation/puteaux), [Neuilly-sur-Seine](/deratisation/neuilly-sur-seine), [Levallois-Perret](/deratisation/levallois-perret), [Asnières-sur-Seine](/deratisation/asnieres-sur-seine), [La Garenne-Colombes](/deratisation/la-garenne-colombes) et [Nanterre](/deratisation/nanterre). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Courbevoie ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Immeuble, parking, bureaux ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Des rats dans le parking de ma résidence : qui paie ?', a: 'Le parking est une partie commune : c’est au syndic d’organiser et de financer le traitement. Si vous êtes locataire, le bailleur doit vous fournir un logement exempt de nuisibles (loi du 6 juillet 1989, article 6).' },
    { q: 'Intervenez-vous dans les bureaux et restaurants de La Défense ?', a: 'Oui : plan de lutte, postes numérotés, passages hors des heures de service, registre et attestation pour vos contrôles d’hygiène. Voir [nos services aux professionnels](/professionnels).' },
    { q: 'La Seine fait-elle venir les rats à Courbevoie ?', a: 'Le surmulot vit près de l’eau et circule par les égouts et les réseaux d’eaux pluviales jusqu’aux caves ([mode de vie du rat](/blog/rat-mode-de-vie)). Les immeubles proches des berges doivent surveiller sous-sols et regards.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Courbevoie ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [CBV_INSEE, CBV_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Rueil-Malmaison (27/11/2026) ──
const RUE_WIKI: Source = { label: 'Wikipédia, Rueil-Malmaison (Seine et alluvions, forêt de Malmaison, mont Valérien, villages, logement, crue de 1910)', url: 'https://fr.wikipedia.org/wiki/Rueil-Malmaison' }
const RUE_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92063, Rueil-Malmaison', url: 'https://geo.api.gouv.fr/communes?code=92063&fields=nom,code,codesPostaux,population,surface' }
const wru = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/rueil-malmaison/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['rueil-malmaison'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'La plus grande commune du 92 : des bords de Seine inondés en 1910, le bois de Saint-Cucufa et ses étangs, la Malmaison, le mont Valérien et des rues entières de pavillons. À Rueil-Malmaison, les rats vivent autant dans les jardins que près de l’eau. Nous les traitons village par village.',
  societe: {
    titre: 'Société de dératisation à Rueil-Malmaison (92500) : la plus vaste commune des Hauts-de-Seine',
    paras: [
      'Rueil-Malmaison compte **82 874 habitants** sur **14,5 km²** : c’est la commune la plus étendue des Hauts-de-Seine. Établie sur la **rive gauche de la Seine**, elle monte des bords du fleuve, où les **alluvions** couvrent tout le quart nord-ouest sur 12 à 14 mètres d’épaisseur, jusqu’au plateau du sud (160 m) et au **mont Valérien**. Lors de la **crue de 1910**, Rueil a été inondée comme les villes voisines.',
      'La ville garde de grands espaces boisés : la **forêt de Malmaison** et le **bois de Saint-Cucufa** (197 hectares sur la commune), le vallon des **Gallicourts** et le **parc de Bois-Préau**. En 2015, **23,1 % des logements** étaient des maisons et **75,9 %** des appartements. Pour une société de dératisation, ce sont autant de **jardins en lisière**, de **vide sanitaires** et de **garages** que de **caves de résidences**.',
      'Nous intervenons à Rueil-Malmaison depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Rueil-Malmaison](/punaises-de-lit/rueil-malmaison) et [fourmis à Rueil-Malmaison](/fourmis/rueil-malmaison).',
    ],
  },
  chiffres: [
    { valeur: '82 874', texte: 'habitants (population légale Insee), code postal 92500.', source: RUE_INSEE },
    { valeur: '14,5 km²', texte: 'de superficie : la commune la plus étendue des Hauts-de-Seine.', source: RUE_INSEE },
    { valeur: '197 ha', texte: 'de forêt de Malmaison et de bois de Saint-Cucufa sur la commune : des lisières où les rongeurs vivent près des maisons.', source: RUE_WIKI },
    { valeur: '23,1 %', texte: 'des logements sont des maisons individuelles (2015) : jardins, abris et vide sanitaires à surveiller.', source: RUE_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Rueil-Malmaison : la ville village par village',
    intro: 'La mairie découpe Rueil en douze « villages », de **Rueil-sur-Seine** et **Bords-de-Seine** au **Mont-Valérien**, en passant par **Plaine-Gare**, le **Centre-Ville**, les **Coteaux**, le **Plateau**, **Buzenval** ou **Jonchère-Malmaison-Saint-Cucufa**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les bords de Seine et le parc des Impressionnistes',
        texte: 'Au nord-ouest, sur les alluvions, Rueil-sur-Seine, Belle Rive et les **berges de Seine**, avec le **parc des Impressionnistes**. Terrains bas, inondés en 1910, plans d’eau et résidences : le surmulot vit près de l’eau et gagne les caves et parkings. Nous contrôlons les sous-sols et rebouchons les passages.',
        photo: wru('parc-des-impressionnistes.jpg', 'Bassin, roseaux et passerelle du parc des Impressionnistes à Rueil-Malmaison', 'Le parc des Impressionnistes, près des berges de Seine.', 'Moonik', 'CC BY-SA 3.0', 'Rueil-Malmaison_Parc_des_Impressionnistes_008.jpg'),
      },
      {
        nom: 'Plaine-Gare et le Centre-Ville',
        texte: 'Autour de la gare et du nouvel hôtel de ville : immeubles, résidences, commerces et marchés. Caves, parkings et locaux à poubelles : la dératisation s’y fait surtout en **copropriété** et chez les **commerçants**. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: wru('hotel-de-ville.jpg', 'Le nouvel hôtel de ville de Rueil-Malmaison', 'Le nouvel hôtel de ville, au cœur du Centre-Ville.', 'Christophe Barbarin', 'CC BY-SA 4.0', 'Rueil-Malmaison_-_New_town_hall.JPG'),
      },
      {
        nom: 'La Malmaison et Bois-Préau',
        texte: 'Le domaine de la **Malmaison** et le **parc de Bois-Préau** (17 hectares) sont entourés de rues résidentielles et de grandes propriétés. Pelouses, massifs et dépendances : les rats creusent au pied des murs et des haies. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wru('chateau-de-malmaison.jpg', 'Le château de Malmaison et sa pelouse à Rueil-Malmaison', 'Le château de Malmaison et son parc.', 'Moonik', 'CC BY-SA 3.0', 'Ch%C3%A2teau_de_Malmaison_%C3%A0_Rueil-Malmaison_003.jpg'),
      },
      {
        nom: 'Saint-Cucufa, Buzenval et la lisière de la forêt',
        texte: 'Au sud, le **bois de Saint-Cucufa** et ses étangs touchent les quartiers de Buzenval et de la Jonchère. À l’automne, souris et rats quittent la forêt pour les garages, les combles et les vide sanitaires : nous repérons les entrées, posons le dispositif et bouchons les accès.',
        photo: wru('etang-saint-cucufa.jpg', 'L’étang de Saint-Cucufa entouré de bois à Rueil-Malmaison', 'L’étang de Saint-Cucufa, dans la forêt de Malmaison.', 'Chabe01', 'CC BY-SA 4.0', '%C3%89tang_Saint_Cucufa_-_Rueil-Malmaison_(FR92)_-_2023-09-07_-_1.jpg'),
      },
      {
        nom: 'Les Coteaux, le Plateau et le Mont-Valérien',
        texte: 'Sur les pentes qui montent vers le plateau et le **mont Valérien**, des rues entières de **pavillons avec jardin**. Les rats creusent sous les abris, au pied des haies et près des composts, puis entrent par le garage. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wru('boulevard-leon-louesse.jpg', 'Rue bordée de pavillons et d’arbres, boulevard Léon-Louesse à Rueil-Malmaison', 'Le boulevard Léon-Louesse : pavillons, clôtures et jardins.', 'Bretwa', 'CC0', 'L%C3%A9on_Louesse_Boulevard_in_Rueil-Malmaison_-_2025-12-31.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Rueil-Malmaison (92500) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Pavillon : jardin, abri, vide sanitaire, garage. Résidence : caves, parking, local à poubelles. Bord de Seine : sous-sols et regards.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Rueil-Malmaison (92500) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans le jardin d’un pavillon', x: 'Terriers sous l’abri, au pied de la haie ou près du compost : nous traitons la colonie et fermons l’accès au vide sanitaire.' },
      { t: 'Des rongeurs dans une maison en lisière de forêt', x: 'Près de Saint-Cucufa et de la Malmaison, souris et rats entrent à l’automne par le garage, les combles ou le vide sanitaire. Nous bouchons chaque accès.' },
      { t: 'Des rats dans le parking d’une résidence', x: 'Près de la Seine, sous-sols et réseaux communiquent : nous posons des postes numérotés sur tout le sous-sol, avec le syndic.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans une maison', x: 'Elles passent par les bas de portes, les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Rueil-Malmaison',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves, parkings et locaux à poubelles relèvent du **syndic** ; dans les résidences sociales, du **bailleur** ; une maison, de son propriétaire.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Nanterre](/deratisation/nanterre) et [Suresnes](/deratisation/suresnes), et dans les Yvelines voisines. Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine) et [dératisation dans les Yvelines](/deratisation/yvelines).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Rueil-Malmaison ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon, résidence ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'J’habite près du bois de Saint-Cucufa : pourquoi des rongeurs chez moi ?', a: 'Les bois abritent souris et rats, qui cherchent la chaleur des maisons à l’automne. Fermez composts et abris, rangez les graines et faites boucher les entrées : garage, combles, vide sanitaire.' },
    { q: 'J’ai des rats dans mon jardin : que faire ?', a: 'Fermez le compost, rentrez croquettes et graines, puis faites traiter les terriers. Nous fermons aussi l’accès au vide sanitaire pour que les rats n’entrent pas dans la maison ([rat dans le compost](/blog/rat-compost)).' },
    { q: 'J’habite près de la Seine : suis-je plus exposé ?', a: 'Oui : les bords de Seine, bâtis sur des alluvions, ont été inondés en 1910, et le surmulot vit près de l’eau ([mode de vie du rat](/blog/rat-mode-de-vie)). Après une crue ou de fortes pluies, faites contrôler caves et regards.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Rueil-Malmaison ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [RUE_INSEE, RUE_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── La Défense (27/11/2026, page dédiée demandée par l'utilisateur) ──
const LD_WIKI: Source = { label: 'Wikipédia, La Défense (communes, 160 hectares, dalle de 31 hectares, entreprises, salariés, habitants, secteurs, parkings sous la dalle)', url: 'https://fr.wikipedia.org/wiki/La_D%C3%A9fense' }
const wld = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/la-defense/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['la-defense'] = {
  maj: '2026-11-27',
  quiPaie: '**Qui paie** : dans un immeuble de bureaux, le **propriétaire** ou le **gestionnaire** de l’immeuble pour les parties communes, chaque entreprise pour ses locaux ; dans un restaurant, l’exploitant ; dans un logement loué, le bailleur (loi du 6 juillet 1989, **article 6**).',
  reglement: REGLEMENT_92,
  accroche: '200 000 salariés, 2 800 entreprises, des restaurants à chaque étage et une dalle de 31 hectares posée sur des parkings et des livraisons : à La Défense, les rats vivent sous vos pieds. Nous intervenons dans les bureaux, les restaurants, les parkings et les résidences du quartier.',
  societe: {
    titre: 'Société de dératisation à La Défense (92) : le premier quartier d’affaires, de Puteaux à Nanterre',
    paras: [
      '**La Défense** s’étend sur **160 hectares** et sur quatre communes des Hauts-de-Seine : **Puteaux**, **Courbevoie**, **Nanterre** et **La Garenne-Colombes**. En 2025, le quartier comptait environ **2 800 entreprises**, **200 000 salariés**, **70 000 étudiants** et **50 000 habitants**, avec **61 immeubles de grande hauteur** et près de trois millions de mètres carrés de bureaux.',
      'Le quartier repose sur une **dalle piétonne de 31 hectares**, surélevée par rapport au sol naturel : les **circulations automobiles**, les **livraisons** et les **parkings** sont placés **sous la dalle** ou en périphérie, le long du boulevard circulaire. Restaurants d’entreprise, cafés, centre commercial, locaux à déchets et réseaux : pour un rat, c’est un garde-manger relié à des kilomètres de sous-sols. Pour une société de dératisation, c’est un travail de **plan de lutte**, avec suivi et traçabilité.',
      'Nous intervenons à La Défense depuis notre base de **Saint-Maurice**, 7 jours sur 7, de nuit ou hors des heures d’ouverture si besoin.',
      'Nos pages pour les communes du quartier : [dératisation à Puteaux](/deratisation/puteaux), [dératisation à Courbevoie](/deratisation/courbevoie), [dératisation à Nanterre](/deratisation/nanterre) et [dératisation à La Garenne-Colombes](/deratisation/la-garenne-colombes).',
    ],
  },
  chiffres: [
    { valeur: '200 000', texte: 'salariés environ dans 2 800 entreprises (2025) : autant de cuisines, de cafés et de déchets alimentaires chaque jour.', source: LD_WIKI },
    { valeur: '31 ha', texte: 'de dalle piétonne surélevée, avec parkings, livraisons et circulations automobiles en dessous.', source: LD_WIKI },
    { valeur: '4 communes', texte: 'se partagent le quartier : Puteaux, Courbevoie, Nanterre et La Garenne-Colombes, sur 160 hectares.', source: LD_WIKI },
    { valeur: '886', texte: 'cas de leptospirose signalés en France en 2024, une maladie transmise surtout par l’urine des rats ; 74 % des malades ont été hospitalisés.', source: SPF_LEPTO },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à La Défense : le quartier secteur par secteur',
    intro: 'Depuis 2011, La Défense est divisée en quatre grands secteurs : **Arche Nord**, **Arche Sud**, **Esplanade Nord** et **Esplanade Sud**. Mais pour les rongeurs, ce qui compte, c’est ce qui se passe sous la dalle. Voici les points que nous contrôlons.',
    zones: [
      {
        nom: 'Le dessous de la dalle : parkings, livraisons et locaux techniques',
        texte: 'La séparation des flux place voitures, camions de livraison et parkings sous la dalle. Quais de livraison, locaux à déchets, gaines et réseaux d’assainissement forment un milieu sombre et abrité, relié aux cuisines. Nous posons des **postes numérotés**, avec un plan de localisation, sur tous les points de passage.',
        photo: wld('boulevard-circulaire.jpg', 'Le boulevard circulaire de La Défense entre les tours, côté Courbevoie', 'Le boulevard circulaire, côté Courbevoie : accès aux parkings et aux livraisons sous la dalle.', 'VVVCFFrance', 'CC BY-SA 4.0', 'Boulevard_circulaire_de_la_D%C3%A9fense_%C3%A0_Courbevoie.jpg'),
      },
      {
        nom: 'L’Esplanade et le parvis',
        texte: 'Sur la dalle, bassins, jardins suspendus, terrasses de café et poubelles de rue : les miettes et les restes de repas attirent rats et pigeons. Les rongeurs remontent par les grilles, les trémies et les joints de dalle. Nous traitons les accès et proposons un suivi aux gestionnaires d’espaces.',
        photo: wld('parvis-grande-arche.jpg', 'Le parvis de La Défense et les tours vus depuis la Grande Arche', 'Le parvis de La Défense, entre la Grande Arche et les tours.', 'Guilhem Vellut', 'CC BY 2.0', 'Parvis_@_Grande_Arche_@_La_D%C3%A9fense_@_Paris_(35053652091).jpg'),
      },
      {
        nom: 'Les tours de bureaux et leurs restaurants d’entreprise',
        texte: 'Cuisines collectives, cafétérias, offices d’étage et salles de pause : une souris installée dans un faux plafond ou une gaine peut circuler d’un étage à l’autre. Nous intervenons **hors des heures de service**, avec registre des passages et **attestation** pour vos contrôles d’hygiène. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: wld('esplanade-vue-grande-arche.jpg', 'L’esplanade de La Défense et ses tours vues depuis le toit de la Grande Arche', 'L’esplanade et les tours de bureaux vues depuis la Grande Arche.', 'Dev Jadiya', 'CC BY-SA 4.0', 'View_from_the_Grande_Arche_platform_looking_down_Esplanade_de_La_D%C3%A9fense_-_July_2026_01.jpg'),
      },
      {
        nom: 'Les Jardins de l’Arche, côté Nanterre',
        texte: 'Les Jardins de l’Arche relient La Défense à Nanterre, avec de grands équipements, des résidences et des espaces verts. Pelouses, massifs et chantiers : les rats creusent leurs terriers en bordure et gagnent les sous-sols voisins. Voir aussi [dératisation à Nanterre](/deratisation/nanterre).',
        photo: wld('jardins-de-l-arche.jpg', 'L’allée des Jardins de l’Arche à Nanterre, au pied de La Défense', 'Les Jardins de l’Arche, côté Nanterre.', 'Chabe01', 'CC BY-SA 4.0', 'Jardins_Arche_-_Nanterre_(FR92)_-_2023-09-16_-_1.jpg'),
      },
      {
        nom: 'Les résidences et les bords de Seine',
        texte: 'La Défense compte aussi environ **50 000 habitants**, dans des résidences de Puteaux et Courbevoie, jusqu’aux bords de Seine. Caves, parkings résidentiels et locaux à poubelles : le traitement se fait avec le **syndic**, puis nous rebouchons les passages vers les logements. Voir [dératisation à Puteaux](/deratisation/puteaux).',
        photo: wld('la-defense-depuis-la-seine.jpg', 'Les tours de La Défense vues depuis le bord de la Seine', 'Les tours de La Défense vues depuis la Seine.', 'GFreihalter', 'CC BY-SA 4.0', 'Neuilly-sur-Seine_(92)_La_D%C3%A9fense_519.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à La Défense (92) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Un appel, un devis', x: 'Décrivez le site (bureaux, restaurant, parking, résidence) ou envoyez une photo : devis gratuit, prix annoncé avant l’intervention. Dès 120 € pour un appartement.' },
      { t: 'L’audit du site', x: 'Cuisines, réserves, locaux à déchets, quais de livraison, gaines et faux plafonds : nous repérons les traces, les points d’entrée et les zones à risque.' },
      { t: 'Le plan de lutte', x: 'Postes d’appâtage verrouillés et numérotés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide, sur plan de localisation.' },
      { t: 'Suivi et attestation', x: 'Passages réguliers hors des heures de service, registre, rapport et attestation pour vos contrôles d’hygiène. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à La Défense (92) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des souris dans un restaurant d’entreprise', x: 'Crottes dans une réserve, emballages percés : nous intervenons hors service, posons le dispositif et rebouchons les passages autour des tuyaux et des gaines.' },
      { t: 'Des rats dans un parking ou un quai de livraison', x: 'Sous la dalle, les rats circulent entre les locaux à déchets et les réseaux. Postes numérotés sur tout le niveau, en lien avec le gestionnaire du parking ou de l’immeuble.' },
      { t: 'Des rongeurs dans un commerce de bouche', x: 'Boulangerie, restauration rapide, épicerie : plan des postes, passages planifiés, attestation. Voir [nos services aux professionnels](/professionnels).' },
      { t: 'Des câbles rongés dans un local technique', x: 'Les incisives du rat poussent en continu : un local électrique ou informatique fréquenté par des rongeurs présente un vrai risque. Nous traitons et bouchons les accès.' },
      { t: 'Des rats dans la cave d’une résidence', x: 'Pour les 50 000 habitants du quartier : traitement des caves et locaux à poubelles avec le syndic, puis rebouchage des passages vers les logements.' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, gestionnaire, syndic : qui fait quoi à La Défense',
    paras: [
      'À La Défense, la lutte contre les rongeurs se joue d’abord **à l’échelle de l’immeuble**. Dans une tour de bureaux, le **propriétaire** ou le **gestionnaire** organise le traitement des parties communes (parkings, locaux à déchets, locaux techniques) ; chaque **entreprise** et chaque **restaurant** traite ses propres locaux et doit pouvoir le justifier lors d’un contrôle d’hygiène.',
      'Dans une résidence, les parties communes relèvent du **syndic** ; dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. Les communes agissent sur l’espace public, et le **règlement sanitaire départemental des Hauts-de-Seine** interdit de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon).',
      'Toutes nos villes du département : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine). Pour les entreprises : [nos services aux professionnels](/professionnels).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à La Défense ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement. Bureaux, restaurant, parking ou contrat de suivi annuel : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Intervenez-vous hors des heures de bureau à La Défense ?', a: 'Oui : tôt le matin, le soir, la nuit ou le week-end, sans majoration, pour ne pas gêner vos équipes ni vos clients.' },
    { q: 'Fournissez-vous une attestation pour un contrôle d’hygiène ?', a: 'Oui : plan de localisation des postes, registre des passages, rapport et attestation, pour les restaurants, cuisines collectives et commerces de bouche. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    { q: 'Qui paie la dératisation d’un parking sous la dalle ?', a: 'Le propriétaire ou le gestionnaire du parking ou de l’immeuble, qui organise le traitement des parties communes. Chaque entreprise ou restaurant traite ses propres locaux.' },
    { q: 'Proposez-vous un contrat annuel pour une entreprise ?', a: 'Oui : visites régulières, postes numérotés, rapport après chaque passage et intervention rapide en cas de signalement. Voir [nos services aux professionnels](/professionnels).' },
    { q: 'Peut-on dératiser sans poison dans un restaurant ?', a: 'Oui : pièges mécaniques, pièges connectés, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, compatibles avec une cuisine en activité.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à La Défense ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [LD_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Levallois-Perret (27/11/2026) ──
const LEV_WIKI: Source = { label: 'Wikipédia, Levallois-Perret (densité, nappe phréatique et crues de 1830 et 1910, île de la Jatte, quartiers, rues en damier)', url: 'https://fr.wikipedia.org/wiki/Levallois-Perret' }
const LEV_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92044, Levallois-Perret', url: 'https://geo.api.gouv.fr/communes?code=92044&fields=nom,code,codesPostaux,population,surface' }
const wlv = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/levallois-perret/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['levallois-perret'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'La ville la plus dense de France, des immeubles collés en façade de rue, une nappe d’eau presque à fleur de sol au bord de la Seine et la pointe de l’île de la Jatte : à Levallois-Perret, les rats vivent dans les caves et sous les rues. Nous les traitons immeuble par immeuble.',
  societe: {
    titre: 'Société de dératisation à Levallois-Perret (92300) : la commune la plus dense de France, au bord de la Seine',
    paras: [
      'Levallois-Perret compte **68 092 habitants** sur **2,42 km²**, soit environ **28 000 habitants au km²** : la ville détient le record national de densité. Hormis l’île de la Jatte, son territoire tient dans un carré d’environ 1,5 kilomètre de côté, entre le **périphérique** au sud-est et la **Seine** au nord-ouest. Les rues, étroites et en **damier**, sont bordées d’immeubles construits en façade.',
      'Le sous-sol est fait d’**alluvions de la Seine**. Dans les quartiers qui bordent le fleuve, la **nappe phréatique** est à une profondeur quasi nulle : ces quartiers ont été inondés à plusieurs reprises, notamment en **1830** et en **1910**, et relèvent aujourd’hui d’un plan de prévention du risque inondation. Caves humides, réseaux serrés, locaux à poubelles partagés : pour une société de dératisation, Levallois est une ville de **sous-sols** à traiter avec le **syndic**.',
      'Nous intervenons à Levallois-Perret depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Levallois-Perret](/punaises-de-lit/levallois-perret) et [fourmis à Levallois-Perret](/fourmis/levallois-perret).',
    ],
  },
  chiffres: [
    { valeur: '68 092', texte: 'habitants (population légale Insee), code postal 92300.', source: LEV_INSEE },
    { valeur: '≈ 28 000', texte: 'habitants au km² (68 092 habitants sur 2,42 km²) : la commune la plus dense de France.', source: LEV_INSEE },
    { valeur: '25 à 33 m', texte: 'd’altitude seulement : au bord de la Seine, la nappe phréatique est presque à fleur de sol.', source: LEV_WIKI },
    { valeur: '1830 et 1910', texte: 'crues de la Seine qui ont inondé les quartiers riverains, aujourd’hui couverts par un plan de prévention du risque inondation.', source: LEV_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Levallois-Perret : la ville quartier par quartier',
    intro: 'Les quartiers riverains, **Front de Villiers**, **Front-de-Seine** et **Collange**, sont les plus bas (25 m) ; vers l’est, **Front de Paris**, **Eiffel** et **Front de Neuilly** montent jusqu’à 33 mètres. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Front-de-Seine, Collange et Front de Villiers',
        texte: 'Au bord du fleuve, sur les alluvions et une nappe presque affleurante, les caves restent humides et les réseaux communiquent avec les berges. Lors des crues, l’eau chasse les rats vers les sous-sols. Nous traitons les caves entières, posons des grilles sur les soupiraux et rebouchons les passages.',
        photo: wlv('seine-quai-michelet.jpg', 'Carte postale ancienne de la Seine et du pont de chemin de fer vus du quai Michelet à Levallois', 'La Seine et le pont du chemin de fer vus du quai Michelet, sur une carte postale ancienne.', 'Auteur inconnu', 'Domaine public', 'Levallois_Perret_Seine_et_Pont_de_Chemin_de_Fer_vue_prise_du_quai_Michelet.jpg'),
      },
      {
        nom: 'L’île de la Jatte',
        texte: 'La partie nord de l’**île de la Jatte** appartient à Levallois : berges boisées, péniches amarrées et résidences. Le surmulot vit au bord de l’eau et remonte par les réseaux. Nous intervenons dans les résidences de l’île et chez les riverains des quais.',
        photo: wlv('ile-de-la-jatte.jpg', 'La Seine, une péniche et les berges de l’île de la Jatte à Levallois-Perret', 'Le bras de Seine et l’île de la Jatte, côté Levallois.', 'Chabe01', 'CC BY-SA 4.0', '%C3%8Ele_Jatte_Levallois_Perret_1.jpg'),
      },
      {
        nom: 'Le centre en damier',
        texte: 'Des rues étroites, d’environ 10 mètres de large, à angle droit, et des immeubles collés les uns aux autres : une colonie passe d’une cave à l’autre par les murs mitoyens et les réseaux. La dératisation se fait surtout en **copropriété**, et le mieux est un traitement coordonné entre immeubles voisins.',
        photo: wlv('rue-danton.jpg', 'Une rue étroite bordée d’immeubles à Levallois-Perret', 'Une rue typique de Levallois : étroite, rectiligne, bordée d’immeubles en façade.', 'Chabe01', 'CC BY-SA 4.0', 'Rue_Danton_-_Levallois-Perret_(FR92)_-_2023-07-06_-_2.jpg'),
      },
      {
        nom: 'Le parc de la Planchette et les squares',
        texte: 'Dans une ville aussi dense, les rares espaces verts concentrent les terriers : **parc de la Planchette**, square Baudin et jardins de résidence. Pelouses, massifs et poubelles de parc attirent les rongeurs, qui gagnent ensuite les immeubles riverains. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wlv('parc-de-la-planchette.jpg', 'L’entrée du parc de la Planchette à Levallois-Perret', 'L’entrée du parc de la Planchette.', 'Chabe01', 'CC BY-SA 4.0', 'Parc_Planchette_-_Levallois-Perret_(FR92)_-_2023-07-06_-_1.jpg'),
      },
      {
        nom: 'Front de Paris et Eiffel, aux portes du 17e',
        texte: 'Le long du périphérique et des anciennes fortifications, dont il reste l’ancien **octroi** de la rue Baudin : immeubles, bureaux, commerces et restaurants. Caves, parkings et cuisines : nous intervenons chez les **commerçants** et en copropriété. Voir aussi [dératisation à Paris 17e](/deratisation/paris-17).',
        photo: wlv('ancien-octroi-rue-baudin.jpg', 'Le bâtiment de l’ancien octroi, rue Baudin à Levallois-Perret', 'L’ancien octroi de la rue Baudin, vestige des fortifications.', 'Chabe01', 'CC BY-SA 4.0', 'Octroi_Levallois_Perret_Rue_Baudin_-_Levallois-Perret_(FR92)_-_2023-11-11_-_1.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Levallois-Perret (92300) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble : caves, parking, local à poubelles, gaines, soupiraux. Restaurant : réserves et cuisine. Bord de Seine : sous-sols humides et regards.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Levallois-Perret (92300) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans la cave d’un immeuble', x: 'Le cas le plus fréquent dans la ville la plus dense de France : nous traitons tout le sous-sol avec le syndic, puis rebouchons les passages vers les logements et les caves voisines.' },
      { t: 'Des rats après une montée de la Seine', x: 'Près du fleuve, la nappe presque affleurante et les crues poussent les rats vers les caves. Faites contrôler votre sous-sol après de fortes pluies.' },
      { t: 'Des rongeurs dans un restaurant ou un commerce', x: 'Postes numérotés, plan de localisation, passages hors service, registre et attestation pour vos contrôles d’hygiène. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux, d’un appartement à l’autre : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Levallois-Perret',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves, parkings et locaux à poubelles relèvent du **syndic** ; un commerce, de son exploitant.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Clichy](/deratisation/clichy), [Neuilly-sur-Seine](/deratisation/neuilly-sur-seine), [Courbevoie](/deratisation/courbevoie), [Asnières-sur-Seine](/deratisation/asnieres-sur-seine) et [Paris 17e](/deratisation/paris-17). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Levallois-Perret ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Immeuble, parking ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Pourquoi tant de rats dans les caves de Levallois ?', a: 'La ville est la plus dense de France, avec des immeubles collés et des caves qui communiquent ; près de la Seine, la nappe est presque à fleur de sol. Le surmulot y trouve humidité, passages et nourriture ([mode de vie du rat](/blog/rat-mode-de-vie)).' },
    { q: 'Les rats de l’immeuble voisin peuvent-ils venir dans ma cave ?', a: 'Oui : murs mitoyens, réseaux et caves communiquent. Le plus efficace est un traitement coordonné entre syndics voisins, avec rebouchage des passages.' },
    { q: 'J’habite en copropriété : qui paie la dératisation de la cave ?', a: 'Les caves, parkings et locaux à poubelles sont des parties communes : c’est au syndic d’organiser et de financer le traitement. Prévenez-le par écrit, avec photos.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Levallois-Perret ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [LEV_INSEE, LEV_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Issy-les-Moulineaux (27/11/2026) ──
const ISY_WIKI: Source = { label: 'Wikipédia, Issy-les-Moulineaux (Seine et île Saint-Germain, dénivelé, quartiers, Cœur de Ville, fort d’Issy, logement, crue de 1910)', url: 'https://fr.wikipedia.org/wiki/Issy-les-Moulineaux' }
const ISY_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92040, Issy-les-Moulineaux', url: 'https://geo.api.gouv.fr/communes?code=92040&fields=nom,code,codesPostaux,population,surface' }
const wis = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/issy-les-moulineaux/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['issy-les-moulineaux'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Des péniches sur le petit bras de Seine, l’île Saint-Germain, les bureaux du Val de Seine, puis une forte pente jusqu’au fort et aux Hauts d’Issy : à Issy-les-Moulineaux, les rats remontent du fleuve vers les caves et les parkings. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Issy-les-Moulineaux (92130) : de la Seine aux Hauts d’Issy, une ville d’appartements',
    paras: [
      'Issy-les-Moulineaux compte **67 669 habitants** sur **4,24 km²**, soit près de **16 000 habitants au km²**, aux portes du 15e arrondissement. La ville est limitée au nord-ouest par la **Seine**, dont un bras forme l’**île Saint-Germain** ; son relief présente un **fort dénivelé** entre les bords du fleuve et les hauteurs du sud-ouest. Lors de la **crue de 1910**, Issy a été inondée comme les villes voisines.',
      'En 2022, **93,2 % des logements** étaient des appartements et seulement **5,3 %** des maisons. Quartier d’affaires du **Val de Seine**, écoquartiers, grands ensembles et immeubles anciens du centre : pour une société de dératisation, Issy est d’abord une ville de **caves**, de **parkings souterrains**, de **locaux à poubelles** et de **restaurants**, à traiter avec les syndics et les gestionnaires.',
      'Nous intervenons à Issy-les-Moulineaux depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Issy-les-Moulineaux](/punaises-de-lit/issy-les-moulineaux) et [fourmis à Issy-les-Moulineaux](/fourmis/issy-les-moulineaux).',
    ],
  },
  chiffres: [
    { valeur: '67 669', texte: 'habitants (population légale Insee), code postal 92130.', source: ISY_INSEE },
    { valeur: '93,2 %', texte: 'des logements sont des appartements (2022) : caves, parkings et locaux à poubelles partagés.', source: ISY_WIKI },
    { valeur: '≈ 16 000', texte: 'habitants au km² (67 669 habitants sur 4,24 km²), aux portes de Paris.', source: ISY_INSEE },
    { valeur: '1910', texte: 'crue de la Seine : Issy a été inondée comme les villes voisines situées le long du fleuve.', source: ISY_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Issy-les-Moulineaux : la ville quartier par quartier',
    intro: 'L’Insee découpe Issy en sept grands quartiers : les **Varennes**, le **Centre-ville**, les **Hauts d’Issy**, les **Épinettes**, la **Ferme**, le **Val-de-Seine** et les **Îles**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les Îles et le petit bras de Seine',
        texte: 'Le long du **petit bras de la Seine**, des péniches habitées, des quais et des immeubles récents. Le surmulot vit sur les berges et circule par les réseaux jusqu’aux parkings et aux caves. Nous contrôlons sous-sols et regards, puis rebouchons les passages, en particulier après une montée des eaux.',
        photo: wis('petit-bras-de-seine.jpg', 'Le petit bras de la Seine, ses péniches et les immeubles riverains à Issy-les-Moulineaux', 'Le petit bras de la Seine : péniches, quais et immeubles du Val de Seine.', 'Guilhem Vellut', 'CC BY 2.0', 'Petit_Bras_de_Seine_@_Issy-les-Moulineaux_@_Paris_(30184037683).jpg'),
      },
      {
        nom: 'L’île Saint-Germain et son parc',
        texte: 'Le **parc de l’île Saint-Germain**, avec sa mare et la Tour aux Figures, est entouré d’eau. Roselières, pelouses et massifs : les rats creusent en bordure et gagnent les immeubles voisins. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wis('parc-ile-saint-germain.jpg', 'La mare du parc de l’île Saint-Germain et la Tour aux Figures à Issy-les-Moulineaux', 'Le parc de l’île Saint-Germain, sa mare et la Tour aux Figures.', 'Myrabella', 'CC BY-SA 3.0', 'Ile_saint-germain_mare.jpg'),
      },
      {
        nom: 'Le Val de Seine, quartier d’affaires',
        texte: 'Le **Val de Seine** aligne immeubles de bureaux, sièges d’entreprises, restaurants et parkings souterrains, près de l’héliport. Pour les entreprises, nous proposons un **plan de lutte** avec postes numérotés, passages hors des heures de service et attestation. Voir [dératisation pour les professionnels](/professionnels).',
        photo: wis('val-de-seine.jpg', 'Les immeubles de bureaux du quartier Val de Seine à Issy-les-Moulineaux', 'Le quartier d’affaires du Val de Seine.', 'Metropolitan', 'Domaine public', 'Val_de_Seine.jpg'),
      },
      {
        nom: 'Les Hauts d’Issy et l’écoquartier du Fort',
        texte: 'En haut de la pente, sur le site de l’ancien **fort d’Issy**, un écoquartier mêle résidences récentes, jardins et cheminements plantés. Parkings, locaux à déchets et massifs : nous traitons les sous-sols avec le syndic et les espaces verts de résidence.',
        photo: wis('ecoquartier-fort-d-issy.jpg', 'Cheminement planté et résidences de l’écoquartier du fort d’Issy', 'L’écoquartier du fort d’Issy : résidences et cheminements plantés.', 'Guilhem Vellut', 'CC BY 2.0', 'Fort_d%27Issy-les-Moulineaux_(34984409671).jpg'),
      },
      {
        nom: 'Le Centre-ville, Corentin-Celton et les Varennes',
        texte: 'Desservi par le métro et limitrophe de Paris, c’est le quartier le plus dense de la ville, avec l’îlot **Issy Cœur de Ville** et son parc de 13 000 m². Immeubles anciens, commerces, marchés et restaurants : la dératisation s’y fait surtout en **copropriété** et chez les **commerçants**. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: wis('jardin-corentin-celton.jpg', 'Les arcades et le jardin de l’ancien hôpital Corentin-Celton à Issy-les-Moulineaux', 'Le jardin de Corentin-Celton et ses arcades, au centre-ville.', 'GFreihalter', 'CC BY-SA 3.0', 'Issy-les-Moulineaux_H%C3%B4pital_Corentin_Celton_17.JPG'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Issy-les-Moulineaux (92130) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble : caves, parking, local à poubelles, gaines. Bureaux ou restaurant : réserves, cuisine, quais de livraison. Bord de Seine : sous-sols et regards.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Issy-les-Moulineaux (92130) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans un parking souterrain', x: 'Dans une ville de résidences et de bureaux, les parkings communiquent avec les réseaux : nous posons des postes numérotés sur tout le sous-sol, avec le syndic ou le gestionnaire.' },
      { t: 'Des rongeurs dans un restaurant ou des bureaux', x: 'Restaurants d’entreprise, cafés et commerces : plan de lutte, passages hors service, registre et attestation pour vos contrôles d’hygiène.' },
      { t: 'Des rats près de la Seine', x: 'Péniches, quais et immeubles riverains : le surmulot remonte des berges par les réseaux. Nous traitons les sous-sols et rebouchons les accès.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Issy-les-Moulineaux',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves, parkings et locaux à poubelles relèvent du **syndic** ; dans un immeuble de bureaux, du **gestionnaire** ; un restaurant, de son exploitant.',
      'Issy-les-Moulineaux fait partie du territoire **Grand Paris Seine Ouest (GPSO)** ; à Meudon, ville du même territoire, la Ville indique que le réseau d’assainissement est traité par GPSO. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120). Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Boulogne-Billancourt](/deratisation/boulogne-billancourt), [Meudon](/deratisation/meudon), [Clamart](/deratisation/clamart), [Vanves](/deratisation/vanves) et [Paris 15e](/deratisation/paris-15). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Issy-les-Moulineaux ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Immeuble, parking, bureaux ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Des rats dans le parking de ma résidence : qui paie ?', a: 'Le parking est une partie commune : c’est au syndic d’organiser et de financer le traitement. Si vous êtes locataire, le bailleur doit vous fournir un logement exempt de nuisibles (loi du 6 juillet 1989, article 6).' },
    { q: 'Intervenez-vous dans les bureaux du Val de Seine ?', a: 'Oui : plan de lutte, postes numérotés, passages hors des heures de service, registre et attestation pour vos contrôles d’hygiène. Voir [nos services aux professionnels](/professionnels).' },
    { q: 'La Seine fait-elle venir les rats à Issy ?', a: 'Le surmulot vit près de l’eau et circule par les égouts et les réseaux d’eaux pluviales ([mode de vie du rat](/blog/rat-mode-de-vie)). Les immeubles proches des berges et de l’île Saint-Germain doivent surveiller sous-sols et regards.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Issy-les-Moulineaux ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [ISY_INSEE, ISY_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Clichy (27/11/2026) ──
const CLI_WIKI: Source = { label: 'Wikipédia, Clichy (Seine, quartiers, parcs, lutte contre l’habitat indigne, OPAH et plans de sauvegarde)', url: 'https://fr.wikipedia.org/wiki/Clichy' }
const CLI_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92024, Clichy', url: 'https://geo.api.gouv.fr/communes?code=92024&fields=nom,code,codesPostaux,population,surface' }
const wcl = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/clichy/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['clichy'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Des quais de Seine, des immeubles anciens serrés, une longue lutte contre l’habitat dégradé et des parcs bâtis sur d’anciennes friches : à Clichy, les rats vivent dans les caves, les cours et les réseaux. Nous les traitons immeuble par immeuble.',
  societe: {
    titre: 'Société de dératisation à Clichy (92110) : une ville dense entre la Seine et Paris',
    paras: [
      'Clichy compte **64 410 habitants** sur **3,08 km²**, soit près de **20 900 habitants au km²**. La ville est limitée au nord-ouest par la **Seine**, face à Asnières-sur-Seine, au sud par le **17e arrondissement de Paris**, et voisine de Levallois-Perret et de Saint-Ouen. Ancienne ville de blanchisseries puis d’industries, elle garde de nombreux **immeubles anciens** et des façades Art nouveau et Art déco.',
      'Clichy mène depuis longtemps une lutte contre l’**habitat indigne** : en 2003, **15 %** des résidences principales étaient considérées comme indignes par l’Anah, et entre 1986 et 2007, quatre opérations d’amélioration de l’habitat ont permis de rénover **571 immeubles**. Caves vétustes, cours, réseaux anciens, locaux à poubelles : pour une société de dératisation, ce sont les premiers points à contrôler, avec le **syndic** ou le **bailleur**.',
      'Nous intervenons à Clichy depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Clichy](/punaises-de-lit/clichy) et [fourmis à Clichy](/fourmis/clichy).',
    ],
  },
  chiffres: [
    { valeur: '64 410', texte: 'habitants (population légale Insee), code postal 92110.', source: CLI_INSEE },
    { valeur: '≈ 20 900', texte: 'habitants au km² (64 410 habitants sur 3,08 km²) : immeubles serrés, caves et cours partagées.', source: CLI_INSEE },
    { valeur: '15 %', texte: 'des résidences principales considérées comme indignes par l’Anah en 2003, selon le plan local de l’habitat.', source: CLI_WIKI },
    { valeur: '571', texte: 'immeubles rénovés (6 000 logements) entre 1986 et 2007 grâce aux opérations d’amélioration de l’habitat.', source: CLI_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Clichy : la ville quartier par quartier',
    intro: 'L’Insee découpe Clichy en six grands quartiers : le **Centre-ville**, **Bac d’Asnières-Valiton-Fournier**, **Berges de Seine-Quartier Nord**, **Victor-Hugo-République**, **Entrée de ville** et **Moreuil-Gambetta**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les Berges de Seine et le quartier Nord',
        texte: 'Le long du quai, face à Asnières, la Seine, ses berges arborées et les réseaux d’assainissement. Le surmulot vit au bord de l’eau et remonte par les égouts jusqu’aux caves des immeubles riverains. Nous contrôlons sous-sols et regards, puis rebouchons les passages.',
        photo: wcl('quai-de-seine.jpg', 'Le quai le long de la Seine à Clichy, avec un camion d’assainissement', 'Le quai de Clichy le long de la Seine : berges arborées et réseaux d’assainissement.', 'Chabe01', 'CC BY-SA 4.0', 'Quai_Clichy_Charles_Gaulle_-_Clichy_(FR92)_-_2023-07-08_-_1.jpg'),
      },
      {
        nom: 'Le parc des Impressionnistes, sur une ancienne friche',
        texte: 'Inauguré en 2010 sur une **friche industrielle** de 5 hectares, le parc a été surélevé avec des remblais, dont les terres excavées lors de la construction de la tour Eiffel. Pelouses, talus et massifs : les rats creusent en bordure et gagnent les immeubles voisins. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wcl('parc-des-impressionnistes.jpg', 'La grande pelouse et l’allée du parc des Impressionnistes à Clichy', 'Le parc des Impressionnistes, bâti sur une ancienne friche industrielle.', 'Artvill', 'CC BY-SA 4.0', 'Parc_des_Impressionnistes_2021_11.jpg'),
      },
      {
        nom: 'Victor-Hugo-République et le parc Roger-Salengro',
        texte: 'Le **parc Roger-Salengro** (2,4 hectares), créé en 1897, garde des arbres centenaires ; autour, des immeubles anciens et des maisons bourgeoises. Caves voûtées, cours et jardins : nous traitons les sous-sols et les terriers au pied des murs. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wcl('parc-roger-salengro.jpg', 'Pelouse et grands arbres du parc Roger-Salengro à Clichy', 'Le parc Roger-Salengro et ses arbres centenaires.', 'Rlbberlin', 'CC0', 'Parc_Roger_Salengro,_Clichy_-_impression_1.jpg'),
      },
      {
        nom: 'Le Centre-ville et Moreuil-Gambetta',
        texte: 'Immeubles anciens, façades Art déco et copropriétés, dont certaines ont fait l’objet de **plans de sauvegarde** : caves vétustes, gaines et locaux à poubelles. La dératisation s’y fait en **copropriété**, cave par cave, idéalement en coordination avec les immeubles voisins.',
        photo: wcl('facade-art-deco.jpg', 'Haut de façade Art déco d’un immeuble ancien à Clichy', 'Une façade Art déco : Clichy garde de nombreux immeubles anciens.', 'Lolo92110', 'CC BY-SA 4.0', 'Fa%C3%A7ade_art_d%C3%A9co_-_Clichy.jpg'),
      },
      {
        nom: 'Bac d’Asnières, Valiton et l’entrée de ville',
        texte: 'Rues commerçantes, restaurants, marchés et immeubles serrés jusqu’aux portes du 17e : les commerces de bouche attirent les rongeurs. Nous intervenons chez les **commerçants** avec plan des postes et attestation. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: wcl('rue-henri-barbusse.jpg', 'Une rue commerçante bordée d’immeubles anciens à Clichy', 'Une rue commerçante de Clichy : immeubles anciens et commerces en rez-de-chaussée.', 'Chabe01', 'CC BY-SA 4.0', 'Rue_Henri_Barbusse_-_Clichy_(FR92)_-_2023-07-08_-_1.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Clichy (92110) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble ancien : caves, cour, gaines, soupiraux. Commerce : réserves et cuisine. Bord de Seine : sous-sols et regards.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Clichy (92110) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans la cave d’un immeuble ancien', x: 'Caves vétustes et réseaux anciens offrent abri et passages : nous traitons tout le sous-sol avec le syndic, puis rebouchons les accès vers les logements et les caves voisines.' },
      { t: 'Des rats dans un logement dégradé', x: 'Infiltrations, trous dans les cloisons, gaines ouvertes : le traitement va de pair avec le rebouchage. Locataire, signalez-le par écrit à votre bailleur, qui doit fournir un logement exempt de nuisibles.' },
      { t: 'Des rongeurs dans un restaurant ou un commerce', x: 'Postes numérotés, plan de localisation, passages hors service, registre et attestation pour vos contrôles d’hygiène.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Clichy',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves, cours et locaux à poubelles relèvent du **syndic** ; un commerce, de son exploitant.',
      'La ville de Clichy dispose d’un **pôle hygiène** au sein de ses services de santé, et agit sur l’espace public et dans ses bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon). Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Levallois-Perret](/deratisation/levallois-perret), [Asnières-sur-Seine](/deratisation/asnieres-sur-seine) et [Paris 17e](/deratisation/paris-17). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Clichy ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Immeuble, cave ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Mon immeuble est ancien et dégradé : les rats peuvent-ils revenir ?', a: 'Oui, si les passages restent ouverts. C’est pourquoi nous rebouchons trous, gaines et soupiraux après le traitement, et conseillons un traitement coordonné avec les immeubles voisins.' },
    { q: 'Je suis locataire à Clichy : qui paie la dératisation ?', a: 'En règle générale le propriétaire : il doit fournir un logement décent, exempt de nuisibles (loi du 6 juillet 1989, article 6). Les parties communes relèvent du syndic. Signalez le problème par écrit, avec photos.' },
    { q: 'La Seine fait-elle venir les rats à Clichy ?', a: 'Le surmulot vit près de l’eau et circule par les égouts jusqu’aux caves ([mode de vie du rat](/blog/rat-mode-de-vie)). Les immeubles proches des berges doivent surveiller sous-sols et regards.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Clichy ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [CLI_INSEE, CLI_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Antony (27/11/2026) ──
const ANT_WIKI: Source = { label: 'Wikipédia, Antony (Bièvre et ruisseaux, sous-sol de marnes, quartiers pavillonnaires, Noyer-Doré, logement, espaces verts)', url: 'https://fr.wikipedia.org/wiki/Antony' }
const ANT_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92002, Antony', url: 'https://geo.api.gouv.fr/communes?code=92002&fields=nom,code,codesPostaux,population,surface' }
const wan = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/antony/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['antony'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'La Bièvre à ciel ouvert dans le parc Heller puis enterrée sous la ville, des ruisseaux recouverts, des rues entières de pavillons et de grands parcs : à Antony, les rats vivent dans les jardins comme dans les réseaux. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Antony (92160) : une ville de pavillons dans la vallée de la Bièvre',
    paras: [
      'Antony compte **64 263 habitants** sur **9,56 km²**, à 8 kilomètres de la porte d’Orléans. Trois cours d’eau la traversent : la **Bièvre**, le **ruisseau des Godets**, à l’air libre, et le **ru d’Aulnay**, entièrement recouvert. La Bièvre coule à ciel ouvert dans le **parc Heller**, puis elle est **canalisée et recouverte** en aval. Sous la ville, des couches de **marnes imperméables** retiennent l’eau : sols humides, réseaux et anciens lits de rivière offrent au surmulot des passages discrets.',
      'Une grande partie d’Antony est faite de **quartiers pavillonnaires**, bâtis à la fin du XIXe et au début du XXe siècle : en 2022, **30,1 % des logements** étaient des maisons et **68,8 %** des appartements. La ville revendique aussi environ **144 hectares** de parcs, de bois et d’allées arborées. Pour une société de dératisation, ce sont autant de **jardins**, de **composts**, de **vide sanitaires** et de **garages** que de **caves de résidences**.',
      'Nous intervenons à Antony depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Antony](/punaises-de-lit/antony) et [fourmis à Antony](/fourmis/antony).',
    ],
  },
  chiffres: [
    { valeur: '64 263', texte: 'habitants (population légale Insee), code postal 92160.', source: ANT_INSEE },
    { valeur: '3', texte: 'cours d’eau : la Bièvre, le ruisseau des Godets et le ru d’Aulnay, ce dernier entièrement recouvert.', source: ANT_WIKI },
    { valeur: '30,1 %', texte: 'des logements sont des maisons individuelles (2022) : jardins, abris et vide sanitaires à surveiller.', source: ANT_WIKI },
    { valeur: '144 ha', texte: 'de parcs, de bois et d’allées arborées, dont une partie du parc de Sceaux : des terriers en bordure des jardins.', source: ANT_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Antony : la ville quartier par quartier',
    intro: 'Antony s’étend du **centre ancien** aux grands **quartiers pavillonnaires**, avec la **Cité Blanche**, le **Noyer-Doré**, la **Croix-de-Berny** et le **parc Heller**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le parc Heller et la vallée de la Bièvre',
        texte: 'Dans le **parc Heller**, un bras de la Bièvre coule à ciel ouvert, alimenté par le ruisseau des Godets ; en aval, la rivière est canalisée et recouverte. Plans d’eau, berges et réseaux enterrés : le surmulot vit près de l’eau et circule sous les rues jusqu’aux caves. Nous contrôlons sous-sols et regards, puis rebouchons les passages.',
        photo: wan('parc-heller.jpg', 'Le lac du parc Heller à Antony', 'Le lac du parc Heller, dans la vallée de la Bièvre.', 'besopha', 'CC BY-SA 2.0', 'Antony_-_Parc_Heller_-_Le_lac.jpg'),
      },
      {
        nom: 'Les quartiers pavillonnaires',
        texte: 'Des rues entières de **pavillons avec jardin**, dont les maisons Art nouveau de l’avenue Gabriel-Péri et les pavillons mitoyens des **Castors**, construits en 1954. Les rats creusent sous les abris, au pied des haies et près des composts, puis entrent par le vide sanitaire ou le garage. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wan('pavillons-des-castors-1954.jpg', 'Construction des pavillons mitoyens des Castors à Antony en 1954', 'La construction des pavillons des Castors en 1954.', 'Auteur inconnu', 'CC0', 'Construction_pavillons_Castor_Antony.jpg'),
      },
      {
        nom: 'Le centre ancien',
        texte: 'Autour des anciennes **maisons de vignerons**, de l’église et des commerces : murs de pierre, caves anciennes et cours. Les rats passent par les soupiraux et les fissures des vieux murs : nous les repérons et les rebouchons. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wan('maisons-de-vignerons.jpg', 'Anciennes maisons de vignerons en pierre dans le centre d’Antony', 'Les anciennes maisons de vignerons du centre-ville.', 'AntonyB', 'Domaine public', 'Maisons_vignerons.jpg'),
      },
      {
        nom: 'La Cité Blanche et le Noyer-Doré',
        texte: 'Les grands immeubles de la **Cité Blanche** et le quartier du **Noyer-Doré**, quartier prioritaire d’environ 3 600 habitants dont la rénovation s’est achevée en 2014 : caves, vide-ordures et locaux à poubelles partagés. Le traitement se fait avec le **bailleur**, sur toutes les **parties communes**.',
        photo: wan('cite-blanche.jpg', 'Les tours de la Cité Blanche à Antony', 'Les grands immeubles de la Cité Blanche.', 'AntonyB', 'Domaine public', 'Antony-grands_immeubles.JPG'),
      },
      {
        nom: 'La Croix-de-Berny et le pôle d’activités',
        texte: 'Le long de l’**A86** et de la **N20**, le pôle de haute technologie et le quartier de la **Croix-de-Berny** réunissent bureaux, commerces et restaurants. Pour les entreprises, nous proposons un **plan de lutte** avec postes numérotés et attestation. Voir [dératisation pour les professionnels](/professionnels).',
        photo: wan('pole-haute-technologie.jpg', 'Les bureaux vitrés du pôle de haute technologie à Antony', 'Le pôle de haute technologie, le long de l’A86.', 'AntonyB', 'Domaine public', 'Antony-p%C3%B4le_haute_technologie.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Antony (92160) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Pavillon : jardin, abri, compost, vide sanitaire, garage. Résidence : caves, local à poubelles, gaines. Commerce : réserves et cuisine.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Antony (92160) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans le jardin d’un pavillon', x: 'Le cas le plus fréquent à Antony : terriers sous l’abri, au pied de la haie ou près du compost. Nous traitons la colonie et fermons l’accès au vide sanitaire.' },
      { t: 'Des rongeurs dans un vide sanitaire', x: 'Bruits sous le plancher, odeur, isolant arraché : nous traitons le vide sanitaire et posons des grilles sur les aérations.' },
      { t: 'Des rats au vide-ordures d’une résidence', x: 'Le signe d’une colonie dans les parties communes : le bailleur ou le syndic organise le traitement de tout l’immeuble, nous rebouchons ensuite les passages.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans une maison', x: 'Elles passent par les bas de portes, les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Antony',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves et locaux à poubelles relèvent du **syndic** ; dans les résidences sociales, du **bailleur** ; un pavillon, de son propriétaire.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Châtenay-Malabry](/deratisation/chatenay-malabry), [Sceaux](/deratisation/sceaux), [Bourg-la-Reine](/deratisation/bourg-la-reine), [Fresnes](/deratisation/fresnes), [L’Haÿ-les-Roses](/deratisation/l-hay-les-roses), [Massy](/deratisation/massy) et [Wissous](/deratisation/wissous). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Antony ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon, résidence ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'J’ai des rats dans mon jardin à Antony : que faire ?', a: 'Fermez le compost, rentrez croquettes et graines, puis faites traiter les terriers. Nous fermons aussi l’accès au vide sanitaire pour que les rats n’entrent pas dans la maison ([rat dans le compost](/blog/rat-compost)).' },
    { q: 'La Bièvre enterrée fait-elle venir les rats ?', a: 'Les rivières canalisées et les réseaux d’eaux pluviales sont des couloirs pour le surmulot, qui vit près de l’eau ([mode de vie du rat](/blog/rat-mode-de-vie)). Les maisons proches de l’ancien lit doivent surveiller caves et regards.' },
    { q: 'J’habite au Noyer-Doré : qui paie la dératisation ?', a: 'Les parties communes (caves, vide-ordures, locaux à poubelles) relèvent du bailleur. Dans votre logement, le bailleur doit vous fournir un logement exempt de nuisibles (loi du 6 juillet 1989, article 6). Signalez-le par écrit.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Antony ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [ANT_INSEE, ANT_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Neuilly-sur-Seine (27/11/2026, soin particulier demandé : comparé à Urgences Nuisibles, Express n'a pas de page) ──
const NEU_WIKI: Source = { label: 'Wikipédia, Neuilly-sur-Seine (Seine, île de la Jatte, bois de Boulogne, quartiers, logement, histoire, crue de 1910)', url: 'https://fr.wikipedia.org/wiki/Neuilly-sur-Seine' }
const NEU_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92051, Neuilly-sur-Seine', url: 'https://geo.api.gouv.fr/communes?code=92051&fields=nom,code,codesPostaux,population,surface' }
const wne = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/neuilly-sur-seine/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['neuilly-sur-seine'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Entre le bois de Boulogne et la Seine, avec l’île de la Jatte, des hôtels particuliers, des immeubles bourgeois à caves profondes et des restaurants le long de l’avenue du Roule : à Neuilly-sur-Seine, les rats sont discrets mais bien installés. Nous intervenons avec la même discrétion, quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Neuilly-sur-Seine (92200) : entre le bois de Boulogne, la Seine et l’île de la Jatte',
    paras: [
      'Neuilly-sur-Seine compte **59 538 habitants** sur **3,72 km²**, soit environ **16 000 habitants au km²**. La commune est bordée à l’est et au sud par **Paris** (portes de Villiers, des Ternes et Maillot) et par le **bois de Boulogne**, à l’ouest par la **Seine**, face à La Défense, et au nord par Levallois-Perret. Elle englobe la plus grande partie de l’**île de la Jatte** et l’extrémité de l’île de Puteaux, dite **île du Pont**. Lors de la **crue de 1910**, Neuilly a été inondée comme les villes voisines.',
      'Son histoire est liée au fleuve : un **bac** traversait la Seine dès 1140, puis un pont en bois a été construit en 1609, remplacé en 1772 par le **pont de pierre de Perronet**, long de 219 mètres. La ville n’a pas de véritable centre, mais des quartiers différenciés, de **Saint-James-Madrid** aux **Sablons**. Le parc de logements est presque entièrement collectif : environ **95 % d’appartements**, dans des **immeubles bourgeois** à caves profondes, avec des **hôtels particuliers** autour du bois. Pour une société de dératisation, ce sont des **caves**, des **parkings**, des **cours** et des **jardins privés** à traiter avec discrétion, en lien avec le **syndic** ou le propriétaire.',
      'Nous intervenons à Neuilly-sur-Seine depuis notre base de **Saint-Maurice**, 7 jours sur 7, souvent le jour même.',
      'Nos autres pages pour la ville : [punaises de lit à Neuilly-sur-Seine](/punaises-de-lit/neuilly-sur-seine) et [fourmis à Neuilly-sur-Seine](/fourmis/neuilly-sur-seine). Pour le quartier d’affaires voisin : [dératisation à La Défense](/deratisation/la-defense).',
    ],
  },
  chiffres: [
    { valeur: '59 538', texte: 'habitants (population légale Insee), code postal 92200.', source: NEU_INSEE },
    { valeur: '≈ 95 %', texte: 'des logements sont des appartements et environ 2,4 % des maisons : caves, parkings et cours partagés.', source: NEU_WIKI },
    { valeur: '219 m', texte: 'de long pour le pont de pierre de Perronet (1772) : la ville s’est construite autour du passage de la Seine.', source: NEU_WIKI },
    { valeur: '1910', texte: 'crue de la Seine : Neuilly a été inondée comme les villes voisines situées le long du fleuve.', source: NEU_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Neuilly-sur-Seine : la ville quartier par quartier',
    intro: 'L’Insee découpe Neuilly en quatre grands quartiers, **Saint-James-Madrid**, **Charles-Laffitte**, la **Plaine des Sablons** et le **Parc de Neuilly** ; la mairie en compte onze, de **Bagatelle** à la **Jatte** en passant par **Sablons** ou **Saussaye**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'L’île de la Jatte et les bords de Seine',
        texte: 'L’**île de la Jatte**, ancien secteur industriel devenu résidentiel, est entourée par la Seine, avec ses berges boisées et le temple de l’Amour. Le surmulot vit au bord de l’eau et remonte par les réseaux jusqu’aux parkings et aux caves des résidences. Nous contrôlons les sous-sols et les regards, puis rebouchons les passages, en particulier après une montée des eaux.',
        photo: wne('ile-de-la-jatte-temple.jpg', 'Le temple de l’Amour et les berges boisées de l’île de la Jatte à Neuilly-sur-Seine', 'L’île de la Jatte, ses berges boisées et le temple de l’Amour, au bord de la Seine.', 'Polymagou', 'CC BY-SA 4.0', 'Temple_de_l%27Amour,_%C3%AEle_de_la_Jatte,_Neuilly-sur-Seine_1.jpg'),
      },
      {
        nom: 'Saint-James, Bagatelle et la lisière du bois de Boulogne',
        texte: 'Le pourtour du **bois de Boulogne** et le quartier **Saint-James**, avec le parc classé de la **Folie Saint-James**, réunissent hôtels particuliers, villas et jardins. À l’automne, les rongeurs du bois se rapprochent des maisons : terriers au pied des haies, passages par les soupiraux et les garages. Nous traitons les jardins et fermons chaque accès. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wne('parc-folie-saint-james.jpg', 'Allée et pelouses du parc de la Folie Saint-James à Neuilly-sur-Seine', 'Le parc de la Folie Saint-James, en lisière du bois de Boulogne.', 'Celette', 'CC BY-SA 4.0', 'Parc_de_la_Folie_Saint-James,_Neuilly-sur-Seine_1.jpg'),
      },
      {
        nom: 'L’avenue Charles-de-Gaulle et le quartier du Pont',
        texte: 'Prolongement des Champs-Élysées vers La Défense, l’**avenue Charles-de-Gaulle** traverse la ville jusqu’au pont de Neuilly, avec bureaux, immeubles, restaurants et parkings souterrains. Les chantiers de voirie et les réseaux remuent le sous-sol : nous intervenons chez les **professionnels** et en copropriété. Voir [dératisation pour les professionnels](/professionnels).',
        photo: wne('avenue-charles-de-gaulle.jpg', 'L’avenue Charles-de-Gaulle à Neuilly-sur-Seine en travaux, avec La Défense au fond', 'L’avenue Charles-de-Gaulle en 2023, vue vers La Défense.', 'Chabe01', 'CC BY-SA 4.0', 'Avenue_Charles_Gaulle_-_Neuilly-sur-Seine_(FR92)_-_2023-07-01_-_1.jpg'),
      },
      {
        nom: 'Les Sablons, le marché et l’avenue du Roule',
        texte: 'Autour de la **place du Marché**, des **Sablons** et de l’**avenue du Roule**, le secteur le plus recherché pour ses commerces : restaurants, commerces de bouche, marché et immeubles bourgeois. Réserves, cuisines et locaux à poubelles attirent les rongeurs : plan des postes, passages hors service et attestation. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: wne('rue-parmentier.jpg', 'Une rue résidentielle bordée d’immeubles bourgeois à Neuilly-sur-Seine', 'Une rue de Neuilly : immeubles bourgeois et alignements d’arbres.', 'Chabe01', 'CC BY-SA 4.0', 'Rue_Parmentier_-_Neuilly-sur-Seine_(FR92)_-_2023-04-05_-_1.jpg'),
      },
      {
        nom: 'Le Parc, Charles-Laffitte et le boulevard Bineau',
        texte: 'Au nord, vers Levallois, le quartier du **Parc**, sur l’emplacement de l’ancien château de Neuilly, et le **boulevard Bineau** : grands immeubles, résidences avec jardins et squares. Caves, parkings et cours : la dératisation se fait surtout en **copropriété**, cave par cave, avec rebouchage des soupiraux.',
        photo: wne('boulevard-bineau.jpg', 'Le boulevard Bineau, ses arbres et ses immeubles à Neuilly-sur-Seine', 'Le boulevard Bineau : alignements d’arbres, immeubles et jardins privés.', 'Chabe01', 'CC BY-SA 4.0', 'Boulevard_Bineau_-_Neuilly-sur-Seine_(FR92)_-_2023-04-05_-_1.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Neuilly-sur-Seine (92200) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble : caves, parking, local à poubelles, cour, soupiraux. Hôtel particulier ou villa : jardin, dépendances, sous-sol. Restaurant : réserves et cuisine.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés et discrets, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées sur les soupiraux, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Neuilly-sur-Seine (92200) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans la cave d’un immeuble bourgeois', x: 'Caves profondes, soupiraux et réseaux anciens : nous traitons tout le sous-sol avec le syndic, puis posons des grilles et rebouchons les passages vers les logements.' },
      { t: 'Des rongeurs dans le jardin d’un hôtel particulier', x: 'Près du bois de Boulogne, terriers au pied des haies et passages vers les dépendances : traitement discret, sans raticide si vous avez des enfants ou des animaux, et fermeture des accès.' },
      { t: 'Des rats dans un parking de résidence', x: 'Sur l’île de la Jatte comme au Parc, les parkings communiquent avec les réseaux : postes numérotés sur tout le sous-sol, en lien avec le gestionnaire.' },
      { t: 'Des rongeurs dans un restaurant de l’avenue du Roule', x: 'Postes numérotés, plan de localisation, passages hors service, registre et attestation pour vos contrôles d’hygiène.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines, les planchers et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, propriétaire : qui fait quoi à Neuilly-sur-Seine',
    paras: [
      'À Neuilly, presque tous les logements sont en immeuble : les caves, parkings, cours et locaux à poubelles relèvent du **syndic de copropriété**. Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles ; un hôtel particulier ou une villa, à son propriétaire ; un restaurant, à son exploitant.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments ; le bois de Boulogne relève de la Ville de Paris. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Levallois-Perret](/deratisation/levallois-perret), [Courbevoie](/deratisation/courbevoie), [Puteaux](/deratisation/puteaux), [La Défense](/deratisation/la-defense), [Paris 16e](/deratisation/paris-16) et [Paris 17e](/deratisation/paris-17). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Neuilly-sur-Seine ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Immeuble, hôtel particulier, parking ou restaurant : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Intervenez-vous de façon discrète dans un hôtel particulier ou une résidence ?', a: 'Oui : intervention à l’heure qui vous convient, y compris tôt le matin ou le soir, postes d’appâtage fermés et discrets, et compte rendu après chaque passage.' },
    { q: 'Le bois de Boulogne fait-il venir les rongeurs à Neuilly ?', a: 'Les bois abritent souris et rats, qui se rapprochent des maisons et des jardins à l’automne. Fermez composts et abris, rangez les graines et faites boucher les entrées : soupiraux, garages, dépendances.' },
    { q: 'J’habite sur l’île de la Jatte : suis-je plus exposé ?', a: 'Les résidences entourées par la Seine voient plus souvent le surmulot, qui vit près de l’eau et circule par les réseaux ([mode de vie du rat](/blog/rat-mode-de-vie)). Après une crue ou de fortes pluies, faites contrôler parkings et caves.' },
    { q: 'J’habite en copropriété : qui paie la dératisation de la cave ?', a: 'Les caves, parkings et locaux à poubelles sont des parties communes : c’est au syndic d’organiser et de financer le traitement. Prévenez-le par écrit, avec photos.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Neuilly-sur-Seine ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [NEU_INSEE, NEU_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Clamart (27/11/2026) ──
const CLA_WIKI: Source = { label: 'Wikipédia, Clamart (relief, ru canalisé et remontées de nappe, bois de Clamart, quartiers, logement, carrières)', url: 'https://fr.wikipedia.org/wiki/Clamart' }
const CLA_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92023, Clamart', url: 'https://geo.api.gouv.fr/communes?code=92023&fields=nom,code,codesPostaux,population,surface' }
const wca = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/clamart/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['clamart'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Un bois qui coupe la ville en deux, des remontées de nappe sur presque tout le territoire, des pavillons, des cités et d’anciennes carrières : à Clamart, les caves sont humides et les rongeurs vivent en lisière. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Clamart (92140) : une ville coupée par le bois, entre Bas et Haut-Clamart',
    paras: [
      'Clamart compte **58 576 habitants** sur **8,76 km²**, à 9 kilomètres de Paris, entre **64 et 175 mètres** d’altitude. La ville est presque coupée en deux par le **bois de Clamart** : le **Bas-Clamart**, centre historique, et le **Haut-Clamart**, avec le Jardin-Parisien et le Petit-Clamart. Aucun cours d’eau ne la draine aujourd’hui, l’ancien ru ayant été **canalisé**, mais on observe des **remontées de nappe** sur la quasi-totalité du territoire : beaucoup de caves et de sous-sols restent humides.',
      'En 2021, **26,7 % des logements** étaient des maisons et **72,4 %** des appartements ; la ville comptait **33 %** de logements sociaux en 2007, répartis dans tous les quartiers. Le sous-sol garde aussi la trace d’anciennes **carrières de craie**, vers Issy. Pour une société de dératisation, ce sont autant de **jardins en lisière**, de **vide sanitaires** et de **caves humides** que de **parties communes** de résidences à traiter avec les bailleurs.',
      'Nous intervenons à Clamart depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Clamart](/punaises-de-lit/clamart) et [fourmis à Clamart](/fourmis/clamart).',
    ],
  },
  chiffres: [
    { valeur: '58 576', texte: 'habitants (population légale Insee), code postal 92140.', source: CLA_INSEE },
    { valeur: '64 à 175 m', texte: 'd’altitude : du Bas-Clamart aux hauteurs du bois, avec des remontées de nappe sur presque toute la commune.', source: CLA_WIKI },
    { valeur: '26,7 %', texte: 'des logements sont des maisons individuelles (2021) : jardins, abris et vide sanitaires à surveiller.', source: CLA_WIKI },
    { valeur: '33 %', texte: 'de logements sociaux en 2007, répartis dans toute la ville : caves et locaux à poubelles partagés.', source: CLA_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Clamart : la ville quartier par quartier',
    intro: 'L’Insee découpe Clamart en cinq grands quartiers : le **Centre-ville**, **Percy**, **la Gare**, le **Jardin-Parisien** et le **Petit-Clamart**. Le bois de Clamart sépare le Bas du Haut-Clamart. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le bois de Clamart et ses lisières',
        texte: 'Le **bois de Clamart**, prolongement de la forêt de Meudon, sépare les deux parties de la ville. Ses lisières touchent des rues entières de maisons et de résidences. À l’automne, souris et rats quittent le bois pour les garages, les combles et les vide sanitaires : nous repérons les entrées, posons le dispositif et bouchons les accès.',
        photo: wca('bois-de-clamart.jpg', 'Carte postale ancienne d’une route forestière dans le bois de Clamart', 'Une route forestière du bois de Clamart, sur une carte postale ancienne.', 'Carte postale ancienne', 'Licence Ouverte', 'Carte_postale_-_Clamart_-_Bois_de_Clamart_-_Route_Foresti%C3%A8re_-_9FI-CLA_150.jpg'),
      },
      {
        nom: 'Le Centre-ville et le Bas-Clamart',
        texte: 'Autour de la **place de l’Hôtel-de-Ville** et de l’église Saint-Pierre-Saint-Paul, le centre historique réunit maisons anciennes, immeubles et commerces. Caves anciennes, humides par remontée de nappe, et cours : nous traitons les sous-sols et rebouchons les soupiraux. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wca('place-hotel-de-ville.jpg', 'La place de l’Hôtel-de-Ville de Clamart le soir', 'La place de l’Hôtel-de-Ville, au cœur du Bas-Clamart.', 'Sinaloa', 'CC BY-SA 3.0', 'Mairie_de_Clamart_le_soir.JPG'),
      },
      {
        nom: 'La Gare et la voie ferrée',
        texte: 'De part et d’autre de la gare de Clamart, des quartiers de **pavillons** et de petits immeubles bordent les voies ferrées. Talus, jardins et réseaux forment des couloirs pour les rongeurs, qui gagnent les maisons voisines. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wca('gare-de-clamart.jpg', 'La gare de Clamart, ses quais et les pavillons alentour', 'La gare de Clamart : voies ferrées, talus et pavillons riverains.', 'Remontees', 'CC BY-SA 4.0', 'Gare_de_Clamart_vers_Paris.jpg'),
      },
      {
        nom: 'Le Jardin-Parisien et le tramway T10',
        texte: 'Sur l’ancien plateau des champs de petits pois, remplacés par des **cités** à partir des années 1950, le **Jardin-Parisien** est desservi par le tramway T10. Caves, vide-ordures et locaux à poubelles : le traitement se fait avec le **bailleur**, sur toutes les **parties communes**.',
        photo: wca('jardin-parisien-t10.jpg', 'La station Jardin-Parisien du tramway T10 à Clamart', 'La station Jardin-Parisien du tramway T10, dans le Haut-Clamart.', 'Chabe01', 'CC BY-SA 4.0', 'Station_Jardin_Parisien_Tramway_IdF_Ligne_10_-_Clamart_(FR92)_-_2023-06-28_-_1.jpg'),
      },
      {
        nom: 'Le Petit-Clamart et Percy',
        texte: 'Le **Petit-Clamart** et le quartier **Percy**, autour de l’hôpital, alignent des rues de **pavillons avec jardin**. Les rats creusent sous les abris et au pied des haies, puis entrent par le vide sanitaire ou le garage : nous traitons la colonie et fermons chaque accès.',
        photo: wca('avenue-du-petit-clamart.jpg', 'Rue bordée de pavillons dans le quartier du Petit-Clamart', 'Une rue du Petit-Clamart : pavillons, clôtures et jardins.', 'Chabe01', 'CC BY-SA 4.0', 'Avenue_Petit_Clamart_-_Clamart_(FR92)_-_2023-08-12_-_1.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Clamart (92140) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Pavillon : jardin, abri, vide sanitaire, garage. Résidence : caves, local à poubelles, gaines. Maison en lisière : combles et dépendances.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Clamart (92140) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rongeurs dans une maison en lisière du bois', x: 'À l’automne, souris et rats entrent par le garage, les combles ou le vide sanitaire. Nous repérons et bouchons chaque accès.' },
      { t: 'Des rats dans le jardin d’un pavillon', x: 'Terriers sous l’abri, au pied de la haie ou près du compost : nous traitons la colonie et fermons l’accès au vide sanitaire.' },
      { t: 'Des rats dans une cave humide', x: 'Les remontées de nappe gardent les sous-sols humides, ce qui plaît au surmulot : nous traitons la cave entière puis rebouchons les passages.' },
      { t: 'Des rats au vide-ordures d’une résidence', x: 'Le signe d’une colonie dans les parties communes : le bailleur organise le traitement de tout l’immeuble, nous rebouchons ensuite les passages.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Clamart',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. Dans les résidences sociales, les caves, vide-ordures et locaux à poubelles relèvent du **bailleur** ; en copropriété, du **syndic** ; un pavillon, de son propriétaire.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Meudon](/deratisation/meudon), [Issy-les-Moulineaux](/deratisation/issy-les-moulineaux), [Vanves](/deratisation/vanves), [Malakoff](/deratisation/malakoff), [Châtillon](/deratisation/chatillon) et [Fontenay-aux-Roses](/deratisation/fontenay-aux-roses). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Clamart ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon, résidence ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'J’habite près du bois de Clamart : pourquoi des rongeurs chez moi ?', a: 'Les bois abritent souris et rats, qui cherchent la chaleur des maisons à l’automne. Fermez composts et abris, rangez les graines et faites boucher les entrées : garage, combles, vide sanitaire.' },
    { q: 'Ma cave est humide : attire-t-elle les rats ?', a: 'Oui : le surmulot aime l’humidité, et Clamart connaît des remontées de nappe sur presque tout son territoire ([mode de vie du rat](/blog/rat-mode-de-vie)). Bouchez les soupiraux et faites contrôler les regards.' },
    { q: 'J’habite au Jardin-Parisien : qui paie la dératisation ?', a: 'Les parties communes (caves, vide-ordures, locaux à poubelles) relèvent du bailleur. Dans votre logement, le bailleur doit vous fournir un logement exempt de nuisibles (loi du 6 juillet 1989, article 6). Signalez-le par écrit.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Clamart ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [CLA_INSEE, CLA_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Gennevilliers (27/11/2026) ──
const GEN_WIKI: Source = { label: 'Wikipédia, Gennevilliers (presqu’île alluviale, carrières remblayées, port, zone industrielle, quartiers, logement, crue de 1910)', url: 'https://fr.wikipedia.org/wiki/Gennevilliers' }
const GEN_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92036, Gennevilliers', url: 'https://geo.api.gouv.fr/communes?code=92036&fields=nom,code,codesPostaux,population,surface' }
const wge = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/gennevilliers/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['gennevilliers'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Le premier port fluvial de France, une zone industrielle qui couvre les deux tiers de la ville, une presqu’île de sables et de galets inondée en 1910 et des grands ensembles : à Gennevilliers, les rats ont des quais, des entrepôts et des caves. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Gennevilliers (92230) : le premier port fluvial de France, dans une boucle de la Seine',
    paras: [
      'Gennevilliers compte **50 979 habitants** sur **11,6 km²**, dans un méandre de la **Seine**, entre 21 et 33 mètres d’altitude. La plaine de la presqu’île est **sablonneuse et plate** : le fleuve y a déposé galets, graviers et sables, longtemps exploités dans des **carrières** ensuite remblayées. Lors de la **crue de 1910**, la plaine et le Petit-Gennevilliers ont été inondés.',
      'Le **port de Gennevilliers** est le premier port d’Île-de-France et le premier port fluvial français : 51 hectares de plans d’eau, une zone industrielle de **220 hectares** avec environ **275 entreprises** et 8 000 emplois directs. La zone industrielle et le port occupent les **deux tiers** du territoire. Côté habitat, **88,6 %** des logements sont des appartements et la ville compte **57,7 %** de logements sociaux (2021). Pour une société de dératisation, ce sont des **entrepôts**, des **quais**, des **bennes** et des **parties communes** de cités à traiter, avec les entreprises et les bailleurs.',
      'Nous intervenons à Gennevilliers depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Gennevilliers](/punaises-de-lit/gennevilliers) et [fourmis à Gennevilliers](/fourmis/gennevilliers).',
    ],
  },
  chiffres: [
    { valeur: '50 979', texte: 'habitants (population légale Insee), code postal 92230.', source: GEN_INSEE },
    { valeur: '2/3', texte: 'du territoire occupés par la zone industrielle et le port, premier port fluvial de France.', source: GEN_WIKI },
    { valeur: '275', texte: 'entreprises environ dans la zone industrielle du port (220 hectares) : entrepôts, quais et bennes à surveiller.', source: GEN_WIKI },
    { valeur: '57,7 %', texte: 'de logements sociaux en 2021 : caves, vide-ordures et locaux à poubelles partagés.', source: GEN_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Gennevilliers : la ville quartier par quartier',
    intro: 'L’Insee découpe Gennevilliers en cinq grands quartiers : le **Luth**, le **Fossé de l’Aumône**, les **Agnettes**, les **Grésillons** et **Village-Chandon** ; à l’ouest s’étend le port. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le port et la zone industrielle',
        texte: 'Darses, quais, entrepôts, plateformes logistiques et industries : sur 220 hectares, nourriture, déchets et abris ne manquent pas. Pour les entreprises, nous proposons un **plan de lutte** avec postes numérotés, contrôles réguliers, registre et attestation pour vos audits. Voir [dératisation pour les professionnels](/professionnels).',
        photo: { src: '/departements/hauts-de-seine/port-de-gennevilliers.jpg', alt: 'Vue aérienne du port de Gennevilliers et de la Seine', legende: 'Le port de Gennevilliers et ses darses, dans la boucle de la Seine.', credit: 'Milliped', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Aerial_photograph_of_the_Port_de_Gennevilliers,_9_NOV_2018_-_1.jpg' },
      },
      {
        nom: 'La plaine inondable et le Petit-Gennevilliers',
        texte: 'Sur la presqu’île sablonneuse, au bord de la Seine, la plaine a été inondée en 1910. Sols d’alluvions et de remblais, berges et réseaux : le surmulot y circule et remonte vers les sous-sols. Nous contrôlons caves et regards après les fortes pluies et rebouchons les passages.',
        photo: wge('crue-1910-plaine.jpg', 'Carte postale de la plaine de Gennevilliers inondée en janvier 1910', 'La plaine de Gennevilliers inondée lors de la grande crue de janvier 1910.', 'Carte postale ancienne, scan Claude_villetaneuse', 'Domaine public', 'ND_82_-_GENNEVILLIERS_-_Grande_crue_de_la_Seine_(janvier_1910)_-_Inondation_de_la_plaine.JPG'),
      },
      {
        nom: 'Le Luth et les grands ensembles',
        texte: 'Au nord, le **Luth**, urbanisé dans les années 1950-1970, est le plus grand quartier prioritaire de la ville, en restructuration. Tours, caves, vide-ordures et locaux à poubelles : le traitement se fait avec le **bailleur**, sur toutes les **parties communes**, puis nous rebouchons les passages vers les logements.',
        photo: wge('cite-rouge-renovation.jpg', 'Tours d’habitat social en rénovation à Gennevilliers', 'La cité rouge en rénovation, en 2013.', 'Basile', 'CC BY-SA 4.0', 'D%C3%A9molition_partielle_de_la_cit%C3%A9_rouge_-_HLM_de_Gennevilliers.JPG'),
      },
      {
        nom: 'Le Village et la place Jean-Grandel',
        texte: 'Le **Vieux-Gennevilliers**, autour de l’église Sainte-Marie-Madeleine et de la place Jean-Grandel, réunit maisons anciennes, petits immeubles et commerces. Caves anciennes, cours et jardins : nous traitons les sous-sols et les terriers au pied des murs. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wge('eglise-du-village.jpg', 'L’église Sainte-Marie-Madeleine et la place du Village à Gennevilliers', 'L’église Sainte-Marie-Madeleine, au cœur du Vieux-Gennevilliers.', 'Thomon', 'CC BY-SA 4.0', 'Eglise_Sainte-Marie-Madeleine_de_Gennevilliers_Nord.jpg'),
      },
      {
        nom: 'Chandon-République, les Agnettes et les Grésillons',
        texte: 'Sur d’anciennes usines, l’**écoquartier Chandon-République** a accueilli des logements pour environ 3 000 habitants entre 2013 et 2016, près de bureaux et de rues de maisons. Parkings, locaux à poubelles et jardins : nous intervenons en copropriété et chez les particuliers. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wge('avenue-chandon.jpg', 'L’avenue Chandon, ses maisons et immeubles à Gennevilliers', 'L’avenue Chandon : maisons, petits immeubles et tours de bureaux au fond.', 'Chabe01', 'CC BY-SA 4.0', 'Avenue_Chandon_-_Gennevilliers_(FR92)_-_2024-04-06_-_1.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Gennevilliers (92230) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Entrepôt : quais, réserves, bennes, locaux techniques. Cité : vide-ordures, caves, local à poubelles. Maison : jardin, abri, vide sanitaire.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Gennevilliers (92230) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans un entrepôt ou une plateforme logistique', x: 'Palettes, cartons, denrées et quais de chargement : contrat de suivi avec postes extérieurs, pièges près des stocks, rapport après chaque visite pour vos audits.' },
      { t: 'Des rats au vide-ordures d’une cité', x: 'Le signe d’une colonie dans les parties communes : le bailleur organise le traitement de tout l’immeuble, nous rebouchons ensuite les passages.' },
      { t: 'Des rats dans une cave près de la Seine', x: 'Sur la presqu’île, sols sableux et réseaux mènent les rats des berges aux sous-sols, surtout après une crue : nous traitons la cave entière puis rebouchons.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, bailleur, entreprise : qui fait quoi à Gennevilliers',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. Dans les cités, les caves, vide-ordures et locaux à poubelles relèvent du **bailleur** ; en copropriété, du **syndic** ; un entrepôt ou une usine, de l’**entreprise** qui l’occupe ou de son propriétaire.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Asnières-sur-Seine](/deratisation/asnieres-sur-seine), [Colombes](/deratisation/colombes) et [Épinay-sur-Seine](/deratisation/epinay-sur-seine). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Gennevilliers ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Entrepôt, immeuble ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Proposez-vous un contrat de dératisation pour une entreprise du port ?', a: 'Oui : visites régulières, postes numérotés, plan de localisation, registre et rapport après chaque passage, utiles pour vos audits et vos assureurs. Voir [nos services aux professionnels](/professionnels).' },
    { q: 'J’habite au Luth : qui paie la dératisation ?', a: 'Les parties communes (caves, vide-ordures, locaux à poubelles) relèvent du bailleur. Dans votre logement, le bailleur doit vous fournir un logement exempt de nuisibles (loi du 6 juillet 1989, article 6). Signalez-le par écrit.' },
    { q: 'La Seine fait-elle venir les rats à Gennevilliers ?', a: 'Le surmulot vit près de l’eau et circule par les égouts et les réseaux d’eaux pluviales ([mode de vie du rat](/blog/rat-mode-de-vie)). Sur la presqu’île, inondée en 1910, les sous-sols proches des berges doivent être surveillés.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Gennevilliers ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [GEN_INSEE, GEN_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Suresnes (27/11/2026) ──
const SUR_WIKI: Source = { label: 'Wikipédia, Suresnes (Seine et écluse, mont Valérien, bas de Suresnes et plateaux, quartiers, cité-jardins, logement, crue de 1910)', url: 'https://fr.wikipedia.org/wiki/Suresnes' }
const SUR_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92073, Suresnes', url: 'https://geo.api.gouv.fr/communes?code=92073&fields=nom,code,codesPostaux,population,surface' }
const wsu = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/suresnes/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['suresnes'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Des quais et une écluse sur la Seine en bas, le mont Valérien en haut, une cité-jardins et ses jardins familiaux entre les deux : à Suresnes, les rats remontent des berges et les rongeurs descendent des coteaux. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Suresnes (92150) : de la Seine au mont Valérien',
    paras: [
      'Suresnes compte **48 956 habitants** sur **3,80 km²**, entièrement sur la **rive gauche de la Seine**, face au bois de Boulogne. La ville s’étage sur les pentes du **mont Valérien** : le **bas de Suresnes**, le long du fleuve, et les **plateaux**, en hauteur, séparés par les voies ferrées des coteaux. Comme les villes voisines, Suresnes a été touchée par la **crue de 1910**.',
      'Les logements sont à **85,4 % des appartements** et **13 %** des maisons. La ville est connue pour sa **cité-jardins**, construite dans l’entre-deux-guerres, avec ses jardins familiaux, et pour ses parcs en terrasses. Pour une société de dératisation, ce sont autant de **caves** et de **locaux à poubelles** de résidences que de **jardins**, de **composts** et de **talus** où les rats creusent.',
      'Nous intervenons à Suresnes depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Suresnes](/punaises-de-lit/suresnes) et [fourmis à Suresnes](/fourmis/suresnes).',
    ],
  },
  chiffres: [
    { valeur: '48 956', texte: 'habitants (population légale Insee), code postal 92150.', source: SUR_INSEE },
    { valeur: '85,4 %', texte: 'des logements sont des appartements et 13 % des maisons : caves, cours et jardins à surveiller.', source: SUR_WIKI },
    { valeur: '6 quartiers', texte: 'du bord de Seine au mont Valérien : Centre-ville, Écluse-Belvédère, République, Liberté, Mont-Valérien et Cité-jardins.', source: SUR_WIKI },
    { valeur: '1910', texte: 'crue de la Seine : Suresnes a été touchée comme les villes voisines situées le long du fleuve.', source: SUR_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Suresnes : la ville quartier par quartier',
    intro: 'Suresnes compte six quartiers : le **Centre-ville**, **Écluse-Belvédère**, **République**, **Liberté**, **Mont-Valérien** et la **Cité-jardins**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les quais de Seine et le bas de Suresnes',
        texte: 'Le long du **quai Gallieni** et des quais bas, la Seine, ses berges arborées et les immeubles du bas de la ville. Le surmulot vit au bord de l’eau et remonte par les réseaux jusqu’aux caves. Nous contrôlons sous-sols et regards, puis rebouchons les passages, en particulier après une montée des eaux.',
        photo: wsu('quai-bas-barrage.jpg', 'Le quai bas de Suresnes au bord de la Seine, avec le barrage au loin', 'Le quai bas de Suresnes, avec le barrage en arrière-plan.', 'Celette', 'CC BY-SA 4.0', 'Quais_de_Suresnes_51.jpg'),
      },
      {
        nom: 'Écluse-Belvédère',
        texte: 'Autour de l’**écluse de Suresnes** et du tramway, des immeubles, des bureaux et des berges aménagées. Quais, locaux techniques et parkings : nous intervenons en copropriété et chez les professionnels. Voir [dératisation pour les professionnels](/professionnels).',
        photo: wsu('ecluse-de-suresnes.jpg', 'L’écluse de Suresnes sur la Seine, avec les tours de La Défense au loin', 'L’écluse de Suresnes sur la Seine, avec La Défense à l’horizon.', 'Moonik', 'CC BY-SA 3.0', 'Suresnes_-_%C3%89cluse_de_Suresnes_001.JPG'),
      },
      {
        nom: 'La Cité-jardins et ses jardins familiaux',
        texte: 'La **cité-jardins** de Suresnes, avec ses immeubles de brique et ses **jardins familiaux**, est un ensemble d’habitat social. Potagers, cabanes et composts d’un côté, caves et locaux à poubelles de l’autre : le traitement se fait avec le **bailleur** pour les parties communes, et nous conseillons les jardiniers. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wsu('cite-jardins-jardins-familiaux.jpg', 'Jardins familiaux et immeubles de brique de la cité-jardins de Suresnes', 'Les jardins familiaux de la cité-jardins.', 'Remi Jouan', 'CC BY-SA 3.0', 'Suresnes_-_Jardins_familiaux_(2).JPG'),
      },
      {
        nom: 'Le Mont-Valérien et les coteaux',
        texte: 'Sur les pentes du **mont Valérien**, partagé avec Nanterre et Rueil-Malmaison, des pavillons, des résidences et des jardins en pente, le long des voies ferrées. Talus et jardins forment des couloirs pour les rongeurs, qui gagnent garages et vide sanitaires. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wsu('gare-mont-valerien.jpg', 'La gare de Suresnes-Mont-Valérien entre les talus boisés', 'La gare de Suresnes-Mont-Valérien, entre talus boisés et maisons.', 'Geralix', 'CC BY-SA 3.0', 'Gare_de_Suresnes-Mont-Val%C3%A9rien_02.jpg'),
      },
      {
        nom: 'Le Centre-ville, République et Liberté',
        texte: 'Autour de la mairie et des rues commerçantes, immeubles anciens, commerces, marchés et le **parc des Landes** et ses massifs fleuris. Caves, cours et locaux à poubelles : la dératisation se fait surtout en **copropriété** et chez les **commerçants**. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: wsu('parc-des-landes.jpg', 'Les massifs fleuris du parc des Landes à Suresnes', 'Le parc des Landes et ses massifs fleuris.', 'Celette', 'CC BY-SA 4.0', 'Massifs_floraux_Landes_Suresnes_2.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Suresnes (92150) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble : caves, local à poubelles, gaines. Pavillon des coteaux : jardin, abri, vide sanitaire. Bord de Seine : sous-sols et regards.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Suresnes (92150) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans un jardin familial ou un potager', x: 'Composts, cabanes et récoltes attirent les rongeurs : nous traitons les terriers, de préférence sans raticide près des cultures, et conseillons des bacs fermés.' },
      { t: 'Des rats dans la cave d’un immeuble', x: 'Nous traitons tout le sous-sol avec le syndic ou le bailleur, puis rebouchons les passages vers les logements.' },
      { t: 'Des rongeurs dans une maison des coteaux', x: 'Talus, voies ferrées et jardins en pente : les rongeurs entrent par le garage ou le vide sanitaire. Nous repérons et bouchons chaque accès.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Suresnes',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. Dans la cité-jardins et les résidences sociales, les caves et locaux à poubelles relèvent du **bailleur** ; en copropriété, du **syndic** ; un pavillon, de son propriétaire.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Puteaux](/deratisation/puteaux), [Nanterre](/deratisation/nanterre), [Rueil-Malmaison](/deratisation/rueil-malmaison), [La Défense](/deratisation/la-defense) et [Paris 16e](/deratisation/paris-16). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Suresnes ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon, immeuble ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'J’ai des rats dans mon jardin familial : que faire ?', a: 'Fermez les composts, ne laissez pas de récoltes au sol et faites traiter les terriers. Près des cultures, nous privilégions les pièges et le [piège Ekomille sans raticide](/services/deratisation-ecologique).' },
    { q: 'J’habite la cité-jardins : qui paie la dératisation ?', a: 'Les parties communes (caves, locaux à poubelles) relèvent du bailleur. Dans votre logement, le bailleur doit vous fournir un logement exempt de nuisibles (loi du 6 juillet 1989, article 6). Signalez-le par écrit.' },
    { q: 'La Seine fait-elle venir les rats à Suresnes ?', a: 'Le surmulot vit près de l’eau et circule par les égouts et les réseaux d’eaux pluviales ([mode de vie du rat](/blog/rat-mode-de-vie)). Les immeubles du bas de Suresnes doivent surveiller caves et regards.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Suresnes ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [SUR_INSEE, SUR_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Meudon (27/11/2026) ──
const MEU_WIKI: Source = { label: 'Wikipédia, Meudon (coteaux et forêt, Bas-Meudon, étangs, ru d’Arthelon devenu égout, carrières de craie, quartiers)', url: 'https://fr.wikipedia.org/wiki/Meudon' }
const MEU_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92048, Meudon', url: 'https://geo.api.gouv.fr/communes?code=92048&fields=nom,code,codesPostaux,population,surface' }
const wme = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/meudon/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['meudon'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'De la Seine à 28 mètres jusqu’à la forêt à 179 mètres, des étangs, un ancien ru devenu égout, des carrières de craie sous les coteaux et Meudon-la-Forêt sur le plateau : à Meudon, les rongeurs vivent en lisière comme dans les réseaux. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Meudon (92190) : des bords de Seine à la forêt, en passant par les coteaux',
    paras: [
      'Meudon compte **46 334 habitants** sur **9,94 km²**, avec deux codes postaux : **92190** pour Meudon et **92360** pour **Meudon-la-Forêt**. La ville occupe les **coteaux** du bord de Seine et les hauteurs voisines, avec de **fortes pentes** : l’altitude passe de **28 mètres** au niveau du fleuve à **179 mètres**. La **forêt de Meudon** occupe les hauteurs, la ville les pentes en contrebas.',
      'Le **Bas-Meudon**, aujourd’hui Meudon-sur-Seine, fait face à l’île Seguin et à l’île Saint-Germain. La ville compte de nombreux **étangs** (Meudon, Villebon, Trivaux, Chalais, la Garenne) et des sources ; le **ru d’Arthelon**, entièrement enterré, a été transformé en **égout** au début du XXe siècle. Sous les coteaux, d’anciennes **carrières de craie** témoignent de l’extraction du blanc de Meudon. Pour une société de dératisation, ce sont autant de **lisières**, de **jardins en pente** et de **réseaux** que de **caves de résidences**.',
      'Nous intervenons à Meudon et à Meudon-la-Forêt depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Meudon](/punaises-de-lit/meudon) et [fourmis à Meudon](/fourmis/meudon).',
    ],
  },
  chiffres: [
    { valeur: '46 334', texte: 'habitants (population légale Insee), codes postaux 92190 et 92360 (Meudon-la-Forêt).', source: MEU_INSEE },
    { valeur: '28 à 179 m', texte: 'd’altitude : des bords de Seine aux hauteurs de la forêt, avec de fortes pentes.', source: MEU_WIKI },
    { valeur: '5 étangs', texte: 'en forêt de Meudon et dans la ville : Meudon, Villebon, Trivaux, Chalais et la Garenne.', source: MEU_WIKI },
    { valeur: '1 campagne', texte: 'de lutte contre les rongeurs lancée chaque année par la Ville sur l’espace public ; les habitants sont tenus de participer à l’effort.', source: MEUDON_RSD92 },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Meudon : la ville quartier par quartier',
    intro: 'Meudon réunit plusieurs quartiers : le **Centre-Ville**, **Bellevue**, le **Val-Fleury**, le **Bas-Meudon** et **Meudon-la-Forêt**, sur le plateau. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le Bas-Meudon, au bord de la Seine',
        texte: 'Face à l’île Seguin, le **Bas-Meudon**, aujourd’hui Meudon-sur-Seine, longe le fleuve et la route départementale. Berges, réseaux et immeubles riverains : le surmulot vit au bord de l’eau et remonte vers les caves. Nous contrôlons sous-sols et regards, puis rebouchons les passages.',
        photo: wme('bas-meudon-tramway.jpg', 'L’ancienne gare du Bas-Meudon, devenue station du tramway à Meudon-sur-Seine', 'L’ancienne gare du Bas-Meudon, aujourd’hui station du tramway, au bord de la Seine.', 'Poudou99', 'CC BY-SA 3.0', 'Gare_du_Bas-Meudon_-_20130821_165724.jpg'),
      },
      {
        nom: 'Le Val-Fleury et le Centre-Ville',
        texte: 'Dans le vallon, sous lequel coule le **ru d’Arthelon** devenu égout, le Val-Fleury et le Centre réunissent immeubles anciens, commerces et maisons. Réseaux, caves et cours : nous traitons les sous-sols et rebouchons les soupiraux. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wme('gare-val-fleury.jpg', 'La gare de Meudon-Val-Fleury et sa façade en brique', 'La gare de Meudon-Val-Fleury, dans le vallon du ru d’Arthelon.', 'Geralix', 'CC BY-SA 3.0', 'Gare_de_Meudon_-_Val_Fleury_05.jpg'),
      },
      {
        nom: 'Bellevue et les coteaux',
        texte: 'Sur les **coteaux**, maisons, villas et jardins en terrasses dominent la Seine. Sous les pentes, d’anciennes **carrières de craie** ont été creusées pour le blanc de Meudon. Talus, murets et jardins : les rats creusent sous les abris et passent par les vide sanitaires. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wme('carrieres-de-craie.jpg', 'Visite des anciennes carrières de craie sous Meudon', 'Les anciennes carrières de craie de Meudon, ouvertes lors des Journées du patrimoine.', 'Myrabella', 'CC BY-SA 3.0', 'Carrieres_de_Meudon_Journees_Patrimoine_2010.jpg'),
      },
      {
        nom: 'La forêt de Meudon et ses étangs',
        texte: 'La **forêt de Meudon** et ses étangs, comme celui de Villebon, touchent des rues entières de maisons. À l’automne, souris et rats quittent les bois pour les garages, les combles et les vide sanitaires : nous repérons les entrées, posons le dispositif et bouchons chaque accès.',
        photo: wme('etang-de-villebon.jpg', 'L’étang de Villebon entouré d’arbres dans la forêt de Meudon', 'L’étang de Villebon, dans la forêt de Meudon.', 'Félix Potuit', 'Domaine public', 'EtangVillebon.jpg'),
      },
      {
        nom: 'Meudon-la-Forêt (92360)',
        texte: 'Sur le plateau, **Meudon-la-Forêt**, desservi par le tramway T6, réunit de grandes résidences des années 1960, des commerces et des parcs, en lisière de la forêt. Caves, parkings et locaux à poubelles : le traitement se fait avec le **syndic** ou le **bailleur**, sur toutes les **parties communes**.',
        photo: wme('meudon-la-foret-t6.jpg', 'La station Meudon-Forêt du tramway T6 à Meudon-la-Forêt', 'La station Meudon-Forêt du tramway T6, sur le plateau.', 'Chabe01', 'CC BY-SA 4.0', 'Station_Tramway_IdF_Ligne_6_Meudon_For%C3%AAt_-_Meudon_(FR92)_-_2021-01-03_-_6.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Meudon (92190) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Maison des coteaux ou en lisière : jardin, abri, vide sanitaire, combles. Résidence : caves, parking, local à poubelles. Bas-Meudon : sous-sols et regards.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Meudon (92190) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rongeurs dans une maison en lisière de forêt', x: 'À l’automne, souris et rats entrent par le garage, les combles ou le vide sanitaire. Nous repérons et bouchons chaque accès.' },
      { t: 'Des rats dans un jardin en terrasses', x: 'Murets, talus et composts : les rats creusent dans les pentes. Nous traitons la colonie et fermons l’accès à la maison.' },
      { t: 'Des rats dans la cave d’une résidence de Meudon-la-Forêt', x: 'Nous traitons tout le sous-sol avec le syndic ou le bailleur, puis rebouchons les passages vers les logements.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, mairie, syndic : qui fait quoi à Meudon',
    paras: [
      'La **Ville de Meudon** agit sur les espaces publics (espaces verts, réseaux, bâtiments publics), lance **chaque année une campagne** de lutte contre les rongeurs et coordonne des opérations dans certaines résidences sociales ; le **réseau d’assainissement** est traité par le territoire **Grand Paris Seine Ouest (GPSO)**. La Ville rappelle que les Meudonnais sont tenus de participer à l’effort de salubrité publique.',
      'Chez vous, c’est à vous ou à votre copropriété d’agir : dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement exempt de nuisibles ; en copropriété, les parties communes relèvent du **syndic**. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120).',
      'Nous intervenons aussi tout autour : [Issy-les-Moulineaux](/deratisation/issy-les-moulineaux), [Clamart](/deratisation/clamart) et [Boulogne-Billancourt](/deratisation/boulogne-billancourt). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Meudon ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison, résidence ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'La mairie de Meudon dératise-t-elle chez moi ?', a: 'Non : la Ville traite l’espace public et mène une campagne annuelle, et l’assainissement relève de GPSO. Chez vous, dans votre cave ou votre jardin, il faut faire appel à une entreprise de dératisation.' },
    { q: 'J’habite en lisière de la forêt de Meudon : pourquoi des rongeurs ?', a: 'Les bois abritent souris et rats, qui cherchent la chaleur des maisons à l’automne. Fermez composts et abris, rangez les graines et faites boucher les entrées : garage, combles, vide sanitaire.' },
    { q: 'Intervenez-vous à Meudon-la-Forêt (92360) ?', a: 'Oui, dans tout Meudon, y compris Meudon-la-Forêt : résidences, commerces et maisons, souvent le jour même.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Meudon ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [MEU_INSEE, MEUDON_RSD92, MEU_WIKI, LOI_89, SPF_LEPTO],
}

// ── Montrouge (27/11/2026) ──
const MTR_WIKI: Source = { label: 'Wikipédia, Montrouge (superficie, carrières de calcaire, logement, squares, histoire, route d’Orléans)', url: 'https://fr.wikipedia.org/wiki/Montrouge' }
const MTR_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92049, Montrouge', url: 'https://geo.api.gouv.fr/communes?code=92049&fields=nom,code,codesPostaux,population,surface' }
const wmt = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/montrouge/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['montrouge'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Plus de 22 000 habitants au km², 95 % d’appartements, une ville posée sur d’anciennes carrières de calcaire et seulement 5 % de squares : à Montrouge, les rats vivent dans les caves, les cours et les réseaux. Nous les traitons immeuble par immeuble.',
  societe: {
    titre: 'Société de dératisation à Montrouge (92120) : une ville très dense aux portes du 14e',
    paras: [
      'Montrouge compte **46 324 habitants** sur seulement **2,07 km²**, soit plus de **22 000 habitants au km²** : la ville a perdu au cours de son histoire les deux tiers de sa superficie, notamment au profit de Paris. Son relief est celui d’un **plateau**, entre 67 et 85 mètres d’altitude, et, comme Paris, elle repose sur d’anciennes **carrières de calcaire**.',
      'En 2018, **94,9 % des logements** étaient des appartements et seulement **3,3 %** des maisons. Les espaces verts tiennent dans dix-huit squares, environ **9 hectares**, soit près de **5 %** du territoire. Pour une société de dératisation, Montrouge est une ville de **caves**, de **cours**, de **locaux à poubelles** et de **commerces de bouche**, à traiter avec les **syndics**, souvent immeuble par immeuble.',
      'Nous intervenons à Montrouge depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Montrouge](/punaises-de-lit/montrouge) et [fourmis à Montrouge](/fourmis/montrouge).',
    ],
  },
  chiffres: [
    { valeur: '46 324', texte: 'habitants (population légale Insee), code postal 92120.', source: MTR_INSEE },
    { valeur: '≈ 22 400', texte: 'habitants au km² (46 324 habitants sur 2,07 km²) : l’une des villes les plus denses du département.', source: MTR_INSEE },
    { valeur: '94,9 %', texte: 'des logements sont des appartements (2018) : caves, cours et locaux à poubelles partagés.', source: MTR_WIKI },
    { valeur: '5 %', texte: 'du territoire en squares (18 squares, environ 9 hectares) : les rares espaces verts concentrent les terriers.', source: MTR_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Montrouge : la ville secteur par secteur',
    intro: 'Montrouge est une ville compacte, sans grandes coupures : un **centre** autour de la mairie, des rues commerçantes, l’ancienne **route d’Orléans** et des immeubles anciens posés sur les carrières. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'La place Émile-Cresp et le centre',
        texte: 'Autour de la **mairie**, de son beffroi et de l’église Saint-Jacques-le-Majeur : immeubles, commerces, marché et restaurants. Réserves, cuisines et locaux à poubelles attirent les rongeurs : nous intervenons chez les **commerçants** et en copropriété. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: wmt('place-emile-cresp.jpg', 'La place Émile-Cresp, la mairie et le beffroi de Montrouge', 'La place Émile-Cresp, avec la mairie, le beffroi et l’église.', 'Ibex73', 'CC BY-SA 4.0', 'Place_Emile_Cresp,_Montrouge.jpg'),
      },
      {
        nom: 'Les squares, rares espaces verts',
        texte: 'Le **square Renaudel**, le square de l’Hôtel-de-Ville ou le jardin Pablo-Picasso : dans une ville aussi dense, ces squares concentrent les terriers. Pelouses, massifs et poubelles de parc : les rats creusent en bordure et gagnent les immeubles riverains. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wmt('square-renaudel.jpg', 'La pelouse et les arbres du square Renaudel à Montrouge', 'Le square Renaudel et son kiosque à musique.', 'Ralf.treinen', 'CC BY-SA 3.0', 'Montrouge_square_renaudel.jpg'),
      },
      {
        nom: 'Le quartier du métro Mairie de Montrouge',
        texte: 'Le long de la ligne 4 et des rues commerçantes : immeubles anciens, cafés et commerces de bouche. Réseaux, gaines et caves communiquent d’un immeuble à l’autre : le mieux est un traitement coordonné entre syndics voisins.',
        photo: wmt('metro-mairie-de-montrouge.jpg', 'L’accès à la station de métro Mairie de Montrouge et un immeuble ancien', 'L’accès à la station Mairie de Montrouge et les immeubles anciens du centre.', 'Fmjwiki', 'CC BY-SA 3.0', 'M%C3%A9tro_Mairie_de_Montrouge_acc%C3%A8s_sud(1).JPG'),
      },
      {
        nom: 'L’avenue Aristide-Briand, ancienne route d’Orléans',
        texte: 'Grand axe vers Paris, l’ancienne **route d’Orléans** aligne immeubles, bureaux, commerces et restaurants. Parkings, réserves et locaux techniques : pour les professionnels, nous proposons un plan de lutte avec postes numérotés et attestation. Voir [dératisation pour les professionnels](/professionnels).',
        photo: wmt('route-d-orleans-ancienne.jpg', 'Carte postale ancienne de la route d’Orléans à Montrouge', 'La route d’Orléans, actuelle avenue Aristide-Briand, avant 1914.', 'Carte postale ancienne, scan Claude_Villetaneuse', 'Domaine public', 'Grand-Montrouge_-_Route_d%27Orl%C3%A9ans.JPG'),
      },
      {
        nom: 'Les immeubles anciens et les caves sur carrières',
        texte: 'Une grande partie de la ville date de la fin du XIXe et du début du XXe siècle : immeubles en pierre, caves profondes et soupiraux, sur un sous-sol de **carrières de calcaire**. Nous traitons les caves entières avec le **syndic**, posons des grilles et rebouchons les passages. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wmt('immeuble-avenue-verdier.jpg', 'Tympan sculpté d’un immeuble de 1897, avenue Verdier à Montrouge', 'Le tympan sculpté d’un immeuble de 1897, avenue Verdier.', 'Ralf.treinen', 'CC BY-SA 3.0', 'Montrouge_av_verdier_30_tymphan.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Montrouge (92120) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble : caves, cour, local à poubelles, gaines, soupiraux. Commerce : réserves et cuisine. Parking : niveaux et locaux techniques.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Montrouge (92120) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans la cave d’un immeuble ancien', x: 'Le cas le plus fréquent : nous traitons tout le sous-sol avec le syndic, puis rebouchons les passages vers les logements et les caves voisines.' },
      { t: 'Des rongeurs dans un restaurant ou un commerce', x: 'Postes numérotés, plan de localisation, passages hors service, registre et attestation pour vos contrôles d’hygiène.' },
      { t: 'Les rats de l’immeuble voisin', x: 'Dans une ville aussi dense, les caves communiquent : un traitement coordonné entre syndics évite que les rats passent d’un immeuble à l’autre.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Montrouge',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves, cours et locaux à poubelles relèvent du **syndic** ; un commerce, de son exploitant.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Malakoff](/deratisation/malakoff), [Bagneux](/deratisation/bagneux), [Châtillon](/deratisation/chatillon), [Arcueil](/deratisation/arcueil), [Gentilly](/deratisation/gentilly) et [Paris 14e](/deratisation/paris-14). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Montrouge ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Immeuble, cave ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Pourquoi tant de rats dans les caves de Montrouge ?', a: 'La ville est très dense, avec des immeubles anciens dont les caves communiquent, sur un sous-sol de carrières. Le surmulot y trouve abri, réseaux et nourriture ([mode de vie du rat](/blog/rat-mode-de-vie)).' },
    { q: 'J’habite en copropriété : qui paie la dératisation de la cave ?', a: 'Les caves, cours et locaux à poubelles sont des parties communes : c’est au syndic d’organiser et de financer le traitement. Prévenez-le par écrit, avec photos.' },
    { q: 'Les rats de l’immeuble voisin peuvent-ils venir chez moi ?', a: 'Oui : murs mitoyens, caves et réseaux communiquent. Le plus efficace est un traitement coordonné entre syndics voisins, avec rebouchage des passages.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Montrouge ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [MTR_INSEE, MTR_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Bagneux (27/11/2026) ──
const BAG_WIKI: Source = { label: 'Wikipédia, Bagneux (coulée verte, sous-sol de marnes et gypse, aqueducs, espaces verts, cimetière parisien, cités et quartiers prioritaires, logement)', url: 'https://fr.wikipedia.org/wiki/Bagneux_(Hauts-de-Seine)' }
const BAG_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92007, Bagneux', url: 'https://geo.api.gouv.fr/communes?code=92007&fields=nom,code,codesPostaux,population,surface' }
const wbg = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/bagneux/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['bagneux'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Une coulée verte, le grand cimetière parisien, une vingtaine de cités, un vieux bourg et des sentiers entre les pavillons : à Bagneux, les rats ont des talus, des caves et des locaux à poubelles. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Bagneux (92220) : une ville verte et populaire au sud de Montrouge',
    paras: [
      'Bagneux compte **44 572 habitants** sur **4,18 km²**, au sud-est des Hauts-de-Seine, à la limite du Val-de-Marne. La ville est traversée par la **coulée verte du Sud-Parisien** et compte **47 hectares** d’espaces verts publics, plus de **11 %** de son territoire, dont une grande partie dans le **cimetière parisien de Bagneux**. Son sous-sol mêle remblais, **marnes** et **gypse** ; les aqueducs de la **Vanne** et du **Loing** la traversent.',
      'En 2018, **90,1 % des logements** étaient des appartements et **9 %** des maisons. La ville compte une **vingtaine de cités** d’habitat social, dont trois quartiers prioritaires : la **cité des Musiciens** (Pierre-Plate), au nord, et les grands ensembles **Abbé-Grégoire-Mirabeau-Lincoln** et des **Tertres-Cuverons**, au sud. Pour une société de dératisation, ce sont des **caves**, des **vide-ordures** et des **locaux à poubelles** à traiter avec les bailleurs, et des **jardins** à surveiller près des talus.',
      'Nous intervenons à Bagneux depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Bagneux](/punaises-de-lit/bagneux) et [fourmis à Bagneux](/fourmis/bagneux).',
    ],
  },
  chiffres: [
    { valeur: '44 572', texte: 'habitants (population légale Insee), code postal 92220.', source: BAG_INSEE },
    { valeur: '11 %', texte: 'du territoire en espaces verts publics (47 hectares), coulée verte et cimetière parisien compris.', source: BAG_WIKI },
    { valeur: '≈ 20 cités', texte: 'd’habitat social, dont trois quartiers prioritaires : cité des Musiciens, Abbé-Grégoire et Tertres-Cuverons.', source: BAG_WIKI },
    { valeur: '90,1 %', texte: 'des logements sont des appartements (2018) : caves, vide-ordures et locaux à poubelles partagés.', source: BAG_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Bagneux : la ville quartier par quartier',
    intro: 'Bagneux s’étend du **vieux bourg** aux grands ensembles du nord et du sud, le long de la **coulée verte** et autour du **cimetière parisien**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'La coulée verte du Sud-Parisien',
        texte: 'Promenade plantée qui reprend une partie de l’ancien chemin de pèlerinage vers Saint-Jacques-de-Compostelle, la **coulée verte** traverse la ville : talus plantés, haies et pelouses longent les résidences. Les rats y creusent des terriers et gagnent les jardins et les caves voisines. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wbg('coulee-verte.jpg', 'La coulée verte du Sud-Parisien à Bagneux, avec ses talus plantés', 'La coulée verte du Sud-Parisien, entre talus plantés et résidences.', 'Chabe01', 'CC BY-SA 4.0', 'Coul%C3%A9e_Verte_Bagneux_Hauts_Seine_1.jpg'),
      },
      {
        nom: 'Le cimetière parisien et ses abords',
        texte: 'Le **cimetière parisien de Bagneux**, géré par la Ville de Paris, compte des centaines d’arbres remarquables et de longues allées. Autour, des rues de maisons et de petits immeubles : les rongeurs vivent dans les massifs et passent dans les jardins riverains.',
        photo: wbg('cimetiere-parisien.jpg', 'Une allée arborée du cimetière parisien de Bagneux', 'Une allée arborée du cimetière parisien de Bagneux.', 'Chabe01', 'CC BY-SA 4.0', 'Avenue_Bagneux_Cimeti%C3%A8re_Parisien_Bagneux_-_Bagneux_(FR92)_-_2024-08-29_-_1.jpg'),
      },
      {
        nom: 'Le vieux Bagneux',
        texte: 'Autour de l’église et de la **Maison Richelieu**, le centre ancien garde des maisons de bourg, des murs de pierre et des cours. Caves anciennes et soupiraux : nous traitons les sous-sols et rebouchons les passages. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wbg('maison-richelieu.jpg', 'La Maison Richelieu et la place pavée du vieux Bagneux', 'La Maison Richelieu, au cœur du vieux Bagneux.', 'Chabe01', 'CC BY-SA 4.0', 'Maison_Richelieu_-_Bagneux_(FR92)_-_2023-07-30_-_2_Maison_Richelieu_-_Bagneux_(FR92)_-_2023-07-30_-_5.jpg'),
      },
      {
        nom: 'Les grands ensembles, du nord au sud',
        texte: 'La **cité des Musiciens** (Pierre-Plate) au nord, l’**Abbé-Grégoire-Mirabeau-Lincoln** et les **Tertres-Cuverons** au sud, près du terminus de la ligne 4 : caves, vide-ordures et locaux à poubelles. Le traitement se fait avec le **bailleur**, sur toutes les **parties communes**, puis nous rebouchons les passages vers les logements.',
        photo: wbg('metro-lucie-aubrac.jpg', 'La station Bagneux-Lucie-Aubrac, terminus de la ligne 4', 'La station Bagneux-Lucie-Aubrac, terminus sud de la ligne 4.', 'Chabe01', 'CC BY-SA 4.0', 'Station_Bagneux_Lucie_Aubrac_M%C3%A9tro_Paris_Ligne_4_-_Bagneux_(FR92)_-_2025-10-18_-_1.jpg'),
      },
      {
        nom: 'Les sentiers et les quartiers de maisons',
        texte: 'Entre les résidences, des **sentiers** bordés de haies desservent des rues de pavillons avec jardin. Haies, abris et composts : les rats creusent au pied des clôtures et entrent par les garages ou les vide sanitaires. Nous traitons la colonie et fermons chaque accès.',
        photo: wbg('rue-des-blains.jpg', 'Un sentier piéton bordé de haies dans un quartier de maisons à Bagneux', 'Un sentier piéton bordé de haies, entre les maisons.', 'Chabe01', 'CC BY-SA 4.0', 'Rue_Blains_-_Bagneux_(FR92)_-_2023-07-30_-_7.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Bagneux (92220) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Cité : vide-ordures, caves, local à poubelles. Maison : jardin, abri, vide sanitaire. Bord de coulée verte : talus et clôtures.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Bagneux (92220) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats au vide-ordures d’une cité', x: 'Le signe d’une colonie dans les parties communes : le bailleur organise le traitement de tout l’immeuble, nous rebouchons ensuite les passages vers les logements.' },
      { t: 'Des rats dans un jardin près de la coulée verte', x: 'Talus et haies servent de couloir : nous traitons les terriers et fermons l’accès au vide sanitaire et au garage.' },
      { t: 'Des rats dans la cave d’une maison ancienne', x: 'Murs de pierre, soupiraux et caves voûtées : nous traitons le sous-sol et rebouchons les passages.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, bailleur, syndic : qui fait quoi à Bagneux',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. Dans les cités, les caves, vide-ordures et locaux à poubelles relèvent du **bailleur** ; en copropriété, du **syndic** ; une maison, de son propriétaire.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments ; le cimetière parisien relève de la Ville de Paris. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon). Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Montrouge](/deratisation/montrouge), [Châtillon](/deratisation/chatillon), [Fontenay-aux-Roses](/deratisation/fontenay-aux-roses), [Bourg-la-Reine](/deratisation/bourg-la-reine), [Arcueil](/deratisation/arcueil) et [Cachan](/deratisation/cachan). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Bagneux ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison, immeuble ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'J’habite une cité à Bagneux : qui paie la dératisation ?', a: 'Les parties communes (caves, vide-ordures, locaux à poubelles) relèvent du bailleur. Dans votre logement, le bailleur doit vous fournir un logement exempt de nuisibles (loi du 6 juillet 1989, article 6). Signalez-le par écrit.' },
    { q: 'La coulée verte attire-t-elle les rats vers les maisons ?', a: 'Les talus et les haies offrent des terriers et des couloirs aux rongeurs. Fermez composts et abris, rangez les graines et faites boucher les accès au vide sanitaire et au garage.' },
    { q: 'J’ai des rats dans mon jardin : que faire ?', a: 'Fermez le compost, rentrez croquettes et graines, puis faites traiter les terriers. Nous fermons aussi l’accès à la maison ([rat dans le compost](/blog/rat-compost)).' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Bagneux ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [BAG_INSEE, BAG_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Puteaux (27/11/2026) ──
const PUT_WIKI: Source = { label: 'Wikipédia, Puteaux (Bas et Haut de Puteaux, La Défense, île de Puteaux, logement, crue de 1910)', url: 'https://fr.wikipedia.org/wiki/Puteaux' }
const PUT_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92062, Puteaux', url: 'https://geo.api.gouv.fr/communes?code=92062&fields=nom,code,codesPostaux,population,surface' }
const wpu = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/puteaux/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['puteaux'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Les deux tiers de La Défense, toute l’île de Puteaux, un vieux bourg au bord de la Seine et un plateau d’anciennes usines devenu quartier de résidences : à Puteaux, les rats vivent sous la dalle, dans les caves et au bord de l’eau. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Puteaux (92800) : entre la Seine et La Défense',
    paras: [
      'Puteaux compte **44 002 habitants** sur **3,19 km²**, soit près de **13 800 habitants au km²**, sur la **rive gauche de la Seine**, face au bois de Boulogne et à Neuilly. La commune comprend toute l’**île de Puteaux** et environ les **deux tiers du quartier d’affaires de La Défense**. Comme les villes voisines, Puteaux a été inondée lors de la **crue de 1910**.',
      'La ville se partage entre le **Bas de Puteaux**, entre la voie ferrée et la Seine, le plus anciennement urbanisé, et le **Haut de Puteaux**, un plateau d’anciennes usines remplacées par des cités de brique des années 1950, des résidences et des copropriétés. Les logements sont à **96 % des appartements**. Pour une société de dératisation, ce sont des **caves**, des **parkings**, des **locaux à poubelles**, des **restaurants** et, côté Défense, des **sous-sols de bureaux**.',
      'Nous intervenons à Puteaux depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Puteaux](/punaises-de-lit/puteaux) et [fourmis à Puteaux](/fourmis/puteaux). Pour le quartier d’affaires : [dératisation à La Défense](/deratisation/la-defense).',
    ],
  },
  chiffres: [
    { valeur: '44 002', texte: 'habitants (population légale Insee), code postal 92800.', source: PUT_INSEE },
    { valeur: '2/3', texte: 'du quartier d’affaires de La Défense se trouvent sur le territoire de Puteaux.', source: PUT_WIKI },
    { valeur: '96 %', texte: 'des logements sont des appartements : caves, parkings et locaux à poubelles partagés.', source: PUT_WIKI },
    { valeur: '1910', texte: 'crue de la Seine : Puteaux a été inondée comme les villes voisines situées le long du fleuve.', source: PUT_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Puteaux : la ville quartier par quartier',
    intro: 'L’Insee découpe Puteaux en quatre grands quartiers : **Défense**, **Bergères**, **Mairie** et **Centre**. On distingue surtout le **Bas de Puteaux**, le **Haut de Puteaux**, **La Défense** et l’**île de Puteaux**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'L’île de Puteaux et les bords de Seine',
        texte: 'L’**île de Puteaux**, traversée par le pont de Puteaux, est accolée depuis 1935 à l’île du Pont, côté Neuilly. Berges, équipements sportifs et quais : le surmulot vit au bord de l’eau et remonte par les réseaux jusqu’aux caves du Bas de Puteaux. Nous contrôlons sous-sols et regards, puis rebouchons les passages.',
        photo: wpu('ile-de-puteaux.jpg', 'Les berges de l’île de Puteaux et la Seine, avec les tours de La Défense', 'Les berges de l’île de Puteaux et la Seine.', 'Polymagou', 'CC BY-SA 4.0', '%C3%8Ele_de_Puteaux_4.jpg'),
      },
      {
        nom: 'Le Vieux Puteaux et le Bas de Puteaux',
        texte: 'Autour de la vieille église, du théâtre et de l’hôtel de ville de 1934 : immeubles anciens, dont certains ont été rénovés, rues commerçantes et le boulevard Richard-Wallace. Caves anciennes, cours et commerces de bouche : nous traitons les sous-sols avec le **syndic** et intervenons chez les **commerçants**.',
        photo: wpu('vieux-puteaux-theatre.jpg', 'La façade du théâtre dans le Bas de Puteaux', 'Le théâtre, dans le Bas de Puteaux.', 'Chabe01', 'CC BY-SA 4.0', 'Th%C3%A9%C3%A2tre_-_Puteaux_(FR92)_-_2023-09-16_-_1.jpg'),
      },
      {
        nom: 'La gare et la voie ferrée',
        texte: 'La voie ferrée sépare le Bas du Haut de Puteaux. Talus, quais et réseaux forment des couloirs pour les rongeurs, qui gagnent les immeubles et jardins riverains. Nous contrôlons les caves et les espaces verts proches des voies.',
        photo: wpu('gare-de-puteaux.jpg', 'Les quais de la gare de Puteaux et un train', 'La gare de Puteaux, entre le Bas et le Haut de Puteaux.', 'Chabe01', 'CC BY-SA 4.0', 'Gare_Puteaux_-_Puteaux_(FR92)_-_2024-06-23_-_1.jpg'),
      },
      {
        nom: 'Le Haut de Puteaux et ses cités',
        texte: 'Sur le plateau, d’anciennes usines ont laissé place à des **cités de brique** des années 1950, comme la cité-jardin, à des résidences des années 1960-1970 et à des copropriétés récentes. Caves, vide-ordures et locaux à poubelles : le traitement se fait avec le **bailleur** ou le **syndic**, sur toutes les parties communes.',
        photo: wpu('haut-de-puteaux-cites.jpg', 'Les immeubles de brique des cités du Haut de Puteaux', 'Les cités de brique du Haut de Puteaux.', 'Copyleft', 'CC BY-SA 3.0', 'Cite-jardin_Puteaux.jpg'),
      },
      {
        nom: 'La Défense, côté Puteaux',
        texte: 'Environ deux tiers du quartier d’affaires se trouvent à Puteaux : tours, restaurants, parkings et livraisons sous la dalle. Pour les entreprises, nous proposons un **plan de lutte** avec postes numérotés et attestation. Toute notre méthode pour le quartier : [dératisation à La Défense](/deratisation/la-defense).',
        photo: wpu('cours-michelet-la-defense.jpg', 'Le cours Michelet et des immeubles de bureaux à La Défense, côté Puteaux', 'Le cours Michelet, à La Défense, côté Puteaux.', 'Chabe01', 'CC BY-SA 4.0', 'Cours_Michelet_-_Puteaux_(FR92)_-_2023-09-16_-_1.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Puteaux (92800) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble : caves, parking, local à poubelles, gaines. Bureaux ou restaurant : réserves, cuisine, quais de livraison. Bord de Seine : sous-sols et regards.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Puteaux (92800) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rongeurs dans un restaurant ou des bureaux', x: 'Côté Défense comme dans le centre : plan de lutte, postes numérotés, passages hors service, registre et attestation pour vos contrôles d’hygiène.' },
      { t: 'Des rats dans un parking souterrain', x: 'Les parkings communiquent avec les réseaux : postes numérotés sur tout le sous-sol, avec le syndic ou le gestionnaire.' },
      { t: 'Des rats dans la cave d’un immeuble du Bas de Puteaux', x: 'Près de la Seine, caves anciennes et réseaux offrent abri et passages : nous traitons le sous-sol entier puis rebouchons les accès.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, gestionnaire : qui fait quoi à Puteaux',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves, parkings et locaux à poubelles relèvent du **syndic** ; dans une tour de bureaux, du **gestionnaire** ; un restaurant, de son exploitant.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [La Défense](/deratisation/la-defense), [Courbevoie](/deratisation/courbevoie), [Neuilly-sur-Seine](/deratisation/neuilly-sur-seine), [Suresnes](/deratisation/suresnes) et [Nanterre](/deratisation/nanterre). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Puteaux ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Immeuble, parking, bureaux ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Intervenez-vous dans les bureaux de La Défense côté Puteaux ?', a: 'Oui : plan de lutte, postes numérotés, passages hors des heures de service, registre et attestation. Voir notre page [dératisation à La Défense](/deratisation/la-defense).' },
    { q: 'Des rats dans le parking de ma résidence : qui paie ?', a: 'Le parking est une partie commune : c’est au syndic d’organiser et de financer le traitement. Si vous êtes locataire, le bailleur doit vous fournir un logement exempt de nuisibles (loi du 6 juillet 1989, article 6).' },
    { q: 'La Seine fait-elle venir les rats à Puteaux ?', a: 'Le surmulot vit près de l’eau et circule par les égouts et les réseaux d’eaux pluviales ([mode de vie du rat](/blog/rat-mode-de-vie)). Les immeubles du Bas de Puteaux doivent surveiller caves et regards.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Puteaux ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [PUT_INSEE, PUT_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Châtillon (27/11/2026) ──
const CHA_WIKI: Source = { label: 'Wikipédia, Châtillon (Hauts-de-Seine) : coulée verte, carrière Auboin, parcs, ateliers SNCF et RATP, tramway T6', url: 'https://fr.wikipedia.org/wiki/Ch%C3%A2tillon_(Hauts-de-Seine)' }
const CHA_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92020, Châtillon', url: 'https://geo.api.gouv.fr/communes?code=92020&fields=nom,code,codesPostaux,population,surface' }
const wch = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/chatillon/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['chatillon'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'La coulée verte, d’anciennes carrières de pierre, des parcs boisés, des ateliers ferroviaires et des quartiers résidentiels serrés : à Châtillon, les rats trouvent des talus, des caves et des réseaux. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Châtillon (92320) : une ville dense entre coulée verte et anciennes carrières',
    paras: [
      'Châtillon compte **36 705 habitants** sur **2,92 km²**, soit près de **12 600 habitants au km²**, entre Montrouge, Bagneux, Clamart, Malakoff et Fontenay-aux-Roses. La ville est traversée par la **coulée verte du Sud-Parisien**, qui la relie à Malakoff et à Bagneux, et par l’axe du **tramway T6**. Son sous-sol garde la trace d’anciennes **carrières de pierre**, dont il reste le treuil de la carrière Auboin.',
      'Châtillon accueille aussi les **ateliers de Châtillon**, dépôts d’entretien de la SNCF et de la RATP, de grands campus d’entreprises et le terminus de la ligne 13. Parcs boisés, talus, voies ferrées, caves d’immeubles et locaux à poubelles : pour une société de dératisation, il y a autant de **couloirs verts** que de **sous-sols** à surveiller.',
      'Nous intervenons à Châtillon depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Châtillon](/punaises-de-lit/chatillon) et [fourmis à Châtillon](/fourmis/chatillon).',
    ],
  },
  chiffres: [
    { valeur: '36 705', texte: 'habitants (population légale Insee), code postal 92320.', source: CHA_INSEE },
    { valeur: '≈ 12 600', texte: 'habitants au km² (36 705 habitants sur 2,92 km²) : immeubles, caves et locaux à poubelles partagés.', source: CHA_INSEE },
    { valeur: '1 coulée verte', texte: 'traverse la ville, vers Malakoff au nord et Bagneux au sud-est : un couloir de talus et de haies.', source: CHA_WIKI },
    { valeur: '886', texte: 'cas de leptospirose signalés en France en 2024, une maladie transmise surtout par l’urine des rats ; 74 % des malades ont été hospitalisés.', source: SPF_LEPTO },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Châtillon : la ville secteur par secteur',
    intro: 'L’Insee découpe Châtillon en onze petits secteurs, de **République** aux **Sablons**, en passant par **Guynemer**, le **Stade** ou le **Parc**. Voici ce que chaque type de secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'La coulée verte du Sud-Parisien',
        texte: 'Étroite et très fréquentée, la **coulée verte** traverse la ville entre les résidences : talus plantés, haies et pelouses. Les rats y creusent et gagnent les jardins et les caves voisines. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wch('coulee-verte.jpg', 'La coulée verte bordée de haies et d’immeubles à Châtillon', 'La coulée verte du Sud-Parisien, entre haies et résidences.', 'VVVCFFrance', 'CC BY-SA 4.0', '40_Ch%C3%A2tillon_Coul%C3%A9e_verte.jpg'),
      },
      {
        nom: 'Le centre et la mairie',
        texte: 'Autour de la mairie et de l’église Saint-Philippe-et-Saint-Jacques : immeubles anciens, commerces et restaurants. Caves, cours et locaux à poubelles : la dératisation se fait surtout en **copropriété** et chez les **commerçants**. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: wch('mairie.jpg', 'La façade de la mairie de Châtillon fleurie', 'La mairie de Châtillon, au cœur du centre.', 'Chabe01', 'CC BY-SA 4.0', 'Mairie_-_Ch%C3%A2tillon_(FR92)_-_2023-08-15_-_1.jpg'),
      },
      {
        nom: 'Le parc des Sarments et les espaces boisés',
        texte: 'Le **parc des Sarments** et les jardins boisés offrent sous-bois, feuilles mortes et talus : un abri pour les rongeurs, qui se rapprochent des maisons et des résidences à l’automne. Nous traitons les terriers en bordure et fermons les accès aux bâtiments.',
        photo: wch('parc-des-sarments.jpg', 'Une allée sous les arbres dans le parc des Sarments à Châtillon', 'Une allée boisée du parc des Sarments.', 'Chabe01', 'CC BY-SA 4.0', 'Parc_Sarments_-_Ch%C3%A2tillon_(FR92)_-_2023-08-15_-_1.jpg'),
      },
      {
        nom: 'La Folie Desmares et les quartiers résidentiels',
        texte: 'Autour de la **Folie Desmares**, demeure ancienne classée, des rues de maisons et de petits immeubles avec jardin. Haies, abris et vide sanitaires : les rats creusent au pied des clôtures et entrent par les garages. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wch('folie-desmares.jpg', 'La façade de la Folie Desmares à Châtillon', 'La Folie Desmares, demeure ancienne au cœur d’un quartier résidentiel.', 'Chabe01', 'CC BY-SA 4.0', 'Folie_Desmares_-_Ch%C3%A2tillon_(FR92)_-_2023-08-15_-_3.jpg'),
      },
      {
        nom: 'Les anciennes carrières, les ateliers et le T6',
        texte: 'Sous la ville, d’anciennes **carrières de pierre** ; en surface, les **ateliers SNCF et RATP**, les campus d’entreprises et le tramway T6. Voies, talus, locaux techniques et restaurants d’entreprise : pour les professionnels, nous proposons un **plan de lutte** avec attestation. Voir [dératisation pour les professionnels](/professionnels).',
        photo: { src: '/departements/hauts-de-seine/carriere-chatillon.jpg', alt: 'Le treuil de l’ancienne carrière Auboin à Châtillon', legende: 'Le treuil de l’ancienne carrière Auboin, vestige des carrières de pierre.', credit: 'Myrabella', licence: 'CC BY-SA 3.0', page: W + 'Chatillon_treuil_carriere_Auboin.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Châtillon (92320) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble : caves, local à poubelles, gaines. Maison : jardin, abri, vide sanitaire. Bord de coulée verte : talus et clôtures.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Châtillon (92320) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans un jardin près de la coulée verte', x: 'Talus et haies servent de couloir : nous traitons les terriers et fermons l’accès au vide sanitaire et au garage.' },
      { t: 'Des rats dans la cave d’un immeuble', x: 'Nous traitons tout le sous-sol avec le syndic ou le bailleur, puis rebouchons les passages vers les logements.' },
      { t: 'Des rongeurs dans un restaurant d’entreprise', x: 'Campus et bureaux : plan de lutte, postes numérotés, passages hors service, registre et attestation.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Châtillon',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves et locaux à poubelles relèvent du **syndic** ; dans les résidences sociales, du **bailleur** ; une maison, de son propriétaire.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Montrouge](/deratisation/montrouge), [Bagneux](/deratisation/bagneux), [Clamart](/deratisation/clamart), [Malakoff](/deratisation/malakoff) et [Fontenay-aux-Roses](/deratisation/fontenay-aux-roses). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Châtillon ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison, immeuble ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'La coulée verte attire-t-elle les rats vers les immeubles ?', a: 'Les talus et les haies offrent des terriers et des couloirs aux rongeurs. Faites boucher les soupiraux et les accès aux caves, et fermez composts et poubelles.' },
    { q: 'J’habite en copropriété : qui paie la dératisation de la cave ?', a: 'Les caves et locaux à poubelles sont des parties communes : c’est au syndic d’organiser et de financer le traitement. Prévenez-le par écrit, avec photos.' },
    { q: 'J’ai des rats dans mon jardin : que faire ?', a: 'Fermez le compost, rentrez croquettes et graines, puis faites traiter les terriers. Nous fermons aussi l’accès à la maison ([rat dans le compost](/blog/rat-compost)).' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Châtillon ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [CHA_INSEE, CHA_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Châtenay-Malabry (27/11/2026) ──
const CHM_WIKI: Source = { label: 'Wikipédia, Châtenay-Malabry (plateau et vallons, ru d’Aulnay et ru de Châtenay, ville-parc, cité-jardin de la Butte-Rouge, logement)', url: 'https://fr.wikipedia.org/wiki/Ch%C3%A2tenay-Malabry' }
const CHM_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92019, Châtenay-Malabry', url: 'https://geo.api.gouv.fr/communes?code=92019&fields=nom,code,codesPostaux,population,surface' }
const wcm = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/chatenay-malabry/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['chatenay-malabry'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Une ville-parc dont plus de la moitié est faite d’espaces verts, la forêt de Verrières, la Vallée-aux-Loups, deux ruisseaux dont un souterrain et la grande cité-jardin de la Butte-Rouge : à Châtenay-Malabry, les rongeurs vivent en lisière comme dans les caves. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Châtenay-Malabry (92290) : une ville-parc entre forêt et vallons',
    paras: [
      'Châtenay-Malabry compte **35 825 habitants** sur **6,37 km²**, à 10 kilomètres au sud de Paris, près du parc de Sceaux et en bordure de l’Essonne. Plus de la **moitié du territoire** est faite d’**espaces verts et de parcs**. Le relief passe d’un **plateau** à l’ouest, côté forêt de Verrières, à deux **vallons** : au nord, le **ru d’Aulnay** coule en partie à l’air libre dans le parc de la Vallée-aux-Loups ; au sud, le **ru de Châtenay** est entièrement souterrain.',
      'En 2021, **88,7 % des logements** étaient des appartements et **10,5 %** des maisons. La ville compte la grande **cité-jardin de la Butte-Rouge**, construite des années 1930 aux années 1960 avec jusqu’à 4 000 logements, aujourd’hui quartier prioritaire de près de 4 300 habitants. Pour une société de dératisation, ce sont des **caves** et des **locaux à poubelles** de résidences, et des **jardins en lisière** de parcs et de bois.',
      'Nous intervenons à Châtenay-Malabry depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Châtenay-Malabry](/punaises-de-lit/chatenay-malabry) et [fourmis à Châtenay-Malabry](/fourmis/chatenay-malabry).',
    ],
  },
  chiffres: [
    { valeur: '35 825', texte: 'habitants (population légale Insee), code postal 92290.', source: CHM_INSEE },
    { valeur: '> 50 %', texte: 'du territoire en espaces verts et parcs : des lisières partout, où les rongeurs creusent leurs terriers.', source: CHM_WIKI },
    { valeur: '4 300', texte: 'habitants environ dans la cité-jardin de la Butte-Rouge, quartier prioritaire.', source: CHM_WIKI },
    { valeur: '88,7 %', texte: 'des logements sont des appartements (2021) : caves et locaux à poubelles partagés.', source: CHM_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Châtenay-Malabry : la ville quartier par quartier',
    intro: 'Châtenay-Malabry s’étend du **plateau** et de la **forêt de Verrières** jusqu’au **vieux Châtenay**, sur la crête entre deux vallons, avec la **Butte-Rouge**, la **Vallée-aux-Loups** et le **Petit-Châtenay**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'La cité-jardin de la Butte-Rouge',
        texte: 'Grand ensemble construit entre les années 1930 et 1960, la **Butte-Rouge** mêle immeubles, pelouses et arbres. Caves, vide-ordures et locaux à poubelles : le traitement se fait avec le **bailleur**, sur toutes les **parties communes**, puis nous rebouchons les passages vers les logements.',
        photo: wcm('cite-jardin-butte-rouge.jpg', 'Vue aérienne de la cité-jardin de la Butte-Rouge à Châtenay-Malabry', 'La cité-jardin de la Butte-Rouge, entre immeubles et verdure.', 'Kieffer92', 'CC BY-SA 4.0', 'BUTTE-ROUGE-1024x683.jpg'),
      },
      {
        nom: 'La Vallée-aux-Loups et le ru d’Aulnay',
        texte: 'Dans le vallon nord, le **ru d’Aulnay** traverse à l’air libre le parc de la **Vallée-aux-Loups**, autour de la maison de Chateaubriand, et l’arboretum. Eau, prairies et bois : les rongeurs y trouvent abri et gagnent les maisons voisines. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wcm('vallee-aux-loups-chateaubriand.jpg', 'La maison de Chateaubriand et son parc dans la Vallée-aux-Loups', 'La maison de Chateaubriand, dans le parc de la Vallée-aux-Loups.', 'besopha', 'CC BY-SA 2.0', 'La_maison_de_Chateaubriand.jpg'),
      },
      {
        nom: 'L’arboretum et la lisière des bois',
        texte: 'L’**arboretum**, les parcs et, à l’ouest, la **forêt de Verrières** touchent des rues entières de résidences et de maisons. À l’automne, souris et rats quittent les bois pour les garages, les combles et les vide sanitaires : nous repérons les entrées et bouchons chaque accès.',
        photo: wcm('arboretum.jpg', 'Un grand cèdre aux branches tortueuses dans l’arboretum de Châtenay-Malabry', 'Un cèdre de l’arboretum.', 'Parisette', 'CC BY-SA 3.0', 'C%C3%A8dre_arboretum.JPG'),
      },
      {
        nom: 'Le vieux Châtenay',
        texte: 'Sur la crête entre les deux vallons, le centre ancien garde son **lavoir**, des maisons anciennes et des résidences récentes. Sous le vallon sud, le **ru de Châtenay** coule entièrement sous terre. Caves, cours et réseaux : nous traitons les sous-sols et rebouchons les passages. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wcm('lavoir-vieux-chatenay.jpg', 'Le lavoir couvert du vieux Châtenay entouré de résidences', 'Le lavoir du vieux Châtenay.', 'VVVCFFrance', 'CC BY-SA 4.0', 'Lavoir_de_Ch%C3%A2tenay.jpg'),
      },
      {
        nom: 'Le Petit-Châtenay et les quartiers résidentiels',
        texte: 'Le long de l’avenue de la Division-Leclerc et dans le **Petit-Châtenay** : résidences, maisons et commerces. Locaux à poubelles, parkings et jardins : la dératisation se fait en **copropriété** et chez les particuliers.',
        photo: wcm('petit-chatenay.jpg', 'Résidences et toits de maisons dans le quartier du Petit-Châtenay', 'Le quartier du Petit-Châtenay : résidences et maisons.', 'Kieffer92', 'CC BY-SA 4.0', 'Villa_Angela.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Châtenay-Malabry (92290) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Résidence : caves, local à poubelles, gaines. Maison en lisière : jardin, abri, vide sanitaire, combles.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Châtenay-Malabry (92290) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats au vide-ordures d’une résidence', x: 'Le signe d’une colonie dans les parties communes : le bailleur organise le traitement de tout l’immeuble, nous rebouchons ensuite les passages.' },
      { t: 'Des rongeurs dans une maison en lisière de bois', x: 'À l’automne, souris et rats entrent par le garage, les combles ou le vide sanitaire. Nous repérons et bouchons chaque accès.' },
      { t: 'Des rats dans un jardin près d’un parc', x: 'Terriers sous l’abri, au pied de la haie ou près du compost : nous traitons la colonie et fermons l’accès à la maison.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, bailleur, syndic : qui fait quoi à Châtenay-Malabry',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. À la Butte-Rouge et dans les résidences sociales, les caves et locaux à poubelles relèvent du **bailleur** ; en copropriété, du **syndic** ; une maison, de son propriétaire.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon). Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Sceaux](/deratisation/sceaux), [Antony](/deratisation/antony) et [Fontenay-aux-Roses](/deratisation/fontenay-aux-roses). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Châtenay-Malabry ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison, résidence ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'J’habite la Butte-Rouge : qui paie la dératisation ?', a: 'Les parties communes (caves, vide-ordures, locaux à poubelles) relèvent du bailleur. Dans votre logement, le bailleur doit vous fournir un logement exempt de nuisibles (loi du 6 juillet 1989, article 6). Signalez-le par écrit.' },
    { q: 'J’habite près d’un parc ou de la forêt : pourquoi des rongeurs chez moi ?', a: 'Les bois et les parcs abritent souris et rats, qui cherchent la chaleur des maisons à l’automne. Fermez composts et abris, rangez les graines et faites boucher les entrées.' },
    { q: 'J’ai des rats dans mon jardin : que faire ?', a: 'Fermez le compost, rentrez croquettes et graines, puis faites traiter les terriers. Nous fermons aussi l’accès à la maison ([rat dans le compost](/blog/rat-compost)).' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Châtenay-Malabry ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [CHM_INSEE, CHM_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Malakoff (27/11/2026) ──
const MAL_WIKI: Source = { label: 'Wikipédia, Malakoff (Hauts-de-Seine) : relief, carrières, ancienne ville industrielle, îlots, logement, coulée verte', url: 'https://fr.wikipedia.org/wiki/Malakoff_(Hauts-de-Seine)' }
const MAL_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92046, Malakoff', url: 'https://geo.api.gouv.fr/communes?code=92046&fields=nom,code,codesPostaux,population,surface' }
const wml = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/malakoff/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['malakoff'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Une ancienne ville d’usines et de carrières aux portes du 14e, des immeubles de toutes les époques, des impasses, une coulée verte le long de la ligne TGV : à Malakoff, les rats trouvent caves, cours et talus. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Malakoff (92240) : une ancienne ville industrielle aux portes de Paris',
    paras: [
      'Malakoff compte **30 557 habitants** sur **2,07 km²**, soit près de **14 800 habitants au km²**, entre le 14e arrondissement, Vanves, Montrouge, Châtillon et Clamart. Le sol est presque plat, de **64 mètres** à la limite de Paris à **95 mètres** près du fort de Vanves. Au début du XIXe siècle, les **carrières** du territoire ont fourni la pierre de Paris, avant que la ville ne se développe autour de petites usines.',
      'Malakoff garde la trace de ce passé **industriel** : constructions en brique, anciens ateliers, maisons du XIXe siècle à côté d’immeubles des années 1970 à 2000. En 2018, **83,9 %** des logements étaient des appartements et **14 %** des maisons. La **coulée verte du Sud-Parisien**, qui longe la ligne TGV Atlantique, traverse la ville. Pour une société de dératisation, ce sont des **caves**, des **cours**, des **impasses** et des **talus** à surveiller.',
      'Nous intervenons à Malakoff depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Malakoff](/punaises-de-lit/malakoff) et [fourmis à Malakoff](/fourmis/malakoff).',
    ],
  },
  chiffres: [
    { valeur: '30 557', texte: 'habitants (population légale Insee), code postal 92240.', source: MAL_INSEE },
    { valeur: '≈ 14 800', texte: 'habitants au km² (30 557 habitants sur 2,07 km²), aux portes du 14e arrondissement.', source: MAL_INSEE },
    { valeur: '14 %', texte: 'des logements sont des maisons individuelles et 83,9 % des appartements (2018).', source: MAL_WIKI },
    { valeur: '64 à 95 m', texte: 'd’altitude : un sol presque plat, de la limite de Paris jusqu’au fort de Vanves.', source: MAL_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Malakoff : la ville secteur par secteur',
    intro: 'L’Insee découpe Malakoff en onze secteurs, du **Nord** et du **Petit-Vanves** au **Fort**, en passant par le **Centre**, les **Pierres-Plates** ou les **Nouzeaux**. Les abords de Paris sont faits de petits immeubles, le reste de la ville est surtout résidentiel. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'La coulée verte et la ligne TGV',
        texte: 'La **coulée verte**, qui relie Paris à Massy, longe la ligne TGV Atlantique : talus plantés, haies et squares, comme le square du Douanier-Rousseau. Les rats y creusent et gagnent les jardins et caves des résidences voisines. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wml('coulee-verte.jpg', 'L’entrée de la coulée verte au square du Douanier-Rousseau à Malakoff', 'L’entrée de la coulée verte, au square du Douanier-Rousseau.', 'VVVCFFrance', 'CC BY-SA 4.0', '30_entr%C3%A9e_de_la_coul%C3%A9e_verte_%C3%A0_Malakoff_square_du_Douanier_Rousseau.jpg'),
      },
      {
        nom: 'Le nord, aux portes du 14e',
        texte: 'Près de Paris, des petits immeubles anciens, des commerces et le **boulevard Camélinat**. Caves, cours et locaux à poubelles : la dératisation se fait surtout en **copropriété**, idéalement en coordination entre immeubles voisins.',
        photo: wml('boulevard-camelinat.jpg', 'Le boulevard Camélinat et ses immeubles à Malakoff', 'Le boulevard Camélinat.', 'Chabe01', 'CC BY-SA 4.0', 'Boulevard_Cam%C3%A9linat_-_Malakoff_(FR92)_-_2026-02-07_-_1.jpg'),
      },
      {
        nom: 'Le Centre et l’avenue Pierre-Larousse',
        texte: 'Autour de l’avenue **Pierre-Larousse**, des constructions de toutes les époques, des commerces et des immeubles en rénovation. Les chantiers dérangent les rongeurs, et les commerces de bouche les nourrissent : nous intervenons chez les **commerçants** et en copropriété. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: wml('avenue-pierre-larousse.jpg', 'L’avenue Pierre-Larousse à Malakoff, commerces et immeubles en travaux', 'L’avenue Pierre-Larousse : commerces et immeubles de toutes les époques.', 'Chabe01', 'CC BY-SA 4.0', 'Avenue_Pierre_Larousse_-_Malakoff_(FR92)_-_2023-08-11_-_1.jpg'),
      },
      {
        nom: 'Les impasses et les anciens ateliers',
        texte: 'Héritage industriel : des **impasses**, des cours et d’anciens ateliers en brique, mêlés à des maisons et à de petits immeubles. Murs anciens, appentis et caves : nous repérons les passages au pied des murs et les rebouchons. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wml('impasse-puzin.jpg', 'Une impasse bordée de murs anciens et d’immeubles à Malakoff', 'Une impasse de Malakoff : murs anciens, cours et ateliers.', 'Chabe01', 'CC BY-SA 4.0', 'Impasse_Puzin_-_Malakoff_(FR92)_-_2023-08-11_-_1.jpg'),
      },
      {
        nom: 'Le sud résidentiel, vers Clamart et Châtillon',
        texte: 'Vers le fort de Vanves, Clamart et Châtillon, des quartiers surtout **résidentiels** avec maisons et jardins, et le cimetière communal. Haies, abris et composts : les rats creusent au pied des clôtures et entrent par les garages. Nous traitons la colonie et fermons chaque accès.',
        photo: wml('cimetiere.jpg', 'Une allée arborée du cimetière de Malakoff', 'Une allée du cimetière de Malakoff, au sud de la ville.', 'Chabe01', 'CC BY-SA 4.0', 'Cimeti%C3%A8re_-_Malakoff_(FR92)_-_2026-05-23_-_1.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Malakoff (92240) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble : caves, cour, local à poubelles, gaines. Maison : jardin, abri, vide sanitaire. Bord de coulée verte : talus et clôtures.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Malakoff (92240) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans la cave d’un petit immeuble', x: 'Le cas le plus fréquent au nord de la ville : nous traitons le sous-sol avec le syndic, puis rebouchons les passages vers les logements et les caves voisines.' },
      { t: 'Des rats dans un jardin près de la coulée verte', x: 'Talus et haies servent de couloir : nous traitons les terriers et fermons l’accès au vide sanitaire et au garage.' },
      { t: 'Des rongeurs dans une cour ou un ancien atelier', x: 'Murs anciens, appentis et stockages : nous traitons les cachettes et bouchons les passages vers les logements.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Malakoff',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves, cours et locaux à poubelles relèvent du **syndic** ; dans les résidences sociales, du **bailleur** ; une maison, de son propriétaire.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Vanves](/deratisation/vanves), [Montrouge](/deratisation/montrouge), [Châtillon](/deratisation/chatillon), [Clamart](/deratisation/clamart) et [Paris 14e](/deratisation/paris-14). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Malakoff ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison, immeuble ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'La coulée verte attire-t-elle les rats vers les maisons ?', a: 'Les talus et les haies offrent des terriers et des couloirs aux rongeurs. Fermez composts et abris, rangez les graines et faites boucher les accès au vide sanitaire et au garage.' },
    { q: 'J’habite en copropriété : qui paie la dératisation de la cave ?', a: 'Les caves, cours et locaux à poubelles sont des parties communes : c’est au syndic d’organiser et de financer le traitement. Prévenez-le par écrit, avec photos.' },
    { q: 'Les rats de l’immeuble voisin peuvent-ils venir chez moi ?', a: 'Oui : murs mitoyens, caves et réseaux communiquent. Le plus efficace est un traitement coordonné entre voisins ou syndics, avec rebouchage des passages.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Malakoff ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [MAL_INSEE, MAL_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── La Garenne-Colombes (27/11/2026) ──
const LGC_WIKI: Source = { label: 'Wikipédia, La Garenne-Colombes (situation, relief, habitat, îlots, logement, place de Belgique et La Défense)', url: 'https://fr.wikipedia.org/wiki/La_Garenne-Colombes' }
const LGC_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92035, La Garenne-Colombes', url: 'https://geo.api.gouv.fr/communes?code=92035&fields=nom,code,codesPostaux,population,surface' }
const wlg = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/la-garenne-colombes/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['la-garenne-colombes'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Une petite ville résidentielle collée à La Défense, des immeubles 1900, des pavillons et des villas, une ancienne présence de petites industries et un nouveau quartier à Charlebourg : à La Garenne-Colombes, les rats vivent dans les caves et les jardins. Nous les traitons rue par rue.',
  societe: {
    titre: 'Société de dératisation à La Garenne-Colombes (92250) : une ville résidentielle aux portes de La Défense',
    paras: [
      'La Garenne-Colombes compte **30 197 habitants** sur **1,78 km²**, soit près de **17 000 habitants au km²**, entre Colombes, Bois-Colombes, Courbevoie et Nanterre. La **place de Belgique** est à quelques centaines de mètres de **La Défense**, dont une partie s’étend sur la commune. Le relief est presque plat, entre 37 et 46 mètres d’altitude.',
      'Autrefois, de petites industries côtoyaient des pavillons ; aujourd’hui, la ville est surtout **résidentielle** : pavillons, maisons de ville, villas, immeubles de la fin du XIXe et du début du XXe siècle, quelques immeubles haussmanniens et le nouveau quartier de **Charlebourg**. En 2018, **89,3 %** des logements étaient des appartements et **9,7 %** des maisons. Pour une société de dératisation, ce sont des **caves**, des **cours**, des **parkings** et des **jardins** à traiter.',
      'Nous intervenons à La Garenne-Colombes depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à La Garenne-Colombes](/punaises-de-lit/la-garenne-colombes) et [fourmis à La Garenne-Colombes](/fourmis/la-garenne-colombes). Pour le quartier d’affaires voisin : [dératisation à La Défense](/deratisation/la-defense).',
    ],
  },
  chiffres: [
    { valeur: '30 197', texte: 'habitants (population légale Insee), code postal 92250.', source: LGC_INSEE },
    { valeur: '≈ 17 000', texte: 'habitants au km² (30 197 habitants sur 1,78 km²) : immeubles, caves et jardins serrés.', source: LGC_INSEE },
    { valeur: '89,3 %', texte: 'des logements sont des appartements et 9,7 % des maisons (2018).', source: LGC_WIKI },
    { valeur: '4 communes', texte: 'se partagent La Défense, dont La Garenne-Colombes, avec Puteaux, Courbevoie et Nanterre.', source: LD_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à La Garenne-Colombes : la ville secteur par secteur',
    intro: 'L’Insee découpe la ville en onze petits secteurs, de la **ZAC de Charlebourg** aux **Champs-Philippe**, en passant par **Médéric**, **Sartoris** ou les **Vallées**. Voici ce que chaque type de secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Charlebourg et la place de Belgique, côté La Défense',
        texte: 'Près de La Défense, le quartier de **Charlebourg** et la place de Belgique réunissent immeubles récents, bureaux, commerces et parkings souterrains, avec les tours en toile de fond. Sous-sols et locaux à poubelles : nous intervenons en copropriété et chez les professionnels. Voir [dératisation à La Défense](/deratisation/la-defense).',
        photo: wlg('petite-rue-vue-la-defense.jpg', 'Une rue bordée d’arbres à La Garenne-Colombes avec les tours de La Défense au fond', 'Une rue de La Garenne-Colombes, avec les tours de La Défense au fond.', 'Magicboost', 'CC BY-SA 3.0', 'Petite_rue_LGC.JPG'),
      },
      {
        nom: 'La place de la Fontaine et le centre',
        texte: 'Autour de la **place du Général-Leclerc**, dite place de la Fontaine : immeubles, commerces, marchés et restaurants. Réserves, cuisines et locaux à poubelles attirent les rongeurs : nous intervenons chez les **commerçants** avec plan des postes et attestation. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: wlg('place-de-la-fontaine.jpg', 'La place de la Fontaine et ses commerces à La Garenne-Colombes', 'La place du Général-Leclerc, dite place de la Fontaine.', 'Magicboost', 'CC BY 2.5', 'La_Garenne-Colombes,_place_de_la_fontaine.jpg'),
      },
      {
        nom: 'Les immeubles 1900 et les rues anciennes',
        texte: 'Rue Médéric et alentour, des **immeubles du début du XXe siècle**, quelques haussmanniens et des maisons de ville : caves anciennes, cours et soupiraux. Nous traitons les sous-sols avec le **syndic** et rebouchons les passages vers les logements.',
        photo: wlg('immeuble-1903-rue-mederic.jpg', 'Un immeuble de 1903 rue Médéric à La Garenne-Colombes', 'Un immeuble de 1903, rue Médéric.', 'Magicboost', 'CC BY 2.5', 'La_Garenne-Colombes,_immeuble_1903.jpg'),
      },
      {
        nom: 'Le parc Victor-Roy et les quartiers de pavillons',
        texte: 'Le **parc Victor-Roy**, derrière l’hôtel de ville, et les rues de **pavillons et de villas** avec jardin : les rats creusent sous les abris, au pied des haies et près des composts, puis entrent par le garage ou le vide sanitaire. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wlg('parc-victor-roy.jpg', 'Les pelouses et massifs du parc Victor-Roy à La Garenne-Colombes', 'Le parc Victor-Roy, parc de l’hôtel de ville.', 'Qjafcc', 'CC BY-SA 3.0', 'La_Garenne-Colombes_-_Parc_Victor_Roy_(2010).jpg'),
      },
      {
        nom: 'La gare et les Vallées',
        texte: 'Autour de la **gare** et vers les Vallées, à la limite de Bois-Colombes : voie ferrée, talus, maisons et petits immeubles. Talus et réseaux forment des couloirs pour les rongeurs, qui gagnent les jardins et les caves riveraines. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wlg('gare.jpg', 'La gare de La Garenne-Colombes et sa façade de brique', 'La gare de La Garenne-Colombes.', 'Chabe01', 'CC BY-SA 4.0', 'Gare_Garenne_Colombes_-_La_Garenne-Colombes_(FR92)_-_2024-04-01_-_1.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à La Garenne-Colombes (92250) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble : caves, parking, local à poubelles, gaines. Pavillon : jardin, abri, vide sanitaire, garage. Commerce : réserves et cuisine.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à La Garenne-Colombes (92250) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans la cave d’un immeuble ancien', x: 'Nous traitons tout le sous-sol avec le syndic, puis rebouchons les passages vers les logements et les caves voisines.' },
      { t: 'Des rats dans le jardin d’un pavillon', x: 'Terriers sous l’abri, au pied de la haie ou près du compost : nous traitons la colonie et fermons l’accès au vide sanitaire.' },
      { t: 'Des rats dans un parking souterrain', x: 'Près de Charlebourg et de La Défense, les parkings communiquent avec les réseaux : postes numérotés sur tout le sous-sol.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à La Garenne-Colombes',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves, parkings et locaux à poubelles relèvent du **syndic** ; un pavillon, de son propriétaire ; un commerce, de son exploitant.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [La Défense](/deratisation/la-defense), [Colombes](/deratisation/colombes), [Courbevoie](/deratisation/courbevoie), [Nanterre](/deratisation/nanterre) et [Asnières-sur-Seine](/deratisation/asnieres-sur-seine). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à La Garenne-Colombes ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon, immeuble ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'J’habite en copropriété : qui paie la dératisation de la cave ?', a: 'Les caves, parkings et locaux à poubelles sont des parties communes : c’est au syndic d’organiser et de financer le traitement. Prévenez-le par écrit, avec photos.' },
    { q: 'J’ai des rats dans mon jardin : que faire ?', a: 'Fermez le compost, rentrez croquettes et graines, puis faites traiter les terriers. Nous fermons aussi l’accès à la maison ([rat dans le compost](/blog/rat-compost)).' },
    { q: 'Intervenez-vous aussi à La Défense, tout près ?', a: 'Oui : bureaux, restaurants et parkings du quartier d’affaires, avec plan de lutte et attestation. Voir [dératisation à La Défense](/deratisation/la-defense).' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à La Garenne-Colombes ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [LGC_INSEE, LGC_WIKI, LD_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Vanves (27/11/2026) ──
const VAN_WIKI: Source = { label: 'Wikipédia, Vanves (relief, trois quartiers, logement, coulée verte, parcs)', url: 'https://fr.wikipedia.org/wiki/Vanves' }
const VAN_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92075, Vanves', url: 'https://geo.api.gouv.fr/communes?code=92075&fields=nom,code,codesPostaux,population,surface' }
const wva = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/vanves/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['vanves'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Une petite ville très dense aux portes du 15e, un Plateau de grands immeubles, un vieux centre autour de Saint-Rémy, des Hauts plus calmes et deux grands parcs : à Vanves, les rats vivent dans les caves, les parkings et les jardins. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Vanves (92170) : une ville dense entre Paris, Issy et Malakoff',
    paras: [
      'Vanves compte **28 622 habitants** sur seulement **1,56 km²**, soit près de **18 400 habitants au km²**, au sud-ouest de Paris. Le relief monte de **35 à 78 mètres**. La ville se partage en trois quartiers : le **Plateau**, le plus récent et le plus dense, le **Centre Saint-Rémy**, le plus ancien, et les **Hauts-de-Vanves**, plus calmes.',
      'En 2020, **90,6 %** des logements étaient des appartements et **7,9 %** des maisons. Grands immeubles du Plateau, petites rues anciennes du centre, parcs boisés comme celui du lycée Michelet et le parc Frédéric-Pic : pour une société de dératisation, ce sont des **caves**, des **parkings**, des **locaux à poubelles** et des **jardins** à surveiller, avec les **syndics** et les **bailleurs**.',
      'Nous intervenons à Vanves depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Vanves](/punaises-de-lit/vanves) et [fourmis à Vanves](/fourmis/vanves).',
    ],
  },
  chiffres: [
    { valeur: '28 622', texte: 'habitants (population légale Insee), code postal 92170.', source: VAN_INSEE },
    { valeur: '≈ 18 400', texte: 'habitants au km² (28 622 habitants sur 1,56 km²) : l’une des villes les plus denses du département.', source: VAN_INSEE },
    { valeur: '90,6 %', texte: 'des logements sont des appartements (2020) : caves, parkings et locaux à poubelles partagés.', source: VAN_WIKI },
    { valeur: '3 quartiers', texte: 'aux visages différents : le Plateau dense, le vieux Centre Saint-Rémy et les Hauts-de-Vanves.', source: VAN_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Vanves : la ville quartier par quartier',
    intro: 'Vanves compte trois quartiers : le **Plateau**, le **Centre Saint-Rémy** et les **Hauts-de-Vanves**, avec de grands parcs entre eux. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le Plateau et ses grands immeubles',
        texte: 'Partie la plus récente et la plus dense de la ville, le **Plateau** aligne de grands immeubles, des voies piétonnes et un habitat mixte, privé et social. Caves, parkings, vide-ordures et locaux à poubelles : le traitement se fait avec le **syndic** ou le **bailleur**, sur toutes les parties communes.',
        photo: wva('plateau-de-vanves.jpg', 'Grands immeubles du quartier du Plateau à Vanves', 'Les grands immeubles du Plateau.', 'Fauxjeton', 'CC BY-SA 3.0', 'Plateau_de_vanves.jpg'),
      },
      {
        nom: 'Le Centre Saint-Rémy, le vieux Vanves',
        texte: 'Autour de l’**église Saint-Rémy**, le petit village d’origine : maisons anciennes, immeubles serrés, cours et commerces. Caves anciennes et soupiraux : nous traitons les sous-sols et rebouchons les passages. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wva('eglise-saint-remy.jpg', 'Le clocher de l’église Saint-Rémy à Vanves', 'Le clocher de l’église Saint-Rémy, au cœur du vieux Vanves.', 'Chabe01', 'CC BY-SA 4.0', '%C3%89glise_Saint_R%C3%A9my_-_Vanves_(FR92)_-_2023-08-03_-_4.jpg'),
      },
      {
        nom: 'Le parc du lycée Michelet',
        texte: 'Le grand **parc du lycée Michelet** offre pelouses, bosquets et grands arbres en pleine ville. Les rongeurs y trouvent abri et gagnent les immeubles riverains : nous traitons les accès des bâtiments voisins et les jardins de résidence.',
        photo: wva('parc-lycee-michelet.jpg', 'Les pelouses et grands arbres du parc du lycée Michelet à Vanves', 'Le parc du lycée Michelet, en pleine ville.', 'Myrabella', 'CC BY-SA 4.0', 'Lycee_Michelet_Vanves_parc.jpg'),
      },
      {
        nom: 'Le parc Frédéric-Pic et les résidences',
        texte: 'Le **parc Frédéric-Pic**, ses massifs et ses grands arbres sont entourés de résidences. Massifs, poubelles de parc et pelouses : les rats creusent en bordure et passent dans les jardins de résidence. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wva('parc-frederic-pic.jpg', 'Massif fleuri et résidences autour du parc Frédéric-Pic à Vanves', 'Le parc Frédéric-Pic, entouré de résidences.', 'Chabe01', 'CC BY-SA 4.0', 'Parc_Fr%C3%A9d%C3%A9ric_Pic_-_Vanves_(FR92)_-_2023-08-03_-_2.jpg'),
      },
      {
        nom: 'Les Hauts-de-Vanves',
        texte: 'Partie la plus calme et la moins dense, les **Hauts-de-Vanves** mêlent maisons, petits immeubles et jardins le long d’avenues arborées. Haies, abris et garages : nous traitons les terriers et fermons les accès aux maisons.',
        photo: wva('avenue-de-la-paix.jpg', 'L’avenue de la Paix, arborée, à Vanves', 'L’avenue de la Paix : maisons, petits immeubles et arbres.', 'Chabe01', 'CC BY-SA 4.0', 'Avenue_Paix_-_Vanves_(FR92)_-_2023-08-03_-_1.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Vanves (92170) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble : caves, parking, local à poubelles, gaines. Maison : jardin, abri, vide sanitaire. Commerce : réserves et cuisine.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Vanves (92170) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans la cave ou le parking d’un immeuble du Plateau', x: 'Nous traitons tout le sous-sol avec le syndic ou le bailleur, puis rebouchons les passages vers les logements.' },
      { t: 'Des rats dans une cave ancienne du centre', x: 'Caves voûtées et soupiraux : nous traitons le sous-sol et posons des grilles.' },
      { t: 'Des rongeurs près d’un parc', x: 'Les grands parcs abritent les rongeurs, qui gagnent les immeubles et jardins riverains : nous fermons les accès.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Vanves',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves, parkings et locaux à poubelles relèvent du **syndic** ; dans les résidences sociales, du **bailleur** ; une maison, de son propriétaire.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Issy-les-Moulineaux](/deratisation/issy-les-moulineaux), [Malakoff](/deratisation/malakoff), [Clamart](/deratisation/clamart) et [Paris 15e](/deratisation/paris-15). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Vanves ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Immeuble, maison ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'J’habite en copropriété : qui paie la dératisation de la cave ?', a: 'Les caves, parkings et locaux à poubelles sont des parties communes : c’est au syndic d’organiser et de financer le traitement. Prévenez-le par écrit, avec photos.' },
    { q: 'J’habite près d’un parc : pourquoi des rongeurs chez moi ?', a: 'Les parcs abritent souris et rats, qui gagnent les immeubles et jardins riverains, surtout à l’automne. Faites boucher soupiraux et passages, et fermez poubelles et composts.' },
    { q: 'Les rats de l’immeuble voisin peuvent-ils venir chez moi ?', a: 'Oui : murs mitoyens, caves et réseaux communiquent. Le plus efficace est un traitement coordonné entre syndics voisins, avec rebouchage des passages.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Vanves ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [VAN_INSEE, VAN_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Fontenay-aux-Roses (27/11/2026) ──
const FAR_WIKI: Source = { label: 'Wikipédia, Fontenay-aux-Roses (coteau du plateau de Châtillon, ru des Blagis devenu collecteur, quartiers, logement, espaces verts)', url: 'https://fr.wikipedia.org/wiki/Fontenay-aux-Roses' }
const FAR_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92032, Fontenay-aux-Roses', url: 'https://geo.api.gouv.fr/communes?code=92032&fields=nom,code,codesPostaux,population,surface' }
const wfr = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/fontenay-aux-roses/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['fontenay-aux-roses'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Une ville sur un coteau, un ancien ruisseau devenu collecteur d’eaux pluviales, une coulée verte de 10 hectares, des villas et des résidences : à Fontenay-aux-Roses, les rats suivent les réseaux et les jardins. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Fontenay-aux-Roses (92260) : une ville de coteau entre Sceaux et Clamart',
    paras: [
      'Fontenay-aux-Roses compte **24 070 habitants** sur **2,53 km²**, sur le **plateau de Châtillon**, à flanc de coteau, à une altitude moyenne de 100 mètres. Elle est traversée d’ouest en est par l’ancien **ru de la Fontaine du Moulin**, ou ru des Blagis : **canalisé et mis en souterrain** dans les années 1950, il est devenu le **collecteur des Blagis**, qui draine les eaux pluviales. Ces réseaux enterrés sont des couloirs naturels pour le **surmulot**.',
      'En 2018, **80,8 %** des logements étaient des appartements et **16,8 %** des maisons. La ville compte la **coulée verte** (10 hectares), le **parc Sainte-Barbe** et des rues de villas et de résidences. Pour une société de dératisation, ce sont autant de **caves** de résidences que de **jardins** et de **vide sanitaires** de maisons à surveiller.',
      'Nous intervenons à Fontenay-aux-Roses depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Fontenay-aux-Roses](/punaises-de-lit/fontenay-aux-roses) et [fourmis à Fontenay-aux-Roses](/fourmis/fontenay-aux-roses).',
    ],
  },
  chiffres: [
    { valeur: '24 070', texte: 'habitants (population légale Insee), code postal 92260.', source: FAR_INSEE },
    { valeur: '1950', texte: 'années où le ru des Blagis a été canalisé et mis sous terre : il sert aujourd’hui de collecteur d’eaux pluviales.', source: FAR_WIKI },
    { valeur: '10 ha', texte: 'de coulée verte, plus le parc Sainte-Barbe (1,8 hectare) : des talus et pelouses où les rats creusent.', source: FAR_WIKI },
    { valeur: '16,8 %', texte: 'des logements sont des maisons individuelles et 80,8 % des appartements (2018).', source: FAR_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Fontenay-aux-Roses : la ville quartier par quartier',
    intro: 'Fontenay-aux-Roses compte cinq quartiers : **Pervenches-Val Content**, **Parc-Centre-Ville**, **Scarron-Sorrières**, **Ormeaux-Renards** et **Blagis-Gare**. Voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'La coulée verte et ses résidences',
        texte: 'La **coulée verte**, 10 hectares de talus, de haies et de pelouses, longe des résidences récentes. Les rats y creusent et gagnent les jardins, les parkings et les caves voisines. Voir [rat dans le compost](/blog/rat-compost).',
        photo: wfr('coulee-verte.jpg', 'La rue de la Voie-Verte, entre résidences et haies, à Fontenay-aux-Roses', 'La rue de la Voie-Verte, le long de la coulée verte.', 'Chabe01', 'CC BY-SA 4.0', 'Rue_Voie_Verte_-_Fontenay-aux-Roses_(FR92)_-_2023-08-14_-_1.jpg'),
      },
      {
        nom: 'Le parc Sainte-Barbe et le centre-ville',
        texte: 'Le **parc Sainte-Barbe** (1,8 hectare), ses grands arbres et ses pelouses, au cœur du quartier Parc-Centre-Ville. Les rongeurs y trouvent abri et gagnent les immeubles et commerces voisins : nous traitons les accès des bâtiments et les jardins de résidence.',
        photo: wfr('parc-sainte-barbe.jpg', 'Allée ombragée du parc Sainte-Barbe à Fontenay-aux-Roses', 'Le parc Sainte-Barbe, au centre-ville.', 'Chabe01', 'CC BY-SA 4.0', 'Parc_Sainte_Barbe_-_Fontenay-aux-Roses_(FR92)_-_2023-08-14_-_1.jpg'),
      },
      {
        nom: 'Le vieux centre et l’église',
        texte: 'Autour de l’église Saint-Pierre-et-Saint-Paul : maisons anciennes, petits immeubles, commerces et marchés. Caves anciennes, cours et soupiraux : nous traitons les sous-sols et rebouchons les passages. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wfr('eglise-centre.jpg', 'L’église Saint-Pierre-et-Saint-Paul de Fontenay-aux-Roses', 'L’église Saint-Pierre-et-Saint-Paul, au cœur du vieux centre.', 'Chabe01', 'CC BY-SA 4.0', '%C3%89glise_Sts_Pierre_Paul_-_Fontenay-aux-Roses_(FR92)_-_2021-01-03_-_2.jpg'),
      },
      {
        nom: 'Les villas et les rues de maisons',
        texte: 'Dans les quartiers de **villas** et de maisons, comme autour de la villa des Roses : murs anciens, jardins, haies et appentis. Les rats creusent au pied des murs et entrent par les garages ou les vide sanitaires. Nous traitons la colonie et fermons chaque accès.',
        photo: wfr('villa-des-roses.jpg', 'La villa des Roses, petite rue de maisons à Fontenay-aux-Roses', 'La villa des Roses : maisons, murs anciens et jardins.', 'Chabe01', 'CC BY-SA 4.0', 'Villa_Roses_-_Fontenay-aux-Roses_(FR92)_-_2023-08-14_-_1.jpg'),
      },
      {
        nom: 'Blagis-Gare, au fond du coteau',
        texte: 'Au point le plus bas, autour de la gare du RER et de l’église des Blagis, passe le **collecteur des Blagis**, ancien ruisseau devenu réseau d’eaux pluviales. Talus de la voie ferrée, réseaux et résidences : nous contrôlons caves et regards, puis rebouchons les passages.',
        photo: wfr('gare-blagis.jpg', 'La gare de Fontenay-aux-Roses entre talus et maisons', 'La gare de Fontenay-aux-Roses, au fond du coteau, côté Blagis.', 'Chabe01', 'CC BY-SA 4.0', 'Gare_Fontenay_Roses_-_Fontenay-aux-Roses_(FR92)_-_2023-08-14_-_1.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Fontenay-aux-Roses (92260) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Résidence : caves, parking, local à poubelles. Maison : jardin, abri, vide sanitaire. Bas du coteau : regards et réseaux.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Fontenay-aux-Roses (92260) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans le jardin d’une maison', x: 'Terriers sous l’abri, au pied de la haie ou près du compost : nous traitons la colonie et fermons l’accès au vide sanitaire.' },
      { t: 'Des rats dans la cave ou le parking d’une résidence', x: 'Nous traitons tout le sous-sol avec le syndic ou le bailleur, puis rebouchons les passages vers les logements.' },
      { t: 'Des rats remontés par les réseaux', x: 'Le collecteur des Blagis et les réseaux d’eaux pluviales servent de couloirs : nous contrôlons les regards et posons des grilles.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Fontenay-aux-Roses',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves, parkings et locaux à poubelles relèvent du **syndic** ; dans les résidences sociales, du **bailleur** ; une maison, de son propriétaire.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Sceaux](/deratisation/sceaux), [Bagneux](/deratisation/bagneux), [Châtillon](/deratisation/chatillon), [Clamart](/deratisation/clamart) et [Châtenay-Malabry](/deratisation/chatenay-malabry). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Fontenay-aux-Roses ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison, résidence ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'J’ai des rats dans mon jardin : que faire ?', a: 'Fermez le compost, rentrez croquettes et graines, puis faites traiter les terriers. Nous fermons aussi l’accès à la maison ([rat dans le compost](/blog/rat-compost)).' },
    { q: 'Le ru des Blagis enterré fait-il venir les rats ?', a: 'Les ruisseaux canalisés et les réseaux d’eaux pluviales sont des couloirs pour le surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Les maisons et immeubles du bas du coteau doivent surveiller caves et regards.' },
    { q: 'J’habite en copropriété : qui paie la dératisation de la cave ?', a: 'Les caves, parkings et locaux à poubelles sont des parties communes : c’est au syndic d’organiser et de financer le traitement. Prévenez-le par écrit, avec photos.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Fontenay-aux-Roses ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [FAR_INSEE, FAR_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Bourg-la-Reine (27/11/2026) ──
const BLR_WIKI: Source = { label: 'Wikipédia, Bourg-la-Reine (ru des Blagis devenu collecteur, alluvions de la Bièvre, crues, RD 920, habitat, logement)', url: 'https://fr.wikipedia.org/wiki/Bourg-la-Reine' }
const BLR_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92014, Bourg-la-Reine', url: 'https://geo.api.gouv.fr/communes?code=92014&fields=nom,code,codesPostaux,population,surface' }
const wbl = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/bourg-la-reine/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['bourg-la-reine'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Une ville bâtie sur les alluvions de la Bièvre, un ancien ruisseau devenu collecteur sous les rues, l’ancienne nationale 20 en travers et des quartiers de pavillons au sud et à l’est : à Bourg-la-Reine, les rats suivent les réseaux et les jardins. Nous les traitons rue par rue.',
  societe: {
    titre: 'Société de dératisation à Bourg-la-Reine (92340) : une ville sur les alluvions de la Bièvre',
    paras: [
      'Bourg-la-Reine compte **21 019 habitants** sur **1,86 km²**, à une dizaine de kilomètres au sud de Paris. La ville est traversée sur toute sa longueur par la **RD 920**, l’ancienne nationale 20, qui reprend le tracé d’une voie romaine. Elle s’étend sur une couche d’**alluvions déposées par la Bièvre** ; la rivière a connu des crues, comme en 1526.',
      'D’ouest en est, l’ancien **ru des Blagis** traversait la ville ; ses remontées d’eau ont fini par ruiner l’ancienne église. **Canalisé et mis en souterrain**, il est devenu le **collecteur des Blagis**, qui draine les eaux pluviales. En 2019, **80,4 %** des logements étaient des appartements et **19 %** des maisons, surtout au sud et à l’est. Pour une société de dératisation, ce sont des **réseaux**, des **caves**, des **jardins** et des **commerces** à surveiller.',
      'Nous intervenons à Bourg-la-Reine depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Bourg-la-Reine](/punaises-de-lit/bourg-la-reine) et [fourmis à Bourg-la-Reine](/fourmis/bourg-la-reine).',
    ],
  },
  chiffres: [
    { valeur: '21 019', texte: 'habitants (population légale Insee), code postal 92340.', source: BLR_INSEE },
    { valeur: '19 %', texte: 'des logements sont des maisons individuelles, surtout au sud et à l’est de la ville (2019).', source: BLR_WIKI },
    { valeur: '1 collecteur', texte: 'sous la ville : l’ancien ru des Blagis, canalisé, draine les eaux pluviales jusqu’à L’Haÿ-les-Roses.', source: BLR_WIKI },
    { valeur: '886', texte: 'cas de leptospirose signalés en France en 2024, une maladie transmise surtout par l’urine des rats ; 74 % des malades ont été hospitalisés.', source: SPF_LEPTO },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Bourg-la-Reine : la ville secteur par secteur',
    intro: 'L’Insee découpe Bourg-la-Reine en huit secteurs, des **Bas-Coquarts-les Blagis** au **Petit-Chambord**, en passant par le **Centre-ville**, **Mirebeau** ou la **Faïencerie**. Voici ce que chaque type de secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le centre-ville et la rue piétonne',
        texte: 'Autour de la **rue piétonne** et de l’église Saint-Gilles : commerces, restaurants, marchés et immeubles anciens. Réserves, cuisines et locaux à poubelles attirent les rongeurs : nous intervenons chez les **commerçants** et en copropriété. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: wbl('rue-pietonne.jpg', 'La rue piétonne commerçante du centre de Bourg-la-Reine', 'La rue piétonne, au centre-ville.', 'Auteur Wikimedia', 'CC BY-SA 3.0', 'Bourg-la-Reine_(la_rue_pi%C3%A9tonne).JPG'),
      },
      {
        nom: 'L’ancien ru des Blagis et la vallée de la Bièvre',
        texte: 'En 1925, un tableau montrait encore la Bièvre à ciel ouvert à Bourg-la-Reine ; l’ancien **ru des Blagis**, lui, est aujourd’hui un **collecteur** sous les rues. Réseaux enterrés et sols d’alluvions : le surmulot circule sous la ville et remonte vers les caves. Nous contrôlons regards et sous-sols, puis rebouchons les passages.',
        photo: wbl('la-bievre-utrillo.jpg', 'Tableau de 1925 représentant la rivière à Bourg-la-Reine', '« La Bièvre à Bourg-la-Reine », tableau de 1925 : un cours d’eau encore à ciel ouvert.', 'Œuvre du domaine public', 'Domaine public', 'La_Bi%C3%A8vre_%C3%A0_Bourg-la-Reine_(Hauts-de-Seine)_-_Maurice_Utrillo.jpg'),
      },
      {
        nom: 'L’église Saint-Gilles et les immeubles de la RD 920',
        texte: 'Le long de l’ancienne **nationale 20** et autour de l’église Saint-Gilles, des immeubles d’appartements et des résidences. Caves, parkings et locaux à poubelles : la dératisation se fait en **copropriété**, idéalement en coordination entre immeubles voisins.',
        photo: wbl('eglise-saint-gilles.jpg', 'L’église Saint-Gilles et sa façade à colonnes à Bourg-la-Reine', 'L’église Saint-Gilles.', 'AntonyB', 'CC BY-SA 3.0', 'Bourg-la-Reine_(l%27%C3%A9glise_Saint-Gilles_1).JPG'),
      },
      {
        nom: 'Les quartiers pavillonnaires du sud et de l’est',
        texte: 'Au sud et à l’est, des rues de **pavillons** et de villas, comme la célèbre **villa Hennebique**. Jardins, haies, abris et composts : les rats creusent au pied des clôtures et entrent par les garages ou les vide sanitaires. Voir [rat dans le compost](/blog/rat-compost) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wbl('villa-hennebique.jpg', 'La villa Hennebique et sa tour à Bourg-la-Reine', 'La villa Hennebique, au milieu des jardins.', 'Auteur Wikimedia', 'CC BY 2.5', 'Hennebique_houseblr.jpg'),
      },
      {
        nom: 'La gare et les Bas-Coquarts',
        texte: 'Autour de la **gare du RER B** et vers les Bas-Coquarts, au nord-ouest, près de Bagneux : talus, voies, résidences et quelques immeubles d’habitat social. Caves et locaux à poubelles se traitent avec le **bailleur** ou le **syndic**, puis nous rebouchons les passages.',
        photo: wbl('gare.jpg', 'Le parvis de la gare RER de Bourg-la-Reine', 'La gare RER de Bourg-la-Reine.', 'Chabe01', 'CC BY-SA 4.0', 'Gare_Bourg_Reine_-_Bourg-la-Reine_(FR92)_-_2023-06-28_-_1.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Bourg-la-Reine (92340) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Pavillon : jardin, abri, vide sanitaire. Immeuble : caves, parking, local à poubelles. Commerce : réserves et cuisine.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Bourg-la-Reine (92340) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans le jardin d’un pavillon', x: 'Terriers sous l’abri, au pied de la haie ou près du compost : nous traitons la colonie et fermons l’accès au vide sanitaire.' },
      { t: 'Des rats remontés par les réseaux', x: 'Le collecteur des Blagis et les réseaux d’eaux pluviales servent de couloirs : nous contrôlons les regards et posons des grilles.' },
      { t: 'Des rongeurs dans un commerce du centre', x: 'Postes numérotés, plan de localisation, passages hors service, registre et attestation pour vos contrôles d’hygiène.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Bourg-la-Reine',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves, parkings et locaux à poubelles relèvent du **syndic** ; une maison, de son propriétaire ; un commerce, de son exploitant.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Sceaux](/deratisation/sceaux), [Antony](/deratisation/antony), [Bagneux](/deratisation/bagneux), [Fontenay-aux-Roses](/deratisation/fontenay-aux-roses), [Cachan](/deratisation/cachan) et [L’Haÿ-les-Roses](/deratisation/l-hay-les-roses). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Bourg-la-Reine ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pavillon, immeuble ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'J’ai des rats dans mon jardin : que faire ?', a: 'Fermez le compost, rentrez croquettes et graines, puis faites traiter les terriers. Nous fermons aussi l’accès à la maison ([rat dans le compost](/blog/rat-compost)).' },
    { q: 'Le ru des Blagis enterré fait-il venir les rats ?', a: 'Les ruisseaux canalisés et les réseaux d’eaux pluviales sont des couloirs pour le surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Les maisons et immeubles proches doivent surveiller caves et regards.' },
    { q: 'J’habite en copropriété : qui paie la dératisation de la cave ?', a: 'Les caves, parkings et locaux à poubelles sont des parties communes : c’est au syndic d’organiser et de financer le traitement. Prévenez-le par écrit, avec photos.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Bourg-la-Reine ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [BLR_INSEE, BLR_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ── Sceaux (27/11/2026) ──
const SC_WIKI: Source = { label: 'Wikipédia, Sceaux (parc départemental, ru des Blagis devenu collecteur, coulée verte, quartiers Insee, habitat, logement en 2018)', url: 'https://fr.wikipedia.org/wiki/Sceaux_(Hauts-de-Seine)' }
const SC_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 92071, Sceaux', url: 'https://geo.api.gouv.fr/communes?code=92071&fields=nom,code,codesPostaux,population,surface' }
const wsc = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/sceaux/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['sceaux'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_92,
  reglement: REGLEMENT_92,
  accroche: 'Un parc de 181 hectares dessiné par Le Nôtre, un ancien ruisseau devenu collecteur à la limite de Fontenay-aux-Roses, la coulée verte et des rues de pavillons en meulière : à Sceaux, les rats vivent entre jardins, réseaux et caves. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Sceaux (92330) : une ville entre parc, jardins et réseaux',
    paras: [
      'Sceaux compte **20 884 habitants** sur **3,6 km²**, au sud de Paris, entre Bourg-la-Reine, Antony, Châtenay-Malabry et Fontenay-aux-Roses. Une grande partie de son territoire est occupée par le **parc départemental de Sceaux**, dessiné par André Le Nôtre : **181 hectares**, dont **120** sur la commune, vestige du domaine de Colbert.',
      'Au nord, l’ancien **ru des Blagis**, qui marque la limite avec Fontenay-aux-Roses, a été **canalisé et mis en souterrain dans les années 1950** : c’est aujourd’hui le **collecteur des Blagis**, qui draine les eaux pluviales. La ville est aussi traversée par la **coulée verte du Sud parisien**. En 2018, **20,5 %** des logements étaient des maisons individuelles et **77 %** des appartements : maisons en meulière, immeubles anciens et résidences récentes.',
      'Pour une société de dératisation, Sceaux, ce sont des **jardins** en lisière de parc, des **réseaux** enterrés, des **caves** d’immeubles et les **commerces** du centre. Nous y intervenons depuis notre base de **Saint-Maurice**, 7 jours sur 7.',
      'Nos autres pages pour la ville : [punaises de lit à Sceaux](/punaises-de-lit/sceaux) et [fourmis à Sceaux](/fourmis/sceaux).',
    ],
  },
  chiffres: [
    { valeur: '20 884', texte: 'habitants (population légale Insee), code postal 92330.', source: SC_INSEE },
    { valeur: '120 ha', texte: 'du parc départemental de Sceaux (181 ha au total) se trouvent sur la commune.', source: SC_WIKI },
    { valeur: '20,5 %', texte: 'des logements sont des maisons individuelles, souvent avec jardin (2018).', source: SC_WIKI },
    { valeur: '886', texte: 'cas de leptospirose signalés en France en 2024, une maladie transmise surtout par l’urine des rats ; 74 % des malades ont été hospitalisés.', source: SPF_LEPTO },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Sceaux : la ville secteur par secteur',
    intro: 'L’Insee découpe Sceaux en huit secteurs : **Robinson**, **Cheneaux-Sablons**, **Vieux Sceaux-Curie**, **Parc de Sceaux**, **Desgranges-Fontenay**, **Centre**, **Blagis** et **Musiciens-Roosevelt**. Voici ce que chaque type de secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le parc de Sceaux et le château',
        texte: 'Le château actuel a été construit de **1856 à 1858** à l’emplacement de celui de Colbert. Le parc est géré par le Département : nous n’y intervenons pas, mais ses pelouses, bassins et bosquets nourrissent une faune qui fréquente aussi les rues voisines. Les maisons et immeubles en bordure du parc doivent surveiller caves, jardins et locaux à poubelles.',
        photo: wsc('chateau-de-sceaux.jpg', 'Le château de Sceaux au bout de son allée, entre les ifs taillés', 'Le château de Sceaux, reconstruit de 1856 à 1858.', 'Chabe01', 'CC BY-SA 4.0', 'Ch%C3%A2teau_Sceaux_-_Sceaux_(FR92)_-_2026-09-06_-_5.jpg'),
      },
      {
        nom: 'Les pavillons en lisière du parc',
        texte: 'Autour du parc, le **lotissement du Parc de Sceaux** et les quartiers **Musiciens-Roosevelt** ou **Cheneaux-Sablons** alignent pavillons et villas en meulière. Jardins, haies, abris et composts : les rats creusent au pied des clôtures et entrent par les garages ou les vides sanitaires. Voir [rat dans le compost](/blog/rat-compost) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: wsc('parc-de-sceaux.jpg', 'Une allée bordée d’arbres taillés dans le parc de Sceaux', 'Une allée du parc de Sceaux.', 'Chabe01', 'CC BY-SA 4.0', 'Parc_Sceaux_-_Sceaux_(FR92)_-_2026-09-06_-_2.jpg'),
      },
      {
        nom: 'Le centre et la rue Houdan',
        texte: 'La **rue Houdan**, piétonne dans le centre, réunit commerces, restaurants et immeubles anciens du **Vieux Sceaux**. Réserves, cuisines et locaux à poubelles attirent les rongeurs : nous intervenons chez les **commerçants** et en copropriété. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: wsc('rue-houdan.jpg', 'Le carrefour de la rue Houdan, entre immeubles anciens et récents, à Sceaux', 'La rue Houdan, axe du centre-ville.', 'Chabe01', 'CC BY-SA 4.0', 'Rue_Houdan_-_Sceaux_(FR92)_-_2023-03-19_-_2.jpg'),
      },
      {
        nom: 'Les Blagis et le collecteur',
        texte: 'Au nord, le quartier des **Blagis**, à la limite de Fontenay-aux-Roses et de Bagneux, compte davantage d’immeubles. Sous les rues, l’ancien **ru des Blagis** est devenu un **collecteur** d’eaux pluviales : un couloir pour le surmulot, qui remonte vers les caves et les parkings. La dératisation se fait avec le **syndic** ou le **bailleur**, puis nous rebouchons les passages.',
        photo: wsc('immeuble-rue-houdan.jpg', 'Un immeuble d’angle en brique et pierre, rue Houdan à Sceaux', 'Un immeuble ancien de la rue Houdan : caves et locaux à poubelles à surveiller.', 'Chabe01', 'CC BY-SA 4.0', 'Immeuble_112_Rue_Houdan_-_Sceaux_(FR92)_-_2023-03-19_-_1.jpg'),
      },
      {
        nom: 'Robinson et les gares du RER B',
        texte: 'Sceaux est desservie par les gares de **Sceaux** et de **Robinson**, terminus de la branche du RER B. Talus, voies et résidences voisines, puis la **coulée verte** qui traverse la ville : végétation et réseaux offrent abri et passages. Nous contrôlons les abords des immeubles et des maisons riveraines.',
        photo: wsc('gare-de-sceaux.jpg', 'Le petit bâtiment de la gare RER de Sceaux et son totem RER', 'La gare RER de Sceaux.', 'Chabe01', 'CC BY-SA 4.0', 'Gare_Sceaux_-_Sceaux_(FR92)_-_2023-08-06_-_6.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Sceaux (92330) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Pavillon : jardin, abri, vide sanitaire. Immeuble : caves, parking, local à poubelles. Commerce : réserves et cuisine.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Sceaux (92330) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans le jardin d’une maison en meulière', x: 'Terriers sous l’abri, au pied de la haie ou près du compost : nous traitons la colonie et fermons l’accès au vide sanitaire et au garage.' },
      { t: 'Des rats remontés par les réseaux', x: 'Le collecteur des Blagis et les réseaux d’eaux pluviales servent de couloirs : nous contrôlons les regards et posons des grilles.' },
      { t: 'Des rongeurs dans un commerce de la rue Houdan', x: 'Postes numérotés, plan de localisation, passages hors service, registre et attestation pour vos contrôles d’hygiène.' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’assainissement est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris dans les Hauts-de-Seine](/souris/hauts-de-seine).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Sceaux',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** de fournir un logement décent, exempt de nuisibles. En copropriété, les caves, parkings et locaux à poubelles relèvent du **syndic** ; une maison, de son propriétaire ; un commerce, de son exploitant. Le parc de Sceaux relève du Département.',
      'Les communes agissent sur l’espace public et dans leurs bâtiments. Le **règlement sanitaire départemental des Hauts-de-Seine** interdit aussi de nourrir les animaux errants, pigeons compris (articles 26 et 120, rappelés par la ville de Meudon) : une source de nourriture pour les rats. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Nous intervenons aussi tout autour : [Bourg-la-Reine](/deratisation/bourg-la-reine), [Fontenay-aux-Roses](/deratisation/fontenay-aux-roses), [Antony](/deratisation/antony), [Châtenay-Malabry](/deratisation/chatenay-malabry) et [Bagneux](/deratisation/bagneux). Toutes nos villes : [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Sceaux ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Maison, immeuble ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'J’habite près du parc de Sceaux : est-ce que j’ai plus de risques ?', a: 'Les espaces verts offrent abri et nourriture, et les jardins voisins en profitent. Fermez le compost, rentrez croquettes et graines, et faites traiter dès les premiers terriers ([rat dans le compost](/blog/rat-compost)).' },
    { q: 'Le collecteur des Blagis fait-il venir les rats ?', a: 'Les ruisseaux canalisés et les réseaux d’eaux pluviales sont des couloirs pour le surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Les maisons et immeubles proches doivent surveiller caves et regards.' },
    { q: 'J’habite en copropriété : qui paie la dératisation de la cave ?', a: 'Les caves, parkings et locaux à poubelles sont des parties communes : c’est au syndic d’organiser et de financer le traitement. Prévenez-le par écrit, avec photos.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Sceaux ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [SC_INSEE, SC_WIKI, LOI_89, MEUDON_RSD92, SPF_LEPTO],
}

// ══ PARIS (75), à partir du 27/11/2026 : règlement sanitaire de Paris, article 119, et page de la Ville de Paris ══
const PARIS_RATS_V: Source = { label: 'Ville de Paris, Comment Paris lutte contre les rats (SMASH, environ 4 000 interventions par an, obligations des propriétaires, DansMaRue)', url: 'https://www.paris.fr/pages/les-rats-a-paris-le-saviez-vous-6418' }
const RSD_PARIS_119: Source = { label: 'Arrêté du 20 novembre 1979 portant règlement sanitaire du département de Paris, article 119 « Rongeurs » (Légifrance)', url: 'https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000006364004/' }
const QUI_PAIE_75 = '**Qui paie** : dans les cours, caves, jardins et bâtiments privés, ce sont les **propriétaires** (règlement sanitaire de Paris, **article 119**) ; en copropriété, le **syndic** pour les parties communes ; dans un logement loué, le bailleur doit fournir un logement exempt de nuisibles (loi du 6 juillet 1989, article 6).'
const REGLEMENT_75 = 'règlement sanitaire de Paris, **article 119**'
type Q75 = { q: string; a: string }
// Blocs communs des arrondissements (27/11/2026) : la partie locale (société, chiffres, secteurs, cas et FAQ locaux,
// voisins) est écrite à la main pour chaque arrondissement ; seuls le protocole et le cadre légal parisien sont partagés.
const P_INTERVENTION = (a: string, cp: string) => ({
  titre: `Intervention contre les rats ${a} (${cp}) : notre dératisation, pas à pas`,
  etapes: [
    { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
    { t: 'Le diagnostic', x: 'Immeuble ancien : caves, cour, local à poubelles, gaines. Restaurant ou commerce : réserves, cuisine, sous-sol. Rez-de-chaussée : soupiraux et passages de tuyaux.' },
    { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
    { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées sur les soupiraux, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
  ],
})
const P_DERATISEUR = (a: string, cp: string, local: { t: string; x: string }) => ({
  titre: `Dératiseur ${a} (${cp}) : les cas que nous rencontrons le plus`,
  cas: [
    { t: 'Des rats dans la cave ou la cour d’un immeuble', x: 'Le cas parisien par excellence : nous traitons tout le sous-sol avec le syndic, puis rebouchons soupiraux et passages. La Ville rappelle que ces espaces privés relèvent des propriétaires.' },
    local,
    { t: 'Des rongeurs dans un commerce ou un restaurant', x: 'Postes numérotés, plan de localisation, passages hors service, registre et attestation pour vos contrôles d’hygiène. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
    { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’égouts est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
    { t: 'Des souris dans un appartement ancien', x: 'Elles passent par les gaines, les planchers et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris à Paris](/souris/paris).' },
  ],
})
const P_MAIRIE = (a: string, signaler: string, voisins: [string, string][]) => ({
  titre: `Entreprise de dératisation, Ville de Paris, syndic : qui fait quoi ${a}`,
  paras: [
    'L’**article 119** du **règlement sanitaire de Paris** (arrêté du 20 novembre 1979) demande aux **propriétaires** de prendre les mesures pour éviter l’introduction des rongeurs, et aux propriétaires et occupants de vérifier régulièrement leurs locaux. La Ville de Paris le rappelle : dans les jardins, cours, caves et bâtiments privés, la lutte **incombe aux propriétaires**. En copropriété, c’est le **syndic** qui organise le traitement des parties communes.',
    `La Ville agit sur l’espace public par son service **SMASH**, mène des actions dans les égouts et se coordonne avec les bailleurs sociaux. Un rat ${signaler} se signale avec l’application **DansMaRue**. Locataire, signalez les rats **par écrit** à votre bailleur, avec photos et dates : il doit vous fournir un logement exempt de nuisibles (loi du 6 juillet 1989, article 6).`,
    `Nous intervenons aussi tout autour : ${voisins.map(([s, n]) => `[${n}](/deratisation/${s})`).join(', ').replace(/, ([^,]*)$/, ' et $1')}. Tous les arrondissements : [dératisation à Paris](/deratisation/paris).`,
  ],
})
const P_FAQ = (a: string, local: Q75[]): Q75[] => [
  { q: `Combien coûte une dératisation ${a} ?`, a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Immeuble, cave ou restaurant : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
  { q: 'La Ville de Paris dératise-t-elle mon immeuble ?', a: 'Non : elle traite l’espace public et les égouts. Dans les cours, caves, jardins et bâtiments privés, la lutte incombe aux propriétaires (règlement sanitaire de Paris, article 119).' },
  ...local,
  { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
  { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
  { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
  { q: `Intervenez-vous vite ${a} ?`, a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
]
const P_AUTRES = (slug: string, nom: string) => `Nos autres pages pour l’arrondissement : [punaises de lit à ${nom}](/punaises-de-lit/${slug}), [cafards à ${nom}](/cafards/${slug}) et [souris à Paris](/souris/paris).`
const P_INSEE = (n: number, nom: string): Source => ({ label: `Découpage administratif (Insee), geo.api.gouv.fr : arrondissement municipal 751${String(n).padStart(2, '0')}, ${nom}`, url: `https://geo.api.gouv.fr/communes?code=751${String(n).padStart(2, '0')}&type=arrondissement-municipal&fields=nom,code,codesPostaux,population,surface` })
const P_WIKI = (n: number, detail: string): Source => ({ label: `Wikipédia, ${n === 1 ? '1er' : n + 'e'} arrondissement de Paris (${detail})`, url: `https://fr.wikipedia.org/wiki/${n === 1 ? '1er' : n + 'e'}_arrondissement_de_Paris` })
const P_LEPTO_CHIFFRE = { valeur: '886', texte: 'cas de leptospirose signalés en France en 2024, une maladie transmise surtout par l’urine des rats ; 74 % des malades ont été hospitalisés.', source: SPF_LEPTO }
const P_VILLE_CHIFFRE = { valeur: '≈ 4 000', texte: 'interventions par an de la Ville de Paris contre les rongeurs, sur le seul domaine public : caves et cours privées relèvent des propriétaires.', source: PARIS_RATS_V }
const P_SOURCES = (insee: Source, wiki: Source, ...autres: Source[]) => [insee, wiki, ...autres, PARIS_RATS_V, RSD_PARIS_119, LOI_89, SPF_LEPTO]
const wp = (slug: string) => (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/${slug}/${f}`, alt, legende, credit, licence, page: W + fichier })

// ── Paris 12e (27/11/2026) ──
const P12_WIKI: Source = { label: 'Wikipédia, 12e arrondissement de Paris (quartiers, bois de Vincennes, faubourg Saint-Antoine, Bercy, viaduc des Arts et coulée verte, marché d’Aligre)', url: 'https://fr.wikipedia.org/wiki/12e_arrondissement_de_Paris' }
const P12_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : arrondissement municipal 75112, Paris 12e', url: 'https://geo.api.gouv.fr/communes?code=75112&type=arrondissement-municipal&fields=nom,code,codesPostaux,population,surface' }
const BERCY_WIKI: Source = { label: 'Wikipédia, Parc de Bercy (trois jardins à l’emplacement des anciens entrepôts de vins)', url: 'https://fr.wikipedia.org/wiki/Parc_de_Bercy' }
const wp12 = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/paris-12/${f}`, alt, legende, credit, licence, page: W + fichier })

REFONTE_DERATISATION['paris-12'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'Le bois de Vincennes, les anciens entrepôts de vins de Bercy, le marché d’Aligre, la gare de Lyon et des immeubles anciens à caves : le 12e est l’arrondissement voisin de notre base de Saint-Maurice. Nous y traitons les rats cour par cour, cave par cave.',
  societe: {
    titre: 'Société de dératisation à Paris 12e (75012) : de la Bastille au bois de Vincennes',
    paras: [
      'Le 12e arrondissement compte **138 024 habitants**. Sans le bois de Vincennes, il couvre **6,38 km²**, soit plus de **21 000 habitants au km²** ; avec le bois, rattaché en **1929**, il atteint **16,32 km²**, le deuxième plus grand arrondissement de Paris. Il est bordé au sud par la **Seine** et à l’est par **Saint-Mandé** et **Charenton-le-Pont**.',
      'Il réunit quatre quartiers administratifs, **Bel-Air**, **Picpus**, **Bercy** et **Quinze-Vingts**, et des quartiers connus comme **Aligre** ou **Reuilly**. À l’ouest, le **faubourg Saint-Antoine** garde ses cours d’artisans du bois ; au sud, le **parc de Bercy** occupe l’emplacement des anciens entrepôts de vins. Immeubles anciens à caves, cours, marchés, restaurants et grands espaces verts : le **rat brun** y trouve abri et nourriture.',
      'La **Ville de Paris** traite l’espace public (environ **4 000 interventions par an** dans tout Paris), mais dans les cours, caves, jardins et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans le 12e depuis **Saint-Maurice**, juste de l’autre côté du bois, 7 jours sur 7.',
      'Nos autres pages pour l’arrondissement : [souris à Paris 12e](/souris/paris-12), [punaises de lit à Paris 12e](/punaises-de-lit/paris-12), [cafards à Paris 12e](/cafards/paris-12) et [fourmis à Paris 12e](/fourmis/paris-12).',
    ],
  },
  chiffres: [
    { valeur: '138 024', texte: 'habitants dans le 12e (population légale Insee), code postal 75012.', source: P12_INSEE },
    { valeur: '995 ha', texte: 'pour le bois de Vincennes, rattaché au 12e en 1929 : le plus grand espace vert de Paris.', source: P12_WIKI },
    { valeur: '≈ 4 000', texte: 'interventions par an de la Ville de Paris contre les rongeurs, sur le seul domaine public : caves et cours privées relèvent des propriétaires.', source: PARIS_RATS_V },
    { valeur: '886', texte: 'cas de leptospirose signalés en France en 2024, une maladie transmise surtout par l’urine des rats ; 74 % des malades ont été hospitalisés.', source: SPF_LEPTO },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 12e : l’arrondissement secteur par secteur',
    intro: 'Le 12e compte quatre quartiers administratifs : **Bel-Air**, **Picpus**, **Bercy** et **Quinze-Vingts**. Des cours du faubourg Saint-Antoine aux rives du lac Daumesnil, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Aligre et le marché Beauvau',
        texte: 'Le **marché d’Aligre** associe un marché couvert, le marché Beauvau, et un marché de plein air, **6 jours sur 7**. Déchets alimentaires, réserves de commerçants et immeubles anciens tout autour : les immeubles voisins doivent protéger caves et locaux à poubelles. Nous intervenons chez les **commerçants** et en copropriété. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: wp12('marche-beauvau.jpg', 'La halle du marché Beauvau, place d’Aligre, dans le 12e arrondissement de Paris', 'Le marché Beauvau, place d’Aligre.', 'Mbzt', 'CC BY 3.0', 'P1010871_Paris_XII_Place_Aligre_March%C3%A9_Beauvau_reductwk.JPG'),
      },
      {
        nom: 'Le viaduc des Arts et la coulée verte',
        texte: 'L’ancien viaduc de la ligne de Vincennes accueille sous ses arches le **viaduc des Arts** et, au-dessus, la **coulée verte René-Dumont**, qui file vers l’est. Massifs, restaurants en rez-de-chaussée et immeubles de l’avenue Daumesnil : les rats passent des plantations aux cours. Nous traitons les cours et les caves avec le **syndic**, puis rebouchons soupiraux et passages.',
        photo: wp12('viaduc-des-arts.jpg', 'Les arches en brique du viaduc des Arts et leurs terrasses, avenue Daumesnil', 'Le viaduc des Arts, avenue Daumesnil.', 'David McSpadden', 'CC BY 2.0', 'Viaduc_des_arts,_Paris_23_May_2014.jpg'),
      },
      {
        nom: 'La gare de Lyon et les Quinze-Vingts',
        texte: 'Autour de la **gare de Lyon** : hôtels, restaurants, immeubles de bureaux et d’habitation, parkings souterrains. Cuisines professionnelles et sous-sols sont nos points de contrôle, avec postes numérotés, registre et attestation pour les contrôles d’hygiène.',
        photo: wp12('gare-de-lyon.jpg', 'La façade de la gare de Lyon et sa tour de l’horloge, à Paris', 'La gare de Lyon et sa tour de l’horloge.', 'Chabe01', 'CC BY-SA 4.0', 'Fa%C3%A7ade_ouest_Gare_Lyon_Paris_10.jpg'),
      },
      {
        nom: 'Bercy, de la Seine au parc',
        texte: 'Le **parc de Bercy** réunit trois jardins à l’emplacement des **anciens entrepôts de vins**, entre la Seine, Bercy Village et les résidences du quartier. Pelouses, bassins et potagers voisinent avec les immeubles récents : caves, parkings et jardins de résidence se traitent avec le **syndic** ou le **bailleur**.',
        photo: wp12('parc-de-bercy.jpg', 'Un bassin et sa passerelle dans le parc de Bercy, devant des immeubles', 'Un bassin du parc de Bercy, au pied des résidences.', 'DiscoA340', 'CC BY-SA 4.0', 'Pond_in_the_Parc_de_Bercy.jpg'),
      },
      {
        nom: 'Bel-Air, Picpus et le bois de Vincennes',
        texte: 'À l’est, **Bel-Air** et **Picpus** mêlent immeubles anciens, résidences et quelques rues plus calmes jusqu’au **bois de Vincennes** et au lac Daumesnil. Le bois relève de la Ville ; les immeubles et jardins riverains, de leurs propriétaires. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: wp12('lac-daumesnil.jpg', 'Le lac Daumesnil et ses rives boisées dans le bois de Vincennes', 'Le lac Daumesnil, dans le bois de Vincennes.', 'Julien Magne', 'CC BY 2.0', 'Le_Lac_Daumesnil_2010.jpg'),
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Paris 12e (75012) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble ancien : caves, cour, local à poubelles, gaines. Restaurant ou commerce : réserves, cuisine, sous-sol. Rez-de-chaussée : soupiraux et passages de tuyaux.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées sur les soupiraux, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Paris 12e (75012) : les cas que nous rencontrons le plus',
    cas: [
      { t: 'Des rats dans la cave ou la cour d’un immeuble', x: 'Le cas parisien par excellence : nous traitons tout le sous-sol avec le syndic, puis rebouchons soupiraux et passages. La Ville rappelle que ces espaces privés relèvent des propriétaires.' },
      { t: 'Des rongeurs dans un commerce ou un restaurant', x: 'Postes numérotés, plan de localisation, passages hors service, registre et attestation pour vos contrôles d’hygiène.' },
      { t: 'Des souris dans un appartement ancien', x: 'Elles passent par les gaines, les planchers et le pourtour des tuyaux : voir [souris à Paris 12e](/souris/paris-12) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Un rat qui sort des toilettes', x: 'Le réseau d’égouts est leur chemin : voir [rat dans les toilettes](/blog/rat-dans-les-toilettes). Nous traitons la colonie et conseillons la pose d’un clapet par un plombier.' },
      { t: 'Des rats dans le jardin d’une résidence', x: 'Terriers au pied des massifs, près des bacs ou des composts : nous traitons la colonie et conseillons des contenants fermés. Voir [rat dans le compost](/blog/rat-compost).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, Ville de Paris, syndic : qui fait quoi à Paris 12e',
    paras: [
      'L’**article 119** du **règlement sanitaire de Paris** (arrêté du 20 novembre 1979) demande aux **propriétaires** de prendre les mesures pour éviter l’introduction des rongeurs, et aux propriétaires et occupants de vérifier régulièrement leurs locaux. La Ville de Paris le rappelle : dans les jardins, cours, caves et bâtiments privés, la lutte **incombe aux propriétaires**. En copropriété, c’est le **syndic** qui organise le traitement des parties communes.',
      'La Ville agit sur l’espace public par son service **SMASH**, mène des actions dans les égouts et se coordonne avec les bailleurs sociaux. Un rat dans la rue, un square ou le bois se signale avec l’application **DansMaRue**. Locataire, signalez les rats **par écrit** à votre bailleur, avec photos et dates : il doit vous fournir un logement exempt de nuisibles (loi du 6 juillet 1989, article 6).',
      'Nous intervenons aussi tout autour : [Paris 11e](/deratisation/paris-11), [Paris 20e](/deratisation/paris-20), [Paris 4e](/deratisation/paris-4), [Paris 13e](/deratisation/paris-13), [Saint-Mandé](/deratisation/saint-mande) et [Charenton-le-Pont](/deratisation/charenton-le-pont). Tous les arrondissements : [dératisation à Paris](/deratisation/paris).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Paris 12e ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Immeuble, cave ou restaurant : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'La Ville de Paris dératise-t-elle mon immeuble ?', a: 'Non : elle traite l’espace public et les égouts. Dans les cours, caves, jardins et bâtiments privés, la lutte incombe aux propriétaires (règlement sanitaire de Paris, article 119).' },
    { q: 'J’habite près du marché d’Aligre : est-ce que j’ai plus de risques ?', a: 'Un marché alimentaire est une source régulière de nourriture. Les immeubles voisins doivent surtout protéger leurs caves et locaux à poubelles : portes qui ferment, soupiraux grillagés, bacs fermés.' },
    { q: 'Comment signaler un rat dans la rue ou le bois de Vincennes ?', a: 'Avec l’application DansMaRue de la Ville de Paris, qui géolocalise le signalement. Les services municipaux le prennent en charge sur l’espace public.' },
    { q: 'Un rat est sorti de mes toilettes : que faire ?', a: 'Fermez l’abattant, mettez un poids dessus et appelez-nous (voir [rat dans les toilettes](/blog/rat-dans-les-toilettes)). Nous traitons la colonie et vous conseillons sur la pose d’un clapet anti-rongeurs par un plombier.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Paris 12e ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, juste de l’autre côté du bois de Vincennes, souvent le jour même, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [P12_INSEE, P12_WIKI, BERCY_WIKI, PARIS_RATS_V, RSD_PARIS_119, LOI_89, SPF_LEPTO],
}

// ── Paris 11e (27/11/2026) ──
const w11 = wp('paris-11')
REFONTE_DERATISATION['paris-11'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'L’arrondissement le plus dense de Paris, le canal Saint-Martin couvert sous le boulevard Richard-Lenoir, les cours d’artisans du faubourg Saint-Antoine et des centaines de restaurants : dans le 11e, les rats vivent sous les pieds des habitants. Nous les traitons cour par cour, cave par cave.',
  societe: {
    titre: 'Société de dératisation à Paris 11e (75011) : l’arrondissement le plus dense de Paris',
    paras: [
      'Le 11e arrondissement compte **138 170 habitants** sur **3,65 km²**, soit près de **38 000 habitants au km²** : c’est l’arrondissement **le plus densément peuplé de Paris**. Il s’étend entre les places de la **Bastille**, de la **République** et de la **Nation**, sur quatre quartiers administratifs : **Folie-Méricourt**, **Saint-Ambroise**, **Roquette** et **Sainte-Marguerite**.',
      'Il s’est construit autour de deux faubourgs, celui **du Temple** au nord et celui de **Saint-Antoine** au sud, réputé pour ses ébénistes : il en garde de nombreuses **cours** et **passages**. À l’ouest, le **boulevard Richard-Lenoir** recouvre le **canal Saint-Martin** depuis 1860. Immeubles anciens à caves, cours partagées, rues de restaurants et de bars : pour une société de dératisation, le 11e est un terrain dense, où une colonie passe vite d’un immeuble à l’autre.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans le 11e depuis **Saint-Maurice**, 7 jours sur 7.',
      P_AUTRES('paris-11', 'Paris 11e'),
    ],
  },
  chiffres: [
    { valeur: '138 170', texte: 'habitants dans le 11e (population légale Insee), code postal 75011.', source: P_INSEE(11, 'Paris 11e') },
    { valeur: '≈ 38 000', texte: 'habitants au km² : l’arrondissement le plus densément peuplé de Paris.', source: P_WIKI(11, 'densité, quartiers, faubourgs') },
    P_VILLE_CHIFFRE,
    P_LEPTO_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 11e : l’arrondissement secteur par secteur',
    intro: 'Le 11e compte quatre quartiers administratifs : **Folie-Méricourt**, **Saint-Ambroise**, **Roquette** et **Sainte-Marguerite**. Du canal couvert aux cours du faubourg, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le boulevard Richard-Lenoir et le canal couvert',
        texte: 'Sous le terre-plein central du **boulevard Richard-Lenoir**, le **canal Saint-Martin** coule à couvert depuis **1860** ; en surface, squares et le long **marché Bastille**. Eau, déchets alimentaires et immeubles anciens de part et d’autre : caves et locaux à poubelles des immeubles riverains sont nos premiers points de contrôle.',
        photo: w11('marche-bastille.jpg', 'Les structures du marché Bastille sur le terre-plein du boulevard Richard-Lenoir', 'Le terre-plein du boulevard Richard-Lenoir, au-dessus du canal Saint-Martin, un jour de marché.', 'Patrick Nouhailler', 'CC BY-SA 2.0', 'March%C3%A9_Bastille,_boulevard_Richard-Lenoir,_30_June_2012.jpg'),
      },
      {
        nom: 'Oberkampf et la Folie-Méricourt',
        texte: 'La **rue Oberkampf** et ses voisines alignent bars, restaurants et épiceries au pied d’immeubles anciens. Réserves, cuisines, bacs à poubelles sortis le soir : les rongeurs suivent la nourriture. Nous intervenons chez les **restaurateurs** (postes numérotés, registre) et dans les copropriétés au-dessus.',
        photo: w11('rue-oberkampf.jpg', 'La rue Oberkampf, ses commerces et ses immeubles anciens', 'La rue Oberkampf, rue de bars et de restaurants.', 'Philipp Hertzog', 'CC BY-SA 3.0', 'Rue_Oberkampf.jpg'),
      },
      {
        nom: 'Saint-Ambroise et les squares',
        texte: 'Autour de Saint-Ambroise, des squares de quartier comme le **square Maurice-Gardette** sont entourés d’immeubles serrés. Massifs, bacs et pique-niques nourrissent les rats sur l’espace public, que la Ville traite ; les immeubles riverains doivent fermer caves et soupiraux.',
        photo: w11('square-maurice-gardette.jpg', 'L’entrée du square Maurice-Gardette dans le 11e arrondissement', 'L’entrée du square Maurice-Gardette.', 'Mbzt', 'CC BY-SA 4.0', 'P1300957_Paris_XI_square_Maurice-Gardette_rwk.jpg'),
      },
      {
        nom: 'La Roquette, Sainte-Marguerite et les cours du faubourg',
        texte: 'Entre la **rue de la Roquette** et la **rue du Faubourg-Saint-Antoine**, les anciennes **cours d’artisans du bois** et les passages sont devenus logements, ateliers et bureaux. Cours pavées, caves voûtées et vieux réseaux : les rats passent d’une cour à l’autre. Nous traitons avec le syndic l’ensemble des cours concernées. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: w11('rue-de-la-roquette.jpg', 'La rue de la Roquette et ses immeubles, dans le 11e arrondissement', 'La rue de la Roquette.', 'LPLT', 'CC BY-SA 3.0', 'Rue_de_la_Roquette.JPG'),
      },
      {
        nom: 'Voltaire et la place Léon-Blum',
        texte: 'Autour de la **mairie du 11e**, place Léon-Blum, et le long du **boulevard Voltaire** : immeubles haussmanniens, commerces en rez-de-chaussée et parkings souterrains. Locaux à poubelles, caves et gaines techniques : la dératisation se fait en **copropriété**, idéalement avec les immeubles voisins.',
        photo: w11('mairie-du-11e.jpg', 'La mairie du 11e arrondissement vue du boulevard Voltaire', 'La mairie du 11e, place Léon-Blum.', 'FLLL', 'CC BY-SA 3.0', 'Mairie_du_11e_vue_du_Bd_Voltaire.JPG'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 11e', '75011'),
  dératiseur: P_DERATISEUR('à Paris 11e', '75011', { t: 'Des rats dans une cour du faubourg', x: 'Cours pavées, ateliers et caves voûtées communiquent souvent : nous traitons toutes les cours reliées et rebouchons les passages entre elles.' }),
  mairie: P_MAIRIE('à Paris 11e', 'dans la rue, un square ou sur le boulevard Richard-Lenoir', [['paris-12', 'Paris 12e'], ['paris-20', 'Paris 20e'], ['paris-10', 'Paris 10e'], ['paris-3', 'Paris 3e'], ['paris-4', 'Paris 4e']]),
  faq: P_FAQ('à Paris 11e', [
    { q: 'Le canal Saint-Martin couvert fait-il venir les rats ?', a: 'Le canal, couvert depuis 1860 sous le boulevard Richard-Lenoir, et les égouts sont des milieux humides où vit le surmulot ([mode de vie du rat](/blog/rat-mode-de-vie)). Les immeubles riverains doivent surtout protéger caves et soupiraux.' },
    { q: 'J’ai un restaurant rue Oberkampf : quelles obligations ?', a: 'Un plan de lutte contre les nuisibles, avec postes numérotés, plan de localisation et registre des passages, présenté lors des contrôles d’hygiène. Nous le mettons en place ([plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
  ]),
  sources: P_SOURCES(P_INSEE(11, 'Paris 11e'), P_WIKI(11, 'densité, quartiers, faubourgs du Temple et Saint-Antoine'), { label: 'Wikipédia, Boulevard Richard-Lenoir (canal Saint-Martin couvert en 1860, marché Bastille)', url: 'https://fr.wikipedia.org/wiki/Boulevard_Richard-Lenoir' }),
}

// ── Paris 20e (27/11/2026) ──
const w20 = wp('paris-20')
REFONTE_DERATISATION['paris-20'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'Les collines de Belleville et de Ménilmontant, le Père-Lachaise, la Petite Ceinture en tranchée, des immeubles anciens et de grandes résidences : le 20e est l’un des arrondissements les plus peuplés de Paris. Nous y traitons les rats cour par cour, cave par cave.',
  societe: {
    titre: 'Société de dératisation à Paris 20e (75020) : de Belleville à Charonne',
    paras: [
      'Le 20e arrondissement, dit **de Ménilmontant**, compte **185 140 habitants** sur **6 km²**, soit près de **31 000 habitants au km²**. Créé en **1860** par l’annexion d’une partie de Belleville et de Charonne, il réunit quatre quartiers administratifs : **Belleville**, **Saint-Fargeau**, **Père-Lachaise** et **Charonne**.',
      'Ancien faubourg ouvrier et industriel (fonderies, ateliers, chaussure), il mêle aujourd’hui **immeubles anciens**, cours d’ateliers, **grandes résidences** et espaces verts : le **cimetière du Père-Lachaise** (44 hectares), le **parc de Belleville** et la **Petite Ceinture**, ancienne voie ferrée. Pour une société de dératisation, ce sont des caves, des locaux à poubelles, des jardins de résidence et des talus à surveiller.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans le 20e depuis **Saint-Maurice**, 7 jours sur 7.',
      P_AUTRES('paris-20', 'Paris 20e'),
    ],
  },
  chiffres: [
    { valeur: '185 140', texte: 'habitants dans le 20e (population légale Insee), code postal 75020.', source: P_INSEE(20, 'Paris 20e') },
    { valeur: '44 ha', texte: 'pour le cimetière du Père-Lachaise, le plus grand cimetière de Paris intra-muros.', source: { label: 'Wikipédia, Cimetière du Père-Lachaise (superficie)', url: 'https://fr.wikipedia.org/wiki/Cimeti%C3%A8re_du_P%C3%A8re-Lachaise' } },
    P_VILLE_CHIFFRE,
    P_LEPTO_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 20e : l’arrondissement secteur par secteur',
    intro: 'Le 20e compte quatre quartiers administratifs : **Belleville**, **Saint-Fargeau**, **Père-Lachaise** et **Charonne**. Des pentes de Belleville aux pavés de Charonne, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Belleville et la rue de Belleville',
        texte: 'Sur les pentes de la **rue de Belleville** : restaurants, épiceries, marchés et immeubles anciens serrés, souvent avec cours et caves. Réserves, bacs à poubelles et vieux réseaux : nous intervenons chez les **commerçants** et dans les copropriétés, puis rebouchons soupiraux et passages.',
        photo: w20('rue-de-belleville.jpg', 'La rue de Belleville, ses commerces et ses immeubles', 'La rue de Belleville.', 'Aleksandr Zykov', 'CC BY-SA 2.0', 'Rue_de_Belleville_June_2010.jpg'),
      },
      {
        nom: 'Le parc de Belleville et les hauts de Ménilmontant',
        texte: 'Ouvert en **1988** sur une colline autrefois creusée de carrières de gypse, le **parc de Belleville** (4,5 hectares) descend en terrasses vers la ville. Pelouses, massifs et pique-niques : la Ville traite le parc, mais les immeubles riverains doivent fermer caves et locaux à poubelles.',
        photo: w20('parc-de-belleville.jpg', 'Les allées et pelouses en pente du parc de Belleville', 'Le parc de Belleville, ouvert en 1988.', 'Edouard d’Erasme', 'CC BY-SA 4.0', 'Parc_de_Belleville_(Paris,_20th_arrondissement).jpg'),
      },
      {
        nom: 'Le Père-Lachaise et ses abords',
        texte: 'Le **cimetière du Père-Lachaise** couvre **44 hectares** d’allées, d’arbres et de tombeaux. Il relève de la Ville ; les immeubles qui le bordent, de leurs propriétaires. Rez-de-chaussée, caves et cours voisines sont nos points de contrôle. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: w20('pere-lachaise.jpg', 'Une allée pavée bordée de tombeaux au cimetière du Père-Lachaise', 'Une allée du cimetière du Père-Lachaise.', 'MOSSOT', 'CC BY-SA 3.0', 'Cimeti%C3%A8re_du_P%C3%A8re-Lachaise_-_Tombeaux_dispos%C3%A9s_le_long_d%27une_all%C3%A9e.JPG'),
      },
      {
        nom: 'La Petite Ceinture et Saint-Fargeau',
        texte: 'L’ancienne voie ferrée de la **Petite Ceinture** traverse l’arrondissement en tranchée, entre talus boisés et grilles. Végétation, calme et immeubles en surplomb : un abri pour les rongeurs. À l’est, **Saint-Fargeau** aligne résidences et immeubles plus récents : parkings, locaux à poubelles et jardins de résidence se traitent avec le **bailleur** ou le **syndic**.',
        photo: w20('petite-ceinture.jpg', 'La tranchée boisée de la Petite Ceinture vue de la rue des Couronnes', 'La Petite Ceinture vue de la rue des Couronnes.', 'Poissons1957', 'CC BY-SA 4.0', 'Petite_Ceinture_ferroviaire_(Paris_20e)_-_Rue_des_Couronnes.jpg'),
      },
      {
        nom: 'Charonne, de l’église aux grands boulevards',
        texte: 'Autour de **Saint-Germain-de-Charonne**, les rues de l’ancien village gardent maisons basses, jardins et escaliers ; plus au sud, vers le cours de Vincennes, grands immeubles et résidences. Jardinets, composts et caves : nous traitons les terriers et fermons les accès. Voir [rat dans le compost](/blog/rat-compost).',
        photo: w20('saint-germain-de-charonne.jpg', 'L’église Saint-Germain-de-Charonne et son escalier', 'L’église Saint-Germain-de-Charonne, au cœur de l’ancien village.', 'Guilhem Vellut', 'CC BY 2.0', 'Eglise_Saint-Germain_de_Charonne,_Paris_12_March_2016.jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 20e', '75020'),
  dératiseur: P_DERATISEUR('à Paris 20e', '75020', { t: 'Des rats au pied d’une grande résidence', x: 'Locaux à poubelles, parkings et pelouses de résidence : nous traitons avec le bailleur ou le syndic, sur tout l’ensemble, pour éviter que la colonie change simplement de bâtiment.' }),
  mairie: P_MAIRIE('à Paris 20e', 'dans la rue, un square ou le parc de Belleville', [['paris-11', 'Paris 11e'], ['paris-12', 'Paris 12e'], ['paris-19', 'Paris 19e'], ['paris-10', 'Paris 10e'], ['saint-mande', 'Saint-Mandé']]),
  faq: P_FAQ('à Paris 20e', [
    { q: 'J’habite près du Père-Lachaise ou de la Petite Ceinture : ai-je plus de risques ?', a: 'Les grands espaces verts et les talus offrent abri et calme aux rongeurs. Les immeubles riverains doivent surtout protéger caves, soupiraux et locaux à poubelles, et réagir dès les premiers signes.' },
    { q: 'Des rats dans ma résidence : qui doit agir ?', a: 'Le bailleur ou le syndic, pour les parties communes : caves, parkings, locaux à poubelles, espaces verts. Prévenez-le par écrit, avec photos et dates ; nous traitons l’ensemble de la résidence.' },
  ]),
  sources: P_SOURCES(P_INSEE(20, 'Paris 20e'), P_WIKI(20, 'quartiers, annexion de 1860, histoire industrielle'), { label: 'Wikipédia, Parc de Belleville (ouverture en 1988, 4,5 ha, anciennes carrières)', url: 'https://fr.wikipedia.org/wiki/Parc_de_Belleville' }),
}

// ── Paris 13e (27/11/2026) ──
const w13 = wp('paris-13')
REFONTE_DERATISATION['paris-13'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'Les tours et les dalles de l’opération Italie 13, le quartier asiatique et ses commerces de bouche, les pavés de la Butte-aux-Cailles et les nouveaux immeubles de Paris Rive Gauche : dans le 13e, chaque secteur a ses rats. Nous les traitons dalle par dalle, cave par cave.',
  societe: {
    titre: 'Société de dératisation à Paris 13e (75013) : des tours aux pavés de la Butte-aux-Cailles',
    paras: [
      'Le 13e arrondissement compte **181 271 habitants** sur **7,13 km²**, soit plus de **25 000 habitants au km²**. Il réunit quatre quartiers administratifs : **Salpêtrière**, **Gare**, **Maison-Blanche** et **Croulebarbe**. Ancien quartier ouvrier et industriel, il abrite la gare d’Austerlitz, l’hôpital de la Pitié-Salpêtrière, la manufacture des Gobelins et la Bibliothèque nationale de France.',
      'Dans la seconde moitié du XXe siècle, le sud de l’arrondissement a été profondément transformé par l’**opération Italie 13**, inspirée de Le Corbusier : **tours**, **dalles** et parkings souterrains, dont le quartier des **Olympiades**. À l’est, **Paris Rive Gauche**, l’un des plus grands chantiers de France, longe la Seine. Pour une société de dératisation, ce sont des **sous-sols de dalle**, des **locaux à poubelles** collectifs et des **commerces de bouche** à surveiller.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves, parkings et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans le 13e depuis **Saint-Maurice**, de l’autre côté de la Seine, 7 jours sur 7.',
      P_AUTRES('paris-13', 'Paris 13e'),
    ],
  },
  chiffres: [
    { valeur: '181 271', texte: 'habitants dans le 13e (population légale Insee), code postal 75013.', source: P_INSEE(13, 'Paris 13e') },
    { valeur: '4', texte: 'quartiers administratifs : Salpêtrière, Gare, Maison-Blanche et Croulebarbe.', source: P_WIKI(13, 'quartiers, opération Italie 13, Paris Rive Gauche') },
    P_VILLE_CHIFFRE,
    P_LEPTO_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 13e : l’arrondissement secteur par secteur',
    intro: 'Le 13e compte quatre quartiers administratifs : **Salpêtrière**, **Gare**, **Maison-Blanche** et **Croulebarbe**. Des tours des Olympiades aux pavés de la Butte-aux-Cailles, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les tours, les dalles et les Olympiades',
        texte: 'Héritage de l’**opération Italie 13** : tours d’habitation, **dalles** piétonnes et commerces posés au-dessus de **parkings** et de voies de livraison. Sous la dalle, gaines, vide-ordures, locaux techniques et poubelles forment un réseau où les rats circulent à l’abri. Nous traitons avec le **syndic** ou le **bailleur**, niveau par niveau.',
        photo: w13('tours-du-13e.jpg', 'Des tours d’habitation et une dalle piétonne dans le sud du 13e arrondissement', 'Tours et dalle dans le sud du 13e.', 'besopha', 'CC BY-SA 2.0', 'Les_tours_de_Paris_13.jpg'),
      },
      {
        nom: 'Le quartier asiatique et l’avenue de Choisy',
        texte: 'Entre l’**avenue de Choisy** et l’avenue d’Ivry, le **quartier asiatique** concentre restaurants, épiceries et supermarchés. Réserves, chambres froides, livraisons et déchets alimentaires : nous mettons en place des **plans de lutte** avec postes numérotés et registre. Les immeubles d’habitation au-dessus des parkings se traitent avec le syndic.',
        photo: w13('parc-de-choisy.jpg', 'Entrée de parking et résidences dans l’allée du Parc-de-Choisy', 'L’allée du Parc-de-Choisy : résidences et entrées de parkings souterrains.', 'Ordifana75', 'CC BY-SA 3.0', 'Paris_13e_-_All%C3%A9e_du_Parc-de-Choisy_-_vue_ouest.jpg'),
      },
      {
        nom: 'La Butte-aux-Cailles',
        texte: 'Le « sommet » du 13e, à une soixantaine de mètres d’altitude : rues pavées, **maisons basses**, petits immeubles, bars et restaurants. Jardinets, cours et caves anciennes : les rats passent par les soupiraux et les réseaux. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: w13('butte-aux-cailles.jpg', 'La rue pavée de la Butte-aux-Cailles et ses terrasses', 'La rue de la Butte-aux-Cailles.', 'Ordifana75', 'CC BY-SA 3.0', 'Paris_13e_-_Rue_de_la_Butte-aux-Cailles_-_vue_est_4.jpg'),
      },
      {
        nom: 'Paris Rive Gauche et la Bibliothèque nationale',
        texte: 'Le long de la Seine, autour de la **Bibliothèque François-Mitterrand**, le quartier **Paris Rive Gauche** aligne immeubles récents, bureaux, universités et restaurants, séparés du reste de l’arrondissement par les voies ferrées. Parkings, locaux à poubelles et rez-de-chaussée commerciaux : la prévention se fait dès la livraison des bâtiments.',
        photo: w13('bnf-esplanade.jpg', 'L’esplanade de la Bibliothèque nationale de France et les immeubles de Paris Rive Gauche', 'L’esplanade de la Bibliothèque François-Mitterrand et Paris Rive Gauche.', 'Romainbehar', 'CC0', 'Paris_13e_-_Biblioth%C3%A8que_nationale_de_France_-_Site_Fran%C3%A7ois_Mitterrand_-_Esplanade.jpeg'),
      },
      {
        nom: 'Le parc Kellermann et Maison-Blanche',
        texte: 'Au sud, près du boulevard périphérique, le **parc Kellermann**, son plan d’eau et ses grands arbres côtoient les tours et les résidences de **Maison-Blanche**. La Ville traite le parc ; les résidences voisines doivent surveiller pelouses, locaux à poubelles et parkings. Voir [rat dans le compost](/blog/rat-compost).',
        photo: w13('parc-kellermann.jpg', 'Le plan d’eau du parc Kellermann et une tour à l’arrière-plan', 'Le plan d’eau du parc Kellermann.', 'Guilhem Vellut', 'CC BY 2.0', 'Pond_@_Parc_Kellerman_@_Paris_(30550528462).jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 13e', '75013'),
  dératiseur: P_DERATISEUR('à Paris 13e', '75013', { t: 'Des rats sous une dalle ou dans un parking', x: 'Locaux techniques, vide-ordures, gaines et parkings communiquent : nous traitons tout le sous-sol avec le syndic ou le bailleur, puis fermons les accès entre niveaux.' }),
  mairie: P_MAIRIE('à Paris 13e', 'dans la rue, sur une dalle publique ou dans un parc', [['paris-5', 'Paris 5e'], ['paris-14', 'Paris 14e'], ['paris-12', 'Paris 12e'], ['ivry-sur-seine', 'Ivry-sur-Seine'], ['le-kremlin-bicetre', 'Le Kremlin-Bicêtre'], ['gentilly', 'Gentilly']]),
  faq: P_FAQ('à Paris 13e', [
    { q: 'Des rats sous la dalle de ma tour : qui doit agir ?', a: 'Le syndic ou le bailleur, pour les parties communes : parkings, locaux à poubelles, vide-ordures et locaux techniques. La dalle publique relève de la Ville. Signalez le problème par écrit, avec photos.' },
    { q: 'J’ai un restaurant avenue de Choisy : quelles obligations ?', a: 'Un plan de lutte contre les nuisibles, avec postes numérotés, plan de localisation et registre des passages, présenté lors des contrôles d’hygiène. Nous le mettons en place ([plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
  ]),
  sources: P_SOURCES(P_INSEE(13, 'Paris 13e'), P_WIKI(13, 'quartiers, opération Italie 13, Olympiades, Butte-aux-Cailles, Paris Rive Gauche')),
}

// ── Paris 16e (27/11/2026, demande de l'utilisateur : « optimise à fond le 16e ») : 6 secteurs, 2 codes postaux ──
const w16 = wp('paris-16')
const BOULOGNE_BOIS: Source = { label: 'Wikipédia, Bois de Boulogne (846 hectares, lacs Inférieur et Supérieur, annexion de 1925 et 1929)', url: 'https://fr.wikipedia.org/wiki/Bois_de_Boulogne' }
REFONTE_DERATISATION['paris-16'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'Le bois de Boulogne et ses 846 hectares, les jardins du Trocadéro et du Ranelagh, les villas d’Auteuil, les hôtels particuliers et les immeubles haussmanniens à caves : le 16e est l’arrondissement le plus vert de Paris, et les rats le savent. Nous les traitons villa par villa, cave par cave, en 75016 comme en 75116.',
  societe: {
    titre: 'Société de dératisation à Paris 16e (75016, 75116) : du Trocadéro au bois de Boulogne',
    paras: [
      'Le 16e arrondissement, dit **de Passy**, compte **159 386 habitants** sur **16,4 km²** en comptant le **bois de Boulogne** (846 hectares), qui en fait intégralement partie : hors bois, la densité avoisine **20 000 habitants au km²**. C’est le **seul arrondissement de Paris à avoir deux codes postaux** : **75016** au sud et **75116** au nord. Il réunit quatre quartiers administratifs : **Auteuil**, **la Muette**, **Porte-Dauphine** et **Chaillot**.',
      'Il est né en **1860** de l’annexion des villages d’**Auteuil**, de **Passy** et d’une partie de **Chaillot** ; Auteuil était encore en grande partie rural à cette date, puis s’est couvert de lotissements jusqu’à l’entre-deux-guerres. Le résultat : un arrondissement résidentiel où se côtoient **immeubles haussmanniens** à caves, **hôtels particuliers**, **villas** et **résidences fermées** avec jardins, ambassades, grandes avenues plantées et le **bois de Boulogne** tout le long de l’ouest.',
      'Pour une société de dératisation, le 16e, ce sont des **jardins privés** et des **cours** plantées, des **caves** profondes, des **parkings** d’immeubles, des **cuisines** de restaurants et d’ambassades, et des immeubles en lisière du bois et des jardins publics. La **Ville de Paris** traite l’espace public ; dans les jardins, cours, caves et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans tout le 16e, 7 jours sur 7, avec **discrétion** : véhicule banalisé sur demande, intervention planifiée avec le gardien ou le syndic.',
      P_AUTRES('paris-16', 'Paris 16e'),
    ],
  },
  chiffres: [
    { valeur: '159 386', texte: 'habitants dans le 16e (population légale Insee), codes postaux 75016 et 75116.', source: P_INSEE(16, 'Paris 16e') },
    { valeur: '846 ha', texte: 'pour le bois de Boulogne, entièrement situé dans le 16e : plus de la moitié de la surface de l’arrondissement.', source: BOULOGNE_BOIS },
    { valeur: '2', texte: 'codes postaux, 75016 et 75116 : le 16e est le seul arrondissement de Paris dans ce cas.', source: P_WIKI(16, 'quartiers, codes postaux 75016 et 75116, villages d’Auteuil, Passy et Chaillot') },
    P_VILLE_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 16e : l’arrondissement secteur par secteur',
    intro: 'Le 16e compte quatre quartiers administratifs : **Auteuil**, **la Muette**, **Porte-Dauphine** et **Chaillot**. Des jardins du Trocadéro aux villas d’Auteuil, voici ce que chacun de ses six grands secteurs implique pour une dératisation.',
    zones: [
      {
        nom: 'Chaillot et le Trocadéro (75116)',
        texte: 'Autour des **jardins du Trocadéro**, face à la tour Eiffel, et de l’avenue Kléber : grands immeubles haussmanniens, musées, hôtels, restaurants et ambassades. Les jardins et leurs bassins relèvent de la Ville ; les immeubles riverains, eux, doivent surveiller caves, cours de service et locaux à poubelles, où les rats trouvent abri et nourriture. Nous intervenons en **copropriété**, dans les **hôtels** et les **cuisines professionnelles**.',
        photo: w16('jardins-du-trocadero.jpg', 'Les jardins et les fontaines du Trocadéro vus d’en haut', 'Les jardins et les fontaines du Trocadéro, quartier de Chaillot.', 'Mario Sánchez Prada', 'CC BY-SA 2.0', 'Fontaines_du_Trocad%C3%A9ro_6_October_2009.jpg'),
      },
      {
        nom: 'Porte-Dauphine et l’avenue Foch (75116)',
        texte: 'L’**avenue Foch**, la plus large de Paris, est bordée de **pelouses** et de contre-allées plantées, devant des immeubles cossus et des hôtels particuliers qui mènent au bois de Boulogne. Grands sous-sols, parkings, jardins sur rue et locaux de service : nous traitons tout le bâtiment avec le **gestionnaire** ou le **syndic**, puis rebouchons les passages.',
        photo: w16('avenue-foch.jpg', 'Une contre-allée de l’avenue Foch, ses pelouses et ses immeubles haussmanniens', 'Une contre-allée de l’avenue Foch, côté pelouses.', 'Polymagou', 'CC BY-SA 4.0', 'Avenue_Foch,_Paris_16e_7.jpg'),
      },
      {
        nom: 'La Muette, Passy et le jardin du Ranelagh (75016)',
        texte: 'Autour de la **rue de Passy**, de la Muette et du **jardin du Ranelagh** : commerces de bouche, marchés, immeubles anciens et cours plantées. Le jardin relève de la Ville ; les immeubles qui le bordent doivent fermer caves et soupiraux, et les commerçants tenir un **plan de lutte** contre les rongeurs.',
        photo: w16('jardin-du-ranelagh.jpg', 'Les grands arbres et l’aire de jeux du jardin du Ranelagh', 'Le jardin du Ranelagh, à la Muette.', 'Polymagou', 'CC BY-SA 4.0', 'Jardin_du_Ranelagh,_Paris_16e_49.jpg'),
      },
      {
        nom: 'Le bois de Boulogne et ses lisières',
        texte: 'Avec ses **846 hectares**, ses lacs Inférieur et Supérieur, le Jardin d’acclimatation, Roland-Garros et les hippodromes, le **bois de Boulogne** est un réservoir de faune. Il relève de la Ville de Paris ; les maisons, résidences et immeubles qui le bordent doivent protéger **jardins**, **garages** et **vides sanitaires**. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: w16('lac-inferieur.jpg', 'Le lac Inférieur du bois de Boulogne et ses rives boisées', 'Le lac Inférieur, dans le bois de Boulogne.', 'BikerNormand', 'CC BY-SA 2.0', 'Lac_Inf%C3%A9rieur_du_Bois_de_Boulogne,_Paris_26_August_2015.jpg'),
      },
      {
        nom: 'Le vieil Auteuil et la rue d’Auteuil (75016)',
        texte: 'L’ancien village d’**Auteuil** garde ses rues étroites, ses placettes plantées, ses petits immeubles et ses maisons avec jardin. Jardinets, composts, caves anciennes et réseaux : les rats creusent au pied des murs et entrent par les soupiraux. Nous traitons les terriers et fermons les accès. Voir [rat dans le compost](/blog/rat-compost).',
        photo: w16('rue-d-auteuil.jpg', 'Une placette plantée au croisement de la rue d’Auteuil et de la rue du Buis', 'La rue d’Auteuil au croisement de la rue du Buis, dans le vieil Auteuil.', 'Polymagou', 'CC BY-SA 4.0', 'Rue_d%27Auteuil,_rue_du_Buis,_Paris_16e_1.jpg'),
      },
      {
        nom: 'Les villas et résidences fermées d’Auteuil (75016)',
        texte: 'La **villa Montmorency**, la plus grande résidence fermée de l’arrondissement, et d’autres villas privées alignent maisons, jardins, haies et dépendances. Les voies privées relèvent des copropriétaires : la dératisation s’y organise à l’échelle de la **villa entière**, avec le syndic ou l’association des propriétaires, sinon les rats passent d’un jardin à l’autre.',
        photo: w16('villa-montmorency.jpg', 'L’entrée de la villa Montmorency, entre une maison en brique et un immeuble haussmannien', 'L’entrée de la villa Montmorency, la plus grande résidence fermée du 16e.', 'Mbzt', 'CC BY-SA 3.0', 'P1230896_Paris_XVI_villa_Montmorency_rwk.jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 16e', '75016, 75116'),
  dératiseur: P_DERATISEUR('à Paris 16e', '75016, 75116', { t: 'Des rats dans le jardin d’une villa ou d’un hôtel particulier', x: 'Terriers au pied des haies, sous un abri ou près du compost, passages vers le garage ou le vide sanitaire : nous traitons la colonie, coordonnons avec les jardins voisins et fermons les accès. Intervention discrète, planifiée avec vous ou votre gardien.' }),
  mairie: P_MAIRIE('à Paris 16e', 'dans la rue, un jardin public ou le bois de Boulogne', [['paris-17', 'Paris 17e'], ['paris-8', 'Paris 8e'], ['paris-15', 'Paris 15e'], ['paris-7', 'Paris 7e'], ['boulogne-billancourt', 'Boulogne-Billancourt'], ['neuilly-sur-seine', 'Neuilly-sur-Seine'], ['issy-les-moulineaux', 'Issy-les-Moulineaux']]),
  faq: P_FAQ('à Paris 16e', [
    { q: 'Quel code postal pour une dératisation dans le 16e : 75016 ou 75116 ?', a: 'Les deux : le 16e est le seul arrondissement de Paris à avoir deux codes postaux, 75016 au sud (Auteuil, Passy) et 75116 au nord (Chaillot, Porte-Dauphine). Nous intervenons partout, au même tarif.' },
    { q: 'J’habite près du bois de Boulogne : ai-je plus de risques ?', a: 'Les grands espaces verts offrent abri et nourriture aux rongeurs, et les jardins voisins en profitent. Fermez composts et poubelles, rentrez croquettes et graines, grillagez soupiraux et vides sanitaires, et faites traiter dès les premiers terriers.' },
    { q: 'Des rats dans une villa privée : qui doit agir ?', a: 'Chaque propriétaire chez lui, mais le traitement n’est efficace qu’à l’échelle de la villa entière : syndic ou association des copropriétaires organise une intervention commune sur les jardins, la voie privée et les locaux partagés.' },
    { q: 'Pouvez-vous intervenir discrètement ?', a: 'Oui : véhicule banalisé sur demande, rendez-vous planifié avec vous, le gardien ou le syndic, postes discrets et sécurisés. L’attestation d’intervention vous est remise par e-mail.' },
  ]),
  sources: P_SOURCES(P_INSEE(16, 'Paris 16e'), P_WIKI(16, 'quartiers, codes postaux 75016 et 75116, villages d’Auteuil, Passy et Chaillot, villa Montmorency'), BOULOGNE_BOIS),
}

// ── Paris 15e (27/11/2026) ──
const w15 = wp('paris-15')
REFONTE_DERATISATION['paris-15'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'L’arrondissement le plus peuplé de Paris : les tours du Front de Seine, la Petite Ceinture, deux grands parcs nés d’anciens abattoirs et d’anciennes usines, des rues commerçantes et des milliers de caves. Dans le 15e, nous traitons les rats immeuble par immeuble, quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Paris 15e (75015) : l’arrondissement le plus peuplé de Paris',
    paras: [
      'Le 15e arrondissement, dit **de Vaugirard**, compte **229 713 habitants** sur **8,47 km²**, soit plus de **27 000 habitants au km²** : c’est **l’arrondissement le plus peuplé de Paris**. Il réunit quatre quartiers administratifs : **Saint-Lambert**, **Necker**, **Grenelle** et **Javel**, et comprend l’**île aux Cygnes**, sur la Seine.',
      'Né en **1860** de l’annexion de Vaugirard et de Grenelle, il a longtemps été industriel : les **abattoirs de Vaugirard** (1894-1974) sont devenus le **parc Georges-Brassens**, et les **usines Citroën** de Javel le **parc André-Citroën**, inauguré en 1992. Le **Front de Seine** a ajouté ses tours et sa dalle, et l’ancienne **Petite Ceinture** est devenue une promenade en 2013. Pour une société de dératisation, ce sont des **caves** d’immeubles haussmanniens et des années 1930, des **parkings** sous dalle, des **commerces de bouche** et des **jardins** à surveiller.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves, parkings et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans tout le 15e, 7 jours sur 7.',
      P_AUTRES('paris-15', 'Paris 15e'),
    ],
  },
  chiffres: [
    { valeur: '229 713', texte: 'habitants dans le 15e (population légale Insee), code postal 75015 : le plus peuplé des 20 arrondissements.', source: P_INSEE(15, 'Paris 15e') },
    { valeur: '1894-1974', texte: 'les abattoirs de Vaugirard, remplacés par le parc Georges-Brassens.', source: { label: 'Wikipédia, Parc Georges-Brassens (anciens abattoirs de Vaugirard)', url: 'https://fr.wikipedia.org/wiki/Parc_Georges-Brassens' } },
    P_VILLE_CHIFFRE,
    P_LEPTO_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 15e : l’arrondissement secteur par secteur',
    intro: 'Le 15e compte quatre quartiers administratifs : **Saint-Lambert**, **Necker**, **Grenelle** et **Javel**. Des tours du Front de Seine aux rails de la Petite Ceinture, voici ce que chacun de ses grands secteurs implique pour une dératisation.',
    zones: [
      {
        nom: 'Le Front de Seine et Beaugrenelle',
        texte: 'Les **tours du Front de Seine** reposent sur une **dalle** qui couvre parkings, voies de livraison et locaux techniques, à côté du centre commercial de Beaugrenelle. Sous la dalle, gaines, vide-ordures et poubelles collectives forment un réseau abrité. Nous traitons avec le **syndic** ou le gestionnaire, niveau par niveau, puis fermons les passages.',
        photo: w15('front-de-seine.jpg', 'Les tours du Front de Seine au bord de la Seine, avec la tour Eiffel au loin', 'Les tours du Front de Seine, quartier de Grenelle.', 'Jean-Christophe Benoist', 'CC BY 3.0', 'Front_de_Seine_-_Paris_15.jpg'),
      },
      {
        nom: 'L’île aux Cygnes et les quais',
        texte: 'L’**allée des Cygnes**, sur l’île du même nom, file entre le pont de Bir-Hakeim et le pont de Grenelle. Berges, végétation et péniches : les rats longent la Seine. Les immeubles des quais doivent surtout protéger **caves**, **parkings** et **locaux à poubelles**.',
        photo: w15('allee-des-cygnes.jpg', 'L’allée des Cygnes plantée d’arbres sur l’île aux Cygnes', 'L’allée des Cygnes, sur l’île aux Cygnes.', 'Guilhem Vellut', 'CC BY 2.0', 'All%C3%A9e_des_Cygnes,_Ile_aux_Cygnes,_Paris_7_February_2016.jpg'),
      },
      {
        nom: 'Javel et le parc André-Citroën',
        texte: 'Sur l’ancien site des **usines Citroën**, le **parc André-Citroën** (inauguré en 1992) aligne pelouses, serres et bassins, entouré d’immeubles récents et de bureaux. Le parc relève de la Ville ; les résidences voisines, avec leurs jardins et leurs parkings, de leurs syndics. Voir [rat dans le compost](/blog/rat-compost).',
        photo: w15('parc-andre-citroen.jpg', 'Les serres vitrées et les bassins du parc André-Citroën', 'Les serres du parc André-Citroën, à Javel.', 'Free On Line Photos', 'Utilisation libre', 'Serres_Parc-Andr%C3%A9-Citro%C3%ABn-Paris.jpg'),
      },
      {
        nom: 'La rue du Commerce et Grenelle',
        texte: 'La **rue du Commerce** et les rues voisines de Grenelle alignent boutiques, boulangeries, restaurants et marchés sous des immeubles anciens. Réserves, cuisines et bacs à poubelles attirent les rongeurs : nous intervenons chez les **commerçants** (postes numérotés, registre) et dans les copropriétés au-dessus.',
        photo: w15('rue-du-commerce.jpg', 'La rue du Commerce, ses commerces et ses immeubles anciens', 'La rue du Commerce, quartier de Grenelle.', 'Guilhem Vellut', 'CC BY 2.0', 'Rue_du_Commerce_@_Paris_(31540644226).jpg'),
      },
      {
        nom: 'Vaugirard et le parc Georges-Brassens',
        texte: 'Les **abattoirs de Vaugirard** ont fonctionné de **1894 à 1974** ; le **parc Georges-Brassens** en garde le beffroi du marché à la criée et la halle aux chevaux. Autour, Saint-Lambert aligne immeubles des années 1930, résidences et cours. Caves, locaux à poubelles et jardins de résidence sont nos points de contrôle.',
        photo: w15('parc-georges-brassens.jpg', 'Le beffroi de l’ancien marché aux bestiaux dans le parc Georges-Brassens', 'Le beffroi de l’ancien marché, parc Georges-Brassens.', 'Guilhem Vellut', 'CC BY 2.0', 'Beffroi_de_l%27ancien_march%C3%A9_@_Parc_Georges_Brassens_@_Paris_(30158472663).jpg'),
      },
      {
        nom: 'La Petite Ceinture du 15e',
        texte: 'L’ancienne voie ferrée de la **Petite Ceinture**, ouverte en promenade en **2013**, longe le sud-ouest de l’arrondissement, entre talus, murs et immeubles en surplomb. Végétation et calme : un abri pour les rongeurs. Les immeubles riverains doivent fermer soupiraux, caves et locaux à poubelles. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: w15('petite-ceinture.jpg', 'Les rails de la Petite Ceinture devenue promenade, au pied des immeubles du 15e', 'La promenade de la Petite Ceinture du 15e.', 'Myrabella', 'CC BY-SA 3.0', 'Paris_15e_Petite_Ceinture_promenade.jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 15e', '75015'),
  dératiseur: P_DERATISEUR('à Paris 15e', '75015', { t: 'Des rats sous la dalle du Front de Seine ou dans un parking', x: 'Locaux techniques, vide-ordures, gaines et parkings communiquent : nous traitons tout le sous-sol avec le syndic ou le gestionnaire, puis fermons les accès entre niveaux.' }),
  mairie: P_MAIRIE('à Paris 15e', 'dans la rue, un parc ou sur la Petite Ceinture', [['paris-7', 'Paris 7e'], ['paris-14', 'Paris 14e'], ['paris-16', 'Paris 16e'], ['paris-6', 'Paris 6e'], ['issy-les-moulineaux', 'Issy-les-Moulineaux'], ['vanves', 'Vanves'], ['malakoff', 'Malakoff']]),
  faq: P_FAQ('à Paris 15e', [
    { q: 'La Ville de Paris a-t-elle mené une opération contre les rats dans le 15e ?', a: 'Oui : en 2025, le square du Docteur-Calmette, quartier Périchaux-Brançion, a été l’un des quatre sites pilotes de l’opération « Rats 360° » (rebouchage des terriers, réduction des zones de nichage, sensibilisation). Elle concerne l’espace public ; les caves et cours privées restent à la charge des propriétaires.' },
    { q: 'Des rats sous la dalle de ma tour : qui doit agir ?', a: 'Le syndic ou le gestionnaire, pour les parties communes : parkings, locaux à poubelles, vide-ordures et locaux techniques. La dalle publique relève de la Ville. Signalez le problème par écrit, avec photos.' },
    { q: 'J’habite près de la Petite Ceinture ou d’un parc : ai-je plus de risques ?', a: 'Les talus, la végétation et les grands parcs offrent abri et nourriture. Les immeubles riverains doivent surtout protéger caves, soupiraux et locaux à poubelles, et réagir dès les premiers signes.' },
  ]),
  sources: P_SOURCES(P_INSEE(15, 'Paris 15e'), P_WIKI(15, 'arrondissement le plus peuplé, quartiers, abattoirs, Petite Ceinture, Front de Seine'), { label: 'Wikipédia, Parc André-Citroën (anciennes usines Citroën de Javel, inauguré en 1992)', url: 'https://fr.wikipedia.org/wiki/Parc_Andr%C3%A9-Citro%C3%ABn' }),
}

// ── Paris 17e (27/11/2026) ──
const w17 = wp('paris-17')
REFONTE_DERATISATION['paris-17'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'Les immeubles haussmanniens des Ternes et de la Plaine-Monceau, le village des Batignolles et son square, le nouveau quartier Clichy-Batignolles et son grand parc : le 17e mêle caves anciennes, jardins et parkings récents. Nous y traitons les rats immeuble par immeuble.',
  societe: {
    titre: 'Société de dératisation à Paris 17e (75017) : des Ternes aux Batignolles',
    paras: [
      'Le 17e arrondissement, dit **de Batignolles-Monceau**, compte **159 212 habitants** sur **5,66 km²**, soit plus de **28 000 habitants au km²**. Très étendu d’ouest en est, il réunit quatre quartiers administratifs : **Ternes**, **Plaine-de-Monceaux**, **Batignolles** et **Épinettes**.',
      'Il est né en **1860** de l’annexion de la commune de Batignolles-Monceau et des Ternes, qui dépendaient de Neuilly. À l’ouest, **immeubles haussmanniens** et avenues commerçantes comme l’**avenue des Ternes** ; à l’est, l’ancien **village des Batignolles** et les Épinettes ; au nord, le quartier **Clichy-Batignolles**, construit sur d’anciens terrains ferroviaires autour du **parc Martin-Luther-King**. Pour une société de dératisation, ce sont des **caves** anciennes, des **cours**, des **parkings** récents et des **commerces de bouche** à surveiller.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves, parkings et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans tout le 17e, 7 jours sur 7.',
      P_AUTRES('paris-17', 'Paris 17e'),
    ],
  },
  chiffres: [
    { valeur: '159 212', texte: 'habitants dans le 17e (population légale Insee), code postal 75017.', source: P_INSEE(17, 'Paris 17e') },
    { valeur: '4', texte: 'quartiers administratifs : Ternes, Plaine-de-Monceaux, Batignolles et Épinettes.', source: P_WIKI(17, 'quartiers, annexion de 1860, Clichy-Batignolles') },
    P_VILLE_CHIFFRE,
    P_LEPTO_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 17e : l’arrondissement secteur par secteur',
    intro: 'Le 17e compte quatre quartiers administratifs : **Ternes**, **Plaine-de-Monceaux**, **Batignolles** et **Épinettes**. Des avenues haussmanniennes au parc Martin-Luther-King, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les Ternes et l’avenue des Ternes',
        texte: 'L’**avenue des Ternes**, très commerçante, et les rues voisines alignent **immeubles haussmanniens**, restaurants, marchés et commerces de bouche, à quelques minutes de l’Étoile. Caves, cours de service et locaux à poubelles : nous intervenons en **copropriété** et chez les **commerçants** (postes numérotés, registre).',
        photo: w17('avenue-des-ternes.jpg', 'L’avenue des Ternes bordée d’arbres et d’immeubles haussmanniens', 'L’avenue des Ternes.', 'Thomas Sauzedde', 'CC BY 2.0', 'Avenue_des_Ternes,_Paris_August_2011.jpg'),
      },
      {
        nom: 'La Plaine-Monceau, aux portes du parc',
        texte: 'Entre le boulevard Malesherbes et l’avenue de Wagram, la **Plaine-Monceau** aligne hôtels particuliers et grands immeubles en pierre de taille jusqu’au **parc Monceau** (8,25 hectares, dans le 8e). Grands sous-sols, cours plantées et jardins privés : nous traitons tout le bâtiment avec le syndic ou le gestionnaire.',
        photo: w17('rue-de-prony.jpg', 'La rue de Prony et la rotonde du parc Monceau au bout de la rue', 'La rue de Prony, avec la rotonde du parc Monceau au fond.', 'Mbzt', 'CC BY 3.0', 'P1050397_Paris_XVII_rue_de_Prony-parc_Monceau_rwk.JPG'),
      },
      {
        nom: 'Le village des Batignolles',
        texte: 'Autour de l’église Sainte-Marie et de la **place du Docteur-Félix-Lobligeois**, l’ancien village garde ses petites rues, ses immeubles anciens, ses cafés et ses commerces. Caves voûtées, cours et réseaux anciens : les rats passent d’un immeuble à l’autre. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: w17('place-lobligeois.jpg', 'La place du Docteur-Félix-Lobligeois et ses arbres, au cœur des Batignolles', 'La place du Docteur-Félix-Lobligeois, au cœur du village des Batignolles.', 'Mbzt', 'CC BY-SA 3.0', 'P1160935_Paris_XVII_place_du_Docteur_F%C3%A9lix_Lobligeois_rwk.jpg'),
      },
      {
        nom: 'Le square des Batignolles',
        texte: 'Avec sa pièce d’eau, ses rocailles et ses massifs, le **square des Batignolles** longe les voies ferrées de Saint-Lazare. Le square relève de la Ville ; les immeubles qui le bordent doivent fermer caves, soupiraux et locaux à poubelles, surtout côté voies.',
        photo: w17('square-des-batignolles.jpg', 'Les massifs fleuris et les grands arbres du square des Batignolles', 'Le square des Batignolles.', 'Georges Seguin (Okki)', 'CC BY-SA 3.0', 'Square_des_Batignolles_20060815_05.jpg'),
      },
      {
        nom: 'Clichy-Batignolles et le parc Martin-Luther-King',
        texte: 'Sur d’**anciens terrains ferroviaires**, le quartier **Clichy-Batignolles** a fait pousser immeubles récents, bureaux et le palais de justice autour du **parc Martin-Luther-King**. Pelouses, bassins, jardins partagés et grands parkings souterrains : la prévention se joue dès la livraison des bâtiments, avec le **syndic** ou le **bailleur**. Voir [rat dans le compost](/blog/rat-compost).',
        photo: w17('parc-martin-luther-king.jpg', 'Des cerisiers en fleur dans le parc Martin-Luther-King, devant les immeubles neufs', 'Le parc Martin-Luther-King, au centre de Clichy-Batignolles.', 'Contrepoints.org', 'CC BY-SA 4.0', 'Cerisiers_en_fleur_au_Parc_Martin_Luther_King_(Clichy-Batignolles).jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 17e', '75017'),
  dératiseur: P_DERATISEUR('à Paris 17e', '75017', { t: 'Des rats dans un immeuble neuf de Clichy-Batignolles', x: 'Parkings, locaux à poubelles et gaines encore mal fermés : nous traitons avec le syndic ou le bailleur, puis faisons reboucher les passages et poser des grilles. Plus tôt on agit, plus vite c’est réglé.' }),
  mairie: P_MAIRIE('à Paris 17e', 'dans la rue, un square ou le parc Martin-Luther-King', [['paris-8', 'Paris 8e'], ['paris-16', 'Paris 16e'], ['paris-18', 'Paris 18e'], ['levallois-perret', 'Levallois-Perret'], ['clichy', 'Clichy'], ['neuilly-sur-seine', 'Neuilly-sur-Seine']]),
  faq: P_FAQ('à Paris 17e', [
    { q: 'Un immeuble neuf peut-il avoir des rats ?', a: 'Oui : un chantier déplace les colonies, et parkings, gaines et locaux à poubelles neufs sont parfois mal fermés. Le syndic ou le bailleur doit faire traiter les parties communes et reboucher les passages.' },
    { q: 'J’habite près du square des Batignolles ou des voies ferrées : ai-je plus de risques ?', a: 'Les talus, les voies et les espaces verts offrent abri et calme aux rongeurs. Les immeubles riverains doivent surtout protéger caves, soupiraux et locaux à poubelles.' },
  ]),
  sources: P_SOURCES(P_INSEE(17, 'Paris 17e'), P_WIKI(17, 'quartiers, annexion de 1860, Ternes, Batignolles, Clichy-Batignolles'), { label: 'Wikipédia, Parc Monceau (8,25 hectares)', url: 'https://fr.wikipedia.org/wiki/Parc_Monceau' }),
}

// ── Paris 18e (27/11/2026) ──
const w18 = wp('paris-18')
REFONTE_DERATISATION['paris-18'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'La butte Montmartre et ses anciennes carrières de plâtre, le cimetière de Montmartre, les marchés de la Goutte-d’Or, les anciens terrains ferroviaires de la Chapelle : le 18e est l’un des arrondissements les plus denses de Paris. Nous y traitons les rats cour par cour, cave par cave.',
  societe: {
    titre: 'Société de dératisation à Paris 18e (75018) : de Montmartre à la Chapelle',
    paras: [
      'Le 18e arrondissement, dit **des Buttes-Montmartre**, compte **183 127 habitants** sur **5,99 km²**, soit plus de **30 000 habitants au km²**. Il réunit quatre quartiers administratifs : **Grandes-Carrières**, **Clignancourt**, **Goutte-d’Or** et **la Chapelle**.',
      'Créé en **1860** à partir de Montmartre et de la Chapelle, il garde l’empreinte des **carrières de plâtre** qui creusaient la butte : le **cimetière de Montmartre** (11 hectares) a été installé sur l’une d’elles. Butte et Sacré-Cœur, rues commerçantes et marchés de la **Goutte-d’Or**, immeubles anciens serrés, grandes résidences et anciens terrains ferroviaires vers la Chapelle : pour une société de dératisation, ce sont des **caves**, des **cours**, des **locaux à poubelles** et des **commerces de bouche** à surveiller.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans tout le 18e, 7 jours sur 7.',
      P_AUTRES('paris-18', 'Paris 18e'),
    ],
  },
  chiffres: [
    { valeur: '183 127', texte: 'habitants dans le 18e (population légale Insee), code postal 75018.', source: P_INSEE(18, 'Paris 18e') },
    { valeur: '11 ha', texte: 'pour le cimetière de Montmartre, installé sur d’anciennes carrières de plâtre.', source: { label: 'Wikipédia, Cimetière de Montmartre (superficie, anciennes carrières de plâtre)', url: 'https://fr.wikipedia.org/wiki/Cimeti%C3%A8re_de_Montmartre' } },
    P_VILLE_CHIFFRE,
    P_LEPTO_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 18e : l’arrondissement secteur par secteur',
    intro: 'Le 18e compte quatre quartiers administratifs : **Grandes-Carrières**, **Clignancourt**, **Goutte-d’Or** et **la Chapelle**. Du sommet de la butte aux jardins d’Éole, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'La butte Montmartre et le Sacré-Cœur',
        texte: 'Sur la butte, autour du **Sacré-Cœur** : escaliers, petites rues, immeubles anciens, restaurants et foule de visiteurs. Déchets alimentaires, réserves de restaurants et caves anciennes : nous intervenons chez les **restaurateurs** et dans les copropriétés, puis rebouchons soupiraux et passages.',
        photo: w18('sacre-coeur.jpg', 'La basilique du Sacré-Cœur au sommet de la butte Montmartre', 'La basilique du Sacré-Cœur, au sommet de la butte.', 'Terragio67', 'CC BY-SA 4.0', 'Basilique_du_Sacr%C3%A9-C%C5%93ur_de_Montmartre_-_Paris_-_GT-01_-_2024.jpg'),
      },
      {
        nom: 'Les jardins de Montmartre et le Clos-Montmartre',
        texte: 'Sur les pentes nord de la butte, le **Clos-Montmartre**, planté par la Ville en **1933** (0,15 hectare de vigne), voisine avec des maisons, des jardins et des immeubles en terrasse. Jardinets, murs de soutènement et escaliers : les rats y trouvent des abris. Voir [rat dans le compost](/blog/rat-compost).',
        photo: w18('vigne-de-montmartre.jpg', 'Les rangs de vigne du Clos-Montmartre devant des maisons et des immeubles', 'La vigne du Clos-Montmartre, plantée en 1933.', 'Shadowgate', 'CC BY 2.0', 'Vigne_de_Montmartre,_Paris_9_September_2013.jpg'),
      },
      {
        nom: 'Le cimetière de Montmartre et les Grandes-Carrières',
        texte: 'Le **cimetière de Montmartre** (11 hectares) occupe d’anciennes **carrières de plâtre**, qui ont donné leur nom au quartier des **Grandes-Carrières**. Il relève de la Ville ; les immeubles qui le bordent doivent protéger caves et cours. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: w18('cimetiere-de-montmartre.jpg', 'Une allée du cimetière de Montmartre bordée de chapelles et d’arbres', 'Une allée du cimetière de Montmartre.', 'ManoSolo13241324', 'CC BY-SA 4.0', 'Cimeti%C3%A8re_de_Montmartre_all%C3%A9e_division_3.jpg'),
      },
      {
        nom: 'La Goutte-d’Or et Barbès',
        texte: 'Rues serrées, immeubles anciens, **marchés** et commerces alimentaires autour de Barbès et de la **rue de la Goutte-d’Or** : beaucoup de nourriture, des cours étroites et des caves anciennes. Nous traitons avec le **syndic** ou le **bailleur** l’ensemble des parties communes, puis rebouchons les passages entre immeubles.',
        photo: w18('rue-de-la-goutte-d-or.jpg', 'La rue pavée de la Goutte-d’Or entre des immeubles anciens', 'La rue de la Goutte-d’Or.', 'Chabe01', 'CC BY-SA 4.0', 'Rue_Goutte_Or_-_Paris_XVIII_(FR75)_-_2025-02-01_-_3.jpg'),
      },
      {
        nom: 'La Chapelle et les jardins d’Éole',
        texte: 'À l’est, sur d’anciens terrains ferroviaires, les **jardins d’Éole** (4,2 hectares) longent les voies de la gare de l’Est et du Nord, au milieu de résidences et d’immeubles. Talus, voies, locaux à poubelles et parkings : la dératisation se fait avec le **bailleur** ou le **syndic**, sur toute la résidence.',
        photo: w18('jardins-d-eole.jpg', 'Les pelouses et la promenade des jardins d’Éole devant des immeubles', 'Les jardins d’Éole, à la Chapelle.', 'Mbzt', 'CC BY-SA 3.0', 'P1060192_Paris_XVIII_jardins_d%27Eole_rwk.jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 18e', '75018'),
  dératiseur: P_DERATISEUR('à Paris 18e', '75018', { t: 'Des rats dans un immeuble près d’un marché', x: 'Les déchets d’un marché alimentaire nourrissent les rats du secteur : nous traitons caves et locaux à poubelles, posons des grilles sur les soupiraux et conseillons des bacs fermés.' }),
  mairie: P_MAIRIE('à Paris 18e', 'dans la rue, un square ou sur la butte', [['paris-17', 'Paris 17e'], ['paris-19', 'Paris 19e'], ['paris-9', 'Paris 9e'], ['paris-10', 'Paris 10e']]),
  faq: P_FAQ('à Paris 18e', [
    { q: 'J’habite près d’un marché à Barbès ou à la Chapelle : ai-je plus de risques ?', a: 'Un marché alimentaire est une source régulière de nourriture. Les immeubles voisins doivent surtout protéger leurs caves et locaux à poubelles : portes qui ferment, soupiraux grillagés, bacs fermés.' },
    { q: 'Les anciennes carrières de Montmartre attirent-elles les rats ?', a: 'Les rats vivent surtout dans les égouts, les caves et les espaces verts. Sur la butte, les murs anciens, les caves et les jardins en terrasse offrent des abris : faites vérifier soupiraux et passages dès les premiers signes.' },
  ]),
  sources: P_SOURCES(P_INSEE(18, 'Paris 18e'), P_WIKI(18, 'quartiers, création en 1860, Montmartre et la Chapelle'), { label: 'Wikipédia, Vigne de Montmartre (Clos-Montmartre planté en 1933, 0,15 hectare)', url: 'https://fr.wikipedia.org/wiki/Vigne_de_Montmartre' }, { label: 'Wikipédia, Jardins d’Éole (4,2 hectares)', url: 'https://fr.wikipedia.org/wiki/Jardins_d%27%C3%89ole' }),
}

// ── Paris 19e (27/11/2026) ──
const w19 = wp('paris-19')
REFONTE_DERATISATION['paris-19'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'Le bassin de la Villette et le canal de l’Ourcq, le parc de la Villette sur les anciens abattoirs, les Buttes-Chaumont creusées dans d’anciennes carrières, les tours de la place des Fêtes et des Orgues de Flandre : le 19e est l’arrondissement de l’eau et des grands ensembles. Nous y traitons les rats résidence par résidence.',
  societe: {
    titre: 'Société de dératisation à Paris 19e (75019) : des Buttes-Chaumont au bassin de la Villette',
    paras: [
      'Le 19e arrondissement, dit **des Buttes-Chaumont**, compte **178 691 habitants** sur **6,78 km²**, soit plus de **26 000 habitants au km²**. Il réunit quatre quartiers administratifs : **la Villette**, **Pont-de-Flandre**, **Amérique** et **Combat**.',
      'L’ancien village de la Villette, annexé en **1860**, s’est construit autour de l’eau : le **bassin de la Villette** (achevé en **1809**), le **canal de l’Ourcq** (terminé en **1837**) et le canal Saint-Denis. Les **abattoirs** et le marché aux bestiaux y ont fonctionné de **1867 à 1974**, à la place de l’actuel **parc de la Villette** (55 hectares). Le **parc des Buttes-Chaumont**, ouvert en 1867, occupe d’anciennes carrières. Grands ensembles (place des Fêtes, **Orgues de Flandre**), immeubles anciens, quais et parcs : pour une société de dératisation, ce sont des **berges**, des **locaux à poubelles** collectifs, des **parkings** et des **caves** à surveiller.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves, parkings et bâtiments privés, la lutte **incombe aux propriétaires** et aux bailleurs. Nous intervenons dans tout le 19e, 7 jours sur 7.',
      P_AUTRES('paris-19', 'Paris 19e'),
    ],
  },
  chiffres: [
    { valeur: '178 691', texte: 'habitants dans le 19e (population légale Insee), code postal 75019.', source: P_INSEE(19, 'Paris 19e') },
    { valeur: '55 ha', texte: 'pour le parc de la Villette, aménagé sur le site des anciens abattoirs (1867-1974).', source: { label: 'Wikipédia, Parc de la Villette (55 ha, anciens abattoirs de la Villette)', url: 'https://fr.wikipedia.org/wiki/Parc_de_la_Villette' } },
    { valeur: '24,7 ha', texte: 'pour le parc des Buttes-Chaumont, ouvert en 1867 sur d’anciennes carrières, avec plus de 40 m de dénivelé.', source: { label: 'Wikipédia, Parc des Buttes-Chaumont (superficie, ouverture, anciennes carrières)', url: 'https://fr.wikipedia.org/wiki/Parc_des_Buttes-Chaumont' } },
    P_VILLE_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 19e : l’arrondissement secteur par secteur',
    intro: 'Le 19e compte quatre quartiers administratifs : **la Villette**, **Pont-de-Flandre**, **Amérique** et **Combat**. Des quais du bassin aux tours de la place des Fêtes, voici ce que chacun de ses grands secteurs implique pour une dératisation.',
    zones: [
      {
        nom: 'Le bassin de la Villette',
        texte: 'Achevé en **1809**, le **bassin de la Villette** est bordé de quais animés, de cinémas, de bars et de grands immeubles. L’eau, les pique-niques et les poubelles de rue attirent le surmulot ; les immeubles riverains doivent protéger **caves**, **parkings** et **locaux à poubelles**, que nous traitons avec le syndic.',
        photo: w19('bassin-de-la-villette.jpg', 'Le bassin de la Villette, ses quais pavés et ses immeubles', 'Le bassin de la Villette, achevé en 1809.', 'HJ Mitchell', 'CC BY 4.0', 'Bassin_de_la_Villette,_Paris_01.jpg'),
      },
      {
        nom: 'Le canal de l’Ourcq et Pont-de-Flandre',
        texte: 'Terminé en **1837**, le **canal de l’Ourcq** file vers la Seine-Saint-Denis entre quais, péniches et résidences. Berges, végétation et réseaux d’eau : les rats circulent le long du canal. Nous intervenons dans les résidences riveraines, avec le **bailleur** ou le **syndic**.',
        photo: w19('canal-de-l-ourcq.jpg', 'Le canal de l’Ourcq bordé d’arbres, de bateaux amarrés et d’immeubles', 'Le canal de l’Ourcq.', 'Heidi Meudt', 'CC BY 4.0', 'Canal_de_l%27Ourcq_Paris_July_2026_01.jpg'),
      },
      {
        nom: 'Le parc de la Villette, sur les anciens abattoirs',
        texte: 'Sur le site des **abattoirs** et du marché aux bestiaux (**1867-1974**), le **parc de la Villette** (55 hectares) réunit pelouses, jardins, folies rouges et grandes salles de spectacle. Il relève de son gestionnaire ; les résidences voisines doivent surveiller jardins, locaux à poubelles et parkings.',
        photo: w19('parc-de-la-villette.jpg', 'Une passerelle rouge du parc de la Villette au milieu des arbres', 'Une folie et sa passerelle, au parc de la Villette.', 'Reza1615', 'Domaine public', 'Paris_Parc_de_La_Villette_Folie_R4_b.jpg'),
      },
      {
        nom: 'Les Buttes-Chaumont et le quartier d’Amérique',
        texte: 'Ouvert en **1867** sur d’**anciennes carrières**, le **parc des Buttes-Chaumont** (24,7 hectares) offre plus de 40 mètres de dénivelé, un lac, des falaises et des bois. Autour, le quartier d’**Amérique** aligne immeubles, villas et maisons sur les pentes. Jardinets, caves et murs anciens : nous traitons les terriers et fermons les accès. Voir [rat dans le compost](/blog/rat-compost).',
        photo: w19('buttes-chaumont.jpg', 'Les pins et le lac du parc des Buttes-Chaumont vus d’en haut', 'Le parc des Buttes-Chaumont, ouvert en 1867.', 'FreCha', 'CC BY-SA 4.0', 'Parc_des_Buttes-Chaumont.jpg'),
      },
      {
        nom: 'Les Orgues de Flandre et l’avenue de Flandre',
        texte: 'Le long de l’**avenue de Flandre**, les tours des **Orgues de Flandre** et d’autres grands ensembles dominent le quartier. Vide-ordures, locaux à poubelles collectifs, parkings et caves : la dératisation se fait sur **toute la résidence**, avec le bailleur, sinon la colonie change simplement de bâtiment.',
        photo: w19('orgues-de-flandre.jpg', 'Les tours des Orgues de Flandre vues depuis le belvédère des Buttes-Chaumont', 'Les Orgues de Flandre, vues depuis les Buttes-Chaumont.', 'Chabe01', 'CC BY-SA 4.0', 'Orgues_Flandre_vus_depuis_Belv%C3%A9d%C3%A8re_Buttes_Chaumont_Paris_2.jpg'),
      },
      {
        nom: 'La place des Fêtes et le Combat',
        texte: 'Autour de la **place des Fêtes**, tours d’habitation, dalle, marché et parkings ; vers Combat et Colonel-Fabien, immeubles anciens et résidences. Sous les dalles et dans les sous-sols, gaines et locaux techniques forment un réseau abrité : nous traitons niveau par niveau. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: w19('place-des-fetes.jpg', 'Les tours d’habitation de la place des Fêtes', 'La place des Fêtes et ses tours.', 'DXR', 'CC BY-SA 4.0', 'Place_des_F%C3%AAtes,_Paris_19e_20140427_1.jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 19e', '75019'),
  dératiseur: P_DERATISEUR('à Paris 19e', '75019', { t: 'Des rats au pied d’une tour ou d’une grande résidence', x: 'Locaux à poubelles, vide-ordures, parkings et pelouses : nous traitons avec le bailleur ou le syndic, sur tout l’ensemble, pour éviter que la colonie change simplement de bâtiment.' }),
  mairie: P_MAIRIE('à Paris 19e', 'sur les quais, dans un square ou un parc', [['paris-20', 'Paris 20e'], ['paris-18', 'Paris 18e'], ['paris-10', 'Paris 10e'], ['pantin', 'Pantin'], ['les-lilas', 'Les Lilas']]),
  faq: P_FAQ('à Paris 19e', [
    { q: 'La Ville de Paris a-t-elle mené une opération contre les rats dans le 19e ?', a: 'Oui : en 2025, le jardin Hérold, quartier Danube, a été l’un des quatre sites pilotes de l’opération « Rats 360° » (rebouchage des terriers, réduction des zones de nichage, sensibilisation). Elle concerne l’espace public ; les caves et cours privées restent à la charge des propriétaires.' },
    { q: 'J’habite au bord du bassin ou du canal : ai-je plus de risques ?', a: 'L’eau, les berges et les poubelles de rue attirent le surmulot. Les immeubles riverains doivent surtout protéger caves, parkings et locaux à poubelles, et réagir dès les premiers signes.' },
    { q: 'Des rats dans ma résidence HLM : qui doit agir ?', a: 'Le bailleur, pour les parties communes et les logements : il doit fournir un logement exempt de nuisibles (loi du 6 juillet 1989). Signalez le problème par écrit, avec photos et dates ; la Ville se coordonne aussi avec les bailleurs sociaux.' },
  ]),
  sources: P_SOURCES(P_INSEE(19, 'Paris 19e'), P_WIKI(19, 'quartiers, bassin de la Villette, canal de l’Ourcq, abattoirs')),
}

// ── Paris 14e (27/11/2026) ──
const w14 = wp('paris-14')
REFONTE_DERATISATION['paris-14'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'Des carrières sous les rues, les Catacombes, le parc Montsouris et son lac, la Cité universitaire, le cimetière du Montparnasse et les brasseries du boulevard : le 14e cache beaucoup de choses sous ses pieds. Nous y traitons les rats cave par cave, cour par cour.',
  societe: {
    titre: 'Société de dératisation à Paris 14e (75014) : de Montparnasse au parc Montsouris',
    paras: [
      'Le 14e arrondissement, dit **de l’Observatoire**, compte **136 455 habitants** sur **5,61 km²**, soit plus de **24 000 habitants au km²**. Ses limites datent de **1860**. Il réunit quatre quartiers administratifs : **Montparnasse**, **Parc-de-Montsouris**, **Petit-Montrouge** et **Plaisance**.',
      'Sous ses rues s’étendent d’**anciennes carrières souterraines**, dont une partie forme les **Catacombes**, l’ossuaire municipal. En surface : les brasseries de **Montparnasse**, le **cimetière du Montparnasse**, le **parc Montsouris** (15,5 hectares) et la **Cité internationale universitaire** (34 hectares), des rues commerçantes comme la rue Daguerre, des immeubles anciens et des résidences. Pour une société de dératisation, ce sont des **caves**, des **cours**, des **restaurants** et des immeubles en bordure de grands espaces verts à surveiller.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans tout le 14e, 7 jours sur 7.',
      P_AUTRES('paris-14', 'Paris 14e'),
    ],
  },
  chiffres: [
    { valeur: '136 455', texte: 'habitants dans le 14e (population légale Insee), code postal 75014.', source: P_INSEE(14, 'Paris 14e') },
    { valeur: '15,5 ha', texte: 'pour le parc Montsouris, avec son lac, au sud de l’arrondissement.', source: { label: 'Wikipédia, Parc Montsouris (superficie)', url: 'https://fr.wikipedia.org/wiki/Parc_Montsouris' } },
    { valeur: '34 ha', texte: 'pour la Cité internationale universitaire de Paris, ses pelouses et ses maisons.', source: { label: 'Wikipédia, Cité internationale universitaire de Paris (superficie)', url: 'https://fr.wikipedia.org/wiki/Cit%C3%A9_internationale_universitaire_de_Paris' } },
    P_VILLE_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 14e : l’arrondissement secteur par secteur',
    intro: 'Le 14e compte quatre quartiers administratifs : **Montparnasse**, **Parc-de-Montsouris**, **Petit-Montrouge** et **Plaisance**. Des brasseries du boulevard aux pelouses de la Cité universitaire, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Denfert-Rochereau et les Catacombes',
        texte: 'Place **Denfert-Rochereau**, les pavillons de l’ancienne barrière d’Enfer marquent l’entrée des **Catacombes**, installées dans d’**anciennes carrières souterraines**. Autour, grands immeubles, hôpitaux et commerces. Caves profondes et vieux réseaux : nous contrôlons sous-sols et soupiraux, puis rebouchons les passages. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: w14('denfert-rochereau.jpg', 'Les pavillons de la barrière d’Enfer sur la place Denfert-Rochereau', 'Les pavillons de la barrière d’Enfer, place Denfert-Rochereau, à l’entrée des Catacombes.', 'Coyau', 'CC BY-SA 3.0', 'Barri%C3%A8re_d%27Enfer,_place_Denfert-Rochereau,_Paris_05.jpg'),
      },
      {
        nom: 'Le cimetière du Montparnasse et le boulevard',
        texte: 'Entre le **cimetière du Montparnasse** et le boulevard du Montparnasse, brasseries historiques, restaurants, hôtels et immeubles anciens. Cuisines professionnelles, réserves et locaux à poubelles : nous mettons en place des **plans de lutte** (postes numérotés, registre) et traitons les copropriétés au-dessus.',
        photo: w14('cimetiere-du-montparnasse.jpg', 'L’allée principale du cimetière du Montparnasse bordée d’arbres', 'L’allée principale du cimetière du Montparnasse.', 'Chabe01', 'CC BY-SA 4.0', 'All%C3%A9e_Principale_Cimeti%C3%A8re_Montparnasse_-_Paris_XIV_(FR75)_-_2024-08-29_-_1.jpg'),
      },
      {
        nom: 'Plaisance et Pernety',
        texte: 'Autour de la **rue Raymond-Losserand** et de Pernety : immeubles anciens et récents, cours, petites rues et résidences. Locaux à poubelles, caves et jardins de résidence sont nos points de contrôle ; nous traitons avec le **syndic** ou le **bailleur**, sur toutes les parties communes.',
        photo: w14('rue-raymond-losserand.jpg', 'La rue Raymond-Losserand et ses immeubles, dans le quartier de Plaisance', 'La rue Raymond-Losserand, quartier de Plaisance.', 'Chabe01', 'CC BY-SA 4.0', 'Rue_Raymond_Losserand_-_Paris_XIV_(FR75)_-_2021-08-01_-_4.jpg'),
      },
      {
        nom: 'Le parc Montsouris et ses villas',
        texte: 'Le **parc Montsouris** (15,5 hectares), son **lac** et ses pelouses sont bordés d’immeubles et, côté est, de petites rues de **villas** et de maisons avec jardin. Le parc relève de la Ville ; jardinets, composts et vides sanitaires, des propriétaires. Voir [rat dans le compost](/blog/rat-compost).',
        photo: w14('parc-montsouris.jpg', 'Le lac du parc Montsouris entouré d’arbres', 'Le lac du parc Montsouris.', 'Basili', 'CC BY-SA 4.0', 'Lac_du_parc_Montsouris_%C3%A0_Paris.JPG'),
      },
      {
        nom: 'La Cité internationale universitaire',
        texte: 'Au sud, la **Cité internationale universitaire** déploie ses **34 hectares** de pelouses et de maisons d’étudiants le long du boulevard Jourdan. Restaurants universitaires, cuisines collectives et résidences : nous intervenons dans les **cuisines** et les **bâtiments**, avec leurs gestionnaires.',
        photo: w14('cite-universitaire.jpg', 'La grande pelouse et la Maison internationale de la Cité universitaire', 'La grande pelouse de la Cité internationale universitaire.', 'besopha', 'CC BY-SA 2.0', 'La_pelouse_de_la_cit%C3%A9_Universitaire_de_Paris.jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 14e', '75014'),
  dératiseur: P_DERATISEUR('à Paris 14e', '75014', { t: 'Des rats dans une cave ancienne', x: 'Caves profondes, murs anciens et vieux réseaux : nous contrôlons tout le sous-sol, traitons la colonie et rebouchons les passages vers les immeubles voisins.' }),
  mairie: P_MAIRIE('à Paris 14e', 'dans la rue, un square ou le parc Montsouris', [['paris-15', 'Paris 15e'], ['paris-13', 'Paris 13e'], ['paris-6', 'Paris 6e'], ['montrouge', 'Montrouge'], ['malakoff', 'Malakoff'], ['gentilly', 'Gentilly']]),
  faq: P_FAQ('à Paris 14e', [
    { q: 'Les Catacombes et les anciennes carrières attirent-elles les rats ?', a: 'Les rats vivent surtout dans les égouts, les caves et les espaces verts. Dans le 14e, les caves profondes et les murs anciens offrent des abris : faites vérifier soupiraux et passages dès les premiers signes.' },
    { q: 'J’ai un restaurant à Montparnasse : quelles obligations ?', a: 'Un plan de lutte contre les nuisibles, avec postes numérotés, plan de localisation et registre des passages, présenté lors des contrôles d’hygiène. Nous le mettons en place ([plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
  ]),
  sources: P_SOURCES(P_INSEE(14, 'Paris 14e'), P_WIKI(14, 'quartiers, limites de 1860, Catacombes, cimetière du Montparnasse'), { label: 'Wikipédia, Catacombes de Paris (anciennes carrières souterraines du 14e)', url: 'https://fr.wikipedia.org/wiki/Catacombes_de_Paris' }),
}

// ── Paris 10e (27/11/2026) ──
const w10 = wp('paris-10')
REFONTE_DERATISATION['paris-10'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'Le canal Saint-Martin, site pilote de l’opération « Rats 360° » de la Ville en 2025, la gare du Nord et la gare de l’Est, les faubourgs Saint-Denis et Saint-Martin, leurs passages et leurs restaurants : le 10e concentre eau, voyageurs et commerces de bouche. Nous y traitons les rats cour par cour.',
  societe: {
    titre: 'Société de dératisation à Paris 10e (75010) : du canal Saint-Martin aux grandes gares',
    paras: [
      'Le 10e arrondissement, dit **de l’Entrepôt**, compte **83 873 habitants** sur **2,89 km²**, soit environ **29 000 habitants au km²**. Il réunit quatre quartiers administratifs : **Saint-Vincent-de-Paul**, **Porte-Saint-Denis**, **Porte-Saint-Martin** et **Hôpital-Saint-Louis**.',
      'Il s’est construit le long des anciennes routes de Saint-Denis et de Saint-Martin, devenues **faubourgs**, puis autour de l’**hôpital Saint-Louis** (fondé sous Henri IV en 1607), du **canal Saint-Martin** et des **gares du Nord et de l’Est**. En 2025, la **place Madeleine-Braun et le canal Saint-Martin** ont été l’un des **quatre sites pilotes** de l’opération « **Rats 360°** » de la Ville de Paris. Pour une société de dératisation, ce sont des **quais**, des **cours** et **passages** anciens, des **restaurants** et des **caves** à surveiller.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans tout le 10e, 7 jours sur 7.',
      P_AUTRES('paris-10', 'Paris 10e'),
    ],
  },
  chiffres: [
    { valeur: '83 873', texte: 'habitants dans le 10e (population légale Insee), code postal 75010.', source: P_INSEE(10, 'Paris 10e') },
    { valeur: '4', texte: 'sites pilotes de l’opération « Rats 360° » de la Ville en 2025, dont la place Madeleine-Braun et le canal Saint-Martin, dans le 10e.', source: PARIS_RATS_V },
    { valeur: '4,55 km', texte: 'de canal Saint-Martin, entre le bassin de la Villette et la Seine, en partie à ciel ouvert dans le 10e.', source: { label: 'Wikipédia, Canal Saint-Martin (longueur)', url: 'https://fr.wikipedia.org/wiki/Canal_Saint-Martin' } },
    P_LEPTO_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 10e : l’arrondissement secteur par secteur',
    intro: 'Le 10e compte quatre quartiers administratifs : **Saint-Vincent-de-Paul**, **Porte-Saint-Denis**, **Porte-Saint-Martin** et **Hôpital-Saint-Louis**. Des quais du canal aux parvis des gares, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le canal Saint-Martin et ses quais',
        texte: 'Quais de Valmy et de Jemmapes, passerelles, arbres et pique-niques : le **canal Saint-Martin** attire foule et déchets alimentaires. La Ville y a mené l’opération « **Rats 360°** » en 2025, autour de la place Madeleine-Braun. Les immeubles riverains, eux, doivent protéger **caves**, **cours** et **locaux à poubelles**.',
        photo: w10('canal-saint-martin.jpg', 'Le canal Saint-Martin et ses quais bordés d’arbres en automne', 'Le canal Saint-Martin vu de la passerelle Bichat.', 'Gerda Arendt', 'CC0', 'Canal_Saint-Martin_from_Passerelle_Bichat,_Paris.jpg'),
      },
      {
        nom: 'L’hôpital Saint-Louis et ses abords',
        texte: 'Fondé en **1607**, l’**hôpital Saint-Louis** et ses hauts murs dominent le quartier, entre le canal et le faubourg du Temple. Autour, immeubles anciens, cours et restaurants : nous traitons caves et parties communes avec le **syndic**, puis rebouchons soupiraux et passages.',
        photo: w10('hopital-saint-louis.jpg', 'Les toits et le mur d’enceinte de l’hôpital Saint-Louis, rue Bichat', 'L’hôpital Saint-Louis vu de la rue Bichat.', 'GFreihalter', 'CC BY-SA 4.0', 'Paris_10e_H%C3%B4pital_Saint-Louis_636.jpg'),
      },
      {
        nom: 'La gare du Nord et la gare de l’Est',
        texte: 'Autour des **deux grandes gares** : hôtels, restaurants, cafés, commerces ouverts tard et grands immeubles. Voies, sous-sols, cuisines professionnelles et poubelles nombreuses : nous intervenons dans les **hôtels** et **restaurants** (plan de lutte, registre) et dans les copropriétés voisines.',
        photo: w10('gare-du-nord.jpg', 'La façade monumentale de la gare du Nord et ses statues', 'La façade de la gare du Nord.', 'Velvet', 'CC BY-SA 3.0', 'Paris_gare_nord_face_1.jpg'),
      },
      {
        nom: 'Le faubourg Saint-Denis et ses passages',
        texte: 'La **rue du Faubourg-Saint-Denis** et ses voisines alignent épiceries, restaurants, primeurs et **passages** couverts, sous des immeubles anciens à cours. Beaucoup de nourriture, des réserves serrées et des caves communicantes : nous traitons commerces et copropriétés ensemble. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: w10('faubourg-saint-denis.jpg', 'Le carrefour de la rue du Château-d’Eau et de la rue du Faubourg-Saint-Denis', 'La rue du Faubourg-Saint-Denis au croisement de la rue du Château-d’Eau.', 'Greg Wolf', 'CC BY 2.0', 'Rue_du_Ch%C3%A2teau_d%27Eau,_Rue_du_Faubourg_Saint-Denis,_Paris_May_2015.jpg'),
      },
      {
        nom: 'Les portes Saint-Denis et Saint-Martin',
        texte: 'Sur les Grands Boulevards, la **porte Saint-Denis** et la porte Saint-Martin ouvrent sur des rues de théâtres, de restaurants et de commerces de gros. Immeubles anciens, cours et sous-sols encombrés : les rats y trouvent abri. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: w10('porte-saint-denis.jpg', 'L’arc de la porte Saint-Denis entre deux immeubles', 'La porte Saint-Denis, sur les Grands Boulevards.', 'Coyau', 'CC BY-SA 3.0', 'Porte_Saint-Denis_01.jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 10e', '75010'),
  dératiseur: P_DERATISEUR('à Paris 10e', '75010', { t: 'Des rats dans un immeuble au bord du canal', x: 'Les quais fréquentés nourrissent les rats du secteur : nous traitons caves et locaux à poubelles, posons des grilles sur les soupiraux et coordonnons avec les immeubles voisins.' }),
  mairie: P_MAIRIE('à Paris 10e', 'sur les quais du canal, dans la rue ou un square', [['paris-11', 'Paris 11e'], ['paris-19', 'Paris 19e'], ['paris-18', 'Paris 18e'], ['paris-9', 'Paris 9e'], ['paris-3', 'Paris 3e'], ['paris-2', 'Paris 2e']]),
  faq: P_FAQ('à Paris 10e', [
    { q: 'Qu’est-ce que l’opération « Rats 360° » au canal Saint-Martin ?', a: 'Une expérimentation de la Ville de Paris menée de juillet à septembre 2025 sur quatre sites, dont la place Madeleine-Braun et le canal Saint-Martin : actions sur le milieu (rebouchage des terriers, réduction des zones de nichage), sensibilisation et verbalisation. Elle concerne l’espace public ; votre immeuble reste à la charge du propriétaire.' },
    { q: 'J’habite au bord du canal Saint-Martin : ai-je plus de risques ?', a: 'L’eau, les quais très fréquentés et les poubelles de rue attirent le surmulot. Les immeubles riverains doivent surtout protéger caves, cours et locaux à poubelles, et réagir dès les premiers signes.' },
  ]),
  sources: P_SOURCES(P_INSEE(10, 'Paris 10e'), P_WIKI(10, 'quartiers, faubourgs, hôpital Saint-Louis, gares')),
}

// ── Paris Centre (1er à 4e), 27/11/2026 : administrés ensemble par la mairie de Paris Centre depuis 2020 ──
const PARIS_CENTRE = 'Depuis 2020, les 1er, 2e, 3e et 4e arrondissements sont administrés ensemble par la **mairie de Paris Centre**.'

// ── Paris 1er ──
const w1 = wp('paris-1')
REFONTE_DERATISATION['paris-1'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'Le jardin des Tuileries, les Halles et leur Canopée, le Palais-Royal, la place Vendôme : le 1er arrondissement compte peu d’habitants mais des millions de visiteurs, des restaurants, des hôtels et des caves anciennes. Nous y traitons les rats immeuble par immeuble, commerce par commerce.',
  societe: {
    titre: 'Société de dératisation à Paris 1er (75001) : du Louvre aux Halles',
    paras: [
      `Le 1er arrondissement, dit **du Louvre**, compte **15 114 habitants** sur **1,83 km²**. Il réunit quatre quartiers administratifs : **Saint-Germain-l’Auxerrois**, **les Halles**, **Palais-Royal** et **Place-Vendôme**. ${PARIS_CENTRE}`,
      'Peu peuplé mais très fréquenté, il abrite le **Louvre**, le **jardin des Tuileries** (25,5 hectares), le **Forum des Halles** et sa Canopée, le **jardin du Palais-Royal** et la **place Vendôme**. Restaurants, hôtels, grands magasins, sous-sols commerciaux et immeubles anciens à caves : pour une société de dératisation, ce sont des **cuisines professionnelles**, des **réserves**, des **locaux à poubelles** et des **caves** à surveiller.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves et bâtiments privés, la lutte **incombe aux propriétaires** et aux exploitants. Nous intervenons dans tout le 1er, 7 jours sur 7, y compris tôt le matin ou tard le soir pour les commerces.',
      P_AUTRES('paris-1', 'Paris 1er'),
    ],
  },
  chiffres: [
    { valeur: '15 114', texte: 'habitants dans le 1er (population légale Insee), code postal 75001.', source: P_INSEE(1, 'Paris 1er') },
    { valeur: '25,5 ha', texte: 'pour le jardin des Tuileries, entre le Louvre et la Concorde.', source: { label: 'Wikipédia, Jardin des Tuileries (superficie)', url: 'https://fr.wikipedia.org/wiki/Jardin_des_Tuileries' } },
    P_VILLE_CHIFFRE,
    P_LEPTO_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 1er : l’arrondissement secteur par secteur',
    intro: 'Le 1er compte quatre quartiers administratifs : **Saint-Germain-l’Auxerrois**, **les Halles**, **Palais-Royal** et **Place-Vendôme**. Des jardins aux sous-sols des Halles, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le jardin des Tuileries',
        texte: 'Le **jardin des Tuileries** (25,5 hectares), entre le Louvre et la Concorde, reçoit chaque jour une foule de promeneurs, de kiosques et de pique-niques. Il relève de son gestionnaire ; les immeubles et hôtels de la rue de Rivoli, eux, doivent protéger **caves**, **cuisines** et **locaux à poubelles**.',
        photo: w1('jardin-des-tuileries.jpg', 'La grande allée du jardin des Tuileries', 'La grande allée du jardin des Tuileries.', 'Guilhem Vellut', 'CC BY 2.0', 'Grande_all%C3%A9e_du_jardin_des_Tuileries,_Paris_le_5_mai_2016.jpg'),
      },
      {
        nom: 'Les Halles et la Canopée',
        texte: 'Sous la **Canopée**, le **Forum des Halles** empile commerces, restaurants, gares et parkings sur plusieurs niveaux souterrains. Autour, rues de restaurants et immeubles anciens : réserves, cuisines et sous-sols sont nos points de contrôle, avec **plan de lutte**, postes numérotés et registre.',
        photo: w1('canopee-des-halles.jpg', 'La Canopée et les niveaux du Forum des Halles', 'La Canopée du Forum des Halles.', 'xiquinhosilva', 'CC BY 2.0', 'Canop%C3%A9e_des_Halles,_Paris_(36551928931).jpg'),
      },
      {
        nom: 'Saint-Eustache et le jardin Nelson-Mandela',
        texte: 'Entre l’**église Saint-Eustache** et la Bourse de commerce, le **jardin Nelson-Mandela** a remplacé l’ancien jardin des Halles. Pelouses, massifs et aires de jeux voisinent avec des immeubles d’habitation et des restaurants : les copropriétés riveraines doivent surveiller caves et cours. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: w1('jardin-nelson-mandela.jpg', 'Le jardin Nelson-Mandela et l’église Saint-Eustache vus d’en haut', 'Le jardin Nelson-Mandela et l’église Saint-Eustache.', 'Suaudeau', 'CC BY 4.0', 'Jardin_Nelson-Mandela.jpg'),
      },
      {
        nom: 'Le Palais-Royal',
        texte: 'Le **jardin du Palais-Royal**, ses galeries, ses restaurants et ses immeubles anciens forment un îlot fermé. Galeries commerçantes, cuisines et caves voûtées : nous intervenons chez les **restaurateurs** et dans les copropriétés, discrètement et aux heures qui conviennent.',
        photo: w1('jardin-du-palais-royal.jpg', 'Les allées d’arbres taillés du jardin du Palais-Royal', 'Le jardin du Palais-Royal.', 'Gerda Arendt', 'CC0', 'Jardin_du_Palais-Royal,_Paris.jpg'),
      },
      {
        nom: 'La place Vendôme et la rue Saint-Honoré',
        texte: 'Autour de la **place Vendôme** et de la **rue Saint-Honoré** : palaces, hôtels, joailliers, restaurants et immeubles de bureaux. Grandes cuisines, sous-sols et locaux de service : nous travaillons avec les **gestionnaires** d’établissements, avec un dispositif discret et une attestation pour les contrôles d’hygiène.',
        photo: w1('place-vendome.jpg', 'La colonne Vendôme au centre de la place Vendôme', 'La colonne de la place Vendôme.', 'acediscovery', 'CC BY 4.0', 'Place-Vendome-Paris.jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 1er', '75001'),
  dératiseur: P_DERATISEUR('à Paris 1er', '75001', { t: 'Des rats dans un hôtel ou un restaurant', x: 'Cuisines, réserves, sous-sols et locaux de service : plan de lutte, postes numérotés, passages hors service, registre et attestation. Nous intervenons avant l’ouverture ou après la fermeture.' }),
  mairie: P_MAIRIE('à Paris 1er', 'dans la rue, un jardin ou sur les quais', [['paris-2', 'Paris 2e'], ['paris-4', 'Paris 4e'], ['paris-8', 'Paris 8e'], ['paris-9', 'Paris 9e'], ['paris-6', 'Paris 6e'], ['paris-7', 'Paris 7e']]),
  faq: P_FAQ('à Paris 1er', [
    { q: 'J’ai un restaurant aux Halles : quelles obligations ?', a: 'Un plan de lutte contre les nuisibles, avec postes numérotés, plan de localisation et registre des passages, présenté lors des contrôles d’hygiène. Nous le mettons en place ([plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
    { q: 'Quelle mairie contacter dans le 1er ?', a: 'Depuis 2020, la mairie de Paris Centre regroupe les 1er, 2e, 3e et 4e arrondissements. Pour un rat sur l’espace public, utilisez l’application DansMaRue ; pour votre immeuble, c’est au propriétaire ou au syndic d’agir.' },
  ]),
  sources: P_SOURCES(P_INSEE(1, 'Paris 1er'), P_WIKI(1, 'quartiers, Paris Centre, Louvre, Halles')),
}

// ── Paris 2e ──
const w2 = wp('paris-2')
REFONTE_DERATISATION['paris-2'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'Le plus petit arrondissement de Paris : passages couverts, rue Montorgueil et ses restaurants, Sentier et ses ateliers, Bourse et immeubles anciens serrés. Dans le 2e, les rats passent d’une cave à l’autre : nous les traitons immeuble par immeuble.',
  societe: {
    titre: 'Société de dératisation à Paris 2e (75002) : passages, Sentier et Montorgueil',
    paras: [
      `Le 2e arrondissement, dit **de la Bourse**, compte **19 847 habitants** sur **99 hectares** : c’est **le plus petit arrondissement de Paris**. Il réunit quatre quartiers administratifs : **Gaillon**, **Vivienne**, **Mail** et **Bonne-Nouvelle**. ${PARIS_CENTRE}`,
      'Il abrite l’ancienne **Bourse** (palais Brongniart), le site Richelieu de la Bibliothèque nationale, les **passages couverts** comme le **passage des Panoramas** (1799) et la **galerie Vivienne** (1823), le quartier du **Sentier** et la **rue Montorgueil**. Immeubles anciens serrés, caves communicantes, restaurants, ateliers et bureaux : pour une société de dératisation, ce sont des **cuisines**, des **réserves**, des **caves** et des **cours** à surveiller.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans tout le 2e, 7 jours sur 7.',
      P_AUTRES('paris-2', 'Paris 2e'),
    ],
  },
  chiffres: [
    { valeur: '19 847', texte: 'habitants dans le 2e (population légale Insee), code postal 75002.', source: P_INSEE(2, 'Paris 2e') },
    { valeur: '99 ha', texte: 'de superficie : le plus petit des 20 arrondissements de Paris.', source: P_WIKI(2, 'superficie, quartiers, Bourse, Paris Centre') },
    P_VILLE_CHIFFRE,
    P_LEPTO_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 2e : l’arrondissement secteur par secteur',
    intro: 'Le 2e compte quatre quartiers administratifs : **Gaillon**, **Vivienne**, **Mail** et **Bonne-Nouvelle**. Des passages couverts aux pavés de Montorgueil, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'La rue Montorgueil',
        texte: 'Rue piétonne de restaurants, de primeurs, de fromagers et de boulangeries, la **rue Montorgueil** concentre la nourriture. Réserves, cuisines, bacs à poubelles et caves anciennes : nous intervenons chez les **commerçants** (plan de lutte, registre) et dans les copropriétés au-dessus.',
        photo: w2('rue-montorgueil.jpg', 'Les terrasses de la rue Montorgueil au pied d’immeubles anciens', 'La rue Montorgueil et ses terrasses.', 'Jean-Christophe Benoist', 'CC BY-SA 3.0', 'Paris_-_Rue_Montorgueil.JPG'),
      },
      {
        nom: 'Le passage des Panoramas',
        texte: 'Ouvert en **1799**, le **passage des Panoramas** aligne restaurants et boutiques sous verrière, au rez-de-chaussée d’immeubles anciens. Cuisines serrées, réserves et caves communicantes : un rat qui entre par un restaurant peut circuler dans tout le passage. Nous traitons l’ensemble avec le **syndic** et les exploitants.',
        photo: w2('passage-des-panoramas.jpg', 'Le passage des Panoramas, ses vitrines et ses tables de restaurant', 'Le passage des Panoramas, ouvert en 1799.', 'Nicolas Vigier', 'CC0', 'Passage_des_Panoramas_01.jpg'),
      },
      {
        nom: 'La galerie Vivienne et le Palais-Royal',
        texte: 'Créée en **1823**, la **galerie Vivienne** relie le quartier de la Bourse au Palais-Royal, entre librairies, restaurants et immeubles anciens. Galeries, cuisines et caves voûtées : nous intervenons discrètement, aux heures qui conviennent aux commerces.',
        photo: w2('galerie-vivienne.jpg', 'La galerie Vivienne, ses arcades, sa verrière et ses mosaïques', 'La galerie Vivienne, créée en 1823.', 'Benh Lieu Song', 'CC BY-SA 2.0', 'Galerie_Vivienne,_12_March_2015.jpg'),
      },
      {
        nom: 'La Bourse et le quartier Gaillon',
        texte: 'Autour du **palais Brongniart**, ancienne Bourse de Paris, et vers l’Opéra : bureaux, banques, restaurants d’affaires et immeubles haussmanniens. Grands sous-sols, cuisines professionnelles et locaux de service : nous travaillons avec les **gestionnaires** d’immeubles.',
        photo: w2('palais-brongniart.jpg', 'La façade à colonnes du palais Brongniart, ancienne Bourse de Paris', 'Le palais Brongniart, ancienne Bourse.', 'Arthur Weidmann', 'CC BY-SA 4.0', 'Palais_Brongniart_Facade.jpg'),
      },
      {
        nom: 'Le Sentier et Bonne-Nouvelle',
        texte: 'Le **Sentier**, autour de la **place du Caire** et de la **rue d’Aboukir**, a longtemps été le quartier du textile. Ateliers, entrepôts, cartons et immeubles anciens à cours étroites : des abris pour les rongeurs. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: w2('rue-d-aboukir.jpg', 'La rue d’Aboukir vue depuis la place du Caire, photographie en couleurs ancienne', 'La rue d’Aboukir vue de la place du Caire, autochrome des Archives de la Planète.', 'Stéphane Passet', 'CC0', 'La_rue_d%27Aboukir,_vue_depuis_la_place_du_Caire_-_A7469.jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 2e', '75002'),
  dératiseur: P_DERATISEUR('à Paris 2e', '75002', { t: 'Des rats dans un passage couvert', x: 'Restaurants et boutiques partagent souvent caves et réseaux : nous traitons tout le passage avec le syndic et les exploitants, puis rebouchons les communications entre locaux.' }),
  mairie: P_MAIRIE('à Paris 2e', 'dans la rue ou sur une place', [['paris-1', 'Paris 1er'], ['paris-3', 'Paris 3e'], ['paris-9', 'Paris 9e'], ['paris-10', 'Paris 10e']]),
  faq: P_FAQ('à Paris 2e', [
    { q: 'Des rats dans un passage couvert : qui doit agir ?', a: 'Le syndic ou le propriétaire du passage pour les parties communes, chaque exploitant pour son local. Le traitement n’est efficace que s’il couvre tout le passage : nous le coordonnons.' },
    { q: 'Quelle mairie contacter dans le 2e ?', a: 'Depuis 2020, la mairie de Paris Centre regroupe les 1er, 2e, 3e et 4e arrondissements. Pour un rat sur l’espace public, utilisez l’application DansMaRue ; pour votre immeuble, c’est au propriétaire ou au syndic d’agir.' },
  ]),
  sources: P_SOURCES(P_INSEE(2, 'Paris 2e'), P_WIKI(2, 'superficie, quartiers, Bourse, Paris Centre'), { label: 'Wikipédia, Passage des Panoramas (créé en 1799)', url: 'https://fr.wikipedia.org/wiki/Passage_des_Panoramas' }, { label: 'Wikipédia, Galerie Vivienne (créée en 1823)', url: 'https://fr.wikipedia.org/wiki/Galerie_Vivienne' }),
}

// ── Paris 3e ──
const w3 = wp('paris-3')
REFONTE_DERATISATION['paris-3'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'Le haut Marais, ses hôtels particuliers et ses cours, le marché des Enfants-Rouges créé en 1615, le Carreau du Temple et le square du Temple : le 3e mêle bâtiments anciens, restaurants et jardins cachés. Nous y traitons les rats cour par cour, cave par cave.',
  societe: {
    titre: 'Société de dératisation à Paris 3e (75003) : le haut Marais, cour par cour',
    paras: [
      `Le 3e arrondissement, dit **du Temple**, compte **32 179 habitants** sur **1,17 km²**, soit plus de **27 000 habitants au km²**. Il réunit quatre quartiers administratifs : **Arts-et-Métiers**, **Enfants-Rouges**, **Archives** et **Sainte-Avoie**. ${PARIS_CENTRE}`,
      'Issu de l’extension de Paris aux XIIIe et XIVe siècles, il conserve des rues parmi les plus anciennes de la ville, des **hôtels particuliers** (Archives nationales, musée Picasso à l’hôtel Salé), le **marché des Enfants-Rouges**, créé en **1615**, le **Carreau du Temple** et le **square du Temple**. Caves voûtées, cours pavées, restaurants et ateliers : pour une société de dératisation, le 3e est un terrain ancien, où les rats circulent par les sous-sols.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans tout le 3e, 7 jours sur 7.',
      P_AUTRES('paris-3', 'Paris 3e'),
    ],
  },
  chiffres: [
    { valeur: '32 179', texte: 'habitants dans le 3e (population légale Insee), code postal 75003.', source: P_INSEE(3, 'Paris 3e') },
    { valeur: '1615', texte: 'date de création du marché des Enfants-Rouges, marché couvert du haut Marais.', source: { label: 'Wikipédia, Marché des Enfants-Rouges (création en 1615)', url: 'https://fr.wikipedia.org/wiki/March%C3%A9_des_Enfants-Rouges' } },
    P_VILLE_CHIFFRE,
    P_LEPTO_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 3e : l’arrondissement secteur par secteur',
    intro: 'Le 3e compte quatre quartiers administratifs : **Arts-et-Métiers**, **Enfants-Rouges**, **Archives** et **Sainte-Avoie**. Du marché couvert aux jardins des hôtels particuliers, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le marché des Enfants-Rouges et la rue de Bretagne',
        texte: 'Créé en **1615**, le **marché des Enfants-Rouges** et ses stands de cuisine, ouverts sur la **rue de Bretagne**, attirent une foule de clients. Déchets alimentaires, réserves et caves anciennes tout autour : nous intervenons chez les **commerçants** et dans les immeubles voisins.',
        photo: w3('marche-des-enfants-rouges.jpg', 'L’intérieur du marché couvert des Enfants-Rouges', 'Le marché des Enfants-Rouges, créé en 1615.', 'Popolon', 'CC BY-SA 3.0', 'Paris_III-March%C3%A9_des_Enfants-Rouges.jpg'),
      },
      {
        nom: 'Le Carreau du Temple',
        texte: 'L’ancienne halle du **Carreau du Temple**, rénovée, accueille marchés, salons et événements, au milieu d’immeubles anciens, d’ateliers et de restaurants. Rez-de-chaussée commerciaux, caves et cours : nous traitons avec le **syndic** et les exploitants.',
        photo: w3('carreau-du-temple.jpg', 'La halle métallique du Carreau du Temple', 'La halle du Carreau du Temple.', 'Carreau du Temple', 'CC BY-SA 4.0', 'Carreau_du_Temple,_Paris_9_April_2014.jpg'),
      },
      {
        nom: 'Le square du Temple',
        texte: 'Avec son plan d’eau, ses massifs et ses grands arbres, le **square du Temple** est l’un des jardins les plus fréquentés du quartier, face à la mairie de Paris Centre. Il relève de la Ville ; les immeubles qui le bordent doivent fermer caves et soupiraux.',
        photo: w3('square-du-temple.jpg', 'Le plan d’eau et les massifs fleuris du square du Temple', 'Le square du Temple.', 'Guilhem Vellut', 'CC BY 2.0', 'Square_du_Temple_@_Paris_(34253102842).jpg'),
      },
      {
        nom: 'Les hôtels particuliers et leurs jardins',
        texte: 'Autour des **Archives nationales** et du **musée Picasso** (hôtel Salé), le Marais aligne hôtels particuliers, cours pavées et jardins cachés, souvent divisés en appartements. Jardins, caves voûtées et vieux réseaux : les rats passent d’une cour à l’autre. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: w3('jardin-hotel-sale.jpg', 'Le jardin de l’hôtel Salé devant la façade du musée Picasso', 'Le jardin de l’hôtel Salé, devant le musée Picasso.', 'Chabe01', 'CC BY-SA 4.0', 'Jardin_H%C3%B4tel_Sal%C3%A9_L%C3%A9onor_Fini_-_Paris_III_(FR75)_-_2024-05-22_-_1.jpg'),
      },
      {
        nom: 'Arts-et-Métiers et Sainte-Avoie',
        texte: 'Entre le **Conservatoire national des arts et métiers** et la rue du Temple, des rues étroites d’immeubles anciens, de commerces de gros, d’ateliers et de restaurants. Réserves, cartons et caves communicantes : nous traitons commerces et copropriétés ensemble, puis rebouchons les passages.',
        photo: w3('rue-de-bretagne.jpg', 'La plaque de la rue de Bretagne dans le 3e arrondissement', 'Une plaque de rue du 3e arrondissement, rue de Bretagne.', 'Groume', 'CC BY-SA 2.0', 'Rue_de_Bretagne_(Paris_3).jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 3e', '75003'),
  dératiseur: P_DERATISEUR('à Paris 3e', '75003', { t: 'Des rats dans la cour d’un hôtel particulier', x: 'Cour pavée, jardin, caves voûtées et vieux réseaux : nous traitons tout l’immeuble avec le syndic, posons des grilles sur les soupiraux et rebouchons les passages vers les cours voisines.' }),
  mairie: P_MAIRIE('à Paris 3e', 'dans la rue ou un square', [['paris-4', 'Paris 4e'], ['paris-2', 'Paris 2e'], ['paris-10', 'Paris 10e'], ['paris-11', 'Paris 11e']]),
  faq: P_FAQ('à Paris 3e', [
    { q: 'J’habite près du marché des Enfants-Rouges : ai-je plus de risques ?', a: 'Un marché alimentaire est une source régulière de nourriture. Les immeubles voisins doivent surtout protéger leurs caves et locaux à poubelles : portes qui ferment, soupiraux grillagés, bacs fermés.' },
    { q: 'Quelle mairie contacter dans le 3e ?', a: 'La mairie de Paris Centre, installée dans le 3e, regroupe depuis 2020 les 1er, 2e, 3e et 4e arrondissements. Pour un rat sur l’espace public, utilisez l’application DansMaRue ; pour votre immeuble, c’est au propriétaire ou au syndic d’agir.' },
  ]),
  sources: P_SOURCES(P_INSEE(3, 'Paris 3e'), P_WIKI(3, 'quartiers, Paris Centre, Archives nationales, Carreau du Temple, square du Temple')),
}

// ── Paris 4e ──
const w4 = wp('paris-4')
REFONTE_DERATISATION['paris-4'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'Le square de la Tour-Saint-Jacques, site pilote de l’opération « Rats 360° » de la Ville en 2025, l’Hôtel de Ville, le Marais et la place des Vosges, l’île Saint-Louis et le port de l’Arsenal : le 4e est au cœur de Paris et de la lutte contre les rats. Nous y traitons les rats cave par cave.',
  societe: {
    titre: 'Société de dératisation à Paris 4e (75004) : de l’Hôtel de Ville à l’île Saint-Louis',
    paras: [
      `Le 4e arrondissement, dit **de l’Hôtel-de-Ville**, compte **27 332 habitants** sur **1,60 km²**. Il réunit quatre quartiers administratifs : **Saint-Merri**, **Saint-Gervais**, **Notre-Dame** et **l’Arsenal**. ${PARIS_CENTRE}`,
      'Il abrite l’**Hôtel de Ville**, le sud du **Marais**, la **place des Vosges**, l’**île Saint-Louis**, l’est de l’île de la Cité avec Notre-Dame, et le **port de l’Arsenal**, qui relie le canal Saint-Martin à la Seine. En 2025, le **square de la Tour-Saint-Jacques** a été l’un des **quatre sites pilotes** de l’opération « **Rats 360°** » de la Ville. Quais, jardins, restaurants et immeubles anciens à caves : pour une société de dératisation, le 4e demande un traitement précis, immeuble par immeuble.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans tout le 4e, 7 jours sur 7.',
      P_AUTRES('paris-4', 'Paris 4e'),
    ],
  },
  chiffres: [
    { valeur: '27 332', texte: 'habitants dans le 4e (population légale Insee), code postal 75004.', source: P_INSEE(4, 'Paris 4e') },
    { valeur: '4', texte: 'sites pilotes de l’opération « Rats 360° » de la Ville en 2025, dont le square de la Tour-Saint-Jacques, dans le 4e.', source: PARIS_RATS_V },
    P_VILLE_CHIFFRE,
    P_LEPTO_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 4e : l’arrondissement secteur par secteur',
    intro: 'Le 4e compte quatre quartiers administratifs : **Saint-Merri**, **Saint-Gervais**, **Notre-Dame** et **l’Arsenal**. Du square de la Tour-Saint-Jacques au port de l’Arsenal, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le square de la Tour-Saint-Jacques',
        texte: 'De juillet à septembre 2025, la Ville y a mené l’opération « **Rats 360°** » : rebouchage des terriers, réduction des zones de nichage, sensibilisation et verbalisation. Le square relève de la Ville ; les immeubles, restaurants et commerces voisins de la rue de Rivoli doivent protéger **caves**, **cuisines** et **locaux à poubelles**.',
        photo: w4('square-tour-saint-jacques.jpg', 'Le square de la Tour-Saint-Jacques et sa tour gothique', 'Le square de la Tour-Saint-Jacques, site pilote de l’opération « Rats 360° » en 2025.', 'LPLT', 'CC BY-SA 3.0', 'Square_de_la_Tour-Saint-jacques.JPG'),
      },
      {
        nom: 'L’Hôtel de Ville et les quais',
        texte: 'Autour de l’**Hôtel de Ville** et le long des **quais de Seine** : grands immeubles, cafés, restaurants et foule. Berges et réseaux d’eau servent de couloirs au surmulot : les immeubles riverains doivent surveiller caves et soupiraux.',
        photo: w4('hotel-de-ville.jpg', 'L’Hôtel de Ville de Paris vu depuis la Seine', 'L’Hôtel de Ville vu depuis la Seine.', 'Marcin Białek', 'CC BY-SA 3.0', 'Hotel_de_Ville_de_Paris_2012.JPG'),
      },
      {
        nom: 'Le Marais et la place des Vosges',
        texte: 'Dans le sud du **Marais**, autour de la **place des Vosges** (à cheval sur les 3e et 4e) : hôtels particuliers, cours pavées, restaurants et boutiques. Caves voûtées et cours communicantes : nous traitons l’immeuble entier avec le **syndic**. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: w4('place-des-vosges.jpg', 'La statue équestre de Louis XIII dans le square de la place des Vosges', 'Le square de la place des Vosges et la statue de Louis XIII.', 'Mbzt', 'CC BY-SA 4.0', 'F0723_Paris_IV_place_Vosges_statue_Louis_XIII_rwk.jpg'),
      },
      {
        nom: 'L’île Saint-Louis',
        texte: 'Sur l’**île Saint-Louis**, immeubles du XVIIe siècle, quais, restaurants et glaciers. Caves anciennes au bord de l’eau, cours étroites : les rats remontent des berges et des réseaux. Nous intervenons en copropriété et chez les commerçants.',
        photo: w4('ile-saint-louis.jpg', 'Les immeubles du quai d’Orléans sur l’île Saint-Louis', 'Le quai d’Orléans, sur l’île Saint-Louis.', 'GFreihalter', 'CC BY-SA 4.0', 'Paris_4e_%C3%8Ele_Saint-Louis_Quai_d%27Orl%C3%A9ans_867.jpg'),
      },
      {
        nom: 'L’Arsenal et son port',
        texte: 'Le **port de l’Arsenal** relie le canal Saint-Martin à la Seine, entre la Bastille et le quai de la Rapée : bateaux de plaisance, jardin en terrasse et immeubles riverains. Eau, végétation et quais : nous traitons caves, parkings et locaux à poubelles des immeubles voisins.',
        photo: w4('port-de-l-arsenal.jpg', 'Les bateaux du port de l’Arsenal et la colonne de Juillet au fond', 'Le port de l’Arsenal et la colonne de la Bastille.', 'Myrabella', 'CC BY-SA 4.0', 'Paris_port_Arsenal.jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 4e', '75004'),
  dératiseur: P_DERATISEUR('à Paris 4e', '75004', { t: 'Des rats dans une cave au bord de l’eau', x: 'Près des quais, de l’île Saint-Louis ou de l’Arsenal, les caves anciennes sont exposées : nous traitons tout le sous-sol, posons des grilles sur les soupiraux et rebouchons les passages.' }),
  mairie: P_MAIRIE('à Paris 4e', 'dans la rue, un square ou sur les quais', [['paris-3', 'Paris 3e'], ['paris-1', 'Paris 1er'], ['paris-11', 'Paris 11e'], ['paris-12', 'Paris 12e'], ['paris-5', 'Paris 5e']]),
  faq: P_FAQ('à Paris 4e', [
    { q: 'Qu’est-ce que l’opération « Rats 360° » à la Tour-Saint-Jacques ?', a: 'Une expérimentation de la Ville de Paris menée de juillet à septembre 2025 sur quatre sites, dont le square de la Tour-Saint-Jacques : rebouchage des terriers, réduction des zones de nichage, sensibilisation et verbalisation. Elle concerne l’espace public ; votre immeuble reste à la charge du propriétaire.' },
    { q: 'Quelle mairie contacter dans le 4e ?', a: 'Depuis 2020, la mairie de Paris Centre regroupe les 1er, 2e, 3e et 4e arrondissements. Pour un rat sur l’espace public, utilisez l’application DansMaRue ; pour votre immeuble, c’est au propriétaire ou au syndic d’agir.' },
  ]),
  sources: P_SOURCES(P_INSEE(4, 'Paris 4e'), P_WIKI(4, 'quartiers, Paris Centre, île Saint-Louis, Marais'), { label: 'Wikipédia, Port de l’Arsenal (relie le canal Saint-Martin à la Seine)', url: 'https://fr.wikipedia.org/wiki/Port_de_l%27Arsenal' }),
}

// ── Paris 5e (27/11/2026) ──
const w5 = wp('paris-5')
REFONTE_DERATISATION['paris-5'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'Le Jardin des plantes et ses 27 hectares, la rue Mouffetard et ses commerces de bouche, les arènes de Lutèce, le Panthéon et les universités, les quais de Seine : le 5e mêle jardins, restaurants et immeubles très anciens. Nous y traitons les rats cave par cave.',
  societe: {
    titre: 'Société de dératisation à Paris 5e (75005) : du Panthéon au Jardin des plantes',
    paras: [
      'Le 5e arrondissement, dit **du Panthéon**, compte **55 252 habitants** sur **2,54 km²**, soit près de **22 000 habitants au km²**. Il réunit quatre quartiers administratifs : **Saint-Victor**, **Jardin-des-Plantes**, **Val-de-Grâce** et **Sorbonne**.',
      'C’est le Quartier latin : universités, grandes écoles, le **Panthéon**, la **rue Mouffetard** et ses commerces, les **arènes de Lutèce**, le **Jardin des plantes** (27 hectares) et les **quais de Seine** avec le jardin Tino-Rossi. Immeubles parmi les plus anciens de Paris, caves voûtées, restaurants et résidences étudiantes : pour une société de dératisation, ce sont des **caves**, des **cuisines** et des immeubles en bordure de jardins à surveiller.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans tout le 5e, 7 jours sur 7.',
      P_AUTRES('paris-5', 'Paris 5e'),
    ],
  },
  chiffres: [
    { valeur: '55 252', texte: 'habitants dans le 5e (population légale Insee), code postal 75005.', source: P_INSEE(5, 'Paris 5e') },
    { valeur: '27 ha', texte: 'pour le Jardin des plantes, au bord de la Seine.', source: { label: 'Wikipédia, Jardin des plantes de Paris (superficie)', url: 'https://fr.wikipedia.org/wiki/Jardin_des_plantes_de_Paris' } },
    P_VILLE_CHIFFRE,
    P_LEPTO_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 5e : l’arrondissement secteur par secteur',
    intro: 'Le 5e compte quatre quartiers administratifs : **Saint-Victor**, **Jardin-des-Plantes**, **Val-de-Grâce** et **Sorbonne**. Des quais au Panthéon, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le Jardin des plantes',
        texte: 'Le **Jardin des plantes** (27 hectares), ses parterres, ses serres et sa ménagerie, borde la Seine et la gare d’Austerlitz. Il relève de son gestionnaire ; les immeubles riverains, rue Cuvier ou rue Geoffroy-Saint-Hilaire, doivent protéger **caves**, **cours** et **locaux à poubelles**.',
        photo: w5('jardin-des-plantes.jpg', 'Les parterres fleuris du Jardin des plantes', 'Les parterres du Jardin des plantes.', 'Nemo bis', 'CC BY-SA 3.0', '2015-05-27_Paris,_Jardin_des_plantes_01.jpg'),
      },
      {
        nom: 'La rue Mouffetard',
        texte: 'Primeurs, fromagers, boulangeries, restaurants et bars : la **rue Mouffetard** est une rue de bouche, très animée le soir. Réserves, cuisines, bacs à poubelles et caves anciennes : nous intervenons chez les **commerçants** (plan de lutte, registre) et dans les copropriétés au-dessus.',
        photo: w5('rue-mouffetard.jpg', 'Les étals et les terrasses de la rue Mouffetard', 'La rue Mouffetard et ses commerces.', 'LPLT', 'CC BY-SA 3.0', 'Rue_Mouffetard.JPG'),
      },
      {
        nom: 'Les arènes de Lutèce et Saint-Victor',
        texte: 'Autour des **arènes de Lutèce**, vestige gallo-romain devenu square, et du campus de Jussieu : immeubles anciens, résidences et rues calmes. Jardins, talus et vieux murs : nous contrôlons caves et soupiraux des immeubles voisins. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: w5('arenes-de-lutece.jpg', 'La piste et les gradins des arènes de Lutèce', 'Les arènes de Lutèce.', 'Brodigny', 'CC BY-SA 3.0', 'Ar%C3%A8nes_de_Lut%C3%A8ce_(vue_actuelle).jpg'),
      },
      {
        nom: 'Le Panthéon et la Sorbonne',
        texte: 'Sur la montagne Sainte-Geneviève, autour du **Panthéon** et de la **Sorbonne** : universités, bibliothèques, restaurants et résidences étudiantes. Cuisines collectives et sous-sols anciens : nous intervenons avec les **gestionnaires** de bâtiments et les syndics.',
        photo: w5('place-du-pantheon.jpg', 'La place du Panthéon et la façade du Panthéon', 'La place du Panthéon.', 'Jason Riedy', 'CC BY 2.0', 'Paris_75005_Place_du_Panth%C3%A9on_20160417_(3).jpg'),
      },
      {
        nom: 'Les quais et le jardin Tino-Rossi',
        texte: 'Le long du **quai Saint-Bernard**, le **jardin Tino-Rossi** et ses sculptures bordent la Seine. Berges, végétation et pique-niques : les rats suivent le fleuve. Les immeubles des quais doivent surtout protéger caves et locaux à poubelles.',
        photo: w5('jardin-tino-rossi.jpg', 'Un saule pleureur au bord de la Seine dans le jardin Tino-Rossi', 'Le jardin Tino-Rossi, au bord de la Seine.', 'Moonik', 'CC BY-SA 3.0', 'Paris_5e_Jardin_Tino_Rossi_001.JPG'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 5e', '75005'),
  dératiseur: P_DERATISEUR('à Paris 5e', '75005', { t: 'Des rats dans une résidence étudiante ou une cuisine collective', x: 'Cuisines partagées, locaux à poubelles et caves : nous traitons avec le gestionnaire, posons des postes sécurisés et rebouchons les passages.' }),
  mairie: P_MAIRIE('à Paris 5e', 'dans la rue, un square ou sur les quais', [['paris-6', 'Paris 6e'], ['paris-13', 'Paris 13e'], ['paris-14', 'Paris 14e'], ['paris-4', 'Paris 4e'], ['paris-12', 'Paris 12e']]),
  faq: P_FAQ('à Paris 5e', [
    { q: 'J’habite près de la rue Mouffetard : ai-je plus de risques ?', a: 'Une rue de commerces de bouche est une source régulière de nourriture. Les immeubles voisins doivent surtout protéger leurs caves et locaux à poubelles : portes qui ferment, soupiraux grillagés, bacs fermés.' },
    { q: 'J’ai un restaurant dans le Quartier latin : quelles obligations ?', a: 'Un plan de lutte contre les nuisibles, avec postes numérotés, plan de localisation et registre des passages, présenté lors des contrôles d’hygiène. Nous le mettons en place ([plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
  ]),
  sources: P_SOURCES(P_INSEE(5, 'Paris 5e'), P_WIKI(5, 'quartiers, Quartier latin, rue Mouffetard, Jardin des plantes')),
}

// ── Paris 6e (27/11/2026) ──
const w6 = wp('paris-6')
REFONTE_DERATISATION['paris-6'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'Le jardin du Luxembourg, Saint-Germain-des-Prés, la rue de Buci et ses restaurants, l’Odéon et les galeries de la rue de Seine : le 6e réunit jardins, cafés et immeubles anciens à caves. Nous y traitons les rats immeuble par immeuble, en toute discrétion.',
  societe: {
    titre: 'Société de dératisation à Paris 6e (75006) : du Luxembourg à Saint-Germain-des-Prés',
    paras: [
      'Le 6e arrondissement, dit **du Luxembourg**, compte **40 389 habitants** sur **2,15 km²**. Il réunit quatre quartiers administratifs : **Monnaie**, **Odéon**, **Notre-Dame-des-Champs** et **Saint-Germain-des-Prés**.',
      'Il abrite le **jardin du Luxembourg** (22,45 hectares) et le Sénat, l’**église Saint-Germain-des-Prés**, le **théâtre de l’Odéon**, la **rue de Buci** et ses restaurants, les galeries de la **rue de Seine** et des immeubles parmi les plus anciens de la rive gauche. Caves voûtées, cours, cafés, restaurants et hôtels : pour une société de dératisation, ce sont des **cuisines**, des **réserves** et des **caves** à surveiller.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans tout le 6e, 7 jours sur 7, discrètement.',
      P_AUTRES('paris-6', 'Paris 6e'),
    ],
  },
  chiffres: [
    { valeur: '40 389', texte: 'habitants dans le 6e (population légale Insee), code postal 75006.', source: P_INSEE(6, 'Paris 6e') },
    { valeur: '22,45 ha', texte: 'pour le jardin du Luxembourg, jardin du Sénat ouvert au public.', source: { label: 'Wikipédia, Jardin du Luxembourg (superficie)', url: 'https://fr.wikipedia.org/wiki/Jardin_du_Luxembourg' } },
    P_VILLE_CHIFFRE,
    P_LEPTO_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 6e : l’arrondissement secteur par secteur',
    intro: 'Le 6e compte quatre quartiers administratifs : **Monnaie**, **Odéon**, **Notre-Dame-des-Champs** et **Saint-Germain-des-Prés**. Du Luxembourg aux quais, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le jardin du Luxembourg',
        texte: 'Le **jardin du Luxembourg** (22,45 hectares), son grand bassin, ses pelouses et ses kiosques reçoivent chaque jour une foule de promeneurs. Il relève du Sénat ; les immeubles qui le bordent, rue de Vaugirard ou rue Guynemer, doivent protéger **caves**, **cours** et **locaux à poubelles**.',
        photo: w6('jardin-du-luxembourg.jpg', 'Le grand bassin du jardin du Luxembourg et ses promeneurs', 'Le grand bassin du jardin du Luxembourg.', 'GFreihalter', 'CC BY-SA 3.0', 'Paris_6e_Jardin_du_Luxembourg_Bassin_127.jpg'),
      },
      {
        nom: 'L’Odéon',
        texte: 'Autour du **théâtre de l’Odéon** et du carrefour de l’Odéon : immeubles anciens, librairies, cinémas, cafés et restaurants. Cuisines, réserves et caves voûtées : nous intervenons chez les **restaurateurs** et dans les copropriétés.',
        photo: w6('theatre-de-l-odeon.jpg', 'La façade à arcades du théâtre de l’Odéon', 'Le théâtre de l’Odéon, place Paul-Claudel.', 'Polymagou', 'CC BY-SA 4.0', 'Th%C3%A9%C3%A2tre_de_l%27Od%C3%A9on,_place_Paul-Claudel,_Paris_6e.jpg'),
      },
      {
        nom: 'Saint-Germain-des-Prés',
        texte: 'Autour de l’**église Saint-Germain-des-Prés**, ancienne abbatiale : cafés, brasseries, hôtels et boutiques. Sous-sols, cuisines professionnelles et locaux de service : nous travaillons avec un **plan de lutte**, discret, et une attestation pour les contrôles d’hygiène.',
        photo: w6('saint-germain-des-pres.jpg', 'Le clocher de l’église Saint-Germain-des-Prés et la place', 'L’église Saint-Germain-des-Prés et sa place.', 'Mbzt', 'CC BY 3.0', 'P1020882_Paris_VI_Place_Saint-Germain-des-pr%C3%A8s_Eglise_rwk.JPG'),
      },
      {
        nom: 'La rue de Buci',
        texte: 'Restaurants, terrasses et commerces de bouche : la **rue de Buci** et ses voisines concentrent la nourriture au pied d’immeubles anciens. Bacs à poubelles, réserves et caves communicantes : nous traitons commerces et copropriétés ensemble.',
        photo: w6('rue-de-buci.jpg', 'La rue de Buci, ses commerces et ses passants', 'La rue de Buci.', 'Guilhem Vellut', 'CC BY 2.0', 'Rue_de_Buci_(Paris)_2012-09-20.jpg'),
      },
      {
        nom: 'La rue de Seine et la Monnaie',
        texte: 'De la **rue de Seine** aux quais, autour de la Monnaie de Paris : galeries, hôtels particuliers, cours pavées et immeubles anciens. Caves voûtées et vieux réseaux, à deux pas de la Seine : nous contrôlons sous-sols et soupiraux. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: w6('rue-de-seine.jpg', 'La rue de Seine et ses immeubles anciens', 'La rue de Seine.', 'Ralf Treinen', 'CC BY-SA 3.0', 'Paris,_Rue_de_Seine.jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 6e', '75006'),
  dératiseur: P_DERATISEUR('à Paris 6e', '75006', { t: 'Des rats dans un hôtel ou une brasserie', x: 'Cuisines, réserves, sous-sols et locaux de service : plan de lutte, postes numérotés, registre et attestation. Nous intervenons avant l’ouverture ou après la fermeture, discrètement.' }),
  mairie: P_MAIRIE('à Paris 6e', 'dans la rue, un square ou sur les quais', [['paris-5', 'Paris 5e'], ['paris-7', 'Paris 7e'], ['paris-14', 'Paris 14e'], ['paris-15', 'Paris 15e'], ['paris-1', 'Paris 1er']]),
  faq: P_FAQ('à Paris 6e', [
    { q: 'J’habite près du jardin du Luxembourg : ai-je plus de risques ?', a: 'Les grands jardins offrent abri et nourriture aux rongeurs. Les immeubles riverains doivent surtout protéger caves, soupiraux et locaux à poubelles, et réagir dès les premiers signes.' },
    { q: 'Pouvez-vous intervenir discrètement dans un hôtel ou un restaurant ?', a: 'Oui : intervention avant l’ouverture ou après la fermeture, postes discrets et sécurisés, plan de lutte et attestation pour vos contrôles d’hygiène.' },
  ]),
  sources: P_SOURCES(P_INSEE(6, 'Paris 6e'), P_WIKI(6, 'quartiers, Luxembourg, Saint-Germain-des-Prés')),
}

// ── Paris 7e (27/11/2026) ──
const w7 = wp('paris-7')
REFONTE_DERATISATION['paris-7'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'Le Champ-de-Mars et la tour Eiffel, les Invalides, les berges de Seine, la rue Cler et ses commerces, les hôtels particuliers du faubourg Saint-Germain : le 7e mêle grands espaces verts, ministères et immeubles bourgeois. Nous y traitons les rats immeuble par immeuble.',
  societe: {
    titre: 'Société de dératisation à Paris 7e (75007) : du Champ-de-Mars aux Invalides',
    paras: [
      'Le 7e arrondissement, dit **du Palais-Bourbon**, compte **48 015 habitants** sur **4,08 km²**. Il réunit quatre quartiers administratifs : **Saint-Thomas-d’Aquin**, **Invalides**, **École-Militaire** et **Gros-Caillou**.',
      'Il abrite la **tour Eiffel** et le **Champ-de-Mars** (24,3 hectares), les **Invalides**, l’Assemblée nationale, de nombreux ministères et ambassades, les **berges de Seine** et, dans l’ancien faubourg Saint-Germain, des **hôtels particuliers** avec jardins. Immeubles haussmanniens à caves, rues commerçantes comme la **rue Cler**, restaurants et grandes pelouses : pour une société de dératisation, ce sont des **caves**, des **jardins** et des **cuisines** à surveiller.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves, jardins et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans tout le 7e, 7 jours sur 7, discrètement.',
      P_AUTRES('paris-7', 'Paris 7e'),
    ],
  },
  chiffres: [
    { valeur: '48 015', texte: 'habitants dans le 7e (population légale Insee), code postal 75007.', source: P_INSEE(7, 'Paris 7e') },
    { valeur: '24,3 ha', texte: 'pour le Champ-de-Mars, au pied de la tour Eiffel.', source: { label: 'Wikipédia, Champ-de-Mars (superficie)', url: 'https://fr.wikipedia.org/wiki/Champ-de-Mars_(Paris)' } },
    P_VILLE_CHIFFRE,
    P_LEPTO_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 7e : l’arrondissement secteur par secteur',
    intro: 'Le 7e compte quatre quartiers administratifs : **Saint-Thomas-d’Aquin**, **Invalides**, **École-Militaire** et **Gros-Caillou**. Du Champ-de-Mars aux berges, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Le Champ-de-Mars et la tour Eiffel',
        texte: 'Les pelouses du **Champ-de-Mars** (24,3 hectares) accueillent chaque jour des milliers de visiteurs et de pique-niques. Elles relèvent de la Ville ; les immeubles de l’avenue de Suffren, de l’avenue de La Bourdonnais et des rues voisines doivent protéger **caves**, **cours** et **locaux à poubelles**.',
        photo: w7('champ-de-mars.jpg', 'Les pelouses du Champ-de-Mars et la tour Eiffel', 'Le Champ-de-Mars, au pied de la tour Eiffel.', 'zianis', 'CC BY-SA 3.0', 'Vue_de_la_Tour_Eiffel_depuis_le_champ_de_Mars.jpg'),
      },
      {
        nom: 'Les berges de Seine',
        texte: 'Du port de Suffren au pont de l’Alma, les **berges** accueillent bateaux, restaurants flottants et promeneurs. L’eau et les déchets alimentaires attirent le surmulot : les immeubles des quais doivent surveiller caves et soupiraux.',
        photo: w7('port-de-suffren.jpg', 'Les berges de Seine au port de Suffren, avec des bateaux amarrés', 'Les berges de Seine au port de Suffren.', 'Victor Grigas', 'CC BY-SA 3.0', 'Paris_75007_Port_de_Suffren_Vedettes_de_Paris_20140624.jpg'),
      },
      {
        nom: 'Les Invalides',
        texte: 'Autour des **Invalides** et de leur esplanade : grands immeubles, ministères, musées et restaurants. Sous-sols, cuisines collectives et grands jardins : nous intervenons avec les **gestionnaires** d’immeubles et les syndics.',
        photo: w7('invalides.jpg', 'Le dôme doré des Invalides', 'Le dôme des Invalides.', 'Benh Lieu Song', 'CC BY 2.5', 'Invalides_2007_03_11.jpg'),
      },
      {
        nom: 'La rue Cler et le Gros-Caillou',
        texte: 'La **rue Cler** et ses voisines alignent primeurs, fromagers, boulangeries et restaurants au pied d’immeubles anciens. Réserves, cuisines et caves : nous intervenons chez les **commerçants** (plan de lutte, registre) et dans les copropriétés.',
        photo: w7('rue-cler.jpg', 'La rue Cler et ses immeubles, dans le quartier du Gros-Caillou', 'La rue Cler, quartier du Gros-Caillou.', 'Mbzt', 'CC BY-SA 3.0', 'P1200290_Paris_VII_rue_Cler_rwk.jpg'),
      },
      {
        nom: 'Le faubourg Saint-Germain et la rue du Bac',
        texte: 'Autour de la **rue du Bac**, de la rue de Grenelle et de la rue de Varenne : hôtels particuliers, ministères, ambassades, jardins privés et grands immeubles. Jardins, caves profondes et dépendances : nous intervenons discrètement, planifiés avec le gardien ou l’intendance. Voir [rat dans le compost](/blog/rat-compost).',
        photo: w7('rue-du-bac.jpg', 'La rue du Bac et ses immeubles en pierre de taille', 'La rue du Bac.', 'Chabe01', 'CC BY-SA 4.0', 'Rue_Bac_-_Paris_VII_(FR75)_-_2021-08-07_-_1.jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 7e', '75007'),
  dératiseur: P_DERATISEUR('à Paris 7e', '75007', { t: 'Des rats dans le jardin d’un hôtel particulier', x: 'Terriers au pied des massifs, passages vers les caves et les dépendances : nous traitons la colonie et fermons les accès, avec une intervention discrète planifiée avec le gardien ou l’intendance.' }),
  mairie: P_MAIRIE('à Paris 7e', 'dans la rue, au Champ-de-Mars ou sur les berges', [['paris-15', 'Paris 15e'], ['paris-6', 'Paris 6e'], ['paris-16', 'Paris 16e'], ['paris-8', 'Paris 8e'], ['paris-1', 'Paris 1er']]),
  faq: P_FAQ('à Paris 7e', [
    { q: 'J’habite près du Champ-de-Mars : ai-je plus de risques ?', a: 'Les grandes pelouses très fréquentées et les pique-niques nourrissent les rongeurs. Les immeubles riverains doivent surtout protéger caves, soupiraux et locaux à poubelles, et réagir dès les premiers signes.' },
    { q: 'Pouvez-vous intervenir discrètement ?', a: 'Oui : rendez-vous planifié avec vous, le gardien ou l’intendance, postes discrets et sécurisés, attestation d’intervention remise par e-mail.' },
  ]),
  sources: P_SOURCES(P_INSEE(7, 'Paris 7e'), P_WIKI(7, 'quartiers, Palais-Bourbon, Invalides, Champ-de-Mars')),
}

// ── Paris 8e (27/11/2026) ──
const w8 = wp('paris-8')
REFONTE_DERATISATION['paris-8'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'Les Champs-Élysées et leurs jardins, le parc Monceau, la Madeleine, la gare Saint-Lazare, palaces, restaurants et bureaux : le 8e compte peu d’habitants mais une foule de cuisines, de sous-sols et de commerces. Nous y traitons les rats établissement par établissement.',
  societe: {
    titre: 'Société de dératisation à Paris 8e (75008) : des Champs-Élysées au parc Monceau',
    paras: [
      'Le 8e arrondissement, dit **de l’Élysée**, compte **35 317 habitants** sur **3,88 km²**. Il réunit quatre quartiers administratifs : **Champs-Élysées**, **Faubourg-du-Roule**, **Madeleine** et **Europe**.',
      'C’est un arrondissement d’affaires, de palaces et de commerces : l’**avenue des Champs-Élysées** et ses **jardins** (13,75 hectares), le **parc Monceau** (8,25 hectares), la **Madeleine**, la **gare Saint-Lazare**, la rue du Faubourg-Saint-Honoré, des sièges sociaux et des immeubles haussmanniens. Grandes cuisines, sous-sols, parkings et locaux de service : pour une société de dératisation, le 8e se traite surtout avec les **gestionnaires** d’immeubles et les **exploitants**.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves, parkings et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans tout le 8e, 7 jours sur 7, de nuit si nécessaire.',
      P_AUTRES('paris-8', 'Paris 8e'),
    ],
  },
  chiffres: [
    { valeur: '35 317', texte: 'habitants dans le 8e (population légale Insee), code postal 75008.', source: P_INSEE(8, 'Paris 8e') },
    { valeur: '13,75 ha', texte: 'pour les jardins des Champs-Élysées, entre la Concorde et le rond-point.', source: { label: 'Wikipédia, Jardins des Champs-Élysées (superficie)', url: 'https://fr.wikipedia.org/wiki/Jardins_des_Champs-%C3%89lys%C3%A9es' } },
    { valeur: '8,25 ha', texte: 'pour le parc Monceau, entouré d’hôtels particuliers.', source: { label: 'Wikipédia, Parc Monceau (superficie)', url: 'https://fr.wikipedia.org/wiki/Parc_Monceau' } },
    P_VILLE_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 8e : l’arrondissement secteur par secteur',
    intro: 'Le 8e compte quatre quartiers administratifs : **Champs-Élysées**, **Faubourg-du-Roule**, **Madeleine** et **Europe**. Des jardins de l’avenue aux voies de Saint-Lazare, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'Les jardins des Champs-Élysées',
        texte: 'Entre la Concorde et le rond-point, les **jardins des Champs-Élysées** (13,75 hectares) bordent théâtres, restaurants et pavillons. Ils relèvent de la Ville ; les établissements voisins doivent protéger **cuisines**, **réserves** et **locaux à poubelles**.',
        photo: w8('jardins-des-champs-elysees.jpg', 'Un ginkgo doré dans les jardins des Champs-Élysées', 'Les jardins des Champs-Élysées en automne.', 'Wolfgang Moroder', 'CC BY-SA 3.0', 'Jardins_des_Champs-%C3%89lys%C3%A9es_Paris.jpg'),
      },
      {
        nom: 'L’avenue des Champs-Élysées',
        texte: 'Sur l’**avenue des Champs-Élysées** et dans les rues voisines : restaurants, hôtels, boutiques, bureaux et grands sous-sols. Les cuisines tournent tard et les poubelles sont nombreuses : nous mettons en place des **plans de lutte** et intervenons de nuit si besoin.',
        photo: w8('avenue-des-champs-elysees.jpg', 'Les arbres illuminés de l’avenue des Champs-Élysées, la nuit', 'L’avenue des Champs-Élysées illuminée.', 'Pierre Blaché', 'CC0', 'Avenue_des_Champs-Elys%C3%A9es,_Paris_12_December_2020.jpg'),
      },
      {
        nom: 'Le parc Monceau',
        texte: 'Le **parc Monceau** (8,25 hectares) et ses allées sont entourés d’hôtels particuliers et d’immeubles cossus. Le parc relève de la Ville ; jardins privés, caves profondes et dépendances, des propriétaires. Voir [rat dans le compost](/blog/rat-compost).',
        photo: w8('parc-monceau.jpg', 'Une allée ombragée du parc Monceau', 'Une allée du parc Monceau.', 'Chabe01', 'CC BY-SA 4.0', 'All%C3%A9e_Sud_Ouest_Parc_Monceau_-_Paris_VIII_(FR75)_-_2021-09-14_-_1.jpg'),
      },
      {
        nom: 'La Madeleine',
        texte: 'Autour de l’**église de la Madeleine** : épiceries fines, traiteurs, restaurants, marché aux fleurs et bureaux. Réserves alimentaires et sous-sols : nous intervenons chez les **commerçants** et dans les immeubles de bureaux, avec un dispositif discret.',
        photo: w8('eglise-de-la-madeleine.jpg', 'Les colonnes de l’église de la Madeleine', 'L’église de la Madeleine.', 'Guilhem Vellut', 'CC BY 2.0', 'North_facade_of_%C3%89glise_de_la_Madeleine,_Paris_13_June_2017.jpg'),
      },
      {
        nom: 'Saint-Lazare et le quartier de l’Europe',
        texte: 'Autour de la **gare Saint-Lazare** et des voies du quartier de l’**Europe** : flux de voyageurs, restauration rapide, commerces et immeubles anciens. Voies, talus et sous-sols : les rats y trouvent abri ; nous traitons les immeubles et les commerces riverains.',
        photo: w8('gare-saint-lazare.jpg', 'La façade de la gare Saint-Lazare et son horloge', 'La gare Saint-Lazare.', 'Moonik', 'CC BY-SA 3.0', 'Gare_de_Paris-Saint-Lazare_001.jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 8e', '75008'),
  dératiseur: P_DERATISEUR('à Paris 8e', '75008', { t: 'Des rats dans un immeuble de bureaux ou un palace', x: 'Sous-sols, cuisines d’entreprise, locaux de service et parkings : plan de lutte, postes numérotés, registre et attestation, interventions hors des heures d’ouverture.' }),
  mairie: P_MAIRIE('à Paris 8e', 'dans la rue, un jardin ou sur l’avenue', [['paris-17', 'Paris 17e'], ['paris-16', 'Paris 16e'], ['paris-9', 'Paris 9e'], ['paris-1', 'Paris 1er'], ['paris-7', 'Paris 7e']]),
  faq: P_FAQ('à Paris 8e', [
    { q: 'Intervenez-vous la nuit pour les restaurants et les hôtels ?', a: 'Oui : nous intervenons avant l’ouverture, après la fermeture ou la nuit, sans majoration, pour ne pas gêner votre clientèle. Plan de lutte et attestation fournis.' },
    { q: 'Des rats dans un immeuble de bureaux : qui doit agir ?', a: 'Le propriétaire ou le gestionnaire de l’immeuble pour les parties communes et les sous-sols, chaque occupant pour ses locaux. Un traitement coordonné sur tout le bâtiment est le plus efficace.' },
  ]),
  sources: P_SOURCES(P_INSEE(8, 'Paris 8e'), P_WIKI(8, 'quartiers, Élysée, Champs-Élysées, gare Saint-Lazare')),
}

// ── Paris 9e (27/11/2026) ──
const w9 = wp('paris-9')
REFONTE_DERATISATION['paris-9'] = {
  maj: '2026-11-27',
  quiPaie: QUI_PAIE_75,
  reglement: REGLEMENT_75,
  accroche: 'L’Opéra et les grands magasins, la rue des Martyrs et ses commerces de bouche, la Nouvelle Athènes et la place Saint-Georges, les squares d’Anvers et Montholon : le 9e est dense, commerçant et ancien. Nous y traitons les rats cave par cave.',
  societe: {
    titre: 'Société de dératisation à Paris 9e (75009) : de l’Opéra à la rue des Martyrs',
    paras: [
      'Le 9e arrondissement, dit **de l’Opéra**, compte **57 271 habitants** sur **2,18 km²**, soit plus de **26 000 habitants au km²**. Il réunit quatre quartiers administratifs : **Saint-Georges**, **Chaussée-d’Antin**, **Faubourg-Montmartre** et **Rochechouart**.',
      'Au sud, l’**Opéra Garnier** et les **grands magasins** du boulevard Haussmann, bureaux et restaurants ; au nord, la **Nouvelle Athènes** autour de la **place Saint-Georges**, la **rue des Martyrs** et ses commerces de bouche, et des squares de quartier comme le **square d’Anvers** et le **square Montholon**. Immeubles anciens à caves, cours, restaurants et commerces : pour une société de dératisation, ce sont des **cuisines**, des **réserves** et des **caves** à surveiller.',
      'La **Ville de Paris** traite l’espace public, mais dans les cours, caves et bâtiments privés, la lutte **incombe aux propriétaires**. Nous intervenons dans tout le 9e, 7 jours sur 7.',
      P_AUTRES('paris-9', 'Paris 9e'),
    ],
  },
  chiffres: [
    { valeur: '57 271', texte: 'habitants dans le 9e (population légale Insee), code postal 75009.', source: P_INSEE(9, 'Paris 9e') },
    { valeur: '≈ 26 000', texte: 'habitants au km² : un arrondissement dense, aux immeubles serrés.', source: P_INSEE(9, 'Paris 9e') },
    P_VILLE_CHIFFRE,
    P_LEPTO_CHIFFRE,
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Paris 9e : l’arrondissement secteur par secteur',
    intro: 'Le 9e compte quatre quartiers administratifs : **Saint-Georges**, **Chaussée-d’Antin**, **Faubourg-Montmartre** et **Rochechouart**. De l’Opéra au boulevard de Rochechouart, voici ce que chaque secteur implique pour une dératisation.',
    zones: [
      {
        nom: 'L’Opéra et les grands magasins',
        texte: 'Autour de l’**Opéra Garnier** et des **grands magasins** du boulevard Haussmann : restaurants, bureaux, hôtels et grands sous-sols. Cuisines professionnelles, réserves et locaux de service : nous mettons en place des **plans de lutte** et intervenons hors des heures d’ouverture.',
        photo: w9('opera-garnier.jpg', 'La façade principale de l’Opéra Garnier', 'L’Opéra Garnier.', 'Suicasmo', 'CC BY-SA 4.0', 'Principal_facade_of_the_Op%C3%A9ra_Garnier_20150803.jpg'),
      },
      {
        nom: 'La rue des Martyrs',
        texte: 'Boulangeries, fromagers, primeurs, traiteurs et restaurants : la **rue des Martyrs** est une rue de bouche qui monte vers Montmartre. Réserves, bacs à poubelles et caves anciennes : nous intervenons chez les **commerçants** et dans les copropriétés au-dessus.',
        photo: w9('rue-des-martyrs.jpg', 'La rue des Martyrs, ses commerces et ses passants', 'La rue des Martyrs.', 'A bit iffy', 'CC BY-SA 4.0', 'Rue_des_Martyrs,_Paris.jpg'),
      },
      {
        nom: 'La place Saint-Georges et la Nouvelle Athènes',
        texte: 'Autour de la **place Saint-Georges**, la **Nouvelle Athènes** aligne hôtels particuliers, cités, cours et immeubles du XIXe siècle. Cours pavées, jardins cachés et caves voûtées : les rats passent d’une cour à l’autre. Voir [rats dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: w9('place-saint-georges.jpg', 'La place Saint-Georges, sa fontaine et ses immeubles', 'La place Saint-Georges.', 'Celette', 'CC BY-SA 4.0', 'Place_Saint-Georges,_Paris_9e.jpg'),
      },
      {
        nom: 'Le square d’Anvers et Rochechouart',
        texte: 'Le **square d’Anvers**, son kiosque et sa vue sur le Sacré-Cœur bordent le boulevard de Rochechouart, ses commerces et ses immeubles. Le square relève de la Ville ; les immeubles riverains doivent fermer caves, soupiraux et locaux à poubelles.',
        photo: w9('square-d-anvers.jpg', 'Le kiosque du square d’Anvers et le Sacré-Cœur au fond', 'Le square d’Anvers et le Sacré-Cœur.', 'Mbzt', 'CC BY 3.0', 'P1150251_Paris_IX_square_d%27Anvers_rwk.jpg'),
      },
      {
        nom: 'Le square Montholon et le Faubourg-Montmartre',
        texte: 'Autour du **square Montholon** et de la rue du Faubourg-Montmartre : immeubles anciens, restaurants, commerces de gros et passages. Réserves, caves communicantes et poubelles : nous traitons commerces et copropriétés ensemble.',
        photo: w9('square-montholon.jpg', 'Le square Montholon vu d’en haut, entouré d’immeubles', 'Le square Montholon.', 'Orodrigu', 'CC BY-SA 3.0', 'SquareMontholon.jpg'),
      },
    ],
  },
  intervention: P_INTERVENTION('à Paris 9e', '75009'),
  dératiseur: P_DERATISEUR('à Paris 9e', '75009', { t: 'Des rats dans une cour de la Nouvelle Athènes', x: 'Cour pavée, jardin, caves voûtées et vieux réseaux : nous traitons tout l’immeuble avec le syndic, posons des grilles sur les soupiraux et rebouchons les passages vers les cours voisines.' }),
  mairie: P_MAIRIE('à Paris 9e', 'dans la rue ou un square', [['paris-18', 'Paris 18e'], ['paris-10', 'Paris 10e'], ['paris-8', 'Paris 8e'], ['paris-2', 'Paris 2e'], ['paris-17', 'Paris 17e']]),
  faq: P_FAQ('à Paris 9e', [
    { q: 'J’habite près de la rue des Martyrs : ai-je plus de risques ?', a: 'Une rue de commerces de bouche est une source régulière de nourriture. Les immeubles voisins doivent surtout protéger leurs caves et locaux à poubelles : portes qui ferment, soupiraux grillagés, bacs fermés.' },
    { q: 'J’ai un restaurant près de l’Opéra : quelles obligations ?', a: 'Un plan de lutte contre les nuisibles, avec postes numérotés, plan de localisation et registre des passages, présenté lors des contrôles d’hygiène. Nous le mettons en place ([plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
  ]),
  sources: P_SOURCES(P_INSEE(9, 'Paris 9e'), P_WIKI(9, 'quartiers, Opéra, Saint-Georges, Rochechouart')),
}

export const refonteDerat = (slug: string) => REFONTE_DERATISATION[slug]

// ── Yvelines (78) : sources communes (30/11/2026). Aucun texte officiel lisible ne donne le numéro de l'article
// « rongeurs » du règlement sanitaire départemental des Yvelines (arrêté préfectoral du 16 juillet 1979) : on ne cite pas de numéro.
const QUI_PAIE_78 = '**Qui paie** : dans un logement loué, le bailleur doit fournir un logement exempt de nuisibles (loi du 6 juillet 1989, **article 6**) ; en copropriété, les parties communes relèvent du **syndic** ; une maison, de son propriétaire.'
const REGLEMENT_78 = 'loi du 6 juillet 1989 et règlement sanitaire départemental des Yvelines'
const geo78 = (code: string, nom: string): Source => ({ label: `Découpage administratif (Insee), geo.api.gouv.fr : commune ${code}, ${nom}`, url: `https://geo.api.gouv.fr/communes?code=${code}&fields=nom,code,codesPostaux,population,surface` })
const insee78 = (code: string, nom: string): Source => ({ label: `Insee, comparateur de territoires, ${nom} (RP 2023)`, url: `https://www.insee.fr/fr/statistiques/1405599?geo=COM-${code}` })
const wiki78 = (titre: string, detail: string): Source => ({ label: `Wikipédia, ${titre} (${detail})`, url: `https://fr.wikipedia.org/wiki/${encodeURIComponent(titre.replace(/ /g, '_'))}` })

// ── Versailles (30/11/2026) ──
REFONTE_DERATISATION['versailles'] = {
  maj: '2026-11-30',
  quiPaie: QUI_PAIE_78,
  reglement: REGLEMENT_78,
  accroche: 'Les halles du marché Notre-Dame, les cours et caves du quartier Saint-Louis, la gare des Chantiers, les pavillons de Porchefontaine et de Montreuil, et à l’ouest le parc du château : à Versailles, préfecture des Yvelines, les rats suivent les commerces de bouche, les caves anciennes et les lisières boisées. Nous les traitons quartier par quartier.',
  societe: {
    titre: 'Société de dératisation à Versailles (78000) : Notre-Dame, Saint-Louis, Chantiers et Porchefontaine',
    paras: [
      'Préfecture des Yvelines, Versailles compte **84 095 habitants** (Insee, 2023) et **43 246 logements**, avec environ **3 210 habitants au km²**. La ville s’ordonne autour de la place d’Armes et de trois grandes avenues ; à l’ouest, le **parc du château** occupe une large part du territoire, et la forêt de Fausses-Reposes borde l’est.',
      'Les quartiers historiques **Notre-Dame** et **Saint-Louis**, tracés en damier autour d’un carré central, gardent des immeubles anciens à caves voûtées, des cours intérieures et des commerces de bouche autour des halles du marché Notre-Dame. Plus loin, **Montreuil**, **Porchefontaine**, **Clagny-Glatigny** et les **Chantiers** mêlent pavillons, jardins et résidences : rats dans les caves au centre, rats et souris dans les jardins et les sous-sols ailleurs.',
      'Nos techniciens rejoignent Versailles depuis Saint-Maurice par l’A86 et la N118, tous les jours. Notre **société de dératisation** se déplace aussi en **urgence** le soir et le week-end, sans majoration.',
      'Nos autres pages pour la ville : [punaises de lit à Versailles](/punaises-de-lit/versailles), [souris à Versailles](/souris/versailles), [cafards à Versailles](/cafards/versailles) et [fourmis à Versailles](/fourmis/versailles).',
    ],
  },
  chiffres: [
    { valeur: '84 095', texte: 'habitants (Insee, 2023) : la plus grande ville des Yvelines, code postal 78000.', source: insee78('78646', 'Versailles') },
    { valeur: '≈ 3 210', texte: 'habitants au km² (Insee, 2023), alors que le parc du château couvre une grande part de l’ouest de la commune.', source: insee78('78646', 'Versailles') },
    { valeur: '43 246', texte: 'logements (Insee, 2023) : immeubles anciens à caves dans les quartiers historiques, pavillons et résidences ailleurs.', source: insee78('78646', 'Versailles') },
    { valeur: '2', texte: 'quartiers historiques tracés en damier, Notre-Dame et Saint-Louis, chacun autour d’un carré central, d’après Wikipédia.', source: wiki78('Versailles', 'urbanisme') },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Versailles : la ville quartier par quartier',
    intro: 'Entre le parc du château à l’ouest et la forêt à l’est, Versailles réunit des quartiers historiques serrés, des quartiers de gare et des secteurs pavillonnaires. Voici ce que chacun implique pour une dératisation.',
    zones: [
      {
        nom: 'Notre-Dame et le marché',
        texte: 'Autour de la place du **Marché-Notre-Dame**, ceinturée par ses halles, les commerces de bouche, les restaurants et les poubelles de fin de marché nourrissent les rongeurs. Caves voûtées et cours intérieures leur offrent des abris : nous traitons les réserves, les caves et les locaux à poubelles avec les syndics. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: { src: '/villes/versailles/passage-notre-dame.jpg', alt: 'Un passage entre deux portes dans le quartier Notre-Dame à Versailles', legende: 'Un **passage du quartier Notre-Dame** : cours et caves anciennes, premiers points à contrôler.', credit: 'Henry Salomé', licence: 'CC BY-SA 3.0', page: W + 'Versailles_Passage_2_portes1.jpg' },
      },
      {
        nom: 'Saint-Louis et ses carrés',
        texte: 'Le quartier **Saint-Louis**, au sud de l’axe du château, garde ses maisons basses et ses carrés. Les caves anciennes, aux murs de pierre fissurés et aux passages de canalisations, laissent circuler les rats d’une maison à l’autre : la dératisation se coordonne entre voisins, avec rebouchage. Voir [rat dans les murs ou les cloisons](/blog/rat-dans-les-murs-cloisons).',
        photo: { src: '/villes/versailles/carre-saint-louis.jpg', alt: 'Les maisons basses d’un carré du quartier Saint-Louis à Versailles', legende: 'Un **carré Saint-Louis** : caves en pierre, passages traités entre voisins.', credit: 'Henry Salomé', licence: 'CC BY-SA 3.0', page: W + 'Versailles_Vue_du_carr%C3%A9_Saint-Louis.JPG' },
      },
      {
        nom: 'Le centre et les grandes avenues',
        texte: 'Rue Royale, avenues de Paris, de Saint-Cloud et de Sceaux : immeubles anciens, commerces en rez-de-chaussée et copropriétés. Les rats empruntent les réseaux et les gaines jusqu’aux caves ; nous posons des postes verrouillés au sous-sol et contrôlons les locaux techniques.',
        photo: { src: '/villes/versailles/rue-royale.jpg', alt: 'La rue Royale et ses immeubles anciens à Versailles', legende: 'La **rue Royale** : immeubles anciens et commerces, caves traitées avec le syndic.', credit: 'Celette', licence: 'CC BY-SA 4.0', page: W + 'Rue_Royale,_Versailles.jpg' },
      },
      {
        nom: 'Les Chantiers et l’avenue de Paris',
        texte: 'Autour de la **gare des Chantiers** et de l’avenue de Paris, bureaux, université, restaurants et résidences récentes : parkings souterrains et locaux à déchets sont les zones sensibles. Pour les professionnels, nous tenons un registre et un plan de postes. Voir [dératisation pour les professionnels](/professionnels).',
        photo: { src: '/villes/versailles/universite.jpg', alt: 'Le bâtiment de la présidence de l’université, avenue de Paris à Versailles', legende: 'L’**avenue de Paris** : bureaux, université et résidences, parkings et locaux à déchets à surveiller.', credit: 'Hobbycheck', licence: 'CC0', page: W + 'B%C3%A2timent_de_la_pr%C3%A9sidence_de_l%27Universit%C3%A9_de_Versailles-Saint-Quentin-en-Yvelines.jpg' },
      },
      {
        nom: 'Porchefontaine, Montreuil et les lisières',
        texte: 'Les quartiers pavillonnaires de **Porchefontaine**, **Montreuil** et **Clagny-Glatigny** touchent la forêt et les grands espaces verts. Jardins, composteurs, abris et vides sanitaires attirent rats et souris, surtout à l’automne : nous traitons les terriers et fermons les accès au bâti. Voir [rat dans le compost](/blog/rat-compost).',
        photo: { src: '/villes/versailles/cote-champs.jpg', alt: 'Les quartiers résidentiels de Versailles vus depuis la plaine', legende: 'Les **quartiers résidentiels** vus de la plaine : jardins et lisières, terriers et accès à surveiller.', credit: 'Remi Jouan', licence: 'CC BY-SA 3.0', page: W + 'Versailles_cote_champs.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Versailles (78000) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes, des traces ou des dégâts : nous identifions rat ou souris et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble ancien : caves voûtées, cours, local à poubelles. Maison : jardin, abri, vide sanitaire, combles. Commerce : réserves, cuisine et arrière-cour.' },
      { t: 'Le dispositif adapté', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Passages rebouchés, grilles posées, postes contrôlés jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Versailles (78000) : les situations que nous traitons',
    cas: [
      { t: 'Des rats dans les caves d’un immeuble ancien', x: 'Caves voûtées et passages de canalisations relient les immeubles : nous traitons tout le sous-sol avec le syndic, puis rebouchons les passages.' },
      { t: 'Des rongeurs dans un commerce du marché', x: 'Postes numérotés, plan de localisation, passages hors des heures d’ouverture, registre et attestation pour vos contrôles d’hygiène.' },
      { t: 'Des rats dans un jardin de Porchefontaine', x: 'Terriers au pied des haies, composteur, abri de jardin : traitement des galeries et fermeture des accès à la maison. Voir [trou dans le jardin](/blog/trou-dans-le-jardin).' },
      { t: 'Des bruits dans les combles', x: 'Rat, souris ou lérot : voir [lérot dans le grenier](/blog/lerot-grenier-combles). Nous identifions l’animal avant de traiter.' },
      { t: 'Des souris dans un appartement', x: 'Elles passent par les gaines et le pourtour des tuyaux : voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles) et [souris à Versailles](/souris/versailles).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Versailles',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** un logement décent, exempt de nuisibles. En copropriété, caves, cours et locaux à poubelles relèvent du **syndic** ; une maison, de son propriétaire. Locataire, signalez les rats **par écrit**, avec photos et dates.',
      'Le **règlement sanitaire départemental des Yvelines** encadre l’hygiène des immeubles et des abords. La commune agit sur l’espace public ; à l’intérieur des propriétés, c’est au propriétaire, au syndic ou au bailleur de faire intervenir une entreprise de dératisation.',
      'Nous intervenons aussi tout autour, en dératisation à [Saint-Germain-en-Laye](/deratisation/saint-germain-en-laye), [Montigny-le-Bretonneux](/deratisation/montigny-le-bretonneux) et [Trappes](/deratisation/trappes). Toutes nos villes du département : [dératisation dans les Yvelines](/deratisation/yvelines).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Versailles ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Immeuble, maison ou commerce : prix sur devis gratuit, donné avant l’intervention. Garantie 1 an.' },
    { q: 'Pourquoi des rats dans les quartiers Notre-Dame et Saint-Louis ?', a: 'Caves voûtées, cours intérieures, réseaux anciens et commerces de bouche : le rat trouve à la fois abri et nourriture ([mode de vie du rat](/blog/rat-mode-de-vie)).' },
    { q: 'J’habite en copropriété : qui paie la dératisation de la cave ?', a: 'Caves, cours et locaux à poubelles sont des parties communes : c’est au syndic d’organiser et de financer le traitement. Prévenez-le par écrit, avec photos.' },
    { q: 'Je suis locataire à Versailles : que faire ?', a: 'Le bailleur doit fournir un logement décent, exempt de nuisibles (loi du 6 juillet 1989, article 6). Signalez le problème par écrit, photos et dates à l’appui.' },
    { q: 'Le parc du château et les bois amènent-ils des rongeurs ?', a: 'Les lisières abritent mulots, souris et rats : à l’automne, ils se rapprochent des jardins et des sous-sols. Boucher les accès des maisons est la meilleure prévention.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès, quand il y a des enfants ou des animaux.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Envoyez-nous une photo, nous identifions le rongeur gratuitement.' },
    { q: 'Intervenez-vous vite à Versailles ?', a: 'Oui, 7j/7 depuis notre base de Saint-Maurice, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [geo78('78646', 'Versailles'), insee78('78646', 'Versailles'), wiki78('Versailles', 'urbanisme, quartiers, hydrographie, espaces verts'), LOI_89, SPF_LEPTO],
}

// ── Sartrouville (30/11/2026) ──
REFONTE_DERATISATION['sartrouville'] = {
  maj: '2026-11-30',
  quiPaie: QUI_PAIE_78,
  reglement: REGLEMENT_78,
  accroche: 'Le plus vaste ensemble pavillonnaire des Yvelines, les berges de la Seine face à Maisons-Laffitte, les immeubles du Plateau et de la Cité des Indes, la gare du RER A : à Sartrouville, les rats vivent au bord de l’eau et dans les jardins, les souris dans les maisons. Nous traitons chaque quartier selon son bâti.',
  societe: {
    titre: 'Société de dératisation à Sartrouville (78500) : pavillons, Plateau, centre et bords de Seine',
    paras: [
      'Deuxième ville des Yvelines, Sartrouville compte **52 763 habitants** (Insee, 2023) et **23 357 logements** ; **58 %** des ménages sont propriétaires. D’après Wikipédia, la ville abrite le **plus important ensemble pavillonnaire des Yvelines**, qui s’étend vers Montesson, Houilles et Maisons-Laffitte.',
      'Au nord, les quartiers du **Plateau**, dont la **Cité des Indes**, regroupent des immeubles collectifs ; au sud et à l’ouest, la **Seine** longe la ville. Pour une société de dératisation, ce sont deux métiers : jardins, abris et vides sanitaires dans les pavillons, caves et locaux à poubelles dans les immeubles, berges et réseaux entre les deux.',
      'Nos techniciens rejoignent Sartrouville depuis Saint-Maurice par l’A86, tous les jours. Notre **société de dératisation** répond aussi en **urgence** le soir et le week-end, sans majoration.',
      'Nos autres pages pour la ville : [punaises de lit à Sartrouville](/punaises-de-lit/sartrouville), [souris à Sartrouville](/souris/sartrouville) et [cafards à Sartrouville](/cafards/sartrouville).',
    ],
  },
  chiffres: [
    { valeur: '52 763', texte: 'habitants (Insee, 2023) : la deuxième ville des Yvelines, code postal 78500.', source: insee78('78586', 'Sartrouville') },
    { valeur: '58 %', texte: 'des ménages sont propriétaires (Insee, 2023) : jardins, abris et sous-sols sont à leur charge.', source: insee78('78586', 'Sartrouville') },
    { valeur: '1er', texte: 'ensemble pavillonnaire des Yvelines par sa taille, d’après Wikipédia : des milliers de jardins où les rongeurs creusent.', source: wiki78('Sartrouville', 'urbanisme') },
    { valeur: '23 357', texte: 'logements (Insee, 2023), entre pavillons du sud et immeubles du Plateau.', source: insee78('78586', 'Sartrouville') },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Sartrouville : la ville quartier par quartier',
    intro: 'Entre la Seine et le Plateau, Sartrouville mêle un vieux centre, un immense tissu pavillonnaire, des immeubles et des berges.',
    zones: [
      {
        nom: 'Le grand ensemble pavillonnaire',
        texte: 'Des rues entières de **pavillons** avec jardin : composteurs, abris, tas de bois et vides sanitaires offrent aux rats et aux souris abri et nourriture. Nous traitons les terriers, posons des postes verrouillés en extérieur et fermons les accès à la maison. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: { src: '/villes/sartrouville/eglise-saint-joseph.jpg', alt: 'L’église Saint-Joseph de Sartrouville au milieu des quartiers résidentiels', legende: 'Les **quartiers pavillonnaires** autour de Saint-Joseph : jardins et vides sanitaires à contrôler.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + '%C3%89glise_Saint_Joseph_-_Sartrouville_(FR78)_-_2025-07-14_-_1.jpg' },
      },
      {
        nom: 'Le Plateau et la Cité des Indes',
        texte: 'Au nord, les immeubles collectifs du **Plateau** et de la **Cité des Indes** partagent caves, colonnes de vide-ordures et locaux à poubelles. La dératisation se fait avec le **bailleur** ou le syndic, sur tout le sous-sol, avec rebouchage des passages.',
        photo: { src: '/villes/sartrouville/vignes.jpg', alt: 'Les rangs de vigne de Sartrouville', legende: 'Les **vignes de Sartrouville**, sur les coteaux : à deux pas, les immeubles du Plateau.', credit: 'Bendk97', licence: 'CC BY-SA 3.0', page: W + 'VignesSartrouville.jpg' },
      },
      {
        nom: 'Le vieux centre et l’église Saint-Martin',
        texte: 'Autour de l’**église Saint-Martin**, maisons anciennes, caves et commerces : les rats suivent les réseaux et les cours. Les commerces de bouche demandent un plan de postes et un registre. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: { src: '/villes/sartrouville/eglise-saint-martin.jpg', alt: 'L’église Saint-Martin de Sartrouville', legende: 'L’**église Saint-Martin**, au vieux centre : caves anciennes et commerces.', credit: 'Benjamin Labadie', licence: 'CC BY-SA 3.0', page: W + 'Eglise_saint_Martin,_Sartrouville_01.JPG' },
      },
      {
        nom: 'La gare et le centre moderne',
        texte: 'Autour de la **gare** du RER A et de la ligne L, résidences, parkings souterrains et commerces : locaux à déchets et sous-sols sont les points sensibles, à traiter avec les gestionnaires d’immeuble.',
        photo: { src: '/villes/sartrouville/gare.jpg', alt: 'Le bâtiment de la gare de Sartrouville', legende: 'La **gare de Sartrouville** : résidences et parkings, locaux à déchets à surveiller.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Gare_Sartrouville_-_Sartrouville_(FR78)_-_2025-07-14_-_1.jpg' },
      },
      {
        nom: 'Les bords de Seine',
        texte: 'Le **surmulot** vit près de l’eau : berges, jardins riverains et réseaux d’eaux pluviales lui servent de couloirs vers les caves. Après une crue ou de fortes pluies, nous contrôlons les sous-sols des maisons les plus proches du fleuve. Voir [mode de vie du rat](/blog/rat-mode-de-vie).',
        photo: { src: '/villes/sartrouville/bords-de-seine.jpg', alt: 'La Seine et ses berges à Sartrouville', legende: 'Les **berges de la Seine** : un couloir naturel pour le surmulot.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Fleuve_Seine_-_Sartrouville_(FR78)_-_2025-07-14_-_1.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Sartrouville (78500) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Envoyez une photo des crottes, des trous ou des dégâts : nous identifions le rongeur et donnons le prix avant de venir. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Pavillon : jardin, abri, composteur, vide sanitaire, garage. Immeuble : caves, local à poubelles, gaines. Commerce : réserves et arrière-cour.' },
      { t: 'Le dispositif', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille, sans raticide.' },
      { t: 'Rebouchage et suivi', x: 'Accès bouchés, grilles d’aération posées, contrôles jusqu’à l’arrêt des consommations. Garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Sartrouville (78500) : les situations que nous traitons',
    cas: [
      { t: 'Des trous dans le jardin', x: 'Rat, campagnol ou taupe ? Voir [trou dans le jardin](/blog/trou-dans-le-jardin). Nous identifions l’animal avant de traiter.' },
      { t: 'Des rats sous la maison', x: 'Vide sanitaire et garage : traitement, puis grilles et rebouchage des passages vers le logement.' },
      { t: 'Des rats dans les caves d’un immeuble du Plateau', x: 'Tout le sous-sol est traité avec le bailleur, local à poubelles compris.' },
      { t: 'Un rat dans le compost', x: 'Voir [rat dans le compost](/blog/rat-compost) : bac fermé, pas de restes cuits, traitement des galeries.' },
      { t: 'Des souris dans la cuisine', x: 'Elles passent par le pourtour des tuyaux : voir [souris à Sartrouville](/souris/sartrouville).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Sartrouville',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** un logement décent, exempt de nuisibles. En copropriété, caves et locaux à poubelles relèvent du **syndic** ; un pavillon et son jardin, de leur propriétaire. Locataire, signalez les rats **par écrit**, avec photos.',
      'La commune agit sur l’espace public ; le **règlement sanitaire départemental des Yvelines** fixe les règles d’hygiène des immeubles. Nourrir pigeons et animaux errants attire aussi les rats : mieux vaut s’en abstenir. Voir [nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).',
      'Nous intervenons aussi tout autour : [Houilles](/deratisation/houilles), [Maisons-Laffitte](/deratisation/maisons-laffitte) et [Saint-Germain-en-Laye](/deratisation/saint-germain-en-laye). Toutes nos villes du département : [dératisation dans les Yvelines](/deratisation/yvelines).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Sartrouville ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement. Pavillon, immeuble ou commerce : devis gratuit avant l’intervention. Garantie 1 an.' },
    { q: 'Pourquoi tant de rongeurs dans les jardins de Sartrouville ?', a: 'Un immense tissu pavillonnaire, des composteurs, des abris et la proximité de la Seine : abri, eau et nourriture réunis.' },
    { q: 'Qui paie dans un immeuble du Plateau ?', a: 'Les caves et locaux à poubelles sont des parties communes : c’est au bailleur ou au syndic d’organiser le traitement.' },
    { q: 'Je suis locataire d’un pavillon : que faire ?', a: 'Prévenir le bailleur par écrit, avec photos : il doit fournir un logement exempt de nuisibles (loi de 1989).' },
    { q: 'La Seine amène-t-elle des rats ?', a: 'Le surmulot vit près de l’eau et circule par les réseaux : les maisons proches des berges sont plus exposées après les crues.' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges mécaniques, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès.' },
    { q: 'Rat ou souris : comment savoir ?', a: 'Les [crottes de rat](/blog/rat-ou-souris-comment-reconnaitre) mesurent 1 à 2 cm, celles de souris quelques millimètres. Une photo suffit.' },
    { q: 'Intervenez-vous vite à Sartrouville ?', a: 'Oui, 7j/7 depuis Saint-Maurice, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [geo78('78586', 'Sartrouville'), insee78('78586', 'Sartrouville'), wiki78('Sartrouville', 'urbanisme, quartiers, Seine'), LOI_89, SPF_LEPTO],
}

// ── Saint-Germain-en-Laye (30/11/2026) ──
REFONTE_DERATISATION['saint-germain-en-laye'] = {
  maj: '2026-11-30',
  quiPaie: QUI_PAIE_78,
  reglement: REGLEMENT_78,
  accroche: 'Le château et sa terrasse au-dessus de la Seine, les rues commerçantes du centre ancien, la gare du RER A, les quartiers en lisière de la forêt domaniale, qui fait de la commune la plus vaste des Yvelines, et le village de Fourqueux : à Saint-Germain-en-Laye, rats des caves et rongeurs des bois se partagent la ville.',
  societe: {
    titre: 'Société de dératisation à Saint-Germain-en-Laye (78100) : centre ancien, gare, lisières de forêt et Fourqueux',
    paras: [
      'Saint-Germain-en-Laye compte **45 931 habitants** (Insee, 2023) et **22 547 logements**. Depuis 2019, la commune nouvelle intègre **Fourqueux**. Le site historique occupe le rebord d’un plateau calcaire qui domine la Seine d’environ 60 mètres, au bord de la **forêt de Saint-Germain**.',
      'Le **centre ancien**, où le marché a été déplacé en 1776 vers une grande place le long de la rue de Poissy, réunit immeubles à caves, commerces de bouche et restaurants ; les quartiers de lisière et Fourqueux, des maisons avec jardin. Pour une société de dératisation : caves et réserves au centre, jardins, combles et sous-sols près des bois.',
      'Nos techniciens gagnent Saint-Germain depuis Saint-Maurice par l’A86 puis la RN 13, tous les jours. Notre **société de dératisation** se déplace aussi en **urgence** le soir et le week-end, au même tarif.',
      'Nos autres pages pour la ville : [punaises de lit à Saint-Germain-en-Laye](/punaises-de-lit/saint-germain-en-laye), [souris à Saint-Germain-en-Laye](/souris/saint-germain-en-laye) et [fourmis à Saint-Germain-en-Laye](/fourmis/saint-germain-en-laye).',
    ],
  },
  chiffres: [
    { valeur: '45 931', texte: 'habitants (Insee, 2023), Fourqueux compris depuis 2019, code postal 78100.', source: insee78('78551', 'Saint-Germain-en-Laye') },
    { valeur: '22 547', texte: 'logements (Insee, 2023) : immeubles anciens au centre, maisons en lisière de forêt.', source: insee78('78551', 'Saint-Germain-en-Laye') },
    { valeur: '4 800 ha', texte: 'de superficie avec la forêt domaniale : la plus vaste commune des Yvelines, d’après Wikipédia.', source: wiki78('Saint-Germain-en-Laye', 'urbanisme') },
    { valeur: '49,1 %', texte: 'des ménages sont propriétaires (Insee, 2023) : une ville partagée entre copropriétés et maisons.', source: insee78('78551', 'Saint-Germain-en-Laye') },
  ],
  quartiers: {
    titre: 'Où se cachent les rats à Saint-Germain-en-Laye : la ville quartier par quartier',
    intro: 'Du château à Fourqueux, la ville passe des rues anciennes aux maisons de lisière : chaque secteur a ses points sensibles.',
    zones: [
      {
        nom: 'Le château et la terrasse',
        texte: 'Autour du **château** et de la terrasse qui domine la Seine, jardins, pelouses et hôtels particuliers voisinent. Les rongeurs du coteau remontent vers les jardins et les sous-sols : nous posons des postes en extérieur et fermons les accès des bâtiments.',
        photo: { src: '/villes/saint-germain-en-laye/chateau.jpg', alt: 'Le château de Saint-Germain-en-Laye et ses façades de brique et de pierre', legende: 'Le **château** et ses abords : jardins et hôtels particuliers, accès des sous-sols à fermer.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Ch%C3%A2teau_Saint_Germain_Laye_-_Saint-Germain-en-Laye_(FR78)_-_2024-06-08_-_12.jpg' },
      },
      {
        nom: 'Le centre ancien et la rue Saint-Louis',
        texte: 'Rues commerçantes, marché, restaurants et immeubles à caves : la nourriture et les poubelles de fin de journée attirent les rats. Nous traitons réserves, caves et locaux à déchets, avec registre pour les commerçants. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).',
        photo: { src: '/villes/saint-germain-en-laye/rue-saint-louis.jpg', alt: 'Une rue du centre ancien de Saint-Germain-en-Laye et ses façades', legende: 'La **rue Saint-Louis** : commerces et caves du centre ancien.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Rue_Saint_Louis_-_Saint-Germain-en-Laye_(FR78)_-_2024-06-08_-_2.jpg' },
      },
      {
        nom: 'La gare et Sous-préfecture-Pontel',
        texte: 'Autour de la **gare du RER A**, résidences, parkings souterrains et bureaux : locaux techniques et sous-sols sont à contrôler avec les gestionnaires.',
        photo: { src: '/villes/saint-germain-en-laye/gare-rer.jpg', alt: 'L’entrée de la gare du RER A à Saint-Germain-en-Laye', legende: 'La **gare du RER A** : résidences et parkings souterrains à surveiller.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Gare_Saint_Germain_Laye_RER_IdF_Ligne_A_-_Saint-Germain-en-Laye_(FR78)_-_2026-09-05_-_1.jpg' },
      },
      {
        nom: 'Les quartiers de lisière',
        texte: 'Près de la **forêt** et de l’étang du Corra, maisons et résidences voient arriver mulots, souris et parfois lérots à l’automne. Combles, garages et vides sanitaires sont les points d’entrée. Voir [lérot dans le grenier](/blog/lerot-grenier-combles).',
        photo: { src: '/villes/saint-germain-en-laye/etang-du-corra.jpg', alt: 'L’étang du Corra, en lisière de la forêt de Saint-Germain', legende: 'L’**étang du Corra** en lisière de forêt : les rongeurs des bois se rapprochent des maisons à l’automne.', credit: 'Stefi123', licence: 'CC BY-SA 3.0', page: W + 'P1030704_Etang_du_Corra.JPG' },
      },
      {
        nom: 'Fourqueux',
        texte: 'Ancien village rattaché en 2019, **Fourqueux** garde maisons anciennes, jardins et murs de pierre. Les rats creusent au pied des murs et des haies : traitement des terriers et rebouchage des passages vers les caves. Voir [trou dans le jardin](/blog/trou-dans-le-jardin).',
        photo: { src: '/villes/saint-germain-en-laye/fourqueux.jpg', alt: 'L’église du vieux village de Fourqueux', legende: 'Le **vieux village de Fourqueux** : murs de pierre et jardins, terriers à traiter.', credit: 'Henrysalome', licence: 'CC BY-SA 3.0', page: W + 'Fourqueux_%C3%89glise1.JPG' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Saint-Germain-en-Laye (78100) : notre dératisation, pas à pas',
    etapes: [
      { t: 'Une photo, un prix', x: 'Une photo des crottes ou des dégâts suffit pour identifier le rongeur et chiffrer. Dès 120 € pour un appartement.' },
      { t: 'Le diagnostic', x: 'Immeuble ancien : caves, cours, local à poubelles. Maison : jardin, combles, garage, vide sanitaire. Commerce : réserves et cuisine.' },
      { t: 'Le dispositif', x: 'Postes verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique) avec le piège Ekomille.' },
      { t: 'Rebouchage et suivi', x: 'Accès bouchés, contrôles jusqu’à l’arrêt des consommations, garantie 1 an. Voir les [prix d’une dératisation](/tarifs/deratisation).' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Saint-Germain-en-Laye (78100) : les situations que nous traitons',
    cas: [
      { t: 'Des rats dans la cave d’un immeuble du centre', x: 'Traitement de tout le sous-sol avec le syndic, rebouchage des passages de canalisations.' },
      { t: 'Des rongeurs dans un restaurant', x: 'Plan de postes, passages hors service, registre et attestation pour les contrôles.' },
      { t: 'Des bruits dans les combles près de la forêt', x: 'Souris, rat ou lérot : nous identifions l’animal avant tout traitement.' },
      { t: 'Des terriers au jardin à Fourqueux', x: 'Traitement des galeries et fermeture des accès à la maison.' },
      { t: 'Des câbles rongés dans le garage', x: 'Voir [câbles de voiture rongés](/blog/rongeur-moteur-voiture-cables) : rat, souris ou fouine.' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, syndic, bailleur : qui fait quoi à Saint-Germain-en-Laye',
    paras: [
      'Dans un logement loué, la **loi du 6 juillet 1989** (article 6) impose au **bailleur** un logement décent, exempt de nuisibles. En copropriété, caves, cours et locaux à poubelles relèvent du **syndic** ; une maison, de son propriétaire.',
      'La commune agit sur l’espace public ; le **règlement sanitaire départemental des Yvelines** encadre l’hygiène des immeubles. À l’intérieur d’une propriété, c’est au propriétaire, au syndic ou au bailleur de faire intervenir une entreprise de dératisation.',
      'Nous intervenons aussi tout autour : [Poissy](/deratisation/poissy), [Maisons-Laffitte](/deratisation/maisons-laffitte), [Sartrouville](/deratisation/sartrouville) et [Versailles](/deratisation/versailles). Toutes nos villes : [dératisation dans les Yvelines](/deratisation/yvelines).',
    ],
  },
  faq: [
    { q: 'Combien coûte une dératisation à Saint-Germain-en-Laye ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement. Maison, immeuble ou commerce : devis gratuit, garantie 1 an.' },
    { q: 'La forêt de Saint-Germain amène-t-elle des rongeurs ?', a: 'Les maisons de lisière voient arriver mulots, souris et lérots à l’automne : boucher les accès des combles et des sous-sols est la meilleure prévention.' },
    { q: 'Qui paie la dératisation d’une cave en copropriété ?', a: 'Le syndic, car caves et locaux à poubelles sont des parties communes. Prévenez-le par écrit, photos à l’appui.' },
    { q: 'Je suis locataire : que faire ?', a: 'Signaler les rats au bailleur par écrit : il doit fournir un logement exempt de nuisibles (loi de 1989).' },
    { q: 'Traitez-vous les commerces du centre ?', a: 'Oui : plan de postes, passages hors des heures d’ouverture, registre et attestation. Voir [nos contrats professionnels](/professionnels).' },
    { q: 'Peut-on dératiser sans poison ?', a: 'Oui : pièges, [piège Ekomille sans raticide](/services/deratisation-ecologique) et rebouchage des accès.' },
    { q: 'Rat, souris ou lérot : comment savoir ?', a: 'Taille des crottes, bruits, heures d’activité : envoyez-nous une photo, nous identifions l’animal ([rat ou souris](/blog/rat-ou-souris-comment-reconnaitre)).' },
    { q: 'Intervenez-vous vite à Saint-Germain ?', a: 'Oui, 7j/7 depuis Saint-Maurice, sans majoration la nuit, le week-end ni les jours fériés.' },
  ],
  sources: [geo78('78551', 'Saint-Germain-en-Laye'), insee78('78551', 'Saint-Germain-en-Laye'), wiki78('Saint-Germain-en-Laye', 'urbanisme, forêt, Fourqueux'), LOI_89, SPF_LEPTO],
}
