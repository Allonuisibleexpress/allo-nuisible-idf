// Puces à Chevilly-Larue : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/chevilly-larue.txt, infos.py et l’article Wikipédia « Chevilly-Larue » ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94021', 'Chevilly-Larue')
const WIKI = wiki('Chevilly-Larue', 'plateau de Longboyau, secteurs Larue et Chevilly, logement, parc du Petit-le-Roy, monuments, ligne 14 et tramway T7')
const WIKI_MARCHE = wiki('Marché d’intérêt national de Rungis', 'partage entre Rungis et Chevilly-Larue, ouverture en 1969')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Pavillon de Larue avec un chat qui rentre du jardin, appartement d’une tour bâtie dans les années 1950, logement neuf de l’éco-quartier, maison ancienne près de Sainte-Colombe : à Chevilly-Larue, les puces ne prennent pas toutes le même chemin. Nous remontons jusqu’à leur point d’entrée, puis nous traitons sols, textiles et couchage de l’animal en une seule visite.',
  societe: {
    titre: 'Société de désinsectisation à Chevilly-Larue (94550) : la puce s’installe au sol, l’animal ne la porte qu’un temps',
    paras: [
      'Une pipette sur la nuque du chat, et le problème semble réglé. Il ne l’est pas : d’après les chiffres réunis sur la puce du chat, une population installée chez vous se trouve pour **95 %** dans le logement, sous forme d’œufs, de larves et de cocons, et pour **5 %** seulement sur l’animal. Notre **société de désinsectisation** s’attaque donc d’abord à ce stock caché dans le parquet, la moquette, le canapé et le panier.',
      'Posée sur le **plateau de Longboyau**, à peu près plate et sans le moindre cours d’eau, la commune compte **19 826 Chevillais** pour **4,22 km²** (Insee). Wikipédia la découpe en trois bandes : à l’ouest **Larue**, terre de pavillons ; au milieu, la part chevillaise du **marché international de Rungis** ; à l’est **Chevilly**, immeubles côté nord et maisons côté sud. Quatre logements sur cinq y sont des appartements : chats d’intérieur et sols chauffés.',
      'L’équipe, titulaire du **Certibiocide**, rayonne depuis **Saint-Maurice** sept jours sur sept, en soirée comme le dimanche. Une souris derrière la cloison, un rat au sous-sol ? Nous couplons alors la désinsectisation avec une action contre les [souris à Chevilly-Larue](/souris/chevilly-larue) ou une [dératisation à Chevilly-Larue](/deratisation/chevilly-larue). Et si l’insecte coupable était une punaise ? Voyez les [punaises de lit à Chevilly-Larue](/punaises-de-lit/chevilly-larue), autre spécialité maison.',
    ],
  },
  chiffres: [
    { valeur: '4 694 hab/km²', texte: 'à Chevilly-Larue (19 826 personnes sur 4,22 km², Insee) : une ville d’immeubles et de pavillons serrés, où une infestation née chez un voisin de palier peut gagner l’étage.', source: GEO },
    { valeur: '80,1 %', texte: 'des logements de la commune sont des appartements, contre 15,1 % de maisons (Wikipédia, chiffres 2022) : chats d’intérieur, moquettes, parquets et paliers communs forment le terrain habituel de nos interventions.', source: WIKI },
    { valeur: '1 000 à 2 000', texte: 'œufs pondus par une seule femelle de puce du chat au fil de sa vie, à raison d’environ 25 par jour : deux ou trois puces ramenées du jardin suffisent à peupler un salon.', source: WIKI_FELIS },
    { valeur: '18 cm', texte: 'en hauteur (et 33 cm en longueur) : voilà jusqu’où bondit une puce. Partie du tapis, elle atteint la cheville, jamais l’épaule, ce qui explique des boutons regroupés sous le genou.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Chevilly-Larue : de Larue au vieux Chevilly, cinq terrains à inspecter',
    intro: 'Pas de rivière, pas de colline : à Chevilly-Larue, ce qui change d’un quartier à l’autre, c’est le logement. Pavillons de Larue et de **Bretagne**, cités des **Sorbiers** et de la **Saussaie** bâties pendant les Trente Glorieuses, maisons anciennes de l’ex-village, grands domaines religieux et espaces verts. Voici les points que nous regardons avant de proposer un traitement anti-puces.',
    zones: [
      {
        nom: 'Larue, côté ouest : pavillons, jardins et chats du voisinage',
        texte: 'À l’ouest de la commune, **Larue** est à dominante pavillonnaire. C’est là que s’est installé en **1903** un **sanatorium**, à la place d’un orphelinat ouvert en 1875 ; il accueille aujourd’hui un centre de pneumologie. Autour, des rues de maisons avec jardin, terrasse et abri. Le chat du voisin qui dort sous votre perron laisse là des œufs que votre chien rapporte au salon. L’ombre humide protège les jeunes puces, le plein soleil les dessèche (NPIC) : notre visite du jardin commence donc par ces recoins.',
        photo: photoVille('chevilly-larue', 'sanatorium.jpg', 'Le portail de l’ancien sanatorium de Larue à Chevilly-Larue', 'Le **portail de l’ancien sanatorium de Larue** : dans ce secteur de maisons, les puces arrivent par le jardin, avec le chien ou les chats du voisinage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Portail_Sanatorium_Larue_-_Chevilly-Larue_(FR94)_-_2022-06-03_-_1.jpg'),
      },
      {
        nom: 'Chevilly, côté est : l’ancien village, ses immeubles et la RN7',
        texte: 'À l’est, autour de l’**église Sainte-Colombe**, ancienne église de campagne achevée au XVe siècle sous un clocher du XIIIe, s’étendait le village d’autrefois, qui vivait du maraîchage et des fleurs. Le secteur de Chevilly mêle aujourd’hui des immeubles au nord et des pavillons au sud, jusqu’à la **RN7**, qui marque la limite orientale de la commune. Dans une maison ancienne, les lattes de parquet disjointes abritent larves et cocons ; dans un immeuble, c’est la moquette du séjour et le bas du canapé.',
        photo: photoVille('chevilly-larue', 'sainte-colombe.jpg', 'L’église Sainte-Colombe de Chevilly-Larue et son clocher', 'L’**église Sainte-Colombe**, cœur de l’ancien village : dans une maison ancienne, larves et cocons de puces se glissent entre les lattes du plancher.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Ste_Colombe_Chevilly_Larue_1.jpg'),
      },
      {
        nom: 'Le parc départemental du Petit-le-Roy, ancienne ferme du séminaire',
        texte: 'Le **parc du Petit-le-Roy**, avec sa piscine, occupe les terres de l’ancienne ferme du **séminaire des Spiritains**, vendues au département en **1981**. Pelouses et grands arbres en font un lieu de promenade pour les chiens du quartier. Le soleil des pelouses rases ne laisse guère de chance aux jeunes puces ; les pieds de massifs, les bordures de haies et les coins de terre humide leur en laissent davantage.',
        photo: photoVille('chevilly-larue', 'parc-petit-le-roy.jpg', 'Les pelouses et les grands arbres du parc du Petit-le-Roy à Chevilly-Larue', 'Les **pelouses du parc du Petit-le-Roy** : au soleil, les jeunes puces sèchent ; à l’ombre des massifs, elles résistent mieux.', 'Remi Mathis', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chevilly-Larue_-_parc_Petit-le-Roy_01.jpg'),
      },
      {
        nom: 'Le monastère Saint-Michel, un grand domaine en pleine ville',
        texte: 'Construit en **1906** pour une congrégation de religieuses arrivée l’année suivante, le **monastère Saint-Michel** abrite aujourd’hui, selon Wikipédia, une communauté religieuse, une maison de retraite et un centre de rééducation. Il rappelle que la commune compte aussi des établissements recevant du public : pour eux, le traitement se fait sur devis, local par local, avec un compte rendu écrit.',
        photo: photoVille('chevilly-larue', 'jardin-monastere.jpg', 'Le jardin du monastère Saint-Michel à Chevilly-Larue', 'Le **jardin du monastère Saint-Michel** : dans un établissement qui accueille du public, le traitement des puces se prépare avec la direction, chambre par chambre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Monast%C3%A8re_Saint_Michel_-_Chevilly-Larue_(FR94)_-_2022-05-25_-_1.jpg'),
      },
      {
        nom: 'La coulée verte, sous les lignes à haute tension',
        texte: 'La **coulée verte** de Chevilly-Larue file sous des pylônes électriques : allée dallée, bancs, arbustes taillés et murets de gabions. Les propriétaires de chiens l’empruntent matin et soir. Entre les pierres des gabions et sous les arbustes, l’ombre et l’humidité offrent aux jeunes puces un abri que l’allée ensoleillée ne leur donne pas, et les chats errants y trouvent des cachettes. Un chien qui fouille ces bordures peut rentrer avec des passagers : gardez-le sur l’allée, antiparasitaire à jour.',
        photo: photoVille('chevilly-larue', 'coulee-verte.jpg', 'Allée dallée, bancs, arbustes taillés et muret de gabions sous des pylônes sur la coulée verte de Chevilly-Larue', 'La **coulée verte** et ses gabions : au pied des arbustes, à l’ombre, un chien en promenade peut ramasser quelques puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Coul%C3%A9e_Verte_-_Chevilly-Larue_(FR94)_-_2021-03-12_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Chevilly-Larue : quatre stades à savoir reconnaître',
    intro: 'On sent la puce avant de la voir. Comparez ces quatre images avec ce que vous trouvez sur le chat, le long d’une plinthe ou sur votre peau ; au moindre doute, un cliché sur WhatsApp, et nous tranchons gratuitement.',
    items: [
      {
        nom: 'L’adulte : un insecte brun de 1 à 3 mm',
        texte: 'Sombre, **comprimé sur les flancs**, dépourvu d’ailes, l’adulte circule dans le pelage sans se laisser attraper. Son bond étonne, 18 cm vers le haut. Prélevez des puces sur un labrador ou sur un chartreux : neuf fois sur dix au moins (plus de **90 %**), vous tiendrez l’espèce du chat. Les adultes forment à peine **5 %** de l’effectif ; derrière chaque sauteuse repérée se cache une réserve d’œufs, de larves et de cocons.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte, l’espèce que nous retrouvons sur les chiens comme sur les chats de Chevilly-Larue.' },
      },
      {
        nom: 'La larve : dans la moquette, jamais sur le chien',
        texte: 'Claire, allongée, la larve ne monte pas sur l’animal : elle reste au sol, dans les fibres d’un tapis, au fond du panier ou dans le joint d’un parquet. Elle représente **35 %** d’une population de puces. Votre aspirateur emporte environ **90 % des œufs** d’une moquette, mais il ne retire que **15 à 27 % des larves**, accrochées aux fibres : voilà pourquoi nous traitons les sols en plus de l’aspiration.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un appartement de Chevilly-Larue, elle se cache dans le tapis ou sous le lit, à l’abri de l’aspirateur.' },
      },
      {
        nom: 'Le cocon : le stade qui patiente',
        texte: 'Avant de devenir adulte, la larve se file un **cocon** presque invisible, collé le long d’une plinthe, sous un meuble ou dans un angle. Dans ce cocon, la puce déjà formée peut attendre **jusqu’à 12 mois** quand la température reste basse. D’où ces puces encore aperçues une quinzaine de jours (environ **deux semaines**) après notre passage : elles sortent de cocons formés avant.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** au bord d’une plinthe : dans un logement chevillais resté fermé, ils peuvent attendre le retour des habitants.' },
      },
      {
        nom: 'Les piqûres : petits boutons rouges, en grappe',
        texte: 'Plusieurs boutons rouges rapprochés, qui grattent, surtout sur les chevilles et les mollets : la puce attaque depuis le sol, à portée de son saut. Les marques de punaises de lit ou de moustiques n’ont pas la même disposition ([comparer les piqûres de puce, punaise ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference)). Si une piqûre gonfle ou s’infecte, demandez l’avis d’un pharmacien ou d’un médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** rapprochées sur la peau : à Chevilly-Larue comme ailleurs, le bas des jambes est la zone la plus touchée.' },
      },
    ],
  },
  local: {
    titre: 'Chevilly-Larue au quotidien : tours des années 1950, logements neufs, pavillons et caves',
    paras: [
      'Entre **1954 et 1962**, raconte Wikipédia, des centaines de pavillons et des dizaines de tours et de barres ont transformé ce qui était encore une commune rurale. Les cités des **Sorbiers** et de la **Saussaie**, bâties pendant les Trente Glorieuses, logeaient surtout des employés des PTT. Dans ces immeubles, les caves, les locaux communs et les cages d’escalier relient les logements : si un rongeur ou un chat errant s’installe au sous-sol, il peut y laisser des puces qui finissent par piquer au rez-de-chaussée (NPIC). Le traitement d’un seul appartement ne tient pas si la source reste en bas : nous alertons le gestionnaire et proposons, si besoin, une [dératisation à Chevilly-Larue](/deratisation/chevilly-larue) des parties communes.',
      'La ville continue de se construire, avec l’**éco-quartier Anatole-Les Meuniers**, sur l’ancienne cité Anatole-France, dont les travaux devraient s’achever vers 2030. Un logement neuf n’a jamais hébergé d’animal : si vous y êtes piqué dès les premières semaines, la piste de l’ancien locataire tombe, et il faut chercher ailleurs. Notre article sur [les puces dans une maison sans animal](/blog/puces-maison-sans-animal) passe les autres pistes en revue.',
      'Scénario inverse, l’ancien appartement dont le dernier occupant élevait un chat. En 2022, Wikipédia chiffre à **6,3 %** la part de logements vacants : quelques semaines sans personne, et des cocons restent tapis dans la moquette. Selon l’université du Kentucky, lorsque les lieux sont vides, les adultes peuvent différer leur sortie jusqu’à l’emménagement suivant. Datez vos clichés dès la première nuit difficile, puis informez le bailleur. Même logique après un été portes closes ([puces après les congés ou dans un appartement inoccupé](/blog/puces-retour-de-vacances-logement-vide)).',
      'Reste le thermomètre. Entre l’œuf et l’adulte, il s’écoule de **12 à 174 jours**, suivant chaleur et humidité ambiantes. Longboyau n’offre aucune berge, aucun marais ; un radiateur y supplée. Planchers tièdes d’octobre à mars, et la reproduction se poursuit. Une infestation repérée à Noël réclame la même riposte qu’en juillet, immédiatement.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Chevilly-Larue (94550) : le déroulé de notre visite',
    etapes: [
      { t: 'L’enquête au téléphone', x: 'Un chat, un chien, pas d’animal du tout ? Depuis quand vivez-vous là ? Rentrez-vous de congés ? Avez-vous rapporté un fauteuil ou un tapis d’occasion ? Chaque réponse oriente la suite. Grâce au cliché d’un insecte ou de vos boutons, nous validons l’hypothèse « puces » et chiffrons à distance : **dès 120 € TTC** en appartement, devis personnalisé pour un pavillon ou des locaux ([grille tarifaire puces](/tarifs/puces)).' },
      { t: 'Le tour des cachettes', x: 'Premier arrêt : là où dort l’animal. Ensuite, le technicien reproduit ses trajets (fauteuil favori, tapis, rainures du plancher, bas des murs, dessous de lit). Côté pavillon, il descend voir garage, cave, puis grimpe sous la toiture ; côté immeuble, il guette crottes et passages de rongeurs vers les caves. Chez qui ne possède aucun animal, ces indices révèlent d’ordinaire la source.' },
      { t: 'Sols, textiles, vapeur', x: 'Le pulvérisateur dépose au sol, aux plinthes et sur les tissus un **insecticide professionnel doublé d’un régulateur de croissance**, lequel bloque la transformation des œufs et des larves en adultes. Canapé, coussins, panier passent ensuite sous la **vapeur sèche**. Chien ou chat relèvent du vétérinaire, pas de nous : c’est sa consultation qui fixe la date de notre venue.' },
      { t: 'Les quinze jours suivants', x: 'Quinze jours environ durant, de jeunes adultes quittent encore leurs cocons. Aspirez quotidiennement, ou un jour sur deux, sans serpillière détrempée, puis sortez le sac du logement. Des puces au-delà de **quatre semaines** ? Nous repassons, **si besoin**, dans le cadre de la **garantie d’un an**. Vous recevez aussi un document destiné au propriétaire ou à la copropriété.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Chevilly-Larue (94550) : les situations qui reviennent',
    cas: [
      { t: 'Le chat de Larue qui chasse au jardin', x: 'Il passe ses après-midi entre la haie et la remise, et rentre dormir sur le lit. Les puces du voisinage le suivent. Le vétérinaire le traite ; nous traitons la maison, chambre comprise, et vous montrons les recoins du jardin à dégager pour que l’ombre humide cesse de servir de pouponnière.' },
      { t: 'Des piqûres au rez-de-chaussée d’une cité, sans animal', x: 'Aucun chat, aucun chien, mais des boutons aux chevilles chaque matin. Dans une résidence avec caves, nous cherchons un rongeur ou un chat installé au sous-sol. Nous traitons l’appartement, puis nous transmettons au bailleur les indices relevés ; une intervention contre les [souris à Chevilly-Larue](/souris/chevilly-larue) dans les parties communes évite que le problème revienne.' },
      { t: 'L’appartement repris après un locataire qui avait un chien', x: 'Ménage fait, état des lieux signé, et pourtant les puces piquent dès la première semaine. Les cocons attendaient dans la moquette et sont sortis à l’arrivée des cartons. Traitement de tout le logement, puis attestation pour réclamer la prise en charge au propriétaire.' },
      { t: 'Le retour de congés dans une tour', x: 'Trois semaines d’absence, le chat en pension, et le salon qui pique dès le soir du retour. Les puces formées n’ont pas bougé de leurs cocons pendant l’absence. Le traitement couvre chaque pièce où l’animal avait ses habitudes, avec des consignes d’aspiration pour la suite.' },
      { t: 'Une maison ancienne près de l’église', x: 'Plancher de bois, plinthes anciennes, cave : les larves trouvent partout un interstice. Le traitement insiste sur les joints du parquet et le pied des murs, cave inspectée.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Chevilly-Larue : propriétaire, locataire ou bailleur, qui prend en charge ?',
    paras: [
      'Un loueur doit livrer un appartement débarrassé de toute vermine : la loi de 1989 sur les baux d’habitation le prévoit en son article 6, et service-public.fr compte l’absence de bêtes nuisibles au nombre des critères de décence. Vous découvrez des puces juste après la remise des clés ? La facture incombe en principe au **propriétaire** ; adressez-lui un courrier daté, clichés joints.',
      'Votre chien a ramené les puces au bout de deux ans de bail ? Le coût reste alors, en règle générale, pour vous. Autre cas de figure : une cave colonisée par des souris, un local où dorment des chats. Ici, c’est au **bailleur** ou au **syndic** d’intervenir, et la désinsectisation des espaces partagés figure dans la liste des **charges récupérables** auprès des locataires.',
      'Aux Sorbiers comme ailleurs, alertez en même temps gardien, gestionnaire et voisins de cage d’escalier : inutile de désinfester un logement si le sous-sol continue d’en fournir. Sur notre attestation figurent les pièces visitées et la provenance supposée des insectes (voir aussi [nuisibles en location ou en copropriété : qui règle la facture](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour un traitement anti-puces en appartement à Chevilly-Larue ?', a: 'Comptez **120 € TTC** au minimum pour un appartement ; le chiffrage, gratuit, arrive avant notre déplacement. Pavillon, invasion massive, bureaux : montant fixé sur devis, à partir de vos images ou d’un échange téléphonique ([nos prix contre les puces](/tarifs/puces)).' },
    { q: 'Une urgence un samedi soir à Chevilly-Larue : pouvez-vous venir ?', a: 'Oui. Depuis Saint-Maurice, l’équipe tourne toute la semaine, samedi soir et dimanche compris. Bébé couvert de boutons, grand-parent épuisé, déménagement prévu demain : précisez-le en appelant, le planning s’adapte.' },
    { q: 'J’habite un pavillon à Larue et le chat du voisin dort dans mon jardin : est-ce lui qui amène les puces ?', a: 'C’est possible : un chat qui se couche sous votre terrasse ou dans votre abri y dépose des œufs, que votre propre animal ramène ensuite à l’intérieur. Dégagez ces coins d’ombre, laissez entrer la lumière, et faites traiter votre chien ou votre chat par le vétérinaire.' },
    { q: 'Aux Sorbiers ou à la Saussaie, j’ai des puces sans avoir d’animal : que vérifier ?', a: 'Dans une résidence avec caves, la première piste est celle des **rongeurs** et des **chats errants** au sous-sol, qui peuvent apporter des puces. Signalez-le au bailleur par écrit. Un meuble d’occasion ou un ancien occupant sont les autres hypothèses ; nous les examinons lors de la visite.' },
    { q: 'Je viens d’emménager dans un logement neuf de l’éco-quartier Anatole-Les Meuniers et je suis piqué : comment est-ce possible ?', a: 'Un logement neuf n’a pas eu d’ancien animal, donc la source est ailleurs : animal adopté récemment, tapis ou canapé d’occasion, rongeur dans un local, chat sur le balcon. Une photo de l’insecte permet d’abord de confirmer qu’il s’agit de puces, puis nous cherchons l’origine sur place.' },
    { q: 'Je me suis installé près de la station Chevilly-Larue de la ligne 14 : les piqûres viennent-elles de l’ancien locataire ?', a: 'Si vous n’avez pas d’animal et que l’appartement est resté vide avant votre arrivée, c’est une hypothèse sérieuse : l’université du Kentucky note que l’éclosion des puces peut attendre l’arrivée d’occupants dans un logement vacant. Photographiez les piqûres et prévenez le propriétaire par écrit.' },
    { q: 'Mon chien court tous les jours au parc du Petit-le-Roy : risque-t-il d’attraper des puces ?', a: 'Les pelouses en plein soleil sont peu favorables aux jeunes puces, que le soleil dessèche. Le risque se situe plutôt au pied des massifs, dans les coins humides et au contact d’autres animaux. Antiparasitaire à jour, coup d’œil au pelage au retour : cela suffit à repérer tôt un problème.' },
    { q: 'La coulée verte est-elle un endroit à puces pour mon chien ?', a: 'L’allée elle-même, dallée et exposée, l’est peu. Les bordures d’arbustes et les murets de gabions, à l’ombre, peuvent abriter des puces laissées par des chats errants. Gardez le chien sur l’allée et, au retour, vérifiez le ventre et l’arrière des cuisses.' },
    { q: 'Ma maison ancienne près de l’église Sainte-Colombe a un vieux parquet : faut-il un traitement particulier ?', a: 'Il demande surtout de la minutie : chaque rainure entre deux lames peut loger des œufs ou des cocons que la brosse n’atteint pas. Le technicien y passe plus de temps, plinthes comprises ; ensuite, à vous l’embout étroit de l’aspirateur, un jour sur deux au minimum.' },
    { q: 'Chevilly-Larue n’a aucune rivière : les puces y trouvent-elles moins d’humidité ?', a: 'Dehors, ce sont surtout les coins d’ombre et les sols humides du jardin qui comptent, rivière ou pas. Dedans, un logement chauffé garde des sols tièdes et le cycle de la puce (12 à 174 jours selon la température et l’humidité) se poursuit toute l’année.' },
    { q: 'J’ai un entrepôt ou une société près du marché de Rungis et des souris dans les bureaux : des puces peuvent-elles suivre ?', a: 'Les rongeurs font partie des animaux qui peuvent apporter des puces (NPIC). Si vos salariés se plaignent de piqûres dans un vestiaire ou un bureau, nous traitons les locaux sur devis et nous traitons la source avec une [dératisation à Chevilly-Larue](/deratisation/chevilly-larue), compte rendu à l’appui.' },
    { q: 'Mon pavillon du quartier Bretagne a un sous-sol et un garage : faut-il les traiter ?', a: 'Seulement si l’animal y dort, si des affaires textiles y sont stockées ou si des traces de rongeurs y apparaissent. Le technicien l’inspecte et décide sur place. Évitez d’y descendre les coussins et plaids infestés : les puces vous y attendraient.' },
    { q: 'Faut-il synchroniser le vétérinaire et votre passage ?', a: 'Oui, à 48 heures près. Un chat protégé dans un salon resté infesté reprend des puces en se couchant ; un salon assaini avec un chat non protégé se réinfeste aussitôt. Quant au produit pour l’animal, c’est le vétérinaire qui le prescrit.' },
    { q: 'Combien d’heures rester dehors après le traitement ?', a: 'Jusqu’à ce que les sols soient secs ; l’heure exacte vous est communiquée sur place, car elle varie selon le produit. Emmenez chien et chat, bâchez l’aquarium en arrêtant le bulleur, et gardez les tout-petits hors du sol tant qu’il reste humide.' },
    { q: 'Pourquoi l’aspirateur reste-t-il indispensable après le traitement ?', a: 'Durant une quinzaine de jours, des puces achèvent leur sortie du cocon (université de Californie) ; l’aspirateur les ramasse, avec neuf œufs sur dix dans une moquette. Chaque soir, le contenu du bac file au conteneur de la rue.' },
    { q: 'Les puces peuvent-elles transmettre un ver à mon chat ou à mon enfant ?', a: 'Par un détour, oui : on contracte le ténia **Dipylidium caninum** en avalant une puce porteuse, ce qui arrive à l’animal qui se toilette, rarement à un petit. Pour un doute, le vétérinaire examine le chat ; pour l’enfant, voyez un médecin ou un pharmacien. Sans puces, plus de contamination.' },
    { q: 'Encore des puces trois semaines après votre passage : est-ce normal ?', a: 'Quelques puces dans les semaines qui suivent, oui : elles sortent de cocons formés avant le traitement, et l’université du Kentucky précise qu’il peut en rester plusieurs semaines. Au-delà de 4 semaines, appelez-nous : la garantie 1 an prévoit un nouveau passage si besoin.' },
    { q: 'Des boutons seulement aux chevilles : est-ce forcément des puces ?', a: 'C’est un bon indice, car la puce saute jusqu’à 18 cm de haut, mais d’autres insectes piquent aussi. Une photo de l’insecte, ou une réponse à notre outil [identifier un nuisible](/identifier-nuisible), permet à votre **exterminateur** de prévoir le bon traitement.' },
    { q: 'Intervenez-vous contre les puces dans les communes voisines de Chevilly-Larue ?', a: 'Oui, dans les communes limitrophes : [L’Haÿ-les-Roses](/puces/l-hay-les-roses), [Vitry-sur-Seine](/puces/vitry-sur-seine), [Thiais](/puces/thiais), [Rungis](/puces/rungis) et [Fresnes](/puces/fresnes), ainsi que dans tout le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Quelles photos envoyer pour recevoir un devis rapidement ?', a: 'Trois clichés suffisent : l’insecte capturé, vos boutons, et le revêtement de sol près du panier. Ajoutez les mètres carrés, Larue ou Chevilly, chien ou chat, puis expédiez via WhatsApp, ou composez le **07 68 07 72 19**. Réponse chiffrée offerte.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_MARCHE,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Chevilly-Larue (94550) : sept repères avant d’appeler',
      points: [
        '**Tarif** : 120 € TTC minimum pour un appartement, chiffrage personnalisé pour une maison ou des bureaux ([grille](/tarifs/puces)).',
        '**Cible principale, le plancher** : dix-neuf puces sur vingt vivent hors de l’animal.',
        '**Une enquête sur l’origine** : chat, chien, précédent locataire, vacances, souris au sous-sol, mobilier chiné.',
        '**Produit pro avec régulateur de croissance** sur revêtements et tissus, vapeur sèche pour coussins et panier.',
        '**Rendez-vous vétérinaire coordonné**, pour protéger l’animal en même temps que la maison.',
        '**Aspirateur chaque jour** durant deux semaines ; retour du technicien si besoin, garantie 1 an.',
        '**Urgence** : chaque jour de la semaine, tard le soir compris, au départ de Saint-Maurice ; voiture sans logo possible.',
      ],
    },
    barometre: 'Mesures, ponte, saut, durée du développement : aucun chiffre de cette page n’est avancé sans référence publique, rassemblée en bas de page. Envie d’approfondir ? Parcourez [les étapes de la vie d’une puce](/blog/cycle-de-vie-puce) ou notre page générale [désinsectisation contre les puces en Île-de-France](/services/puces).',
    interventionNote: 'Avant notre venue, notre dossier [les puces, tout savoir](/blog/puces-tout-savoir) détaille stades, symptômes et faux pas classiques ; si vous hésitez encore sur la bestiole, [identifier un nuisible](/identifier-nuisible) vous guide pas à pas.',
    methodes: {
      titre: 'Chevilly-Larue : comment nous combinons les outils pour l’élimination des puces',
      intro: 'L’œuf tombe au sol, la larve s’enfonce dans les fibres, le cocon colle aux recoins, l’adulte saute : chaque stade appelle sa riposte.',
      items: [
        { t: 'Le produit professionnel à régulateur de croissance', x: 'Notre technicien certifié le répartit sur planchers, plinthes et sièges rembourrés. Il tue l’adulte et empêche la relève de se former, y compris dans les recoins invisibles : c’est le pilier du traitement.' },
        { t: 'La vapeur sèche', x: 'Une buse brûlante, presque sans eau, pour les assises, le coussin du chien ou le panier du chat, sans aucun produit.' },
        { t: 'L’aspiration', x: 'Neuf œufs sur dix partent dans le sac, mais à peine un quart des larves, cramponnées aux fibres. Précieuse en amont comme en aval, elle ne suffit jamais seule.' },
        { t: 'Le cycle à 60 °C', x: 'Draps, plaids, coussin déhoussable, couverture de l’animal : direction la machine, programme chaud, la veille de notre venue.' },
        { t: 'Le diffuseur en bombe, une fausse bonne idée', x: 'Les entomologistes du Kentucky le déconseillent face aux puces ; nous lui préférons un traitement ciblé des rainures et du dessous des meubles, où se terrent larves et cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos puces à notre société de désinsectisation à Chevilly-Larue',
      items: [
        { t: 'Un montant connu d’emblée', x: '120 € TTC minimum en appartement, et pour le reste une estimation offerte sur photo, avant toute visite.' },
        { t: 'Une origine élucidée', x: 'Animal, précédent occupant, retour d’été, rongeurs, matou errant, fauteuil chiné : on ne ferme le dossier qu’une fois la porte d’entrée des puces identifiée.' },
        { t: 'Un logement traité en entier', x: 'Chaque pièce où l’animal a ses habitudes, ses tissus et son panier, et pas uniquement la chambre qui démange.' },
        { t: 'Le Certibiocide', x: 'Une certification obligatoire pour manier ces produits, et des consignes claires pour les enfants, les chats, les chiens et les poissons.' },
        { t: 'De la discrétion', x: 'Sur simple demande, une voiture sans inscription stationne devant chez vous.' },
        { t: 'Un suivi écrit', x: 'Garantie d’un an, retour si besoin, et attestation transmissible au propriétaire ou au syndic.' },
      ],
    },
    attente: {
      titre: 'Préparer son logement de Chevilly-Larue avant le traitement des puces',
      faire: [
        'Aspirer **chaque pièce** à fond, rainures et dessous de lits inclus, puis descendre le **sac noué** au conteneur.',
        'Mettre en machine à **60 °C** coussin de l’animal, couvertures, linge de lit et housses.',
        'Caler la visite chez le **vétérinaire** à la même date que la nôtre.',
        'Ramasser tout ce qui traîne **au sol** : jouets, chaussures, cartons, vêtements.',
        'Prendre en photo **un insecte**, **vos boutons** ou le coin de l’animal, pour l’estimation.',
      ],
      eviter: [
        'Vider une **bombe insecticide** du supermarché dans le salon.',
        'Passer une serpillière **très mouillée** la veille.',
        'Changer le panier **de pièce** : la zone contaminée s’agrandit.',
        'Négliger la **protection de l’animal** sous prétexte que la maison sera traitée.',
        'Entasser coussins et plaids contaminés **à la cave** : ils y garderont leurs puces.',
      ],
      note: 'Aucun animal chez vous, mais des boutons quand même ? Commencez par [des puces dans une maison sans animal](/blog/puces-maison-sans-animal), puis transmettez-nous un cliché.',
    },
    tarifsIntro: 'Le coût d’un traitement anti-puces chevillais varie selon les mètres carrés, les pièces où vit l’animal et le type de revêtement (parquet, moquette, carrelage). Nous l’annonçons par téléphone ou après photo, jamais une fois sur place.',
    garantie: {
      titre: 'Des puces encore visibles après notre passage à Chevilly-Larue : ce que prévoit la garantie',
      paras: [
        'Revoir une puce quelques jours après n’a rien d’inquiétant : la sortie des cocons dure une quinzaine, et les spécialistes du Kentucky admettent la présence de rares survivantes plusieurs semaines durant. Gardez le rythme de l’aspirateur et laissez agir le produit.',
        'Passé **un mois**, si les piqûres continuent, un second traitement peut s’imposer. Douze mois durant, nous revenons constater puis traiter **si besoin**, en recherchant d’abord la faille : animal sans protection, rongeurs, chat errant, chambre négligée.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics, établissements et entreprises de Chevilly-Larue : les puces à plus grande échelle',
      intro: 'Cités des années 1950, établissements de soins, zones d’activité autour du marché : ici, une infestation peut déborder d’un seul logement. Chaque visite donne lieu à un rapport.',
      items: [
        { t: 'Organismes HLM et copropriétés', x: 'Inspection des sous-sols et locaux partagés, identification de la source (souris, rats, chats), désinsectisation des espaces communs puis des logements touchés, dératisation coordonnée.' },
        { t: 'Établissements d’accueil', x: 'Maisons de retraite, centres de soins, foyers : intervention chambre par chambre, aux horaires convenus avec la direction, sur devis.' },
        { t: 'Entreprises et entrepôts', x: 'Vestiaires, bureaux, salle de pause : élimination des puces amenées par des rongeurs, adossée à un plan de dératisation, sur devis.' },
        { t: 'Propriétaires qui louent', x: 'Traitement d’un appartement libre entre deux baux lorsque le sortant avait un animal, avec un certificat pour votre dossier.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder son logement sans puces à Chevilly-Larue',
      items: [
        { t: 'Un antiparasitaire suivi', x: 'Choisi avec le vétérinaire et renouvelé à temps, il protège l’animal et, par ricochet, la maison.' },
        { t: 'Des aspirations régulières', x: 'Sols, plinthes, canapé, et l’embout étroit glissé dans les rainures : les œufs disparaissent avant d’éclore.' },
        { t: 'Un panier propre', x: 'Coussin, couverture et plaid de l’animal font un tour en machine chaude à intervalles réguliers.' },
        { t: 'Un jardin dégagé', x: 'Sous la terrasse, au pied des haies, derrière l’abri : chassez l’ombre humide où se couchent les chats du voisinage.' },
        { t: 'Des caves surveillées', x: 'Crottes de souris ou de rat dans un box ? Prévenez sans attendre le gestionnaire : une colonie peut faire remonter des puces.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Chevilly-Larue (94550) : nous répondons 7 jours sur 7',
      paras: [
        'Nourrisson criblé de boutons, emménagement bloqué, aïeul privé de sommeil : de telles **urgences** passent devant le reste de notre agenda, dimanche et soirées compris.',
        'Un message WhatsApp avec photo, ou un appel au **07 68 07 72 19**, et vous obtenez montant et horaire. Notre **exterminateur de puces** quitte Saint-Maurice équipé du pulvérisateur et de la machine à vapeur, prêt à lancer le traitement de toutes les pièces sur-le-champ.',
      ],
    },
    mairieNote: 'Un sous-sol envahi de souris ou un local squatté par des chats errants, à l’origine de puces chez vous ? Le premier interlocuteur reste le **bailleur** ou le **syndic** de l’immeuble. Faute de réaction, et si la salubrité est en jeu, l’hôtel de ville de Chevilly-Larue, garant de l’hygiène publique locale, peut être sollicité.',
  },
}

export default fiche
