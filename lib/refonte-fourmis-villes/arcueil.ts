// Fourmis à Arcueil (94110) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94003) et dossier maquettes/outils/derat-blocs/dossiers/arcueil.txt (extrait Wikipédia).
// Voisines retenues (extrait Wikipédia d’Arcueil) : Gentilly (« commune voisine », Bièvre rouverte), Cachan (« limite avec la commune
// de Cachan », gare en « limite sud d’Arcueil »), Montrouge et Bagneux (station Barbara « sur les communes voisines de Montrouge et de Bagneux »).
// Le Kremlin-Bicêtre n’est pas retenu : l’extrait ne le dit pas limitrophe.
// Photos : aucune de celles des pages souris et cafards d’Arcueil (vérifié le 19/12) ; parc-pvc.jpg écartée (même fichier Commons que la
// photo du parc Paul-Vaillant-Couturier de la page souris).
// Écartés par prudence : distance à la porte d’Orléans et superficie des espaces verts (valeurs manquantes), nom et rang du centre commercial
// de la Vache-Noire (« cinq plus grands », superlatif non utile), noms des entreprises, des friches culturelles, des personnes et de
// l’architecte, « pavillons sur les coteaux » (ancienne page seulement), situation de la promenade de la Vanne et de la villa des Chalets
// dans un quartier (non précisée), lien entre le nom de la promenade et l’aqueduc de la Vanne (non sourcé).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'
const GEO = geo('94003', 'Arcueil')
const WIKI_VILLE = wiki('Arcueil', 'vallée de la Bièvre, couverture et réouverture de la rivière, parc du Coteau, six quartiers, cités HLM basses, cité-jardin de l’Aqueduc, aqueducs, maison des Gardes, fort de Montrouge, transports')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Arcueil s’accroche aux deux pentes de la Bièvre, coincée entre l’A6 et l’ancienne nationale 20. Résidences HLM basses, maisons jumelées de la cité-jardin, venelles pavées, pierres anciennes au pied des aqueducs, rivière revenue à la lumière en 2022 : chaque fourmi qui franchit votre seuil sort de l’un de ces décors, et ce point de départ trahit déjà son espèce. Nous la reconnaissons, retraçons son chemin et lui confions un appât qu’elle livrera elle-même à sa reine.',
  societe: {
    titre: 'Société de désinsectisation à Arcueil (94110) : traquer les fourmis du coteau au fond de vallée',
    paras: [
      'Le recensement de l’Insee, repris par geo.api.gouv.fr, attribue à Arcueil **22 200 habitants** pour **2,33 km²**, d’où une densité de **9 509 habitants au km²**. Wikipédia la dit bâtie sur plus de 90 % de son territoire, logée pour l’essentiel au creux de la Bièvre, que dominent le plateau de Longboyau et celui de Montrouge ; à l’ouest, l’ex-RN 20 fait frontière avec les Hauts-de-Seine, à l’est passe l’A6. Brique, maisons de maître, béton, programmes récents et friches s’y côtoient.',
      'Pour une fourmi, chaque type de construction offre sa cachette : terre de talus ou de potager, sable sous un pavé, mortier d’un mur en meulière, cloison tiède d’une résidence chauffée. Celles qui patrouillent sur votre plan de travail servent une reine cloîtrée au fond du nid. Notre **société de désinsectisation** mène donc d’abord l’enquête : de quelle espèce s’agit-il, par où passe-t-elle, et quel appât consentira-t-elle à remporter ?',
      'Notre base est à **Saint-Maurice** ; nous venons à Arcueil du lundi au dimanche, en soirée comprise. Sur la commune, nous prenons aussi en charge [punaises de lit](/punaises-de-lit/arcueil), [acariens](/acariens/arcueil), [frelons](/destruction-nid-frelon/arcueil), [souris](/souris/arcueil) et rats ([dératisation à Arcueil](/deratisation/arcueil)), ainsi que le débarras de logements saturés ([nettoyage Diogène](/nettoyage-diogene/arcueil)).',
    ],
  },
  chiffres: [
    { valeur: '9 509 hab/km²', texte: 'selon geo.api.gouv.fr. Aux côtés des cités subsistent pavillons et jardinets, bases arrière d’où les colonies de plein air partent vers les rez-de-chaussée.', source: GEO },
    { valeur: '38 %', texte: 'à peu près des locations relèvent du parc HLM, logé dans des cités de sept niveaux au maximum (Wikipédia). Colonie dans les gaines d’une résidence ? Son traitement se mène avec le bailleur, porte après porte.', source: WIKI_VILLE },
    { valeur: '19 mm', texte: 'environ : la taille d’une reine de fourmi charpentière, géante du quatuor décrit ici (Wikipédia). Elle ne s’installe que dans un bois mouillé ou abîmé, boiserie d’une vieille maison ou souche détrempée au bord de l’eau.', source: WIKI_CAMPONOTUS },
    { valeur: '1,5 à 2,5 mm', texte: 'mesure l’ouvrière pharaon, jaune pâle, hôte permanente des immeubles chauffés (Wikipédia). Une file de fourmis aussi menues dans un appartement en étage, en plein décembre, doit faire penser à elle en premier.', source: WIKI_PHARAON },
  ],
  quartiers: {
    titre: 'Fourmis à Arcueil : de la Bièvre au fort de Montrouge, cinq endroits passés au crible',
    intro: 'Wikipédia recense six quartiers, du plateau Kergomard à Laplace en passant par Joliot-Curie, Jules-Ferry, Henri-Barbusse et le secteur Jean-Macé et la Cité-jardins. Nos repères, ici, sont plutôt les monuments et les jardins : cinq clichés, et pour chacun ce qu’il enseigne sur les fourmis.',
    zones: [
      {
        nom: 'Parc du Coteau : la Bièvre à ciel ouvert, sous l’A6a',
        texte: 'Canalisée en 1913, recouverte au début des années 1950, la **Bièvre** a retrouvé l’air libre en 2022 sur un tronçon de 600 mètres partagé avec Gentilly. Au **parc du Coteau**, sous le pont de l’A6a, elle traverse un site où s’étendaient autrefois des prairies et où tournait le moulin à eau de la Roche, détruit en 1959. Berges plantées, terre fraîche, branches tombées : un milieu où la fourmi noire des jardins peut travailler le sol, et où un bois mort gorgé d’eau peut accueillir la charpentière. Rien à traiter dans le parc ; chez un riverain, en revanche, une palissade ou une terrasse en bois humide mérite une inspection.',
        photo: photoVille('arcueil', 'parc-coteau.jpg', 'Le parc du Coteau de la Bièvre sous l’autoroute à Arcueil', 'Le **parc du Coteau**, sous l’autoroute : la Bièvre rouverte entretient une terre fraîche où les fourmis restent utiles, loin des cuisines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Coteau_Bi%C3%A8vre_-_Arcueil_(FR94)_-_2026-11-01_-_5.jpg'),
      },
      {
        nom: 'Promenade de la Vanne : pelouses et vieux mur',
        texte: 'Une allée entre deux pelouses, des arbres, un **vieux mur de pierre** : la promenade de la Vanne résume ce que Lasius et Tetramorium recherchent, de la terre pour creuser et des joints pour se glisser. Les colonies y vivent sans dommage pour personne. Le même décor, en plus petit, se retrouve derrière bien des maisons arcueillaises : un muret ancien dont le mortier s’effrite, une bande de gazon contre la façade. C’est par là qu’une colonne rejoint un seuil de cuisine ; le traitement se joue alors au mur, côté logement, et non dans le jardin entier.',
        photo: photoVille('arcueil', 'promenade-de-la-vanne.jpg', 'Allée de la promenade de la Vanne entre pelouses, vieux mur de pierre et arbres à Arcueil', 'La **promenade de la Vanne** : pelouses et vieux mur de pierre, le terrain des fourmis de plein air, qui n’y causent aucun tort.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Vanne_-_Arcueil_(FR94)_-_2026-10-18_-_1.jpg'),
      },
      {
        nom: 'Villa des Chalets : une ruelle pavée, des avant-toits de bois',
        texte: 'Une **ruelle pavée** bordée de maisons aux **avant-toits de bois** : la villa des Chalets réunit les deux décors qui comptent pour les fourmis de pavillon. Entre les pavés, Tetramorium creuse et dépose ses déblais en minuscules monticules, sans grande conséquence. Sous les toits, une pièce de charpente exposée aux pluies ou à une gouttière qui déborde peut s’imbiber et intéresser la charpentière, qui creuse uniquement le bois mouillé ou dégradé. Le bon réflexe : vérifier chaque printemps chéneaux et bas de boiseries, et guetter la moindre sciure.',
        photo: photoVille('arcueil', 'villa-des-chalets.jpg', 'Ruelle pavée de la villa des Chalets à Arcueil, entre des maisons aux avant-toits de bois', 'La **villa des Chalets** : pavés pour la fourmi des gazons, avant-toits de bois à garder secs pour ne pas attirer la charpentière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Chalets_-_Arcueil_(FR94)_-_2022-05-15_-_1.jpg'),
      },
      {
        nom: 'Maison des Gardes : la pierre du Moyen Âge',
        texte: 'Construite au Moyen Âge, inscrite aux monuments historiques en 1929, la **maison des Gardes**, jadis appelée « petit château », abrite aujourd’hui le conservatoire municipal de musique et l’école de dessin. Elle rappelle qu’Arcueil conserve des bâtiments très anciens, à côté de l’église Saint-Denys ou des aqueducs. Dans une vieille bâtisse, les fourmis profitent des irrégularités de la maçonnerie et d’éventuelles poutres qui ont souffert de l’eau. Face à un patrimoine, nous ne perçons rien : gel déposé dans les fissures existantes, nid traité seulement s’il est accessible sans dégât.',
        photo: photoVille('arcueil', 'maison-des-gardes.jpg', 'La façade de pierre et les toits de la maison des Gardes à Arcueil', 'La **maison des Gardes**, bâtie au Moyen Âge : dans les vieilles pierres, les fourmis suivent les joints, et le gel se pose sans percer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_Gardes_-_Arcueil_(FR94)_-_2022-05-15_-_1.jpg'),
      },
      {
        nom: 'Fort de Montrouge : meulière et tuiles rouges',
        texte: 'Malgré son nom, le **fort de Montrouge**, construit en 1843, se dresse à Arcueil ; il accueille la gendarmerie nationale et la direction générale de l’armement. À l’entrée, des bâtiments en **meulière** coiffés de tuiles rouges. Cette pierre rugueuse et ses joints de mortier se retrouvent dans les pavillons de la ville, jusqu’aux murs des maisons de la cité-jardin. Pour une fourmi, un joint creusé au ras du sol vaut une porte : c’est là que nous cherchons l’entrée quand une colonne apparaît au rez-de-chaussée d’une maison en meulière.',
        photo: photoVille('arcueil', 'fort-de-montrouge.jpg', 'Bâtiments en meulière à toits de tuiles rouges et portail vert à l’entrée du fort de Montrouge à Arcueil', 'L’entrée du **fort de Montrouge**, en meulière : dans ce type de maçonnerie, un joint usé au pied du mur suffit à faire entrer une colonne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fort_Montrouge_Arcueil_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Les fourmis d’Arcueil en quatre fiches : identifier l’espèce avant le traitement',
    intro: 'Chaque fourmi a son menu : le sucré attire l’une, la protéine l’autre, et parfois aucun appât n’est à prévoir quand le coupable est un bois détrempé. Photographiez l’insecte en pleine lumière, une pièce d’un centime posée à côté, puis comparez avec les quatre portraits suivants.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Noire, **3 à 5 mm**. Au fil des saisons, sa population varie de **5 000 à 15 000** ouvrières ; la reine vit une vingtaine d’années, et un spécimen gardé en laboratoire a tenu **28 ans et 8 mois**. Elle s’enterre dans un talus, une plate-bande ou une jardinière, et marche en procession vers tout ce qui est sucré. À Arcueil, ce sont les jardins des pavillons et les pelouses qui l’envoient vers les cuisines de plain-pied.',
        photo: { ...PH_LASIUS, legende: 'À Arcueil, la **fourmi noire des jardins** quitte un potager de la vallée pour la cuisine d’un pavillon.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Jaune pâle, **1,5 à 2,5 mm** : sur un plan de travail clair, on la devine à peine. Elle ignore les jardins et passe l’année entière dans les **bâtiments chauffés**, qu’il s’agisse d’immeubles, d’hôpitaux ou de résidences, logée dans les cloisons creuses et les gaines, près des arrivées d’eau. Pulvériser ne sert à rien, le nid restant hors d’atteinte ; seul un gel adapté, posé dans tous les appartements touchés de la même résidence, en vient à bout.',
        photo: { ...PH_PHARAON, legende: 'Dans une cité chauffée d’Arcueil, une piste jaune pâle en étage trahit la **fourmi pharaon**, née du bâtiment et non des pelouses.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Noire teintée de roux, et grande : l’ouvrière mesure **7 à 15 mm**, la reine environ **19 mm**. Ses galeries lui servent d’abri, non de nourriture, et elle ne creuse qu’un **bois humide ou déjà dégradé**. Les ailés prennent leur envol principalement en **mai-juin**, et parfois encore en août. Vieille maison, avant-toit battu par la pluie, souche au bord de la Bièvre : voilà ses adresses, et la sciure tombée au pied du bois sa carte de visite.',
        photo: { ...PH_CAMPONOTUS, legende: 'Maison ancienne ou berge de la rivière : la **fourmi charpentière** désigne un bois gorgé d’eau qu’il faut assécher.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Brun foncé et de petite taille, elle peuple **pelouses**, **dalles** et **pavés**. On la repère à ses monticules de sable fin entre les joints d’une venelle pavée ou d’une terrasse. Au jardin, elle ne fait aucun dégât ; elle ne justifie une intervention que si, depuis sa terrasse, elle découvre un seuil fendu ou une véranda mal jointoyée.',
        photo: { ...PH_TETRAMORIUM, legende: 'Ses cônes de sable entre les pavés des ruelles et les dalles des terrasses arcueillaises signent la **fourmi des gazons**.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Arcueil : une vallée, une rivière rendue au jour et un bâti de toutes les époques',
    paras: [
      'C’est la Bièvre qui a façonné Arcueil. Depuis la limite de Cachan, la rue de la Convention (1900) suit la rivière enfouie ; plus bas, un dallage visible du pont de l’avenue Paul-Doumer rappelle l’ancien lit. Mise sous dalle dans les années 1950, la Bièvre a revu le jour en 2022. Côté fourmis, la vallée pèse surtout par ses coteaux : jardins inclinés, murets de soutènement, terre vite sèche au soleil, et boiseries basses qui, elles, gardent parfois l’humidité.',
      'Wikipédia relève 45 % de logements sociaux en 2010 et estime à quelque 38 % la part HLM des locations, en cités de sept étages tout au plus. La **cité-jardin de l’Aqueduc**, élevée de 1921 à 1923, réunissait quant à elle 228 logements dans des maisons accolées par deux à six, dont 43 d’origine sont encore debout. Deux situations s’opposent donc. Dans une cité, la colonie qui chemine par les gaines se règle avec le bailleur ; entre maisons jumelées, elle saute d’un jardin à l’autre, et mieux vaut un traitement mené de concert par les voisins.',
      'Selon Météo-France, Arcueil connaît un climat **océanique altéré** : hiver froid, printemps assez sec. Au jardin, les colonies s’engourdissent avec le froid et repartent dès les premiers redoux. Si une procession circule encore en janvier dans un logement chauffé, l’espèce s’est installée dans le bâtiment. Aux beaux jours, reines et mâles ailés s’envolent pour aller fonder ailleurs ; qu’ils surgissent d’une plinthe chez vous plusieurs matins d’affilée, et le nid se trouve sous votre toit ([fourmis : mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction)).',
      'Les espaces verts publics restent rares, note Wikipédia : parc Paul-Vaillant-Couturier, où se cache un nymphée, parc du Coteau, quelques squares, à quoi s’ajoutent les jardins privés. Les fourmis y travaillent pour nous en brassant la terre et en débarrassant les débris ; l’université du Kentucky recommande de les combattre seulement lorsqu’elles pénètrent dans un bâtiment ou y causent des dégâts. Parade simple : éloigner des façades massifs, paillis et jardinières, que l’université de Californie décrit comme des passerelles vers les fenêtres.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Arcueil (94110) : notre intervention en quatre temps',
    etapes: [
      { t: 'Identifier sur photo', x: 'Prenez la fourmi de près, une pièce à côté pour juger de la taille, plus une vue de son trajet, et adressez le tout par WhatsApp ou au **07 68 07 72 19** : le diagnostic d’espèce tombe en général sans visite. Le prix aussi : **dès 120 € TTC** pour un appartement, et devis gratuit pour une maison, un jardin, un local ou une résidence ([nos prix](/tarifs/fourmis)).' },
      { t: 'Trouver l’entrée', x: 'Chez vous, le technicien suit la procession à rebours jusqu’à l’endroit où elle s’engouffre : joint de faïence, gaine technique, passage d’évacuation, fente sous un seuil, mortier creusé au bas d’un mur en meulière. Dehors, il inspecte murets, bacs, dalles et boiseries.' },
      { t: 'Déposer l’appât', x: 'Un **gel appât professionnel**, choisi pour l’espèce, est semé en gouttelettes sur le parcours. Les ouvrières le chargent, le ramènent et le distribuent jusqu’à la reine. Quand le nid est atteignable, dans la terre d’un jardin ou à l’intérieur d’une boiserie, il reçoit aussi un traitement ciblé, appliqué par un technicien certifié **Certibiocide**.' },
      { t: 'Boucher et suivre', x: 'Les entrées repérées sont colmatées, ou nous vous montrons comment le faire. Le trafic décroît en général sous **48 h**, même si la colonie peut mettre des semaines à disparaître. Nous revenons contrôler et repassons si besoin ; la garantie court sur **un an**, et sur demande nous rédigeons une attestation destinée au propriétaire, au syndic ou aux services d’hygiène qui la demandent.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Arcueil (94110) : cinq situations vues dans la vallée',
    cas: [
      { t: 'Une colonne entre deux maisons jumelées', x: 'Dans une maison accolée, les fourmis noires franchissent la porte de cuisine, et les voisins en signalent aussi. La colonie vit sous la terrasse partagée ou au pied du muret. Gel sur les deux trajets, seuils rejointoyés, et le conseil d’organiser le traitement des deux maisons la même semaine.' },
      { t: 'Une procession jaune pâle dans une cité', x: 'Au troisième étage, elles reviennent autour de l’évier malgré les bombes. Tout désigne la pharaon. Nous posons du gel, sans aucun spray, et préparons un mot pour le bailleur, afin que les appartements voisins touchés reçoivent à leur tour un traitement.' },
      { t: 'De la sciure sous un avant-toit', x: 'Quelques copeaux sur l’appui de fenêtre, de grosses fourmis sombres sur la façade : la charpentière a investi une pièce de bois qu’une gouttière détrempe. Les galeries sont traitées, puis nous montrons la fuite à réparer, sans quoi la colonie peut revenir.' },
      { t: 'Une piste dans un commerce de l’avenue Laplace', x: 'Avec le centre historique, l’avenue Laplace rassemble les commerces de proximité arcueillais. Une file derrière la caisse ou dans l’arrière-boutique se règle portes closes, appâts tenus à l’écart des aliments, et une attestation est remise en vue des contrôles du règlement (CE) 852/2004.' },
      { t: 'Des cônes de sable sur une terrasse pavée', x: 'Des petits tas entre les pavés, des fourmis brunes sur la table de jardin : la fourmi des gazons loge dessous. Nous conseillons de la laisser vivre tant qu’elle reste dehors, et ne posons d’appât au seuil qu’à partir du moment où elle s’invite à l’intérieur.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Arcueil : bailleur HLM, propriétaire ou locataire, à qui revient la facture ?',
    paras: [
      'Service-public.fr, commentant l’article 6 de la loi du 6 juillet 1989, rappelle qu’un logement loué doit être **décent**, donc dépourvu de nuisibles et de parasites. Si l’infestation précède votre emménagement, ou si elle profite d’un défaut du bâti (seuil disjoint, boiserie pourrie, joint de façade creusé), la dépense incombe en principe au **propriétaire**. Écrivez-lui en joignant des photos.',
      'Des fourmis arrivées après la remise des clés et cantonnées à votre cuisine sont en général pour vous, au titre de l’entretien ordinaire. À Arcueil, où le parc social pèse lourd, ce sont parfois des résidences entières qui sont touchées : quand plusieurs appartements sont concernés, ou que les fourmis surgissent des paliers et des locaux communs, l’intervention revient au **bailleur** ou au **syndic**, et ce qui touche les parties communes peut être refacturé dans les charges.',
      'Propriétaire d’une maison de la cité-jardin ou du coteau, vous réglez vous-même ; un commerce alimentaire, lui, doit pouvoir prouver sa maîtrise des nuisibles. Sur notre attestation figurent l’espèce, les pièces traitées et les accès refermés ([nuisibles en location et en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Arcueil : quel budget pour un traitement anti-fourmis ?', a: 'Comptez **120 € TTC** au minimum en appartement. Pour une maison avec jardin, un pavillon de la cité-jardin, une résidence ou une boutique, nous envoyons un devis gratuit bâti sur vos photos, avant de prendre la route ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Dans ma cité HLM d’Arcueil, des fourmis jaunes minuscules courent dans la salle de bains : que faire ?', a: 'Rangez la bombe. Des fourmis jaune pâle de deux millimètres dans un immeuble chauffé font penser à la pharaon, qui niche dans les cloisons et les gaines et circule entre appartements. Photographiez-les pour nous et écrivez au bailleur : d’autres logements atteints imposent un traitement simultané.' },
    { q: 'Mon pavillon de la cité-jardin de l’Aqueduc touche celui du voisin : les fourmis vont-elles de l’un à l’autre ?', a: 'Elles le peuvent : ces maisons sont regroupées par deux à six, avec murs et abords communs. Une colonie logée sous une terrasse ou au bas d’un muret ravitaille parfois plusieurs cuisines. Mieux vaut traiter les maisons concernées sur la même période, avec du gel sur chaque piste.' },
    { q: 'Jardin en pente sur le coteau : faut-il s’en prendre aux fourmis de la pelouse ?', a: 'Non. Dehors, elles ameublissent le sol et recyclent la matière morte, un rôle que l’université du Kentucky juge bénéfique. Le traitement se justifie quand une procession pénètre dans la maison, le garage ou l’abri, avec un appât sur son chemin et un joint refait là où elle se faufile.' },
    { q: 'Je vis près de la Bièvre rouverte, au parc du Coteau : la charpentière est-elle à redouter ?', a: 'L’eau de la rivière ne l’attire pas directement ; il lui faut du bois mouillé ou déjà abîmé. Gardez un œil sur la terrasse, la palissade, l’abri et le bas des boiseries. Si vous trouvez de la sciure et de grandes fourmis sombres de 7 à 15 mm, photographiez-les et envoyez-nous le cliché.' },
    { q: 'Maison en meulière, fourmis au rez-de-chaussée : traversent-elles la pierre ?', a: 'Non, elles empruntent les joints. Pierre rugueuse et irrégulière, la meulière laisse au mortier usé, au bas du mur ou autour d’un seuil, des interstices à leur taille. Nous suivons la file jusqu’à son point d’entrée, déposons le gel et vous désignons le joint à reprendre.' },
    { q: 'Mon commerce est avenue Laplace : pouvez-vous venir rideau baissé ?', a: 'Oui : avant l’ouverture, après la fermeture ou un jour de relâche, y compris en urgence à quelques heures d’une inspection. Tenir les nuisibles en respect est une obligation du règlement (CE) 852/2004 pour toute activité alimentaire. Notre exterminateur garde les appâts éloignés des produits, arrive en véhicule banalisé si vous le souhaitez et laisse une attestation.' },
    { q: 'Des petits monticules de sable entre les pavés de ma ruelle : des fourmis ?', a: 'Selon toute vraisemblance la fourmi des gazons, qui creuse sous les pavés et remonte le sable de ses galeries. Dehors, le balai règle la question. Si la colonie s’aventure sous votre porte, nous plaçons l’appât sur le seuil et faisons refaire les joints.' },
    { q: 'Une friche ou un bâtiment abandonné près de chez moi m’envoie-t-il des fourmis ?', a: 'Un terrain délaissé peut héberger des colonies de plein air, mais l’essentiel se joue à votre porte : nous remontons la piste jusqu’à l’accès, le traitons et le faisons fermer, sans toucher à la parcelle d’autrui.' },
    { q: 'Pourquoi des fourmis dans mon appartement arcueillais en plein janvier ?', a: 'Au jardin, l’hiver met les colonies en sommeil. Une file qui circule en janvier dans un logement chauffé désigne donc une espèce installée dans l’immeuble, la pharaon si les fourmis sont minuscules et jaune pâle. Envoyez-nous une photo pour confirmer.' },
    { q: 'Bombe ou fumigène : pourquoi cela ne règle-t-il rien ?', a: 'D’après l’université de Californie, la bombe abat les ouvrières touchées et épargne le nid ; quant aux diffuseurs automatiques, l’université du Kentucky observe qu’ils ne touchent pas les insectes à l’abri. La reine pond toujours, et l’insecticide resté au sol détourne ensuite les fourmis du gel.' },
    { q: 'Au bout de combien de jours les fourmis disparaissent-elles ?', a: 'Le passage diminue en général dès **48 h**. Avec un appât, l’université de Californie prévoit 5 à 10 jours pour un net recul, et des semaines pour l’élimination de la colonie dans son ensemble. Voir des fourmis attroupées autour du gel au début est encourageant.' },
    { q: 'Pendant que le gel agit, quelles précautions prendre ?', a: 'Ne touchez pas au trajet : pas de nettoyage, pas d’aérosol, pas de gel déplacé. Enfermez sucre, confitures, fruits bien mûrs et croquettes, afin que l’appât reste la nourriture la plus facile à trouver.' },
    { q: 'Enfants et chat à la maison : où posez-vous le gel ?', a: 'En doses minuscules, dans des fentes, derrière l’électroménager ou dans des boîtiers inaccessibles. Signalez-nous un nourrisson, un chat ou un chien au moment de l’appel : le technicien choisit ses emplacements en conséquence et les passe en revue avec vous avant de repartir.' },
    { q: 'Fourmi ou jeune cafard : quelle différence à l’œil nu ?', a: 'La fourmi montre une taille de guêpe, des antennes coudées, et progresse en file. Le jeune cafard, trapu et sans étranglement, détale vers l’obscurité dès que la lumière s’allume. Les blattes demandent une autre méthode : voir notre page [cafards à Arcueil](/cafards/arcueil).' },
    { q: 'Au printemps, des fourmis ailées sur le balcon : grave ou pas ?', a: 'Pas nécessairement : ces reines et ces mâles essaiment et arrivent parfois d’un jardin voisin. Par contre, des ailés qui sortent d’une plinthe ou d’un placard plusieurs matins d’affilée révèlent un nid à l’intérieur ([fourmis volantes dans la maison](/blog/fourmis-volantes-maison)).' },
    { q: 'Que prévoit la garantie à Arcueil ?', a: 'Douze mois durant, si l’espèce traitée revient dans une pièce où nous sommes intervenus, nous repassons pour constater et compléter le traitement. Une condition : ne pas asperger l’appât d’insecticide, et nous alerter dès que des fourmis se remontrent.' },
    { q: 'Venez-vous en urgence le soir ou le dimanche à Arcueil ?', a: 'Oui, tous les jours, soirées comprises. Chambre de bébé envahie, restaurant inspecté le lendemain : priorité. Photo sur WhatsApp ou appel au **07 68 07 72 19** pour caler l’heure.' },
    { q: 'Quelles communes voisines d’Arcueil desservez-vous aussi ?', a: 'Nous intervenons à [Gentilly](/fourmis/gentilly), qui partage avec Arcueil la Bièvre rouverte, à [Cachan](/fourmis/cachan), dont la limite longe le sud de la ville, ainsi qu’à [Montrouge](/fourmis/montrouge) et à [Bagneux](/fourmis/bagneux), où se trouve la station Barbara de la ligne 4.' },
    { q: 'Arcueil : comment obtenir votre devis fourmis ?', a: 'Un cliché de l’insecte et de sa route envoyé sur WhatsApp, ou un appel au **07 68 07 72 19**. Nous déterminons l’espèce, jaugeons la colonie et vous adressons un tarif écrit, gratuit, sans rien vous engager.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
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
      titre: 'Se débarrasser des fourmis à Arcueil (94110) : sept repères',
      points: [
        '**Budget** : à partir de 120 € TTC pour un appartement ; maison, pavillon, résidence ou boutique sur devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Quatre suspectes** : Lasius des jardins, pharaon des cités chauffées, charpentière des bois mouillés, Tetramorium des pavés.',
        '**D’abord l’accès** : la file est suivie jusqu’au joint, au seuil ou à la gaine par où elle passe.',
        '**La reine visée** grâce à un appât transporté par les ouvrières, seul chemin vers l’élimination de la colonie.',
        '**Aucun aérosol** avant notre venue : la colonie survit et boude ensuite le gel.',
        '**Douze mois garantis**, et une attestation si votre propriétaire ou un inspecteur la réclame.',
        '**Chaque jour de la semaine**, soir et dimanche inclus, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Taille des insectes, âge des reines, délai des appâts : rien n’est avancé ici sans une source universitaire ou encyclopédique, listée au bas de la page. Pour aller plus loin espèce par espèce, ouvrez [nos fiches fourmis](/fourmis).',
    interventionNote: 'Insecte mystère ? Notre [outil d’identification des nuisibles](/identifier-nuisible) vous guide pas à pas, et la page [traitement des fourmis](/services/fourmis) détaille toute notre méthode.',
    methodes: {
      titre: 'Appât, nid, colmatage : notre traitement des fourmis à Arcueil',
      intro: 'Procession de fourmis noires descendue d’un jardin du coteau, pharaon installée dans les gaines d’une cité, charpentière nichée sous un avant-toit : trois problèmes, trois réponses.',
      items: [
        { t: 'Le gel adapté', x: 'Suivant l’espèce et la saison, la colonie recherche du sucré, des protéines ou du gras. Le gel est retenu en fonction, puis semé en points discrets sur le trajet ; de bouche en bouche, il gagne toute la fourmilière et la reine.' },
        { t: 'Le nid attaqué de front', x: 'Un nid accessible, sous une dalle, contre un muret ou au cœur d’une boiserie, reçoit en outre un traitement ciblé de notre technicien **Certibiocide**. Chez la charpentière, le produit va dans les galeries creusées.' },
        { t: 'Les passages refermés', x: 'L’université du Kentucky préconise de remonter la file jusqu’à l’entrée, puis d’obturer seuils, bas de fenêtres et traversées de câbles ou de canalisations. Dans une maison en meulière, les joints au ras du sol s’ajoutent à la liste.' },
        { t: 'Humidité et végétation', x: 'Sans bois humide, pas de charpentière ; sans plantes collées à la façade, moins de passerelles. Nous pointons fuites, gouttières et chéneaux à reprendre, ainsi que, d’après l’université de Californie, les plantations à écarter des murs.' },
        { t: 'À proscrire', x: 'Ni aérosol sur les pistes tant que l’appât travaille, ni fumigène : l’effet paraît immédiat, puis la colonie reparaît par un autre chemin.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Arcueil : ce que notre société de désinsectisation vous apporte, en six points',
      items: [
        { t: 'Un tarif annoncé', x: 'Le prix plancher en appartement : 120 € TTC ; les autres lieux reçoivent un devis gratuit sur photo.' },
        { t: 'Une espèce nommée', x: 'Lasius, pharaon, charpentière ou Tetramorium : à chacune son gel et son point faible.' },
        { t: 'Toute la colonie', x: 'Reine et couvain sont visés, pas uniquement les ouvrières que vous croisez.' },
        { t: 'Des techniciens Certibiocide', x: 'Produits professionnels autorisés, en doses infimes, placés hors d’atteinte.' },
        { t: 'Votre maison expliquée', x: 'Joints de meulière, seuils, boiseries mouillées : vous saurez par où elles entraient.' },
        { t: 'Une équipe voisine', x: 'Partis de Saint-Maurice, nos techniciens repassent contrôler à Arcueil, de Laplace au plateau Kergomard.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Arcueil : cinq gestes utiles, cinq faux pas',
      faire: [
        'Mettre **sucre, miel, gâteaux secs et céréales** en boîtes hermétiques.',
        'Ramasser la **gamelle** de l’animal dès le repas terminé.',
        'Repérer le **trajet** des fourmis et le point où il s’arrête.',
        'Prendre en photo une fourmi à côté d’une **pièce** de monnaie.',
        'Nous parler de toute **sciure** ou de tout essaim ailé.',
      ],
      eviter: [
        'Asperger la piste d’**insecticide**.',
        'Allumer un **fumigène** dans le logement.',
        'Laver le parcours à la **Javel** ou au vinaigre juste avant le rendez-vous.',
        'Semer des **appâts du commerce** dans chaque pièce.',
        'Boucher l’**entrée** avant notre passage : la colonie s’en ouvrirait une nouvelle.',
      ],
      note: 'Évier, poubelle, plan de travail : nos conseils pratiques sont réunis dans [cet article sur les fourmis de cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'À Arcueil, un traitement anti-fourmis se chiffre d’après trois données : quelle espèce, quelle étendue, et s’il faut couvrir jardin, terrasse ou parties communes. Le montant vous est communiqué sur photo, avant tout déplacement.',
    garantie: {
      titre: 'Les fourmis refont surface à Arcueil ? Ce que couvre notre garantie',
      paras: [
        'Quand elles reviennent, la raison est d’ordinaire simple : une colonie d’à côté qui a déniché une autre porte (jardin mitoyen, gaine, appartement contigu), un bois resté humide pour la charpentière, ou un aérosol vaporisé sur le trajet, qui a terrassé les ouvrières avant leur retour au nid avec l’appât.',
        'Pendant **un an**, si l’espèce traitée reparaît là où nous avons opéré, nous revenons faire le constat et poursuivre le traitement. Lorsque la colonie provient d’une maison voisine ou des parties communes, notre rapport écrit vous sert face au voisin, au bailleur ou au syndic.',
      ],
    },
    pros: {
      titre: 'Commerces, bailleurs et établissements d’Arcueil : un traitement des fourmis sur mesure',
      intro: 'Boutiques de l’avenue Laplace, résidences HLM, lieux culturels : à chacun son organisation, et à chaque visite son compte rendu remis en main propre.',
      items: [
        { t: 'Restauration et commerces alimentaires', x: 'Avenue Laplace, centre historique, secteur de la Vache-Noire : visite hors service, gel à l’écart des denrées, attestation utile aux contrôles du règlement (CE) 852/2004.' },
        { t: 'Bailleurs et syndics', x: 'Traitement de chaque appartement touché puis des parties communes, condition indispensable face à la pharaon, avec un bilan logement par logement.' },
        { t: 'Écoles, conservatoire, lieux culturels', x: 'Passage pendant les fermetures, gel inaccessible au public, aucune perforation dans les maçonneries anciennes.' },
        { t: 'Bureaux et entreprises', x: 'Coins café et kitchenettes chauffés sans interruption : espèce identifiée avec précision, pose discrète, véhicule banalisé sur demande.' },
      ],
    },
    prevention: {
      titre: 'Prévention à Arcueil : garder les fourmis dehors après le traitement',
      items: [
        { t: 'Les joints', x: 'Reprenez les joints fissurés de seuil, de plinthe et de meulière, et obturez les traversées de tuyaux sous l’évier.' },
        { t: 'Les abords', x: 'Dégagez le pied des façades : ni paillis, ni bac, ni grimpante appuyée au mur.' },
        { t: 'Le bois', x: 'Réparez fuites, chéneaux et gouttières, ventilez les pièces humides, changez toute boiserie pourrie : c’est le seul bois que vise la charpentière.' },
        { t: 'La cuisine', x: 'Effacez les traces sucrées ou grasses, couvrez les fruits mûrs, descendez la poubelle tous les soirs.' },
        { t: 'La surveillance', x: 'Dès les premiers beaux jours, passez en revue seuils, terrasses et appuis de fenêtre : une file repérée tôt se règle sans peine.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Arcueil (94110) : notre société de désinsectisation intervient rapidement',
      paras: [
        'Cuisine de restaurant colonisée la veille d’une inspection, fourmis autour du lit d’un bébé, ailés jaillissant par dizaines d’une boiserie : ces **urgences** sont servies en priorité, soirs et dimanches compris.',
        'Une photo sur WhatsApp, un appel au **07 68 07 72 19**, et vous savez dans la foulée combien et quand. L’**exterminateur** dépêché part de Saint-Maurice avec, dans son véhicule, un gel pour chaque espèce évoquée sur cette page.',
      ],
    },
    mairieNote: 'À Arcueil, une invasion partie des paliers ou locaux communs d’une résidence se signale en premier lieu, par lettre, au bailleur ou au syndic. Sans suite et si l’hygiène de l’immeuble se détériore, la mairie peut ensuite être saisie.',
  },
}

export default fiche
