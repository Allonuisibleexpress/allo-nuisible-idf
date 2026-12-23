// Fourmis à Corbeil-Essonnes (91100), refonte du 23/12/2026. Fil de la page : compter les files. Une ou deux colonnes, un ou deux nids,
// une ou deux espèces ? Écho local : deux communes réunies en 1951, deux cours d’eau qui se rejoignent. Faits : geo.api (91174),
// Insee RP 2023 (24 905 logements, 19 186 appartements, 5 253 maisons, 25,4 % de 2006 à 2020, 1 419 d’avant 1919, 60,7 % de locataires,
// 2 hôtels et 127 chambres), article Wikipédia. Seule limitrophe avec page fourmis : Évry-Courcouronnes.
// Écartés : entreprises, sociétés foncières, Grands Moulins comme site infesté, emplacement exact des chemins photographiés.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('91174', 'Corbeil-Essonnes')
const WIKI_VILLE = wiki('Corbeil-Essonnes', 'fusion de 1951, confluent de l’Essonne et de la Seine, îles, ponts, relief, dix-neuf quartiers')
const INSEE_COR = { label: 'Insee, dossier complet, Corbeil-Essonnes (91174) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91174' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une file, ou deux ? À Corbeil-Essonnes, ville née de deux communes et bâtie là où l’Essonne rejoint la Seine, la question tombe bien. Deux colonnes de fourmis aux deux bouts d’un logement peuvent sortir du même nid, de deux nids, ou appartenir à deux espèces qui ne se traitent pas avec le même gel. Avant de poser quoi que ce soit, nous comptons.',
  societe: {
    titre: 'Société de désinsectisation à Corbeil-Essonnes (91100) : compter les files avant de traiter',
    paras: [
      'Le réflexe habituel consiste à s’occuper de la file que l’on voit. L’addition est alors fausse : une deuxième colonne peut passer derrière le réfrigérateur, sous la baignoire ou au ras de la terrasse. Traiter l’une sans connaître l’autre, c’est croire le problème réglé et le retrouver dix jours plus tard. Notre **société de désinsectisation** commence donc par recenser les pistes : combien, dans quelles pièces, vers quels trous. Le choix du produit vient après.',
      'Le procédé convient bien à cette ville de **54 471 habitants** (geo.api.gouv.fr), étendue sur 11,02 km². Corbeil et Essonnes ont fusionné en 1951, et Wikipédia note que la distinction entre les deux reste marquée. L’encyclopédie y dénombre dix-neuf quartiers, seize ponts sur la rivière et six îles formées par l’Essonne. Maisons du centre, pavillons des hauteurs, grands ensembles, résidences récentes : deux appels du même après-midi peuvent donc décrire deux fourmis sans aucun rapport.',
      'Nous venons de Saint-Maurice sept jours sur sept, y compris le soir. Pour d’autres hôtes indésirables, voyez nos pages [cafards](/cafards/corbeil-essonnes), [punaises de lit](/punaises-de-lit/corbeil-essonnes), [acariens](/acariens/corbeil-essonnes) et [nids de frelons](/destruction-nid-frelon/corbeil-essonnes) à Corbeil-Essonnes. Si vous entendez des grattements en plus de voir des insectes, comptez aussi les [souris](/souris/corbeil-essonnes) : deux nuisibles différents peuvent partager une cuisine.',
    ],
  },
  chiffres: [
    { valeur: '19 186', texte: 'appartements à Corbeil-Essonnes en 2023, soit 77,0 % des logements (Insee). En immeuble, on compte les files chez soi, puis on demande aux voisins de compter les leurs.', source: INSEE_COR },
    { valeur: '5 253', texte: 'maisons la même année, 21,1 % du parc. Deux façades au moins, un devant et un derrière : l’inspection se fait des deux côtés.', source: INSEE_COR },
    { valeur: '1 reine', texte: 'de fourmi noire des jardins peut vivre une vingtaine d’années, et le record en laboratoire est de 28 ans et 8 mois. Tuer cent ouvrières ne change pas ce compte-là.', source: WIKI_LASIUS },
    { valeur: '1,5 à 2,5 mm', texte: 'pour une ouvrière de fourmi pharaon, contre 7 à 15 mm pour une charpentière. Quand deux files coexistent, l’écart se voit d’un coup d’œil.', source: WIKI_PHARAON },
  ],
  quartiers: {
    titre: 'Fourmis à Corbeil-Essonnes : cinq décors, et la deuxième file à y chercher',
    intro: 'Le terrain corbeil-essonnois descend jusqu’à 32 mètres d’altitude au centre et monte à 92 mètres du côté du plateau, d’après Wikipédia. Place pavée, berge, square, talus, quai : dans chacun de ces décors, nous indiquons la file que l’on remarque et celle que l’on oublie. Aucun de ces endroits n’est signalé comme infesté.',
    zones: [
      {
        nom: 'Le centre-ville et la place de l’hôtel de ville',
        texte: 'Pavés, massifs rouges, suspensions fleuries sur les lampadaires, jardinières aux fenêtres : devant l’hôtel de ville, il y a de la terre au sol et de la terre en l’air. Dans les rues voisines, on remarque d’abord la file du seuil, celle qui vient du trottoir. La seconde peut arriver par l’étage, depuis une jardinière de fenêtre. Dans un commerce ou un logement du centre, nous ouvrons donc les volets et nous regardons les appuis avant de conclure qu’il n’existe qu’une seule entrée.',
        photo: photoVille('corbeil-essonnes', 'hdv-5.jpg', 'Hôtel de ville de Corbeil-Essonnes au fond d’une place pavée, lampadaires garnis de fleurs et jardinières aux fenêtres', 'La place de l’**hôtel de ville** : des fleurs au sol, d’autres aux fenêtres, donc deux hauteurs à vérifier dans les rues autour.', 'Reinhardhauke', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_H%C3%B4tel_de_ville_5.JPG'),
      },
      {
        nom: 'Le bord de l’Essonne et ses maisons au ras de l’eau',
        texte: 'Un mur de berge couvert de feuillage, un saule qui trempe, une maison claire dont le pied touche presque la rivière : ce paysage réunit de la végétation et de l’humidité. Côté jardin, la file noire est la plus facile à voir. Côté eau, c’est le bois qu’il faut contrôler, volet, plancher bas ou menuiserie exposée, car une charpentière s’installe dans une pièce mouillée ou abîmée. L’une se traite par un appât, l’autre demande aussi une réparation : autant les distinguer dès la première visite.',
        photo: photoVille('corbeil-essonnes', 'essonne-2024.jpg', 'Rivière Essonne à Corbeil, mur de berge sous le feuillage, saule pleureur et maison claire aux volets jaunes au bord de l’eau', 'L’**Essonne** au pied des maisons : une file au jardin, un bois humide côté rivière, deux enquêtes à mener ensemble.', 'Matgrt', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:L%27Essonne_%C3%A0_Corbeil_2024.jpg'),
      },
      {
        nom: 'Le square Crété, allées Aristide-Briand',
        texte: 'Une allée de terre, un banc, de l’herbe roussie par l’été : voilà un endroit où les fourmis ont toute leur place. Les compter ici n’a aucun intérêt, les traiter non plus. L’université du Kentucky leur reconnaît un rôle utile dans les jardins, où elles aèrent le sol et recyclent les débris. Ce square nous sert surtout de repère : si vous habitez à côté et que deux files entrent chez vous, ce n’est pas le parc qu’il faut mettre en cause, ce sont les deux ouvertures de votre façade.',
        photo: photoVille('corbeil-essonnes', 'square-crete.jpg', 'Square Crété à Corbeil-Essonnes, banc de bois, pelouse sèche et allée de terre claire sous de grands arbres', 'Le **square Crété** : dehors, on laisse les fourmis tranquilles ; on ne compte que celles qui franchissent un mur.', 'Poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_-_2017-06-21_-_IMG_2182.jpg'),
      },
      {
        nom: 'Le chemin du CGB et les pavillons en surplomb',
        texte: 'La chaussée grimpe entre deux talus d’herbe haute, et des maisons blanches s’alignent au-dessus. Sur une pente, l’avant et l’arrière d’une maison ne sont pas à la même hauteur : la terre peut arriver au ras d’une fenêtre d’un côté et laisser un sous-sol dégagé de l’autre. Deux niveaux de terrain, deux entrées possibles. Nous inspectons donc le garage et la terrasse séparément avant de décider s’il s’agit d’une même colonie qui contourne la maison ou de deux voisines qui s’ignorent.',
        photo: photoVille('corbeil-essonnes', 'chemin-cgb.jpg', 'Route en montée entre deux talus herbeux à Corbeil-Essonnes, maisons blanches alignées en haut à droite', 'Le **chemin du CGB** entre ses talus : sur un terrain en pente, l’avant et l’arrière d’une maison se vérifient à part.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chemin_du_CGB_Corbeil-Essonnes.jpg'),
      },
      {
        nom: 'Le chemin des Bas Vignons, face à la Seine',
        texte: 'De l’herbe, un banc, des péniches amarrées sur l’autre bord : la Seine parcourt 6,8 km dans la commune, selon Wikipédia. Nous intervenons aussi dans les péniches habitées, et le comptage y suit une logique propre : la passerelle et les amarres d’un côté, les bacs plantés du pont de l’autre. Dans une maison proche du quai, on regarde plutôt le pied de façade, la clôture et l’abri. Un bois resté au contact d’une terre humide reçoit toujours un examen à part.',
        photo: photoVille('corbeil-essonnes', 'chemin-bas-vignons.jpg', 'Chemin des Bas Vignons à Corbeil-Essonnes en automne, banc sur la berge et péniches amarrées de l’autre côté de la Seine', 'Le **chemin des Bas Vignons** : sur une péniche comme dans une maison du quai, on cherche deux accès plutôt qu’un.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chemin_des_Bas_Vignons_(Corbeil-Essonnes).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Une, deux, trois, quatre fourmis : les espèces à distinguer à Corbeil-Essonnes',
    intro: 'Deux files d’insectes identiques peuvent mener au même nid et au même traitement. Deux files d’insectes différents en demandent deux. Tout commence donc par une comparaison, à faire sur deux photos prises de la même distance.',
    items: [
      {
        nom: 'La noire des jardins : une file longue, bien rangée',
        texte: 'Lasius niger mesure **3 à 5 mm** et vit en sociétés de **5 000 à 15 000 individus** selon la saison. Avec un tel effectif, une seule colonie peut alimenter plusieurs pistes en même temps, vers l’évier et vers la gamelle du chat, par exemple. Deux files noires dans deux pièces ne veulent donc pas dire deux nids : nous les suivons vers l’extérieur pour voir si elles se rejoignent sous la terrasse ou au pied du même mur.',
        photo: { ...PH_LASIUS, legende: 'La **noire des jardins** : à Corbeil-Essonnes, deux pistes de cette espèce peuvent partir d’une seule et même colonie.' },
      },
      {
        nom: 'La pharaon : des points jaunes dans plusieurs pièces',
        texte: 'Monomorium pharaonis ne dépasse pas **2,5 mm** et vit toute l’année dans les **bâtiments chauffés**, qu’il s’agisse d’immeubles, d’hôpitaux ou de résidences. On la repère mal : une petite traînée dans la salle de bains, une autre près du compteur. C’est l’espèce pour laquelle le comptage dépasse votre porte d’entrée, car le logement d’à côté peut avoir la sienne. L’enquête se mène alors avec le bailleur, palier par palier.',
        photo: { ...PH_PHARAON, legende: 'La **pharaon** : dans un immeuble corbeil-essonnois, chaque voisin prévenu aide à compter les logements touchés.' },
      },
      {
        nom: 'La charpentière : peu d’insectes, mais un indice au sol',
        texte: 'Camponotus ligniperda affiche **7 à 15 mm** et n’a pas besoin d’être en foule pour se faire remarquer. Avec elle, on compte moins les fourmis que les petits tas de sciure, au pied d’un bois **humide ou abîmé**. Un seul tas, une seule pièce à examiner ; deux tas dans deux endroits, et nous cherchons une fuite commune. Les insectes ailés de cette espèce sortent surtout en mai et juin.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **charpentière** : près de l’Essonne ou ailleurs, comptez les tas de sciure plutôt que les ouvrières.' },
      },
      {
        nom: 'La fourmi des gazons : des monticules, pas une invasion',
        texte: 'Tetramorium est petite, brun foncé, et vit parmi les **pelouses**, les **dalles** et les **pavés**. Dans une allée, il est normal de voir plusieurs petits cônes de terre fine ; cela ne fait pas dix problèmes. Nous n’en retenons qu’un, celui qui touche la maison. Si une file relie un cône au bas d’une porte, l’entrée se traite et le joint se refait. Les autres restent où ils sont.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : plusieurs cônes de terre dans une allée, une seule file à surveiller, celle de la porte.' },
      },
    ],
  },
  local: {
    titre: 'À Corbeil-Essonnes, pourquoi deux pistes valent mieux qu’une conclusion hâtive',
    paras: [
      'La géographie locale invite à la prudence. Wikipédia décrit une crête entre les vallées du fleuve et de la rivière, une plaine alluviale où l’Essonne serpente, et une pente très raide au sud, avec quarante mètres de dénivelé sur deux cents mètres. Une maison à flanc de coteau peut avoir de la terre contre sa façade nord et rien contre sa façade sud. Compter les files, c’est aussi noter de quel côté du bâtiment elles arrivent.',
      'L’âge du bâti brouille les cartes à son tour. L’Insee recense **1 419 résidences principales** achevées avant 1919 et **5 493** achevées entre 2006 et 2020, un quart du total à elles seules. Dans une construction ancienne, les entrées se cachent dans la pierre et les boiseries ; dans une résidence neuve, elles se concentrent autour des baies et des fourreaux. Entre les deux, une extension récente accolée à un mur d’autrefois réunit les deux types : la file de gauche et celle de droite n’ont alors pas la même histoire.',
      'Il faut aussi compter avec les gens. Six ménages sur dix environ louent leur logement, et une personne qui vient d’arriver ne sait pas ce que l’occupant précédent a vu. Interroger le voisin de palier, le gardien, l’ancien locataire si on le connaît, permet de reconstituer le nombre de pistes au fil des mois. Trois témoignages concordants sur le même angle de cuisine valent un long discours.',
      'Enfin, tout ce qui se compte n’appelle pas un traitement. Les fourmis des berges, des îles, du parc et des talus n’entrent pas dans le décompte. L’université du Kentucky conseille d’agir quand elles s’introduisent dans un bâtiment ou causent des dégâts, et nous nous en tenons à cette règle. Vous pouvez approfondir avec notre page sur [les espèces de fourmis](/fourmis) et leurs habitudes.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Corbeil-Essonnes (91100) : compter d’abord, poser le gel ensuite',
    etapes: [
      { t: 'Vous comptez, nous écoutons', x: 'Au téléphone ou sur WhatsApp, dites-nous combien de files vous voyez, dans quelles pièces et depuis quand. Joignez une photo par file. Nous vous répondons avec une identification probable et un prix : **dès 120 € TTC en appartement**, devis gratuit pour une maison, un jardin ou une activité ([grille des tarifs](/tarifs/fourmis)).' },
      { t: 'Nous comptons à notre tour', x: 'Le technicien reprend chaque piste depuis son extrémité visible et la remonte jusqu’au trou, au joint ou au tuyau. Il fait ensuite le tour extérieur. À ce stade, deux files deviennent parfois une seule, et une troisième apparaît derrière un meuble. Vous savez alors combien d’entrées sont en cause avant toute pose.' },
      { t: 'Un appât par espèce, des gouttes par file', x: 'Chaque piste reçoit son **gel appât professionnel**, choisi selon l’insecte. Les ouvrières l’emportent, le partagent avec le nid et le font parvenir à la reine. Un nid visible, sous une dalle ou dans un bois, est aussi traité directement par un technicien titulaire du **Certibiocide**.' },
      { t: 'On recompte ensemble', x: 'En général, le trafic diminue sous 48 h. Lors d’un contrôle, chaque piste est revue : file éteinte, file ralentie, file oubliée. Un second passage a lieu si besoin, les entrées sont colmatées, et la garantie court pendant un an sur les zones traitées. Une attestation peut être remise au bailleur ou au syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Corbeil-Essonnes (91100) : cinq situations types, comptées pour vous',
    cas: [
      { t: 'Deux files, une seule colonie', x: 'Une piste noire dans la cuisine, une autre dans l’entrée, des insectes identiques. Dehors, les deux convergent vers la même dalle de terrasse. Un seul nid, deux portes : les deux reçoivent du gel, le nid est traité, les deux joints sont repris.' },
      { t: 'Deux files, deux espèces', x: 'Des ouvrières sombres au seuil du balcon, des points jaune pâle derrière les toilettes. La première file vient de dehors, la seconde de l’immeuble. Nous posons deux appâts distincts, à deux endroits, et nous conseillons d’avertir le gestionnaire pour la seconde.' },
      { t: 'Une file, trois logements', x: 'Trois voisins superposés voient chacun « leurs » fourmis. Reportées sur un même schéma, les observations dessinent une seule trajectoire le long d’une gaine. Le traitement se commande alors ensemble, ce qui évite trois demi-traitements.' },
      { t: 'Aucune file, mais de la sciure', x: 'Une fenêtre de rez-de-chaussée laisse tomber une poudre claire, et une ou deux grosses fourmis passent le soir. Pas de colonne à suivre : c’est le bois qui parle. On traite la galerie, on cherche l’origine de l’eau, on remplace la pièce si elle ne tient plus.' },
      { t: 'Dix cônes de terre, zéro fourmi dedans', x: 'L’allée du pavillon est constellée de petits tas, la maison est vide d’insectes. Le devis tient en une phrase : rien à traiter. Nous conseillons un joint de seuil en bon état, et de nous rappeler si une file se dirige vers la porte.' },
    ],
  },
  quiPaie: {
    titre: 'Une file chez vous, une autre chez le voisin : qui règle le traitement des fourmis à Corbeil-Essonnes ?',
    paras: [
      'Le nombre de logements touchés oriente la réponse. Une seule file, dans un seul appartement, sans défaut du bâtiment : l’entretien courant du locataire est en général invoqué. Une file présente dès la remise des clés, ou qui profite d’une fissure : le **bailleur** est concerné, puisque l’article 6 de la loi du 6 juillet 1989 lui impose de fournir un logement décent, exempt de nuisibles et de parasites. Le premier écrit daté, avec photos, est votre meilleur allié.',
      'Quand plusieurs voisins comptent chacun une file, la demande gagne à être commune. Un courrier signé de trois logements, avec un croquis, pèse davantage que trois appels dispersés. C’est au **syndic** ou au bailleur de commander le traitement des parties communes, et cette dépense compte parmi les charges que le propriétaire peut récupérer, selon service-public.fr. Un désaccord persiste ? L’ADIL et le conciliateur de justice sont là pour cela.',
      'Côté propriétaires occupants, 8 315 ménages en 2023 d’après l’Insee, la facture leur revient, avec un avantage : ils peuvent décider tout de suite. Notre attestation précise l’espèce et les zones traitées. Pour les cas plus embrouillés, voyez [location, copropriété et nuisibles : qui paie](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Je vois deux files de fourmis dans mon appartement de Corbeil : est-ce deux fois plus grave ?', a: 'Pas forcément. Une même colonie de fourmis noires peut entretenir plusieurs pistes à la fois. Comparez la taille et la couleur des insectes sur deux photos : s’ils sont identiques, il s’agit peut-être d’un seul nid ; s’ils diffèrent, prévoyez deux traitements.' },
    { q: 'Comment compter les files sans les perturber ?', a: 'Regardez à trois moments de la journée, sans rien nettoyer, et posez un morceau de papier à côté de chaque piste avec l’heure. Déplacez seulement les meubles légers. Vous obtiendrez en une journée des informations utiles dès l’appel.' },
    { q: 'J’habite aux Tarterêts et mes voisins ont aussi des fourmis : faut-il se regrouper ?', a: 'Oui, c’est même la meilleure façon d’avancer. Notez les étages, les pièces et la couleur des insectes, puis envoyez un seul message au bailleur. Si la pharaon est confirmée, un traitement limité à un logement risque de laisser la colonie en place ailleurs.' },
    { q: 'Ma maison est au bord de l’Essonne : l’eau amène-t-elle davantage de fourmis ?', a: 'Rien ne nous permet de le dire. L’humidité compte surtout pour le bois : une pièce mouillée ou abîmée peut accueillir la charpentière. Contrôlez les menuiseries basses, l’abri et le ponton éventuel. Pour la fourmi noire, c’est le jardin et le seuil qui importent.' },
    { q: 'Une ancienne maison du centre de Corbeil a-t-elle plus d’entrées qu’une résidence neuve ?', a: 'Elle en a d’autres, plutôt que davantage. Joints de pierre, vieux seuils et boiseries d’un côté ; fourreaux, rails de baie et joints de dilatation de l’autre. Dans les deux cas, la recherche se fait en suivant les insectes, pas en devinant selon la date de construction.' },
    { q: 'Traitez-vous les péniches habitées amarrées sur la Seine ?', a: 'Oui, pour les péniches qui servent de logement, sur devis. Nous regardons la passerelle, les amarres, les bacs plantés et les bois humides, puis nous posons l’appât à bord. Indiquez-nous l’accès au quai lors de l’appel.' },
    { q: 'Mon pavillon de Moulin-Galant touche la voie ferrée : les fourmis viennent-elles du talus ?', a: 'Elles peuvent y vivre sans jamais vous rendre visite. Nous partons de votre cuisine, pas du talus, et remontons la piste vers l’extérieur. Si elle s’arrête sous votre terrasse, le chemin de fer n’y est pour rien.' },
    { q: 'Je viens de prendre un logement à Montconseil, et l’ancien locataire parlait de fourmis : que faire ?', a: 'Demandez-lui la pièce, la saison et la couleur, puis écrivez au propriétaire avec cette information. Observez les mêmes endroits pendant quelques jours. Même sans insecte visible, une entrée connue peut être calfeutrée dès maintenant, seuil, plinthe ou passage de tuyau.' },
    { q: 'Quel prix pour deux files dans le même appartement ?', a: 'Le tarif débute à **120 € TTC** pour un appartement, et c’est le devis qui fixe le montant selon ce que vous décrivez. S’il faut deux appâts ou étendre le travail à l’extérieur, vous le savez avant notre venue : le devis est gratuit ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Une troisième file apparaît après la pose du gel : est-ce mauvais signe ?', a: 'Non, les ouvrières peuvent changer de parcours. Prenez-la en photo, n’y touchez pas et envoyez-nous l’image : si l’insecte est le même, l’appât en place reste valable, et nous vous disons s’il faut en ajouter à cet endroit.' },
    { q: 'Peut-on tuer la reine soi-même en creusant sous la terrasse ?', a: 'C’est très aléatoire : le nid descend, se ramifie, et la reine ne se montre pas. En retournant tout, vous abîmez la terrasse et vous perdez la piste. Un traitement par appât fait l’inverse, il laisse les ouvrières aller à elle.' },
    { q: 'Pourquoi ne pas mettre des boîtes du commerce sur chaque piste ?', a: 'Une boîte peut convenir à une espèce et être ignorée par une autre, et vous ne savez pas laquelle passe chez vous. Multipliées, elles brouillent aussi le comptage. Si vous en avez déjà posé, laissez-les en place et montrez-nous l’emballage.' },
    { q: 'Le fumigène atteint-il toutes les files à la fois ?', a: 'Il remplit la pièce, mais pas les cachettes : l’université du Kentucky observe que ces diffuseurs n’atteignent pas les insectes abrités. Vos files s’interrompent un moment, votre nid reste intact, et la vaisselle est à relaver.' },
    { q: 'Combien de temps avant de ne plus compter une seule fourmi ?', a: 'Un recul net se voit en général sous 48 h chez nous. L’université de Californie évoque 5 à 10 jours pour une baisse marquée avec un appât, et plusieurs semaines pour l’ensemble de la colonie. Notez le nombre d’ouvrières chaque soir : la courbe rassure.' },
    { q: 'Les fourmis passent sur le tapis d’éveil de mon bébé : comment réagir ?', a: 'Déplacez le tapis au centre d’une autre pièce, aspirez les insectes présents dessus et n’utilisez aucun aérosol à cet endroit. Appelez ensuite : l’appât se place dans une fente ou une boîte fermée, loin des zones de jeu, et nous vous indiquons chaque emplacement.' },
    { q: 'Je dirige un petit hôtel à Corbeil-Essonnes : comment tenir le compte des signalements ?', a: 'Un simple cahier suffit : chambre, date, photo, réponse donnée. Il nous permet de voir si les chambres sont superposées ou voisines. La commune compte deux hôtels et 127 chambres selon l’Insee ; pour les établissements de ce type, l’intervention se fait sur devis, à l’heure qui vous arrange.' },
    { q: 'Des fourmis avec des ailes et d’autres sans : est-ce deux espèces ?', a: 'Pas nécessairement : une colonie produit à certaines périodes des reines et des mâles ailés, à côté de ses ouvrières. Gardez-en deux dans un petit pot pour l’identification. L’article sur les [fourmis volantes](/blog/fourmis-volantes-maison) vous dit quoi vérifier ensuite.' },
    { q: 'Pouvez-vous intervenir en urgence un dimanche à Corbeil-Essonnes ?', a: 'Oui, nous répondons sept jours sur sept au **07 68 07 72 19**, soirs compris. Dites-nous d’emblée si un enfant, une personne fragile ou un commerce est concerné, et combien de pièces sont touchées : le créneau se fixe pendant l’appel.' },
    { q: 'Quelles communes voisines de Corbeil-Essonnes couvrez-vous ?', a: 'Au nord-ouest, [Évry-Courcouronnes](/fourmis/evry-courcouronnes) est limitrophe et possède sa propre page. Nous allons également à Lisses, Villabé, Ormoy, au Coudray-Montceaux, à Saint-Germain-lès-Corbeil ou à Saintry-sur-Seine. La méthode générale figure sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'Que couvre la garantie si une nouvelle file arrive par un autre mur ?', a: 'La garantie d’un an porte sur les zones traitées. Si la file les atteint de nouveau, nous revenons. Si elle surgit dans une partie du logement jamais traitée, envoyez une photo : nous vous dirons s’il s’agit d’un complément ou d’une nouvelle intervention.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_COR, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Fourmis à Corbeil-Essonnes (91100) : sept chiffres à garder en tête',
      points: [
        '**1 tour complet** du logement avant tout traitement, derrière les meubles compris.',
        '**2 files** ne signifient pas toujours deux nids ; comparez d’abord les insectes.',
        '**4 espèces** à distinguer, de la minuscule pharaon à la grosse charpentière.',
        '**120 € TTC**, le prix de départ en appartement ; devis gratuit ailleurs ([tarifs](/tarifs/fourmis)).',
        '**0 bombe** sur les pistes : elle ne touche pas le nid et gêne l’appât.',
        '**48 h** en général pour voir la différence, plusieurs semaines parfois pour toute la colonie.',
        '**1 an** de garantie sur les zones traitées, **7 jours sur 7** au téléphone.',
      ],
    },
    barometre: 'Ici, on compte les logements avec l’Insee et les millimètres avec des sources encyclopédiques ou universitaires. Aucun de ces chiffres ne mesure la présence de fourmis dans la ville. Toutes les références sont regroupées en fin de page ; un article raconte aussi [la vie d’une colonie](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Une bête isolée, sans file, sans aile, sans sciure ? Elle n’est peut-être pas une fourmi. Vérifiez avec notre [outil d’identification des nuisibles](/identifier-nuisible), puis lisez la page [services fourmis](/services/fourmis) si c’en est bien une.',
    methodes: {
      titre: 'Quel traitement anti-fourmis à Corbeil-Essonnes selon le nombre de pistes ?',
      intro: 'Le comptage commande la suite. Voici les cinq configurations que nous distinguons, de la plus simple à la plus étendue.',
      items: [
        { t: 'Une piste, une entrée', x: 'Quelques gouttes de gel au point de passage, un joint repris après l’extinction de la file, un contrôle si besoin. C’est la configuration la plus légère, et elle ne demande ni de vider les placards ni de quitter les lieux.' },
        { t: 'Deux pistes, même insecte', x: 'Les deux entrées sont appâtées le même jour pour que la colonie soit servie des deux côtés. Dehors, nous cherchons le point où elles se rejoignent : le nid s’y trouve peut-être, et il peut alors être traité directement.' },
        { t: 'Deux pistes, deux insectes', x: 'Deux gels, deux emplacements. Mélanger les produits au même endroit n’aurait aucun sens. Le contrôle vérifie chaque file séparément, car elles ne s’éteignent pas forcément à la même vitesse.' },
        { t: 'Des pistes dans plusieurs logements', x: 'La pharaon peut occuper plusieurs points d’un immeuble chauffé. Le bailleur ou le syndic ouvre les accès, nous passons dans chaque logement volontaire et dans les parties communes, avec le même appât partout.' },
        { t: 'Pas de piste, du bois creusé', x: 'Le traitement vise la galerie, repérée grâce à la sciure. L’assèchement et la réparation font partie de la solution : sans eux, la pièce resterait accueillante pour une autre colonie.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Corbeil-Essonnes : six bonnes raisons de compter sur nous',
      items: [
        { t: 'Un comptage avant la pose', x: 'Nous vous montrons par où passent les insectes et où ira le gel.' },
        { t: 'Un seul interlocuteur', x: 'De la photo à l’attestation, vous n’avez pas à raconter trois fois la même histoire.' },
        { t: 'Un montant annoncé', x: 'Dès 120 € TTC en appartement ; pour le reste, un devis écrit et gratuit.' },
        { t: 'Un appât par espèce', x: 'L’élimination de la colonie dépend de ce choix, pas de la quantité de produit.' },
        { t: 'Des gestes certifiés', x: 'Les techniciens possèdent le Certibiocide et placent le gel hors d’atteinte des enfants et des animaux.' },
        { t: 'Une arrivée discrète', x: 'Véhicule banalisé sur demande, utile dans un hall passant ou devant une vitrine.' },
      ],
    },
    attente: {
      titre: 'D’ici notre venue à Corbeil-Essonnes : cinq choses à noter, cinq à éviter',
      faire: [
        'Noter le **nombre de files** et leur pièce.',
        'Regarder **derrière** le frigo et la machine à laver.',
        'Faire le **tour extérieur**, devant puis derrière.',
        'Prendre une **photo par piste**, avec une pièce de monnaie.',
        'Chercher une **poudre de bois** sous les fenêtres.',
      ],
      eviter: [
        'Traiter **une seule** des deux files.',
        'Passer l’**aérosol** partout avant notre visite.',
        'Lancer un **fumigène** dans une pièce fermée.',
        'Laver à grande eau le **trajet** des ouvrières.',
        'Changer de **produit** tous les deux jours.',
      ],
      note: 'La file principale vise vos placards ? Notre article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) donne les bons réflexes du soir même.',
    },
    tarifsIntro: 'Pour établir un prix à Corbeil-Essonnes, trois nombres nous suffisent en général : combien de files, combien de pièces, combien de logements. Ajoutez une photo de l’insecte et dites-nous s’il y a une terrasse ou un jardin, et le devis part sans visite préalable.',
    garantie: {
      titre: 'Garantie fourmis à Corbeil-Essonnes : un an, sur les zones traitées',
      paras: [
        'Le comptage du premier jour sert encore des mois plus tard. Si une file revient sur une zone traitée au cours de l’année, nous comparons : même entrée, même insecte, ou nouvelle venue ? Un contrôle suit, puis un complément de traitement si nécessaire.',
        'Deux choses aident la garantie à bien fonctionner : prévenir dès les premières ouvrières, et ne pas répandre un autre produit sur l’appât. Si le retour s’explique par une partie commune ou un bois resté humide, nous vous le disons clairement pour que la bonne personne agisse.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux, foyers et syndics de Corbeil-Essonnes : noter chaque file',
      intro: 'Dans un local où passe du monde, chacun voit une fourmi et personne ne note rien. Un cahier partagé change la donne, et il nous permet d’intervenir au bon endroit.',
      items: [
        { t: 'Métiers de bouche', x: 'Réserve, laboratoire, salle : trois zones, à noter séparément. Nous passons après la fermeture, à distance des denrées, et l’attestation complète votre dossier d’hygiène, le règlement (CE) 852/2004 demandant de lutter contre les nuisibles.' },
        { t: 'Bureaux et ateliers', x: 'La cuisine du personnel concentre les signalements, mais la salle de réunion du bout du couloir a peut-être sa propre file. Nous visitons les deux, tôt, le soir ou le week-end.' },
        { t: 'Foyers et Ehpad', x: 'Une personne centralise les observations des équipes. Le gel se pose en boîtes fermées, chambre par chambre, sans pulvérisation, et chaque emplacement est communiqué à la direction.' },
        { t: 'Syndics et bailleurs', x: 'Demandez aux habitants leur étage, la pièce concernée et la couleur des insectes. Leurs réponses nous disent s’il faut traiter un logement, une colonne ou l’ensemble du bâtiment.' },
      ],
    },
    prevention: {
      titre: 'Corbeil-Essonnes : ramener le compteur à zéro, et qu’il y reste',
      items: [
        { t: 'Un tour, deux fois l’an', x: 'Au printemps et à la fin de l’été, vérifiez les deux façades, la terrasse et le garage. Dix minutes suffisent.' },
        { t: 'Trois joints à surveiller', x: 'Seuil d’entrée, bas de baie, passage de tuyau sous l’évier : l’université du Kentucky recommande de les calfeutrer.' },
        { t: 'Aucune branche au mur', x: 'Végétation et paillage écartés de la façade, comme le conseille l’université de Californie, et une passerelle disparaît.' },
        { t: 'Zéro bois mouillé', x: 'Gouttière réparée, volet repeint, tas de bûches éloigné : la charpentière n’a plus de point de chute.' },
        { t: 'Une boîte par denrée', x: 'Sucre, miel, croquettes : ce qui est fermé ne nourrit personne d’autre que vous.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Corbeil-Essonnes (91100) : un appel, un prix, un créneau',
      paras: [
        'Plusieurs pièces envahies à la fois, des ailées qui sortent d’un mur, une vitrine alimentaire touchée avant un samedi de vente : dans une **urgence**, ne perdez pas de temps à tout compter. Téléphonez au **07 68 07 72 19**, tous les jours et le soir aussi, et envoyez les photos comme elles viennent.',
        'L’**exterminateur** comptera avec vous sur place. D’ici là, sortez les aliments de la zone, laissez les pistes en l’état et prévenez le voisin mitoyen ou le gardien. Votre **urgence** est peut-être aussi la sienne.',
      ],
    },
    mairieNote: 'Si une colonie installée dans un square, une école ou un trottoir envoie des files chez plusieurs riverains de Corbeil-Essonnes, signalez-le à la mairie avec le nombre de logements concernés. Pour une cour, une cave ou un hall privé, l’interlocuteur reste le syndic ou le bailleur.',
  },
}

export default fiche
