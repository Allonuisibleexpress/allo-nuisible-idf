// Fourmis à Sucy-en-Brie (94370) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94071 : 27 764 habitants, 10,39 km², 2 672 hab/km²) ; extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/sucy-en-brie.txt (rupture du plateau de Brie, 35 % d’espaces verts, forêt de Notre-Dame et
// Bruyères, forages des Bruyères et du marais, Morbras, ru de la Fontaine de Villiers, Grand-Val, bassin de rétention près de la gare,
// climat, parcs, Fort, Rond d’or, logements 2022 : 51,5 % de maisons, 48,1 % d’appartements, église Saint-Martin citée en 811,
// censier de 1412, enceinte de 1544, restauration du bourg de 2018 à 2021).
// Voisines : Saint-Maur-des-Fossés, La Queue-en-Brie et Santeny (rubrique « Communes limitrophes »), Ormesson-sur-Marne (Morbras) et
// Noiseau (ru de la Fontaine de Villiers) d’après l’extrait de Sucy ; Chennevières-sur-Marne d’après l’extrait de Chennevières.
// Photos : les 16 photos de la ville servent déjà aux pages cafards, puces, souris ou chenilles ; choix de cinq secteurs distincts, dont
// quatre photos utilisées une seule fois ailleurs (église Saint-Martin, fort de Sucy, chemin du Parc-aux-Bœufs, lac du Grand-Val) et la
// cité de la Fosse-Rouge, seule vue de résidence collective avec celle du Parc-de-la-Chênaie (déjà prise deux fois aussi).
// Écartés par prudence : altitudes et surface du bois (absentes de l’extrait), nombre de logements de la Fosse-Rouge et quartier de la
// Procession (hors extrait), surfaces des parcs (vides dans l’extrait), personnes nommées (toponymie, histoire), sociétés de transport,
// part de logements sociaux et part de propriétaires (chiffres datés), dates de crues, 85 % du parc postérieur à 1949 (donnée de 2006).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94071', 'Sucy-en-Brie')
const WIKI_SUCY = wiki('Sucy-en-Brie', 'plateau de Brie et coteau, espaces verts, forêt de Notre-Dame, sols des Bruyères et du marais, Morbras et Grand-Val, climat, parcs, quartiers, logement, transports, histoire')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'À Sucy-en-Brie, la forêt de Notre-Dame occupe le haut du plateau, le Morbras creuse son vallon au nord et le coteau glisse vers la Marne. Une habitation sur deux possède son bout de terrain : la fourmi qui grimpe à votre évier arrive donc d’abord, en règle générale, du dehors. Nous commençons par lui donner un nom, puis nous suivons sa route jusqu’à la reine.',
  societe: {
    titre: 'Sucy-en-Brie (94370) et ses lisières : les fourmis vues par notre société de désinsectisation',
    paras: [
      'Le recensement relayé par geo.api.gouv.fr compte **27 764 Sucyciens** répartis sur **10,39 km²**, d’où une densité de **2 672 hab./km²**. Wikipédia situe la commune à l’endroit où le plateau briard se casse en surplomb de la Marne. La partie est se cache sous la forêt domaniale de Notre-Dame, le nord est entaillé par le Morbras, et au pied du coteau s’étend une ancienne zone de marais, asséchée depuis. Parcs et bois couvrent **35 % du territoire**.',
      'Côté habitat, Sucy se coupe en deux moitiés presque égales : **51,5 %** de maisons, **48,1 %** d’appartements (Wikipédia, 2022). Une **société de désinsectisation** y rencontre ainsi deux métiers. Le premier se joue autour des pavillons, entre terrasses, haies, cabanons et vides sanitaires. Le second se joue dans les immeubles chauffés du Fort et des quartiers du Rond d’or, où une fourmi jaune pâle peut passer l’hiver sans jamais sortir.',
      'Basée à **Saint-Maurice**, notre équipe se rend à Sucy du lundi au dimanche, tard le soir s’il le faut. Elle traite aussi les [cafards](/cafards/sucy-en-brie), les [acariens](/acariens/sucy-en-brie), les [anthrènes](/anthrenes/sucy-en-brie) et les [frelons](/destruction-nid-frelon/sucy-en-brie). Rats et mulots ont leur propre page : [dératisation à Sucy-en-Brie](/deratisation/sucy-en-brie).',
    ],
  },
  chiffres: [
    { valeur: '35 %', texte: 'de la commune est occupé par des espaces verts, d’après Wikipédia : bois, parcs d’anciens châteaux, vallon, berges. Ce sol meuble accueille des colonies discrètes, parfois installées à trois pas d’une porte de cuisine.', source: WIKI_SUCY },
    { valeur: '51,5 %', texte: 'de maisons individuelles dans le parc sucycien en 2022, selon Wikipédia. Autour d’un pavillon, seuils, baies vitrées, soupiraux et dallages forment un front continu que la fourmi longe jusqu’à trouver la faille.', source: WIKI_SUCY },
    { valeur: '28 ans et 8 mois', texte: 'pour le record de longévité d’une reine de Lasius niger en laboratoire ; dans la nature, elle atteint une vingtaine d’années. Une piste écrasée chaque matin repart donc tant qu’elle pond.', source: WIKI_LASIUS },
    { valeur: '5 à 10 jours', texte: 'suffisent en général à l’appât pour faire nettement reculer les fourmis, note l’université de Californie, alors que la disparition complète du nid se compte en semaines.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Sucy-en-Brie : bourg, Fort, Bruyères, Grand-Val et Rond d’or, cinq terrains à part',
    intro: 'Wikipédia présente une commune organisée autour de plusieurs centres de vie. La fourmi, elle, se moque des limites de quartier : elle réagit à la terre, à l’eau, au bois et à la chaleur qu’elle rencontre. Voici ce que chacun de ces cinq secteurs change à notre manière de conduire un traitement.',
    zones: [
      {
        nom: 'Le bourg ancien de Saint-Martin',
        texte: 'Le centre-ville reprend le tracé du vieux bourg ; son église Saint-Martin apparaît dès une charte de **811**. En **1544**, rapporte Wikipédia, le village fut autorisé à se clore d’une enceinte, et le cœur historique a connu une restauration de **2018 à 2021**. Maisons de pierre, caves, solives, linteaux : notre première question y porte sur le bois mouillé, qui fait le lit de la charpentière.',
        photo: photoVille('sucy-en-brie', 'eglise-saint-martin.jpg', 'Clocher et façade de l’église Saint-Martin dans le centre ancien de Sucy-en-Brie', 'Saint-Martin et son clocher : dans les vieilles maisons du centre, une **solive gorgée d’eau** suffit à loger des charpentières.', 'Mgiraud', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Sucy-en-Brie_-_%C3%89glise_Saint-Martin.jpg'),
      },
      {
        nom: 'Le Fort et sa ZAC mixte',
        texte: 'Le **Fort** est issu d’une opération de ZAC ; Wikipédia y recense un centre commercial, de l’habitat collectif, des pavillons et la piscine. On y croise donc deux profils. En rez-de-chaussée ou en maison, Tetramorium et Lasius montent des pelouses et des talus. En étage, dans un bâtiment chauffé, une ouvrière jaune de deux millimètres fait penser à la pharaon, qui naît et meurt à l’intérieur. D’où la photo avant le devis.',
        photo: photoVille('sucy-en-brie', 'fort-de-sucy.jpg', 'Entrée en pierre du fort de Sucy datée de 1879, surmontée d’un talus envahi de lierre', 'L’entrée du fort, **datée de 1879** : talus d’herbe et de lierre, terre compacte, de quoi abriter des fourmis du sol à deux rues des logements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fort_Sucy_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_2.jpg'),
      },
      {
        nom: 'Les Bruyères, pavillons sous les arbres de Notre-Dame',
        texte: 'Wikipédia place les **Bruyères** à l’intérieur même du bois de Notre-Dame, une forêt classée en ZNIEFF de type 2, avec un habitat fait de pavillons. Sous ce plateau, le forage décrit d’abord des **limons**, une argile sableuse que les ouvrières percent sans effort. Lisière, haies et gazons hébergent des colonies sans nombre ; nous n’intervenons que sur celles qui franchissent le seuil, le garage ou la véranda. Une réserve de bûches adossée au mur ou un cabanon posé sur la terre humide mérite pourtant une inspection : la charpentière y trouve son compte.',
        photo: photoVille('sucy-en-brie', 'chemin-du-parc-aux-boeufs.jpg', 'Chemin de terre ombragé longeant la lisière boisée, chemin du Parc-aux-Bœufs à Sucy-en-Brie', 'Litière de feuilles et bois mort sur le **chemin du Parc-aux-Bœufs** : le réservoir d’où les fourmis partent visiter les terrains bâtis.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Parc_B%C5%93ufs_-_Sucy-en-Brie_(FR94)_-_2022-05-02_-_2.jpg'),
      },
      {
        nom: 'Au creux du vallon : le Grand-Val',
        texte: 'Wikipédia décrit le **Grand-Val**, logé dans la vallée du Morbras, comme un secteur essentiellement pavillonnaire ; son lac fait partie de la chaîne verte qui conduit de la forêt à la Marne, avec la coulée verte, le parc de la Garennière et le parc départemental du Morbras. Les fourmis y vivent tranquilles et rendent service au sol. Elles ne posent souci qu’au moment où elles glissent sous une baie vitrée, ou quand une bordure en bois, en contrebas, ne sèche plus de l’hiver.',
        photo: photoVille('sucy-en-brie', 'lac-du-grand-val.jpg', 'Plan d’eau du Grand-Val entouré de feuillages, avec des toits de maisons sur la rive', 'Au bord du **plan d’eau du Grand-Val**, toute boiserie de jardin qui reste humide devient une adresse possible pour une colonie de charpentières.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lac_Grand_Val_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'Fosse-Rouge, Cité-Verte et Monrois, autour du Rond d’or',
        texte: 'Le **Rond d’or**, pôle de commerces et d’associations, sert ces trois quartiers prioritaires, composés d’après Wikipédia d’habitat locatif où le logement social pèse lourd. Bâtiments chauffés, colonnes techniques, cuisines empilées d’étage en étage : lorsque plusieurs locataires signalent des fourmis claires et minuscules, la réponse doit venir du bailleur, pour l’immeuble entier. Les pelouses de pied d’immeuble et l’espace vert de la Fosse-Rouge, eux, nourrissent surtout des espèces du dehors.',
        photo: photoVille('sucy-en-brie', 'cite-de-la-fosse-rouge.jpg', 'Immeubles résidentiels et allée piétonne de la Fosse-Rouge, allée Rubens, à Sucy-en-Brie', 'Allée Rubens, à la Fosse-Rouge : ici, des **fourmis jaune pâle en étage** appellent un plan pour tout l’immeuble plutôt qu’un geste isolé.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Rubens_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Sucy-en-Brie : nommer la fourmi avant de choisir le traitement, 4 portraits',
    intro: 'Une pharaon dédaigne le gel qui attire une fourmi des jardins, et inversement : sans nom d’espèce, le traitement se fait à l’aveugle. Posez une pièce à côté de la bestiole, cadrez serré, puis confrontez votre cliché à ces quatre descriptions.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Robe brun-noir et taille de **3 à 5 mm**. Effectif d’une colonie : **5 000 à 15 000** têtes, variable avec la saison. Sa reine, elle, approche les **vingt ans** d’existence. Elle installe son nid sous les pavés, au cœur d’un massif ou au ras d’une haie ; de là partent des files régulières vers tout ce qui est sucré.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins**, habituée des pavillons du Grand-Val et des Bruyères, entre par le seuil et file vers le sucrier.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Sur un carrelage clair, on la distingue à peine : **1,5 à 2,5 mm**, teinte **jaune pâle**. Rien d’une fourmi de jardin : elle ne quitte jamais les **bâtiments chauffés** (immeubles, hôpitaux, résidences), et y loge toute l’année dans les doublages, les conduits et les recoins proches de l’eau. Un aérosol éparpille ses colonies au lieu de les détruire ; seul un appât adapté, distribué jusqu’au nid, en vient à bout.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : repérée en étage au Fort ou près du Rond d’or, elle est née dans l’immeuble et non sur la pelouse.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Côté taille, rien à voir avec les autres : environ **19 mm** pour la reine, de **7 à 15 mm** pour les ouvrières. Le bois ne la nourrit pas : elle y aménage ses loges, et seulement là où il est **mouillé ou déjà altéré**. Les ailés prennent leur envol surtout en **mai-juin**, un essaimage parfois prolongé jusqu’en août. De la sciure qui s’accumule sous une poutre, un poteau ou une lame de terrasse est l’indice à prendre au sérieux.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : en lisière de Notre-Dame comme dans le bourg, elle désigne une pièce de bois restée humide.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Brun sombre et de petite taille, elle habite **pelouses**, **dallages** et **pavés**. Ses chantiers se voient aux minuscules tas de sable fin poussés hors des joints d’une allée. Elle n’entre que si un seuil fendu ou une fissure de chape lui livre passage.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons**, brune et menue, remue le sable sous les allées des jardins de Sucy et sur les talus du Fort.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Sucy-en-Brie, saison par saison : limons, ancien marais, hivers froids',
    paras: [
      'Tout part du sol. Le forage réalisé aux Bruyères, cité par Wikipédia, montre des limons, cette argile sableuse qui se travaille sans peine. Dans le quartier du marais, en contrebas, on trouve des **alluvions**, sables et graviers. Les deux conviennent aux fourmis : le premier sous les gazons de lisière, le second sous les dallages et les cours. Reste l’accès au logement : seuil mal jointoyé, fourreau de câble, soupirail sans grille.',
      'Le bas de Sucy repose sur d’anciens marais asséchés, et ce relief a causé des inondations lors de fortes pluies, raison pour laquelle un bassin de rétention a été aménagé à proximité de la gare de Sucy - Bonneuil. Une cave noyée une fois, un plancher posé bas, un bâti de porte qui garde l’humidité : voilà le bois que vise la charpentière. Nous examinons ces boiseries basses, puis disons ce qui doit sécher, recevoir un traitement ou être remplacé.',
      'Côté climat, Météo-France classe la commune en **océanique altéré**, avec un hiver froid et des pluies modestes, surtout au printemps. Les fourmis du jardin se figent aux premières gelées et reprennent leur activité avec la douceur ; printemps et été voient aussi sortir les ailés, reines et mâles en quête d’un nouveau territoire. Une piste encore active en janvier dans un appartement chauffé indique en revanche une espèce de l’intérieur ([fourmis volantes dans la maison](/blog/fourmis-volantes-maison)).',
      'Sucy fut longtemps une commune de vignerons : en 1412, toujours selon Wikipédia, la vigne couvrait **45,2 %** du terroir et les labours **31,1 %**. Au jardin, l’université du Kentucky rappelle que les fourmis aèrent la terre et décomposent les débris : intervenir n’a de sens qu’en cas d’intrusion dans la maison ou de dégât constaté. La meilleure précaution ne coûte rien : écarter paillis, jardinières et branchages des façades.',
    ],
  },
  intervention: {
    titre: 'Traitement des fourmis à Sucy-en-Brie (94370) : le parcours de notre technicien, en 4 temps',
    etapes: [
      { t: 'Le cliché qui identifie', x: 'Une pièce de monnaie près d’une ouvrière, une photo nette : avec la taille, la teinte et le lieu, l’espèce se laisse en général deviner. Vous connaissez le montant avant que nous prenions la route : à partir de **120 € TTC** si vous vivez en appartement, sur devis s’il s’agit d’une maison, d’un jardin ou d’un local ([prix du traitement anti-fourmis](/tarifs/fourmis)).' },
      { t: 'Le trajet suivi pas à pas', x: 'Arrivé chez vous, le technicien remonte la colonne d’ouvrières : plinthe décollée, joint de faïence, fourreau de canalisation, prise murale, rail de baie coulissante. En maison, il prolonge la recherche au jardin, le long des fondations, sous les pavés, dans les massifs ou dans une pièce de bois, jusqu’au nid.' },
      { t: 'L’appât confié aux ouvrières', x: 'Il dispose un **gel appât professionnel** dont la formule correspond à l’espèce, goutte par goutte, sur le passage des fourmis. Celles-ci l’emportent et le redistribuent dans la fourmilière, reine comprise. Quand le nid se laisse atteindre, au jardin ou dans une boiserie, il subit en plus un traitement direct. Tous nos intervenants détiennent le **Certibiocide**.' },
      { t: 'Fermeture, contrôle, garantie', x: 'Chaque accès relevé est bouché ou signalé. On constate en général l’effet sous **48 h**, alors que l’extinction de la colonie peut s’étaler sur plusieurs semaines. Nous repassons vérifier ; si besoin, un second passage complète le traitement. Une **garantie d’un an** s’applique, et l’attestation peut être transmise à l’inspecteur d’hygiène, au syndic ou à votre bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Sucy-en-Brie (94370) : cinq appels sucyciens et nos réponses',
    cas: [
      { t: 'Au Grand-Val, la colonne noire qui monte au placard', x: 'Le jardin d’une maison descend vers le vallon ; chaque après-midi, une file de fourmis noires gagne le placard à biscuits. La fourmilière loge sous la terrasse. Nous déposons le gel sur la route et devant la baie, refaisons le joint du seuil et désignons le bac à fleurs plaqué au mur qui leur sert de passerelle.' },
      { t: 'Près du Rond d’or, des fourmis claires autour du robinet', x: 'Dans un logement au troisième, des fourmis jaunâtres minuscules surgissent du mitigeur et d’une prise, puis reviennent après chaque bombe. Tout évoque la pharaon. Notre traitement se fait au gel sans pulvériser quoi que ce soit, et nous rédigeons une note pour le bailleur au cas où les appartements du dessus ou du dessous soient touchés.' },
      { t: 'Dans le bourg, des copeaux sous un appui de fenêtre', x: 'Maison ancienne, descente de gouttière fendue qui arrose un appui en chêne, petit monticule de copeaux et grosses fourmis sombres : la charpentière a creusé ses galeries. Le nid est traité dans le bois, puis nous expliquons comment couper l’arrivée d’eau, sans quoi une nouvelle colonie s’installera.' },
      { t: 'Au printemps, des ailés qui sortent du bas d’un mur', x: 'Plusieurs matins de mai, le même angle de salon libère des fourmis ailées. La colonie vit donc dans la maison, sous le parquet ou derrière une contre-cloison. Nous identifions l’espèce, repérons la cavité et y concentrons le traitement.' },
      { t: 'Aux Bruyères, un potager parsemé de petits cratères', x: 'Allées sablées, cônes de terre entre les pas japonais, pistes sur la table : avant tout, nous vérifions que ces fourmis dérangent réellement, puisqu’au potager elles travaillent pour vous. Nous agissons dès qu’elles envahissent la maison, le cabanon ou une terrasse en bois, toujours par l’appât et jamais par un épandage.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Sucy-en-Brie : bail, copropriété, maison, qui finance le traitement ?',
    paras: [
      'La loi du 6 juillet 1989, en son article 6, oblige le propriétaire qui loue à fournir un logement **décent**, ce qui exclut la présence d’animaux nuisibles et de parasites selon service-public.fr. Fourmis déjà là le jour de l’état des lieux, ou installées grâce à un défaut du bâtiment (bois pourri, seuil disjoint, gaine non obturée) : le **propriétaire** doit en principe s’en charger. Écrivez-lui en joignant photos et dates.',
      'Si la colonie s’est déclarée en cours de location et ne dépasse pas votre cuisine, le locataire paie d’ordinaire, comme pour le petit entretien. Dans les ensembles locatifs du Rond d’or, une colonie qui court dans les gaines touche plusieurs foyers : il appartient alors au **bailleur** ou au **syndic** de lancer un traitement d’ensemble ; ce qui concerne les parties communes peut ensuite être répercuté dans les charges récupérables.',
      'Une maison vous appartient ? La dépense est pour vous. Un commerce alimentaire du centre gare ou du centre-ville doit, lui, justifier de sa maîtrise des nuisibles. Notre attestation nomme l’espèce, liste les pièces visitées et localise les accès bouchés. Les règles sont détaillées dans notre article [nuisibles en location ou en copropriété : qui règle la note](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À Sucy-en-Brie, à partir de quel montant traitez-vous les fourmis d’un appartement ?', a: 'Comptez **120 € TTC** au minimum pour un appartement. Pour une maison avec jardin, une terrasse, une copropriété ou un commerce, nous préparons un devis gratuit sur la base de vos photos, sans avoir à nous déplacer ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Notre maison des Bruyères jouxte la forêt de Notre-Dame : les fourmis sortent-elles du bois ?', a: 'Certaines viennent de la lisière, d’autres de votre propre gazon, car les limons du plateau se creusent aisément. Leur provenance compte moins que leur porte d’entrée : nous la localisons, appâtons la piste et vous indiquons quoi calfeutrer.' },
    { q: 'Aux Bruyères, ma réserve de bûches est appuyée contre la façade : faut-il la déplacer ?', a: 'Oui, si le bois reste humide et touche le mur : la charpentière apprécie les bûches mouillées et peut passer de la pile à une boiserie de la maison. Posez le tas sur des cales, à distance de la façade et sous abri ; à la moindre trace de sciure, photographiez et envoyez-nous le cliché.' },
    { q: 'Au Grand-Val, mon terrain descend vers le plan d’eau : dois-je traiter les fourmis du fond du jardin ?', a: 'Pas tant qu’elles restent dehors : elles aèrent le sol, souligne l’université du Kentucky. Gardez plutôt un œil sur les bois au contact de la terre humide, bordures, cabanon, platelage. Nous intervenons quand elles pénètrent dans la maison ou attaquent une boiserie.' },
    { q: 'Locataire à la Cité-Verte, je trouve de minuscules fourmis jaunes dans ma salle de bains : comment réagir ?', a: 'Rangez la bombe insecticide : elle supprime quelques ouvrières et pousse la colonie à se scinder. Signalez le problème au bailleur par écrit et transmettez-nous une photo. Si c’est bien la pharaon, on la combat au gel, de préférence dans tous les logements touchés au cours de la même journée.' },
    { q: 'Dans le vieux bourg, notre maison a des poutres apparentes : à quels signes reconnaître une charpentière ?', a: 'Le signal, c’est une petite pyramide de sciure sous une poutre, un linteau ou une latte, avec autour de grosses fourmis foncées de 7 à 15 mm. Cette espèce boude le bois sain : cherchez l’infiltration (toiture, gouttière) qui a mouillé la pièce, et faites-la réparer une fois le traitement terminé.' },
    { q: 'Notre cave en bas de Sucy a déjà été noyée : peut-elle attirer des fourmis ?', a: 'Après une inondation, étagères, huisseries et solives basses restent fragilisées, exactement ce que recherche la charpentière. Ventilez, faites sécher, changez ce qui est pourri, puis surveillez sciure et grosses fourmis au cours des mois suivants.' },
    { q: 'Quartier de la gare de Sucy - Bonneuil : des fourmis ont envahi ma cuisine, d’où viennent-elles ?', a: 'Ce quartier repose sur un ancien marais, et les colonies y logent sous les dalles et les cours. Une file noire attirée par le sucre arrive de l’extérieur ; de petites fourmis jaunes dans un immeuble chauffé vivent dans les murs. Votre photo nous permet de savoir laquelle des deux.' },
    { q: 'Au Fort, je vis au quatrième étage : par où passent les fourmis pour monter si haut ?', a: 'Jaunes et minuscules, elles n’ont rien escaladé : la pharaon s’établit à l’intérieur des immeubles chauffés, entre doublages et colonnes techniques. Noires et plus grandes, elles profitent sans doute d’un balcon fleuri ou d’une jardinière. Dans les deux cas, ne vaporisez rien d’ici notre visite.' },
    { q: 'Travaillez-vous pour les commerces du centre gare, du Fort et du Rond d’or ?', a: 'Oui. Toute entreprise du secteur alimentaire doit, en vertu du règlement (CE) 852/2004, tenir les nuisibles sous contrôle. Notre exterminateur intervient une fois le rideau baissé, discrètement s’il le faut (véhicule banalisé), et laisse une attestation à présenter aux inspecteurs.' },
    { q: 'Une invasion le soir ou le week-end : une urgence est-elle prise en charge à Sucy-en-Brie ?', a: 'Oui : nous tournons sept jours sur sept, en soirée comprise. Une chambre d’enfant envahie ou une cuisine professionnelle avant inspection passent devant les autres demandes. Un message WhatsApp avec photo, ou un appel au **07 68 07 72 19**, et nous calons l’horaire.' },
    { q: 'J’ai utilisé une bombe puis un diffuseur automatique : pourquoi les fourmis sont-elles revenues ?', a: 'La bombe frappe les seules ouvrières qu’elle touche, sans effet sur le nid (université de Californie) ; quant au diffuseur, ses brumes n’atteignent pas les insectes à couvert, observe l’université du Kentucky. La reine, épargnée, relance la ponte, et l’insecticide déposé sur la piste fait ensuite fuir l’appât.' },
    { q: 'Combien de jours faut-il pour que la maison soit débarrassée des fourmis ?', a: 'Une baisse se remarque d’ordinaire dans les **48 h**. Avec un appât, l’université de Californie situe la diminution nette entre 5 et 10 jours, et il faut parfois plusieurs semaines avant que la colonie complète ait disparu.' },
    { q: 'Une fois le gel posé, quelles consignes suivre ?', a: 'Ne nettoyez pas la trace, ne vaporisez rien, ne bougez pas les gouttes de gel. Enfermez par contre sucre, miel, fruits et croquettes : plus la cuisine est vide, plus l’appât devient attirant.' },
    { q: 'Mon chien ou mon bébé peut-il s’approcher du gel ?', a: 'Le gel est appliqué en gouttes minuscules, au fond de fentes, sous les meubles ou dans des stations fermées, hors d’atteinte. Signalez-nous dès le premier appel qu’un nourrisson ou un animal vit chez vous : le technicien place le gel ailleurs et vous montre chaque point en fin de visite.' },
    { q: 'Comment faire la différence entre une charpentière et une fourmi noire des jardins ?', a: 'Regardez la taille : de 7 à 15 mm chez l’ouvrière charpentière, de 3 à 5 mm chez Lasius niger. L’une laisse des copeaux sous le bois qu’elle évide, l’autre trace des pistes vers les douceurs. Notre page [espèces de fourmis](/fourmis) met leurs silhouettes côte à côte.' },
    { q: 'Ces insectes ailés sur mon rebord de fenêtre sont-ils des fourmis ou des termites ?', a: 'Chez la fourmi, la taille est très pincée entre thorax et abdomen, les antennes forment un coude et les deux paires d’ailes diffèrent en longueur. Si vous hésitez, enfermez deux ou trois spécimens dans un pot et photographiez-les ; notre [outil d’identification](/identifier-nuisible) aide aussi au tri.' },
    { q: 'Si les fourmis reviennent l’an prochain, êtes-vous engagés ?', a: 'Oui, pendant **un an** : la même espèce de retour dans les pièces traitées, et nous revenons vérifier puis reprendre le traitement. Deux conditions : laisser l’appât à l’abri de tout insecticide et nous appeler dès les premières ouvrières.' },
    { q: 'Allez-vous aussi chez les voisins immédiats de Sucy-en-Brie ?', a: 'Oui. De l’autre côté de la Marne, [Saint-Maur-des-Fossés](/fourmis/saint-maur-des-fosses) touche le quartier des Berges ; le Morbras marque la limite avec [Ormesson-sur-Marne](/fourmis/ormesson-sur-marne) et le ru de la Fontaine de Villiers celle avec [Noiseau](/fourmis/noiseau). Nous couvrons aussi [Chennevières-sur-Marne](/fourmis/chennevieres-sur-marne), et, par les sentiers de la forêt de Notre-Dame, [Santeny](/fourmis/santeny) et [La Queue-en-Brie](/fourmis/la-queue-en-brie).' },
    { q: 'Quelle démarche pour recevoir un devis fourmis à Sucy-en-Brie ?', a: 'Photographiez la fourmi et son itinéraire, puis envoyez le tout sur WhatsApp ; vous pouvez aussi composer le **07 68 07 72 19**. À partir de là, nous nommons l’espèce, jugeons la taille de la colonie et vous remettons un prix écrit, gratuit, qui ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_SUCY,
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
      titre: 'Se débarrasser des fourmis à Sucy-en-Brie (94370) : 7 repères avant de nous appeler',
      points: [
        '**Coût** : appartement à partir de 120 € TTC ; pour une maison, un terrain ou des locaux d’entreprise, devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Quatre suspectes** : la fourmi noire des jardins, la pharaon des bâtiments chauffés, la charpentière du bois mouillé et la fourmi des gazons des allées.',
        '**D’abord le chemin** : la colonne d’ouvrières est suivie jusqu’à son accès, en intérieur comme au jardin.',
        '**Cap sur la reine** : un gel sélectionné pour l’espèce, rapporté puis partagé dans la fourmilière.',
        '**Pas de spray** d’ici notre arrivée : il épargne la fourmilière et rend le gel inopérant.',
        '**Garantie d’un an** et rapport écrit, utile face à un bailleur, un syndic ou un contrôle sanitaire.',
        '**Sept jours sur sept**, soirées incluses, depuis notre base de Saint-Maurice.',
      ],
    },
    barometre: 'Longévité d’une reine, taille d’une ouvrière, délai avant que le gel fasse effet : ces données viennent d’universités et d’encyclopédies, toutes citées en bas de page. Pour saisir le fonctionnement d’une fourmilière, lisez [fourmis : mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Fourmi, termite ou autre chose ? Notre [questionnaire d’identification](/identifier-nuisible) tranche en quelques clics, et la page [traitement anti-fourmis](/services/fourmis) expose notre protocole complet.',
    methodes: {
      titre: 'Appâts, nids, colmatage : notre façon de traiter les fourmis à Sucy-en-Brie',
      intro: 'Colonne noire dans un pavillon du Grand-Val, pharaon installée dans une résidence du Rond d’or, charpentières dans une maison du bourg : à chaque situation sa réponse.',
      items: [
        { t: 'Le gel retenu pour l’espèce', x: 'Sucre, protéines ou graisses : le menu préféré dépend de la fourmi et du mois. Nous adaptons la formule, la déposons en gouttes sur le parcours, et les ouvrières la propagent dans la fourmilière jusqu’aux larves et à la pondeuse.' },
        { t: 'Le nid attaqué à la source', x: 'Sous un pavé, contre une fondation ou dans une pièce de bois creusée, un nid que l’on atteint reçoit un traitement localisé de la part de notre intervenant **Certibiocide**, qui vient s’ajouter au gel. S’il s’agit de charpentières, leurs galeries dans le bois sont visées en priorité.' },
        { t: 'Les passages obturés', x: 'Seuils, pieds de fenêtres, traversées de tuyaux et de gaines : l’université du Kentucky conseille de les boucher une fois la colonne remontée.' },
        { t: 'Bois sec et façades dégagées', x: 'La charpentière ignore le bois sec, et une façade sans végétation offre moins d’échelles vers les fenêtres. Nous pointons fuites, chéneaux, paillis et massifs à écarter des murs, selon les recommandations de l’université de Californie.' },
        { t: 'Les procédés que nous écartons', x: 'Ni pulvérisation sur les colonnes pendant que le gel agit, ni fumigène qui ignore les nids : le calme dure quarante-huit heures, puis les fourmis contournent l’obstacle.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Sucy-en-Brie : six arguments pour notre société de désinsectisation',
      items: [
        { t: 'Le prix sur la table', x: 'Appartement à partir de 120 € TTC, chiffrage écrit et gratuit pour une maison ou un local.' },
        { t: 'L’espèce d’abord', x: 'Chaque fourmi répond à un appât donné : nous l’identifions avant d’agir.' },
        { t: 'La fourmilière visée', x: 'Ce que nous cherchons, c’est l’élimination de la colonie entière, et non un sol impeccable le temps d’un week-end.' },
        { t: 'Des intervenants certifiés', x: 'Certibiocide, produits professionnels homologués, doses réduites, emplacements inaccessibles.' },
        { t: 'Un diagnostic du bâti', x: 'Joints, seuils, bois humide : vous saurez par où la colonie est entrée.' },
        { t: 'Une équipe voisine', x: 'De Saint-Maurice, un contrôle à Sucy, du quartier de la gare aux Bruyères, s’organise sans peine.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Sucy-en-Brie : ce qui aide et ce qui complique',
      faire: [
        'Placer **sucre, miel, céréales** et gâteaux secs dans des bocaux fermés.',
        'Retirer la **gamelle** du chat ou du chien sitôt le repas fini.',
        'Suivre des yeux la **colonne** et noter où elle s’engouffre.',
        'Faire une photo d’ouvrière avec une **pièce** posée à côté.',
        'Nous dire si vous avez vu de la **sciure** ou des fourmis à ailes.',
      ],
      eviter: [
        'Asperger la colonne d’un **aérosol**.',
        'Allumer une **bombe fumigène** dans le logement.',
        'Effacer la trace à l’**eau de Javel** la veille de notre passage.',
        'Disperser des **pièges du supermarché** dans chaque pièce.',
        'Mastiquer l’**accès** avant notre passage.',
      ],
      note: 'Pour la cuisine, notre article [chasser les fourmis de la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) rassemble des gestes faciles à appliquer d’ici notre visite.',
    },
    tarifsIntro: 'À Sucy-en-Brie, ce que coûte un traitement anti-fourmis tient à trois choses : l’espèce, la superficie du logement et ce qu’il faut inspecter dehors (jardin, terrasse). Deux ou trois photos nous suffisent pour vous répondre.',
    garantie: {
      titre: 'Les fourmis réapparaissent à Sucy-en-Brie ? Notre garantie en pratique',
      paras: [
        'Trois scénarios reviennent : une fourmilière du terrain d’à côté a découvert une autre entrée, une boiserie toujours humide a accueilli une jeune reine charpentière, ou un spray utilisé trop tôt a décimé les ouvrières chargées de nourrir la pondeuse.',
        'Durant **douze mois**, si la même espèce revient là où nous sommes intervenus, nous nous déplaçons pour constater et relancer le traitement. Si le foyer se cache chez le voisin ou dans les circulations communes, notre compte rendu vous sert d’argument pour obtenir que le syndic ou le bailleur agisse.',
      ],
    },
    pros: {
      titre: 'Commerces, résidences et équipements de Sucy-en-Brie : la lutte anti-fourmis côté professionnels',
      intro: 'Pôles commerçants du bourg, de la gare et du Fort, ensembles locatifs, équipements sportifs : chaque intervention se clôt par un compte rendu écrit.',
      items: [
        { t: 'Métiers de bouche', x: 'Intervention une fois le service terminé, gel tenu loin des stocks alimentaires, attestation alignée sur le règlement (CE) 852/2004.' },
        { t: 'Bailleurs et copropriétés', x: 'Tous les logements signalés puis les parties communes, condition de réussite face à la pharaon, avec un rapport logement par logement.' },
        { t: 'Équipements de la commune', x: 'Écoles, gymnases, piscine : créneaux fixés avec le gestionnaire, zéro pulvérisation, gel hors de portée des usagers.' },
        { t: 'Bureaux et ateliers', x: 'L’exterminateur nomme l’espèce, opère hors des heures de travail et se présente en véhicule banalisé sur simple demande.' },
      ],
    },
    prevention: {
      titre: 'Sucy-en-Brie : garder les fourmis à l’extérieur une fois traitées',
      items: [
        { t: 'Jointoyer', x: 'Seuils, plinthes, faïence, traversées de tuyaux : un filet de mastic interrompt la colonne.' },
        { t: 'Aérer les abords', x: 'Paillis, jardinières et haies à distance des murs, suivant le conseil de l’université de Californie.' },
        { t: 'Sécher les bois', x: 'Chéneaux réparés, cave ventilée, bûches sur cales, pièces pourries changées.' },
        { t: 'Priver de nourriture', x: 'Miettes ramassées, fruits au réfrigérateur, poubelle close et vidée le soir.' },
        { t: 'Inspecter en avril', x: 'Dès les premières douceurs, un regard sur les seuils, les terrasses et les pieds de véranda.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Sucy-en-Brie (94370) : un passage de notre société de désinsectisation 7 jours sur 7',
      paras: [
        'Cuisine professionnelle envahie la veille d’une inspection, fourmis qui cernent un lit de bébé, essaim d’ailés surgi d’une cloison : ces **urgences** sont traitées avant les autres demandes, le soir et le week-end compris.',
        'Un message WhatsApp avec photo, ou un appel au **07 68 07 72 19**, et vous obtenez sur-le-champ un tarif et un créneau. Notre **exterminateur** prend la route depuis Saint-Maurice avec des appâts pour les quatre espèces présentées sur cette page, et se gare en véhicule banalisé si vous préférez la discrétion.',
      ],
    },
    mairieNote: 'À Sucy-en-Brie, des fourmis qui sortent des sous-sols, des colonnes techniques ou des halls d’une résidence relèvent en premier lieu du bailleur ou du syndic : prévenez-le par écrit. En l’absence de réponse, et si la salubrité de l’immeuble en pâtit, il reste possible d’alerter la mairie.',
  },
}

export default fiche
