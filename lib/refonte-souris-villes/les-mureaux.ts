import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris aux Mureaux, refonte du 23/12/2026. Angle : le nom de la ville (« petits remparts ») et la brèche dans le mur.
// Faits : Insee RP 2023 (12 371 logements, 4 121 maisons, 8 077 appartements, 5 939 ménages installés depuis 10 ans ou plus,
// 4 648 locataires HLM, 5 991 logements de 4 pièces ou plus, 609 vacants) ; dossier derat-blocs (Wikipédia).
// Écartés : entreprises et personnes citées par Wikipédia, distances contradictoires, emplacement des bois Saint-Vincent.
const GEO = geo('78440', 'Les Mureaux')
const WIKI_VILLE = wiki('Les Mureaux', 'nom de la ville, Seine, ru d’Orgeval, zone inondable, grands ensembles, écoquartier Molière, gare, port, aérodrome, communes limitrophes')
const INSEE_MUR = { label: 'Insee, dossier complet, Les Mureaux (78440) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78440' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Le nom des Mureaux vient du latin **murus**, le mur : « les petits remparts », traduit Wikipédia. Pour une souris, un rempart ne vaut que par son plus petit trou, et 6 mm lui suffisent. Autour d’un tuyau de cuisine, sous une porte de garage ou derrière un doublage, nous trouvons la brèche, nous capturons l’animal et nous refermons le mur.',
  societe: {
    titre: 'Société de dératisation aux Mureaux (78130) : trouver la brèche avant de poser le piège',
    paras: [
      'Une ville de **34 632 habitants** étirée entre la Seine et l’autoroute A13, sur **12,37 km²** (Insee) : aux Mureaux, on peut vivre au huitième étage face à la gare, dans un pavillon avec garage ou à bord d’un bateau. L’Insee y compte **8 077 appartements** et **4 121 maisons** en 2023. La souris, elle, ne fait pas la différence. Elle cherche une paroi à longer, un trou pour la traverser et des miettes de l’autre côté.',
      'Notre **société de dératisation** raisonne donc en murs. Lequel sépare votre cuisine de la gaine ? Lequel tient la porte du garage ? Lequel a été percé pour la fibre, puis oublié ? Un **traitement** qui se contente de capturer laisse le passage ouvert à la suivante. Nous faisons les deux, dans l’ordre : d’abord prendre les souris présentes, ensuite rendre la paroi continue, avec du mortier, du treillis de cuivre ou de la fibre d’inox.',
      'Nos techniciens sont titulaires du **Certibiocide** et partent de Saint-Maurice, dans le Val-de-Marne, sept jours sur sept, soirs et week-ends compris. Si vous voyez plutôt des terriers dans la pelouse et des crottes de plus d’un centimètre, c’est le rat qu’il faut traiter, et la page [dératisation aux Mureaux](/deratisation/les-mureaux) vous sera plus utile. Pour des insectes bruns qui courent la nuit sur le plan de travail, allez voir [cafards aux Mureaux](/cafards/les-mureaux).',
    ],
  },
  chiffres: [
    { valeur: '5 939', texte: 'ménages des Mureaux vivent dans le même logement depuis dix ans ou plus, soit 50,9 % (Insee, 2023). Dix ans, c’est le temps de remplir une cave, d’oublier un carton et de percer quelques murs.', source: INSEE_MUR },
    { valeur: '51,4 %', texte: 'des résidences principales ont quatre pièces ou davantage (Insee, 2023). Chambres, cellier, couloir : plus il y a de portes, plus l’inspection doit être méthodique.', source: INSEE_MUR },
    { valeur: '9 mètres', texte: 'du nid : une souris dépasse rarement cette distance, selon l’université de Californie. Trouver les crottes, c’est donc déjà être tout près de sa cachette.', source: UC_IPM_SOURIS },
    { valeur: '50 à 75', texte: 'crottes par jour et par souris, d’après l’université du Nebraska. Un angle nettoyé le soir et de nouveau taché le matin prouve que l’animal circule toujours.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris aux Mureaux : cinq parois à contrôler, de la place de la gare aux chemins de l’ouest',
    intro: 'La commune descend en pente douce vers la rive gauche de la Seine, qu’elle borde sur environ **cinq kilomètres** (Wikipédia). Barres des années 1950 à 1970, rues du centre, logements rénovés, quais et terres agricoles : chaque secteur a sa manière d’être percé. Voici laquelle nous vérifions, sans jamais supposer qu’un immeuble est touché avant de l’avoir vu.',
    zones: [
      {
        nom: 'La place de la gare et ses immeubles de grande hauteur',
        texte: 'Le train s’arrête aux Mureaux depuis **1843** (Wikipédia) ; aujourd’hui, de longs immeubles blancs encadrent la place et ses abris de bus. Dans un bâtiment de huit ou dix niveaux, la paroi qui compte est verticale : c’est la gaine où passent l’eau, l’électricité et le chauffage. Nous ouvrons la trappe quand elle existe, nous regardons si chaque plancher est rebouché autour des tuyaux, puis nous comparons les étages. Une souris vue au sixième peut se nourrir au cinquième.',
        photo: photoVille('les-mureaux', 'immeubles-gare.jpg', 'Immeubles blancs de huit à dix étages autour d’une place avec abris de bus, aux Mureaux', 'La **place de la gare** : dans des immeubles de cette hauteur, nous demandons toujours l’accès à la gaine palière avant de choisir l’emplacement des pièges.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Les_Mureaux_-_Place_de_la_gare01.jpg'),
      },
      {
        nom: 'Le centre, autour de Saint-Pierre-Saint-Paul',
        texte: 'Au pied du clocher néogothique, le centre mêle maisons de ville, petits immeubles et boutiques. Les murs mitoyens y servent à deux familles à la fois, et une ancienne porte condamnée derrière un placard laisse parfois un vide que personne ne soupçonne. Nous sondons les plinthes du côté du voisin, le dessous des escaliers et la jonction entre le commerce et le logement au-dessus. Si une cave existe, nous regardons son soupirail et le passage des anciens tuyaux de fioul ou de charbon.',
        photo: photoVille('les-mureaux', 'eglise-clocher.jpg', 'Le clocher néogothique de l’église Saint-Pierre-Saint-Paul des Mureaux au bout d’une rue du centre', 'Une **rue du centre** et ses façades accolées : dans ce type de bâti, le mur à inspecter est celui que vous partagez avec la maison d’à côté.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Les_Mureaux_-_%C3%89glise01.jpg'),
      },
      {
        nom: 'La Vigne Blanche et l’écoquartier Molière',
        texte: 'Une tour des années 1960 y a laissé la place au **pôle Molière**, qui réunit écoles, crèche, ludothèque et salle de sport. Tout autour, la rénovation a démoli, réhabilité et réaménagé des logements ; **1 122** ont été démolis dans le projet (Wikipédia). Un immeuble réhabilité peut avoir des fenêtres neuves et une façade isolée, mais aussi des colonnes modifiées et des coffrages récents. Nous vérifions que derrière le panneau propre, le trou d’origine a bien été comblé. C’est un contrôle de dix centimètres carrés qui change tout.',
        photo: photoVille('les-mureaux', 'pole-moliere.jpg', 'Le pôle Molière aux Mureaux, bâtiment à bardage de bois vertical avec une grande baie vitrée', 'Le **pôle Molière** et son bardage de bois : sur une construction récente, nous regardons si le bas des parements et les entrées d’air sont protégés par une grille fine.', 'Mureaux', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Les_Mureaux_-_P%C3%B4le_Moli%C3%A8re.jpg'),
      },
      {
        nom: 'Les quais et la voie verte, entre platanes et bateaux',
        texte: 'Le long de la voie verte, des bateaux sont amarrés à quelques pas des arbres et de la rue. Les quartiers riverains et ceux que longe la RD 43 sont classés en **zone inondable** (Wikipédia). Dans une maison proche du fleuve, nous cherchons les plinthes décollées, les plaques de plâtre refaites et les bas de porte gonflés. À bord d’une **péniche habitée**, la paroi change de nature : cloisons légères, planchers creux, passages de câbles. Le traitement s’y fait avec des pièges et des dispositifs fermés, placés hors du passage.',
        photo: photoVille('les-mureaux', 'platanes-quai.jpg', 'Allée le long de la Seine sous des platanes taillés, avec des péniches amarrées, aux Mureaux', 'Bateaux et maisons se partagent la **rive** : à bord comme à terre, le premier travail consiste à suivre les câbles et les tuyaux jusqu’à l’endroit où ils traversent.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Voie_verte_Robert_Arnaud_1_km_en_aval_du_pont_Rhin-et-Danube.jpg'),
      },
      {
        nom: 'Le chemin de la Haye, vers Flins-sur-Seine',
        texte: 'À l’ouest, un chemin de terre file entre un champ labouré et des buissons, sous les lignes électriques, en direction de Flins. Près des cultures, le rongeur aperçu au garage n’est pas forcément une souris domestique : un mulot peut aussi se présenter. Sur une maison isolée ou en bout de rue, nous commençons par l’extérieur, porte basculante, grille de vide sanitaire, abri accolé, tas de bois. Votre photo prise de près, tête et queue visibles, permet déjà de distinguer les deux.',
        photo: photoVille('les-mureaux', 'chemin-pylones.jpg', 'Chemin de terre entre un champ labouré et des buissons, sous une ligne à haute tension, aux Mureaux', 'Le **chemin de la Haye** entre terre labourée et buissons : au bord des cultures, identifier le rongeur passe avant le choix du matériel.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chemin_de_La_Haye_entre_les_bords_de_Seine_aux_Mureaux_et_le_chemin_de_l%27eau_%C3%A0_Flins.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Une souris a passé le mur : quatre signes à relever chez vous aux Mureaux',
    intro: 'Dans un logement familial, un bruit peut venir du hamster, du lave-vaisselle ou d’un enfant qui ne dort pas. Avant de vous inquiéter, cherchez une preuve que l’on peut photographier. Munissez-vous d’une lampe et inspectez au ras du sol, le soir de préférence : c’est après la tombée de la nuit, puis avant l’aube, que la souris bouge le plus (université du Nebraska).',
    items: [
      {
        nom: 'Le premier signe : la bête elle-même',
        texte: 'Corps fin, grandes oreilles, museau en pointe : la souris domestique mesure **13 à 18 cm** en comptant la queue, longue de **7,5 à 10 cm** (université de Californie). Wikipédia lui donne **11 à 30 g**. Elle file le long du mur, jamais au milieu de la pièce si elle a le choix. Retenez l’endroit où elle a disparu plutôt que sa couleur. Si l’animal vous a paru lourd, avec une queue épaisse, lisez [rat ou souris, les différences](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** vue de dessus : aux Mureaux comme ailleurs, c’est l’image furtive que donnent une cave ou un garage quand la lumière s’allume.' },
      },
      {
        nom: 'Le deuxième signe : un semis de grains sombres',
        texte: 'De **3 à 6 mm**, pointues, noires quand elles sont fraîches : les crottes se concentrent là où l’animal mange et là où il longe. Regardez sous l’évier, derrière la poubelle, dans le tiroir du four, sur le rebord du compteur. Santé publique France compte la souris parmi les rongeurs réservoirs de la **leptospirose** ; l’université de Californie cite aussi la **salmonellose** et la **chorioméningite lymphocytaire**. On ne les ramasse donc pas à main nue.',
        photo: { ...PH_CROTTES, legende: 'Ces **crottes** posées près de pièces de monnaie donnent la bonne échelle : quelques millimètres, pas davantage. Au-delà d’un centimètre, pensez au rat.' },
      },
      {
        nom: 'Le troisième signe : un fond de meuble transformé en couloir',
        texte: 'Des miettes de carton, un paquet de semoule percé dans un angle, une odeur de **musc** : ce placard sert de passage. Tirez tout, puis regardez le panneau arrière et le trou découpé pour l’arrivée d’eau. S’il est plus large que le tuyau, vous tenez sans doute la brèche. Dans une grande famille, plusieurs réserves coexistent, cellier, balcon, chambre d’adolescent : passez-les toutes en revue.',
        photo: { ...PH_PLACARD, legende: 'Des crottes au pied d’une cloison, dans un **placard** : la ligne qu’elles forment indique de quel côté se trouve l’ouverture.' },
      },
      {
        nom: 'Le quatrième signe : un jour entre deux matériaux',
        texte: 'Une souris passe dans **6 mm** environ. Or les vides se forment surtout aux raccords : carrelage contre plâtre, tuyau contre béton, cadre de porte contre parpaing. Passez un crayon le long de ces jonctions ; s’il s’enfonce, notez l’endroit. L’université du Nebraska conseille d’y mettre du **mortier**, du **treillis de cuivre**, de la **fibre d’inox** ou un **grillage** à mailles de 6 mm. Notre article [par où entrent les souris](/blog/souris-par-ou-entrent-elles) passe en revue les accès d’un logement.',
        photo: { ...PH_FENTE, legende: 'Une jeune souris dans un **interstice** entre pierre et façade : c’est exactement ce que nous cherchons autour des portes de garage et des arrivées de réseaux.' },
      },
    ],
  },
  local: {
    titre: 'Des murs, du temps et de l’eau : ce qui compte vraiment face aux souris aux Mureaux',
    paras: [
      'Commençons par l’âge des parois. Aux Mureaux, **29,1 %** des résidences principales datent de 1946 à 1970 et **37,7 %** de 1971 à 1990 (Insee, 2023). Si l’on ajoute les plus anciennes, les trois quarts étaient debout avant 1991. À cet âge, une cuisine a pu être refaite, une chaudière remplacée, un câble ajouté. Chaque intervention perce, et le trou de l’ancienne installation reste parfois béant derrière le meuble neuf. Une souris n’a pas besoin d’un immeuble dégradé, il lui suffit d’un perçage que l’on n’a pas fini.',
      'Ensuite, la durée. Un ménage sur deux est installé depuis au moins dix ans, et les propriétaires le sont depuis **18,9 ans** en moyenne (Insee). On s’attache à son logement, on y garde des choses. Valises, vêtements de bébé, vaisselle de fête, papiers : dans une cave ou un garage, ces piles offrent de quoi construire un nid, fait de papier, de tissu ou d’isolant déchiqueté. Avant un **traitement**, dégager un passage le long des murs facilite la recherche.',
      'L’eau, maintenant. Le **ru d’Orgeval**, enterré lors de l’urbanisation des années 1950 et 1960, coule de nouveau à l’air libre au cœur de l’écoquartier Molière depuis 2016 (Wikipédia). On pourrait craindre que ce retour amène des rongeurs. Pour la souris, l’argument ne tient pas : elle tire l’eau de sa nourriture et peut se passer de boire (université de Californie). Ce qui l’intéresse au bord d’un ruisseau, ce sont les plantes hautes où se cacher et les restes de goûter oubliés sous un banc.',
      'Enfin, les logements sans occupant. L’Insee en recense **609** dans la commune. Un appartement vide entre deux locataires n’est pas une anomalie, mais personne n’y remarque les premières crottes. Une femelle porte ses petits **18 à 21 jours** et met bas cinq ou six souriceaux par portée (université de Californie). Si vous entendez gratter derrière une cloison qui donne sur un logement inoccupé, prévenez le gestionnaire par écrit et demandez que l’on puisse y entrer.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris aux Mureaux (78130) : du premier trou repéré au mur refermé',
    etapes: [
      { t: 'On localise à distance', x: 'Une photo des traces envoyée sur WhatsApp, ou un appel au **07 68 07 72 19**, et nous savons déjà s’il s’agit d’une souris et dans quelle pièce chercher. L’appartement se traite **dès 120 € TTC**. Maison, péniche, commerce ou immeuble : le devis est gratuit et tient compte du lieu ([nos tarifs](/tarifs/deratisation)).' },
      { t: 'On suit la paroi', x: 'Le technicien part de la trace la plus fraîche et avance le long du mur, meuble après meuble, jusqu’au point où elle s’arrête. Là se trouve l’accès, ou le nid. Chaque ouverture est notée, même celles qui paraissent trop petites.' },
      { t: 'On capture au bon endroit', x: 'Pièges mécaniques ou connectés posés par paires contre la cloison, à trois mètres d’intervalle au plus, plaques engluées dans les vides étroits, appât professionnel enfermé dans un **poste à clé** si la population le justifie. Pour un foyer qui refuse tout raticide, il existe le [piège multicapture Ekomille](/services/deratisation-ecologique).' },
      { t: 'On referme et on vérifie', x: 'Une fois les prises terminées, les brèches relevées sont comblées en matériaux durs. Un contrôle permet de s’assurer que plus rien ne passe ; un second passage a lieu si besoin. Vous recevez une attestation, utile au bailleur ou au syndic, et la **garantie d’un an** débute.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris aux Mureaux (78130) : cinq situations types, du dernier étage au pont du bateau',
    cas: [
      { t: 'Situation type : quatre pièces, trois enfants et des miettes partout', x: 'Personne ne peut demander à une famille de vivre sans goûter. Nous concentrons donc l’effort sur les murs : trou sous l’évier, passage du chauffage, seuil du balcon. Les pièges vont derrière les socles, là où une petite main ne passe pas, et la réserve de biscuits migre dans une boîte métallique le temps du **traitement**.' },
      { t: 'Situation type : le pavillon au garage plein', x: 'Dix ans d’affaires contre le mur du fond, et les crottes derrière. Nous demandons de libérer une bande de cinquante centimètres au pied des parois, pas de tout vider. Pièges le long de cette bande, joint de porte changé, grille fixée sur la ventilation : la cuisine attenante retrouve le calme en même temps.' },
      { t: 'Situation type : la cuisine refaite à neuf', x: 'Les meubles sont impeccables, et pourtant quelque chose gratte. En déposant un socle, on découvre l’ancien trou d’évacuation, jamais comblé par le poseur. Une plaque engluée à la sortie confirme le trajet, puis le mortier règle la question que le mobilier cachait.' },
      { t: 'Situation type : la péniche habitée', x: 'À bord, le vide sous le plancher court d’un bout à l’autre. Nous repérons les points où gaines et amarres mettent le bateau en contact avec la berge, nous plaçons des pièges près de la cambuse et nous fermons les traversées de cloison, en laissant libres les aérations utiles.' },
      { t: 'Situation type : la réserve d’une épicerie de quartier', x: 'Sacs de riz et de semoule posés à même le sol, livraisons par l’arrière, porte tenue ouverte : la souris n’a qu’à entrer. Nous plaçons des postes fermés le long des murs, demandons des étagères à distance de la cloison et remettons une attestation à présenter lors d’un contrôle d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Souris aux Mureaux : locataire, propriétaire ou syndic, à qui revient la dépense ?',
    paras: [
      'Aux Mureaux, **57,6 %** des ménages sont locataires et **4 648** d’entre eux occupent un logement HLM (Insee, 2023). La loi du 6 juillet 1989, dans son article 6, demande au bailleur de remettre un logement exempt de toute infestation d’espèces nuisibles, et service-public.fr fait de l’absence d’animaux nuisibles un critère de décence. Le bon réflexe est donc d’écrire au bailleur, privé ou social, avec la date des premières traces et deux ou trois photos.',
      'Les **40,7 %** de ménages propriétaires décident et règlent eux-mêmes pour l’intérieur de leur logement. En copropriété, la cave commune, le hall ou le local à déchets dépendent du syndic. Service-public.fr classe la dératisation des parties communes dans les charges que le bailleur peut récupérer auprès du locataire : elle peut donc apparaître sur votre décompte annuel, ce qui n’a rien d’anormal.',
      'Et si personne ne répond ? Conservez les courriers, relancez par lettre recommandée, puis tournez-vous vers l’**ADIL** ou un conciliateur de justice, dont l’aide est gratuite. Notre [article sur la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie) donne des repères selon la situation. L’attestation que nous remettons décrit le lieu traité et sa date : elle vaut mieux qu’un long échange de messages.',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement contre les souris aux Mureaux ?', a: 'Pour un appartement, le traitement est proposé **dès 120 € TTC**. Un pavillon, une péniche, un commerce ou une cage d’escalier demandent un devis, gratuit, parce que la surface et le nombre d’ouvertures à fermer varient trop d’un lieu à l’autre. Quelques photos suffisent en général à le préparer ([voir les tarifs](/tarifs/deratisation)).' },
    { q: 'Je vis au huitième étage près de la gare : la souris a-t-elle pris l’ascenseur ?', a: 'Pas besoin : elle grimpe dans la gaine technique, en s’aidant des tuyaux, des câbles et des parois rugueuses. Le plus utile est de savoir si les logements du dessus et du dessous ont vu des traces. Dites-le-nous au téléphone, cela oriente la recherche vers votre cuisine ou vers la colonne entière.' },
    { q: 'Mon immeuble vient d’être réhabilité : comment une souris a-t-elle pu entrer ?', a: 'Des travaux ferment certains passages et peuvent en créer d’autres. Isolation par l’extérieur, nouvelles évacuations, coffrages : il suffit qu’une traversée ne soit pas scellée. Signalez-le au gestionnaire en précisant l’endroit, et demandez-nous un contrôle derrière les parements posés pendant le chantier.' },
    { q: 'Le ru d’Orgeval remis à l’air libre peut-il amener des souris chez moi ?', a: 'Non, pas par son eau : la souris n’a pas besoin de boire. Les abords plantés offrent un abri à toutes sortes de petits animaux, mais votre logement ne risque quelque chose que s’il est percé. Gardez les seuils et les grilles en bon état, et ne laissez pas de nourriture sur les bancs.' },
    { q: 'Après une montée de la Seine, que faut-il contrôler dans une maison riveraine ?', a: 'Les bas de cloison d’abord. L’humidité décolle les plinthes, gonfle les portes et délite le mortier autour des tuyaux. Laissez sécher, puis passez la lampe partout où un jour est apparu. Si des trous de grande taille se voient dans le terrain humide, songez plutôt au rat et consultez [notre page dératisation](/deratisation/les-mureaux).' },
    { q: 'Traitez-vous les bateaux-logements amarrés aux Mureaux ?', a: 'Oui, le traitement des péniches habitées fait partie de nos prestations. Prévenez-nous simplement de la longueur du bateau, des accès au vide sous plancher et de la présence d’animaux à bord. Pièges, plaques et dispositifs fermés sont choisis en fonction de la place, et le prix fait l’objet d’un devis gratuit.' },
    { q: 'Nous sommes cinq à la maison : faut-il éloigner les enfants pendant le traitement ?', a: 'Non, la vie continue dans le logement. Les pièges sont glissés derrière les plinthes ou dans des boîtiers, et l’appât éventuel reste enfermé à clé. Montrez aux plus grands où se trouvent les dispositifs, demandez-leur de ne pas y toucher, et signalez-nous un enfant qui marche à quatre pattes.' },
    { q: 'Ma cave est pleine depuis quinze ans : dois-je tout vider avant votre venue ?', a: 'Inutile de tout sortir. Libérez le pied des murs sur cinquante centimètres et l’accès à la porte. Ouvrez ensuite un carton de tissu et un carton de papier : si leur contenu est en lambeaux, laissez-les en place et prenez une photo. Ils peuvent contenir le nid.' },
    { q: 'Le logement voisin est vide et j’entends gratter : qui peut y entrer ?', a: 'Seul le propriétaire ou son gestionnaire peut l’ouvrir. Écrivez-leur, date et heure des bruits à l’appui, et proposez un créneau commun. En attendant, un traitement reste possible de votre côté de la cloison : nous pouvons y placer des pièges et boucher les passages qui y débouchent, ce qui protège déjà votre cuisine.' },
    { q: 'Ma maison donne sur des champs, est-ce une souris ou un mulot ?', a: 'Les deux peuvent entrer dans un garage, et dans la pénombre la confusion est facile. Envoyez-nous l’image, même floue : la silhouette, l’endroit et les crottes nous aident à trancher. Le traitement en dépend, car on ne protège pas de la même façon un abri au bord d’un champ et une cuisine.' },
    { q: 'Je tiens un petit commerce alimentaire : que m’impose la réglementation ?', a: 'Le règlement (CE) 852/2004 demande aux exploitants du secteur alimentaire des procédures adaptées contre les nuisibles. En clair, vous devez montrer que vous prévenez le problème et que vous réagissez. Une attestation d’intervention datée fait partie des pièces à garder au magasin.' },
    { q: 'La souris a rongé un câble derrière le téléviseur : est-ce grave ?', a: 'Cela peut l’être. L’université de Californie rappelle que des fils électriques rongés peuvent provoquer un incendie. Débranchez l’appareil, coupez le circuit au tableau si la gaine murale est touchée et faites vérifier l’installation par un électricien. Nous nous occupons de l’animal et du trou.' },
    { q: 'J’ai mis de la paille de fer dans le trou, cela suffit-il ?', a: 'Pour quelques jours, oui. Ensuite elle rouille, s’effrite et laisse des traces brunes, surtout près d’une arrivée d’eau. Préférez la fibre d’inox ou le treillis de cuivre, bloqués par du mortier. Et ne fermez rien tant que des souris circulent encore de votre côté.' },
    { q: 'Où installer mes pièges avant votre arrivée ?', a: 'Contre un mur, la partie appâtée tournée vers la plinthe, à l’endroit exact où vous voyez des crottes. Deux pièges proches valent mieux que six dispersés. Les erreurs classiques et les bons emplacements sont expliqués dans [où poser un piège à souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'Comment laver le cellier sans prendre de risque pour ma santé ?', a: 'Aérez une demi-heure, enfilez des gants, imbibez les crottes d’un mélange d’une part de Javel pour neuf parts d’eau et attendez cinq minutes. Ramassez au papier, fermez le sac, lavez-vous les mains. Les autorités sanitaires américaines demandent de ne jamais balayer ni aspirer à sec.' },
    { q: 'Une souris vit combien de temps si on ne fait rien ?', a: 'À l’abri d’un logement, deux à trois ans, contre moins d’un an dehors (Wikipédia). Surtout, elle ne reste pas seule : l’université de Californie parle de cinq à dix portées par an. Attendre qu’elle disparaisse d’elle-même revient à lui laisser le temps de fonder une colonie.' },
    { q: 'Puis-je capturer la souris et la relâcher de l’autre côté du pont ?', a: 'C’est une fausse bonne idée. Une souris lâchée jusqu’à environ 800 mètres peut retrouver son chemin, selon l’université de Californie, et vous la déposez peut-être chez quelqu’un d’autre. Tant que le trou reste ouvert, une autre peut d’ailleurs prendre sa place.' },
    { q: 'Quelle durée de traitement prévoir pour se débarrasser des souris dans un grand appartement ?', a: 'Un piège bien placé peut fonctionner dès la première nuit ; un appât demande plusieurs jours. La suite dépend du nombre d’animaux et de l’accès aux gaines. Après la visite, le technicien vous dit franchement s’il s’attend à une affaire courte ou à un travail d’immeuble.' },
    { q: 'Autour des Mureaux, dans quelles communes traitez-vous les souris ?', a: 'Dans toutes les communes qui touchent la ville : Flins-sur-Seine à l’ouest, Bouafle et Ecquevilly au sud, Chapet et Verneuil-sur-Seine à l’est, mais aussi Meulan-en-Yvelines, Mézy-sur-Seine et Vaux-sur-Seine en face. Toutes sont couvertes par notre page [souris dans les Yvelines](/souris/yvelines).' },
    { q: 'La garantie joue-t-elle si une souris réapparaît dans une autre pièce ?', a: 'La garantie d’un an porte sur les pièces et les accès compris dans le traitement, listés au devis. Si le grattement reprend ailleurs dans le logement, appelez quand même : il peut s’agir du même trajet, prolongé derrière une cloison. Nous regardons d’abord si une ouverture nouvelle est apparue.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_MUR,
    WIKI_VILLE,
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
      titre: 'Souris aux Mureaux (78130) : sept réponses courtes pour décider vite',
      points: [
        '**Quel prix ?** Dès 120 € TTC en appartement, devis gratuit pour tout le reste ([tarifs](/tarifs/deratisation)).',
        '**Quelle ouverture ?** 6 mm environ, le vide laissé autour d’un tuyau mal scellé.',
        '**Où regarder d’abord ?** Sous l’évier, derrière le four, au bas de la porte de garage.',
        '**Quelle preuve ?** Des crottes de 3 à 6 mm, alignées contre une paroi.',
        '**Qui prévenir en location ?** Le bailleur, par écrit et avec des photos datées.',
        '**Quel traitement ?** Pièges, plaques ou postes à clé, puis accès rebouchés en matériau dur.',
        '**Et après ?** Une attestation et un an de garantie.',
      ],
    },
    barometre: 'Les données sur la ville proviennent de l’Insee et de Wikipédia, celles sur l’animal des universités de Californie et du Nebraska, des CDC américains et de Santé publique France. L’Insee compte des logements, jamais des rongeurs. La méthode appliquée dans toute la région est décrite sur [notre page souris](/services/souris).',
    interventionNote: 'Un exemple réel, avec ses photos : [une souris capturée sur plaque engluée à Paris 11e](/blog/souris-plaque-engluee-paris-11). Et si le bruit vient de l’intérieur d’une cloison, lisez [que faire de souris dans les murs](/blog/souris-dans-les-murs-cloisons).',
    methodes: {
      titre: 'Contre les souris aux Mureaux, un matériel choisi selon l’épaisseur du mur',
      intro: 'Une cloison creuse, une dalle de béton et un plancher de bateau n’offrent ni la même place ni les mêmes trajets. Nous partons de la paroi pour décider du traitement, et non l’inverse.',
      items: [
        { t: 'Cloison creuse : la plaque engluée à la sortie', x: 'Posée à plat devant le trou de plinthe, elle intercepte la souris quand elle quitte le doublage. On la place à l’abri de la poussière, des enfants et des animaux.' },
        { t: 'Mur plein : le piège mécanique en double', x: 'Le long d’un béton ou d’un parpaing, l’animal n’a qu’un trajet possible. Deux pièges rapprochés l’attendent dans les deux sens de circulation.' },
        { t: 'Vide inaccessible : le piège connecté', x: 'Dans une trappe, un faux plafond ou une péniche dont les occupants s’absentent, il signale la prise sans qu’il faille ouvrir chaque jour.' },
        { t: 'Sous-sol d’immeuble : le poste fermé à clé', x: 'Il protège l’appât destiné aux professionnels et empêche tout contact avec un enfant ou un chien. Son action prend plusieurs jours.' },
        { t: 'Jardin et abri : la capture sans raticide', x: 'L’[Ekomille](/services/deratisation-ecologique) enchaîne plusieurs prises sans poison, une option intéressante près d’un potager.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre dératiseur aux Mureaux plutôt que d’empiler les pièges ?',
      items: [
        { t: 'Il cherche le trou, pas seulement la souris', x: 'Capturer sans fermer oblige à recommencer. Le rebouchage fait partie du traitement, au même titre que les pièges.' },
        { t: 'Il connaît la hauteur et la largeur', x: 'Gaine d’immeuble ou façade de pavillon : la visite n’emprunte pas le même chemin, et le matériel suit.' },
        { t: 'Il est titulaire du Certibiocide', x: 'Ce certificat encadre l’emploi des produits biocides réservés aux professionnels.' },
        { t: 'Il annonce son prix avant de partir', x: 'Le devis est gratuit, sur photos ou par téléphone, et détaille ce qui sera fait.' },
        { t: 'Il laisse un document utilisable', x: 'L’attestation sert auprès d’un bailleur, d’un syndic ou lors d’un contrôle d’hygiène.' },
        { t: 'Il sait rester discret', x: 'Sur demande, le véhicule est banalisé : vos voisins de palier n’ont pas à connaître le motif de la visite.' },
      ],
    },
    attente: {
      titre: 'Souris aperçue aux Mureaux : comment tenir jusqu’au rendez-vous',
      faire: [
        'Regrouper **pain, céréales et gâteaux** dans des boîtes rigides, y compris ceux des chambres.',
        'Marquer d’un **ruban adhésif** chaque endroit où vous trouvez des crottes.',
        'Descendre les **poubelles** le soir plutôt que le matin.',
        'Demander aux **voisins de palier** s’ils entendent ou voient quelque chose.',
        'Écrire au **bailleur ou au syndic** sans attendre notre venue.',
      ],
      eviter: [
        'Reboucher le trou **tout de suite** : la souris chercherait une autre sortie chez vous.',
        'Poser du **raticide en vrac** derrière un meuble, à portée d’un enfant.',
        'Passer l’**aspirateur** sur des crottes sèches.',
        'Laisser la **gamelle du chien** pleine toute la nuit.',
        'Compter sur un **boîtier à ultrasons** pour régler le problème.',
      ],
      note: 'Les ultrasons ont une utilité très limitée d’après l’université de Californie ; notre article [sur les appareils anti-rongeurs](/blog/ultrasons-anti-rongeurs-efficaces) explique pourquoi.',
    },
    tarifsIntro: 'Aux Mureaux, un appartement est traité dès 120 € TTC. Pour les 4 121 maisons que compte la ville comme pour les péniches et les locaux professionnels, le devis gratuit tient compte de la surface, des annexes et du nombre d’ouvertures à reboucher.',
    garantie: {
      titre: 'Un mur refermé, un an de garantie : ce que cela signifie aux Mureaux',
      paras: [
        'Pendant douze mois, si une souris reparaît dans les pièces traitées, vous nous rappelez et nous reprenons la recherche là où elle s’était arrêtée. L’attestation et la liste des ouvertures fermées servent de point de départ : on vérifie si un rebouchage a lâché ou si un nouveau trou a été percé.',
        'Un conseil simple : prévenez l’artisan qui installe votre prochaine chaudière ou votre box. Demandez-lui de sceller sa traversée au mortier avant de partir. C’est cette petite exigence, davantage que la chance, qui protège un logement sur la durée.',
      ],
    },
    pros: {
      titre: 'Restaurants, bureaux, foyers et ateliers des Mureaux : tenir la souris hors des locaux',
      intro: 'Ville industrielle, desservie par l’A13, le train et un port de marchandises, Les Mureaux voit entrer chaque jour des palettes et des cartons. Un local professionnel se protège à ses points de livraison autant qu’à ses murs.',
      items: [
        { t: 'Restauration et métiers de bouche', x: 'Réserve sèche, plonge et local à déchets sont examinés hors du service. Les postes restent fermés, l’attestation rejoint votre dossier d’hygiène.' },
        { t: 'Bureaux et ateliers', x: 'Coin repas, faux plancher, local informatique : nous suivons les câbles, car c’est la route que la souris prend dans un bâtiment d’activité.' },
        { t: 'Hôtels et foyers', x: 'L’Insee recense un hôtel de 41 chambres dans la commune. Pour un hébergement, nous intervenons avec discrétion, chambre par chambre, lingerie comprise.' },
        { t: 'Syndics et bailleurs', x: 'Le traitement d’une cage d’escalier se pense d’un bloc : gaines, caves si elles existent, local à poubelles et logements où des traces sont signalées.' },
      ],
    },
    prevention: {
      titre: 'Entretenir ses remparts : cinq habitudes contre le retour des souris aux Mureaux',
      items: [
        { t: 'Une tournée au crayon par an', x: 'Plinthes, seuils, tuyaux : partout où la mine disparaît, un peu de mortier s’impose.' },
        { t: 'Des caves que l’on peut balayer du regard', x: 'Remplacez les cartons par des bacs à couvercle et laissez un espace entre les bacs et le mur.' },
        { t: 'Un garage qui ferme jusqu’au sol', x: 'Accroupissez-vous porte close, lumière éteinte : si le jour passe dans un coin, une souris y passera aussi.' },
        { t: 'Des repas qui restent à table', x: 'Avec plusieurs enfants, limiter le nombre de pièces où l’on grignote réduit les tentations pour la souris.' },
        { t: 'Un signalement dès la première trace', x: 'Prévenir gardien, bailleur ou syndic tôt évite que toute la cage d’escalier soit concernée.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris aux Mureaux (78130) : trois situations qui justifient un appel immédiat',
      paras: [
        'L’urgence se reconnaît à ses conséquences. Un câble dénudé avec une odeur de chaud, une souris dans la chambre d’un tout-petit, une cuisine professionnelle avant l’ouverture : dans ces cas, n’attendez pas d’avoir trouvé le trou. Coupez l’électricité du circuit touché, isolez la pièce avec une serviette sous la porte et téléphonez.',
        'Le **07 68 07 72 19** répond aussi le soir et le week-end, tout comme WhatsApp. En cas d’**urgence**, indiquez l’étage ou le type de maison, l’accès au sous-sol et les animaux présents. L’**exterminateur** viendra ainsi avec les pièges adaptés à vos murs. Le délai dépend de l’heure et de la route, nous vous le disons sans détour au téléphone.',
      ],
    },
    mairieNote: 'Un dépôt d’ordures sur la voie publique ou un terrain abandonné attire des rongeurs près de chez vous ? Signalez-le à la mairie des Mureaux, avec une photo et l’adresse. À l’intérieur d’un bâtiment privé, c’est en revanche au propriétaire, au bailleur ou au syndic d’organiser l’élimination.',
  },
}
export default fiche
