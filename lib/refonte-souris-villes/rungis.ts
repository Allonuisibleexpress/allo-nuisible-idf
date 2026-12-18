import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Rungis (refonte du 19/12/2026). Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/rungis.txt et infos.py ; faits sur la souris : lib/refonte-souris-commun.ts.
const GEO = geo('94065', 'Rungis')
const WIKI = wiki('Rungis', 'situation, communes limitrophes, logement, plaine de Montjean, marché d’intérêt national, zone d’activités, transports, patrimoine, parcs')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Pavillons des années 1990, résidences sorties de terre dans les années 1960 et 1970, vieilles pierres du bourg, quais et entrepôts du marché d’intérêt national, champs de la plaine de Montjean : à Rungis, la souris domestique change de décor d’une rue à l’autre. Nous remontons jusqu’à son nid, la capturons sur ses parcours et colmatons chaque brèche de 6 mm.',
  societe: {
    titre: 'Société de dératisation à Rungis (94150) : un bourg cerné d’entrepôts, des souris des deux côtés',
    paras: [
      'Sur **4,20 km²**, Rungis loge **5 611 habitants**, soit **1 337 au km²** selon l’Insee. Derrière ce chiffre se cache une commune double. La RN 7 la borde au nord-est, l’A6 et l’A86 se croisent sur son territoire, l’aéroport d’Orly n’est qu’à deux kilomètres (Wikipédia), et le **marché d’intérêt national**, venu remplacer les halles de Paris, porte son nom. Pourtant le bourg, attesté dès **1124**, garde un parc où les maisons pesaient **41,7 %** des logements en 2018. Entrepôts d’un côté, pavillons de l’autre : la souris domestique a le choix.',
      'Pour s’introduire, ce petit rongeur se contente d’un interstice de **6 mm**. Il garnit son nid de papier, de laine isolante ou de chiffon déchiquetés, et tire de ses aliments l’humidité qu’il lui faut, si bien qu’aucun point d’eau ne lui est indispensable (université de Californie). Son territoire tient dans un cercle d’environ **9 mètres**. Notre **société de dératisation** en tire une règle : la souris qui traverse votre cuisine dort à quelques pas, derrière une plinthe ou sous un meuble. Tout traitement sérieux commence donc par localiser ce refuge.',
      'Depuis **Saint-Maurice**, notre équipe **Certibiocide** rejoint Rungis sept jours sur sept, soirées et fins de semaine comprises. Grosses crottes, galerie au pied d’une haie : on pense alors au rat, traité sur la page [dératisation à Rungis](/deratisation/rungis). Insectes bruns qui filent sous l’évier : [cafards à Rungis](/cafards/rungis). Logement saturé d’objets : un [nettoyage Diogène à Rungis](/nettoyage-diogene/rungis) précède alors le piégeage.',
    ],
  },
  chiffres: [
    { valeur: '41,7 %', texte: 'Part des maisons individuelles parmi les logements rungissois en 2018 (Wikipédia). Qui dit maison dit cave, garage ou vide sanitaire : des volumes peu visités que la souris adopte vite.', source: WIKI },
    { valeur: '1 337 hab/km²', texte: 'Densité de Rungis d’après l’Insee. Jardins, parcs et terrains libres séparent les habitations : la souris passe sans obstacle de l’extérieur aux bâtiments.', source: GEO },
    { valeur: '40 sorties', texte: 'Une souris peut quitter son nid jusqu’à quarante fois en vingt-quatre heures, avec un pic juste avant le lever du soleil et à la nuit tombée (université du Nebraska). Une réserve déserte le soir lui convient parfaitement.', source: NEBRASKA_G1105 },
    { valeur: '18 à 21 jours', texte: 'Durée de la gestation ; cinq ou six semaines après leur naissance, les petits se reproduisent à leur tour (université de Californie). Un garage tiède suffit pour qu’un couple devienne une colonie avant le printemps.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Rungis : des quais du marché à la Colline Cacao, cinq terrains à inspecter',
    intro: 'Rungis n’a pas la taille d’une ville découpée en grands quartiers. Pour traquer la souris, nous la lisons en cinq terrains : les **quais du marché d’intérêt national**, le **bourg ancien**, la ligne des **regards de l’aqueduc**, le **ru et la Colline Cacao**, puis les **résidences et pavillons** bâtis depuis les années 1960.',
    zones: [
      {
        nom: 'Le marché d’intérêt national et ses quais',
        texte: 'Décidé dans les années 1960 pour remplacer les halles centrales de Paris, le **marché d’intérêt national** occupe en majeure partie le territoire rungissois, dont il a pris le nom (Wikipédia). Une **gare de fret**, Rungis MIN, sans service voyageurs, achemine une partie de ses marchandises. Cagettes, palettes, emballages, bennes : la souris y trouve gîte et couvert en toute saison. Chez un grossiste, notre traitement repose sur des **postes numérotés** à l’extérieur, des pièges au plus près des denrées et un **registre** tenu à jour pour les contrôles.',
        photo: photoVille('rungis', 'marche-interet-national.jpg', 'Cagettes de fruits et légumes exposées au marché d’intérêt national de Rungis', 'Fruits et légumes du **marché d’intérêt national** : en coulisse, réserves, quais et cartons empilés composent le terrain que nous inspectons.', 'Nick Saltmarsh', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Wholesale_display_Rungis.jpg'),
      },
      {
        nom: 'Le bourg ancien : place Louis-XIII, ancien château, vieilles pierres',
        texte: 'Trois repères dessinent le bourg : la **place Louis-XIII**, au cœur du village, l’ancien **château** acheté en 1783 et reconverti en **mairie d’honneur**, et l’église **Notre-Dame-de-l’Assomption**, qui a remplacé l’église paroissiale ruinée par les combats de 1870 (Wikipédia). Les maisons anciennes du bourg ont leurs faiblesses : pierre dont le joint s’effrite, soupirail ouvert, porte de cellier qui ne ferme plus. La souris s’abrite en bas, puis gagne la cuisine en suivant un conduit. Le traitement d’une telle maison commence par un tour complet des façades, au ras du sol.',
        photo: photoVille('rungis', 'mairie-honneur.jpg', 'La mairie d’honneur de Rungis, installée dans l’ancien château', 'L’ancien château devenu **mairie d’honneur** : comme lui, les bâtisses anciennes du bourg ont des soubassements de pierre à surveiller.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_Honneur_Rungis_3.jpg'),
      },
      {
        nom: 'La source de Rungis et les regards de l’aqueduc',
        texte: 'Les eaux d’une **source** rungissoise gagnaient Paris par les aqueducs d’Arcueil et de Cachan, et l’**aqueduc Médicis**, ouvert en 1623, a succédé à celui de Lutèce, d’époque gallo-romaine (Wikipédia). Le **regard Louis-XIII** et d’autres petits édifices de pierre en jalonnent le parcours sur la commune. Aucune souris n’y élit domicile par principe, mais ce réseau d’ouvrages d’eau rappelle que le rat, plus attiré par l’humidité, vit lui aussi à Rungis. Notre premier geste : distinguer les deux rongeurs, car le traitement diffère ([dératisation à Rungis](/deratisation/rungis)).',
        photo: photoVille('rungis', 'regard-medicis.jpg', 'Un regard de pierre de l’aqueduc Médicis à Rungis', 'Un **regard de l’aqueduc Médicis** : ces ouvrages d’eau attirent plutôt le rat, tandis que la souris recherche des locaux secs pour nicher.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Regard_2_Aqueduc_M%C3%A9dicis_-_Rungis_(FR94)_-_2022-05-30_-_1.jpg'),
      },
      {
        nom: 'La Colline Cacao et la promenade du ru',
        texte: 'Installé sur une ancienne **carrière d’argile**, le **parc de la Colline Cacao** tiendrait son nom aux coques de cacao qu’une usine y entreposait dans les années 1930 ; c’est là que naît le **ru de Rungis** (Wikipédia), qui s’écoulait ensuite vers Fresnes jusqu’à la Bièvre. Herbes hautes, haies et sentiers offrent des graines aux beaux jours. Mais la vie au grand air est brève pour une souris, moins d’une année, alors qu’un abri lui en accorde deux ou trois (Wikipédia), et Météo-France décrit pour la commune un hiver froid. Près d’un espace vert, le traitement préventif vise le bas des murs : grilles doublées, seuils ajustés, soupiraux grillagés.',
        photo: photoVille('rungis', 'promenade-ru.jpg', 'Sentier de terre sous de jeunes arbres et herbes hautes sur la promenade du ru de Rungis', 'La **promenade du ru de Rungis** : la souris y glane des graines, mais un bâtiment proche reste son meilleur abri pour durer.', 'Like tears in rain', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_du_ru_de_Rungis_(3).jpg'),
      },
      {
        nom: 'Les résidences des années 1960-1970 et les pavillons des années 1990',
        texte: 'Les années 1960 et 1970 ont apporté à Rungis ses logements collectifs, les années 1990 ses pavillons (Wikipédia) ; en 2018, les appartements représentaient **57,9 %** du parc. Dans un immeuble, la souris circule par le sous-sol, le local à ordures et les gaines montantes ; dans une maison, par le garage, le vide sanitaire ou la cabane du jardin. Quatre écoles communales, les maternelles **Médicis** et **Les Sources**, les élémentaires **Les Antes** et **La Grange**, rappellent aussi que certains lieux exigent des précautions : traitement hors temps de classe et appâts enfermés.',
        photo: photoVille('rungis', 'ecole-les-antes.jpg', 'La façade de l’école élémentaire Les Antes à Rungis', 'L’**école élémentaire Les Antes** : dans un lieu qui accueille des enfants, pièges et postes restent hors d’atteinte et nous intervenons en dehors des cours.', 'Like tears in rain', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ecole_%C3%A9l%C3%A9mentaire_Les_Antes,_Rungis.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Rungis : la reconnaître, elle et ses indices, en quatre photos',
    intro: 'Croiser une souris à midi reste rare : ses sorties se concentrent à l’aube et au crépuscule (université du Nebraska). Les Rungissois la repèrent plutôt à ses indices, dans un cellier, un garage ou un placard. Rapprochez vos constats de ces quatre images, ou envoyez-nous une photo par WhatsApp.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Queue comprise, l’adulte atteint **13 à 18 cm**, la queue seule faisant **7,5 à 10 cm**, pour un poids de **11 à 30 g** (université de Californie, Wikipédia). Un saut d’environ **25 cm** et un trou de **6 mm** ne l’arrêtent pas (université du Nebraska). Un doute avec un jeune rat ? Les repères de [rat ou souris](/blog/rat-ou-souris-comment-reconnaitre) aident à trancher.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : le soir, elle file aussi bien dans une cuisine du bourg que derrière une pile de cartons d’entrepôt.' },
      },
      {
        nom: 'Les crottes, premier signal d’alerte',
        texte: 'Chaque jour, une souris sème entre **50 et 75** crottes (université du Nebraska), petits grains sombres de **3 à 6 mm** alignés sur ses trajets : plinthes, dessous d’évier, étagères. Pas de balai : la **leptospirose** a la souris parmi ses rongeurs réservoirs (Santé publique France), et l’université de Californie mentionne en plus la **salmonellose** et la **chorioméningite lymphocytaire**. La FAQ explique comment nettoyer.',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de pièces de monnaie : glissez vous aussi une pièce dans le cadre, l’échelle nous permet d’identifier l’animal à distance.' },
      },
      {
        nom: 'Une réserve pillée, un nid caché',
        texte: 'Sachet troué, carton grignoté, papier réduit en charpie, **odeur musquée** à l’ouverture du placard : quelqu’un se sert. Le nid, une boule de fibres prélevées sur du papier, de l’isolant ou un tissu, n’est jamais loin des provisions : arrière d’un tiroir, socle d’un meuble bas, carton de garage ([souris dans la cuisine : que faire](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Crottes au **fond d’un placard**, au pied de la paroi : à Rungis, l’inspection d’une cuisine commence ici, puis passe sous le réfrigérateur et le lave-vaisselle.' },
      },
      {
        nom: 'Les interstices qu’elle franchit',
        texte: 'Tout jour de **6 mm** ou plus lui ouvre la voie : pourtour d’un tuyau d’évacuation, fourreau électrique, seuil de garage, grille de vide sanitaire, pierre déjointée. Pour les fermer, l’université du Nebraska cite le **mortier**, la **fibre d’inox**, le **treillis de cuivre** ou un **grillage de 6 mm de maille** ([les entrées des souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **souris glissée dans une fente** de mur : sur les façades anciennes de Rungis, un joint évidé suffit à lui livrer passage.' },
      },
    ],
  },
  local: {
    titre: 'Rungis côté souris : zone d’activités, plaine de Montjean, transports et maisons de propriétaires',
    paras: [
      'Rungis s’est construite autour de sa **zone d’activités**, au point de ressembler parfois à une ville nouvelle (Wikipédia). Ajoutez une **zone hôtelière** liée à Orly, le centre commercial régional **Belle Épine**, des sièges sociaux, et l’appartenance en 2024 au **pôle d’Orly**, qui fédère dix-sept communes. Cuisines collectives, réserves et locaux à déchets nourrissent la souris toute l’année. Le traitement y réussit quand les cartons quittent les lieux chaque soir et que chaque livraison est contrôlée à la réception.',
      'Côté Wissous, la **plaine de Montjean** est le grand projet d’aménagement de la commune : un quartier y a été annoncé en 2016, et un agroquartier y était en chantier (Wikipédia). Le **bois de Monjean** sert de frontière avec Wissous. Champs et lisières touchent ici les constructions récentes, dont les points faibles sont connus : fourreaux non calfeutrés, gaines ouvertes, portes de parking mal réglées. Un traitement préventif dès la livraison évite qu’une colonie s’installe avant les occupants.',
      'L’**A86** et l’échangeur Rungis-Ville, le **RER C** à **Rungis - La Fraternelle**, la ligne **14** à Thiais-Orly et les six arrêts du **tramway T7** sur la commune, de **La Belle Épine** à **La Fraternelle**, organisent les déplacements (Wikipédia). Ces lignes amènent salariés et repas à emporter autour des pôles d’emploi. Corbeilles débordantes et emballages jetés près des quais complètent le menu des rongeurs : la propreté des abords fait partie de la prévention.',
      'Dernier trait : Rungis est une ville de **propriétaires**, **65,3 %** des habitants contre **45 %** pour le Val-de-Marne en 2018 (Wikipédia). Pour une maison, la décision du traitement et des travaux de colmatage revient donc à son propriétaire. La commune accueille en outre les terrains du **centre horticole de la Ville de Paris** et des parcs comme ceux de l’**hôtel de ville** et de la **Couture**. Graines pour oiseaux, composteur ouvert, semences stockées dans l’abri : voilà ce qui fixe une souris près d’un pavillon, dont le prix s’établit sur devis.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Rungis (94150) : du cliché envoyé au dernier colmatage, quatre étapes',
    etapes: [
      { t: 'Le devis à distance', x: 'Un cliché sur WhatsApp (crotte près d’une pièce, emballage rongé, animal) ou un appel au **07 68 07 72 19** suffit pour démarrer. Le technicien confirme l’espèce et chiffre le traitement : **dès 120 € TTC** en appartement ; pavillon, local professionnel ou parties communes sur devis gratuit ([nos tarifs](/tarifs/deratisation)).' },
      { t: 'L’enquête sur place', x: 'Lampe en main, il suit les indices vers le nid : sous l’évier, le long des plinthes de la cuisine, dans les coffrages, au garage, au cellier, en réserve. Toute ouverture d’au moins 6 mm est notée, du soupirail d’une maison du bourg au fourreau d’un bâtiment neuf.' },
      { t: 'La pose', x: 'Pièges mécaniques ou connectés installés **en duo**, jamais à plus de **3 mètres** les uns des autres (université de Californie), plaques de glu le long des murs, **postes d’appâtage** verrouillés contenant un biocide professionnel dont l’effet survient en quelques jours. Dans un potager ou chez des propriétaires d’animaux, le [piège multicapture Ekomille](/services/deratisation-ecologique) remplace le raticide.' },
      { t: 'Fermer, vérifier, attester', x: 'Une fois les souris capturées, les brèches sont colmatées : cuivre, inox, grillage fin ou mortier. La visite de contrôle cherche d’éventuelles traces nouvelles, un second passage intervient si besoin, puis nous remettons une attestation. Le traitement est couvert par une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Rungis (94150) : cinq cas que la commune nous réserve',
    cas: [
      { t: 'Le pavillon près d’un espace vert', x: 'Crottes au cellier, sac de croquettes entamé au garage : l’animal est passé sous la porte basculante ou par une grille d’aération abîmée. Visite complète, de la cave au grenier, pièges au garage et en cuisine, puis pose d’un grillage de 6 mm derrière chaque grille.' },
      { t: 'L’appartement d’une résidence des années 1960', x: 'Grattements dans l’habillage de l’évier, riz répandu : la souris arrive du sous-sol en empruntant les gaines. Traitement du logement, colmatage autour des canalisations, et lettre au syndic ou au bailleur pour étendre l’intervention aux caves et au local à ordures.' },
      { t: 'Le grossiste près du marché', x: 'Cartons percés au bas des palettes, crottes sur le quai : un grossiste en denrées doit, selon le règlement (CE) 852/2004, prévoir des procédures contre les nuisibles. Notre traitement : postes numérotés dehors, pièges près des denrées, plan, registre, attestation d’audit, visites adaptées aux horaires de travail.' },
      { t: 'La cuisine d’un hôtel', x: 'Crottes vers la plonge, farine répandue : intervention après le service, pièges et plaques sous les plans de travail, passages de tuyaux et de câbles refermés, rapport écrit pour le prochain contrôle.' },
      { t: 'Le faux plafond d’un bureau', x: 'Bruits de pattes au-dessus des dalles, gaine entamée sous un poste : les fils rongés font courir un risque d’incendie, souligne l’université de Californie. Contrôle des câbles accessibles, pièges au-dessus des dalles après le départ des équipes, goulottes rebouchées.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Rungis : qui règle la note, du locataire à l’exploitant ?',
    paras: [
      'Côté locataire, l’appui vient de la loi sur les rapports locatifs (loi du 6 juillet 1989, article 6) : le bailleur ne peut pas louer un logement envahi par des nuisibles ou des parasites, et service-public.fr précise qu’un logement décent n’héberge aucun animal nuisible. Souris installées dès votre emménagement : écrivez au propriétaire, joignez des photos datées et demandez l’intervention d’un professionnel à sa charge.',
      'En copropriété, le sous-sol, les parkings, les gaines et le local à ordures relèvent des parties communes. Leur dératisation se commande donc par le syndic ou le bailleur, et la dépense figure parmi ce que le bailleur peut récupérer sur les charges locatives (service-public.fr). Faire traiter votre seul appartement quand le sous-sol abrite une colonie revient à repousser le problème : alertez le gestionnaire dès le premier signe.',
      'Avec **65,3 %** d’habitants propriétaires, bien des foyers rungissois décident seuls pour leur maison. Les grossistes, hôtels et restaurants, eux, répondent des règles d’hygiène de leur secteur. Notre attestation recense pièces traitées et ouvertures refermées, de quoi justifier votre démarche. Les règles en détail : [location, copropriété : qui paie les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour chasser les souris d’un appartement à Rungis ?', a: 'Comptez **dès 120 € TTC** pour un appartement. Pavillon avec sous-sol, boutique, entrepôt ou parties communes : le devis est gratuit, établi sur photo ou après visite, et le prix vous est annoncé avant toute intervention ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Une souris s’est montrée un dimanche soir à Rungis : pouvez-vous venir en urgence ?', a: 'Oui, tous les jours, le soir et le week-end aussi. Bébé à la maison, audit d’hygiène le lendemain, câble grignoté près du compteur : dites-nous ce qui presse, par téléphone ou WhatsApp, puis nous calons un horaire et un prix.' },
    { q: 'Mon activité est installée au marché d’intérêt national : comment garder un stock à l’abri des souris ?', a: 'Trois leviers : des postes verrouillés et numérotés autour des bâtiments, des pièges mécaniques au contact des denrées, et l’évacuation des emballages vides. Le règlement (CE) 852/2004 exige de chaque exploitant alimentaire une organisation contre les nuisibles : nous fournissons le plan, le registre et l’attestation.' },
    { q: 'Ma maison borde les champs de la plaine de Montjean : comment fermer la porte aux souris ?', a: 'Tout ce qui fait 6 mm ou plus au ras du sol doit être obturé : grilles de vide sanitaire, porte de garage, traversées de câbles et de tuyaux, soupiraux. Mortier, fibre d’inox, cuivre ou grillage à maille de 6 mm conviennent (université du Nebraska). Stockez graines et croquettes dans des bacs fermés.' },
    { q: 'J’habite une maison ancienne du bourg : où chercher l’entrée d’une souris ?', a: 'Commencez par le bas : soupirail sans grille, porte de cellier voilée, joint de pierre creusé, conduit qui traverse les fondations. Notre technicien inspecte de la cave aux combles, puis colmate au mortier ou au treillis métallique une fois les captures faites.' },
    { q: 'Je vis près du parc de la Colline Cacao : les souris arrivent-elles de là ?', a: 'Elles peuvent y transiter, mais le parc ne leur offre qu’un abri provisoire : à l’air libre, une souris vit moins d’un an, contre deux ou trois à couvert (Wikipédia). C’est votre maison qui l’attire. Vérifiez grilles, seuils et abri de jardin, et rentrez la gamelle de l’animal le soir.' },
    { q: 'Je dirige un hôtel de la zone hôtelière de Rungis : pouvez-vous intervenir discrètement ?', a: 'Oui : passage aux heures creuses, véhicule banalisé sur demande, priorité aux zones de service (cuisine, réserve, lingerie, local à déchets). Les chambres sont traitées au fil des disponibilités, et vous recevez une attestation détaillée pour votre dossier d’hygiène.' },
    { q: 'Nos bureaux de la zone d’activités ont des souris : comment procédez-vous ?', a: 'Inspection des faux plafonds, des goulottes et des cuisines d’étage, pièges posés après le départ des équipes, colmatage des passages de câbles. Pour un site qui stocke de la nourriture ou exploite un restaurant d’entreprise, un suivi périodique se prévoit sur devis, avec un compte rendu à chaque passage.' },
    { q: 'Dans ma résidence des années 1970, la souris peut-elle venir d’un autre étage ?', a: 'Oui. Colonnes d’eau, coffrages et gaines techniques forment des couloirs verticaux d’un niveau à l’autre. L’animal débouche chez vous là où une canalisation traverse le mur, sous l’évier comme derrière la baignoire. Nous refermons ces orifices dans le logement et vous aidons à prévenir le syndic si la colonne entière est touchée.' },
    { q: 'Le composteur de mon jardin à Rungis attire-t-il les souris ?', a: 'Il peut les fixer près de la maison, surtout s’il reçoit des restes de repas. Posez-le sur un grillage, loin des murs, couvercle fermé, sans viande ni pain. Même rigueur pour les mangeoires et les sacs de terreau ou de semences, à garder dans des bidons étanches.' },
    { q: 'Puis-je libérer une souris attrapée vivante dans la plaine de Montjean ?', a: 'Évitez : d’après l’université de Californie, même déposée à 800 mètres, une souris sait retrouver sa maison, et la plaine accueille désormais un quartier en construction. Un piège qui capture vivant n’a d’intérêt que si les entrées de la maison sont colmatées aussitôt après.' },
    { q: 'Comment ramasser des crottes de souris proprement ?', a: 'Aérez trente minutes, gants aux mains, puis humectez les crottes d’eau de Javel diluée à un volume pour neuf d’eau ; cinq minutes de pose, un essuyage au papier absorbant, et tout part dans un sac bien fermé. Telle est la consigne de l’agence sanitaire fédérale américaine (CDC). Surtout pas d’aspirateur ([prévenir la leptospirose](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Des crottes plus grosses que d’habitude dans mon garage : est-ce encore une souris ?', a: 'Celles de la souris ne dépassent pas 3 à 6 mm (université du Nebraska). Au-delà, ou avec un terrier près d’un mur et des sacs éventrés, pensez au rat. Une photo avec une pièce nous permet de trancher et, le cas échéant, de vous orienter vers la [dératisation à Rungis](/deratisation/rungis).' },
    { q: 'Des bruits de pattes au plafond la nuit : souris ou autre chose ?', a: 'L’horaire compte : nuit tombante et petit matin sont ses moments, avec jusqu’à quarante sorties quotidiennes selon l’université du Nebraska. Un isolant, un faux plafond ou un doublage peut abriter le nid ; nous trouvons ses points de sortie et y plaçons les pièges ([souris dans les cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Boîtier à ultrasons, paille de fer : ces astuces marchent-elles ?', a: 'Non : l’université de Californie accorde aux ultrasons une efficacité très limitée ([ce que valent les ultrasons](/blog/ultrasons-anti-rongeurs-efficaces)), et la paille de fer rouille avec le temps. Mieux vaut localiser nid et passages, puis colmater au cuivre, à l’inox ou au mortier.' },
    { q: 'Combien de temps pour être débarrassé des souris chez soi ?', a: 'Cela varie avec la population et le nombre d’entrées. Les pièges prennent dès les premières nuits, tandis que l’appât des postes agit sur plusieurs jours (université de Californie). Le contrôle vérifie que plus aucune trace n’apparaît, un second passage est fait si besoin, et le colmatage empêche le retour.' },
    { q: 'Chien, chat, jeunes enfants : votre dispositif est-il compatible ?', a: 'Oui, nous le concevons pour cela. Les appâts restent dans des postes verrouillés et inaccessibles, les plaques de glu ne vont que dans des recoins fermés aux enfants et aux animaux. Sans raticide, le [piège Ekomille](/services/deratisation-ecologique) et les pièges mécaniques font le travail.' },
    { q: 'Une souris qui ronge les câbles, est-ce grave ?', a: 'Cela peut l’être : l’université de Californie signale des incendies dus à des gaines rongées. Lors de l’inspection, nous vous montrons les fils abîmés visibles, au garage, dans les combles ou au-dessus d’un faux plafond, à faire contrôler par un électricien.' },
    { q: 'Venez-vous aussi dans les communes limitrophes de Rungis ?', a: 'Oui : [Chevilly-Larue](/souris/chevilly-larue) au nord, [Thiais](/souris/thiais) au nord-est, séparée par la RN 7, et [Fresnes](/souris/fresnes) à l’ouest, où la voie des laitières fait limite. Côté Essonne, Wissous et Paray-Vieille-Poste sont aussi desservies, comme l’ensemble du [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Garantie et devis : comment cela se passe-t-il à Rungis ?', a: 'Douze mois de garantie pour les lieux traités : si les souris réapparaissent, nous repassons, cherchons la cause et traitons de nouveau. Pour le devis, gratuit, appelez le **07 68 07 72 19** ou envoyez une photo par WhatsApp ; le prix est fixé avant le début, et un véhicule banalisé reste possible.' },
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
      titre: 'Souris à Rungis (94150) : sept repères avant d’appeler',
      points: [
        '**Dès 120 € TTC** pour un appartement ; maison, entrepôt, hôtel, parties communes : devis gratuit ([tarifs](/tarifs/deratisation)).',
        '**Un trou de 6 mm** laisse entrer une souris : nous colmatons chaque passage trouvé.',
        '**Le nid se trouve à quelques mètres** de l’endroit où l’animal se montre, 9 au plus en général.',
        '**Maisons du bourg et pavillons** : cave, garage, vide sanitaire et abri de jardin en priorité.',
        '**Sites alimentaires** : postes numérotés, registre et attestation conformes au règlement 852/2004.',
        '**Pièges, glu, postes verrouillés** ou multicapture sans raticide, selon les lieux.',
        '**7j/7**, le soir et le week-end, par des techniciens Certibiocide ; traitement garanti 1 an.',
      ],
    },
    barometre: 'Taille, poids, cycle de reproduction, crottes, distance au nid : chaque donnée vient d’une source publique citée en bas de page (universités américaines, Santé publique France, Insee, Wikipédia). Nos techniques : [la page souris en Île-de-France](/services/souris).',
    interventionNote: 'Un chantier réel raconté en détail : [la capture à la glu d’une souris parisienne, dans le 11e](/blog/souris-plaque-engluee-paris-11). Et pour surveiller un recoin : [nos conseils de placement des pièges](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Pièges, glu, postes, multicapture : notre arsenal contre les souris à Rungis',
      intro: 'Le quai d’un grossiste, la cuisine d’un hôtel et le cellier d’une maison du bourg demandent chacun leur dispositif. Voici les outils de notre élimination des souris.',
      items: [
        { t: 'Les pièges, mécaniques ou connectés', x: 'Disposés en duo le long des parcours, à 3 mètres d’intervalle au maximum. Les versions connectées signalent une prise à distance, utile dans un entrepôt fermé la nuit.' },
        { t: 'La glu', x: 'Plaques posées à plat contre les parois, là où la souris se faufile, vérifiées à chaque passage et réservées aux recoins hors d’atteinte des enfants et des animaux.' },
        { t: 'Les postes verrouillés', x: 'Boîtes fermées à clé, garnies d’un biocide professionnel par un technicien **Certibiocide** ; l’appât fait effet en quelques jours, une solution adaptée aux abords des bâtiments et aux grands sous-sols.' },
        { t: 'La multicapture sans raticide', x: 'Le [système Ekomille](/services/deratisation-ecologique) piège sans produit : une option pour un jardin potager, un établissement scolaire ou un foyer avec animaux.' },
        { t: 'Le colmatage', x: 'Il fait durer le résultat : mortier, inox, cuivre ou grillage de 6 mm (université du Nebraska).' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi notre société de dératisation pour vos souris à Rungis : six arguments',
      items: [
        { t: 'Un tarif connu d’avance', x: 'Annoncé sur photo : dès 120 € TTC en appartement, sur devis gratuit pour une maison, une boutique ou un site professionnel.' },
        { t: 'Un dératiseur qui cherche', x: 'Nid, passages, nourriture : notre traitement découle de ce diagnostic.' },
        { t: 'Une certification obligatoire', x: 'Nos techniciens détiennent le Certibiocide, exigé pour manipuler les biocides professionnels.' },
        { t: 'Des brèches colmatées', x: 'Sans colmatage, d’autres souris reprennent la place : nous fermons les entrées après les captures.' },
        { t: 'Un document qui sert', x: 'Attestation pour bailleur, syndic ou inspection sanitaire, listant entrées et pièces traitées.' },
        { t: 'La proximité', x: 'Une équipe basée à Saint-Maurice, disponible 7j/7 et en urgence, véhicule banalisé sur demande.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Rungis : bons réflexes et faux pas',
      faire: [
        'Transvaser pâtes, céréales, biscuits et croquettes dans du **verre ou du métal**.',
        'Vider la **poubelle** tous les soirs, couvercle rabattu.',
        'Photographier une **crotte** à côté d’une pièce pour le devis.',
        'Noter **l’heure et le lieu** de chaque apparition ou bruit.',
        'Dégager l’accès au **garage**, au cellier et au dessous de l’évier.',
      ],
      eviter: [
        'Passer l’aspirateur ou le balai sur les **crottes**.',
        'Colmater les trous **trop tôt** : ils nous indiquent le trajet de la souris.',
        'Répandre des **granulés achetés en magasin** là où vont enfants et animaux.',
        'Garder des **sacs de graines** ouverts dans l’abri de jardin.',
        'Faire confiance à un boîtier à **ultrasons**.',
      ],
      note: 'Vous louez une chambre ou un gîte et un hôte a vu une souris ? Lisez [le piège à glu dans un gîte](/blog/souris-piege-glu-gite-location).',
    },
    tarifsIntro: 'À Rungis, trois éléments fixent le prix d’un traitement contre les souris : la nature du lieu (boutique, maison à sous-sol, entrepôt, appartement, parties communes), la surface touchée et le nombre de brèches à colmater. Base : dès 120 € TTC en appartement, devis gratuit pour le reste.',
    garantie: {
      titre: 'Retour d’une souris à Rungis : notre garantie d’un an',
      paras: [
        'Quand une souris revient, la cause tient en général à une entrée restée libre : trou masqué par un meuble scellé, gaine partagée, grille de vide sanitaire, garage mitoyen non traité.',
        'Pendant douze mois, nous revenons, localisons la brèche et traitons de nouveau ce que couvre le devis. Quand l’origine se situe dans les parties communes, notre rapport écrit vous servira face au gestionnaire de l’immeuble.',
      ],
    },
    pros: {
      titre: 'Professionnels de Rungis : un suivi anti-souris taillé pour votre activité',
      intro: 'Denrées jetées, câblage abîmé, contrôle d’hygiène compromis : pour une entreprise, une souris coûte cher. Notre suivi s’adapte au rythme du site.',
      items: [
        { t: 'Grossistes et logistique', x: 'Postes numérotés en périphérie, pièges près des stocks, plan, registre et attestation.' },
        { t: 'Hôtellerie et restauration', x: 'Cuisines, réserves et locaux à déchets traités aux heures creuses, à l’écart des clients.' },
        { t: 'Bureaux et sièges sociaux', x: 'Faux plafonds, goulottes et kitchenettes d’étage, interventions après le départ des salariés.' },
        { t: 'Copropriétés', x: 'Caves, parkings et locaux à ordures pris en charge ensemble, rapport zone par zone.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : tenir les souris loin de votre logement à Rungis',
      items: [
        { t: 'Le soubassement', x: 'Inspectez de temps en temps grilles, seuils et traversées de tuyaux, et refermez tout jour de 6 mm ou davantage.' },
        { t: 'Les provisions', x: 'Contenants étanches en cuisine, bidons fermés dans l’abri pour graines, semences et croquettes.' },
        { t: 'Le jardin', x: 'Composteur clos et éloigné des murs, mangeoires à distance de la façade, bûches surélevées.' },
        { t: 'Garage et cellier', x: 'Le moins possible de cartons à même le sol : étagères et caisses fermées.' },
        { t: 'Le piège témoin', x: 'Un piège posé contre un mur du garage ou derrière le frigo révèle tout retour sans attendre.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Rungis (94150) : un exterminateur 7j/7, soirs et week-ends',
      paras: [
        'Souris aperçue dans une chambre de bébé, crottes dans un stock alimentaire avant un audit, câbles entamés près d’un tableau électrique : nous traitons ces **urgences** avant le reste, y compris le soir et le week-end.',
        'Téléphonez au **07 68 07 72 19** ou faites partir une photo par WhatsApp : prix et horaire vous parviennent vite. Le technicien arrive de Saint-Maurice équipé de pièges, de postes à clé et de quoi colmater, et l’élimination commence dès cette première visite.',
      ],
    },
    mairieNote: 'À Rungis, signalez d’abord au syndic ou au bailleur des souris présentes dans une résidence. Lorsqu’un terrain délaissé ou un local vide alimente le problème et que rien ne bouge, les services municipaux peuvent être alertés pour un motif d’hygiène publique.',
  },
}
export default fiche
