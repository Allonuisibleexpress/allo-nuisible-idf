import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Thiais (refonte du 19/12/2026). Faits sur la ville : dossier maquettes/outils/derat-blocs/dossiers/thiais.txt
// (extrait Wikipédia) et infos.py ; faits sur la souris : lib/refonte-souris-commun.ts.
// Voisines : Vitry-sur-Seine, Choisy-le-Roi, Rungis, Chevilly-Larue, Orly (extrait « Communes limitrophes ») ;
// Paray-Vieille-Poste, limitrophe, n’a pas de page souris. Photos : 2 inédites (église et rue de Grignon, sentier
// Jean-Jaurès) ; 3 reprises faute d’autre photo pour le secteur (RD7 et pavé de Grignon : cafards ; cimetière : puces).
const GEO = geo('94073', 'Thiais')
const WIKI = wiki('Thiais', 'relief en trois milieux, quartiers IGN, cimetière parisien, Grands Champs, Grignon, jardins ouvriers, patrimoine, transports, climat')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Réserves des boutiques de Belle Épine, caves des Grands Champs, celliers du vieux village, cabanons des jardins ouvriers de Grignon : à Thiais, la souris domestique change de décor d’un quartier à l’autre sans changer d’habitudes. Notre technicien la suit de crotte en crotte jusqu’à son gîte, la piège sur ses trajets et ferme ses entrées de 6 mm.',
  societe: {
    titre: 'Société de dératisation à Thiais (94320) : plateau, coteau et vallée, trois terrains pour la souris',
    paras: [
      'Selon l’Insee, **32 918 habitants** se partagent les **6,42 km²** de Thiais. Wikipédia la décrit étagée en **trois milieux**. En haut, le **plateau de Longboyau**, ancienne terre de cultures, porte désormais les zones commerciales, le **cimetière parisien** et les immeubles des **Grands Champs**. À mi-pente, le **coteau** a vu naître la paroisse, puis des lotissements dans les années 1980. En bas, la **vallée alluviale** et ses sols de sable, où la ville s’est étendue plus tard, mène jusqu’à **Grignon**.',
      'Ce petit rongeur se contente de peu. Une fente de **6 mm** lui livre passage, quelques fibres de papier, de laine isolante ou de tissu lui servent à bâtir un nid, et l’humidité de ses repas lui épargne de chercher un point d’eau, rapporte l’université de Californie. Il vit dans un cercle étroit, rarement plus de **9 mètres** autour du gîte. Pour notre **société de dératisation**, la conclusion tombe d’elle-même : la souris qui traverse votre cuisine habite à côté, et tout traitement sérieux commence par la recherche de ce refuge.',
      'Nos techniciens **Certibiocide** rayonnent depuis **Saint-Maurice** et viennent à Thiais 7j/7, soirs et week-ends compris. Si les crottes dépassent nettement le demi-centimètre, pensez plutôt au rat et consultez la [dératisation à Thiais](/deratisation/thiais). Des piqûres aux chevilles après le passage d’un rongeur dans la cave ? Voyez notre page [puces à Thiais](/puces/thiais). Et quand un logement saturé d’objets sert de garde-manger aux souris, un [nettoyage Diogène à Thiais](/nettoyage-diogene/thiais) passe avant le piégeage.',
    ],
  },
  chiffres: [
    { valeur: '5 124 hab/km²', texte: 'à Thiais d’après l’Insee, entre les immeubles du plateau et les maisons du coteau : deux manières de loger, deux manières pour une souris de passer chez le voisin, par une gaine commune ou par un mur mitoyen.', source: GEO },
    { valeur: '3 milieux', texte: 'distingués par Wikipédia (le plateau, la pente vers la Seine, la plaine sableuse) : un dératiseur n’y cherche pas la souris aux mêmes endroits, réserve en haut, cave à mi-hauteur, abri de jardin en bas.', source: WIKI },
    { valeur: '40 sorties', texte: 'quotidiennes au maximum pour une souris, avec deux pics, à la tombée du jour et à l’approche de l’aube (université du Nebraska) : un va-et-vient incessant entre son nid et votre placard.', source: NEBRASKA_G1105 },
    { valeur: '5 à 6 semaines', texte: 'et le souriceau est adulte ; chaque femelle enchaîne 5 à 10 mises bas par an, note l’université de Californie. Laisser filer un hiver revient à héberger plusieurs générations.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Thiais : de Belle Épine à Grignon, cinq secteurs à la loupe',
    intro: 'L’IGN répartit les quartiers thiaisiens ainsi : au nord **Fosse Bazin**, **Baudemons**, **Savats** ; au centre **Prevote**, **Nefliers**, **Martray**, **Saules** ; **Belle Épine** à l’ouest ; **Pressoir** et **Pavé de Grignon** côté est ; **Coulon** au sud (Wikipédia). Nous les regroupons ici en cinq paysages.',
    zones: [
      {
        nom: 'Belle Épine, Thiais-Village et la RD7',
        texte: 'L’ancienne nationale 7, devenue **RD7**, sert de frontière occidentale à Thiais. De ce côté, deux centres commerciaux, **Belle Épine** et **Thiais-Village**, composent avec le marché international de Rungis, les entrepôts du **Senia** et l’aéroport un pôle économique de premier plan pour le Val-de-Marne, selon Wikipédia. Derrière les vitrines, la souris trouve ce qu’elle aime : cartons empilés, palettes, dessus de faux plafonds, locaux à déchets des restaurants. Un colis de denrées accepté sans coup d’œil peut suffire à en introduire une.',
        photo: photoVille('thiais', 'rd7-belle-epine.jpg', 'La route départementale 7 et ses voies, photographiée depuis la passerelle de Belle Épine', 'La **RD7** depuis la passerelle de Belle Épine : de part et d’autre, réserves et quais où une souris peut voyager à l’abri d’un carton de marchandises.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_D7_vue_depuis_Passerelle_Belle_%C3%89pine_-_Thiais_(FR94)_-_2021-12-31_-_1.jpg'),
      },
      {
        nom: 'Le plateau : cimetière parisien et Grands Champs',
        texte: 'Le **cimetière parisien**, aménagé en 1929, couvre une portion du plateau ; une station du T7 porte son nom, accolé à celui d’**Auguste Perret**. À proximité, les **Grands Champs** vivent un projet de renouvellement urbain appuyé par l’agence nationale chargée de ces opérations. Dans ces immeubles collectifs, la souris s’installe d’abord en bas : caves bourrées de cartons, local à ordures, gaines techniques où passent tuyaux et câbles. Elle remonte ensuite vers les cuisines par les colonnes. Pour que le résultat tienne, le traitement se décide pour tout le bâtiment, en accord avec le bailleur, et non pour le seul appartement qui a donné l’alerte.',
        photo: photoVille('thiais', 'cimetiere-parisien.jpg', 'Allée rectiligne plantée d’arbres au cimetière parisien de Thiais', 'Une allée du **cimetière parisien**, sur le plateau : pour la souris domestique, les sous-sols chauffés des immeubles voisins comptent bien davantage que ces rangées d’arbres.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_A_Cimeti%C3%A8re_Parisien_Thiais_-_Thiais_(FR94)_-_2024-08-31_-_1.jpg'),
      },
      {
        nom: 'Le vieux village sur le coteau',
        texte: 'Sur la pente, le cœur historique garde son église **Saint-Leu-Saint-Gilles**, classée parmi les monuments historiques, l’hôtel de ville de 1884 reconverti en **Académie des Arts** sur la place du Général-Leclerc, et une **fontaine-lavoir** rue Robert-Laporte. Brûlé en 1652 pendant la Fronde, le bourg s’est peuplé après 1815 de maisons de campagne bâties par des notables parisiens (Wikipédia). Dans une demeure de cet âge, la souris profite des défauts que creuse le temps : mortier qui s’égrène, soupirail sans grille, marche de cave descellée, plancher qui joue.',
        photo: photoVille('thiais', 'eglise-rue-de-grignon.jpg', 'Carte postale ancienne de l’église et de la rue de Grignon à Thiais', 'L’église et la **rue de Grignon** sur une carte postale ancienne : dans une maison de ce temps-là, la moindre fissure du soubassement devient une porte pour la souris.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Thiais.Eglise_et_rue_de_Grignon.jpg'),
      },
      {
        nom: 'Les lotissements et leurs sentiers',
        texte: 'La décennie 1980 a vu pousser sur le coteau deux ensembles de pavillons, **La Vallée verte** et **Green Valley** (Wikipédia). Ailleurs dans la commune, d’étroits passages comme le **sentier Jean-Jaurès** se faufilent entre grillages, murets et potagers. Haies, abris, garages et terrasses composent pour la souris une route couverte jusqu’au pied des maisons. Elle y pénètre par le bas : grille d’aération du vide sanitaire, porte de garage qui ne touche pas le sol, gaine électrique mal scellée. Un sac de graines au garage la retient ensuite tout l’hiver.',
        photo: photoVille('thiais', 'sentier-jean-jaures.jpg', 'Le sentier Jean-Jaurès entre une clôture grillagée et un muret ajouré à Thiais', 'Le **sentier Jean-Jaurès**, entre grillage et muret ajouré : haies et potagers offrent un couloir discret jusqu’aux garages des pavillons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Jean_Jaur%C3%A8s_-_Thiais_(FR94)_-_2022-04-11_-_1.jpg'),
      },
      {
        nom: 'Grignon et la vallée de la Seine',
        texte: 'Au sud, la commune possède la moitié nord de **Grignon**, hameau mentionné depuis le Moyen Âge, dont Orly détient l’autre partie. On y a cultivé jusqu’aux années 1980, date où ont fermé la dernière ferme et les serres maraîchères. Restent les **jardins ouvriers** du quartier et, sur les terres sableuses de la vallée, les cités des **Vergers de Grignon** (Wikipédia). Cabanons remplis de semences, composteurs, sacs de terreau : une souris y traverse l’hiver sans manquer de rien. Des galeries creusées dans la terre trahissent en revanche un rat, affaire de la [dératisation à Thiais](/deratisation/thiais).',
        photo: photoVille('thiais', 'rue-du-pave-de-grignon.jpg', 'Mur de pierre continu longeant les maisons de la rue du Pavé-de-Grignon, à Thiais', 'La **rue du Pavé-de-Grignon** et son grand mur de pierre : au pied de ces vieilles maçonneries, un interstice de quelques millimètres laisse filer une souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pav%C3%A9_Grignon_-_Thiais_(FR94)_-_2022-04-14_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Thiais : l’identifier, elle et ses indices, en 4 photos',
    intro: 'Discrète le jour, active au crépuscule et à l’aube selon l’université du Nebraska, la souris se démasque à Thiais par ses traces, dans la réserve d’une boutique de Belle Épine comme dans le cabanon d’un jardin ouvrier. Confrontez vos indices à ces quatre images, ou envoyez-nous un cliché.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'De **13 à 18 cm** au total, queue comprise, celle-ci représentant **7,5 à 10 cm**, pour **11 à 30 g** sur la balance (chiffres de l’université de Californie et de Wikipédia). Pelage gris-brun, grandes oreilles, petits yeux : un jeune rat peut prêter à confusion, mais il a la tête et les pattes plus fortes. Une photo bien nette lève le doute ([différencier rat et souris](/blog/rat-ou-souris-comment-reconnaitre)).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique**, celle qui file sous un meuble en un éclair, aussi bien dans un immeuble des Grands Champs que dans une maison du vieux Thiais.' },
      },
      {
        nom: 'Ses crottes, l’indice le plus parlant',
        texte: 'Ce sont des grains sombres et allongés de **3 à 6 mm** ; chaque souris en produit **50 à 75** par jour (université du Nebraska), à chercher contre les plinthes, derrière la cuisinière, au fond d’un tiroir. Pas question de les balayer : la **leptospirose** a la souris pour l’un de ses rongeurs réservoirs (Santé publique France), tandis que l’université de Californie cite également la **salmonellose** et la **chorioméningite lymphocytaire** ([reconnaître les crottes](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de quelques centimes : à Thiais, nous les traquons sous l’évier, derrière le réfrigérateur et sur les rayonnages des réserves.' },
      },
      {
        nom: 'Les placards visités et le nid',
        texte: 'Sachet de riz troué, poussière de carton, confettis de papier, et cette **odeur musquée** qui saisit à l’ouverture de la porte : une souris s’est servie. Son nid ressemble à une pelote faite de papier, d’isolant ou de chiffon réduits en charpie, logée au chaud dans un recoin tranquille, sous un meuble, dans un doublage ou au fond d’un carton du garage ([souris en cuisine, les bons gestes](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Des **crottes contre la cloison**, au fond d’un placard : dans une cuisine de Thiais, nous regardons ce coin-là en même temps que l’arrière de l’électroménager.' },
      },
      {
        nom: 'Ses passages par les fentes',
        texte: 'Une ouverture de **6 mm** et plus suffit : traversée de câble, tuyau qui perce un mur, grille de vide sanitaire, jour sous une porte de garage, joint de pierre creusé. L’université du Nebraska préconise, pour les obturer, la **fibre d’inox**, le **treillis de cuivre**, le **mortier** ou un grillage dont les **mailles** ne dépassent pas 6 mm. La paille de fer, elle, rouille puis cède ([comment entrent les souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **souris glissée entre mur et pierre** : sur les vieilles façades du coteau, chaque interstice passe sous le faisceau de la lampe.' },
      },
    ],
  },
  local: {
    titre: 'Thiais vue par une souris : réserves, hiver, gares et potagers',
    paras: [
      'Thiais vit au rythme d’un grand bassin d’emploi : les deux centres commerciaux, le marché international de Rungis, la zone du Senia, et l’aéroport à quatre kilomètres au sud (Wikipédia). Pour une souris, une réserve encombrée est un hôtel, une benne mal close un buffet. Chez un commerçant, défaire les cartons dès la livraison et sortir les déchets chaque soir appartient au traitement autant que les pièges eux-mêmes.',
      'Côté climat, la typologie de Météo-France range Thiais dans l’océanique altéré : pluies faibles, notamment au printemps, et hiver froid. Quand le thermomètre baisse, la souris se rapproche d’une cave tiède, d’une chaufferie, d’un doublage de cloison. Dehors, elle dépasse rarement un an ; sous un toit, sa vie s’étire jusqu’à **deux ou trois ans** (Wikipédia). Sa reproduction ne marque aucune pause : **18 à 21 jours** de gestation, environ **5 ou 6 petits** par portée (université de Californie). Trois ou quatre individus entrés en novembre peuvent former une colonie au printemps.',
      'La ville est aussi un nœud de transports : ligne **14** aux stations Thiais-Orly et Chevilly-Larue, tramway **T7** avec cinq arrêts sur la commune ou tout près, **T9** le long de la RD5 à l’est, **RER C** au Pont de Rungis, **A86** et **RD86** au centre (Wikipédia). Là où l’on mange sur le pouce, près d’un arrêt ou d’une gare, un local à déchets laissé sans suivi devient une cantine pour la souris, qui gagne ensuite les immeubles voisins.',
      'Reste la terre. Le plateau a longtemps été cultivé, les serres maraîchères de Grignon n’ont disparu que dans les années 1980, et Thiais organise chaque septembre, depuis 1977, une **fête du jardinier amateur** (Wikipédia). Bulbes et semences entreposés au garage, composteur au fond du terrain, mangeoire à oiseaux près de la façade : voilà de quoi nourrir une souris des mois durant. Pour un pavillon, le devis suit une visite du sous-sol jusqu’au grenier.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Thiais (94320) : quatre étapes, du devis au colmatage',
    etapes: [
      { t: 'Le devis à distance', x: 'Vous nous transmettez par WhatsApp le cliché d’une crotte ou d’un emballage entamé, ou vous composez le **07 68 07 72 19** : nous reconnaissons le rongeur et donnons le prix sans nous déplacer, **dès 120 € TTC** si c’est un appartement, chiffrage sur devis pour une maison, une boutique ou les parties communes ([grille de prix](/tarifs/deratisation)).' },
      { t: 'L’inspection de chaque recoin', x: 'Avant tout traitement, notre technicien suit les indices vers le nid : dessous d’évier, plinthes, coffrages, arrière des appareils, faux plafond, cave. Toute ouverture d’au moins 6 mm est consignée. En immeuble, il visite gaines et sous-sol ; dans une maison, vide sanitaire, garage et grilles ; dans un commerce, réserve et local à déchets.' },
      { t: 'La pose du dispositif', x: 'Sur les trajets, des pièges mécaniques ou connectés vont **en paire**, sans dépasser **3 mètres** entre deux points (recommandation de l’université de Californie) ; des plaques de glu longent les murs ; des **postes verrouillés** reçoivent un appât biocide réservé aux professionnels. Vous refusez tout raticide ? Le [multicapture Ekomille](/services/deratisation-ecologique) fait le travail sans produit.' },
      { t: 'Le colmatage et le suivi', x: 'Les captures obtenues, nous condamnons les accès au mortier, au grillage fin ou au métal (inox, cuivre). Nous repassons contrôler ; un second passage a lieu si besoin ou selon ce que prévoit le devis. Le traitement s’accompagne d’une **attestation** et d’une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Thiais (94320) : cinq scénarios du quotidien',
    cas: [
      { t: 'La réserve d’une boutique du pôle commercial', x: 'Cartons entamés, crottes sur un rayonnage, une silhouette grise aperçue à la fermeture. Nous disposons des postes numérotés dans la réserve et près du local à déchets, puis bouchons les passages. Chaque visite se fait rideau baissé, et chaque relevé entre dans le registre.' },
      { t: 'Un appartement aux Grands Champs', x: 'Un paquet de biscuits troué dans le placard bas : la souris est montée de la cave en longeant la colonne d’eau. Le traitement du logement s’accompagne du scellement des jours autour des canalisations et d’un constat écrit destiné au bailleur. Sans intervention au sous-sol, une congénère reprendra le même chemin.' },
      { t: 'Une maison ancienne du vieux village', x: 'Grattements derrière le doublage, crottes dans le cellier, odeur musquée sous les combles. L’animal entre par un soupirail ou une maçonnerie fatiguée. Nous parcourons la maison de la cave au grenier, piégeons sur les trajets repérés et refermons au mortier ou au treillis de cuivre.' },
      { t: 'Le cabanon d’un jardin ouvrier de Grignon', x: 'Sachets de semences éventrés, nid de ficelle et de papier au fond d’une caisse. Le traitement du cabanon passe par des pièges sous capot, que ni enfants ni chiens ne peuvent atteindre, et nous conseillons des bidons hermétiques pour les graines. Des trous dans la terre désigneraient plutôt un rat.' },
      { t: 'Le restaurant ou la boulangerie du centre', x: 'Le règlement (CE) 852/2004 demande aux professionnels de l’alimentation des procédures écrites contre les nuisibles. Nous mettons en place un réseau de postes numérotés, consignons chaque contrôle et délivrons une attestation à montrer aux inspecteurs, avec des visites calées hors service.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Thiais : bailleur, syndic ou occupant, qui prend la facture en charge ?',
    paras: [
      'Deux textes cadrent la location : l’article 6 de la loi du 6 juillet 1989, qui veut un logement remis sans infestation d’espèces nuisibles ni parasites, et la fiche de service-public.fr sur la décence, qui exclut la présence d’animaux nuisibles. Des souris dès l’emménagement ou dans les semaines qui suivent ? Adressez un courrier au bailleur, photos datées en pièce jointe, afin qu’il commande et règle le traitement.',
      'Sous un immeuble, la cave, le local à ordures, le parking et les gaines sont communs. Leur dératisation se commande par le syndic ou le bailleur ; service-public.fr la classe parmi les charges récupérables, refacturées aux locataires. Prévenez aussi le gardien et vos voisins de palier.',
      'Si la maison vous appartient, la facture vous revient ; si vous exploitez un commerce, il vous faut prouver vos mesures de lutte. Notre attestation recense les pièces traitées et les entrées refermées, utile pour appuyer une réclamation ou répondre à un contrôle. Les règles en détail : [qui paie face aux nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour un appartement de Thiais envahi par les souris ?', a: '**Dès 120 € TTC**, studio ou grand logement. Maisons à sous-sol, boutiques et parties communes ont droit à un chiffrage gratuit, sur photo ou après un passage. Vous connaissez toujours le montant avant notre venue ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Une souris un samedi soir à Thiais : pouvez-vous venir en urgence ?', a: 'Oui, nous travaillons 7j/7, soirées et week-ends compris. Nourrisson dans la pièce, restaurant inspecté le lendemain, câbles grignotés près du compteur : racontez-nous tout au téléphone ou sur WhatsApp ; l’équipe de Saint-Maurice vous propose une heure de passage et un tarif.' },
    { q: 'Des souris dans les caves des Grands Champs : qui doit agir ?', a: 'Le bailleur ou le syndic, puisque ces caves sont des parties communes : prévenez-le par écrit, clichés à l’appui. De votre côté, débarrassez la cave des cartons et textiles posés au sol et gardez les aliments dans du verre ou du métal. Si le sous-sol n’est pas traité en entier, les souris reviendront par les gaines.' },
    { q: 'Les travaux de réaménagement des Grands Champs changent-ils quelque chose pour les souris ?', a: 'Ils offrent une occasion : caves vidées et réseaux rouverts, c’est le moment de faire reboucher gaines et trappes. Signalez au bailleur toute trace de rongeur pendant le chantier, pour que le traitement précède la fermeture des coffrages.' },
    { q: 'Je tiens une boutique à Belle Épine ou à Thiais-Village : que dois-je prévoir contre les souris ?', a: 'Une surveillance permanente dans la réserve et près du local à déchets, un registre et une attestation. Si vous vendez des denrées, le règlement 852/2004 vous oblige à suivre des procédures contre les nuisibles. Nos visites ont lieu boutique fermée, pour ne pas gêner la clientèle.' },
    { q: 'Notre entrepôt près du Senia reçoit des palettes chaque jour : comment éviter les souris ?', a: 'Contrôlez les livraisons à la réception, stockez les marchandises sur des étagères décollées du mur et évacuez les emballages vides au fil de l’eau. Notre traitement repose sur des postes sécurisés le long des murs et près des quais, avec un plan numéroté et des relevés réguliers.' },
    { q: 'J’ai un cabanon aux jardins ouvriers de Grignon : comment protéger mes graines ?', a: 'Gardez semences, bulbes et engrais organiques dans des bidons ou des boîtes en métal, posez sur une étagère ce qui traîne par terre et fermez au grillage fin toute fente de plus de 6 mm. Oubliez la paille de fer, qui rouille. Si un piégeage s’impose, il tiendra compte des enfants et des chiens de passage.' },
    { q: 'Ma maison du vieux Thiais a une cave : par où les souris entrent-elles ?', a: 'En règle générale par le niveau le plus bas : soupirail dépourvu de grille, porte de cave qui baille, joint creusé, conduite qui traverse la maçonnerie. Six millimètres leur suffisent. Notre technicien inspecte chaque façade et chaque pièce, puis referme au mortier ou au treillis métallique.' },
    { q: 'Notre pavillon de la Vallée verte a un vide sanitaire : faut-il le faire inspecter ?', a: 'Oui, c’est un point de passage classique. Une grille d’aération cassée ou une gaine mal scellée y laisse entrer la souris, qui remonte ensuite par les traversées de tuyaux. Le traitement d’un pavillon commence là : grilles contrôlées puis doublées d’un grillage fin, garage et bas de portes vérifiés.' },
    { q: 'J’habite près du cimetière parisien : les souris viennent-elles de là ?', a: 'Rien ne permet de l’affirmer. La souris domestique se fixe là où abri et nourriture se trouvent à quelques mètres : cave, garage, cuisine. Ce sont donc les entrées de votre logement que vise notre traitement.' },
    { q: 'Pour la fête du jardinier amateur, je stocke des graines au garage : est-ce un risque ?', a: 'Oui, si elles restent dans des sachets en papier ou en plastique fin, que la souris perce sans effort. Préférez des boîtes métalliques ou des bocaux, posés sur une étagère.' },
    { q: 'Et si je relâchais ma souris capturée vivante au parc de l’Europe ?', a: 'Elle risque de revenir : l’université de Californie a constaté qu’à 800 mètres ou moins de son point de capture, une souris retrouve le chemin du logis ; lâchée dans un parc, elle a toutes les chances de s’inviter chez vous ou chez un voisin. Un piège vivant ne sert que si l’on bouche les accès juste après la capture.' },
    { q: 'Comment être sûr que ces petites crottes noires viennent d’une souris ?', a: 'Une longueur de 3 à 6 mm, un alignement le long des plinthes ou un dépôt au fond d’un tiroir désignent la souris, qui en sème 50 à 75 chaque jour (université du Nebraska) ; celles du rat sont bien plus volumineuses. Photographiez-les près d’une pièce et transmettez-nous le cliché.' },
    { q: 'Comment nettoyer sans s’exposer les crottes trouvées dans un placard ?', a: 'Voici le protocole des CDC américains : aérer la pièce 30 minutes, mettre des gants, imbiber les crottes d’une solution d’un volume de Javel pour neuf volumes d’eau, patienter 5 minutes, ramasser avec un essuie-tout et fermer le sac. Ni balai, ni aspirateur ([prévenir la leptospirose](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Ça gratte dans le plafond au petit matin : est-ce une souris ?', a: 'C’est plausible : l’université du Nebraska situe son pic d’activité au lever du jour et à la tombée de la nuit, avec jusqu’à 40 sorties quotidiennes. Un faux plafond ou un doublage garni d’isolant peut abriter son nid. Nous repérons ses points de sortie avant d’y poser les pièges ([la souris derrière les murs](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Des fils rongés par une souris peuvent-ils provoquer un incendie ?', a: 'C’est un danger réel d’après l’université de Californie : en entaillant la gaine des câbles, dans les combles, les faux plafonds ou derrière les appareils, la souris met le conducteur à nu. Nous signalons ces dégâts pendant l’inspection, à faire vérifier ensuite par un électricien.' },
    { q: 'Les boîtiers à ultrasons et la paille de fer suffisent-ils ?', a: 'Pas vraiment. Pour l’université de Californie, l’apport des ultrasons reste très limité ([ce que valent les ultrasons](/blog/ultrasons-anti-rongeurs-efficaces)). Quant à la paille de fer, elle rouille et la souris finit par passer ; mortier, cuivre ou inox résistent bien mieux. La solution passe par le nid trouvé puis les trous bouchés.' },
    { q: 'Au bout de combien de temps serai-je débarrassé des souris ?', a: 'Cela dépend de la population et du nombre d’accès. Les premières prises arrivent parfois dès la nuit suivant la pose, alors que l’appât d’un poste met plusieurs jours à agir (université de Californie). Au contrôle, nous vérifions que plus rien n’est capturé ni consommé, un second passage étant prévu si besoin ; le colmatage ferme la porte aux suivantes.' },
    { q: 'Travaillez-vous aussi dans les communes qui bordent Thiais ?', a: 'Oui. Nos pages voisines : [souris à Vitry-sur-Seine](/souris/vitry-sur-seine) côté nord, [à Choisy-le-Roi](/souris/choisy-le-roi) côté est, [à Rungis](/souris/rungis) et [à Chevilly-Larue](/souris/chevilly-larue) à l’ouest, [à Orly](/souris/orly) au sud. Le reste du département est sur la page [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Que garantissez-vous et comment demander un devis ?', a: 'Notre garantie court **un an** : souris revenue dans une pièce traitée, nous repassons et recommençons le traitement. Le devis ne coûte rien : téléphonez au **07 68 07 72 19** ou postez une photo sur WhatsApp. Sur simple demande, la camionnette arrive sans logo.' },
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
      titre: 'Souris à Thiais (94320) : l’essentiel en 7 points',
      points: [
        '**Dès 120 € TTC** l’appartement ; maison, boutique ou parties communes chiffrées gratuitement sur devis ([nos prix](/tarifs/deratisation)).',
        '**Six millimètres** d’ouverture suffisent à une souris : nous fermons chaque accès repéré, une fois les captures faites.',
        '**Le gîte est à deux pas** : la souris reste en général dans les 9 mètres autour de son nid.',
        '**Aux Grands Champs** comme dans toute résidence, caves et gaines sont l’affaire du bailleur ou du syndic.',
        '**Sur le coteau et à Grignon**, nous regardons d’abord le vide sanitaire, le garage, la cave et le cabanon.',
        '**Quatre outils** selon le lieu : pièges, glu, postes verrouillés, multicapture sans raticide.',
        '**Sept jours sur sept**, en soirée aussi : techniciens Certibiocide, attestation, garantie d’un an.',
      ],
    },
    barometre: 'Taille, portées, rayon d’action, nombre de crottes : chaque valeur affichée ici renvoie à une source publique nommée. Le détail de nos méthodes : [traiter les souris en Île-de-France](/services/souris).',
    interventionNote: 'Un chantier réel, photo après photo : [la capture d’une souris à la glu dans le 11e arrondissement](/blog/souris-plaque-engluee-paris-11). Pour tendre vous-même un piège de surveillance : [les meilleurs emplacements](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Comment nous éliminons les souris à Thiais : cinq outils complémentaires',
      intro: 'On ne protège pas de la même façon la réserve d’une boutique, la cave d’un grand ensemble et le cabanon d’un jardin ouvrier. Pour l’élimination des souris à Thiais, notre dératiseur dispose de cinq outils.',
      items: [
        { t: 'Le piège mécanique ou connecté', x: 'Toujours en binôme sur le trajet, jamais à plus de 3 mètres du suivant. Le modèle connecté prévient d’une prise à distance : utile là où personne ne passe chaque jour, entrepôt ou cave.' },
        { t: 'La plaque engluée', x: 'Posée à plat le long de la paroi que suit la souris, contrôlée à chaque passage, et uniquement hors d’atteinte des petits et des animaux.' },
        { t: 'Le poste d’appâtage sécurisé', x: 'Boîte cadenassée que remplit un technicien **Certibiocide**, avec un biocide professionnel dont l’effet se fait sentir en quelques jours ; nous l’employons en sous-sol, en réserve et sur les quais.' },
        { t: 'Le multicapture sans raticide', x: 'Le [dispositif Ekomille](/services/deratisation-ecologique) capture sans aucun produit : une réponse pour un potager, une école, un foyer avec chat ou chien.' },
        { t: 'Le colmatage des accès', x: 'Ce qui fait durer le résultat : mortier, grillage à mailles de 6 mm, cuivre ou inox, conformément aux conseils de l’université du Nebraska.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de dératisation à Thiais : six arguments',
      items: [
        { t: 'Un prix connu d’avance', x: 'Annoncé sur photo ou au téléphone : dès 120 € TTC l’appartement, devis gratuit ailleurs.' },
        { t: 'Un dératiseur qui enquête', x: 'Avant tout traitement, il cherche où dort la souris, par où elle circule et ce qu’elle mange.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide est obligatoire pour manipuler les biocides professionnels ; toute notre équipe le détient.' },
        { t: 'Des accès refermés', x: 'Chaque trou repéré est bouché une fois les prises obtenues : la place ne reste pas libre pour la suivante.' },
        { t: 'Une attestation utile', x: 'Remise au bailleur, au syndic ou au service d’hygiène, elle liste les entrées découvertes et les pièces traitées.' },
        { t: 'Une équipe proche, même en urgence', x: 'Basée à Saint-Maurice, joignable chaque jour de la semaine, discrète grâce à un véhicule banalisé sur demande.' },
      ],
    },
    attente: {
      titre: 'En attendant notre technicien à Thiais : les bons gestes et les faux pas',
      faire: [
        'Transvaser pâtes, riz, céréales et croquettes dans des contenants de **verre** ou de **métal** bien fermés.',
        'Vider la **poubelle** de la cuisine chaque soir.',
        'Photographier quelques **crottes** à côté d’une pièce, pour faciliter le chiffrage.',
        'Tenir un petit **carnet** : pièce, heure, bruit ou crotte observés.',
        'Rendre accessibles l’**évier**, le placard de la chaudière, le garage et la cave.',
      ],
      eviter: [
        'Aspirer ou balayer les **crottes** sans les avoir humidifiées.',
        'Colmater les trous **avant** notre venue : nous devons repérer les trajets.',
        'Éparpiller des **granulés achetés en grande surface**, qu’un enfant pourrait ramasser.',
        'Laisser la **gamelle** de l’animal pleine jusqu’au matin.',
        'Compter sur un **appareil à ultrasons** pour régler l’affaire.',
      ],
      note: 'Vous venez de croiser une souris près du frigo ? Les premiers réflexes tiennent en une page : [souris dans la cuisine, que faire](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'À Thiais, trois éléments font le prix : la nature du lieu (appartement, maison avec sous-sol, boutique, entrepôt, parties communes), la surface touchée et le nombre d’accès à condamner. Comptez dès 120 € TTC pour un appartement ; le reste se chiffre gratuitement sur devis.',
    garantie: {
      titre: 'Une souris de retour à Thiais ? Ce que couvre notre garantie',
      paras: [
        'Une souris qui revient a presque à coup sûr profité d’un accès resté libre : orifice caché derrière un meuble fixé au mur, gaine commune, grille de vide sanitaire, cave mitoyenne jamais traitée.',
        'Durant **douze mois**, nous revenons sur place, cherchons la faille et reprenons le traitement des pièces prévues au devis. Quand la source est commune à l’immeuble, notre rapport écrit pèse dans vos échanges avec le syndic ou le bailleur.',
      ],
    },
    pros: {
      titre: 'Boutiques, entrepôts et résidences de Thiais : un suivi contre les souris',
      intro: 'Marchandise perdue, câbles abîmés, contrôle d’hygiène raté : nous réglons le rythme des visites sur votre activité.',
      items: [
        { t: 'Commerces et restauration', x: 'Réseau de postes repérés sur plan, registre tenu à jour, attestation, visites en dehors du service : en conformité avec le 852/2004.' },
        { t: 'Entrepôts et logistique', x: 'Contrôle des quais, des réserves et des palettes, plan de postes le long des murs et relevés réguliers.' },
        { t: 'Bailleurs et syndics', x: 'Caves, locaux à ordures et gaines traités ensemble, avec un compte rendu zone par zone.' },
        { t: 'Établissements recevant du public', x: 'Écoles, salles, équipements culturels : visites hors des heures d’accueil, postes hors de portée.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder votre logement de Thiais fermé aux souris',
      items: [
        { t: 'Les accès', x: 'Un coup d’œil régulier aux bas de murs, aux traversées de conduites et aux grilles ; tout orifice de 6 mm et plus se rebouche.' },
        { t: 'Les provisions', x: 'Boîtes hermétiques, graines et semences dans du métal, gamelles ramassées le soir.' },
        { t: 'Les déchets', x: 'Sacs noués, bacs fermés, local à ordures propre : signalez au gardien un conteneur cassé.' },
        { t: 'Le garage et la cave', x: 'Moins de cartons et de textiles posés au sol, davantage d’étagères et de caisses fermées.' },
        { t: 'Le jardin', x: 'Composteur fermé, bois de chauffage éloigné de la façade, mangeoire à oiseaux loin des murs.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Thiais (94320) : un exterminateur joignable 7 jours sur 7',
      paras: [
        'Un rongeur près d’un berceau, des crottes sur l’inox d’une cuisine professionnelle la veille d’une visite des services d’hygiène, une gaine entaillée derrière le tableau électrique : nous traitons ces **urgences** en priorité, soirées et week-ends compris.',
        'Composez le **07 68 07 72 19** ou envoyez une image sur WhatsApp : prix et rendez-vous vous sont donnés rapidement. Le technicien part de Saint-Maurice équipé de pièges, de postes à clé et de quoi colmater : l’élimination démarre dès la première visite.',
      ],
    },
    mairieNote: 'À Thiais, signalez d’abord une invasion de souris en immeuble au bailleur ou au syndic. Si un logement abandonné ou une parcelle encombrée du voisinage entretient le problème malgré vos courriers, vous pouvez alerter la mairie, compétente en matière d’hygiène et de salubrité.',
  },
}
export default fiche
