// Cafards à Corbeil-Essonnes (91100) : page écrite pour la ville le 23/12/2026 (angle : suivre le sec et l’humide, deux espèces).
// Faits locaux : geo.api.gouv.fr, Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/corbeil-essonnes.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, RUTGERS_1322, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('91174', 'Corbeil-Essonnes')
const INSEE = { label: 'Insee, dossier complet, Corbeil-Essonnes (91174) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91174' }
const WIKI_VILLE = wiki('Corbeil-Essonnes', 'géographie, hydrographie, quartiers, transports, histoire de la meunerie')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un grain de farine d’un côté, une goutte d’eau de l’autre : une blatte n’en demande guère plus. Corbeil-Essonnes, ville de moulins posée au confluent de deux cours d’eau, donne une bonne méthode pour la chercher. Suivre le sec, suivre l’humide, et regarder où les deux se croisent. C’est là que notre traitement commence.',
  societe: {
    titre: 'Société de désinsectisation à Corbeil-Essonnes (91100) : deux villes, deux blattes, une seule enquête',
    paras: [
      'Corbeil au bord de la Seine, Essonnes dans la plaine de la rivière : les deux communes ont fusionné en **1951** et l’on distingue encore leurs caractères. Ensemble, elles comptent **54 471 habitants** (Insee). D’un secteur à l’autre, on passe d’une maison ancienne du centre à une tour des Tarterêts, d’un pavillon de Moulin-Galant à un appartement achevé il y a dix ans.',
      'Les cafards se partagent aussi en deux familles de situations. Dans le premier cas, un petit insecte brun clair tourne autour du four et des paquets entamés. Dans le second, une grande blatte sombre sort d’une cave, d’un siphon ou d’un pied de mur. Confondre les deux conduit à poser le bon produit au mauvais endroit. Notre **société de désinsectisation** identifie donc l’espèce avant de parler de méthode.',
      'Nos techniciens viennent de **Saint-Maurice** par la N7 ou l’A6, week-ends et soirées compris, sans majoration. Vous avez aperçu autre chose qu’une blatte ? Voyez nos pages [souris à Corbeil-Essonnes](/souris/corbeil-essonnes), [punaises de lit à Corbeil-Essonnes](/punaises-de-lit/corbeil-essonnes) et [acariens à Corbeil-Essonnes](/acariens/corbeil-essonnes).',
    ],
  },
  chiffres: [
    { valeur: '25,4 %', texte: 'des résidences principales construites avant 2021 datent de 2006 à 2020 : 5 493 logements. Une construction récente n’empêche pas une blatte d’entrer avec un appareil.', source: INSEE },
    { valeur: '2 954', texte: 'résidences principales ont été achevées avant 1946 (1 419 avant 1919, puis 1 535 jusqu’en 1945). Dans ces murs, l’état des évacuations se vérifie en premier.', source: INSEE },
    { valeur: '18 à 29 mm', texte: 'pour la blatte orientale, contre 13 à 16 mm pour la germanique. La taille suffit déjà à choisir entre la piste de la cave et celle de la cuisine.', source: WIKI_ORIENTALE },
    { valeur: '30 000', texte: 'descendants possibles, et même davantage, en un an pour une femelle germanique. Un paquet mal refermé nourrit vite plus d’une génération.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'De la Seine à Moulin-Galant : suivre l’eau et les miettes contre les cafards à Corbeil-Essonnes',
    intro: 'La commune se divise en **dix-neuf quartiers**, d’après Wikipédia, étagés entre 32 mètres au centre et 92 mètres sur le plateau. Nous en avons retenu cinq. Pour chacun, une piste humide et une piste sèche.',
    zones: [
      {
        nom: 'Le centre de Corbeil, au point le plus bas',
        texte: 'Le centre-ville se trouve à la hauteur du fleuve, face à la boucle de la Seine. Piste humide : la cave, le regard, le siphon que personne n’utilise. Piste sèche : la réserve d’un commerce, le placard au-dessus du four. Dans une maison ancienne, nous commençons par descendre, lampe en main, avant de vider la cuisine. Un mur frais n’est pas une preuve, mais il indique où poser le premier piège.',
        photo: photoVille('corbeil-essonnes', 'seine-466.jpg', 'La Seine à Corbeil-Essonnes, l’hôtel de ville et la tour des Grands Moulins sur la rive, des fleurs au premier plan', 'La **Seine devant l’hôtel de ville** et les Grands Moulins : au point bas de la commune, l’inspection démarre par la cave.', 'GFreihalter', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_Seine_466.jpg'),
      },
      {
        nom: 'Essonnes et l’île du moulin à poudre',
        texte: 'L’ancien moulin à poudre occupe une île de la rivière, et le vieux centre d’Essonnes en occupe une autre. Un logement proche de l’eau n’est pas infesté pour autant. Nous regardons plutôt les tuyaux qui traversent les murs, les coffrages refaits et les pièces fermées l’hiver. Côté cuisine, le tiroir à pain et le grille-pain parlent plus vite que la berge.',
        photo: photoVille('corbeil-essonnes', 'moulins-poudre.jpg', 'Façade de brique et de pierre des anciens moulins à poudre de Corbeil-Essonnes', 'Les **anciens moulins à poudre** : la rivière est belle, le passage de tuyau est plus instructif.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_Moulin_%C3%A0_Poudre.JPG'),
      },
      {
        nom: 'Robinson et La Nacelle, la rivière au bout de l’allée',
        texte: 'Autour du parc Robinson, l’Essonne se divise puis se rassemble. Dans une maison avec jardin, une blatte peut être confondue avec un insecte du dehors entré par la porte. Photographiez-la de dessus. Si l’espèce vit à l’intérieur, l’enquête quitte aussitôt la pelouse pour l’arrière du lave-vaisselle, la buanderie et l’éventuel sous-sol.',
        photo: photoVille('corbeil-essonnes', 'robinson.jpg', 'Une allée et des pelouses bordées d’arbres dans le parc Robinson à Corbeil-Essonnes', 'Le **parc Robinson** : tout ce qui rampe près de la rivière n’est pas un cafard, une photo tranche.', 'Poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_-_2015-07-18_-_IMG_0068.jpg'),
      },
      {
        nom: 'Les Tarterêts, au nord de la voie ferrée',
        texte: 'Ce quartier de grands immeubles a été construit après la Seconde Guerre mondiale. En immeuble, la piste humide suit la gaine d’une salle de bains à l’autre ; la piste sèche va du palier au local à déchets. Nous demandons au bailleur l’accès aux deux. Un appartement traité sans regarder la gaine risque de recevoir de nouvelles visites, et le traitement serait à reprendre.',
        photo: photoVille('corbeil-essonnes', 'tarterets.jpg', 'Les tours du quartier des Tarterêts à Corbeil-Essonnes', 'Les **tours des Tarterêts** : gaine et local à déchets se contrôlent en même temps que la cuisine.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_Les_Tarter%C3%AAts.JPG'),
      },
      {
        nom: 'Moulin-Galant, la gare et les pavillons',
        texte: 'Au sud-ouest, une petite gare du RER D et des rues de maisons, tout près de Villabé. Le garage y sert parfois d’annexe : croquettes, conserves, second réfrigérateur. C’est une cuisine sans surveillance. Nous y plaçons un piège au même titre que sous l’évier, puis nous vérifions l’arrivée d’eau de la machine à laver et le bas des portes.',
        photo: photoVille('corbeil-essonnes', 'gare-moulin-galant.jpg', 'Le bâtiment de la gare de Moulin-Galant à Corbeil-Essonnes', 'La **gare de Moulin-Galant** : dans les pavillons, le garage garni de réserves mérite son piège.', 'Poudou99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Moulin-Galant_-_20131111_134705.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Du four ou de la cave ? Reconnaître les cafards de Corbeil-Essonnes à leur milieu',
    intro: 'Oubliez un instant le dégoût et regardez trois choses : la taille, la couleur, l’endroit. À elles seules, elles permettent de trier une bonne partie des photos que l’on nous envoie.',
    items: [
      {
        nom: 'Côté cuisine : la blatte germanique',
        texte: 'Une silhouette fine de **13 à 16 mm**, couleur noisette, marquée de deux traits sombres à l’arrière de la tête. Elle recherche la tiédeur d’un moteur et la proximité d’un repas. Le bandeau du four, la charnière d’un placard et le socle d’une cafetière lui conviennent. Pour confirmer, comparez avec notre fiche [petit cafard marron clair](/blog/petit-cafard-marron-clair).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : celle du four, de la cafetière et des paquets entamés.' },
      },
      {
        nom: 'Côté cave : la blatte orientale',
        texte: 'Massive, luisante, presque noire, elle atteint **18 à 29 mm**. Elle avance sans se presser et ne vole pas. Les caves, les égouts et les canalisations forment son domaine. Lorsqu’elle surgit dans une cuisine de rez-de-chaussée, elle a pu suivre une évacuation. Un gel posé près de la gazinière manquerait alors sa cible.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : celle du siphon, du soupirail et du bas de l’escalier.' },
      },
      {
        nom: 'L’étui, différent selon l’espèce',
        texte: 'Chez la germanique, l’oothèque mesure **6 mm** environ, contient une trentaine d’œufs et reste fixée à la femelle presque jusqu’à l’éclosion. Chez l’orientale, l’étui renferme **12 à 18 œufs** et se trouve déposé à proximité de la nourriture. Où l’avez-vous ramassé ? La réponse nous aide autant que l’objet lui-même.',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** portée par une femelle germanique : notez toujours l’endroit de la découverte.' },
      },
      {
        nom: 'Les petits, difficiles à départager',
        texte: 'À la naissance, une jeune blatte germanique mesure **3 mm** et paraît presque noire. On la prend pour un charançon tombé d’un paquet de riz, alors que la blatte file très vite et cherche l’ombre. Secouez le paquet au-dessus d’une feuille blanche, photographiez, puis refermez-le dans un sac.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : sur une feuille blanche, leur course rapide les distingue d’un insecte des céréales.' },
      },
    ],
  },
  local: {
    titre: 'La miette, la goutte, la chaleur, la fente : les quatre appuis d’une colonie de cafards à Corbeil-Essonnes',
    paras: [
      '**La miette.** Pendant des siècles, la ville a moulu le grain de la Beauce, et le port fluvial traite encore des céréales. Ce passé ne remplit pas vos placards de blattes, rassurez-vous. Il rappelle seulement qu’une farine nourrit bien des bouches. Dans votre cuisine, l’équivalent du silo est un paquet ouvert, un tiroir de grille-pain, une gamelle. Fermez, videz, passez l’aspirateur sous le four : le gel sera d’autant mieux consommé que rien d’autre n’est servi.',
      '**La goutte.** L’Essonne se jette dans la Seine après un parcours final souterrain. Dans un logement, l’eau suit elle aussi des chemins cachés. Un raccord qui perle derrière une machine, un joint de douche noirci, une condensation sous l’évier peuvent suffire à une colonie. Passez une feuille d’essuie-tout le long du tuyau : si elle ressort humide, vous venez de trouver un travail pour le plombier et un indice pour nous.',
      '**La chaleur.** Une brique ancienne ou un mur récent, peu importe : l’insecte de cuisine s’intéresse au moteur. Le compresseur du réfrigérateur, la box, le transformateur d’une hotte restent tièdes jour et nuit. Sous **15 °C**, les jeunes de la blatte germanique ne deviennent plus adultes, d’après l’université Rutgers. Une cave froide freine donc cette espèce ; une cuisine habitée, jamais assez.',
      '**La fente.** Une blatte aplatie peut se glisser dans un espace très mince. Dans les **19 186 appartements** de la commune comme dans ses 5 253 maisons (Insee), nous cherchons ces minces espaces : dosseret décollé, plinthe qui bâille, manchon trop large. La miette et la goutte expliquent pourquoi l’insecte reste. La fente explique par où il est entré.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Corbeil-Essonnes (91100) : remonter la piste en quatre temps',
    etapes: [
      { t: 'Trier les indices', x: 'Une image, un endroit, une heure. Avec ces trois éléments, nous vous disons s’il s’agit d’une blatte et laquelle. Vous recevez un devis gratuit ; pour un **T1 ou un T2**, comptez **à partir de 120 € TTC** ([le détail des tarifs](/tarifs/cafards)).' },
      { t: 'Suivre les deux pistes', x: 'Le technicien explore le sec, puis l’humide : placards, moteurs, tiroirs, ensuite siphons, coffrages, cave. Il pose des pièges aux croisements et vous explique ce qu’il voit, sans vous noyer sous les termes savants.' },
      { t: 'Adapter le traitement à l’espèce', x: 'Pour la germanique, du **gel appât** près des refuges et de la **vapeur sèche** dans les recoins gras. Pour l’orientale, une action concentrée au bas du bâtiment. Si l’infestation l’exige, un technicien **Certibiocide** pulvérise un insecticide professionnel de manière ciblée, locaux évacués.' },
      { t: 'Assécher et refermer', x: 'Une fois l’activité retombée grâce au traitement, on s’occupe des causes : joint à changer, manchon à colmater, réserve à déplacer. Le contrôle suit ce que le devis prévoit. Vous conservez une attestation et bénéficiez d’**un an de garantie**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Corbeil-Essonnes (91100) : cinq situations types, côté sec et côté humide',
    cas: [
      { t: 'Situation type, côté sec : le tiroir du grille-pain', x: 'Imaginons un couple qui nettoie tout, sauf ce petit tiroir. De jeunes blattes y vivent, à dix centimètres du plan de travail. L’appareil serait isolé, les miettes retirées, du gel placé derrière la crédence. Trois minutes de ménage par semaine suffiraient ensuite à garder l’endroit propre, sans produit supplémentaire.' },
      { t: 'Situation type, côté humide : le siphon de la chambre d’amis', x: 'Un lavabo ne sert jamais, son siphon s’est vidé. Une grande blatte noire apparaît dans la pièce. Faire couler l’eau rétablirait le bouchon hydraulique. Nous vérifierions ensuite l’évacuation, le pied de colonne et la cave avant d’envisager un produit.' },
      { t: 'Situation type, les deux à la fois : l’arrière-boutique', x: 'Un commerce du centre range ses emballages à côté d’une évacuation au sol. Carton, eau, nourriture : tout est réuni sur un mètre carré. L’ordre de travail serait clair : vider, sécher, traiter, puis installer une étagère qui laisse le mur visible.' },
      { t: 'Situation type, appartement récent : le meuble livré', x: 'Imaginons une cuisine neuve et des insectes brun clair sous un buffet acheté d’occasion. Le bâtiment n’y serait pour rien. Le traitement viserait le meuble et ses abords, tandis que deux pièges dans la salle de bains confirmeraient que la colonie n’a pas voyagé.' },
      { t: 'Situation type, à quai : la péniche habitée', x: 'Un coin repas étroit, une cale humide, des tuyaux partout. Nous suivrions l’eau depuis le réservoir jusqu’à l’évier, puis la chaleur jusqu’au réfrigérateur. L’appât serait posé en quantité minime, sur un plan remis à l’occupant, et l’aération préparée avant toute autre méthode.' },
    ],
  },
  quiPaie: {
    titre: 'Fuite, vétusté, manque d’entretien : à qui revient le traitement des cafards à Corbeil-Essonnes ?',
    paras: [
      'La cause compte autant que l’insecte. Un logement en location doit être **exempt de toute infestation d’espèces nuisibles et parasites** : l’article 6 de la loi du 6 juillet 1989 en fait une obligation du bailleur. À Corbeil-Essonnes, cela concerne **13 453** ménages locataires, soit 60,7 % (Insee). Décrivez la situation dans un courrier daté, en mentionnant aussi une fuite ou un mur humide si vous en constatez.',
      'Le locataire, de son côté, entretient les lieux et signale vite les désordres. Si l’infestation provient d’un usage du logement, le bailleur peut discuter la prise en charge. Notre rapport décrit alors les indices relevés, sans désigner de responsable : cette appréciation n’est pas notre rôle. En cas de désaccord, l’**ADIL** vous explique le droit et un **conciliateur de justice** peut aider à trouver une solution amiable.',
      'Dans une copropriété, la cave, le local à déchets et la gaine relèvent du **syndic**. Une action menée dans ces parties communes figure parmi les **charges récupérables**, selon service-public.fr. Les **8 315** ménages propriétaires de la commune décident, eux, pour leurs propres pièces. Si vous partagez un mur ou une descente d’eau, un accord de voisinage reste la solution la plus rapide. Notre article [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) fait le point.',
    ],
  },
  faq: [
    { q: 'Les cafards de Corbeil-Essonnes viennent-ils de la Seine ou de l’Essonne ?', a: 'Rien ne le démontre. La blatte germanique vit dans les bâtiments, et la blatte orientale se rattache aux caves et aux canalisations. Une rivière proche peut accompagner des murs humides, pas envoyer une colonie de cuisine. Cherchez d’abord une fuite, un siphon vide ou un appareil récemment apporté.' },
    { q: 'J’habite près des Grands Moulins : la farine attire-t-elle les blattes dans le quartier ?', a: 'Une blatte peut se nourrir de farine, mais nous n’avons aucun élément reliant ce site à votre cuisine. La nourriture qui compte est celle qu’elle atteint sans traverser une rue : placard, tiroir, gamelle. Transvasez les paquets entamés dans des boîtes fermées et placez un piège à côté.' },
    { q: 'Quel budget prévoir pour éliminer des cafards à Corbeil-Essonnes ?', a: 'Pour un T1 ou un T2, le traitement est proposé **dès 120 € TTC**. Une maison avec cave, un commerce ou une péniche font l’objet d’un devis gratuit, car le temps d’inspection varie. Photographiez la pièce entière, pas seulement l’insecte. Vous saurez à quoi vous attendre avant notre venue ([tarifs](/tarifs/cafards)).' },
    { q: 'Une crue peut-elle faire remonter des cafards dans une cave ?', a: 'Nous restons prudents : aucune donnée locale ne permet de le chiffrer. Une cave mouillée peut en revanche pousser des insectes déjà présents à changer de place, et l’humidité qui dure leur convient. Une fois l’eau partie et l’électricité contrôlée, asséchez, jetez les cartons et surveillez avec des pièges.' },
    { q: 'Mon appartement a moins de quinze ans : pourquoi ai-je des cafards ?', a: 'Parce que l’insecte entre avec un objet ou par un passage technique, quel que soit l’âge des murs. Dans un logement récent, nous examinons d’abord les appareils encastrés, les réservations sous l’évier et la gaine. Demandez aussi au syndic si un autre lot a signalé la même chose.' },
    { q: 'Dans une vieille maison du centre, faut-il traiter la cave en même temps que la cuisine ?', a: 'Pas systématiquement. Le traitement dépend de l’espèce capturée. Si les pièges de la cave restent vides et que l’insecte est brun clair, la cuisine suffit. S’il s’agit d’une grande blatte sombre, la cave devient la pièce principale. Nous posons les deux séries de pièges pour ne pas décider à l’aveugle.' },
    { q: 'Aux Tarterêts, mon bailleur doit-il traiter tout le bâtiment ?', a: 'Il doit un logement exempt de nuisibles, mais l’étendue du traitement se décide après contrôle. Signalez les pièces touchées par écrit et demandez que la gaine soit vérifiée. Si d’autres étages capturent des insectes, un traitement coordonné devient logique. Un seul relevé clair vaut mieux qu’une pétition sans date.' },
    { q: 'Comment distinguer une blatte d’un insecte de la farine ?', a: 'Par la vitesse et la forme. Un charançon est petit, trapu, avec une sorte de trompe, et marche lentement. La jeune blatte est plate, possède de longues antennes et se sauve dès que la lumière s’allume. Gardez l’insecte dans un pot transparent et envoyez-nous une image prise de près.' },
    { q: 'Puis-je conserver les aliments trouvés près des cafards ?', a: 'Jetez ce qui était ouvert, rongé ou souillé. Une conserve ou un bocal bien fermé se garde après lavage de l’extérieur. Rangez le reste dans des boîtes à joint. Ne pulvérisez jamais d’insecticide dans un placard à provisions : c’est votre nourriture qui le recevrait en premier.' },
    { q: 'Mon évier sent mauvais et je vois des blattes : y a-t-il un lien ?', a: 'C’est possible, si le siphon est vide, fendu ou mal raccordé. L’odeur signale un passage d’air, donc parfois un passage d’insecte. Faites couler l’eau, regardez dessous avec une lampe et notez toute goutte. Nos conseils sur les [cafards de salle de bain et de canalisation](/blog/cafards-salle-de-bain-canalisations) détaillent cette vérification.' },
    { q: 'Le bicarbonate ou l’acide borique règlent-ils le problème ?', a: 'Non pour le bicarbonate, qui ne vient pas à bout d’une colonie. L’acide borique est une substance à manier avec de grandes précautions, à éviter en présence d’enfants ou d’animaux. Nous comparons ces recettes dans [remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate). Un gel professionnel bien placé reste plus fiable.' },
    { q: 'Combien de semaines dure l’élimination d’une colonie ?', a: 'Une baisse nette demande sept jours ou plus avec un appât. Ensuite, il faut compter avec les étuis déjà formés, dont l’incubation dure environ un mois. Nous préférons donc parler en semaines qu’en jours. Tant que les pièges prennent encore des jeunes, on poursuit la surveillance.' },
    { q: 'Est-il possible de traiter une péniche habitée à Corbeil-Essonnes ?', a: 'Oui, à condition que l’accès depuis le quai soit praticable et que la ventilation fonctionne. Indiquez-nous le nombre de cabines, l’emplacement du réfrigérateur et l’accès aux fonds. Nous intervenons sur les bateaux qui servent de logement, avec une préférence pour l’appât en petites quantités.' },
    { q: 'Je tiens une boulangerie : comment protéger le fournil ?', a: 'Séparez les trois ingrédients qui plaisent aux blattes : nourriture, eau, chaleur. Sacs surélevés, sol sec en fin de service, dessous des machines aspiré. Le règlement (CE) 852/2004 vous impose des procédures contre les nuisibles. Nous installons des points de contrôle numérotés et notons chaque relevé dans un registre.' },
    { q: 'Mon enfant est asthmatique : faut-il s’inquiéter d’une présence de cafards ?', a: 'Oui, il faut en parler à son médecin, car les allergènes de ces insectes peuvent aggraver un asthme. Évitez les aérosols, essuyez les surfaces avec un chiffon humide et ouvrez les fenêtres. Prévenez-nous dès l’appel afin que nous choisissions une méthode adaptée à la chambre et aux horaires de la famille.' },
    { q: 'Dois-je vider mes placards avant votre visite ?', a: 'Non, sauf ceux du bas et le dessous de l’évier. Si vous déplacez tout la veille, les insectes changent de cachette et les traces disparaissent. Laissez même quelques miettes suspectes en place : elles nous renseignent. Le grand rangement viendra après, avec une liste courte et précise, valable pendant tout le traitement.' },
    { q: 'Que faire si une blatte noire sort de la bouche d’évacuation du garage ?', a: 'Remettez la grille, versez de l’eau pour remplir le siphon et photographiez l’insecte. Vérifiez si la bouche communique avec la cave ou un regard. En maison, l’entretien de cette canalisation vous revient. Nous contrôlons le tour de la grille et recherchons une seconde sortie avant de refermer.' },
    { q: 'Pouvez-vous venir en urgence pour un commerce qui ouvre demain matin ?', a: 'Oui, si un créneau est disponible : téléphonez au **07 68 07 72 19** en donnant l’heure d’ouverture. En **urgence**, nous isolons les denrées, plaçons l’appât et indiquons les zones à garder sèches. Un traitement ne donne pas de résultat complet en une nuit, et nous vous le dirons sans détour.' },
    { q: 'Quelles villes proches de Corbeil-Essonnes desservez-vous ?', a: 'Au nord-ouest, notre page [cafards à Évry-Courcouronnes](/cafards/evry-courcouronnes) prend la suite. Pour Villabé, Étiolles, Saint-Germain-lès-Corbeil, Saint-Pierre-du-Perray ou Le Coudray-Montceaux, passez par [cafards dans l’Essonne](/cafards/essonne). Précisez la commune et l’étage dès le premier message, le trajet sera mieux préparé.' },
    { q: 'Quels documents me remettez-vous à la fin ?', a: 'Une attestation qui nomme les produits, les pièces et la date, ainsi que les conditions de la garantie. Un commerce reçoit en plus son relevé de pièges. Classez le tout avec les photos du début : si une question se pose dans six mois, vous aurez un avant et un après.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_VILLE,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Corbeil-Essonnes (91100) : sept repères, du placard à la cave',
      points: [
        '**Petite et brun clair** : suivez la cuisine, les moteurs, les miettes.',
        '**Grande et noire** : descendez à la cave, regardez siphons et canalisations.',
        '**Eau** : une fuite réparée retire un appui à la colonie.',
        '**Nourriture** : paquets entamés en boîte, gamelle rangée la nuit.',
        '**Tarif** : dès 120 € TTC pour un T1 ou un T2, sinon devis gratuit ([grille](/tarifs/cafards)).',
        '**Récent ou ancien** : aucun bâtiment n’est dispensé de contrôle.',
        '**Protection** : attestation remise, garantie d’une année.',
      ],
    },
    barometre: 'Âge des immeubles, nombre de maisons, part de locataires : voilà ce que mesure l’Insee à Corbeil-Essonnes. Le nombre de foyers touchés par les blattes, lui, n’est publié nulle part à notre connaissance. Les rappels historiques viennent de Wikipédia ; les caractéristiques des deux espèces, des références citées en fin de page.',
    interventionNote: 'Regardez nos photos de terrain avec deux questions en tête : où est l’eau, où est la nourriture ? Vous comprendrez vite pourquoi un même traitement se pose tantôt au fond d’un tiroir, tantôt au pied d’une canalisation. Le déroulement complet est expliqué sur la page [désinsectisation cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Un traitement pour le sec, un autre pour l’humide : nos méthodes contre les cafards à Corbeil-Essonnes',
      intro: 'L’endroit commande la technique. Un gel n’a pas sa place dans une flaque, et la vapeur n’atteint pas le fond d’une gaine.',
      items: [
        { t: 'Au sec : l’appât en gel', x: 'Charnière, dessous de tiroir, arrière de moteur : quelques gouttes suffisent quand elles sont proches du refuge. Les blattes s’en nourrissent, la colonie décline. Selon l’université de Californie, cette voie dépasse les pulvérisations en efficacité. Nous retirons d’abord les miettes concurrentes.' },
        { t: 'Dans les graisses : la vapeur sèche', x: 'Autour d’une plaque ou d’un four, elle décolle les dépôts et agit sur les insectes touchés, étuis compris. La surface sèche vite et l’on peut ensuite placer l’appât à côté. Elle ne sert pas de barrière durable.' },
        { t: 'Au bas du bâtiment : l’action ciblée', x: 'Cave, vide technique, pied de descente : lorsque la blatte orientale est installée, un technicien **Certibiocide** peut traiter les fentes avec un insecticide professionnel. L’accès est fermé, l’aération prévue, les denrées stockées ailleurs.' },
        { t: 'Près de l’eau : la réparation', x: 'Changer un joint, remplir un siphon, remettre une grille. Rien de spectaculaire, mais sans cela un traitement réussi peut n’être qu’un répit. Nous signalons ce qui relève du plombier, du bailleur ou de vous.' },
        { t: 'Partout : la mesure', x: 'Un piège au sec, un piège près de l’eau, et l’on compare. Le plus rempli désigne la piste principale. Cette méthode évite de couvrir de produit un logement où un seul mètre carré pose problème.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous confier l’enquête : six points forts de notre société de désinsectisation à Corbeil-Essonnes',
      items: [
        { t: 'L’espèce d’abord', x: 'Nous nommons l’insecte avant de sortir un produit. Une erreur à ce stade coûte des semaines.' },
        { t: 'Des explications visibles', x: 'Vous voyez les traces, la fuite ou la fente avec nous, lampe en main. Le devis devient facile à comprendre.' },
        { t: 'Un œil sur l’humidité', x: 'Nous ne remplaçons pas un plombier, mais nous savons vous dire quel raccord lui montrer.' },
        { t: 'De la mesure dans le traitement', x: 'Moins de surface traitée, mieux choisie. Le Certibiocide de nos techniciens garantit une formation à cet usage.' },
        { t: 'Une présence toute la semaine', x: 'Dimanche matin ou mardi soir, la grille de prix ne bouge pas.' },
        { t: 'Une parole honnête', x: 'Si la situation ne nécessite qu’un joint neuf et deux pièges, nous vous le dirons.' },
      ],
    },
    attente: {
      titre: 'Avant le passage du technicien à Corbeil-Essonnes : assécher, ranger, observer',
      faire: [
        'Essuyer l’**évier et la douche** avant la nuit.',
        'Enfermer la **farine, le riz et les céréales** dans des boîtes.',
        'Faire couler l’eau dans les **siphons peu utilisés**.',
        'Vider le **bac à miettes** du grille-pain.',
        'Relever où se trouvent les **taches d’humidité**.',
      ],
      eviter: [
        'Verser de la **javel dans toutes les évacuations**.',
        'Poser du gel sur une **surface mouillée ou grasse**.',
        'Boucher une **grille d’aération** avec du ruban.',
        'Garder des **cartons au contact du mur** de la cave.',
        'Mélanger **plusieurs insecticides** du commerce.',
      ],
      note: 'Pour comprendre combien de générations peuvent se suivre en une saison, lisez [le cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    },
    tarifsIntro: 'La surface compte, la cave aussi. À Corbeil-Essonnes, **6 678** résidences principales ont trois pièces, le format le plus répandu, et 3 505 en ont cinq ou davantage. Nous chiffrons donc sur photos : nombre de points d’eau, accès au sous-sol, présence d’un commerce. Le devis est gratuit et vous gardez le temps de réfléchir.',
    garantie: {
      titre: 'La garantie d’un an contre les cafards : un second regard si la piste se rouvre',
      paras: [
        'Pendant les douze mois qui suivent, un signalement avec photo suffit pour rouvrir l’enquête. Nous vérifions si l’insecte appartient à la même espèce et s’il sort du même endroit. Lorsque la colonie traitée est encore en cause, la **garantie** couvre la reprise du traitement dans les pièces concernées.',
        'Une fuite réapparue ou un appareil infesté apporté par un proche changent la donne ; nous vous l’expliquerons sur place, preuves à l’appui. Conservez l’attestation près du compteur d’eau, par exemple : vous y retrouverez le traitement appliqué, les points sensibles notés le jour de la visite et la date du dernier relevé.',
      ],
    },
    pros: {
      titre: 'Fournils, cuisines, hôtels, Ehpad : tenir les cafards à distance dans les établissements de Corbeil-Essonnes',
      intro: 'Stocker du sec, laver à grande eau, chauffer longtemps : le quotidien d’un professionnel réunit tout ce qu’une blatte recherche. Le règlement (CE) 852/2004 exige des procédures de lutte dans l’alimentaire ; nous les rendons praticables.',
      items: [
        { t: 'Boulangeries et épiceries', x: 'Palettes décollées du mur, sacs datés, sol brossé à sec avant lavage. Les pièges sont placés à la frontière entre réserve et point d’eau.' },
        { t: 'Restaurants du centre', x: 'Plonge et cuisson partagent parfois quelques mètres. Nous intervenons après le nettoyage, sur surfaces sèches, et préparons les preuves pour un contrôle d’hygiène.' },
        { t: 'Hôtels', x: 'La commune en compte **2**, avec 127 chambres (Insee). Le contrôle porte sur l’office, la lingerie et les salles d’eau situées de part et d’autre de la chambre signalée.' },
        { t: 'Ehpad, foyers et bureaux', x: 'Tisanerie, chariot de repas, fontaine à eau : ces points mobiles comptent autant que la cuisine centrale. La méthode est choisie avec la direction selon les personnes présentes.' },
      ],
    },
    prevention: {
      titre: 'Cinq gestes secs contre les cafards, à adopter dans une maison ou un appartement de Corbeil-Essonnes',
      items: [
        { t: 'Passer la main sous l’évier', x: 'Une fois par mois, touchez le fond du meuble. Humide ? Cherchez le raccord fautif avant de remettre les produits.' },
        { t: 'Donner un couvercle à chaque aliment', x: 'Bocal, boîte, pince solide. Le paquet roulé avec un élastique ne protège pas grand-chose.' },
        { t: 'Décoller les réserves du mur', x: 'Dix centimètres d’espace permettent de voir une trace, de passer un balai et de laisser l’air circuler.' },
        { t: 'Regarder derrière le tiède', x: 'Deux fois par an, tirez le réfrigérateur si vous le pouvez, aspirez la grille et jetez un œil au bac d’eau.' },
        { t: 'Faire vivre les siphons', x: 'Un filet d’eau dans la douche d’amis, le lavabo du garage et la bouche au sol reforme le bouchon d’eau et limite les remontées d’air et d’insectes.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Corbeil-Essonnes (91100) : couper l’eau, protéger la nourriture, appeler',
      paras: [
        'Des insectes en plein jour sur le plan de travail, un repas de famille prévu, une cuisine professionnelle à l’arrêt : dites « **urgence** » dès le début de l’appel. Au **07 68 07 72 19**, nous vous demanderons d’abord ce qui est mouillé et ce qui se mange, parce que ces deux points se corrigent tout de suite.',
        'Fermez l’arrivée d’un appareil qui fuit, essuyez, mettez les aliments à l’abri et ne pulvérisez rien. Notre **exterminateur** se rend sur place au premier créneau libre, avec le nécessaire pour les deux espèces. Il traite la zone active et vous laisse une liste de gestes classés par ordre d’importance.',
      ],
    },
    mairieNote: 'Une blatte dans une cuisine privée ne relève pas des services municipaux de Corbeil-Essonnes. Le **bailleur** répond du logement qu’il loue, le **syndic** des caves et gaines collectives. En revanche, si un logement présente une humidité grave, des évacuations hors d’usage et que rien ne bouge malgré vos écrits, demandez à la mairie comment signaler un habitat dégradé.',
  },
}

export default fiche
