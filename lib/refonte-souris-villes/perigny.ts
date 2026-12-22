import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Périgny (Périgny-sur-Yerres), refonte du 22/12/2026. Faits sur la ville : infos.py (Insee 94056 : 2 724 habitants,
// 2,76 km², 987 hab/km²) ; dossier maquettes/outils/derat-blocs/dossiers/perigny.txt (Insee 2023 : 171 logements en 1968, 1 134 en
// 2023, 76,1 % de maisons, résidences principales à 41,0 % de 1971 à 1990, 24,5 % de 1991 à 2005 et 6,6 % d’avant 1919, 76,9 % de
// propriétaires occupants, 8,3 % de logements sociaux, 93,5 % de ménages avec voiture) ; article Wikipédia (environ 30 km de Paris,
// méandre de l’Yerres, Rigaude, plateau de Brie, altitude 42 à 97 m, hiver froid, cadre champêtre, trois fiefs, moulin attesté à
// l’époque moderne, château de Périgny-le-Petit du XVIIe siècle, 51 logements vacants en 2017, deux écoles).
// Sente des Marches, sente de la Provode, chemin de l’Étang, Haut Chemin : descriptions des photos, emplacement non précisé.
// Limitrophes (article) : Mandres-les-Roses au nord (page souris), Servon, Brie-Comte-Robert, Varennes-Jarcy, Boussy-Saint-Antoine
// (sans page souris). Santeny et Villecresnes ne touchent pas la commune : non citées comme voisines.
// Écartés : personnalités et événement de 1938, noms des écoles (noms de personnes), siècle de reconstruction de l’église (XVIe ou
// XVIIIe selon les passages), menhir non confirmé, pharmacie (« quand ? » sur Wikipédia), 60 % de champs (citation de presse).
// Photos : bassin du lavoir, sente des Marches et chemin de l’Étang inédits sur les pages puces, fourmis et chenilles ; communs de
// Périgny-le-Petit (déjà sur fourmis) et Haut Chemin (déjà sur chenilles) repris pour couvrir ces deux secteurs.
const GEO = geo('94056', 'Périgny')
const WIKI_VILLE = wiki('Périgny (Val-de-Marne)', 'Yerres, Rigaude, plateau de Brie, climat, habitat pavillonnaire, logements vacants, fiefs, moulin, château de Périgny-le-Petit, communes limitrophes')
const INSEE_PER = { label: 'Insee, dossier complet de la commune de Périgny (94056) : logements depuis 1968, période d’achèvement, statut d’occupation et équipement automobile, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94056' }

const fiche: RefontePun = {
  maj: '2026-12-22',
  accroche: 'Un village au-dessus d’une boucle de l’Yerres, des sentes entre deux clôtures, des pavillons avec garage et, tout de suite après, les cultures du plateau : à Périgny-sur-Yerres, la souris n’a que quelques mètres à faire pour changer de vie. Nous cherchons la porte qu’elle s’est trouvée, nous la piégeons sur son trajet, puis nous supprimons cette porte.',
  societe: {
    titre: 'Société de dératisation à Périgny (94520) : protéger les maisons d’un village entouré de champs',
    paras: [
      'Périgny, ou Périgny-sur-Yerres, réunit **2 724 habitants** sur **2,76 km²** (Insee). Wikipédia la décrit comme une petite ville restée champêtre, à une trentaine de kilomètres au sud-est de Paris : elle domine un méandre de l’**Yerres**, empiète un peu sur le **plateau de Brie** et s’étage entre **42 et 97 mètres** d’altitude. La campagne commence au bout de la rue. Pour une souris, c’est la situation idéale : le grain et les herbes en été, un garage tiède en hiver.',
      'Le village a surtout grandi par ses pavillons. L’Insee y dénombrait **171 logements en 1968** et **1 134 en 2023**, dont **76,1 %** de maisons. Chaque construction a ajouté une porte de garage, des grilles de ventilation, des fourreaux et des évacuations. Une seule de ces ouvertures, large de **6 mm** environ, laisse entrer l’animal, d’après l’université de Californie. Notre **société de dératisation** passe donc plus de temps à chercher les ouvertures qu’à poser du matériel, car c’est là que se joue la réussite du traitement.',
      'Le dératiseur qui vient chez vous est titulaire du **Certibiocide** et part de **Saint-Maurice**, en semaine, le soir ou le week-end. S’il s’agit d’un animal plus lourd, avec un terrier dans la pelouse, la page [dératisation à Périgny](/deratisation/perigny) décrit la marche à suivre. Pour des insectes qui fuient la lumière dans la cuisine, voyez [cafards à Périgny](/cafards/perigny) ; pour des piqûres aux chevilles après le passage du chat, [puces à Périgny](/puces/perigny).',
    ],
  },
  chiffres: [
    { valeur: '987 hab/km²', texte: 'à Périgny (Insee) : peu de voisins mitoyens, mais des haies, des abris et des murets qui se suivent d’une parcelle à l’autre et relient les champs aux façades.', source: GEO },
    { valeur: '41,0 %', texte: 'des résidences principales ont été achevées entre 1971 et 1990 (Insee, 2023) : après quelques décennies, les joints de garage durcissent, les grilles cassent et les mastics autour des tuyaux se rétractent.', source: INSEE_PER },
    { valeur: '40 sorties', texte: 'par jour, c’est ce que peut faire une souris depuis son nid selon l’université du Nebraska : des allers-retours très courts, toujours par les mêmes bords de mur, où nos pièges l’attendent.', source: NEBRASKA_G1105 },
    { valeur: '800 m', texte: 'environ : la distance depuis laquelle une souris relâchée peut revenir (université de Californie). Dans une commune de 2,76 km², la lâcher au bout du chemin ne règle donc rien.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Périgny : du bassin du lavoir au Haut Chemin, cinq décors et leurs points faibles',
    intro: 'Périgny ne se découpe pas en grands quartiers. Le village est né de **trois fiefs**, Périgny-le-Grand, Montigny et Périgny-le-Petit, réunis autour de l’église Saint-Leu-et-Saint-Gilles (Wikipédia). Des maisons plus récentes les ont complétés, puis viennent les chemins et les terres. Nous parcourons la commune dans ce sens, de l’eau vers le plateau.',
    zones: [
      {
        nom: 'Le lavoir du Moulin et la descente vers l’Yerres',
        texte: 'Rue de la Fontaine, le **lavoir du Moulin** conserve son bassin de pierre entre de vieux murs ; plus bas, un moulin sur l’Yerres est attesté à l’époque moderne (Wikipédia). Dans cette partie basse, l’humidité creuse les joints et les maisons bâties dans la pente ont des caves à demi enterrées. L’eau n’est pas ce que la souris recherche, sa nourriture lui en fournit assez. Elle vient pour la maçonnerie : un moellon déchaussé derrière un massif, un vieux passage de tuyau, un soupirail sans grillage. Nous examinons ces murs côté pente, là où personne ne les regarde.',
        photo: photoVille('perigny', 'derat-bassin-lavoir-du-moulin.jpg', 'Bassin du lavoir du Moulin couvert d’algues, entre de vieux murs, à Périgny', 'Le bassin du **lavoir du Moulin** et ses murs de moellons : dans une cave bâtie de la même façon, chaque joint creusé peut servir d’entrée à une souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_Moulin_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_3.jpg'),
      },
      {
        nom: 'Périgny-le-Petit, son château et ses communs',
        texte: 'Des trois anciens fiefs, **Périgny-le-Petit** est le seul qui semble figurer dans des documents médiévaux ; son château remonte au **XVIIe siècle** (Wikipédia). Les communs, longs bâtiments sous tuiles, disparaissent en partie sous le lierre. Une végétation collée au mur cache les fissures, et une grande dépendance où l’on range tondeuse, coussins et caisses de livres offre à la fois la chambre et la literie. Le traitement d’un tel bâtiment demande de dégager le pied du mur, de vider les angles, puis d’équiper chaque niveau.',
        photo: photoVille('perigny', 'communs-perigny-le-petit.jpg', 'Les communs du château de Périgny-le-Petit, bâtiment à toit de tuiles dont la façade est couverte de lierre', 'Les **communs de Périgny-le-Petit** : sous un tel manteau de lierre, une fissure de façade reste invisible, sauf pour la souris qui longe le mur.', 'Racinaire', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Communs_du_ch%C3%A2teau_de_P%C3%A9rigny-le-Petit.JPG'),
      },
      {
        nom: 'La sente des Marches et les passages entre pavillons',
        texte: 'Des sentes piétonnes comme celle **des Marches** ou celle **de la Provode** se faufilent entre les propriétés, bordées de haies d’un côté, de murets et de grilles de l’autre. Le passant y voit une promenade ; la souris, un couloir protégé qui dessert un jardin après l’autre. Elle passe sous un portillon, traverse un massif, atteint la dalle du garage. Dans ces maisons, nous commençons par les coins inférieurs de la porte basculante, l’arrivée des réseaux et les aérations qui donnent sur la sente.',
        photo: photoVille('perigny', 'sente-des-marches.jpg', 'La sente des Marches à Périgny, entre une haie et un muret', 'La **sente des Marches**, sa haie et ses murets : à la tombée du jour, une souris peut y longer plusieurs jardins sans quitter le couvert.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sente_Marches_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_4.jpg'),
      },
      {
        nom: 'Le chemin de l’Étang, entre arbres et haies',
        texte: 'Le **chemin de l’Étang** est à moitié route, à moitié sentier : de l’herbe pousse au milieu, une haute haie ferme un bord, les arbres et les ronces l’autre. Une habitation posée dans un tel décor reçoit des visites par tous ses côtés. Bois de chauffage adossé au mur, mangeoire à oiseaux, cabane d’enfants avec un paquet de gâteaux oublié : voilà ce qui rapproche la souris de la porte. Ici, le tour du terrain compte pour la moitié du diagnostic, et nos conseils de rangement complètent le traitement.',
        photo: photoVille('perigny', 'chemin-de-l-etang.jpg', 'Le chemin de l’Étang à Périgny', 'Le **chemin de l’Étang** : feuilles mortes, ronces et pied de haie dense, tout ce qu’il faut à une souris pour passer l’été à deux pas d’un garage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_%C3%89tang_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le Haut Chemin et les cultures du plateau',
        texte: 'Sur le **Haut Chemin**, plus de clôtures : la petite route file entre un talus d’herbes hautes et des terres cultivées. Tant que la végétation est debout, les petits rongeurs y trouvent le gîte et le couvert. Une fois la parcelle fauchée ou moissonnée, tout disparaît en une journée, et les premiers bâtiments deviennent intéressants. Attention, un rongeur surpris au garage en automne peut aussi être un mulot : une photo nous aide à le savoir. Pour les maisons tournées vers les terres, la bonne période pour vérifier seuils et grilles est la fin de l’été.',
        photo: photoVille('perigny', 'le-haut-chemin.jpg', 'Le Haut Chemin à Périgny, petite route entre talus herbeux et champs du plateau', 'Le **Haut Chemin** et les champs : après la récolte, les rongeurs perdent leur couvert et se rabattent sur les premiers garages du village.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Haut_Chemin_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Est-ce bien une souris ? Quatre preuves à chercher dans une maison de Périgny',
    intro: 'Entre campagne et rivière, trois rongeurs peuvent se croiser : la souris domestique, le mulot et le rat. Le traitement n’est pas le même, alors commençons par l’identification. La souris bouge surtout une fois la nuit tombée, puis juste avant l’aube (université du Nebraska). Si vous ne l’avez pas vue, fiez-vous à ce qu’elle laisse.',
    items: [
      {
        nom: 'Son allure, de la tête au bout de la queue',
        texte: 'Une bête fine, au museau pointu, qui pèse **11 à 30 g** selon Wikipédia. Du nez au bout de la queue, comptez **13 à 18 cm**, et la queue occupe à elle seule **7,5 à 10 cm** (université de Californie). Un corps trapu, une queue épaisse ? Vous avez plutôt affaire à un jeune rat, et notre article [rat ou souris](/blog/rat-ou-souris-comment-reconnaitre) détaille les écarts. Elle saute à **25 cm** environ : poser le sac de croquettes sur une caisse ne suffit pas.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** sur un sol de béton : c’est à peu près ce que l’on aperçoit en allumant la lumière du garage, une seconde avant qu’elle file.' },
      },
      {
        nom: 'Des grains noirs sur l’établi ou dans le cellier',
        texte: 'Une crotte de souris mesure **3 à 6 mm** et un seul animal en dépose **50 à 75** par jour, relève l’université du Nebraska. Leur emplacement dessine le trajet : rebord de l’établi, dessus du compteur, étagère des conserves. Prenez une photo avant de nettoyer, et nettoyez humide : la **leptospirose** compte la souris parmi ses réservoirs (Santé publique France), et l’université de Californie mentionne aussi la **salmonellose** et la **chorioméningite lymphocytaire**. À comparer : [les crottes de rat et de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à l’échelle d’une pièce de monnaie : dans un cellier de Périgny, cherchez-les derrière les bocaux et au bord des étagères.' },
      },
      {
        nom: 'Un placard qui sent le musc',
        texte: 'Le paquet de farine fuit, le papier d’aluminium est mordillé, une **odeur musquée** flotte à l’ouverture : la visiteuse a ses habitudes dans ce meuble. Le nid n’est pas loin, c’est une pelote d’isolant, de papier ou de tissu en lambeaux, glissée sous un tiroir, derrière le lave-vaisselle ou dans la housse du barbecue rangée au garage. Notre guide [souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire) explique quoi faire en attendant le traitement.',
        photo: { ...PH_PLACARD, legende: 'Un **fond de placard souillé** : retirez les denrées, laissez les crottes en place le temps d’une photo, elles nous montrent d’où vient la souris.' },
      },
      {
        nom: 'La fente que l’on ne remarquait plus',
        texte: 'Prenez un crayon : là où il entre, une souris a ses chances, puisque **6 mm** suffisent. Regardez l’angle de la porte de garage, l’arrivée d’eau, la sortie du sèche-linge, le pied des murs de moellons. Mousse et carton ne tiennent pas face aux incisives. L’université du Nebraska conseille le **mortier**, le **treillis de cuivre**, la **fibre d’inox** ou un **grillage** à mailles de 6 mm. La liste complète des accès : [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **petite souris entre une pierre et une façade** : au pied d’un vieux mur du village, un décalage pareil mérite d’être rempli au mortier.' },
      },
    ],
  },
  local: {
    titre: 'Périgny et ses souris : champs, garages, hivers froids et maisons inoccupées',
    paras: [
      'Le calendrier des souris suit ici celui des champs. Au printemps et en été, elles trouvent dehors des graines et de l’herbe haute. Cette vie est courte, moins d’une année d’après Wikipédia, contre deux à trois ans à l’abri. L’article de la commune, qui s’appuie sur Météo-France, parle d’un hiver froid et de pluies faibles au printemps. Les premières traces dans une maison de Périgny sont donc à guetter au moment où l’on rallume le chauffage.',
      'La voiture est la reine du village : **93,5 %** des ménages en possèdent au moins une (Insee, 2023). Le garage s’ouvre plusieurs fois par jour, parfois laissé béant le temps de décharger les courses, et c’est la pièce où s’accumulent litière, graines et cartons. Il communique en outre avec la cuisine ou la buanderie par une porte rarement étanche. Dans un pavillon, notre traitement commence donc par là, y compris par les gaines électriques que l’animal a pu ronger.',
      'Wikipédia recensait **51 logements vacants** à Périgny en 2017, sur 1 064. Une maison en vente ou en succession, chauffage coupé, garde ses placards, ses matelas et ses couvertures. Personne n’entend gratter, et l’occupante a tout son temps : une femelle porte ses petits **18 à 21 jours** et peut mener **5 à 10 portées** par an (université de Californie). Une visite mensuelle, placards ouverts et lampe en main, évite de découvrir la colonie le jour de la signature.',
      'Reste la **Rigaude**, qui draine la commune avant l’Yerres. Un fossé ou un ru rassure peu les habitants, qui y voient une source de rongeurs. Pour la souris, c’est la végétation du bord qui compte, pas l’eau. Le rat, lui, aime les berges : des trous de belle taille dans un talus humide se traitent avec d’autres moyens. Avant toute élimination, notre technicien vérifie donc quel rongeur a laissé les traces.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Périgny (94520) : comment nous procédons, visite après visite',
    etapes: [
      { t: 'Vous nous montrez, nous chiffrons', x: 'Crottes sur l’établi, sachet troué, trou sous une plinthe : envoyez l’image par WhatsApp ou décrivez-la au **07 68 07 72 19**. Nous disons ce que c’est et combien coûte le traitement. Un appartement se traite **dès 120 € TTC** ; un pavillon ou une dépendance reçoit un devis gratuit ([grille des prix](/tarifs/deratisation)).' },
      { t: 'Nous faisons le tour, dehors puis dedans', x: 'Le technicien longe d’abord les façades : seuils, grilles, arrivées de réseaux, lierre, tas de bois. Ensuite viennent garage, vide sanitaire, cellier, cuisine et combles. Comme la souris reste en règle générale à moins de **9 mètres** de son nid, les crottes les plus denses resserrent vite la recherche.' },
      { t: 'Nous équipons ses trajets', x: 'Des pièges mécaniques ou connectés vont deux par deux contre les murs, avec 3 mètres d’écart au plus ; des plaques engluées complètent les passages étroits. Quand il faut un raticide, l’appât professionnel reste enfermé dans un **poste verrouillé**. Une famille qui n’en veut pas chez elle peut opter pour l’[Ekomille, un piège sans raticide](/services/deratisation-ecologique).' },
      { t: 'Nous refermons derrière elle', x: 'Les captures terminées, chaque accès noté lors de la visite est bouché avec un matériau que l’animal ne ronge pas. Un contrôle confirme le calme revenu, et un second passage est prévu si besoin. L’attestation vous est remise et la **garantie d’un an** commence.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Périgny (94520) : cinq scénarios de village',
    cas: [
      { t: 'Le pavillon des années 1970 ou 1980', x: 'Le joint de la porte de garage est mordillé dans l’angle, des crottes mènent au congélateur, puis à la buanderie. Traitement en deux zones, garage et rez-de-chaussée, remplacement du bas de porte par un profil métallique et grille fine sur chaque ventilation du vide sanitaire.' },
      { t: 'La maison de pierre près de l’église', x: 'Bruits derrière un doublage posé contre un mur ancien : l’espace entre la pierre et la plaque sert de rue intérieure. Nous plaçons les pièges aux sorties, au niveau des prises, des plinthes et du coffrage des tuyaux, avant de reprendre les joints extérieurs au mortier.' },
      { t: 'La maison face aux terres cultivées', x: 'Tout est calme jusqu’à la récolte, puis les traces arrivent dans l’abri, le garage et la cuisine en quelques semaines. Ici, le traitement gagne à être anticipé : pièges témoins posés avant l’automne, graines en bidon, seuils contrôlés, abri vidé de ses vieux sacs.' },
      { t: 'La voiture qui ne démarre plus', x: 'Un nid de mousse isolante sous le capot, une gaine mordue : un véhicule immobile au garage est un refuge comme un autre. Nous traitons le local et ses accès ; la réparation revient au garagiste, qui doit contrôler tout le faisceau, car l’université de Californie associe les fils rongés à un risque d’incendie.' },
      { t: 'La cantine ou le commerce d’alimentation', x: 'Le règlement (CE) 852/2004 demande aux exploitants alimentaires des procédures contre les nuisibles. Concrètement : un plan des postes, des relevés datés, une réserve sans carton au sol. Nous fournissons le suivi et l’attestation, avec une venue en dehors du service.' },
    ],
  },
  quiPaie: {
    titre: 'Des souris dans votre logement à Périgny : à qui d’en payer le traitement ?',
    paras: [
      'À Périgny, la réponse est simple dans plus de trois foyers sur quatre : **76,9 %** des résidences principales sont habitées par leur propriétaire (Insee, 2023), qui choisit l’entreprise et règle le traitement. Il garde aussi la main sur les travaux de rebouchage, ce qui permet de tout faire dans la même intervention.',
      'Pour les maisons et appartements loués, la loi du 6 juillet 1989 (article 6) met à la charge du bailleur la remise d’un logement sans espèces nuisibles ni parasites. Service-public.fr en fait également une condition de la décence. Locataire, écrivez dès les premières traces, avec la date et des photos. Dans le parc social, **8,3 %** des résidences principales de la commune, l’interlocuteur est l’organisme bailleur.',
      'Une petite copropriété suit une autre logique : cave, local à vélos ou à poubelles sont traités à la demande du syndic, et la dératisation des parties communes figure parmi les charges récupérables (service-public.fr). Pour un cas litigieux, lisez [qui paie quand il y a des nuisibles](/blog/nuisibles-location-copropriete-qui-paie) ; notre attestation servira de pièce au dossier.',
    ],
  },
  faq: [
    { q: 'Périgny et Périgny-sur-Yerres, est-ce bien la commune que vous desservez ?', a: 'Oui, les deux noms désignent la même commune du Val-de-Marne, code postal **94520**. Nous y traitons les maisons du village, les pavillons, les dépendances et les locaux professionnels, de la pente de l’Yerres aux abords du plateau.' },
    { q: 'Quel est le tarif pour faire partir des souris d’une maison à Périgny ?', a: 'Il dépend de la surface, du nombre de niveaux, des annexes et des ouvertures à fermer : nous le fixons par un devis gratuit, sur photos ou sur place. Pour un appartement, le traitement est proposé **dès 120 € TTC**. Le [détail des tarifs](/tarifs/deratisation) précise ce que comprend chaque prestation.' },
    { q: 'Les champs viennent d’être moissonnés et j’ai des souris : est-ce lié ?', a: 'C’est plausible. La récolte supprime d’un coup la nourriture et le couvert, et les petits rongeurs se déplacent vers les haies et les bâtiments proches. Vérifiez garage et abri dès les jours qui suivent, et envoyez-nous une photo : il peut s’agir d’un mulot plutôt que d’une souris domestique.' },
    { q: 'Mon jardin donne sur une sente : dois-je changer ma clôture ?', a: 'Non, aucune clôture de jardin n’arrête un animal qui passe par 6 mm. Mieux vaut dégager une bande nette au pied de la façade, tailler la haie par le bas et concentrer les travaux sur la maison elle-même : seuils, grilles, percements.' },
    { q: 'Le lierre de ma façade peut-il cacher une entrée de souris ?', a: 'Oui, il dissimule les fissures et les joints creusés, et il permet à l’animal de longer le mur à couvert. Coupez-le au ras du sol et autour des grilles. Nous pourrons alors inspecter la maçonnerie et refermer ce qui doit l’être.' },
    { q: 'Ma maison est près du lavoir du Moulin, avec une cave humide : est-ce un facteur ?', a: 'L’humidité ne l’attire pas en soi, puisque la souris tire son eau de ce qu’elle mange. En revanche, elle dégrade les joints et ouvre des passages. Une cave de ce type demande un rejointoiement soigné et des matériaux qui ne craignent pas l’eau : mortier, cuivre ou inox, plutôt que paille de fer, sujette à la rouille.' },
    { q: 'J’ai trouvé un nid dans la remise d’un ancien corps de bâtiment : que dois-je en faire ?', a: 'N’y touchez pas à mains nues et ne le secouez pas. Photographiez-le, refermez la remise et appelez-nous : son contenu, papier, laine ou isolant, nous apprend d’où vient la souris. Il sera retiré humidifié, dans un sac fermé, une fois les pièges en place.' },
    { q: 'La Rigaude passe près de chez moi : souris ou rats ?', a: 'Les deux peuvent circuler, mais les berges conviennent mieux au rat. Mesurez une crotte : jusqu’à 6 mm, c’est la souris ; au-delà du centimètre, c’est le rat, et il faut lire la page [dératisation à Périgny](/deratisation/perigny). Une galerie dans la terre humide penche aussi vers le rat.' },
    { q: 'Je pars plusieurs semaines : comment laisser ma maison de Périgny sans surprise ?', a: 'Videz les placards bas, débranchez et décollez les petits appareils du mur, fermez la porte entre garage et logement avec un boudin, rentrez les graines pour oiseaux. Laissez un piège témoin au garage et confiez à un voisin une ronde rapide : une souris repérée tôt se traite plus facilement.' },
    { q: 'Avons-nous intérêt à traiter à plusieurs maisons dans la même allée ?', a: 'Oui, si plusieurs voisins voient des traces. Les jardins se touchent et une souris délogée d’un garage peut tenter le suivant. Une visite groupée permet de chercher le foyer, de poser les dispositifs le même jour chez chacun et de fermer les accès partout.' },
    { q: 'Un chat suffit-il à protéger une maison de village ?', a: 'Il capture parfois, mais il n’entre ni dans un doublage, ni dans un vide sanitaire, ni sous un meuble de cuisine. Sa gamelle peut même nourrir la souris. Rentrez-la le soir et signalez-nous l’animal : nous choisirons des emplacements hors de sa portée.' },
    { q: 'Que se passe-t-il si une souris surgit un samedi soir ?', a: 'Vous pouvez nous joindre, nous travaillons chaque jour, soirées et week-ends compris. L’urgence est traitée selon la situation : jeune enfant, fil dénudé, cuisine professionnelle. En attendant, fermez la porte de la pièce, calfeutrez le bas avec une serviette et rangez toute nourriture.' },
    { q: 'Combien de souris peuvent vivre dans un seul garage ?', a: 'Personne ne peut le dire à l’œil nu. Ce que l’on sait : une portée compte cinq ou six petits, adultes à **5 ou 6 semaines** d’après l’université de Californie. En voir une ne prouve donc pas qu’elle soit seule. La quantité de crottes et les prises des premières nuits donnent une meilleure estimation.' },
    { q: 'Les plaques de glu conviennent-elles à un garage poussiéreux ?', a: 'Mal, car la poussière ternit la colle. Dans un garage ou une remise, nous préférons le piège mécanique ou le poste fermé, et nous réservons les plaques aux endroits propres et abrités, contre un mur. Pour choisir un emplacement : [où poser un piège à souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'Comment désinfecter un établi où j’ai trouvé des crottes ?', a: 'Ouvrez grand le garage une demi-heure et mettez des gants. Mouillez la surface avec un volume de Javel dans neuf volumes d’eau, patientez 5 minutes, puis ramassez au papier absorbant et fermez le sac. Les centres américains de contrôle des maladies déconseillent formellement balai et aspirateur ([les précautions contre la leptospirose](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Un bruit dans le mur du salon, puis plus rien : la souris est-elle partie ?', a: 'Le silence ne prouve rien, car elle change de trajet dès qu’elle trouve une nourriture plus proche. Notez l’emplacement des crottes, nettoyez-les à l’humide, puis regardez les jours suivants s’il en revient. Si c’est le cas, notre article sur [les souris dans les murs](/blog/souris-dans-les-murs-cloisons) vous dira quoi vérifier avant le traitement.' },
    { q: 'Un appareil à ultrasons au garage, bonne ou mauvaise idée ?', a: 'Un achat que l’on peut éviter. L’université de Californie leur reconnaît une utilité très limitée. Le même budget placé dans un bas de porte neuf et deux grilles fines protège mieux la maison ([notre avis sur les ultrasons](/blog/ultrasons-anti-rongeurs-efficaces)).' },
    { q: 'En combien de temps peut-on se débarrasser des souris dans un pavillon ?', a: 'Les pièges peuvent prendre dès la première nuit, tandis qu’un appât met plusieurs jours à agir. Avec un seul point d’entrée et peu d’animaux, l’affaire va vite ; avec des dépendances et plusieurs nids, il faut davantage de contrôles. Nous vous donnons un avis franc après l’inspection.' },
    { q: 'Quelles communes proches de Périgny couvrez-vous contre les souris ?', a: 'Au nord, [Mandres-les-Roses](/souris/mandres-les-roses), et l’ensemble du [Val-de-Marne](/souris/val-de-marne). Périgny touche aussi deux autres départements : à l’est la [Seine-et-Marne](/souris/seine-et-marne), avec Servon et Brie-Comte-Robert, au sud et à l’ouest l’[Essonne](/souris/essonne), avec Varennes-Jarcy et Boussy-Saint-Antoine.' },
    { q: 'Que couvre exactement votre garantie dans une maison avec jardin ?', a: 'Pendant **un an**, si une souris réapparaît dans les pièces traitées, nous revenons chercher par où elle est passée et reprenons le traitement. Le jardin reste un milieu ouvert : on y limite les abris, mais seule la maison peut être rendue étanche. Tout cela figure sur le devis, gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_PER,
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
      titre: 'Souris à Périgny (94520) : la page résumée en sept phrases',
      points: [
        '**Le prix** : dès 120 € TTC en appartement ; pour un pavillon, devis gratuit avant toute venue ([tarifs](/tarifs/deratisation)).',
        '**La saison** : la fin de l’été et les récoltes annoncent les premières visites, le froid les confirme.',
        '**La porte d’entrée** : à Périgny, commencez par le garage, ses angles et ses aérations.',
        '**La taille du trou** : 6 mm environ, soit l’épaisseur d’un crayon.',
        '**L’indice le plus sûr** : des crottes de 3 à 6 mm alignées le long d’un mur.',
        '**Le traitement** : pièges, plaques ou postes fermés à clé, avec une option sans raticide.',
        '**La suite** : accès rebouchés, attestation remise, un an de garantie.',
      ],
    },
    barometre: 'Les chiffres sur Périgny sont ceux de l’Insee et de Wikipédia ; ceux sur l’animal proviennent des universités de Californie et du Nebraska, des CDC américains et de Santé publique France. Pour comprendre notre façon de travailler partout en Île-de-France : [le service souris](/services/souris).',
    interventionNote: 'Curieux de voir une vraie capture ? Nous l’avons racontée ici : [une souris prise sur une plaque à Paris 11e](/blog/souris-plaque-engluee-paris-11). Vous louez une chambre ou une dépendance à des voyageurs : [notre cas de souris en gîte](/blog/souris-piege-glu-gite-location) vous parlera davantage.',
    methodes: {
      titre: 'Quel matériel contre les souris à Périgny ? Le bon outil dans la bonne pièce',
      intro: 'Un garage ouvert aux courants d’air, une cuisine avec un enfant qui marche à quatre pattes et une remise à outils n’appellent pas le même équipement. Voici comment nous répartissons les rôles.',
      items: [
        { t: 'Au garage : le piège mécanique', x: 'Robuste, insensible à la poussière et au froid. Il se place par deux, perpendiculaire au mur, sur la ligne de crottes, et se relève facilement.' },
        { t: 'Dans la cuisine : la plaque engluée', x: 'Discrète derrière un socle ou sous un meuble fixe, à plat contre la paroi. Elle confirme aussi un trajet lorsque l’on hésite entre deux murs.' },
        { t: 'Dans la maison peu occupée : le piège connecté', x: 'Il signale la capture à distance, ce qui évite de laisser un animal mort derrière une porte fermée jusqu’au retour des occupants.' },
        { t: 'En présence d’une colonie : le poste sécurisé', x: 'Coffret fermé à clé contenant un biocide destiné aux professionnels, posé et relevé par un technicien Certibiocide. Il agit en plusieurs jours.' },
        { t: 'Près du potager ou des poules : l’Ekomille', x: 'Un [piège multicapture](/services/deratisation-ecologique) qui enchaîne les prises sans raticide, adapté aux abords d’un jardin nourricier.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à Périgny : ce que vous obtenez avec notre société de dératisation',
      items: [
        { t: 'Un diagnostic qui commence dehors', x: 'Dans un village ouvert sur les champs, la façade en dit plus que la cuisine. Nous la regardons en premier.' },
        { t: 'Un nom sur le rongeur', x: 'Souris, mulot ou rat : le traitement est choisi après l’identification, jamais avant.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’usage des produits professionnels, et chacun de nos intervenants le détient.' },
        { t: 'Des trous réellement bouchés', x: 'Mortier, inox, cuivre ou grillage selon l’endroit, avec la liste des points traités.' },
        { t: 'Un montant connu avant d’ouvrir la porte', x: 'Le devis est gratuit, fondé sur vos photos ou sur une visite.' },
        { t: 'La discrétion dans un village où tout se voit', x: 'Un véhicule banalisé peut être demandé au moment de la prise de rendez-vous.' },
      ],
    },
    attente: {
      titre: 'Souris repérée à Périgny : que faire d’ici notre passage ?',
      faire: [
        'Mettre **graines, croquettes et farine** dans du métal, du verre ou un bidon épais.',
        'Garder la porte entre **garage et maison** fermée, un boudin en bas.',
        'Photographier **crottes, trous et emballages rongés**.',
        'Dégager l’accès à la **trappe du vide sanitaire** et aux combles.',
        'Écarter le **bois de chauffage** du mur de la maison.',
      ],
      eviter: [
        'Passer un **coup de balai** ou d’aspirateur sur les crottes sèches.',
        'Répandre des **grains empoisonnés** au garage ou dans la haie.',
        'Injecter de la **mousse expansive** dans le trou : elle se ronge et masque l’accès.',
        'Déplacer les **cartons du garage** vers la maison.',
        'Relâcher l’animal **au bout de la rue**.',
      ],
      note: 'Si vous tenez à poser un piège dès ce soir, contre le mur et hors de portée des enfants, suivez [ces conseils d’emplacement](/blog/ou-poser-piege-a-souris), puis dites-nous où il se trouve.',
    },
    tarifsIntro: 'Le traitement d’un appartement est proposé dès 120 € TTC. À Périgny, où trois logements sur quatre sont des maisons, le devis tient surtout compte des annexes : garage, vide sanitaire, combles, remise. Il est gratuit et peut se faire sur photos.',
    garantie: {
      titre: 'Périgny : si une souris revient dans l’année',
      paras: [
        'Un joint a pu céder, un artisan percer un nouveau passage, une porte de garage se dérégler. La maison bouge, et les champs voisins envoient chaque automne de nouvelles candidates. Notre garantie d’un an prévoit ce cas : vous nous appelez, nous revenons sur les pièces traitées et cherchons ce qui a changé.',
        'Gardez l’attestation et la liste des ouvertures fermées. Elles permettent au technicien de comparer l’état de la maison avec celui de la première visite et de trouver plus vite la faille.',
      ],
    },
    pros: {
      titre: 'Exploitations, écoles et commerces de Périgny : prévenir les souris toute l’année',
      intro: 'Un professionnel ne peut pas attendre l’automne pour réagir. Nous mettons en place une surveillance légère, renforcée au moment des récoltes, avec un document à présenter en cas de contrôle.',
      items: [
        { t: 'Bâtiments agricoles et stockage', x: 'Postes numérotés autour des réserves de grain et de semences, relevés rapprochés après la récolte, colmatage des bas de portail.' },
        { t: 'Écoles et restauration des enfants', x: 'La commune a une école maternelle et une école élémentaire (Wikipédia). Sur demande du gestionnaire, nous passons hors présence des élèves, avec des dispositifs fermés à clé.' },
        { t: 'Métiers de bouche', x: 'Contrôle de la réserve, des livraisons et du local à déchets, registre tenu à jour pour répondre au règlement (CE) 852/2004.' },
        { t: 'Bailleurs et agences', x: 'Vérification d’une maison vide entre deux occupants, traitement si nécessaire et attestation remise avec les clés.' },
      ],
    },
    prevention: {
      titre: 'Garder les souris dehors à Périgny : le calendrier d’une maison de village',
      items: [
        { t: 'Au printemps', x: 'Videz la remise, jetez les vieux cartons, lavez les étagères du garage et taillez le lierre au ras du sol.' },
        { t: 'Avant les récoltes', x: 'Testez chaque seuil et chaque grille avec un crayon. S’il passe, il faut reboucher.' },
        { t: 'À l’automne', x: 'Rentrez les graines, ramassez les feuilles contre la façade, posez un piège témoin près de la porte de garage.' },
        { t: 'En hiver', x: 'Écoutez les combles le soir, regardez derrière la chaudière, gardez la nourriture des oiseaux loin des fenêtres.' },
        { t: 'Après des travaux', x: 'Climatisation, fibre, chauffe-eau : tout nouveau percement doit être scellé au mortier le jour où il est fait.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Périgny (94520) : nous joindre sept jours sur sept',
      paras: [
        'Certaines situations n’attendent pas : une souris dans la chambre d’un nourrisson, une odeur de brûlé près d’une gaine mordue, une cuisine collective qui ouvre le lendemain. Coupez le courant du circuit concerné s’il y a un fil à nu, puis appelez : l’**urgence** passe avant les visites de contrôle.',
        'Le **07 68 07 72 19** et WhatsApp fonctionnent aussi le soir et le week-end. Dites-nous si vous habitez le village, une sente ou un chemin, si la maison a des dépendances et si des animaux y vivent : l’exterminateur arrive avec le bon matériel et peut lancer le traitement dès cette première visite.',
      ],
    },
    mairieNote: 'Des souris prolifèrent depuis une parcelle à l’abandon ou un bâtiment vide de Périgny ? Parlez-en d’abord au propriétaire, par écrit. Sans réponse, la mairie peut être alertée : elle veille à la salubrité sur le territoire communal, mais ne traite pas les maisons privées.',
  },
}
export default fiche
