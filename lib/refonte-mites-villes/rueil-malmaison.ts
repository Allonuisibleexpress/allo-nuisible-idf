// Mites à Rueil-Malmaison (25/12/2026). Angle : dehors et dedans. Nids, graines, noix, cabanes : ce qui passe du jardin ou de la lisière à la maison.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/rueil-malmaison.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92063', 'Rueil-Malmaison')
const WIKI_VILLE = wiki('Rueil-Malmaison', 'villages, logement, forêt de Malmaison, berges, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un nid vide sous une gouttière, un seau de graines près de la porte du jardin, une couverture de laine dans la cabane : à Rueil-Malmaison, les mites peuvent venir du dehors avant de voler dans la cuisine ou la chambre. Nous identifions l’insecte sur photo, nous cherchons des deux côtés du mur et nous traitons.',
  societe: {
    titre: 'Société de désinsectisation à Rueil-Malmaison (92500) : les mites entre jardin et maison',
    paras: [
      'Rueil-Malmaison est la commune la **plus étendue des Hauts-de-Seine**. Elle a ses quais, sa forêt, ses coteaux de pavillons et ses résidences. Pour qui cherche une mite, cette géographie compte : un logement qui possède un garage, une cabane ou un toit accessible aux oiseaux offre bien plus de points de départ qu’un simple placard. Le **traitement** ne peut pas s’arrêter à la porte de la pièce où l’on voit le papillon.',
      'Deux espèces se partagent le terrain. La **mite alimentaire** suit les graines, les noix, les croquettes et les farines. La **mite des vêtements** suit la laine, la plume et la fourrure, y compris celles d’un nid abandonné. Notre **société de désinsectisation** commence par les distinguer, car l’une se traite autour des provisions et l’autre autour des textiles.',
      'Nous partons de **Saint-Maurice**, dans le Val-de-Marne, avec des techniciens titulaires du **Certibiocide**, en semaine comme le dimanche. Un pull troué n’accuse pas toujours une mite : la larve velue de l’anthrène fait les mêmes dégâts, et nous lui consacrons une page [anthrènes à Rueil-Malmaison](/anthrenes/rueil-malmaison). Le technicien vérifie les deux pistes au cours de la même visite.',
    ],
  },
  chiffres: [
    { valeur: '14,53 km²', texte: 'pour 82 874 Rueillois, soit 5 704 habitants par km² : de l’espace, des jardins, et des annexes à inspecter en plus du logement.', source: GEO },
    { valeur: '23,1 %', texte: 'des logements de Rueil-Malmaison sont des maisons individuelles : combles, garage et abri s’ajoutent à la liste des cachettes possibles.', source: WIKI_VILLE },
    { valeur: '4 jours à −18 °C', texte: 'au congélateur pour un petit sac de graines ou de noix dont vous doutez, avant de le remettre dans une réserve.', source: UKY_612 },
    { valeur: '1,3 cm', texte: 'environ, la taille maximale d’une larve de mite des vêtements : blanc crème, elle passe inaperçue sur une laine claire.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Où chercher les mites à Rueil-Malmaison : cinq paysages, cinq chemins vers la maison',
    intro: 'La mairie divise la commune en **douze villages**. Entre un appartement proche du RER et un pavillon en lisière de forêt, l’insecte est le même, son itinéraire non. Voici, secteur par secteur, ce que nous vérifions à l’extérieur et ce que nous ouvrons à l’intérieur.',
    zones: [
      {
        nom: 'Rueil-sur-Seine, Belle Rive et les berges',
        texte: 'Au nord-ouest, la Seine, le **parc des Impressionnistes** et des résidences avec balcon. Le dehors se résume parfois à deux mètres carrés, mais on peut y poser une mangeoire et un sac de graines. Ce sac est un excellent garde-manger pour la **pyrale des fruits secs** ; une porte-fenêtre ouverte et le papillon rejoint la cuisine. Nous contrôlons donc le balcon, le placard d’entrée et la cave avant d’accuser la farine. Côté textile, un coussin d’extérieur garni de plumes mérite le même examen.',
        photo: photoVille('rueil-malmaison', 'parc-des-impressionnistes.jpg', 'Le bassin et la passerelle du parc des Impressionnistes à Rueil-Malmaison', 'Le **parc des Impressionnistes** : dans les résidences proches, des graines gardées sur un balcon peuvent attirer la mite alimentaire.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rueil-Malmaison_Parc_des_Impressionnistes_008.jpg'),
      },
      {
        nom: 'Plaine-Gare et le Centre-Ville',
        texte: 'Autour de la **gare du RER A** et de l’hôtel de ville, place aux immeubles, aux commerces et aux marchés. Le jardin disparaît, la mite entre avec les achats. Un sachet de noix, un pain de farine complète ou une boîte de thé peuvent être touchés avant d’arriver chez vous. Dans ces logements, nous ouvrons les placards un à un, nous sondons les charnières et nous suivons les larves jusqu’au plafond. La cave, si vous en avez une, est visitée pour les textiles.',
        photo: photoVille('rueil-malmaison', 'saint-pierre-saint-paul.jpg', 'La façade classique et le clocher de l’église Saint-Pierre-Saint-Paul de Rueil-Malmaison', 'L’église **Saint-Pierre-Saint-Paul**, au centre : en appartement, la mite alimentaire arrive avec un paquet déjà contaminé.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Eglise_Saint-Pierre-Saint-Paul_Rueil-Malmaison.jpg'),
      },
      {
        nom: 'La Malmaison, Bois-Préau et la Jonchère',
        texte: 'Le domaine de la **Malmaison** et le parc de **Bois-Préau** sont entourés de rues résidentielles et de grandes propriétés. Une vaste maison peut avoir des pièces peu utilisées, des rideaux épais, des tapis posés sous des meubles lourds. Les larves de la **mite des vêtements** y trouvent ce qu’elles préfèrent, le calme et l’ombre. Nous examinons la doublure des rideaux de laine, le crin et le feutre des sièges, puis la toiture si des oiseaux y ont niché.',
        photo: photoVille('rueil-malmaison', 'chateau-de-malmaison.jpg', 'Le château de Malmaison et sa pelouse à Rueil-Malmaison', 'Le **château de Malmaison** : dans les grandes maisons du secteur, un tapis sous un meuble lourd est à retourner en premier.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Malmaison_%C3%A0_Rueil-Malmaison_003.jpg'),
      },
      {
        nom: 'Buzenval, les vergers et Saint-Cucufa',
        texte: 'Au sud, des pavillons touchent la forêt et le petit **vignoble de Buzenval**. Si vous ramassez des noix ou des noisettes, si vous faites sécher des fleurs ou des épis, tout cela entre dans la maison avec sa poussière et, parfois, ses œufs. Les décorations végétales sont un foyer connu de mite alimentaire, et personne ne pense à elles parce qu’elles ne se mangent pas. Nous regardons donc le vase sur le buffet aussi attentivement que le paquet de semoule.',
        photo: photoVille('rueil-malmaison', 'vignoble-buzenval.jpg', 'Rangs de vigne derrière une barrière de bois, pavillons à toits de tuiles rouges et coteau boisé à Rueil-Malmaison', 'Le **vignoble de Buzenval** et ses pavillons : noix, épis et bouquets secs peuvent faire entrer la mite alimentaire.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rueil-Malmaison_Vignoble_001.JPG'),
      },
      {
        nom: 'Les Coteaux, le Plateau et le Mont-Valérien',
        texte: 'Sur la pente, des rues de **pavillons avec jardin** ; au pied du mont Valérien, de petites cités et des immeubles. Le garage d’une maison peut servir à la fois d’atelier, de vestiaire et de réserve, avec manteaux de jardinage, croquettes et vieille moquette côte à côte. Les deux mites peuvent alors vivre dans la même pièce, chacune sur son rayon. C’est le cas où un double diagnostic évite de payer deux déplacements.',
        photo: photoVille('rueil-malmaison', 'boulevard-leon-louesse.jpg', 'Le boulevard Léon-Louesse bordé de pavillons et d’arbres à Rueil-Malmaison', 'Le **boulevard Léon-Louesse** : dans un garage de pavillon, croquettes et vieux lainages peuvent nourrir les deux espèces de mites.', 'Bretwa', 'CC0', 'https://commons.wikimedia.org/wiki/File:L%C3%A9on_Louesse_Boulevard_in_Rueil-Malmaison_-_2025-12-31.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Papillon du jardin ou mite de la maison ? L’identification à Rueil-Malmaison',
    intro: 'Près d’une forêt et de jardins, un petit papillon brun peut très bien s’être trompé de fenêtre. Un insecte isolé, vu une fois, n’a rien d’alarmant. Ces quatre photos vous aident à reconnaître les deux espèces qui, elles, se reproduisent chez vous.',
    items: [
      {
        nom: 'La pyrale des fruits secs, mite des provisions',
        texte: 'Un égaré du jardin cherche à ressortir ; la **mite alimentaire**, non. Elle se pose près des placards, ailes repliées, avec une moitié **gris clair** et une moitié **cuivrée**. Elle revient chaque soir au même endroit parce que ses congénères sortent du même foyer. Une femelle peut laisser jusqu’à **300 œufs** : dès la troisième observation, ouvrez les paquets.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : deux couleurs sur l’aile, et une présence répétée près des mêmes placards.' },
      },
      {
        nom: 'Un spécimen sec, retrouvé près d’une fenêtre',
        texte: 'Le rebord de fenêtre et la vitre du garage retiennent les insectes morts. Prenez une loupe ou le zoom du téléphone : le **contraste entre la base et le bout des ailes** suffit à reconnaître la pyrale. Trouvée au garage, elle oriente vers les graines ou les croquettes ; trouvée en cuisine, vers les farines, le chocolat ou les fruits secs.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : l’endroit où vous la ramassez aide à choisir la première réserve à ouvrir.' },
      },
      {
        nom: 'La teigne dorée des lainages',
        texte: 'Plus petite, unie, **couleur de paille brillante**, la mite des vêtements ne vient pas du bois voisin en volant autour des lampes : elle évite la clarté. On la surprend en soulevant une couverture ou en ouvrant une malle. Son corps mesure **7 à 10 mm**. L’adulte ne mange jamais, et c’est sa descendance qui abîme les tissus.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : unie et dorée, elle reste dans l’ombre des malles et des penderies.' },
      },
      {
        nom: 'La signature laissée sur le tissu',
        texte: 'Avant le trou, il y a l’usure : une plage où le poil a disparu, un ourlet qui s’effiloche, un **fourreau de soie** gros comme un grain de riz. Les larves laissent aussi des **crottes teintées** comme la laine qu’elles digèrent. Un plaid de jardin, une chapka, un tapis de couloir se vérifient côté envers, coutures ouvertes.',
        photo: { ...PH_DEGATS, legende: 'Une **étoffe de laine rongée** : les petits grains sombres trahissent des larves de mites encore actives ou récentes.' },
      },
    ],
  },
  local: {
    titre: 'Du nid à la penderie, de la mangeoire au placard : les passages des mites à Rueil',
    paras: [
      'Premier passage, le **toit**. Un nid contient des plumes, des poils, des débris. Quand les oiseaux sont partis, il reste une litière que les larves de la mite des vêtements savent digérer ; l’université du Kentucky mentionne le nid abandonné parmi les origines d’une infestation. De la gouttière aux combles, puis des combles à la chambre, la distance est courte. Un lainage troué dans une pièce mansardée nous fait lever la tête avant d’ouvrir l’armoire.',
      'Deuxième passage, la **mangeoire**. Les graines de tournesol ou de millet achetées en gros sac ne sont pas surveillées comme les aliments de la famille. Une ponte peut y prospérer sans témoin, et les larves mûres quittent le sac à la recherche d’un angle. Dans un garage qui communique avec la cuisine, elles n’ont qu’une porte à franchir. Voilà pourquoi des placards irréprochables peuvent recevoir des papillons.',
      'Troisième passage, l’**abri de jardin**. Une couverture pour les soirées fraîches, un vieux pull de bricolage, un tapis relégué : si la cabane reste fermée durant de longs mois, ces textiles sont au calme et dans le noir. Le jour où l’on rapporte la couverture au salon, on rapporte aussi ses larves. Un passage par la machine à laver à chaud, avant de franchir la porte, coupe ce trajet.',
      'Dernier passage, le plus banal, le **sac de courses**. Il concerne tout le monde, de la Plaine-Gare au Plateau. La pyrale accepte la farine, le riz, les légumes secs, le cacao, le café, les épices. Dans une maison chauffée où l’air reste proche de **20 °C**, elle peut enchaîner les générations même quand le jardin gèle. L’hiver ne fait donc pas le ménage à votre place.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Rueil-Malmaison (92500) : du jardin à l’armoire, étape par étape',
    etapes: [
      { t: 'Un plan rapide de votre logement', x: 'Au téléphone ou sur WhatsApp, vous envoyez la photo de l’insecte et vous listez les annexes : garage, cave, combles, abri. Nous nommons l’espèce, puis nous annonçons un prix, à partir de **120 € TTC** pour une seule pièce. Une maison complète fait l’objet d’un devis gratuit ([tarif du traitement anti-mites](/tarifs/mites)).' },
      { t: 'La visite, dehors puis dedans', x: 'Le technicien regarde les abords : nid vide, sac de graines, niche du chien, cabane. Il entre ensuite par le garage et remonte vers la cuisine ou les chambres. Chaque réserve est ouverte, chaque tapis soulevé. Le point le plus chargé en larves et en soie est déclaré foyer.' },
      { t: 'Le traitement des deux côtés du mur', x: 'Aspiration des cocons et des débris, **vapeur sèche** sur les surfaces solides et les tapis qui la tolèrent, **froid** pour la laine fine. Dans les fentes d’un garage ou derrière un meuble fixe, un **insecticide professionnel** peut compléter, par petites applications ciblées. Vos provisions, vos habits et vos lits n’en reçoivent pas.' },
      { t: 'Le suivi', x: 'Nous plaçons un piège à phéromones là où le doute persiste, par exemple entre garage et cuisine. Vous recevez la liste des gestes à tenir et, si nécessaire, une attestation. La garantie court **un an** ; si l’activité reprend, un technicien repasse au besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Rueil-Malmaison (92500) : cinq scénarios de maison et d’appartement',
    cas: [
      { t: 'Les papillons du garage', x: 'Imaginons un pavillon des Coteaux où la cuisine a été vidée, lavée, rangée en bocaux, et où l’on voit encore voler des mites. Le sac de graines posé derrière les vélos grouille de larves. Il part dehors dans un sac noué, puis le traitement vise les fentes du garage et le passage vers la maison.' },
      { t: 'La chambre sous les toits', x: 'Situation type : deux gilets troués, rien dans les autres chambres. Un ancien nid touche la charpente juste au-dessus. S’il est vide, on le retire et on aspire la zone ; s’il est encore occupé, on attend le départ des oiseaux. La penderie, elle, est traitée sans délai.' },
      { t: 'La cabane et la couverture', x: 'Imaginons un plaid de laine rapporté au salon après une longue pause dans l’abri. Quelques jours plus tard, un papillon doré traverse le canapé. Nous isolons le plaid, contrôlons les coussins et le tapis, puis nous vérifions les autres textiles restés dans la cabane.' },
      { t: 'Le bouquet d’épis du buffet', x: 'Situation type d’un appartement du centre : aucune denrée atteinte, mais des chenilles rosées au plafond de la salle à manger. Le blé décoratif contient des fils et des mues. On le jette, on aspire les moulures, on surveille avec un piège. Le reste de la cuisine n’a pas besoin d’être traité.' },
      { t: 'La cave d’une résidence', x: 'Cas imaginé : plusieurs occupants ont remisé des tapis dans leurs boxes et trois d’entre eux signalent des mites. Traiter une seule cave reporterait le problème. Avec l’accord du syndic, nous inspectons le couloir, chacun trie ses textiles et l’élimination porte sur l’ensemble.' },
    ],
  },
  quiPaie: {
    titre: 'Maison louée, résidence, logement social à Rueil-Malmaison : la facture des mites',
    paras: [
      'Dans une **maison louée**, le bail englobe le garage et l’abri. Si vos graines ou vos lainages ont attiré les mites, le traitement vous revient, comme pour tout insecte lié aux affaires personnelles. Si le nid sous toiture ou la moquette laissée en place sont en cause, la discussion avec le propriétaire est légitime.',
      'La loi du 6 juillet 1989, à son **article 6**, exige du bailleur un logement décent et sans infestation d’espèces nuisibles ou parasites. Cette règle vaut pour une villa comme pour un appartement de la Plaine-Gare. Elle joue surtout au début du bail : photographiez les placards et les moquettes dès la remise des clés, puis écrivez au bailleur.',
      'En **copropriété** ou en résidence sociale, une source située dans un couloir de caves ou sous un toit commun se signale au syndic ou au gestionnaire. La désinsectisation des parties communes entre dans les charges récupérables. Notre attestation décrit ce qui a été vu et où ; le partage des frais est expliqué dans [ce guide pour locataires et copropriétaires](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il compter pour traiter des mites dans une maison de Rueil-Malmaison ?', a: 'Pour une seule pièce, le prix débute à **120 € TTC**. Avec un garage, des combles ou plusieurs chambres à traiter, nous préparons un devis gratuit d’après vos photos. Les cas de figure sont présentés sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'J’habite à la lisière de Saint-Cucufa : les mites viennent-elles de la forêt ?', a: 'Pas directement. Les papillons de nuit de la forêt n’élèvent pas leurs larves dans vos pulls. Ce qui compte, c’est un nid abandonné contre la maison ou des graines stockées dehors. Un papillon qui entre une fois et ressort ne demande aucun traitement.' },
    { q: 'Un nid vide sous ma toiture de Buzenval peut-il expliquer mes pulls troués ?', a: 'C’est une hypothèse sérieuse, car les larves de la mite des vêtements consomment les plumes. Ne le touchez pas tant que des oiseaux l’utilisent. Une fois vide, nous le contrôlons avec les combles et la penderie la plus proche.' },
    { q: 'Où conserver les graines de la mangeoire sans attirer les mites ?', a: 'Dans un récipient rigide qui ferme vraiment, à l’écart de la cuisine. Achetez de petites quantités et videz le fond avant de remplir. Un petit sac suspect passe quatre jours à **−18 °C** ; un gros sac plein de fils se jette, noué, à l’extérieur.' },
    { q: 'Les chenilles que je vois au jardin sont-elles des larves de mites ?', a: 'Non. Les larves de mites restent près de leur nourriture, à l’intérieur. Des chenilles poilues en file au pied d’un pin font penser à un tout autre sujet : gardez vos distances et lisez notre page [chenilles processionnaires à Rueil-Malmaison](/chenilles-processionnaires/rueil-malmaison).' },
    { q: 'J’ai ramassé des noix : comment éviter les mites alimentaires ?', a: 'Examinez les coques, écartez celles qui sont percées ou qui laissent voir des fils, puis enfermez le reste. Les noix font partie des aliments appréciés par la pyrale. Ne les laissez pas en panier ouvert au garage ou à la cave pendant tout l’hiver.' },
    { q: 'Traitez-vous aussi les immeubles de la Plaine-Gare et des Mazurières ?', a: 'Oui, logement par logement ou avec le gestionnaire. Si plusieurs cuisines reçoivent des papillons, un repérage commun évite que l’une réinfeste l’autre. Un compte rendu est transmis à la personne qui commande l’intervention.' },
    { q: 'Le tapis de l’entrée de ma maison risque-t-il d’être mangé ?', a: 'Une zone piétinée intéresse peu les larves. Les bords, l’envers et la partie cachée sous une armoire sont davantage exposés. Soulevez les coins d’un tapis de laine et passez l’aspirateur des deux côtés ; si vous trouvez des tubes de soie, envoyez-nous une photo.' },
    { q: 'Quelle différence entre une mite et un anthrène ?', a: 'La mite laisse de la **soie** et des trous nets dans la laine ; l’anthrène laisse des **mues velues** et aucun fil. L’adulte de l’une est un papillon, celui de l’autre un petit coléoptère. Notre article sur [l’origine des anthrènes](/blog/anthrenes-origine-traitement) les compare en détail.' },
    { q: 'Pourquoi y a-t-il encore des mites alors que j’ai jeté la farine ?', a: 'Parce que des larves avaient déjà quitté le paquet, ou parce qu’une autre denrée est atteinte. Cherchez les croquettes, le chocolat, les tisanes, les décorations végétales. Les cocons logés dans un joint peuvent libérer des papillons quelque temps encore.' },
    { q: 'Les croquettes du chien peuvent-elles contenir des mites ?', a: 'Oui, elles figurent parmi les denrées atteintes. Un grand sac roulé sur lui-même dans un garage reste accessible aux larves. Transvasez-le dans un bac hermétique, et n’ajoutez pas un sac neuf par-dessus un reste ancien.' },
    { q: 'Comment laver un lainage après une attaque de mites ?', a: 'Suivez l’étiquette. Lavage à chaud, sèche-linge ou nettoyage à sec tuent les larves. Un vêtement qui ne supporte rien de tout cela va au congélateur, sous emballage étanche, **au moins deux semaines** entre −18 et −20 °C.' },
    { q: 'Les sachets, les boules ou les pièges achetés suffisent-ils ?', a: 'Non. Un parfum ne touche pas une larve abritée dans sa soie, et un piège à phéromones ne prend que des mâles. Quant aux anciennes boules au paradichlorobenzène, cette substance est interdite comme biocide dans l’Union européenne depuis 2008.' },
    { q: 'Faut-il traiter la maison entière quand une seule pièce est touchée ?', a: 'Pas forcément. Nous contrôlons les pièces voisines et les annexes, puis nous limitons le traitement aux zones où l’insecte vit. C’est le résultat de la recherche qui décide, et vous l’avez sous les yeux avant de donner votre accord.' },
    { q: 'Les mites peuvent-elles rendre malade ?', a: 'Elles ne piquent pas et on ne leur connaît pas de transmission de maladie. Des réactions allergiques sont possibles avec la mite des vêtements. Un aliment rempli de fils et de déjections se jette, et un médecin reste le bon interlocuteur en cas de symptômes.' },
    { q: 'Le traitement est-il compatible avec un chat, un chien ou un jeune enfant ?', a: 'Dites-le-nous dès l’appel. Nous pouvons privilégier l’aspiration, la vapeur et le froid. Si un insecticide est utile dans une fente, le technicien vous indique quand la pièce peut être réoccupée et où reposer les gamelles.' },
    { q: 'Peut-on garder les conserves et les bocaux ?', a: 'Oui, s’ils sont hermétiques et intacts. Essuyez-les, vérifiez le pas de vis et le dessous du couvercle, où une larve peut se glisser. Les cartons ouverts et les sachets pincés méritent plus de méfiance.' },
    { q: 'Combien de temps dure un cycle de mites ?', a: 'Pour la mite alimentaire, de **30 à 300 jours**, avec environ 50 jours comme durée typique, et un minimum rapporté de 25 jours. Pour la mite des vêtements, d’un mois à deux ans. La chaleur et la nourriture font la différence, d’où l’utilité de surveiller après le traitement.' },
    { q: 'Vos techniciens vont-ils à Suresnes, Nanterre ou Chatou pour des mites ?', a: 'Oui. Autour de Rueil-Malmaison, nous intervenons à [Nanterre](/mites/nanterre), [Suresnes](/mites/suresnes), [Saint-Cloud](/mites/saint-cloud), [Garches](/mites/garches) et, dans les Yvelines, à [Chatou](/mites/chatou).' },
    { q: 'Comment préparer mon appel à l’exterminateur ?', a: 'Gardez l’insecte dans un verre, photographiez-le sur fond clair et notez les annexes de votre logement. Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp. Le devis est gratuit, y compris si vous appelez un samedi soir.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Rueil-Malmaison (92500) : dedans, dehors, sept points clés',
      points: [
        '**Dehors** : nid abandonné, graines, cabane et garage peuvent alimenter une infestation intérieure.',
        '**Dedans** : provisions pour la mite alimentaire, laine et plumes pour la mite des vêtements.',
        '**L’erreur classique** : nettoyer la pièce où l’on voit les papillons sans ouvrir les annexes.',
        '**Le budget** : une pièce dès 120 € TTC, une maison entière sur devis ([détail des prix](/tarifs/mites)).',
        '**Le traitement** : aspiration, vapeur, froid, et insecticide dans les seules fentes utiles.',
        '**Les gestes** : récipients hermétiques, laine lavée, sac suspect noué et sorti.',
        '**Urgence** : une équipe joignable 7j/7, sans supplément le dimanche ; garantie d’un an.',
      ],
    },
    barometre: 'Nous ne donnons ici que des valeurs vérifiables, dont les références figurent au bas de la page. Pour approfondir : [mites alimentaires, d’où viennent-elles ?](/blog/mites-alimentaires-cuisine) et [mites des vêtements, comment les éviter](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un insecte du jardin entré par hasard ? Vérifiez-le en images avec l’outil [identifier un nuisible](/identifier-nuisible) avant de vider vos placards.',
    methodes: {
      titre: 'Traitement anti-mites : quelle méthode pour le garage, la cuisine, les combles ?',
      intro: 'Un sol de béton brut, une crédence et une charpente n’ont rien en commun. Nous choisissons l’outil d’après le lieu, puis d’après ce qu’il contient. Aucune technique ne remplace la suppression du foyer.',
      items: [
        { t: 'Au garage : vider, trier, aspirer', x: 'Les sacs entamés sont ouverts dehors. On aspire ensuite les pieds d’étagères, les fissures du sol et l’encadrement de la porte de service, où les larves en route pour leur cocon se laissent surprendre.' },
        { t: 'En cuisine : la vapeur sèche', x: 'La chaleur pénètre dans les joints, les trous de taquets et les coins de tiroirs, sans dépôt sur le plan de travail. Les denrées sont sorties avant, et remises en contenants fermés après.' },
        { t: 'Dans les chambres : le lavage et le froid', x: 'Ce qui se lave part en machine à la température permise. La laine délicate, la soie et la fourrure passent par un froid intense et prolongé, dans une enveloppe bien fermée.' },
        { t: 'Sous les combles : l’insecticide de précision', x: 'Après le retrait d’un nid vide, des larves peuvent subsister entre deux bois. Un produit professionnel y est déposé par un technicien Certibiocide, en quantité limitée, là où personne ne range ni ne dort.' },
        { t: 'Entre les pièces : le piège témoin', x: 'Posé dans un couloir ou près de la porte du garage, il révèle d’où viennent les mâles. Sa colle ne règle pas l’infestation, mais elle évite de traiter à l’aveugle.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de faire appel à notre société de désinsectisation à Rueil-Malmaison',
      items: [
        { t: 'L’ensemble du terrain', x: 'Maison, annexes, toiture accessible : nous ne concluons pas avant d’avoir vu les endroits oubliés.' },
        { t: 'Un avis sur photo gratuit', x: 'Papillon égaré ou véritable infestation ? Si aucun traitement ne s’impose, nous vous le disons.' },
        { t: 'Un montant fixé avant le départ', x: 'Le devis précise les pièces et la méthode. Venir un soir ou un dimanche ne change rien au total.' },
        { t: 'Des techniciens formés', x: 'Le Certibiocide encadre l’emploi des produits professionnels ; nous n’en utilisons que si la situation le demande.' },
        { t: 'Une venue discrète', x: 'Un véhicule banalisé peut se garer devant chez vous, sur simple demande au moment du rendez-vous.' },
        { t: 'Un dossier pour les tiers', x: 'Bailleur, syndic ou contrôle d’hygiène : l’attestation décrit l’insecte et le travail réalisé.' },
      ],
    },
    attente: {
      titre: 'Avant la visite du technicien à Rueil-Malmaison : dedans et dehors, que faire ?',
      faire: [
        'Dresser la **liste des annexes** et de ce qu’elles contiennent.',
        'Garder un **insecte** dans un verre retourné ou un petit sac.',
        'Fermer la **porte du garage** qui donne sur la cuisine.',
        'Mettre les **graines et croquettes** suspectes dans un sac étanche, dehors.',
        'Laisser les **lainages troués** dans leur pièce, sous housse close.',
      ],
      eviter: [
        'Décrocher un **nid occupé** ou monter sur un toit pour vérifier.',
        'Rapporter au salon un **plaid** ou un tapis de l’abri sans le laver.',
        'Vider un sac infesté dans le **composteur** ou au pied d’une haie.',
        'Vaporiser un insecticide sur la **gamelle**, le panier ou les coussins.',
        'Penser que le **gel** du jardin tuera ce qui vit dans la maison chauffée.',
      ],
      note: 'Besoin d’une vue d’ensemble sur les deux espèces ? Le tableau de notre article [mites alimentaires ou des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les met face à face.',
    },
    tarifsIntro: 'À Rueil-Malmaison, le prix d’un traitement contre les mites dépend de l’étendue à contrôler : une cuisine près du RER ou un pavillon avec ses dépendances. Nous chiffrons d’après vos images et votre description, sans frais de devis.',
    garantie: {
      titre: 'Mites et garantie d’un an : comment nous suivons une maison rueilloise',
      paras: [
        'Nous repartons en vous laissant un repère : le nombre de papillons vus par semaine. Il doit fondre. Si un adulte se montre encore, relevez la pièce et la date. Un seul insecte sorti d’un vieux cocon ne signifie pas que le traitement a manqué sa cible.',
        'Si la courbe remonte, ou si une nouvelle toile apparaît dans une denrée, la garantie joue : un technicien reprend la recherche, annexes comprises, et traite à nouveau si besoin. En contrepartie, nous vous demandons de garder les graines en bac hermétique et de ne pas replacer de textile non lavé à la cabane.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et établissements de Rueil-Malmaison face aux mites',
      intro: 'Le centre et les abords de la gare concentrent les commerces, tandis que d’autres établissements ont un parc ou un jardin. Le protocole tient compte des livraisons, des horaires et des accès extérieurs.',
      items: [
        { t: 'Restauration', x: 'Réserve sèche, palettes, porte donnant sur la cour : nous contrôlons les trois. La maîtrise des nuisibles fait partie des exigences du règlement (CE) n° 852/2004 sur l’hygiène des denrées.' },
        { t: 'Jardineries et animaleries', x: 'Graines, foin, aliments pour animaux : ces rayons cumulent les denrées préférées de la pyrale. Nous aidons à isoler les lots, puis nous traitons les linéaires vides.' },
        { t: 'Fleuristes et décorateurs', x: 'Fleurs séchées et épis peuvent contaminer une vitrine entière. Un contrôle des stocks avant la mise en rayon évite de revendre le problème.' },
        { t: 'Résidences services et hébergements', x: 'Tapis de salon, plaids, réserves de cuisine : les deux mites sont possibles sous un même toit. Nous intervenons secteur par secteur, avec un compte rendu à chaque passage.' },
      ],
    },
    prevention: {
      titre: 'Garder les mites dehors après leur élimination : cinq règles pour les Rueillois',
      items: [
        { t: 'Un bac rigide pour chaque graine', x: 'Mangeoire, poules ou perruche : un contenant, un aliment, un couvercle. On le vide entièrement avant d’y verser un nouveau sac.' },
        { t: 'Rien de laineux dans l’abri', x: 'Pour la cabane, préférez des couvertures synthétiques. Un plaid en laine rentre à la maison dès la fin de la soirée.' },
        { t: 'Un coup d’œil au toit', x: 'Une fois la saison des oiseaux passée, un nid déserté se retire. Demandez à quelqu’un d’équipé si l’accès est haut.' },
        { t: 'Des bouquets secs renouvelés', x: 'Les épis et fleurs séchées ne durent pas des années. Secouez-les au-dessus d’une feuille blanche : des grains ou des fils annoncent la fin du bouquet.' },
        { t: 'Un sas pour l’occasion', x: 'Fauteuil chiné, tapis reçu en héritage, veste de friperie : on les examine, on les nettoie, et seulement ensuite ils rejoignent la chambre.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Rueil-Malmaison (92500) : joindre un technicien 7 jours sur 7',
      paras: [
        'Un garage envahi la veille d’une réception, une réserve de restaurant à sauver, une collection de tapis menacée : dans une **urgence**, le premier conseil est d’enfermer la source et de ne rien déplacer d’autre. Nous prenons les appels tous les jours, sans majoration le soir ni le week-end.',
        'Le numéro est le **07 68 07 72 19**, avec WhatsApp pour les images. Notre **exterminateur de mites** vous guide à distance, vous communique le tarif du traitement et prend la route de Rueil-Malmaison depuis Saint-Maurice.',
      ],
    },
    mairieNote: 'La mairie de Rueil-Malmaison n’intervient pas pour des mites dans une maison ou un appartement privé. Selon l’origine, voyez votre **propriétaire**, votre **syndic** ou le **gestionnaire** de la résidence. Un terrain ou un local à l’abandon qui attire des nuisibles peut en revanche lui être signalé.',
  },
}

export default fiche
