// Mites dans le Val-d’Oise (95) : page département écrite le 25/12/2026. Fil conducteur : la porte d’entrée des mites (courses, carton, palier, valise, toit, meuble récupéré, coffre de voiture, abri).
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et communes), géographie (Wikipédia), universités et textes publics cités dans lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from './commun'

const INSEE = inseeDep('95', 'Val-d’Oise')
const COMMUNES = { label: 'Insee, dossiers complets par commune : types de logements, emménagements récents et hôtels des villes du Val-d’Oise citées ici', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const GEO_95 = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 183 communes du Val-d’Oise', url: 'https://geo.api.gouv.fr/departements/95/communes?fields=nom,code,population' }
const WIKI_95 = wiki('Val-d’Oise', 'forêts, Vexin français, plaine de France, aéroport')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Personne n’invite une mite, et pourtant elle est là. Dans un paquet de riz rapporté des courses ? Avec un fauteuil récupéré ? Par le palier, ou depuis un nid sous les tuiles ? Dans le Val-d’Oise, nous remontons le trajet de l’insecte jusqu’à sa porte d’entrée. Une fois cette porte trouvée, on traite le foyer et on évite de la rouvrir.',
  societe: {
    titre: 'Société de désinsectisation dans le Val-d’Oise (95) : par où les mites sont-elles entrées ?',
    paras: [
      'Se débarrasser des mites sans chercher leur arrivée, c’est éponger sans fermer le robinet. Certaines voyagent à l’état d’œuf ou de larve, cachées dans un aliment. D’autres suivent un tapis, une couverture, un manteau. Quelques-unes volent simplement d’une cuisine à l’autre. Notre **société de désinsectisation** reconstitue ce parcours avec vous, car il indique ce qu’il faut ouvrir, ce qu’il faut isoler et ce que l’on peut laisser tranquille.',
      'Le Val-d’Oise compte **1 281 653 habitants** et **183 communes** (Insee). Wikipédia lui prête un double visage : un sud très urbanisé, d’Argenteuil à Sarcelles, puis des espaces ruraux dans le Vexin français et la plaine de France. Les occasions d’entrer ne sont donc pas les mêmes derrière une porte palière et derrière un portail. La **mite alimentaire** et la **mite des vêtements**, elles, gardent partout leurs habitudes.',
      'L’équipe est basée à Saint-Maurice (94) et se déplace tous les jours, dimanche compris, avec des techniciens titulaires du **Certibiocide**. Ci-dessous, huit chemins d’entrée servent de guide vers les pages de trente villes. Si l’intrus n’est pas une mite, partez plutôt de [la liste de nos services dans le Val-d’Oise](/zones/val-d-oise).',
    ],
  },
  chiffres: [
    { valeur: '56,8 %', texte: 'des logements du Val-d’Oise sont des appartements et 41,8 % des maisons : deux manières d’entrer chez vous, par le palier ou par le jardin.', source: INSEE },
    { valeur: '16,3 % et 6,1 %', texte: 'des ménages installés depuis moins de deux ans, à Cergy puis à Goussainville. Ce sont des cartons que l’on compte ici, pas des mites.', source: COMMUNES },
    { valeur: '11 386', texte: 'chambres d’hôtel dans 99 établissements au 1er janvier 2026 : à chaque séjour, des vêtements arrivent et repartent.', source: INSEE },
    { valeur: '2 à 14 jours', texte: 'séparent la ponte de l’éclosion chez la mite alimentaire : un paquet qui semblait net au retour des courses peut changer d’aspect ensuite.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites dans le Val-d’Oise : huit portes d’entrée et la page de votre ville',
    intro: 'Chaque groupe de villes illustre un trajet possible. Il ne dit pas que ce trajet y est plus courant qu’ailleurs : une valise peut arriver à Domont et un fauteuil à Cergy. Lisez votre secteur, puis retenez la porte qui ressemble à votre histoire.',
    zones: [
      {
        nom: 'Le sac de courses : Argenteuil, Bezons, Sannois, Saint-Gratien',
        texte: 'Dans ces quatre villes du sud, entre 69,4 % et 74,6 % des logements sont des appartements. On monte ses achats, on les range vite, et le paquet contaminé rejoint les autres. Rien ne se voit au début. À [Argenteuil](/mites/argenteuil), [Bezons](/mites/bezons), [Sannois](/mites/sannois) ou [Saint-Gratien](/mites/saint-gratien), le bon réflexe tient en un geste : transvaser riz, farine et noix dans des bocaux avant de les pousser sur l’étagère. Le contenu défile alors sous vos yeux, et un problème reste enfermé avec son paquet.',
        photo: photoVille('sannois', 'avenue-damiette.jpg', 'Vue en surplomb de l’avenue Damiette à Sannois, chaussée courbe entre des haies, toits de tuiles rouges et immeubles au fond', 'L’**avenue Damiette**, à Sannois : une mite alimentaire peut passer la porte dans un simple paquet de riz.', 'Clicsouris', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Sannois_-_Avenue_Damiette_01.jpg'),
      },
      {
        nom: 'Le carton de déménagement : Cergy, Pontoise, Saint-Ouen-l’Aumône',
        texte: 'À [Cergy](/mites/cergy), 16,3 % des ménages ont emménagé depuis moins de deux ans ; ils sont 15,1 % à [Pontoise](/mites/pontoise) et 10,5 % à [Saint-Ouen-l’Aumône](/mites/saint-ouen-l-aumone). Un carton fermé en hâte transporte tout, y compris le sachet de lentilles entamé ou le bonnet de laine déjà rongé. Ouvrez la caisse « cuisine » et la caisse « hiver » avant les autres, sur un sol dégagé. Vous saurez ainsi ce que vous apportez, et ce que le logement contenait déjà.',
        photo: photoVille('cergy', 'aerienne.jpg', 'Vue aérienne de la boucle de l’Oise à Cergy, la rivière en méandre, les étangs, les champs et les quartiers', '**Cergy** et la boucle de l’Oise vues du ciel : à chaque emménagement, les cartons de cuisine et de lainages s’ouvrent en premier.', 'Pymouss', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cergy_-_vue_a%C3%A9rienne.JPG'),
      },
      {
        nom: 'La porte palière : Sarcelles, Garges-lès-Gonesse, Villiers-le-Bel',
        texte: 'L’appartement représente 82,8 % des logements à [Sarcelles](/mites/sarcelles), 81,0 % à [Garges-lès-Gonesse](/mites/garges-les-gonesse) et 79,5 % à [Villiers-le-Bel](/mites/villiers-le-bel). La mite alimentaire vole : elle peut franchir une porte ouverte ou profiter d’une gaine. Avant de soupçonner l’étage, videz votre propre placard et regardez les croquettes. Si tout est propre et que des papillons arrivent encore, une discussion courtoise sur le palier vaut mieux qu’une seconde lessive des étagères. Deux cuisines examinées en même temps donnent une réponse plus sûre.',
        photo: photoVille('villiers-le-bel', 'boulevard-de-gaulle.jpg', 'Boulevard bordé à gauche d’une résidence de brique derrière des arbres aux feuilles orangées, à droite de pavillons aux toits de tuiles et de haies taillées à Villiers-le-Bel', 'Résidence et pavillons se font face à **Villiers-le-Bel** : en immeuble, une mite alimentaire peut venir d’une cuisine voisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_Charles_Gaulle_-_Villiers-le-Bel_(FR95)_-_2023-11-19_-_1.jpg'),
      },
      {
        nom: 'La valise : Gonesse et Goussainville, aux abords de l’aéroport',
        texte: '[Gonesse](/mites/gonesse) et [Goussainville](/mites/goussainville) alignent chacune quatre hôtels, soit 573 chambres à elles deux (Insee). Un lainage porté en voyage, une étole achetée loin d’ici ou un sachet de noix rapporté en souvenir passent d’un pays à une penderie en une soirée. Le voyage n’a rien de suspect en soi. Videz simplement la valise loin de l’armoire, lavez ce qui peut l’être et ouvrez les denrées avant de les ranger. Les hôteliers trouveront plus bas un paragraphe pour eux.',
        photo: photoVille('gonesse', 'ancienne-poste.jpg', 'L’ancienne poste de Gonesse, façade en brique jaune surmontée d’un fronton aux armoiries de la ville', 'L’**ancienne poste de Gonesse** : au retour d’un voyage, un lainage se contrôle avant de retrouver l’armoire.', 'P.poschadel', 'CC BY-SA 2.0 FR', 'https://commons.wikimedia.org/wiki/File:Gonesse_(95),_ancien_bureau_de_Poste_de_1914,_rue_de_Paris.jpg'),
      },
      {
        nom: 'Le toit : Montmorency, Domont, Saint-Brice, Taverny, Saint-Leu-la-Forêt',
        texte: 'La forêt de Montmorency touche ou domine ces communes. Les larves de la mite des vêtements peuvent se nourrir des plumes d’un **nid abandonné**, et ce nid se trouve parfois juste au-dessus d’une chambre. [Saint-Leu-la-Forêt](/mites/saint-leu-la-foret) compte 56,0 % de maisons, [Domont](/mites/domont) 47,0 %, [Taverny](/mites/taverny) 44,7 %, [Saint-Brice-sous-Forêt](/mites/saint-brice-sous-foret) 41,0 % et [Montmorency](/mites/montmorency) 33,1 %. Si les trous se concentrent à l’étage, regardez au-dessus avant de vider le dressing du rez-de-chaussée.',
        photo: photoVille('montmorency', 'chalet-orangerie.jpg', 'Chalet à faux colombages du boulevard de l’Orangerie à Montmorency, débord de toit à chevrons apparents, volets de bois et haie taillée', 'Un **chalet du boulevard de l’Orangerie**, à Montmorency : un nid vide sous un débord de toit peut nourrir des mites des vêtements.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Montmorency_(95),_boulevard_de_l%27Orangerie.jpg'),
      },
      {
        nom: 'Le meuble récupéré : d’Ermont à Montmagny',
        texte: 'Un fauteuil déposé sur le trottoir, une commode reçue d’une tante, un tapis trouvé en brocante : la bonne affaire arrive parfois habitée. Le conseil vaut à [Ermont](/mites/ermont), [Eaubonne](/mites/eaubonne), [Franconville](/mites/franconville), [Soisy-sous-Montmorency](/mites/soisy-sous-montmorency), [Deuil-la-Barre](/mites/deuil-la-barre) et [Montmagny](/mites/montmagny), où la part des maisons va de 22,1 % à 42,0 %. Retournez l’objet dehors, passez l’aspirateur dans les plis et cherchez des tubes de soie. Une garniture de laine ou de plume se montre en photo avant de franchir le seuil.',
        photo: photoVille('franconville', 'avenue-marais.jpg', 'L’avenue des Marais à Franconville, pavillons aux toits de tuiles, haies taillées et colline boisée au fond', 'L’**avenue des Marais**, à Franconville : un tapis ou un fauteuil de seconde main s’inspecte avant de passer la grille.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Franconville_-_Avenue_des_Marais.jpg'),
      },
      {
        nom: 'Le coffre de la voiture : Herblay, Cormeilles, Montigny-lès-Cormeilles',
        texte: 'Avec 53,6 % de maisons à [Herblay-sur-Seine](/mites/herblay-sur-seine), 51,5 % à [Cormeilles-en-Parisis](/mites/cormeilles-en-parisis) et 43,0 % à [Montigny-lès-Cormeilles](/mites/montigny-les-cormeilles), la place permet d’acheter en grand format. Un gros sac de croquettes ou de farine passe alors du coffre au garage, puis nourrit la maison pendant des semaines. S’il est contaminé, le foyer dure aussi longtemps que lui. Partagez le contenu entre plusieurs boîtes étanches : mieux vaut perdre une boîte que le sac entier.',
        photo: photoVille('cormeilles-en-parisis', 'bois-rochefort.jpg', 'Les pavillons aux toits rouges du quartier des Bois-Rochefort à Cormeilles-en-Parisis', 'Le quartier des **Bois-Rochefort**, à Cormeilles-en-Parisis : un grand sac gardé au garage peut alimenter les mites de la cuisine.', 'Auteur inconnu', 'FAL', 'https://commons.wikimedia.org/wiki/File:Cormeilles_en_parisis_down_houses.jpg'),
      },
      {
        nom: 'L’abri de jardin : Jouy-le-Moutier, Vauréal, Osny, Éragny et les villages',
        texte: 'La maison domine à [Jouy-le-Moutier](/mites/jouy-le-moutier) (67,4 %), [Vauréal](/mites/vaureal) (61,6 %) et [Osny](/mites/osny) (59,0 %), moins à [Éragny-sur-Oise](/mites/eragny-sur-oise) (40,3 %). Une caisse sortie dans l’abri revient un jour au salon, avec ce qui s’y est installé : tapis, plaid de pique-nique, graines pour les oiseaux. Contrôlez au retour, pas seulement au départ. Le Vexin, la plaine de France et les bords d’Oise réunissent aussi de petites communes sans page dédiée ; **nous nous y déplaçons également**.',
        photo: photoVille('jouy-le-moutier', 'chemin-miettes.jpg', 'Promenade du chemin des Miettes bordée d’arbres, escalier de brique, laurier, arbre couvert de lierre et cabanon de jardin à Jouy-le-Moutier', 'Le **chemin des Miettes**, à Jouy-le-Moutier : ce qui a dormi dans un cabanon se vérifie avant de rentrer dans la maison.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chemin_des_Miettes_%C3%A0_Jouy-le-Moutier.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites du Val-d’Oise : quatre photos, quatre trajets',
    intro: 'Savoir comment un insecte est venu suppose de savoir lequel est venu. Ces images distinguent la voyageuse du panier de courses et celle de la garde-robe.',
    items: [
      {
        nom: 'La passagère des provisions',
        texte: 'Deux couleurs suffisent à la nommer : une base gris clair, une extrémité cuivrée. La **mite alimentaire** a grandi dans une denrée, puis elle vole pour se reproduire. Le papillon posé sur votre mur est donc arrivé autrement, sous une forme bien moins visible. Reprenez la liste de vos derniers achats secs, y compris ceux destinés aux animaux.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire adulte** : l’insecte que l’on voit voler a pu entrer sous forme d’œuf, dans un paquet.' },
      },
      {
        nom: 'La voyageuse arrivée au bout du trajet',
        texte: 'Morte sur un rebord de fenêtre ou dans une vitrine, elle garde sa ligne de partage entre le clair et le cuivré. L’endroit où elle tombe n’est pas celui d’où elle vient. Tracez à l’envers : la lumière, la pièce, le placard, le sachet. Des fils soyeux dans un aliment marquent le vrai point de départ.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : sa position indique la fin du parcours, rarement le foyer.' },
      },
      {
        nom: 'La clandestine des textiles',
        texte: 'Petite, dorée, longue de 7 à 10 mm, la **mite des vêtements** préfère l’ombre et se cache quand on ouvre. Ses œufs, 40 à 50 par femelle, passent inaperçus dans un repli. Elle peut donc entrer avec une couverture, un manteau ou un siège rembourré. L’adulte ne se nourrit pas ; ses larves s’en chargent.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : discrète, elle peut franchir la porte dans le pli d’une couverture.' },
      },
      {
        nom: 'La trace laissée sur place',
        texte: 'Un lainage percé, des crottes de la même teinte que le fil, un étui de soie collé dans une couture : la passagère s’est installée. Regardez quels textiles touchaient celui-ci, puis lequel est arrivé en dernier. Sans soie, mais avec des mues velues, il s’agit peut-être de l’anthrène ; son [cycle de vie](/blog/cycle-de-vie-anthrene) aide à le vérifier.',
        photo: { ...PH_DEGATS, legende: 'Des **traces de larves de mites** sur de la laine : comparez la date d’arrivée de chaque textile rangé à côté.' },
      },
    ],
  },
  local: {
    titre: 'Le voyage d’une mite dans le Val-d’Oise, de l’arrivée au foyer installé',
    paras: [
      '**L’entrée se fait sans bruit.** Un œuf ne se remarque pas dans une farine, ni dans la doublure d’un manteau. La femelle de la mite alimentaire en pond de 100 à 300, et l’éclosion survient après 2 à 14 jours. Voilà pourquoi l’on dit si facilement « elles sont apparues d’un coup ». En réalité, l’arrivée et la découverte sont deux événements distincts, séparés par quelques semaines ou davantage.',
      '**L’installation dépend de l’accueil.** Un paquet fermé dans un bocal garde ses occupants pour lui ; un sachet ouvert les partage. Un pull lavé et porté régulièrement risque peu ; une écharpe oubliée dans une poche peut nourrir des larves. Il ne s’agit pas de propreté. Une cuisine impeccable d’Ermont peut recevoir un aliment infesté le matin même, comme n’importe quelle autre.',
      '**Le déplacement brouille les pistes.** Une fois nourrie, la larve de la mite alimentaire quitte sa denrée et grimpe vers l’angle du mur et du plafond pour tisser son cocon. Le papillon qui en sort peut ensuite voler vers une autre pièce. Vous voyez alors la fin du parcours. Chez les ménages installés depuis dix ans ou plus, **49,5 %** du total dans le 95 (Insee), un vieux placard peut ajouter ses propres indices à ceux de la semaine.',
      '**Le retour a toujours une cause.** Quand des mites réapparaissent après un grand ménage, trois hypothèses se présentent : le foyer n’a pas été trouvé, des cocons sont restés dans les fentes, ou une nouvelle entrée a eu lieu. Les deux premières appellent un traitement plus complet. La troisième demande de revoir une habitude. Nous vérifions les trois, dans cet ordre, avant de sortir le moindre produit.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites dans le Val-d’Oise (95) : remonter la piste, couper la route',
    etapes: [
      { t: 'Le trajet raconté', x: 'Que s’est-il passé dans le mois précédent ? Courses, voyage, meuble reçu, travaux de toiture : dites-le au **07 68 07 72 19** ou sur WhatsApp, avec une photo. Nous nommons l’espèce et donnons un prix. Il démarre à **120 € TTC** pour une cuisine ou une penderie ; au-delà d’une pièce, le devis est gratuit ([combien coûte un traitement contre les mites](/tarifs/mites)).' },
      { t: 'Le trajet vérifié', x: 'Sur place, le technicien part de l’endroit où vous voyez l’insecte et revient vers la source. Il ouvre les denrées, retourne les tapis, examine les coutures, puis lève les yeux vers le plafond. Un indice peut contredire le récit : le fauteuil récupéré est sain, le sac de graines ne l’est pas.' },
      { t: 'La route coupée', x: 'Le foyer quitte le logement ou part au traitement qui lui convient. L’aspiration retire œufs, larves et cocons accessibles ; la vapeur sèche complète sur les supports adaptés ; le froid s’occupe des textiles fragiles. Un insecticide est possible dans les fentes et le long des plinthes, à distance des aliments, des vêtements et du lit.' },
      { t: 'La porte surveillée', x: 'Un piège à phéromones placé après le passage attire les mâles et révèle une activité restante. Nous vous disons où le regarder et comment lire ses captures. Vous recevez aussi une attestation si un tiers la réclame. La **garantie** dure un an, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites dans le Val-d’Oise (95) : cinq arrivées types reconstituées',
    cas: [
      { t: 'Arrivée par le panier', x: 'Imaginons un couple de Bezons qui découvre des vers au-dessus du four. Les placards semblent en ordre. En reprenant les tickets de caisse, il pense à un mélange de noix ouvert puis oublié dans une corbeille du salon. Le foyer était là, à deux mètres de la cuisine. Tri, aspiration et traitement des fentes suivent, sans vider le reste de l’appartement.' },
      { t: 'Arrivée par le brocanteur', x: 'Dans ce scénario, une maison d’Eaubonne accueille un tapis ancien. Au changement de saison, deux gilets rangés dans la même chambre sont troués. L’exterminateur compare les traces : le tapis porte les plus vieilles, les gilets les plus fraîches. L’ordre d’arrivée est rétabli, et le tapis est traité avant toute autre pièce de laine.' },
      { t: 'Arrivée par les combles', x: 'Situation type à Taverny : des mites dorées dans une chambre mansardée, aucun tapis, peu de lainages. Une trappe donne sur un nid déserté. Comme les oiseaux l’ont quitté, on retire les matériaux, on aspire autour et l’on traite le passage vers la chambre. Laver les pulls sans regarder au-dessus aurait laissé la source en place.' },
      { t: 'Arrivée par le hall', x: 'Prenons un appartement de Garges-lès-Gonesse où tout est déjà en bocaux. Des papillons cuivrés entrent encore certains soirs. Une voisine fait le même constat. Le gardien aide à contacter les deux foyers, et un sac de semoule apparaît dans une cave partagée. Chaque cuisine est contrôlée ; seul l’endroit infesté reçoit un traitement complet.' },
      { t: 'Arrivée par la réserve', x: 'Supposons une épicerie de Pontoise qui reçoit un lot de fruits secs. Des fils apparaissent dans un carton. Le gérant bloque le lot avant la mise en rayon, garde le bordereau et nous appelle. Nous inspectons les étagères voisines, traitons les interstices du local et installons des pièges de suivi. La livraison suivante est rangée à l’écart le temps du contrôle.' },
    ],
  },
  quiPaie: {
    titre: 'Mites et location dans le 95 : le chemin d’entrée aide à savoir qui règle',
    paras: [
      'Une mite venue dans vos courses, votre valise ou votre brocante relève en général de **votre** dépense, que vous soyez propriétaire ou locataire. Le Val-d’Oise compte 43,6 % de ménages locataires (Insee, 2023) ; 22,7 % de l’ensemble des ménages occupent un logement HLM loué vide. Le statut ne change pas l’insecte, mais il change la personne à prévenir.',
      'Si l’entrée est **antérieure à la vôtre**, parlez-en au bailleur sans attendre. La loi du 6 juillet 1989, dans son article 6, prévoit un logement remis sans infestation d’espèces nuisibles et parasites. Les critères du logement décent présentés par service-public.fr vont dans le même sens. Des cocons sous une étagère que vous n’avez jamais utilisée constituent un indice utile, à photographier tel quel. Un courrier daté vaut mieux qu’un appel.',
      'Quand la piste mène à une cave commune, à une gaine ou à une toiture d’immeuble, le **syndic** ou le bailleur organise l’intervention. Le coût de la désinsectisation des parties communes peut figurer parmi les charges récupérables auprès des locataires. Nous décrivons ce que nous constatons dans l’attestation. Pour préparer l’échange, voyez [notre point sur les nuisibles en location](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Dans quelles communes du Val-d’Oise intervenez-vous contre les mites ?', a: 'Dans les 183 communes. Trente villes disposent d’une page qui parle de leurs logements, d’Argenteuil à Domont. Les villages du Vexin et de la plaine de France n’en ont pas, mais nous y allons aussi, avec un prix annoncé avant le déplacement.' },
    { q: 'Est-il possible de savoir avec certitude comment les mites sont entrées ?', a: 'Pas toujours. On réunit des indices : l’objet le plus atteint, l’ordre des arrivées, la hauteur des cocons, la présence d’un nid. Le résultat est une explication probable, suffisante pour orienter le traitement. Si deux pistes restent ouvertes, nous vérifions les deux avant de lancer le traitement.' },
    { q: 'Un paquet neuf et fermé peut-il déjà contenir des mites alimentaires ?', a: 'Oui, la contamination peut précéder l’achat. Un emballage intact n’est donc pas une preuve. Regardez à travers le sachet, cherchez des fils ou des grumeaux, puis versez dans un bocal. Si vous trouvez des larves dès l’ouverture, conservez le ticket et prenez une photo avant de jeter.' },
    { q: 'Combien de temps après un achat voit-on les premiers papillons ?', a: 'Le cycle complet peut tenir en 25 jours et s’étaler jusqu’à 300 ; il tourne plutôt autour de 50. Le papillon d’aujourd’hui renvoie ainsi à des courses faites il y a plusieurs semaines, parfois plusieurs mois. Ne vous arrêtez pas aux achats du dernier samedi.' },
    { q: 'Les mites peuvent-elles passer d’un appartement à l’autre à Sarcelles ou à Cergy ?', a: 'La mite alimentaire en est capable, car elle vole et profite d’une ouverture. Cela ne fait pas de vos voisins des coupables. Contrôlez d’abord vos denrées, puis signalez le problème au gardien ou au gestionnaire si des papillons continuent d’arriver dans une cuisine saine.' },
    { q: 'Un colis de vêtements d’occasion peut-il apporter des mites ?', a: 'C’est possible si un lainage, une soie, une fourrure ou une plume porte des œufs ou des larves. Ouvrez le colis loin de la penderie. Lavez ou faites nettoyer la pièce selon son étiquette avant de la suspendre. Une fois ce tri passé, elle peut rejoindre les autres.' },
    { q: 'Je rentre de voyage : que faire de ma valise ?', a: 'Videz-la dans une pièce facile à aspirer. Les lainages partent au lavage ou au nettoyage, les aliments rapportés s’ouvrent aussitôt. Passez l’aspirateur dans les poches et les coutures du bagage. Si vous craignez aussi des piqûres, lisez [punaises de lit dans le Val-d’Oise](/punaises-de-lit/val-d-oise), car les mites, elles, ne piquent pas.' },
    { q: 'Comment inspecter un fauteuil ou un tapis avant de l’accepter ?', a: 'Cherchez les zones cachées : dessous de l’assise, plis de la garniture, bord et envers du tapis. Des tubes ou des plaques de soie, ou encore des grains assortis au tissu doivent vous arrêter. Dans le doute, laissez l’objet dehors ou emballé, et envoyez-nous trois photos.' },
    { q: 'Une maison près de la forêt de Montmorency ou de L’Isle-Adam attire-t-elle plus les mites ?', a: 'Rien ne permet de le dire. Les bois occupent 21 % du département selon Wikipédia, mais la mite des vêtements s’intéresse à la laine et aux plumes, pas aux chênes. Vérifiez plutôt si un nid abandonné se trouve sous la toiture.' },
    { q: 'Dans un village du Vexin, le grain des poules peut-il infester la cuisine ?', a: 'Des graines infestées gardées près de la maison peuvent servir de source, et l’adulte vole. Rangez-les dans un bidon étanche, loin de la porte de la cuisine. Pour un petit sac, l’université du Kentucky indique quatre jours au congélateur à −18 °C. Un volume plus important appelle un avis sur photo.' },
    { q: 'Je viens d’emménager à Cergy et je trouve des cocons : que dois-je faire en premier ?', a: 'Rien ranger, tout photographier. Écrivez ensuite au propriétaire en décrivant l’emplacement, puis gardez vos provisions dans une caisse fermée. Un placard encore vide se traite plus simplement qu’un placard plein. L’attestation remise après la visite pourra compléter votre courrier.' },
    { q: 'Nous gérons des immeubles à Argenteuil, Ermont et Gonesse : un seul interlocuteur est-il possible ?', a: 'Oui. Transmettez la liste des adresses et, pour chacune, ce que l’occupant a vu et où. Nous établissons un devis par site, puis fixons l’ordre des visites avec vous. Chaque intervention donne lieu à sa propre attestation, ce qui évite de mélanger les immeubles.' },
    { q: 'Combien coûte un traitement contre les mites dans le Val-d’Oise ?', a: 'À partir de 120 € TTC pour une pièce, partout dans le département. Le chemin d’entrée ne modifie pas ce tarif. Un logement complet, une maison avec dépendances ou un commerce reçoivent un devis gratuit, sans majoration le soir ni le dimanche.' },
    { q: 'Reboucher les trous des étagères et les fentes suffit-il à arrêter les mites ?', a: 'Non, pas tant qu’une source demeure. Reboucher avant de nettoyer peut aussi enfermer des cocons que l’on ne verra plus. Laissez les interstices visibles pour l’inspection. Après le traitement, supprimer une fente devient une bonne mesure de prévention.' },
    { q: 'Puis-je déposer un paquet infesté sur le balcon ou au garage en attendant ?', a: 'Mieux vaut l’éloigner pour de bon : sac noué, puis poubelle extérieure. Au garage, il peut rester une source. Si vous voulez montrer l’insecte au technicien, glissez une larve ou un papillon dans une petite boîte fermée et jetez l’aliment.' },
    { q: 'Un insecte différent des mites peut-il suivre le même chemin ?', a: 'Oui, d’autres petites bêtes voyagent dans les denrées ou les textiles. L’anthrène s’attaque aux mêmes lainages, sans fabriquer de soie : notre article en décrit [l’origine et le traitement](/blog/anthrenes-origine-traitement). Une photo nette de la larve évite de traiter la mauvaise espèce.' },
    { q: 'Les pièges et sachets achetés en magasin peuvent-ils bloquer l’entrée ?', a: 'Non. Les pièges à phéromones attirent des mâles, sans toucher aux femelles, aux œufs ni aux larves. Un sachet parfumé ne filtre pas ce que contient un sac de farine. Gardez l’idée du piège pour la surveillance, après un traitement qui a visé le foyer.' },
    { q: 'Y a-t-il un danger pour ma famille si des mites sont entrées dans la nourriture ?', a: 'Elles ne piquent pas et aucune maladie connue ne leur est associée. Un aliment souillé de soie et de crottes se jette tout de même. Des réactions allergiques existent avec la mite des vêtements. Pour un symptôme, interrogez un médecin ou un pharmacien, pas un désinsectiseur.' },
    { q: 'Que faire de mon chat ou de mon chien pendant un traitement contre les mites ?', a: 'Signalez-le dès l’appel, le technicien adaptera sa méthode. L’aspiration et la vapeur sèche n’emploient pas d’insecticide. Si un produit est nécessaire dans une fente, il vous indiquera quand laisser l’animal revenir. Pensez à vérifier son sac de croquettes, il fait partie de la piste.' },
    { q: 'J’habite entre deux départements : la recherche peut-elle continuer de l’autre côté ?', a: 'Oui, la limite administrative ne nous arrête pas. Nous traitons aussi les mites en [Seine-Saint-Denis](/mites/seine-saint-denis), dans les [Hauts-de-Seine](/mites/hauts-de-seine), les [Yvelines](/mites/yvelines) et la [Seine-et-Marne](/mites/seine-et-marne). Signalez les deux adresses si des affaires ont circulé entre elles.' },
  ],
  faqComplete: true,
  sources: [INSEE, COMMUNES, GEO_95, WIKI_95, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Mites dans le Val-d’Oise (95) : 7 réponses avant de chercher la porte d’entrée',
      points: [
        '**Par les aliments** : la mite alimentaire peut arriver dans un paquet encore scellé.',
        '**Par les textiles** : tapis, couverture ou manteau peuvent porter la mite des vêtements.',
        '**Par le toit** : un nid vide peut contenir des plumes, donc de quoi nourrir des larves.',
        '**Par le voisinage** : seule une vérification de vos placards permet d’y penser sérieusement.',
        '**Pour en sortir** : trouver le foyer, puis choisir entre aspiration, vapeur, froid et produit ciblé.',
        '**Pour le budget** : dès 120 € TTC la pièce, devis gratuit pour un ensemble.',
        '**Pour la suite** : un an de garantie et des consignes adaptées à votre cas.',
      ],
    },
    barometre: 'Aucun organisme cité ici ne compte les mites par commune. Les pourcentages parlent d’emménagements, d’appartements ou de chambres d’hôtel ; ils éclairent des circulations possibles, rien de plus. Pour mettre un nom sur le papillon avant de remonter sa piste, regardez [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Vous préférez comprendre toute la prestation avant d’appeler ? Elle est décrite sur [la page du service contre les mites](/services/mites). Et si votre visiteur a laissé de petites crottes noires près des graines, consultez aussi [souris dans le Val-d’Oise](/souris/val-d-oise).',
    methodes: {
      titre: 'Élimination des mites : cinq façons de fermer la route',
      intro: 'À chaque étape du parcours correspond un outil. L’erreur serait d’en choisir un seul et de l’appliquer partout.',
      items: [
        { t: 'Au point d’entrée : l’isolement', x: 'Le paquet, le tapis ou le manteau suspect quitte la circulation. Sac noué pour ce qui se jette, housse étanche pour ce qui se soigne. Rien d’autre ne bouge avant cette étape.' },
        { t: 'Le long du trajet : l’aspiration', x: 'Rainures, plinthes, angles, dessous de meubles : l’embout suit la direction prise par les larves. Le sac de l’aspirateur sort du logement dès la fin du passage.' },
        { t: 'Dans les étapes intermédiaires : la vapeur sèche', x: 'Elle traite les surfaces où l’insecte a fait halte, étagères, joints ou tissus résistants. Elle agit par la chaleur, sans insecticide, et demande un passage minutieux.' },
        { t: 'Pour les bagages fragiles : le froid', x: 'Une laine fine ou une soie emballée de façon étanche reste au moins deux semaines entre −18 et −20 °C, selon English Heritage. La patience remplace ici la chaleur.' },
        { t: 'Dans les refuges : le produit ciblé', x: 'Lorsque des larves ont gagné des fentes inaccessibles, le technicien Certibiocide applique un insecticide à ces endroits précis. Il vous explique les précautions avant de commencer.' },
      ],
    },
    pourquoi: {
      titre: 'Confier l’enquête à une société de désinsectisation dans le Val-d’Oise : ce que cela change',
      items: [
        { t: 'Une source, pas un symptôme', x: 'Nous ne facturons pas une chasse aux papillons. Le travail porte sur l’endroit où naissent les larves.' },
        { t: 'Une explication partagée', x: 'Vous voyez les indices avec le technicien et vous comprenez pourquoi il ouvre tel meuble plutôt qu’un autre.' },
        { t: 'Un tarif fixé avant de partir', x: 'La photo ou le devis gratuit donne le montant. Il reste le même un mardi matin et un dimanche soir.' },
        { t: 'Des moyens complets', x: 'Aspiration, vapeur sèche, froid ou insecticide : le choix dépend du support et non de l’outil le plus proche.' },
        { t: 'Une arrivée sans enseigne', x: 'Sur demande, le véhicule est banalisé. Un hall d’immeuble ou une rue de village n’a rien à deviner.' },
        { t: 'Un document utile', x: 'L’attestation retrace l’espèce et les zones traitées. Bailleur, syndic ou service d’hygiène peuvent s’y référer.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien dans le 95 : garder la piste lisible',
      faire: [
        'Noter **ce qui est entré récemment** : achats secs, meuble, textile, bagage.',
        'Marquer d’un papier **l’endroit de chaque papillon** aperçu.',
        'Enfermer **le suspect principal**, aliment ou lainage, dans un sac bien clos.',
        'Vérifier **le garage, l’abri et la cave** avant de déclarer la cuisine seule touchée.',
        'Laisser **les cocons visibles** le temps d’une photo.',
      ],
      eviter: [
        'Porter **le tapis douteux** chez un proche ou dans la voiture familiale.',
        'Refaire **le plein de farine et de riz** avant le nettoyage des étagères.',
        'Vaporiser **un insecticide ménager** au-dessus des aliments ou du lit.',
        'Fermer **une fente au mastic** sans savoir ce qu’elle contient.',
        'Conclure trop vite que **tout vient du voisin**.',
      ],
      note: 'La piste mène à la cuisine ? Cet article explique [d’où sortent les mites alimentaires et comment réagir](/blog/mites-alimentaires-cuisine). Vous pourrez trier plus sereinement avant notre venue.',
    },
    tarifsIntro: 'Une mite entrée par la fenêtre ou par un sac de riz coûte le même prix à traiter : dès 120 € TTC pour une pièce, de Bezons aux villages du Vexin. Si la piste traverse la cuisine, le garage et une chambre, un devis gratuit détaille chaque zone. Rien ne commence sans votre accord.',
    garantie: {
      titre: 'Garantie d’un an dans le Val-d’Oise : et si les mites retrouvent le chemin ?',
      paras: [
        'Le traitement est garanti **un an**. Pendant les premières semaines, un adulte peut encore quitter un cocon resté caché. Relevez le jour et la pièce, puis observez si d’autres suivent. Des captures de plus en plus rares vont dans le bon sens.',
        'Une reprise nette se signale par téléphone ou sur WhatsApp. Nous reprenons la carte de la première visite : même pièce, nouvelle pièce, objet arrivé depuis ? Cette comparaison dit s’il faut chercher un foyer oublié ou une autre entrée. Le technicien revient si besoin, et vous n’avez pas à recommencer l’histoire depuis le début.',
      ],
    },
    pros: {
      titre: 'Entreprises du Val-d’Oise : contrôler ce qui arrive avant de chercher les mites partout',
      intro: 'Entre l’aéroport, les zones d’activité et les commerces, des marchandises et des voyageurs circulent chaque jour. Nos [solutions pour les professionnels](/professionnels) se chiffrent sur devis et s’adaptent à vos horaires.',
      items: [
        { t: 'Entrepôts et logistique', x: 'Une palette suspecte se met à part dès le quai. Nous examinons le lot, les allées voisines et les déchets de grains au sol, puis nous traitons les interstices du bâtiment sans toucher aux marchandises.' },
        { t: 'Hôtels', x: 'Cergy réunit dix hôtels et 870 chambres, Gonesse quatre hôtels et 325 chambres (Insee). Une couverture atteinte sort de la rotation du linge, et les chambres qui l’ont reçue sont contrôlées.' },
        { t: 'Commerces de bouche', x: 'La réception est le meilleur poste de garde : un regard sur le sac avant de le ranger. Le règlement (CE) n° 852/2004 sert de base pour l’hygiène des denrées et la maîtrise des nuisibles.' },
        { t: 'Dépôts-ventes et ressourceries', x: 'Tout y vient d’ailleurs, par définition. Une zone de quarantaine pour la laine, la plume et les tapis protège les rayons, et notre passage peut se faire un jour de fermeture.' },
      ],
    },
    prevention: {
      titre: 'Fermer la porte aux mites dans le Val-d’Oise : cinq contrôles au seuil',
      items: [
        { t: 'Au retour du magasin', x: 'Un coup d’œil au sachet, un bocal, une date. L’ancien produit se termine avant que le nouveau ne s’ouvre.' },
        { t: 'À la réception d’un textile', x: 'Lavage à chaud ou nettoyage à sec selon l’étiquette, puis armoire. Un vêtement d’occasion n’échappe pas à la règle.' },
        { t: 'À l’arrivée d’un meuble', x: 'On retourne, on aspire, on regarde les agrafes et les plis. Cinq minutes dehors épargnent une recherche dedans.' },
        { t: 'Au passage de saison', x: 'Avant de rentrer les caisses de l’abri ou de la cave, ouvrez-les. Ce qui a dormi dehors ne reprend pas sa place sans examen.' },
        { t: 'Sous la toiture', x: 'Une fois la nidification terminée, faites retirer les nids vides accessibles. Le grenier devient un lieu de passage de moins.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites dans le Val-d’Oise (95) : stopper le trajet avant qu’il ne s’étende',
      paras: [
        'Des larves dans une livraison, un lainage précieux rangé contre un tapis infesté, un logement à rendre bientôt : dans ces cas, l’**urgence** consiste à immobiliser la source. Appelez le **07 68 07 72 19**. Nous répondons sept jours sur sept, et le tarif reste inchangé le soir, le week-end et les jours fériés.',
        'L’**exterminateur** que vous aurez au téléphone vous demandera ce qui est arrivé en dernier, puis ce qui a bougé depuis. Ne transportez rien vers une autre pièce. Une photo du suspect et une autre de son voisinage suffisent pour préparer le traitement. L’**urgence** retombe dès que l’objet infesté est enfermé.',
      ],
    },
    mairieNote: 'Des mites entrées dans un logement privé ne sont pas l’affaire de la **mairie**. L’occupant, le bailleur ou le syndic prend le relais, selon le chemin retrouvé. Si la piste mène à un local insalubre ou à un bien laissé vide, le service communal d’hygiène peut en revanche recevoir votre signalement.',
  },
}

export default fiche
