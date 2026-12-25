// Mites à Paris (75) : page département écrite le 25/12/2026. Fil conducteur : comparer les vingt arrondissements par leurs logements, chiffres Insee en main.
// Faits : Insee RP 2023 (Paris et arrondissements), universités et Wikipédia pour les mites (lib/refonte-mites-commun.ts). Les 20 arrondissements sont liés dans « huit profils ».
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from './commun'

const INSEE = inseeDep('75', 'Paris')
const ARRONDISSEMENTS = { label: 'Insee, dossiers complets des arrondissements de Paris : types de logements, statut d’occupation, emménagements (RP 2023) et hôtels (janvier 2026)', url: 'https://www.insee.fr/fr/statistiques/2011101' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Vingt arrondissements, 1,4 million de logements, deux espèces de mites : laquelle est entrée chez vous, et où se nourrit-elle ? Cette page compare Paris chiffres en main, de la ville des studios à celle des grands appartements, puis vous conduit à votre arrondissement. Une photo nous permet ensuite de nommer l’insecte et de préparer le traitement.',
  societe: {
    titre: 'Société de désinsectisation à Paris (75) : lire le logement avant de chasser les mites',
    paras: [
      'Paris est une ville d’appartements : **97,0 %** de ses logements, contre 0,8 % de maisons (Insee). On pourrait donc imaginer la même inspection du Louvre à la porte de Bagnolet. Or les logements diffèrent nettement. Certains arrondissements abritent surtout des locataires, d’autres en comptent à peine la moitié ; ici plus d’un logement sur quatre tient en une pièce, là un ménage sur cinq est arrivé depuis moins de deux ans. Une mite, elle, vit de ce que l’on range, de ce que l’on oublie et de ce que l’on ne déplace plus.',
      'Il faut aussi savoir de quelle mite on parle. La **mite alimentaire** grandit dans les denrées sèches de la cuisine. La **mite des vêtements** grandit dans la laine, la soie, la plume ou la fourrure. Elles ne partagent ni leur repas ni leur cachette, et le remède de l’une laisse l’autre intacte. Notre guide sur [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les met côte à côte.',
      'Notre **société de désinsectisation**, basée à Saint-Maurice, aux portes du 12e, intervient dans tout Paris 7 jours sur 7. Cette page sert à comparer et à s’orienter : elle dit ce qui change d’un arrondissement à l’autre, explique la méthode et répond aux questions qui se posent à l’échelle de la capitale. Pour les rues et les immeubles de votre secteur, chaque arrondissement a sa propre page, accessible un peu plus bas.',
    ],
  },
  chiffres: [
    { valeur: '277 501', texte: 'logements parisiens ne sont pas habités toute l’année : 138 426 résidences secondaires ou occasionnelles et 139 075 logements vacants. Une armoire que personne n’ouvre laisse du temps aux larves de la mite des vêtements.', source: INSEE },
    { valeur: '54,3 %', texte: 'des résidences principales comptent une ou deux pièces. Provisions et lainages peuvent y voisiner à quelques pas, ce qui brouille les pistes quand un papillon passe.', source: INSEE },
    { valeur: '29,1 % et 21,0 %', texte: 'de logements d’une seule pièce : le premier chiffre est celui du 5e, le second celui du 16e. Deux arrondissements, deux façons de conduire une inspection.', source: ARRONDISSEMENTS },
    { valeur: '2 à 14 jours', texte: 'suffisent aux œufs de la mite alimentaire pour éclore. Un paquet remis en place « pour voir » peut donc relancer l’affaire en quelques jours.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Paris : huit profils de logements pour trouver la page de votre arrondissement',
    intro: 'Nous avons regroupé les vingt arrondissements d’après le recensement : taille des logements, arrivées récentes, part de locataires, hôtels. **Ces chiffres mesurent des logements, jamais des mites.** Ils indiquent par quelle question commencer. Votre appartement peut très bien ressembler au profil d’à côté : dans ce cas, lisez les deux.',
    zones: [
      {
        nom: '3e, 4e et 5e : la plus forte part de studios',
        texte: 'Aucun arrondissement ne dépasse le [5e](/mites/paris-5) pour les logements d’une pièce (**29,1 %**). Le [3e](/mites/paris-3) le suit avec 28,6 %, puis viennent le 2e (27,9 %) et le [4e](/mites/paris-4) (27,1 %). Quand la penderie fait face à l’évier, l’endroit où vole un papillon ne prouve plus rien. Il faut regarder ses ailes : deux couleurs pour la mite alimentaire, un doré uni pour celle des vêtements. L’avantage d’une petite surface, c’est qu’elle s’inspecte en entier, du premier paquet au dernier cintre. Nous y traitons la pièce comme un tout, en protégeant d’abord la vaisselle, les denrées saines et le lit.',
        photo: photoVille('paris-5', 'contrescarpe-fontaine.jpg', 'La fontaine à vasque de la place de la Contrescarpe, ses jets d’eau, ses pavés et une jardinière en osier tressé', 'La **place de la Contrescarpe**, dans le 5e, premier arrondissement de Paris pour la part de studios : cuisine et penderie y tiennent parfois dans la même pièce.', 'Florian Pépellin', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_et_fontaine_de_la_Contrescarpe_%C3%A0_Paris_(septembre_2023).JPG'),
      },
      {
        nom: '2e et 9e : les arrivées les plus récentes',
        texte: 'Dans le [2e](/mites/paris-2), **19,6 %** des ménages sont installés depuis moins de deux ans ; dans le [9e](/mites/paris-9), **18,1 %**. La moyenne parisienne est de 15,2 %. Avec les clés, on reçoit aussi les placards d’un autre. La larve de la mite alimentaire quitte sa nourriture avant de se transformer : un cocon peut donc attendre dans une charnière alors que l’étagère est nette. Avant de garnir la cuisine, passez l’embout fin de l’aspirateur dans les trous de fixation et levez les yeux vers l’angle du plafond. Un cocon photographié ce jour-là vaut mieux qu’un souvenir trois mois plus tard.',
        photo: photoVille('paris-9', 'avenue-trudaine.jpg', 'Les grands arbres d’alignement et les immeubles de l’avenue Trudaine, sous un ciel bleu', 'L’**avenue Trudaine**, dans le 9e : derrière une même rangée de façades, des occupants de longue date et d’autres qui viennent d’emménager, donc deux histoires de placards.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Trudaine,_Paris_9e.jpg'),
      },
      {
        nom: '10e, 11e et 18e : petits logements et commerces de bouche',
        texte: 'Ces trois arrondissements associent une part élevée de studios (de 24,3 à 26,0 %) et des installations récentes (autour de 17 %). La rue du Faubourg-Saint-Denis dans le [10e](/mites/paris-10), le marché du boulevard Richard-Lenoir dans le [11e](/mites/paris-11), la Goutte-d’Or dans le [18e](/mites/paris-18) : on y trouve facilement épices, légumineuses et farines. Rien n’accuse ces commerces. Un paquet peut être contaminé bien avant la boutique, et la mite ne fait pas de différence entre le vrac et la boîte. La vraie question est celle de la réserve : si vous achetez un grand sac, dans quoi finit-il une fois ouvert ? Une boîte à joint épais arrête la propagation, un pli maintenu par une pince la laisse courir.',
        photo: photoVille('paris-10', 'faubourg-saint-denis.jpg', 'Le carrefour de la rue du Château-d’Eau et de la rue du Faubourg-Saint-Denis', 'Le carrefour de la **rue du Faubourg-Saint-Denis**, dans le 10e : ce n’est pas l’achat qui pose problème, c’est le sachet entamé qui reste au fond du placard.', 'Greg Wolf', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Rue_du_Ch%C3%A2teau_d%27Eau,_Rue_du_Faubourg_Saint-Denis,_Paris_May_2015.jpg'),
      },
      {
        nom: '1er et 8e : la chambre d’hôtel, le bureau et la boutique',
        texte: 'À eux deux, le [1er](/mites/paris-1) et le [8e](/mites/paris-8) réunissent **231 hôtels** et 13 385 chambres, soit plus d’une chambre d’hôtel parisienne sur sept. Les mites y prennent un tour professionnel : couverture de laine en réserve, moquette sous un lit fixe, vestiaire du personnel, office où dorment des sachets de thé et des biscuits. Une chambre réservée le lendemain peut devenir une urgence, et l’enjeu tient alors à l’organisation autant qu’à l’insecte. Quelle chambre bloquer, à quelle heure passer, par quelle entrée ? Les habitants de ces quartiers ne sont pas oubliés : leur appartement se traite comme partout ailleurs, et leur page le détaille.',
        photo: photoVille('paris-8', 'avenue-des-champs-elysees.jpg', 'Les arbres illuminés de l’avenue des Champs-Élysées, la nuit', 'L’**avenue des Champs-Élysées** illuminée, dans le 8e : une réserve ou un vestiaire se traite plus facilement une fois les portes fermées au public.', 'Pierre Blaché', 'CC0', 'https://commons.wikimedia.org/wiki/File:Avenue_des_Champs-Elys%C3%A9es,_Paris_12_December_2020.jpg'),
      },
      {
        nom: '6e, 7e et 16e : une moitié de locataires seulement',
        texte: 'Paris compte 61,9 % de locataires. Le [16e](/mites/paris-16) descend à **48,5 %**, le [7e](/mites/paris-7) à 49,0 %, le [6e](/mites/paris-6) à 50,8 %. Un logement que l’on possède et que l’on garde peut accumuler des matières qui n’attirent qu’une des deux mites : tapis noués, fauteuils garnis, manteaux de fourrure, édredons de plume. Le danger vient alors de l’immobilité. Un manteau que l’on met régulièrement est rarement atteint, un tapis coincé sous un buffet l’est bien plus facilement. Nous examinons les pièces de valeur une à une, sans rien pulvériser dessus, et nous vous disons laquelle peut être sauvée.',
        photo: photoVille('paris-16', 'avenue-foch.jpg', 'Une contre-allée et ses pelouses devant une rangée d’immeubles en pierre de taille', 'Les immeubles de pierre de l’**avenue Foch**, dans le 16e : dans un grand appartement, commencez par le tapis que l’on ne déplace jamais.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Foch,_Paris_16e_7.jpg'),
      },
      {
        nom: '13e, 19e et 20e : les locataires et les grandes résidences',
        texte: 'Sept logements sur dix sont loués dans le [13e](/mites/paris-13) (**70,3 %**) et le [19e](/mites/paris-19) (**70,0 %**), un peu moins dans le [20e](/mites/paris-20) (67,7 %). Le bailleur entre donc plus vite dans la conversation, surtout lorsque plusieurs étages voient des papillons. Ces arrondissements ont pourtant un second visage : c’est là, avec le 14e et le 16e, que Paris garde un peu plus de 1 % de maisons, à la Butte-aux-Cailles, à la Mouzaïa ou à la Campagne à Paris. D’un côté, une cuisine parmi des dizaines d’autres ; de l’autre, un toit, un nid d’oiseau possible, une cave à soi. La page de l’arrondissement traite les deux.',
        photo: photoVille('paris-13', 'dalle-des-olympiades.jpg', 'La dalle des Olympiades à Paris 13e, tours, barre à loggias et bacs plantés sur le parvis', 'La **dalle des Olympiades**, dans le 13e : dans une résidence de cette taille, savoir quels étages sont touchés compte autant que nommer l’insecte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dalle_Olympiades_-_Paris_XIII_(FR75)_-_2021-06-30_-_1.jpg'),
      },
      {
        nom: '14e, 15e et 17e : Paris dans sa moyenne',
        texte: 'Le [14e](/mites/paris-14), le [15e](/mites/paris-15) et le [17e](/mites/paris-17) restent proches des valeurs parisiennes : entre 22,0 et 23,4 % de studios (23,3 % dans toute la ville), entre 60,8 et 63,5 % de locataires. La moyenne cache un vrai mélange. Une tour du Front de Seine, une villa près du parc Montsouris et un immeuble des Ternes n’ont en commun ni la cave, ni le chauffage, ni les placards. Pour ces arrondissements, nous partons du bâtiment : année approximative, étage, type de sol, présence d’un sous-sol. Quatre réponses courtes, données au téléphone, écartent déjà plusieurs hypothèses et préparent le traitement.',
        photo: photoVille('paris-15', 'front-de-seine.jpg', 'Les tours du Front de Seine au bord de la Seine, avec la tour Eiffel au loin', 'Les tours du **Front de Seine**, dans le 15e : à quelques rues de là, des immeubles bas et des ateliers demandent une tout autre recherche.', 'Jean-Christophe Benoist', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Front_de_Seine_-_Paris_15.jpg'),
      },
      {
        nom: '12e : du marché d’Aligre au bois de Vincennes',
        texte: 'Le [12e](/mites/paris-12) mérite sa ligne. Sa part d’appartements est exactement celle de Paris (**97,0 %**), mais il touche Saint-Mandé, Charenton-le-Pont et Saint-Maurice, où se trouve notre base. Il a aussi de quoi intéresser les deux espèces : un grand marché alimentaire à Aligre, une tradition de sièges et de meubles au faubourg Saint-Antoine. Si vous vivez à la limite de la commune voisine, lisez également la page [mites dans le Val-de-Marne](/mites/val-de-marne) : elle explique ce qui change quand le logement possède un garage ou des combles.',
        photo: photoVille('paris-12', 'jardin-de-la-gare-de-reuilly.jpg', 'Les massifs et les bancs du jardin de la Gare-de-Reuilly au pied d’un immeuble', 'Le **jardin de la Gare-de-Reuilly**, au pied d’un immeuble du 12e : même au-dessus d’un parc, la source se cherche d’abord dans les réserves du logement.', 'O.Taris', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_de_la_Gare-de-Reuilly_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites de Paris : quatre images pour reconnaître la vôtre avant d’appeler',
    intro: 'Un papillon vu de loin ne dit pas grand-chose. Photographiez-le au repos, de près, puis comparez. Si l’insecte ne ressemble à aucune de ces photos, essayez notre outil [identifier un nuisible](/identifier-nuisible).',
    items: [
      {
        nom: 'La pyrale des fruits secs, vivante et posée',
        texte: 'C’est la **mite alimentaire**. Repliées, ses ailes montrent une moitié avant **gris clair** et une moitié arrière **cuivrée**, comme trempée dans une autre teinte. Dans un studio, elle peut se poser sur un manteau sans y avoir le moindre intérêt : ses larves vivent de farine, de noix, de chocolat, de pâtes ou de croquettes. Fiez-vous à la couleur, pas au meuble.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : aperçue près d’une penderie parisienne, elle renvoie quand même à la cuisine.' },
      },
      {
        nom: 'La pyrale sèche, au fond d’un tiroir',
        texte: 'Trouver un cadavre à l’ouverture d’un logement resté fermé ne prouve pas que l’infestation est finie. Il faut chercher ce que ce papillon a laissé : une toile légère entre les grains, des flocons collés entre eux, des larves **blanc sale à rosées** de 12 à 14 mm. Plus on voit d’insectes, plus l’installation est ancienne, note l’université du Kentucky.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte**, vue de près : la séparation des deux teintes reste lisible longtemps après.' },
      },
      {
        nom: 'La mite des vêtements, qui s’éloigne de la lampe',
        texte: 'Un papillon qui tourne autour de l’ampoule n’est sans doute pas celui-ci. La **mite des vêtements**, dorée et longue de **7 à 10 mm**, s’écarte de la lumière et se réfugie dans un pli. L’adulte ne mange rien. Ce sont ses larves, issues de 40 à 50 œufs par femelle, qui consomment laine, soie, feutre, cuir et plume. Ouvrez l’armoire doucement et regardez ce qui bouge en bas.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et discrète : on la surprend en bougeant un manteau plutôt qu’en allumant la lumière.' },
      },
      {
        nom: 'Le lainage abîmé, preuve plus sûre que le papillon',
        texte: 'Trous aux bords inégaux, poil ras par plaques, petits fourreaux de soie, crottes teintées comme l’étoffe : ces traces parlent même quand aucun insecte ne se montre. Vérifiez les **cols**, les **revers** et les **coutures**, où la transpiration s’est déposée. L’absence totale de soie, avec des peaux velues abandonnées, oriente vers un coléoptère : l’[anthrène](/blog/anthrenes-origine-traitement).',
        photo: { ...PH_DEGATS, legende: 'Un **lainage rongé par des larves** : ce tissu suffit à lancer l’enquête, même si vous n’avez vu aucune mite voler.' },
      },
    ],
  },
  local: {
    titre: 'Ce que le recensement de Paris apprend à un chasseur de mites',
    paras: [
      '**L’âge des murs, d’abord.** Près d’une résidence principale sur trois a été achevée avant 1919 (351 722, soit 31,4 %), et moins de 4 % entre 2006 et 2020. L’ancien n’attire pas les mites par lui-même. Il offre des fentes : une plinthe décollée, un parquet disjoint, un placard bâti dans l’épaisseur du mur. La larve y trouve un abri que l’éponge n’atteint pas. Dans un immeuble récent, les cachettes existent aussi, derrière un caisson de cuisine ou dans une rangée de trous d’étagère.',
      '**Le temps passé sur place, ensuite.** À Paris, **43,2 %** des ménages occupent leur logement depuis dix ans ou plus, et 15,2 % depuis moins de deux ans. Le premier groupe doit se méfier de ses propres réserves : le fond d’un placard change peu en dix ans. Le second doit se méfier de celles d’un autre. La même mite, dans la même rue, n’a donc pas la même origine, et nous vous poserons toujours la question de la date d’arrivée.',
      '**Les absences, aussi.** Un logement parisien sur cinq n’est pas une résidence principale. La mite des vêtements apprécie l’ombre et le calme, et son cycle peut durer d’un mois à deux ans : elle ne se presse pas. Côté cuisine, si le chauffage maintient environ **20 °C**, la mite alimentaire peut encore donner des papillons en plein hiver. Fermer les volets n’arrête ni l’une ni l’autre. Vider la cuisine et nettoyer les lainages avant de partir, en revanche, leur retire le couvert.',
      '**Le nombre d’occupants, enfin.** Plus d’un ménage sur deux se compose d’une seule personne (**603 884**, soit 53,5 %). Une boîte de farine entamée peut y durer des mois, simplement parce que personne d’autre ne la finit. Acheter de plus petits formats n’a rien d’un traitement, mais réduit ce que l’on devra jeter. Et si vous partagez l’appartement, faites le tour de toutes les réserves : le foyer peut se trouver sur l’étagère du colocataire.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Paris : de la première photo au dernier piège',
    etapes: [
      { t: 'Vous décrivez, nous nommons', x: 'Envoyez une image de l’insecte, de la larve ou du dégât, avec votre arrondissement, l’étage et la surface. Nous identifions l’espèce et chiffrons gratuitement. Une pièce, cuisine ou penderie, est traitée **dès 120 € TTC** ; un appartement complet ou un local professionnel passe par un devis ([voir les tarifs mites](/tarifs/mites)).' },
      { t: 'Nous remontons à la nourriture', x: 'Le technicien ne commence pas par sortir un appareil. Il ouvre, soulève, éclaire : paquets, croquettes, bouquets secs, dessous de tapis, manteaux du fond, carton de la cave. Écraser les papillons ne règle rien tant que l’aliment infesté reste en place, rappelle l’université du Kentucky ; nous appliquons la même logique aux lainages.' },
      { t: 'Nous traitons la cachette', x: 'Aspiration minutieuse des fentes, vapeur sèche sur les surfaces qui la tolèrent, froid pour les étoffes délicates. Si des larves restent hors d’atteinte, un insecticide professionnel est déposé dans les interstices, à l’écart des aliments, des habits et de la literie.' },
      { t: 'Vous surveillez avec nous', x: 'Un piège à phéromones capture des mâles et permet de suivre la baisse. Il ne guérit pas l’infestation à lui seul. Vous gardez nos consignes de rangement, la garantie d’un an et, sur demande, une attestation pour le propriétaire, l’agence ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris (75) : cinq situations types, cinq profils',
    cas: [
      { t: 'Imaginons un studio où tout se touche', x: 'Un papillon sur le rideau, un trou dans un gilet, du riz en sachet. Deux espèces, ou une seule accusée à tort ? On trie les indices avant les affaires : ailes bicolores d’un côté, soie sur la laine de l’autre. Si les deux mites sont là, la cuisine et la penderie sont traitées pendant la même visite.' },
      { t: 'Imaginons un pied-à-terre rouvert au printemps', x: 'Personne n’est venu depuis l’automne. Le tapis se dégarnit près du mur et un plaid présente des tubes de soie. On isole les textiles, on inspecte le dessous des meubles, puis on traite sols et plinthes. Un placard contenant encore du thé et des biscuits mérite le même examen avant la prochaine absence.' },
      { t: 'Imaginons un investisseur et ses quatre appartements', x: 'Un locataire du 11e signale des larves, un autre du 15e des papillons. Même propriétaire, aucun lien entre les logements. Chaque adresse garde sa photo, son foyer, son traitement et son devis. Traiter partout « par précaution » coûterait plus cher et n’apprendrait rien sur l’origine.' },
      { t: 'Imaginons une succession dans un grand appartement', x: 'Des armoires pleines, des tapis, une malle de lainages. Avant de partager les affaires entre héritiers, on contrôle ce qui part : un manteau contaminé peut porter le problème dans une autre famille. Les pièces saines sont emballées à part, les autres vont au nettoyage ou au froid.' },
      { t: 'Imaginons une boutique au pied d’un immeuble habité', x: 'La réserve contient des denrées sèches, et une voisine du premier voit des papillons. Personne ne sait qui a commencé. Nous examinons les deux lieux avant de conclure, car la cuisine du premier peut aussi être la source. Le commerçant met de côté les lots suspects, l’habitante trie ses paquets.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location à Paris : que demander au propriétaire, et avec quelles preuves ?',
    paras: [
      'Avec **696 126** ménages locataires, soit 61,9 %, la question revient dans chaque arrondissement. Si les mites sont arrivées avec vos provisions ou vos lainages pendant le bail, attendez-vous à prendre le traitement en charge. Le propriétaire n’a pas, en principe, à répondre du contenu de vos placards.',
      'Si elles vous ont précédé, la discussion change. L’article 6 de la loi du 6 juillet 1989 impose de remettre un logement exempt de toute infestation d’espèces nuisibles et parasites, et les critères du logement décent vont dans le même sens. Encore faut-il pouvoir le montrer : photographiez les cocons avant d’emménager, faites-les noter sur l’état des lieux et écrivez dès les premiers jours. Chaque situation reste particulière, et un échange écrit vaut mieux qu’une certitude.',
      'Dans un immeuble en copropriété, un local commun ou une cave partagée se règle avec le **syndic**. Les frais de désinsectisation des parties communes peuvent être récupérés auprès des locataires au titre des charges, selon service-public.fr. Le détail, cas par cas, se trouve dans notre article [nuisibles : qui paie en location ou en copropriété ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Traitez-vous les mites dans les vingt arrondissements de Paris ?', a: 'Oui, du 1er au 20e, tous les jours de la semaine, soir et week-end compris et sans majoration. Chaque arrondissement possède sa page, à ouvrir depuis les huit profils présentés plus haut. Vous y trouverez ses secteurs, ses logements et des questions qui lui sont propres.' },
    { q: 'Quel arrondissement parisien a le plus de mites ?', a: 'Personne ne peut le dire : il n’existe pas, à notre connaissance, de recensement des mites par arrondissement. Méfiez-vous des classements. Nos comparaisons portent sur la taille des logements, les locataires ou les emménagements, et servent seulement à choisir la première piste.' },
    { q: 'Le prix d’un traitement anti-mites change-t-il selon l’arrondissement ?', a: 'Non. Dans le 7e comme dans le 19e, une pièce est traitée dès 120 € TTC. Ce qui fait varier le devis, c’est le nombre de pièces, la quantité de textiles, l’étendue de l’infestation et la nature du local. L’adresse n’entre pas dans le calcul.' },
    { q: 'Est-ce plus simple de se débarrasser des mites dans un studio que dans un cinq-pièces ?', a: 'Plus court, oui ; plus simple, pas forcément. Un studio offre peu de recoins, mais il faut y vider et protéger la même pièce où l’on dort et cuisine. Un cinq-pièces permet d’isoler une chambre, au prix d’une recherche plus longue. Dans les deux cas, le foyer décide.' },
    { q: 'Je possède des appartements dans plusieurs arrondissements : comment organiser le traitement ?', a: 'Envoyez-nous une ligne par logement : adresse, étage, pièce touchée, photo, contact de l’occupant. Nous disons lesquels méritent une visite et lesquels peuvent attendre une vérification. Les devis restent séparés, ce qui facilite votre comptabilité et vos échanges avec chaque locataire.' },
    { q: 'Que faire avant de fermer un pied-à-terre parisien pendant plusieurs mois ?', a: 'Ne laissez aucun paquet ouvert, pas même du thé ou des épices. Lavez ou faites nettoyer les lainages, puis placez-les dans des housses fermées. Passez l’aspirateur sous les tapis et videz-le. Au retour, commencez par ouvrir les placards et retourner un coin de tapis.' },
    { q: 'J’achète un appartement ancien à Paris : quels signes de mites vérifier pendant la visite ?', a: 'Regardez l’angle entre mur et plafond dans la cuisine, les trous d’étagère et les charnières : des cocons peuvent y rester. Dans les chambres, soulevez le bord d’une moquette ou d’un tapis si le vendeur l’accepte. Demandez enfin depuis quand le logement est inoccupé.' },
    { q: 'Un immeuble haussmannien est-il plus exposé aux mites qu’une résidence neuve ?', a: 'Les larves ne lisent pas la date de construction. Ce qui les nourrit vient de vos sacs et de vos armoires. Le bâti ancien multiplie simplement les fentes où elles se retirent, tandis qu’une cuisine moderne cache ses vides derrière des caissons. L’inspection s’adapte, le principe demeure.' },
    { q: 'Je vis au-dessus d’un commerce alimentaire : mes mites viennent-elles forcément d’en bas ?', a: 'Pas forcément. Commencez par vos propres denrées, croquettes et décorations en épis comprises. Si tout est sain et que les papillons persistent, parlez-en calmement au commerçant et au gestionnaire. Nous pouvons examiner les deux lieux avec l’accord de chacun, sans désigner de coupable à l’avance.' },
    { q: 'Avec le chauffage collectif, les mites alimentaires s’arrêtent-elles en hiver à Paris ?', a: 'Pas si votre cuisine reste autour de 20 °C, température à laquelle les papillons peuvent apparaître. La reproduction continue alors toute l’année. Une accalmie en janvier peut signaler un foyer plus petit, mais elle ne prouve pas sa disparition : contrôlez encore les paquets et les angles du plafond.' },
    { q: 'Puis-je ranger mes lainages dans une cave parisienne ?', a: 'C’est déconseillé tant qu’ils ne sont pas propres et enfermés dans une housse étanche. Un vieux tapis stocké au sous-sol compte parmi les sources citées par l’université du Kentucky. Si le sous-sol est votre seul rangement, marquez la date sur la housse et ouvrez-la régulièrement.' },
    { q: 'Faut-il traiter tout l’immeuble quand deux appartements ont des mites ?', a: 'Rarement d’emblée. Il faut d’abord savoir si les deux logements hébergent la même espèce, puis s’ils partagent un local ou une source. Deux voisins peuvent avoir acheté chacun leur paquet contaminé. Une information affichée dans le hall aide à compter les étages touchés avant de décider.' },
    { q: 'En colocation, comment trouver le placard d’où partent les mites ?', a: 'Videz toutes les étagères en même temps, chacun devant les siennes. Alignez les paquets sur une table claire et cherchez fils, grumeaux et larves. Le foyer n’est pas une faute, c’est un point de départ. Rangez ensuite chaque réserve dans une boîte fermée portant un prénom et une date.' },
    { q: 'Quelles informations d’accès donner pour une intervention à Paris ?', a: 'Le code, l’interphone, l’étage, la présence d’un ascenseur et l’emplacement de la cave si elle sert de réserve. Signalez aussi une rue piétonne ou une cour à traverser. Pour plus de discrétion, demandez un véhicule banalisé au moment où nous fixons le rendez-vous.' },
    { q: 'Mon meublé parisien accueille un voyageur bientôt : peut-on traiter entre deux séjours ?', a: 'Oui, si le planning laisse le temps d’inspecter, de traiter et de respecter le délai de retour indiqué par le technicien. Bloquez le calendrier avant de nous donner une date. Retirez aussi les denrées laissées par les précédents occupants : thé, céréales et pâtes entamées ne devraient pas passer d’un voyageur à l’autre.' },
    { q: 'Un vêtement en laine acheté d’occasion peut-il apporter des mites chez moi ?', a: 'Oui, il peut porter des œufs ou des larves sans que rien ne se voie. Gardez-le dans un sac jusqu’au lavage ou au nettoyage à sec. Pour une matière qui craint l’eau et la chaleur, un congélateur réglé entre −18 et −20 °C convient, à condition de patienter au moins deux semaines.' },
    { q: 'J’ai retrouvé d’anciennes boules antimites dans une armoire : puis-je m’en servir ?', a: 'Non. Celles qui contiennent du paradichlorobenzène ne sont plus admises comme biocides dans l’Union européenne depuis 2008. Laissez-les fermées et sortez-les de l’armoire. L’odeur, de toute façon, ne retire ni les œufs ni les larves de la laine.' },
    { q: 'Comment distinguer des mites d’autres insectes dans une cuisine parisienne ?', a: 'La mite alimentaire vole, et sa larve grimpe vers le plafond. Un insecte brun qui file au ras du sol quand on allume évoque plutôt un cafard, et la réponse n’est pas la même : voyez la page [cafards à Paris](/cafards/paris). Dans le doute, photographiez avant de nettoyer.' },
    { q: 'J’ai des boutons et j’ai vu une mite : est-ce lié ?', a: 'Les mites ne piquent pas. Une réaction allergique à la mite des vêtements reste possible, et un médecin peut vous éclairer. Si les boutons apparaissent au réveil, inspectez le matelas et le sommier, puis lisez notre page [punaises de lit à Paris](/punaises-de-lit/paris).' },
    { q: 'Des enfants ou un chat vivent dans l’appartement : comment choisir le traitement ?', a: 'Dites-le dès le premier message. Nous privilégions alors le tri, l’aspirateur, la vapeur sèche et le froid quand la situation le permet. Si un insecticide est nécessaire, il reste dans les fentes et le technicien vous indique quand les pièces peuvent être réoccupées.' },
    { q: 'Après combien de temps peut-on dire que les mites ont quitté l’appartement ?', a: 'On juge sur une tendance, pas sur une soirée. Des cocons déjà formés peuvent donner quelques papillons après notre passage. Si les captures diminuent, qu’aucune toile fraîche n’apparaît et que les lainages restent intacts, le traitement a porté. Si la courbe remonte, la garantie s’applique.' },
    { q: 'Je déménage de Paris vers la banlieue : trouve-t-on la même page pour mon département ?', a: 'Oui. Consultez les [Hauts-de-Seine](/mites/hauts-de-seine), la [Seine-Saint-Denis](/mites/seine-saint-denis) ou le [Val-de-Marne](/mites/val-de-marne), les trois départements qui touchent Paris. Avant le départ, contrôlez vos réserves et vos lainages : un carton fermé transporte aussi bien une infestation qu’un service à thé.' },
  ],
  faqComplete: true,
  sources: [INSEE, ARRONDISSEMENTS, UKY_612, UKY_609, WIKI_PLODIA, WIKI_EN_PLODIA, WIKI_TINEOLA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Mites à Paris : la réponse courte en 7 points',
      points: [
        '**Où** : les vingt arrondissements, chacun avec sa page et ses secteurs.',
        '**Qui** : la pyrale dans les denrées, la mite des vêtements dans les fibres animales.',
        '**Combien** : dès 120 € TTC la pièce, devis gratuit au-delà.',
        '**Première question** : depuis quand occupez-vous ce logement ?',
        '**Premier geste** : une photo nette, avant le grand nettoyage.',
        '**Traitement** : source retirée, fentes aspirées, vapeur, froid ou insecticide localisé.',
        '**Urgence** : appel possible tous les jours au 07 68 07 72 19, garantie d’un an ensuite.',
      ],
    },
    barometre: 'Les pourcentages de cette page proviennent du recensement de l’Insee (2023) et les hôtels du relevé de janvier 2026. Aucun ne compte des insectes. Les données sur les œufs, les larves et le froid viennent d’universités, d’English Heritage et de Wikipédia, cités en bas de page. Pour la vie de l’insecte, lisez aussi [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Vous voulez connaître la méthode en détail, étape par étape et pour toute l’Île-de-France ? Elle est décrite sur la page [traitement des mites](/services/mites). Les autres insectes et rongeurs de la capitale sont réunis sur [nos services à Paris](/zones/paris).',
    methodes: {
      titre: 'Quelle méthode d’élimination des mites pour quel logement parisien ?',
      intro: 'La surface, l’âge du bâti et la valeur des textiles orientent le choix. Voici comment nous raisonnons, du plus petit logement au plus rempli.',
      items: [
        { t: 'Studio : l’aspiration et la vapeur d’abord', x: 'Peu de recul, un lit à proximité, des denrées à portée de main. L’aspirateur retire cocons et larves des fentes, la vapeur sèche complète sur les étagères et les joints capables de la recevoir. Le lit et les denrées saines sont mis à l’écart avant le traitement.' },
        { t: 'Appartement ancien : le traitement des interstices', x: 'Plinthes, lames disjointes, fonds de placard : c’est là qu’un insecticide professionnel ciblé peut devenir utile. Il est appliqué par un technicien Certibiocide, dans l’épaisseur des fentes, après aspiration.' },
        { t: 'Garde-robe fournie : le froid et le nettoyage', x: 'Les étoffes ne reçoivent aucune pulvérisation. Lavage à chaud si l’étiquette l’accepte, nettoyage à sec pour un manteau, froid prolongé dans un sac hermétique pour une laine fragile. Les pièces nettes reviennent en dernier, une fois l’armoire traitée.' },
        { t: 'Grande cuisine ou office : le tri par familles', x: 'Farines, fruits secs, thés, épices, aliments pour animaux : une famille à la fois, avec un sac fermé pour ce qui part. Une petite quantité douteuse peut passer quatre jours au congélateur à −18 °C. Le traitement du meuble vide vient ensuite.' },
        { t: 'Tous les logements : le piège qui renseigne', x: 'Un piège à phéromones ne retient que des mâles. Nous l’utilisons pour repérer une activité et vérifier qu’elle s’éteint. Un piège vide rassure, une étagère inspectée rassure davantage.' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses mites à une société de désinsectisation à Paris : ce que vous y gagnez',
      items: [
        { t: 'Un diagnostic avant la dépense', x: 'L’espèce est identifiée sur photo. Si votre insecte n’est pas une mite, nous vous le disons et vous orientons vers la bonne page.' },
        { t: 'Le même tarif de départ partout', x: 'Dès 120 € TTC pour une pièce, sans supplément lié à l’arrondissement, au soir ou au dimanche.' },
        { t: 'Des techniciens Certibiocide', x: 'Ce certificat encadre l’usage professionnel des produits biocides. Il va de pair avec une règle simple : ne traiter que là où il le faut.' },
        { t: 'Le respect des belles matières', x: 'Tapis noué, tailleur de laine, fourrure : nous vérifions ce que chaque pièce supporte avant de proposer la vapeur, le nettoyage ou le froid.' },
        { t: 'Une présence discrète', x: 'Véhicule banalisé sur demande et interlocuteur prévenu du code et de l’étage : l’immeuble n’a pas à connaître vos soucis de placard.' },
        { t: 'Des documents pour la suite', x: 'Attestation d’intervention pour l’agence, le bailleur ou le contrôle d’hygiène, et garantie d’un an en cas de reprise.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Paris : préparer le logement sans aggraver l’infestation',
      faire: [
        'Prendre une photo de **l’insecte posé**, puis une autre du meuble concerné.',
        'Libérer **une table** pour y aligner les paquets ouverts.',
        'Fermer dans **deux sacs distincts** les denrées suspectes et les lainages troués.',
        'Relever la **date du premier papillon** et celle de votre emménagement.',
        'Prévenir **les colocataires** ou la personne qui garde les clés.',
      ],
      eviter: [
        'Transporter un carton suspect **chez un proche** ou dans un garde-meuble.',
        'Pulvériser un produit sur **le lit**, les habits ou la nourriture.',
        'Déposer un tapis infesté **sur le trottoir** sans l’emballer.',
        'Remettre en place un paquet **« à vérifier plus tard »**.',
        'Compter sur **un piège du commerce** pour vider la cuisine de ses larves.',
      ],
      note: 'Le problème vient de la penderie ? Notre article [mites des vêtements : origine, traitement, prévention](/blog/mites-vetements-origine-traitement-prevention) vous aidera à trier les pièces avant la visite.',
    },
    tarifsIntro: 'Un seul repère pour les vingt arrondissements : dès 120 € TTC pour une cuisine ou une penderie. Au-delà d’une pièce, ou pour un hôtel, un bureau ou un commerce, nous établissons un devis gratuit à partir de vos photos et de la surface.',
    garantie: {
      titre: 'Garantie d’un an à Paris : que se passe-t-il si une mite réapparaît ?',
      paras: [
        'Tout dépend de ce que vous voyez. Un adulte isolé peut provenir d’un cocon tissé avant l’intervention. Capturez-le ou photographiez-le, puis observez. Une toile neuve dans un paquet, un trou récent ou des captures en hausse racontent autre chose : prévenez-nous sans attendre la fin du mois.',
        'La garantie couvre **un an** et prévoit un nouveau passage si besoin. Pour qu’elle joue pleinement, gardez les denrées en récipients fermés, rangez les lainages propres et dites-nous ce qui a changé depuis notre visite : colocataire, meuble récupéré, tapis rapporté, travaux chez le voisin.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux, boutiques de Paris : la mite côté professionnel',
      intro: 'La capitale compte **1 629 hôtels** et 87 546 chambres (Insee, janvier 2026), sans parler des ateliers et des tables. Horaires, accès et discrétion se fixent avec vous. Présentation complète sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Hôtels et résidences', x: 'Moquettes sous les lits fixes, couvertures d’appoint, fauteuils : nous inspectons par étage et vous aidons à choisir les chambres à bloquer. Un compte rendu garde la trace de chaque point contrôlé.' },
        { t: 'Restaurants, traiteurs, épiceries', x: 'Les réserves sèches passent avant la salle. Le règlement européen n° 852/2004 demande de maîtriser les organismes nuisibles ; notre attestation peut être présentée lors d’un contrôle.' },
        { t: 'Mode, tapis, costumes', x: 'Rouleaux de laine, vêtements de scène, pièces anciennes : on isole le lot atteint, on contrôle ses voisins, puis on traite les rayonnages. Aucun produit n’est posé sur les étoffes.' },
        { t: 'Agences et syndics', x: 'Regroupez les signalements de vos différents arrondissements et transmettez-les avec l’étage et la pièce, pour distinguer un cas isolé d’un problème partagé.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les mites à Paris : une habitude par profil de logement',
      items: [
        { t: 'Petit logement', x: 'Séparez ce qui peut l’être : une boîte pour les denrées, une housse pour les lainages. Même à un mètre de distance, deux contenants fermés valent deux pièces.' },
        { t: 'Emménagement récent', x: 'Aspirez les fentes des étagères vides avant d’ouvrir les cartons, puis rangez les denrées directement en bocaux. Des cocons trouvés à ce moment-là se photographient avant tout traitement.' },
        { t: 'Résidence occasionnelle', x: 'À chaque arrivée, un tour des armoires ; à chaque départ, une cuisine vide de denrées ouvertes. Les couvertures de laine passent à la machine ou au pressing avant l’absence.' },
        { t: 'Grand appartement', x: 'Tenez une courte liste des tapis et des manteaux qui ne servent plus. Plusieurs fois par an, on les déplace, on regarde l’envers et on aspire dessous.' },
        { t: 'Location à des tiers', x: 'Entre deux occupants, ouvrez les placards et jetez les restes. Un contrôle photographié à l’état des lieux évite de discuter plus tard de l’origine des mites.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris : les cas où un appel ne doit pas attendre',
      paras: [
        'Une chambre d’hôtel à relouer, une réserve de traiteur touchée, une collection de laine qui part en livraison, des larves dans la cuisine à la veille d’une remise de clés : voilà de vraies situations d’**urgence**. Isolez ce qui est atteint, laissez le reste en place et photographiez l’ensemble. Déplacer les affaires dans tout le logement élargirait la zone à inspecter.',
        'Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp, y compris le soir et le week-end. Un **exterminateur** Certibiocide vous indique les premiers gestes, établit le devis et vous propose un créneau. Donnez l’arrondissement, le code d’entrée et l’heure à laquelle quelqu’un peut ouvrir.',
      ],
    },
    mairieNote: 'La Ville de Paris n’a pas à traiter les mites d’un logement privé : adressez-vous à votre **bailleur** ou à votre **syndic**. Pour un local laissé à l’abandon ou un logement insalubre d’où partent des insectes, la mairie de votre arrondissement peut vous indiquer le service à saisir.',
  },
}

export default fiche
