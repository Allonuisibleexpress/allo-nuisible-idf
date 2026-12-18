// Fourmis à Villejuif : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/villejuif.txt (extrait Wikipédia).
// Voisines (Wikipédia, Géologie et relief) : Ivry-sur-Seine et Vitry-sur-Seine à l’est, Arcueil et Cachan à l’ouest
// (l’A6 forme la limite avec Cachan), Le Kremlin-Bicêtre au nord-est (point bas « à la limite du Kremlin-Bicêtre et d’Ivry »).
// L’Haÿ-les-Roses, Chevilly-Larue et Gentilly ne sont pas dites limitrophes dans l’extrait : non citées comme voisines.
// Écartés : noms de grands ensembles autres que Robert-Lebon (non recoupés par Wikipédia), jardins du Belvédère non situés.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94076', 'Villejuif')
const WIKI_VILLE = wiki('Villejuif', 'plateau de Longboyau, Haut et Bas-Villejuif, sol limoneux et sablières, absence de cours d’eau, occupation des sols, logement en 2022, logement social, Monsivry et ses hôpitaux, RD 7, métro et tramway, parcs et jardins familiaux, climat')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Villejuif n’a ni fleuve ni rivière : la ville coiffe un plateau, et ses fourmis ne viennent pas des berges. Ouvrières noires sorties d’une pelouse de résidence, minuscules fourmis jaune pâle dans les étages chauffés, grosses fourmis sombres dans une boiserie qui fuit, petits cônes de sable sur une allée de parc : chaque indice renvoie à une espèce, et c’est par elle que commence notre traitement.',
  societe: {
    titre: 'Société de désinsectisation à Villejuif (94800) : des fourmis sur le plateau, des parcs aux immeubles chauffés',
    paras: [
      'Avec **60 183 habitants** pour **5,28 km²**, Villejuif atteint **11 399 habitants au km²** (Insee, geo.api.gouv.fr). Wikipédia la situe à l’extrême nord du plateau du Hurepoix, sur la partie appelée **plateau de Longboyau**, entre les vallées de la Seine et de la Bièvre. La majeure partie de la ville, le **Haut-Villejuif**, occupe le plateau ; le **Bas-Villejuif** descend sur les coteaux, à l’est et à l’ouest. Aucun cours d’eau ne la traverse. Les fourmis y trouvent donc leur humidité ailleurs : dans les pelouses arrosées, les jardins, les canalisations et les bois qui prennent l’eau.',
      'En 2022, d’après Wikipédia, **81,2 %** des logements étaient des appartements et **15,6 %** des maisons, et le parc social représentait près d’un tiers des résidences principales. Une colonie qui vit au pied d’un immeuble ou dans ses cloisons ne se soucie pas des portes palières : elle suit les gaines, les colonnes d’eau, les fentes de plinthe. Notre **société de désinsectisation** cherche donc d’abord le point de départ de la file et l’espèce en cause, puis seulement le produit.',
      'Nous intervenons à Villejuif depuis notre base de **Saint-Maurice**, tous les jours, y compris en soirée et le dimanche. Dans la commune, nos techniciens s’occupent aussi des [punaises de lit](/punaises-de-lit/villejuif), des [cafards](/cafards/villejuif), des [puces](/puces/villejuif), des [anthrènes](/anthrenes/villejuif), des [nids de frelons](/destruction-nid-frelon/villejuif) et des rats et souris ([dératisation à Villejuif](/deratisation/villejuif)).',
    ],
  },
  chiffres: [
    { valeur: '81,2 %', texte: 'des logements de Villejuif sont des appartements selon Wikipédia (2022). En étage, une file de fourmis passe d’un logement à l’autre par les gaines : il faut savoir si elle vient du bâtiment ou d’un balcon fleuri.', source: WIKI_VILLE },
    { valeur: '85 parcelles', texte: 'de jardins familiaux au parc départemental des Hautes-Bruyères, point culminant du Val-de-Marne d’après Wikipédia. Au potager, les fourmis travaillent le sol : on ne les traite que si elles gagnent un abri ou une maison.', source: WIKI_VILLE },
    { valeur: '3 à 5 mm', texte: 'pour l’ouvrière de la fourmi noire des jardins, celle des files qui montent des pelouses vers les cuisines. Sa reine, logée au nid, peut vivre une vingtaine d’années : c’est elle que l’appât doit atteindre.', source: WIKI_LASIUS },
    { valeur: '5 à 10 jours', texte: 'avant un net recul des fourmis une fois l’appât posé, d’après l’université de Californie ; la disparition complète de la colonie se compte parfois en semaines.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Villejuif : cinq parcs, du sommet des Hautes-Bruyères aux coteaux',
    intro: 'D’après Wikipédia, Villejuif compte plus d’une trentaine d’hectares de parcs, jardins et squares. Nous en avons retenu cinq, situés dans des secteurs différents de la ville : chacun aide à comprendre d’où partent les fourmis qui finissent dans les logements voisins.',
    zones: [
      {
        nom: 'Les Hautes-Bruyères, au point le plus haut du département',
        texte: 'Le **parc départemental des Hautes-Bruyères** est le plus grand de la ville et le point culminant du Val-de-Marne (Wikipédia). Ouvert en deux tranches, en 1987 et en 2000, sur une ancienne **carrière de sablons**, il compte **85 parcelles de jardins familiaux**. Wikipédia précise que le sol du plateau est un limon riche en sable, plus épais à cet endroit. Pelouses, allées et carrés potagers conviennent à la fourmi noire des jardins comme à la fourmi des gazons, qui y creusent sans gêner personne. Seul point à surveiller sur une parcelle : un abri en bois posé à même la terre, qui pourrait finir par attirer la charpentière.',
        photo: photoVille('villejuif', 'hautes-bruyeres-allees.jpg', 'Les allées, les agrès et les peupliers du parc des Hautes-Bruyères à Villejuif', 'Les **allées des Hautes-Bruyères** : un sol limoneux et sableux où fourmis noires et fourmis des gazons creusent à leur aise.', 'Société d’histoire locale et de protection du patrimoine de Villejuif', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_2023_-_parc_des_Hautes-Bruy%C3%A8res_07.jpg'),
      },
      {
        nom: 'Le parc du 8-Mai-1945, au nord-ouest',
        texte: 'Ouvert en 1980 sur l’emplacement d’un ancien laboratoire militaire, le **parc du 8-Mai-1945** se trouve au nord-ouest de la ville (Wikipédia). Ses allées sinueuses passent sous des arbres qui couvrent le sol de feuilles à l’automne, une litière où les colonies de fourmis noires trouvent abri et nourriture. C’est aussi au nord-ouest que Wikipédia place le quartier de **Monsivry**, avec les hôpitaux Paul-Guiraud et Paul-Brousse. Des bâtiments de soins chauffés en continu sont le type de lieu où l’on doit savoir reconnaître la fourmi pharaon, qui vit dans les immeubles, hôpitaux et résidences chauffés.',
        photo: photoVille('villejuif', 'parc-du-8-mai-1945.jpg', 'Une allée sinueuse sous les arbres d’automne au parc du 8-Mai-1945 à Villejuif', 'Le **parc du 8-Mai-1945** à l’automne : une litière de feuilles où des colonies de fourmis noires peuvent passer l’hiver au ralenti.', 'Rémi Mathis', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_in_2021_-_parc_du_8_mai_%C3%A0_Villejuif_12.jpg'),
      },
      {
        nom: 'Le parc Émile-Zola, à la limite de Vitry',
        texte: 'Au nord-est, à la limite de Vitry-sur-Seine, le **parc Émile-Zola** a été inauguré en 1967 ; il possède un boulodrome et deux aires de jeux (Wikipédia). Sous ses grands conifères, un terrain de terre battue : sol tassé, nu, réchauffé au soleil, que la fourmi des gazons affectionne pour y creuser ses galeries et rejeter son sable. Le même schéma se reproduit dans une cour en stabilisé ou une allée gravillonnée devant un pavillon. Tant que la colonie reste dehors, un coup de râteau suffit ; si elle franchit le seuil, on traite à l’entrée.',
        photo: photoVille('villejuif', 'parc-emile-zola.jpg', 'Un terrain de terre battue sous de grands conifères au parc Émile-Zola à Villejuif', 'La **terre battue du parc Émile-Zola** : un sol tassé et ensoleillé où la fourmi des gazons creuse et rejette un sable fin.', 'Remi Mathis', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_-_Parc_Emile-Zola_03.jpg'),
      },
      {
        nom: 'Le parc Pablo-Neruda, derrière l’hôtel de ville',
        texte: 'Aménagé une première fois en 1927, agrandi en 1975 puis repris en 2001 et 2019, le **parc Pablo-Neruda** s’étend derrière l’hôtel de ville (Wikipédia). Grandes pelouses et grands arbres au cœur du Haut-Villejuif : un cadre qui rappelle celui des résidences entourées de gazon. Là, la colonie de fourmis noires vit dans la pelouse et ses ouvrières entrent dans les logements du rez-de-chaussée par une fenêtre basse, une grille de ventilation ou un seuil usé. Le traitement se concentre sur ce passage, pas sur la pelouse.',
        photo: photoVille('villejuif', 'parc-pablo-neruda.jpg', 'Les pelouses et les grands arbres du parc Pablo-Neruda, derrière l’hôtel de ville de Villejuif', 'Les **pelouses du parc Pablo-Neruda** : au pied des immeubles, c’est d’un gazon semblable que partent les files vers les rez-de-chaussée.', 'Rémi Mathis', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_-_Parc_Pablo-Neruda_03.jpg'),
      },
      {
        nom: 'Les jardins du Belvédère et leur arbre au tronc creusé',
        texte: 'Aux **jardins du Belvédère**, une pelouse en pente, des conifères et un grand arbre au tronc creusé. Un bois mort ou abîmé, gorgé d’humidité, est le genre de matériau où la fourmi charpentière peut installer son nid. Dans un parc, cela relève de la vie de l’arbre. Chez un particulier, la question se pose autrement : souche laissée contre un abri, tas de bûches adossé au mur, poteau de pergola pourri au pied. Dans un pavillon avec jardin, ce sont ces bois-là que nous regardons en premier.',
        photo: photoVille('villejuif', 'jardins-du-belvedere.jpg', 'Une pelouse en pente, des conifères et un grand arbre au tronc creusé dans les jardins du Belvédère à Villejuif', 'Le **tronc creusé des jardins du Belvédère** : un bois abîmé et humide, le type de matériau que recherche la charpentière.', 'Société d’histoire locale et de protection du patrimoine de Villejuif', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_2022_-_jardins_du_Belv%C3%A9d%C3%A8re_03.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmi noire, pharaon, charpentière ou fourmi des gazons : qui vit chez vous à Villejuif ?',
    intro: 'Quatre espèces, quatre habitats : la pelouse, l’immeuble chauffé, le bois humide, l’allée tassée. Un appât efficace contre l’une peut rester sans effet sur l’autre. Avant de nous appeler, observez la couleur, estimez la taille avec une pièce, et notez où passe la file.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Couleur brun-noir, **3 à 5 mm**. Une colonie compte de **5 000 à 15 000** individus selon le moment de l’année, autour d’une reine qui vit environ **vingt ans**. Elle niche en terre : gazon de résidence, plate-bande, bac de balcon, dessous de dalle. Dès les beaux jours, ses files régulières montent vers les sucreries et les fruits. C’est la fourmi des rez-de-chaussée sur pelouse et des pavillons des coteaux.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : celle des pelouses de résidence et des jardins de pavillon, à reconnaître en premier à Villejuif.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Une ouvrière **jaune pâle** de **1,5 à 2,5 mm**, si petite qu’on la remarque surtout en file. Elle passe l’année entière dans les **bâtiments chauffés** (immeubles, hôpitaux, résidences), loge dans les vides des cloisons et les gaines, près des points d’eau, et colonise plusieurs logements à la fois. Un aérosol ne tue que les ouvrières visibles et n’atteint pas ses nids : seul un gel adapté, posé partout où elle circule, en vient à bout.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble chauffé de Villejuif, une fourmi blonde active en hiver doit faire penser à elle.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Une ouvrière de **7 à 15 mm**, une reine d’environ **19 mm** : la plus imposante des quatre. Elle creuse le **bois humide ou abîmé** pour y installer sa colonie, sans le manger, et rejette des débris qui ressemblent à de la sciure. Ses ailés sortent surtout en **mai et juin**, parfois jusqu’en août. Ici, pas de crue : l’humidité vient d’une fuite, d’une gouttière percée ou de la condensation d’une cave ou d’une salle d’eau.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sur le plateau sans rivière, elle signale une fuite ou une condensation qui mouille le bois.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Une petite fourmi **brun foncé** qui vit sous les pelouses, les **dalles** et les **pavés**. Elle creuse entre les joints et sous les sols tassés, et ses sorties se repèrent aux petits cônes de sable fin. Allées de parc, terrains stabilisés, terrasses dallées : elle y est à son aise et ne devient gênante qu’en passant sous une porte de rez-de-jardin.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sous les allées et les terrasses dallées, elle trahit sa présence par de petits tas de sable.' },
      },
    ],
  },
  local: {
    titre: 'Villejuif côté fourmis : un sol de sable et de meulière, des hôpitaux, des parcs et un tiers de logement social',
    paras: [
      'Le sous-sol a façonné la ville. Wikipédia décrit une couche de meulière de Brie recouverte d’un limon où le sable domine, peu épais sauf aux Hautes-Bruyères, où des sablières ont été exploitées. Sur les coteaux, le creusement des vallées a mis au jour la couche marno-calcaire, d’où l’exploitation ancienne du gypse et les briqueteries. Pour une fourmi, un sol meuble se creuse sans peine : pelouses et jardins peuvent ainsi abriter des colonies que l’on ne verra jamais, sauf si elles trouvent une porte.',
      'Sans rivière, Villejuif n’est pas exposée aux crues. L’humidité qui attire la charpentière vient donc du bâtiment : canalisation qui suinte derrière un doublage, gouttière qui déborde sur un appui de fenêtre, salle de bains mal ventilée, sous-sol où la condensation perle. Dans un pavillon du Bas-Villejuif comme dans un appartement ancien, nous repérons ces bois mouillés et indiquons la réparation à prévoir, car un bois resté humide attirera de nouveau ces fourmis.',
      'Wikipédia rapporte que le parc social atteignait **32,3 %** des résidences principales en 2018 et que l’occupation des sols était à **85,48 %** bâtie en 2017. Dans de grands immeubles chauffés, la pharaon peut circuler de logement en logement par les gaines ; une intervention isolée ne règle alors rien. Le locataire écrit au bailleur, qui organise un traitement coordonné ([qui paie les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
      'Le climat, océanique altéré selon Météo-France, connaît un hiver froid. Dehors, les colonies s’activent au printemps et lâchent leurs ailés à la belle saison, surtout en mai et juin pour la charpentière. Des fourmis volantes devant une fenêtre ne disent rien de l’endroit du nid ; si elles sortent d’une plinthe à l’intérieur, il est dans le logement ([fourmis volantes dans la maison](/blog/fourmis-volantes-maison)).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Villejuif (94800) : comment se déroule notre intervention',
    etapes: [
      { t: 'Reconnaître l’espèce', x: 'Une photo de la fourmi, une pièce de monnaie posée à côté, et une vue de son trajet : avec cela, nous savons en général à quelle espèce nous avons affaire. Le tarif vous est donné tout de suite : **dès 120 € TTC** pour un appartement, sur devis pour un pavillon, un jardin ou un local ([prix du traitement des fourmis](/tarifs/fourmis)).' },
      { t: 'Trouver la porte d’entrée', x: 'Sur place, le technicien suit les fourmis à contresens : bas de cloison, joint d’évier, fourreau électrique, passage de canalisation, appui de fenêtre, seuil. Au rez-de-chaussée, il prolonge la recherche dehors, jusqu’à la pelouse, la plate-bande ou la dalle où se cache la colonie ; en étage, il vérifie les balcons et les gaines.' },
      { t: 'Faire porter le gel au nid', x: 'Le **gel appât professionnel**, choisi selon l’espèce, est déposé en minuscules gouttes là où passent les ouvrières. Elles le ramènent au nid et le partagent jusqu’à la reine. Un nid repéré dans une boiserie ou sous une dalle reçoit en plus un traitement localisé. Le technicien est titulaire du **Certibiocide**.' },
      { t: 'Boucher, contrôler, garantir', x: 'Les accès sont colmatés ou signalés. En général, la différence se voit sous **48 h**, même si l’élimination de la colonie entière peut demander quelques semaines. Nous contrôlons et revenons si besoin, avec une **garantie de 1 an** et une attestation pour le bailleur, le syndic ou un service d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Villejuif (94800) : cinq situations et notre réponse',
    cas: [
      { t: 'Des fourmis jaune pâle dans plusieurs logements d’un immeuble', x: 'Elles apparaissent autour des éviers et des lavabos, chez vous et chez vos voisins, en toute saison. C’est le profil de la pharaon. Nous traitons au gel, sans aérosol, et vous aidons à formuler la demande au bailleur ou au syndic pour un passage dans tous les logements concernés.' },
      { t: 'Une file noire au rez-de-chaussée, côté pelouse', x: 'Au printemps, une colonne entre chaque jour par la fenêtre de la cuisine. Le nid est dans le gazon voisin. Gel sur la piste et au point d’entrée, joint refait, et nous vous montrons le chemin pris par les fourmis depuis la pelouse.' },
      { t: 'De la sciure sous un appui de fenêtre, dans un pavillon des coteaux', x: 'De grosses fourmis sombres, une fine poussière de bois au pied de l’appui : la charpentière a trouvé un bois mouillé par une infiltration. Nous traitons le nid dans la boiserie et vous indiquons d’où vient l’eau, pour que la réparation empêche son retour.' },
      { t: 'Une cuisine de restaurant le long de la RD 7', x: 'Une piste longe le plan de travail jusqu’aux réserves. Notre exterminateur intervient hors service, en véhicule banalisé si vous le souhaitez, place le gel loin des denrées et remet une attestation au titre du règlement (CE) 852/2004.' },
      { t: 'Un abri de jardin envahi aux jardins familiaux', x: 'Des fourmis partout dans l’abri en bois et de la sciure dans un coin : si c’est la charpentière, le bois humide est à traiter et à assainir. Si ce sont des fourmis noires qui traversent le potager, nous vous conseillons de les laisser faire : au jardin, elles rendent service au sol.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Villejuif : à qui revient le traitement, locataire, bailleur ou syndic ?',
    paras: [
      'Tout part de la loi de 1989 sur les baux d’habitation, dont l’article 6 exige un logement **décent** ; service-public.fr y range l’absence de nuisibles et de parasites. Fourmis déjà installées à l’emménagement ou entrées grâce à un défaut du bâti (boiserie pourrie, fissure, joint manquant) : la dépense incombe en principe au **propriétaire**. Prévenez-le par écrit, photos à l’appui.',
      'Arrivées après la signature et cantonnées à votre appartement, elles se rattachent plutôt à l’entretien courant, à votre charge. Avec la pharaon, qui gagne les logements voisins, ou une colonie logée dans les communs, l’intervention d’ensemble revient au **bailleur** ou au **syndic**, quitte à la répercuter dans les charges pour la partie commune.',
      'Dans une ville où près d’un tiers des résidences principales relève du logement social, le bon interlocuteur est en général le gestionnaire de la résidence. Propriétaire d’un pavillon, vous décidez seul. Restaurateur ou commerçant, vous devez prouver votre maîtrise des nuisibles : notre attestation indique l’espèce, les zones traitées et les accès fermés.',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour un traitement anti-fourmis dans un appartement à Villejuif ?', a: 'Le tarif commence à **120 € TTC** pour un appartement. Pour un pavillon, un jardin, une résidence ou un commerce, nous établissons un devis gratuit d’après vos photos, avant de nous déplacer ([tous nos tarifs](/tarifs/fourmis)).' },
    { q: 'Je loge dans un grand immeuble du Haut-Villejuif et mes voisins ont aussi des fourmis minuscules : que faire ?', a: 'Des fourmis jaune pâle dans plusieurs logements orientent vers la pharaon, qui vit dans les bâtiments chauffés et circule par les gaines. Ne pulvérisez rien : un aérosol tue quelques ouvrières sans toucher aux nids. Écrivez au bailleur ou au syndic, à plusieurs si possible, pour obtenir un traitement de tous les logements touchés.' },
    { q: 'Mon appartement est au rez-de-chaussée, face à une pelouse : pourquoi les fourmis reviennent-elles chaque printemps ?', a: 'Parce que la colonie vit dans le gazon, et que sa reine survit à l’hiver. Au printemps, les ouvrières reprennent le même chemin vers votre cuisine. Le gel posé sur ce trajet est rapporté au nid ; il faut ensuite refermer l’entrée, joint de seuil ou fenêtre basse par exemple.' },
    { q: 'Je travaille près des hôpitaux de Monsivry et je vois de petites fourmis blondes chez moi : y a-t-il un lien ?', a: 'Rien ne permet de relier vos fourmis à un bâtiment voisin sans examen. La pharaon vit dans tout bâtiment chauffé, hôpital, résidence ou immeuble d’habitation, et c’est chez vous qu’il faut chercher ses nids. Envoyez-nous une photo de vos fourmis : c’est l’espèce qui détermine le traitement.' },
    { q: 'Ma maison du Bas-Villejuif n’est pas près d’une rivière : peut-elle avoir des fourmis charpentières ?', a: 'Oui, car l’humidité ne vient pas forcément d’un cours d’eau. Une fuite derrière un doublage, une gouttière qui déborde ou une cave mal ventilée suffisent à mouiller un bois. Si vous voyez de grosses fourmis sombres et de la sciure au pied d’une boiserie, envoyez-nous une photo.' },
    { q: 'Faut-il traiter les fourmis de ma parcelle aux jardins familiaux des Hautes-Bruyères ?', a: 'Rarement : l’université du Kentucky rappelle qu’elles ameublissent la terre et décomposent les déchets végétaux. Une action se justifie si elles envahissent l’abri ou abîment son bois ; de la sciure dans un coin mérite une photo.' },
    { q: 'Le sol sableux de Villejuif favorise-t-il les fourmis ?', a: 'Wikipédia décrit sur le plateau un limon riche en sable. Un sol meuble se creuse facilement, et les colonies des pelouses y trouvent de quoi s’installer. Cela ne pose problème que lorsqu’une file entre dans un logement : c’est ce passage que nous traitons.' },
    { q: 'Je tiens un restaurant le long de la RD 7 : pouvez-vous intervenir avant le service ?', a: 'Oui, tôt le matin, le soir ou le jour de fermeture. Le gel est placé loin des denrées, dans des fentes ou des boîtiers, et nous laissons une attestation : le règlement (CE) 852/2004 oblige les commerces alimentaires à maîtriser les nuisibles.' },
    { q: 'Des petits tas de sable s’accumulent sur l’allée de mon pavillon : est-ce grave ?', a: 'C’est une colonie, en général de fourmis des gazons, qui évacue le sable de ses galeries entre les joints ou sous l’allée. Dehors, un coup de balai suffit. Si elle passe sous la porte, nous traitons le seuil avec un appât.' },
    { q: 'Des fourmis ailées sortent d’une plinthe de mon séjour : que faut-il en déduire ?', a: 'Que le nid se trouve probablement à l’intérieur : sous le plancher, dans une cloison, dans un encadrement de porte. Des ailés vus dehors peuvent venir de loin ; ceux qui émergent du logement plusieurs jours de suite, non. Gardez-en deux ou trois dans un bocal pour l’identification.' },
    { q: 'J’ai utilisé un fumigène contre les fourmis : pourquoi sont-elles revenues ?', a: 'Les diffuseurs automatiques n’atteignent pas les insectes cachés (université du Kentucky), et les pulvérisations ne touchent que les ouvrières visibles sans atteindre le nid (université de Californie). La reine continue de pondre, et la colonie se reconstitue.' },
    { q: 'Combien de temps après votre passage les fourmis disparaissent-elles ?', a: 'Comptez en général **48 h** pour un premier effet. L’université de Californie observe un recul marqué au bout de 5 à 10 jours d’appât, l’extinction totale pouvant demander des semaines. Voir des fourmis sur le gel au début est bon signe.' },
    { q: 'Que dois-je éviter après la pose du gel ?', a: 'Ne nettoyez pas le trajet des fourmis, ne déplacez pas les gouttes et ne pulvérisez rien dessus. Fermez en revanche le sucre, le miel, les céréales et les croquettes : le gel doit rester la source de nourriture la plus accessible.' },
    { q: 'Le gel est-il placé hors de portée de mes enfants et de mon chat ?', a: 'Oui : en quantités très faibles, dans des fentes, derrière l’électroménager ou dans des boîtiers fermés. Prévenez-nous dès l’appel de la présence d’un bébé ou d’un animal ; le technicien en tient compte et vous montre les emplacements avant de partir.' },
    { q: 'Comment reconnaître une charpentière d’une fourmi noire sans les avoir côte à côte ?', a: 'Avec une règle : au-delà de 7 mm, c’est une charpentière ; entre 3 et 5 mm, une fourmi noire. La première rôde près du bois et laisse de la sciure, la seconde file vers le sucre. Notre page sur [les espèces de fourmis](/fourmis) les présente en photo.' },
    { q: 'Ce sont des fourmis ou des jeunes blattes dans ma cuisine ?', a: 'La fourmi a une taille fine entre le thorax et l’abdomen et des antennes coudées ; elle marche en file. Une jeune blatte est plus large, sans étranglement, et se cache dès que la lumière s’allume. Pour les blattes, voyez notre page [cafards à Villejuif](/cafards/villejuif).' },
    { q: 'La garantie d’un an couvre-t-elle un retour des fourmis ?', a: 'Oui, pendant douze mois et pour la même espèce, dans les pièces traitées. Seules conditions : laisser l’appât sans insecticide et nous alerter sans attendre.' },
    { q: 'Où trouver des conseils pour une cuisine envahie en attendant votre venue ?', a: 'Notre article [fourmis dans la cuisine : comment s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser) détaille les gestes utiles et ceux qui gênent le traitement : rangement des aliments, piste à ne pas effacer, produits à éviter.' },
    { q: 'Intervenez-vous dans les communes qui touchent Villejuif ?', a: 'Oui, dans les cinq communes limitrophes : [Ivry-sur-Seine](/fourmis/ivry-sur-seine) et [Vitry-sur-Seine](/fourmis/vitry-sur-seine) à l’est, en contrebas du plateau ; [Arcueil](/fourmis/arcueil) et [Cachan](/fourmis/cachan) à l’ouest, Cachan au-delà de l’A6 ; [Le Kremlin-Bicêtre](/fourmis/le-kremlin-bicetre) au nord-est.' },
    { q: 'Comment obtenir un devis pour des fourmis à Villejuif, même en urgence ?', a: 'Une photo sur WhatsApp, ou un appel au **07 68 07 72 19**, n’importe quel jour, dimanche soir compris. Après identification, vous recevez un prix écrit, gratuit, qui ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Se débarrasser des fourmis à Villejuif (94800) : les 7 points à retenir',
      points: [
        '**À partir de 120 € TTC** pour un appartement ; pavillon, jardin, résidence ou commerce sur devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Un plateau sans rivière** : l’humidité qui attire la charpentière vient des fuites et de la condensation.',
        '**Des immeubles chauffés** : une fourmi blonde en hiver oriente vers la pharaon et un traitement de tout l’immeuble.',
        '**L’espèce d’abord**, puis le choix du gel.',
        '**La piste suivie** jusqu’à l’entrée, dedans comme dehors.',
        '**Pas d’aérosol** avant notre venue : il épargne la reine.',
        '**Garantie 1 an** et attestation, au départ de Saint-Maurice, 7j/7.',
      ],
    },
    barometre: 'Taille des espèces, longévité des reines, délai d’action d’un appât : ces chiffres proviennent d’universités et d’encyclopédies citées en fin de page ; ceux de Villejuif, de l’Insee et de Wikipédia. Pour comprendre la vie d’une colonie : [fourmis, mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Vous ne savez pas quel insecte vous avez ? Notre [outil d’identification](/identifier-nuisible) vous oriente en quelques questions ; notre page [traitement des fourmis](/services/fourmis) explique la méthode complète.',
    methodes: {
      titre: 'Traitement anti-fourmis à Villejuif : appât, nid, colmatage et conseils',
      intro: 'Pharaon dans un immeuble chauffé, fourmi noire sous une pelouse de résidence, charpentière dans le bois d’un pavillon des coteaux : à Villejuif, la réponse se construit à partir de l’espèce et du bâtiment.',
      items: [
        { t: 'Un appât à la mesure de l’espèce', x: 'Les fourmis ne recherchent pas toutes la même nourriture, et leurs besoins changent avec la saison. Nous choisissons le gel en fonction, puis le déposons en gouttes sur la piste : les ouvrières le portent jusqu’à la reine et aux larves.' },
        { t: 'Le nid, quand il est accessible', x: 'Dans une boiserie, sous une dalle ou dans une plate-bande, un nid repéré est traité directement par le technicien **Certibiocide**. Avec la charpentière, on vise les galeries creusées dans le bois.' },
        { t: 'Les entrées refermées', x: 'L’université du Kentucky recommande de remonter la piste puis de calfeutrer seuils, fenêtres et passages de tuyaux ou de câbles. Nous vous désignons chacun de ces points.' },
        { t: 'L’eau et les abords', x: 'Une fuite réparée prive la charpentière de bois humide ; un pied de façade dégagé de paillage et de végétation, comme le conseille l’université de Californie, coupe les ponts vers les ouvertures.' },
        { t: 'Ce que nous évitons', x: 'Les pulvérisations sur la piste pendant que le gel agit et les fumigènes : ils tuent quelques ouvrières, épargnent la reine et poussent la colonie à changer de chemin.' },
      ],
    },
    pourquoi: {
      titre: 'Villejuif : les atouts de notre société de désinsectisation contre les fourmis',
      items: [
        { t: 'Un tarif connu d’avance', x: 'Dès 120 € TTC pour un appartement, devis gratuit et écrit pour le reste, établi sur photo.' },
        { t: 'L’espèce avant le produit', x: 'Pharaon, fourmi noire, charpentière ou fourmi des gazons : le gel dépend de l’espèce identifiée.' },
        { t: 'La colonie comme cible', x: 'Nous visons l’élimination de la colonie et de sa reine, pas quelques jours de répit.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, produits professionnels autorisés, posés en très petites quantités hors de portée.' },
        { t: 'Un diagnostic du bâti', x: 'Fuite, joint ouvert, bois humide : nous vous disons ce qui a laissé entrer les fourmis.' },
        { t: 'Une base proche', x: 'Depuis Saint-Maurice, nous revenons contrôler à Villejuif, du plateau aux coteaux.' },
      ],
    },
    attente: {
      titre: 'En attendant notre passage à Villejuif : les gestes utiles et ceux à éviter',
      faire: [
        'Ranger **sucre, miel, confiture** et biscuits dans des boîtes fermées.',
        'Retirer la **gamelle** de l’animal entre les repas.',
        'Repérer le **trajet** des fourmis et l’endroit où il commence.',
        'Photographier une fourmi avec une **pièce** de monnaie.',
        'Noter toute **sciure** ou fourmi ailée vue à l’intérieur.',
      ],
      eviter: [
        'Pulvériser un **aérosol** sur la file.',
        'Déclencher un **fumigène** dans le logement.',
        'Nettoyer la piste à la **javel** juste avant notre visite.',
        'Placer des **appâts** du commerce dans chaque pièce.',
        'Boucher l’entrée avant que le technicien l’ait vue.',
      ],
      note: 'Pour la cuisine en particulier : [fourmis dans la cuisine, comment s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'À Villejuif, le prix d’une intervention contre les fourmis dépend de l’espèce, de la surface et de la présence d’un jardin ou d’une terrasse. Il vous est indiqué sur photo, avant notre déplacement.',
    garantie: {
      titre: 'Les fourmis reviennent à Villejuif ? Ce que couvre notre garantie',
      paras: [
        'Un retour a en général une cause précise : une colonie voisine qui a trouvé une nouvelle entrée (pelouse, balcon, logement d’à côté), une fuite non réparée qui garde un bois humide pour la charpentière, ou un insecticide pulvérisé sur la piste, qui a tué les ouvrières avant qu’elles rapportent le gel.',
        'Douze mois durant, une réapparition de la même espèce là où nous sommes intervenus nous ramène chez vous pour reprendre le traitement. Colonie venue des communs ou d’un voisin ? Notre constat écrit appuie votre courrier au bailleur ou au syndic.',
      ],
    },
    pros: {
      titre: 'Restaurants, bailleurs et établissements de Villejuif : un plan contre les fourmis',
      intro: 'Commerces de bouche le long de la RD 7, grandes résidences, établissements chauffés en continu : chaque lieu a ses contraintes, et chaque passage donne lieu à un document.',
      items: [
        { t: 'Restaurants et commerces alimentaires', x: 'Intervention hors service, gel tenu loin des denrées, attestation pour les contrôles prévus par le règlement (CE) 852/2004.' },
        { t: 'Bailleurs et syndics', x: 'Traitement de chaque logement touché puis des parties communes, indispensable avec la pharaon, et compte rendu par logement.' },
        { t: 'Établissements de soins et d’accueil', x: 'Bâtiments chauffés en permanence : identification précise, gel discret, horaires adaptés, véhicule banalisé sur demande.' },
        { t: 'Écoles et équipements sportifs', x: 'Passage hors des heures d’ouverture, emplacements inaccessibles au public, document remis au gestionnaire.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter le retour des fourmis à Villejuif',
      items: [
        { t: 'Les fuites', x: 'Réparez canalisations qui suintent et gouttières qui débordent : sans bois humide, pas de charpentière.' },
        { t: 'Les joints', x: 'Refaites joints de seuil, de plinthe et d’évier ; bouchez le pourtour des tuyaux.' },
        { t: 'Le balcon', x: 'Surveillez la terre des jardinières : une petite colonie peut s’y installer.' },
        { t: 'Le pied des murs', x: 'Gardez une bande dégagée : pas de paillage ni de bac contre la façade.' },
        { t: 'La cuisine', x: 'Pas de miettes ni de fruits mûrs à l’air libre la nuit ; poubelle fermée et sortie chaque soir.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Villejuif (94800) : une intervention rapide, soir et week-end compris',
      paras: [
        'Une cuisine professionnelle envahie avant un contrôle, une chambre d’enfant traversée par une file, des ailés qui sortent d’une cloison : ces **urgences** sont traitées en priorité, y compris le soir et le dimanche.',
        'Une photo par WhatsApp ou un appel au **07 68 07 72 19**, et nous vous rappelons avec un tarif et une heure de passage. L’**exterminateur** arrive de Saint-Maurice avec des gels adaptés aux quatre espèces décrites sur cette page.',
      ],
    },
    mairieNote: 'À Villejuif, une colonie installée dans les parties communes d’un immeuble relève du bailleur ou du syndic : c’est à eux qu’il faut écrire en premier. Sans réponse, et si la salubrité du bâtiment est en jeu, la mairie peut être alertée.',
  },
}

export default fiche
