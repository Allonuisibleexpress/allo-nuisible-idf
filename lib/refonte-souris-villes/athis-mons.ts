import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Athis-Mons, refonte du 23/12/2026. Fil de la page : une ville en pente (quai à 35 m, Grande Rue à 81 m), donc des
// maisons à deux niveaux d’entrée. Faits : infos.py (Insee 91027), Insee RP 2023, dossier derat-blocs (article Wikipédia).
// Limitrophes avec page souris : Villeneuve-le-Roi, Ablon-sur-Seine, Savigny-sur-Orge, Vigneux-sur-Seine (autre rive, sans pont).
// Écartés : projets immobiliers et bailleur nommé, projet de pont, prolongement du tramway (dates), surface de 8,56 km² (geo.api : 8,61).
const GEO = geo('91027', 'Athis-Mons')
const WIKI_VILLE = wiki('Athis-Mons', 'relief, coteau, Seine et Orge, quartiers, ancienne nationale 7, RER C et tramway, climat, communes limitrophes')
const INSEE_ATH = { label: 'Insee, dossier complet, Athis-Mons (91027) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91027' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Entre le quai de Seine et la Grande Rue, Athis-Mons grimpe de plus de quarante mètres en quatre cents mètres. Dans une ville pareille, une maison peut avoir sa cuisine au rez-de-chaussée côté rue et au premier étage côté jardin. La souris, elle, a toutes ses chances par la porte du bas. Nous trouvons à quel niveau elle entre, nous la capturons là où elle circule, puis nous fermons derrière elle.',
  societe: {
    titre: 'Société de dératisation à Athis-Mons (91200) : dans une ville en pente, chercher la souris au bon étage',
    paras: [
      'Athis-Mons compte **36 613 habitants** sur **8,61 km²** (Insee). Son relief est sa signature : environ **35 mètres** d’altitude sur le quai de Seine, **81 mètres** à la Grande Rue, et jusqu’à **92 mètres** à l’extrémité ouest du plateau, d’après Wikipédia. Entre les deux, un coteau où l’on a bâti des murs de soutènement, des escaliers et des sous-sols ouverts d’un seul côté. Pour comprendre une présence de souris ici, il faut d’abord savoir où se trouve le vrai pied du bâtiment.',
      'Une grille posée à hauteur d’yeux côté rue peut se trouver au ras de la terre côté jardin. L’occupant surveille sa porte d’entrée, l’animal passe par la buanderie. Il lui suffit d’une ouverture d’environ **6 mm**, rappelle l’université de Californie. Notre **société de dératisation** commence donc par faire le tour du bâtiment, niveau par niveau, et ne pose le premier piège qu’après. Le traitement y gagne en précision : moins de matériel, mieux placé.',
      'Nos techniciens possèdent le **Certibiocide** et partent de Saint-Maurice, dans le Val-de-Marne, tous les jours de la semaine, soirées comprises. Vous avez vu un rongeur massif près de l’eau ou un terrier dans un talus ? La page [dératisation à Athis-Mons](/deratisation/athis-mons) traite du rat. Pour les insectes qui détalent quand la cuisine s’allume, consultez [cafards à Athis-Mons](/cafards/athis-mons) ; pour des boutons sur les chevilles, [puces à Athis-Mons](/puces/athis-mons).',
    ],
  },
  chiffres: [
    { valeur: '68,4 %', texte: 'des logements d’Athis-Mons sont des appartements (Insee, 2023). Ce taux ne dit rien du nombre de souris, mais il oriente la visite : dans un immeuble, on lit d’abord les gaines et le sous-sol, puis les cuisines.', source: INSEE_ATH },
    { valeur: '23,5 %', texte: 'des résidences principales datent de 2006 à 2020 (Insee, 2023). Neuf ne veut pas dire fermé : un fourreau de câble laissé sans joint suffit à une souris, quel que soit l’âge du mur.', source: INSEE_ATH },
    { valeur: '25 cm', texte: 'la hauteur qu’une souris atteint d’un bond, selon l’université du Nebraska. Une marche d’escalier ne l’arrête donc pas, et une étagère basse non plus.', source: NEBRASKA_G1105 },
    { valeur: '3 mètres', texte: 'l’écart maximal conseillé entre deux pièges par l’université de Californie. Sur une maison à trois niveaux, cela oblige à choisir le bon étage plutôt qu’à en semer partout.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Athis-Mons : du quai de Seine au plateau, cinq altitudes et cinq façons d’entrer',
    intro: 'La ville est née de deux villages, Athis-sur-Orge et Mons-sur-Orge, réunis en **1817** (Wikipédia). Le chemin de fer, la nationale 7 et l’aéroport l’ont ensuite étirée vers le haut. Nous la remontons ici comme le ferait un marcheur, du point le plus bas au point le plus haut, en regardant à chaque palier ce qui peut servir de porte.',
    zones: [
      {
        nom: 'Le Val d’Athis, au ras de l’Orge',
        texte: 'Au sud, le **Val d’Athis** s’étend en bordure de Seine et d’Orge, à côté des voies de la gare de triage et de la gare du RER C. C’est le palier le plus bas : le terrain y est plat, et dans une cave humide on laisse facilement une aération ouverte. La rivière inquiète, à tort pour la souris, qui trouve assez d’eau dans ce qu’elle mange. Nous contrôlons plutôt les grilles de ventilation basses, la porte du local à vélos et les gaines qui montent du sous-sol. Des trous larges dans la berge font penser au rat, et changent le traitement.',
        photo: photoVille('athis-mons', 'orge-2015.jpg', 'L’Orge en fin d’hiver à Athis-Mons, arbres sans feuilles et immeubles à l’arrière-plan', 'L’**Orge** en hiver, des immeubles au-dessus de la rive : l’eau attire le regard, mais pour une souris le sujet se joue au pied des bâtiments, grille après grille.', 'Akiry', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Athis-mons_-_mars_2015_-_rivi%C3%A8re_orge.jpg'),
      },
      {
        nom: 'Le vieil Athis et la rue de la Montagne-d’Athis',
        texte: 'Une rue nommée **Montagne-d’Athis**, des marches pavées, un haut mur de moellons coiffé de petites tuiles, un immeuble moderne juste en face : tout le coteau tient dans ce décor. Dans un bâti serré contre la pente, une cave peut donner de plain-pied sur l’extérieur, un mur mitoyen peut retenir la terre du voisin. Nous cherchons alors les joints vidés à la base des murs, les barbacanes (ces petits trous qui évacuent l’eau) et les seuils usés. Un accès utile à l’écoulement se protège par une grille fine, il ne se bouche pas au mortier.',
        photo: photoVille('athis-mons', 'sente-mur-moellons.jpg', 'Vieux mur de moellons couvert d’un petit toit de tuiles plates le long d’une ruelle pavée en escalier à Athis-Mons', 'Rue de la **Montagne-d’Athis**, l’herbe pousse au pied des moellons : c’est à cette hauteur, entre le sol et la première rangée de pierres, qu’un technicien pose sa lampe.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Montagne_Athis_-_Athis-Mons_(FR91)_-_2024-04-14_-_3.jpg'),
      },
      {
        nom: 'Mons et la Plaine basse, côté Ablon',
        texte: 'Au nord-est, **Mons** garde son lavoir couvert et une tour ronde en moellons percée de fentes ; la Plaine basse descend ensuite jusqu’au fleuve. Le terrain passe du quai aux hauteurs en quelques rues. Quand un garage est creusé dans une telle pente, c’est la première pièce à soupçonner : adossé à la terre, tiède, encombré, relié à la maison par un escalier. Une porte intérieure bien ajustée coupe déjà la route entre le bas et la cuisine.',
        photo: photoVille('athis-mons', 'tour-moellons-mons.jpg', 'Tour ronde en moellons percée de fentes et de petits trous à Mons, quartier d’Athis-Mons, sous un arbre', 'La **tour de Mons** et ses fentes étroites : à l’échelle d’une souris, une fissure de quelques millimètres vaut un portail grand ouvert.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tour_Rue_Montagne_Mons_-_Athis-Mons_(FR91)_-_2024-04-14_-_1.jpg'),
      },
      {
        nom: 'Plateau et Pyramide, de part et d’autre de l’ancienne nationale 7',
        texte: 'Une fois sur le plateau, le relief disparaît et une ligne droite prend le relais : l’**avenue François-Mitterrand**, l’ancienne nationale 7, longue de **2,4 km**, que rejoint le tramway T7. Le long d’un tel axe, un commerce peut occuper le rez-de-chaussée et des logements les étages : la nourriture se trouve en bas, la chaleur monte par les gaines. Quand une souris apparaît au deuxième, nous demandons donc ce qu’il y a dessous. Dans les rues pavillonnaires, la vérification porte sur les seuils, les vides sanitaires et les coffrets de compteurs.',
        photo: photoVille('athis-mons', 'nd-voie.jpg', 'L’église Notre-Dame-de-la-Voie d’Athis-Mons au bout d’une avenue bordée d’arbres', 'L’église **Notre-Dame-de-la-Voie** entre deux rangées d’arbres : dans une rue plate, l’entrée d’une souris est à chercher au niveau du trottoir, porte de garage comprise.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre_Dame_Voie_-_Athis-Mons_%28FR91%29_-_2024-04-14_-_1.jpg'),
      },
      {
        nom: 'Ozonville et le Noyer-Renard, tout en haut',
        texte: '**Ozonville**, au nord-ouest, et le **Noyer-Renard**, à l’extrême ouest, comptent chacun un grand ensemble, avec des pavillons dans les environs. Dans un immeuble collectif, l’altitude qui compte est celle de la cage d’escalier : la souris suit les colonnes techniques et sort à l’étage où un percement n’a pas été repris. Un logement impeccable peut ainsi recevoir une visiteuse venue d’ailleurs. Notre traitement prend alors la forme d’une colonne entière, avec l’accord du bailleur ou du syndic, plutôt que d’une cuisine isolée.',
        photo: photoVille('athis-mons', 'vue-aerienne.jpg', 'Vue aérienne du plateau d’Athis-Mons et de la vallée de la Seine', 'Le **plateau vu du ciel**, la Seine en contrebas : grands bâtiments, pavillons et prairies se succèdent, et chaque type de construction a son point faible.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Athis-Mons_-_Vue_aerienne_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Athis-Mons : quatre indices, relevés de la cave au dernier étage',
    intro: 'Avant de parler matériel, il faut une certitude sur l’animal et une idée de son étage. Ces quatre indices se cherchent avec une lampe de poche, en commençant par le niveau le plus bas. Notez à chaque fois l’endroit exact : une trace au sous-sol et une autre à la cuisine dessinent déjà un trajet.',
    items: [
      {
        nom: 'La silhouette, aperçue sur une marche',
        texte: 'Un adulte pèse entre **11 et 30 g** (Wikipédia) et mesure **13 à 18 cm** en comptant la queue, qui en représente **7,5 à 10** (université de Californie). Oreilles larges, museau en pointe, pattes fines. Dans un escalier de cave, la confusion possible est celle d’un jeune rat, plus épais, à la tête et aux pattes lourdes. Le doute se lève avec notre comparatif [rat ou souris](/blog/rat-ou-souris-comment-reconnaitre), ou plus simplement avec votre photo, même floue.',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** vue d’en haut : l’angle sous lequel on la découvre depuis la première marche d’un sous-sol d’Athis-Mons.' },
      },
      {
        nom: 'Les crottes, à compter étage par étage',
        texte: 'Une souris laisse **50 à 75 crottes** par jour, longues de **3 à 6 mm** (université du Nebraska). C’est l’indice le plus parlant dans une maison à plusieurs niveaux : l’étage qui en porte le plus est celui où elle passe son temps. Photographiez, puis nettoyez sans soulever de poussière. Des maladies sont en cause, dont la **salmonellose** (université de Californie) et la **leptospirose**, dont la souris est l’un des réservoirs (Santé publique France). Repères de taille : [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de pièces de monnaie : posez une pièce à côté des vôtres avant de nous envoyer l’image, l’échelle évite un aller-retour de questions.' },
      },
      {
        nom: 'Le bas d’un placard, contre la cloison',
        texte: 'Videz le meuble sous l’évier et regardez l’angle du fond. Miettes de carton, grains noirs, **odeur musquée** : la souris arrive par là, le long d’un tuyau. Le nid peut se trouver dans la cloison ou juste dessous, au plafond du sous-sol, fait de papier, d’isolant ou de tissu déchiqueté. Dans un immeuble, ce même angle correspond en principe à la colonne d’eau, ce qui oriente la recherche vers les voisins du dessus et du dessous.',
        photo: { ...PH_PLACARD, legende: 'Le **fond d’un placard** taché de crottes au pied de la cloison : dans un appartement, ce coin mérite un regard avant chaque sac de courses rangé.' },
      },
      {
        nom: 'Le jour sous une porte ou entre deux pierres',
        texte: 'Éteignez la lumière au sous-sol en plein jour : tout filet de clarté est une piste. Au-dessus de **6 mm**, l’université du Nebraska recommande de fermer avec du **mortier**, du **treillis de cuivre**, de la **fibre d’inox** ou un **grillage** fin. Dans un mur du coteau, il faut traiter le joint creusé et non la pierre. Pour ne rien oublier, parcourez notre liste des [accès utilisés par les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **jeune souris tapie derrière une pierre** : au bas d’un mur de moellons du coteau, ce type d’intervalle passe pour un simple défaut d’alignement.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une souris s’installe à Athis-Mons : pente, travaux, trains et froid',
    paras: [
      'Une maison de coteau possède une particularité que l’on oublie vite : elle a **deux rez-de-chaussée**. Celui de la rue est entretenu, repeint, éclairé. Celui d’en bas reçoit la chaudière, la tondeuse, les conserves et une porte que l’on ferme d’un coup de pied. La souris domestique ne s’éloigne guère de son nid, moins de **9 mètres** en règle générale (université de Californie). Un niveau bas mal surveillé lui offre tout dans ce rayon, sans qu’elle ait besoin de se montrer en haut.',
      'Le bâti de la ville a deux âges marqués. **35,3 %** des résidences principales ont été achevées de 1946 à 1970 et **23,5 %** entre 2006 et 2020 (Insee, 2023). Dans les premières, les gaines ont été rouvertes à chaque changement de chaudière ou de tableau électrique. Dans les secondes, tout est récent, mais un placard technique cache facilement un percement oublié. Le traitement ne diffère pas par les pièges, il diffère par les endroits où l’on démonte une plinthe.',
      'Voies ferrées, gare de triage, piste d’aéroport : Athis-Mons vit avec de grandes emprises où personne n’habite. Faut-il y voir une réserve de souris ? Rien ne nous autorise à l’affirmer, et aucune étude ne le mesure ici. Ce que nous vérifions est plus terre à terre : la clôture au fond du jardin, l’abri adossé, le tas de planches contre le mur, puis la distance qui sépare ce tas de la première grille d’aération.',
      'Le climat fait le reste. L’article de la commune parle, d’après Météo-France, d’un **hiver froid** et de pluies peu abondantes. Une souris vit moins d’un an dehors, contre deux ou trois ans à l’abri (Wikipédia). Quand les températures baissent, un sous-sol tiède vaut mieux qu’un talus. Si les premières crottes apparaissent en novembre au niveau du garage, il est encore temps de lui barrer l’escalier.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Athis-Mons (91200) : quatre temps, du niveau le plus bas au plus haut',
    etapes: [
      { t: 'Situer : vos photos et votre plan', x: 'Envoyez par WhatsApp les traces trouvées, puis une vue de la façade côté rue et une autre côté jardin. Au **07 68 07 72 19**, nous demandons combien de niveaux compte la maison et lequel touche la terre. Le tarif part de **120 € TTC** en appartement ; une maison ou un commerce reçoit un devis gratuit ([ce que couvrent nos tarifs](/tarifs/deratisation)).' },
      { t: 'Inspecter : de la terre vers le toit', x: 'Le technicien commence par le sol le plus bas : seuils, soupiraux, arrivées d’eau et d’électricité, vide sanitaire. Il suit ensuite les gaines jusqu’à la cuisine, puis aux combles si des bruits y sont signalés. À la fin, il sait dire par où l’animal entre et à quel étage il se nourrit.' },
      { t: 'Capturer : aux passages obligés', x: 'Pièges mécaniques ou connectés par paires, plaques engluées contre les murs, au pied de l’escalier, derrière les meubles bas. Si l’infestation justifie un raticide, il reste dans un **poste fermé à clé**, posé par un professionnel. Une solution sans raticide est possible avec le [piège multicapture Ekomille](/services/deratisation-ecologique).' },
      { t: 'Fermer : après les captures, pas avant', x: 'Boucher trop tôt enferme l’animal dans la cloison. Nous attendons donc que les prises cessent, puis nous obturons les passages repérés, avec un matériau que les incisives n’entament pas. Un second passage a lieu si besoin, selon ce que prévoit le devis. Vous recevez l’attestation et une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Athis-Mons (91200) : cinq cas types, du sous-sol au quatrième étage',
    cas: [
      { t: 'La maison à deux niveaux d’entrée', x: 'Situation type du coteau : des crottes dans la buanderie côté jardin, rien au salon côté rue. Nous limitons les pièges au niveau bas et à l’escalier, nous fermons le tour du tuyau d’évacuation, puis nous posons un seuil métallique sous la porte du jardin. L’étage de vie n’est équipé que si une trace y est trouvée.' },
      { t: 'L’appartement récent, propre et pourtant visité', x: 'Un immeuble de moins de vingt ans, des crottes derrière le lave-vaisselle. L’inspection porte sur la traversée des tuyaux dans la dalle et sur le placard technique du palier. Le logement est traité, et le syndic reçoit de votre part une photo du percement commun à reprendre.' },
      { t: 'La cage d’escalier d’un grand ensemble', x: 'Trois étages signalent la même semaine des emballages percés. Traiter chez une seule famille déplacerait le problème. Avec le bailleur, nous établissons la liste des logements superposés, puis nous équipons le sous-sol, la gaine et les cuisines concernées dans un même traitement.' },
      { t: 'Le commerce sous les logements', x: 'Une réserve au rez-de-chaussée, des cartons à même le sol, une souris vue au premier. Nous protégeons la réserve en dehors des heures de vente, nous rehaussons les stocks et nous fermons le passage de gaine au plafond, celui qui relie la boutique aux étages.' },
      { t: 'Le grenier d’un pavillon du plateau', x: 'Des pas légers au-dessus des chambres, sans rien au rez-de-chaussée. Nous cherchons le câble, la gaine ou l’angle de mur qui a servi d’échelle. Les pièges vont près de la trappe, sur les chevrons bas, et l’isolant souillé est retiré après humidification.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Athis-Mons : locataire, bailleur ou propriétaire, à qui revient la facture ?',
    paras: [
      'La ville compte davantage de locataires que de propriétaires : **54,0 %** des résidences principales sont louées, et le logement social représente à lui seul **29,9 %** du total (Insee, 2023). Pour ces foyers, le point de départ est la loi du 6 juillet 1989, dont l’article 6 impose au bailleur de remettre un logement exempt de toute infestation d’espèces nuisibles et de parasites. Service-public.fr retient aussi l’absence d’animaux nuisibles parmi les critères du logement décent.',
      'Dans la pratique, agissez par **écrit daté** : un courriel ou une lettre recommandée au bailleur, avec les photos, la date des premières traces et l’étage concerné. Prévenez avant de commander quoi que ce soit à vos frais. Si la réponse tarde ou si le bailleur vous juge responsable, l’**ADIL** de l’Essonne ou un conciliateur de justice peuvent vous conseiller avant toute procédure.',
      'Propriétaire de sa maison, on finance le traitement et l’on décide des travaux de fermeture : c’est le cas de **44,2 %** des ménages. En copropriété, les parties communes se traitent à la demande du syndic, et leur dératisation figure parmi les charges récupérables sur le locataire (Service-public.fr). Le partage est détaillé dans [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Ma maison est à flanc de coteau : par quel côté les souris entrent-elles ?', a: 'Le plus probable est le côté bas, celui du jardin ou du garage, parce que ses grilles, ses tuyaux et ses seuils se trouvent au ras du sol. Vérifiez quand même la façade côté rue : un compteur ou un ancien soupirail peut aussi donner accès au premier niveau. Notre inspection couvre les deux.' },
    { q: 'Les barbacanes de mon mur de soutènement laissent-elles passer les souris ?', a: 'Oui, si elles débouchent dans un local ou une cave, car ces trous dépassent largement 6 mm. Il ne faut pas les cimenter : ils évacuent l’eau retenue par la terre. Une grille métallique à mailles de 6 mm, bien fixée, garde l’écoulement et arrête l’animal.' },
    { q: 'J’habite près de l’Orge, au Val d’Athis : la rivière amène-t-elle des souris ?', a: 'La rivière convient surtout au rat, bon nageur et amateur de berges. La souris domestique vit près des réserves de nourriture et n’a pas besoin de boire. Si vos traces mesurent moins de 6 mm, regardez du côté des caves et des gaines ; au-delà d’un centimètre, voyez la [dératisation à Athis-Mons](/deratisation/athis-mons).' },
    { q: 'Au Noyer-Renard, dois-je appeler moi-même ou passer par le bailleur ?', a: 'Commencez par le bailleur, par écrit, puisqu’il doit fournir un logement sans nuisibles et qu’il gère les caves et les gaines. Joignez des photos et proposez à vos voisins de palier d’écrire aussi. Nous pouvons ensuite traiter la colonne complète à sa demande, avec une attestation pour son dossier.' },
    { q: 'Mon immeuble est récent : comment une souris a-t-elle pu entrer ?', a: 'Par un percement non rebouché, un bas de porte de parking ou une gaine technique ouverte. L’âge du bâtiment n’y change rien. Tirez doucement la plinthe sous l’évier et regardez autour des tuyaux : un vide dans la dalle, même mince, constitue une piste sérieuse.' },
    { q: 'Le bruit des avions et des trains fait-il fuir les souris ?', a: 'Non, il ne faut pas compter dessus. Une souris installée au chaud s’habitue à son environnement, et les appareils à ultrasons vendus pour la repousser ont une utilité très limitée d’après l’université de Californie. Nous expliquons pourquoi dans notre [article sur les ultrasons](/blog/ultrasons-anti-rongeurs-efficaces).' },
    { q: 'Je tiens un commerce avenue François-Mitterrand : que me demande la réglementation ?', a: 'Si vous vendez ou préparez des aliments, le règlement (CE) 852/2004 exige des procédures adaptées contre les nuisibles. En clair : une réserve fermée, des dispositifs repérés et une trace écrite de ce qui a été fait. Nous intervenons hors des heures d’ouverture et remettons une attestation.' },
    { q: 'Mon garage est creusé dans la pente et reste tiède : faut-il le chauffer moins ?', a: 'Baisser la température ne suffira pas. Mieux vaut retirer ce qui nourrit ou abrite l’animal : croquettes, graines, cartons, couvertures. Ajoutez une brosse sous la porte et vérifiez l’angle où les câbles entrent. Un garage tiède mais vide de nourriture perd une bonne part de son intérêt.' },
    { q: 'Une souris peut-elle monter du sous-sol au quatrième étage ?', a: 'Oui. Elle grimpe le long des tuyaux et des câbles, à l’intérieur des gaines, sans croiser personne. Elle sort là où une cloison est percée et où une odeur de nourriture filtre. C’est la raison pour laquelle un signalement en étage déclenche chez nous une vérification du bas de l’immeuble.' },
    { q: 'Comment traiter une maison où vivent trois générations et deux chats ?', a: 'En choisissant les emplacements avant les produits. Les dispositifs vont derrière les plinthes de cuisine, sous les escaliers fermés ou dans des postes verrouillés, hors d’atteinte des enfants et des bêtes. Indiquez-nous où dorment les chats et où se trouve leur gamelle, qu’il faudra vider le soir.' },
    { q: 'Quel est le prix pour éliminer des souris à Athis-Mons ?', a: 'Comptez **dès 120 € TTC** pour un appartement. Une maison à plusieurs niveaux, un immeuble ou un commerce font l’objet d’un devis, gratuit et sans déplacement si vos photos sont lisibles. La page des [tarifs de dératisation](/tarifs/deratisation) précise ce que comprend le traitement.' },
    { q: 'Vaut-il mieux boucher les trous avant votre venue ?', a: 'Non, attendez-nous. Un trou bouché trop tôt prive le technicien d’un indice et peut enfermer l’animal du mauvais côté. Prenez-le en photo, mettez un peu de farine devant si vous voulez savoir s’il sert, et gardez votre mortier pour la fin du traitement.' },
    { q: 'Une souris prise dans le piège, est-ce terminé ?', a: 'Pas encore. Une portée compte cinq ou six petits environ, et une femelle peut en avoir 5 à 10 par an (université de Californie). Laissez les pièges en place et surveillez les crottes fraîches. Le silence et des plinthes propres pendant plusieurs jours sont de meilleurs signes qu’une capture unique.' },
    { q: 'Que faire d’une souris morte trouvée dans l’escalier de la cave ?', a: 'Mettez des gants, mouillez l’animal et le sol avec de l’eau de Javel diluée à un volume pour neuf volumes d’eau, attendez cinq minutes, puis enfermez-le dans deux sacs. Lavez-vous les mains. Une photo prise avant nous dira s’il s’agit d’une souris adulte, d’un jeune ou d’un autre rongeur.' },
    { q: 'Puis-je passer l’aspirateur dans mon sous-sol plein de crottes ?', a: 'Non, ni aspirateur ni balai : les centres américains de contrôle des maladies le déconseillent, car la poussière se retrouve dans l’air. Aérez une demi-heure, humidifiez avec la Javel diluée et ramassez au papier jetable. Les précautions sont rappelées dans [leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention).' },
    { q: 'Où poser un piège dans un escalier ?', a: 'Sur le palier du bas, collé au mur, la partie appâtée tournée vers la plinthe, jamais sur une marche où quelqu’un pourrait glisser. Deux pièges proches donnent un meilleur résultat qu’un seul. D’autres emplacements sont illustrés dans [où poser un piège à souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'Des fils ont été rongés sous l’escalier : est-ce une urgence ?', a: 'Oui, si le cuivre est visible. Coupez le circuit au tableau et faites vérifier l’installation par un électricien, car l’université de Californie relie les câbles rongés à un risque d’incendie. Appelez-nous dans la foulée : la réparation ne tiendra que si la souris est capturée et son accès fermé.' },
    { q: 'Venez-vous le soir ou le dimanche à Athis-Mons ?', a: 'Oui, nous sommes joignables et disponibles **7 jours sur 7**, soirées et week-ends compris. Dites-nous l’étage, le digicode éventuel et le côté où se gare la voiture : dans les rues en pente, ces détails font gagner du temps à l’arrivée.' },
    { q: 'Intervenez-vous aussi autour d’Athis-Mons ?', a: 'Oui. Au nord, vous trouverez [souris à Ablon-sur-Seine](/souris/ablon-sur-seine) et [souris à Villeneuve-le-Roi](/souris/villeneuve-le-roi) ; au sud-ouest, [souris à Savigny-sur-Orge](/souris/savigny-sur-orge) ; sur l’autre rive de la Seine, [souris à Vigneux-sur-Seine](/souris/vigneux-sur-seine). Pour Juvisy-sur-Orge, Paray-Vieille-Poste ou Draveil, partez de la page [souris dans l’Essonne](/souris/essonne).' },
    { q: 'Que se passe-t-il si une souris revient par un autre niveau de la maison ?', a: 'La garantie dure **un an** sur les zones traitées. Appelez-nous en précisant l’étage : nous comparons avec les accès déjà fermés et cherchons ce qui a changé. Si la nouvelle trace concerne une partie qui n’avait pas été traitée, nous vous le disons clairement avant toute dépense.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_ATH,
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
      titre: 'Souris à Athis-Mons (91200) : ce qu’il faut savoir, de bas en haut',
      points: [
        '**Où regarder d’abord** : le niveau qui touche la terre, même si vous n’y vivez pas.',
        '**Ce qui trahit l’étage** : la quantité de crottes, de 3 à 6 mm, relevée à chaque niveau.',
        '**La taille d’un accès** : 6 mm environ suffisent, soit moins que l’épaisseur d’un doigt.',
        '**En immeuble** : une souris à l’étage impose de vérifier la gaine et le sous-sol.',
        '**Le traitement** : captures d’abord, fermeture ensuite, option sans raticide possible.',
        '**Le budget** : dès 120 € TTC en appartement, devis gratuit pour tout le reste ([tarifs](/tarifs/deratisation)).',
        '**Après** : attestation remise et garantie d’un an sur les zones traitées.',
      ],
    },
    barometre: 'Population et logements d’Athis-Mons : Insee. Relief, quartiers et transports : Wikipédia. Biologie de la souris : universités de Californie et du Nebraska ; hygiène : CDC américains et Santé publique France. Notre méthode complète, hors du cas particulier de la ville, se trouve sur la page [traitement des souris](/services/souris).',
    interventionNote: 'Vous voulez voir le résultat d’une pose bien placée ? Lisez le récit de [la souris prise sur une plaque à Paris 11e](/blog/souris-plaque-engluee-paris-11). Et si les bruits viennent de derrière un doublage, l’article [souris dans les murs](/blog/souris-dans-les-murs-cloisons) vous aidera à localiser le point de sortie.',
    methodes: {
      titre: 'Quel dispositif contre les souris à Athis-Mons ? Un choix étage par étage',
      intro: 'La poussière d’un sous-sol, l’étroitesse d’une gaine et la présence d’enfants dans une cuisine ne réclament pas le même matériel. Nous raisonnons par niveau, puis par pièce.',
      items: [
        { t: 'Au niveau de la terre : pièges mécaniques', x: 'Ils supportent le froid, l’humidité et la poussière d’un garage. Nous les plaçons par deux, contre la paroi, sur le chemin qui mène à l’escalier.' },
        { t: 'Dans une gaine ou sous un meuble : plaques engluées', x: 'Plates, elles se glissent contre le mur dans des endroits secs où un piège ne passe pas. Elles montrent aussi de quel côté l’animal arrive.' },
        { t: 'Dans les combles : pièges connectés', x: 'Une alerte évite de monter à l’échelle chaque matin. Pratique également dans un appartement vide entre deux occupants.' },
        { t: 'Dans les parties communes : postes sous clé', x: 'Le raticide professionnel y reste enfermé, posé par un technicien Certibiocide. Il agit en plusieurs jours et ne convient pas à tous les lieux.' },
        { t: 'Au jardin en terrasses : Ekomille', x: 'Un [piège sans raticide](/services/deratisation-ecologique) capable d’enchaîner les captures, que nous proposons à qui ne veut aucun appât toxique près d’un potager.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des souris à Athis-Mons avec nous : six raisons concrètes',
      items: [
        { t: 'Nous lisons le terrain', x: 'La pente, les murs de soutènement et les niveaux bas font partie de l’inspection, pas seulement la cuisine.' },
        { t: 'Nous traitons à la bonne échelle', x: 'Une pièce, une maison ou une colonne d’immeuble : l’étendue est décidée après avoir vu les traces.' },
        { t: 'Nous sommes formés aux biocides', x: 'Chaque technicien détient le Certibiocide exigé pour les produits réservés aux professionnels.' },
        { t: 'Nous fermons les accès', x: 'Mortier, cuivre, inox ou grillage, selon le mur et l’eau qui doit continuer à s’écouler.' },
        { t: 'Nous annonçons le prix avant', x: 'Le devis est gratuit et peut être établi sur photo, façade comprise.' },
        { t: 'Nous restons discrets', x: 'Un véhicule banalisé est possible sur demande, utile dans une petite rue où chacun se connaît.' },
      ],
    },
    attente: {
      titre: 'Souris à Athis-Mons : occuper utilement les heures avant le dératiseur',
      faire: [
        'Fermer la **porte entre sous-sol et logement**, un linge roulé au bas.',
        'Remonter **pain, céréales et croquettes** dans des boîtes en verre ou en métal.',
        'Faire une **photo par étage**, avec une pièce de monnaie pour l’échelle.',
        'Libérer l’accès au **compteur, au soupirail et au vide sanitaire**.',
        'Demander aux **voisins du dessus et du dessous** s’ils ont vu des traces.',
      ],
      eviter: [
        'Cimenter une **évacuation de mur** qui sert à drainer la pente.',
        'Jeter des **sachets de raticide** en vrac dans la cave.',
        'Balayer les **crottes sèches** de l’escalier.',
        'Laisser le **portail du garage** entrouvert pour aérer.',
        'Descendre au sous-sol les **aliments** retirés de la cuisine.',
      ],
      note: 'Une souris qui file en pleine cuisine ne vous attaquera pas. Isolez la pièce, rangez ce qui se mange et suivez les premières mesures décrites dans [souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'À Athis-Mons, un appartement est traité dès 120 € TTC. Pour une maison, le nombre de niveaux et l’accès au sous-sol pèsent plus que la surface : nous établissons un devis gratuit après avoir vu les photos des deux façades.',
    garantie: {
      titre: 'Un an de garantie à Athis-Mons, du sous-sol traité à la dernière plinthe fermée',
      paras: [
        'Un terrain en pente bouge un peu, un joint de façade se rétracte, un artisan perce pour la fibre : une maison étanche en décembre peut ne plus l’être au printemps. Notre garantie d’un an tient compte de cette réalité. Une souris réapparaît dans une zone traitée, vous nous rappelez, nous reprenons la recherche et le traitement.',
        'Pour que ce retour soit utile, conservez les photos des accès fermés avec l’attestation. En cas de vente ou de changement de locataire, remettez l’ensemble au nouvel occupant : il saura quels murs surveiller.',
      ],
    },
    pros: {
      titre: 'Hôtels, commerces, syndics et bailleurs d’Athis-Mons : gérer les souris sans attendre la plainte',
      intro: 'Dans un établissement recevant du public, une souris se remarque au pire moment. Nous adaptons les horaires et le matériel, avec une attestation pour vos contrôles ou vos échanges avec les occupants.',
      items: [
        { t: 'Hôtels', x: 'La ville en compte deux, pour 150 chambres (Insee). Dans ce type de lieu, nous regardons d’abord l’office du petit-déjeuner, la lingerie et les gaines qui relient les étages.' },
        { t: 'Commerces de l’ancienne nationale 7', x: 'Réserve, porte de livraison, plafond : trois points à contrôler, avec un traitement hors ouverture et une attestation à ranger dans votre dossier d’hygiène.' },
        { t: 'Syndics et bailleurs', x: 'Un seul devis pour le sous-sol, les locaux partagés et les logements superposés évite de courir après la souris d’un palier à l’autre.' },
        { t: 'Bureaux et zones d’activités', x: 'Kitchenette, faux plancher, local informatique : nous protégeons les câbles et traitons en dehors de la présence des équipes.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des souris à Athis-Mons : une ronde en cinq arrêts',
      items: [
        { t: 'Arrêt au pied du mur aval', x: 'Désherbez une bande étroite et regardez les joints. C’est la façade que l’on voit le moins et celle qui compte le plus.' },
        { t: 'Arrêt au garage', x: 'Poussez un crayon sous la porte fermée. S’il glisse sans effort, le joint est à changer.' },
        { t: 'Arrêt dans l’escalier', x: 'Fermez le placard du dessous, videz-le de ses sacs et de ses vieux tissus, passez la lampe dans l’angle.' },
        { t: 'Arrêt sous l’évier', x: 'Comblez le tour des tuyaux avec de la fibre d’inox et du mortier, plutôt qu’avec une mousse qui se ronge.' },
        { t: 'Arrêt sur le palier', x: 'En immeuble, signalez au syndic un placard technique ouvert ou une gaine percée. La réparation profite à toute la colonne.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Athis-Mons (91200) : joindre un exterminateur soir et week-end',
      paras: [
        'Une souris dans la chambre d’un tout-petit, un câble mis à nu, une cuisine de restaurant à quelques heures du service : ces situations relèvent de l’**urgence**. Composez le **07 68 07 72 19**. Nous vous indiquons les gestes à faire tout de suite et convenons d’un passage selon la situation et les disponibilités.',
        'Précisez l’étage, le côté du jardin, le code d’entrée et la présence d’animaux. L’exterminateur saura s’il doit apporter une échelle pour les combles, du grillage pour un mur de soutènement ou des plaques pour une gaine, et le traitement pourra commencer dès l’arrivée.',
      ],
    },
    mairieNote: 'Pour des rongeurs aperçus dans une rue, un square ou près d’une benne d’Athis-Mons, signalez le lieu à la mairie, qui agit sur l’espace public. Dans une maison ou un immeuble privé, le traitement revient au propriétaire, au bailleur ou au syndic.',
  },
}
export default fiche
