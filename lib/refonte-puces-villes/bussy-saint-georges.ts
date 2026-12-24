// Puces à Bussy-Saint-Georges, refonte du 24/12/2026. Angle : le logement récent (« c’est neuf et propre, comment est-ce possible ? »).
// Faits sur la ville : geo.api.gouv.fr (77058 : 27 498 habitants, 15,28 km²), Insee RP 2023 (logements depuis 1968, types, pièces, périodes
// d’achèvement, statut, ancienneté d’emménagement, vacance, hôtels) et article Wikipédia (ville nouvelle, occupation des sols en 2018, vieux village,
// tour, ferme de Roquemont, lavoir de la rue du Moulin, golf, lacs du Génitoy, parcs d’activités, brocantes de juin et de septembre).
// Limitrophes citées par l’article : Bussy-Saint-Martin, Collégien, Ferrières (aucune n’a de page puces) ; Champs-sur-Marne et Chelles
// sont citées comme non limitrophes. Écartés : entreprises nommées, établissements scolaires, lieux de culte (hors photo), parkings et caves supposés.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('77058', 'Bussy-Saint-Georges')
const WIKI_VILLE = wiki('Bussy-Saint-Georges', 'ville nouvelle, occupation des sols, vieux village, lavoir, golf, lacs du Génitoy, parcs d’activités, brocantes')
const INSEE_BUSSY = { label: 'Insee, dossier complet, Bussy-Saint-Georges (77058) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77058' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: '« C’est neuf, c’est propre, comment est-ce possible ? » À Bussy-Saint-Georges, où neuf résidences principales sur dix datent d’après 1990, la question vient avant toutes les autres. La réponse tient en une phrase : une puce ne regarde ni l’année du permis de construire ni l’état du ménage, elle cherche un animal, un sol tranquille et un peu de tiédeur. Voici comment elle entre dans un logement récent, et comment nous l’en faisons sortir.',
  societe: {
    titre: 'Société de désinsectisation à Bussy-Saint-Georges (77600) : des puces dans du neuf, sans honte ni mystère',
    paras: [
      'On éprouve une gêne particulière à parler de puces dans un appartement aux murs blancs. On relave, on soupçonne un moustique, on n’en dit rien aux voisins. Ce silence fait perdre des jours utiles. La saleté n’est pas en cause : l’adulte se nourrit de sang, pas de miettes, et il arrive sur un pelage, dans un panier ou au fond d’un tapis acheté d’occasion. Un carrelage lustré le matin même ne l’en empêche pas.',
      'La ville se prête à ce malentendu, parce qu’elle est jeune. L’Insee y recensait **210 logements en 1968** ; il en compte **12 394 en 2023**, pour **27 498 habitants**. Notre **société de désinsectisation** y travaille donc surtout dans des pièces aux murs droits, aux plinthes ajustées et aux sols continus. Pour le technicien, c’est un avantage réel : les cachettes sont moins variées que dans une vieille maison, et elles se trouvent presque toutes là où l’on pose du textile.',
      'Nous partons de **Saint-Maurice** avec des intervenants titulaires du **Certibiocide**, tous les jours de la semaine, soirées comprises. Un doute sur l’insecte ? Des marques sur le haut du corps au réveil orientent plutôt vers les [punaises de lit à Bussy-Saint-Georges](/punaises-de-lit/bussy-saint-georges). Un nez qui coule dans la chambre, sans bouton, conduit vers les [acariens à Bussy-Saint-Georges](/acariens/bussy-saint-georges). Les puces, elles, visent d’abord les chevilles.',
    ],
  },
  chiffres: [
    { valeur: '90,4 %', texte: 'des résidences principales de Bussy ont été achevées entre 1991 et 2020 (Insee, 2023). Ce pourcentage donne l’âge des murs ; il ne mesure aucune infestation et ne protège de rien.', source: INSEE_BUSSY },
    { valeur: '4 746 ménages', texte: 'habitaient leur logement buxangeorgien depuis moins de cinq ans en 2023 (Insee), soit 41,3 %. Récent pour eux ne veut pas dire inoccupé avant eux.', source: INSEE_BUSSY },
    { valeur: '95 %', texte: 'environ des puces d’un foyer infesté se trouvent dans l’habitat, en œufs, larves et cocons. L’animal n’en porte que 5 %.', source: WIKI_FELIS },
    { valeur: '33 cm', texte: 'de long pour 18 cm de haut : c’est le saut d’une puce. Un sol lisse et brillant ne la freine pas entre un tapis et une chaussette.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Bussy-Saint-Georges : par où entrent-elles, de la résidence récente au vieux village ?',
    intro: 'Un logement neuf n’a pas de passé, mais il a des voisins, un palier, un jardin et des habitants qui circulent. Dans chacun de ces cinq décors, l’insecte profite d’une porte d’entrée différente.',
    zones: [
      {
        nom: 'Les résidences du centre : la puce prend l’ascenseur avec le chien',
        texte: 'Autour de la gare du RER A, l’habitat est fait de résidences avec balcons et commerces. L’Insee compte 9 006 appartements dans la commune, près de trois logements sur quatre. À l’étage, une puce ne grimpe pas la façade : elle monte sur un chien rentré de promenade, sur un chat en visite, ou dans un meuble de seconde main. Nous commençons donc par retracer ce qui a franchi la porte depuis un mois ou deux.',
        photo: photoVille('bussy-saint-georges', 'promenade-oiseraie.jpg', 'Promenade dallée entre une rangée d’arbres et une résidence blanche à balcons, à Bussy-Saint-Georges', 'La **promenade de l’Oiseraie**, entre arbres et balcons : du dehors au tapis du salon, le trajet se fait dans le pelage du chien.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Oiseraie_-_Bussy-Saint-Georges_(FR77)_-_2025-08-01_-_1.jpg'),
      },
      {
        nom: 'Les maisons de ville : un jardin, une haie, un chat inconnu',
        texte: 'Bussy possède 3 280 maisons, et certaines se suivent le long d’allées bordées de haies. Le chat du quartier s’y promène sans tenir compte des clôtures. S’il fait sa sieste sur votre salon de jardin, des œufs peuvent tomber dans les coussins, que vous rentrez le soir. Votre intérieur est impeccable et vous n’avez pas d’animal ? La piste reste ouverte. Regardez du côté de la baie vitrée et de ce que l’on range derrière.',
        photo: photoVille('bussy-saint-georges', 'allee-ifs.jpg', 'Allée goudronnée entre des haies taillées et des maisons beiges à bandeau de brique, à Bussy-Saint-Georges', 'L’**allée des Ifs** : au pied des haies, l’ombre plaît aux chats de passage, et leurs siestes laissent parfois un souvenir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Ifs_-_Bussy-Saint-Georges_(FR77)_-_2025-07-31_-_1.jpg'),
      },
      {
        nom: 'Avenue du Golf et mail planté : la sortie quotidienne',
        texte: 'Pelouses, marronniers, trottoirs larges : la ville nouvelle a été dessinée avec de la verdure, et les chiens en profitent. Ce n’est pas l’herbe rase au soleil qu’il faut redouter, elle dessèche les jeunes puces. Les coins frais, à l’ombre et couverts de feuilles, leur conviennent mieux. Un chien protégé selon les conseils du vétérinaire et brossé avant de regagner le canapé, voilà ce qui compte davantage que l’itinéraire.',
        photo: photoVille('bussy-saint-georges', 'mail-promeneur.jpg', 'Allée pavée couverte de quelques feuilles mortes, sous une double rangée de marronniers et entre deux pelouses, à Bussy-Saint-Georges', 'Le **mail du Promeneur** et ses feuilles tombées à l’ombre des marronniers : la brosse se passe au retour, sur le palier plutôt que sur le tapis.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mail_Promeneur_-_Bussy-Saint-Georges_(FR77)_-_2025-07-31_-_3.jpg'),
      },
      {
        nom: 'Le vieux village : l’exception ancienne d’une ville récente',
        texte: 'Église, tour, ferme de Roquemont, lavoir de la rue du Moulin : ici, la commune a gardé son noyau d’avant 1985. L’Insee ne relève que **105 résidences principales antérieures à 1919**, à peine 1 % du total. Dans ces murs-là, l’inspection s’allonge un peu : fentes de plancher, seuils usés, réduits où l’on n’entre guère. Si vous y vivez, ne calquez pas votre préparation sur celle d’un cousin logé dans une résidence de 2010.',
        photo: photoVille('bussy-saint-georges', 'lavoir-exterieur.jpg', 'Le lavoir de Bussy-Saint-Georges, petit bâtiment bas à l’enduit usé, avec une porte en arc et une fenêtre grillagée', 'Le **lavoir de la rue du Moulin** : dans la partie ancienne de Bussy, les murs ont de l’âge, et les sols des maisons demandent un examen plus lent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_-_Bussy-Saint-Georges_%28FR77%29_-_2025-08-01_-_1.jpg'),
      },
      {
        nom: 'Lacs, étangs et forêt : le dehors commence tôt',
        texte: 'La forêt couvrait 28,9 % du territoire en 2018, et les terres arables 25,6 % (Wikipédia). Le bâti récent touche donc une nature bien vivante. Hérissons, renards ou rongeurs peuvent porter des puces, rappelle le NPIC. Ils n’entrent pas dans votre séjour pour autant : le relais se fait par un chien curieux ou par un nid installé sous une terrasse. Des crottes de souris dans le garage ? Lisez aussi [souris à Bussy-Saint-Georges](/souris/bussy-saint-georges).',
        photo: photoVille('bussy-saint-georges', 'notre-dame-du-val-etang.jpg', 'Un plan d’eau bordé de roseaux à Bussy-Saint-Georges, avec la flèche de l’église Notre-Dame-du-Val sur l’autre rive', 'Un **étang bordé de roseaux** face à l’église Notre-Dame-du-Val : un chien qui fouille les herbes hautes mérite un coup de peigne au retour.', 'Romain D C', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Bussy-Saint-Georges_%C3%A9glise_Notre-Dame_du_Val_%281%29.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À quoi ressemblent les puces dans un appartement récent de Bussy-Saint-Georges ?',
    intro: 'Un sol clair et uni a un mérite : on y voit mieux ce qui n’a rien à y faire. Prenez une lampe, mettez-vous à genoux, et comparez avec ces quatre images avant de conclure à une poussière.',
    items: [
      {
        nom: 'Sur le carrelage clair : l’adulte',
        texte: 'Un point brun foncé, de 1 à 3 mm, plus haut que large, qui disparaît d’un bond quand le doigt approche. Vu de profil, il paraît pincé entre deux plaques. Une puce trouvée sur un chat ou un chien est, plus de neuf fois sur dix, une **puce du chat**, même quand le chien est le seul animal du foyer. Sur un sol lisse, un morceau de ruban adhésif la cueille plus sûrement que la pulpe des doigts.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** adulte : sur un sol clair de Bussy, ce grain brun se remarque, à condition de regarder avant qu’il ne saute.' },
      },
      {
        nom: 'Sous le tapis du salon : la larve',
        texte: 'Voilà celle que le logement propre cache le mieux. Blanchâtre, fine comme un fil, dépourvue de pattes, elle fuit la lumière et reste au plus bas du textile. Le tapis épais posé sur un beau parquet stratifié lui offre un refuge au milieu d’une pièce qui n’en a pas d’autre. Retournez-le entièrement, puis examinez le sol en dessous, le long du bord qui longe le mur.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans une pièce moderne au sol lisse, c’est sous le tapis qu’on a le plus de chances de la croiser.' },
      },
      {
        nom: 'Au joint de la plinthe : le cocon',
        texte: 'De la taille d’un grain de riz très court, collant, vite habillé de poussière et de fibres : un cocon posé contre une plinthe neuve passe pour un reste de chantier. Il protège l’insecte presque prêt, qui attend une présence pour sortir. Même les finitions soignées laissent un mince retrait au ras du sol, derrière un meuble haut ou au fond d’un placard à portes coulissantes. C’est là que l’on passe la lampe.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** alignés contre une plinthe : dans du récent, on les prend facilement pour de la poussière de travaux.' },
      },
      {
        nom: 'Sur les chevilles : les piqûres',
        texte: 'De petits boutons rouges et rapprochés, au-dessus de la chaussette, apparus après une soirée pieds nus sur le tapis. Ils mettent sur la voie, rien de plus : un moustique de balcon peut donner un tableau voisin. Notre article [piqûre de punaise, de puce ou de moustique](/blog/piqures-punaise-puce-ou-moustique-difference) compare les trois. Si la peau gonfle ou s’infecte, voyez un médecin ou un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : regroupées en bas de jambe, elles donnent la piste, que la capture d’un insecte confirme.' },
      },
    ],
  },
  local: {
    titre: '« Mais c’est neuf ! » : les cinq idées reçues sur les puces à Bussy-Saint-Georges',
    paras: [
      '**Première idée : « personne n’a vécu ici avant nous ».** À vérifier. Avec 32,0 % de résidences principales achevées entre 2006 et 2020 et 58,4 % entre 1991 et 2005, un logement d’allure récente a pu connaître plusieurs familles et plusieurs animaux. Même sorti de terre la même année que votre bail, il a vu entrer vos cartons, vos tapis et, le cas échéant, votre propre chat. Demandez au vendeur ou au bailleur si un animal a occupé les lieux. **Deuxième idée : « nous faisons le ménage tous les jours ».** C’est utile, mais cela ne remplace pas un traitement. L’aspirateur enlève autour de 90 % des œufs d’une moquette, mais seulement 15 à 27 % des larves. Les cocons, eux, tiennent aux fibres.',
      '**Troisième idée : « il n’y a pas de vieux parquet, donc pas de cachette ».** Les puces n’exigent pas de lames disjointes. Elles se contentent d’un panier, d’un canapé d’angle qu’on ne déplace jamais, du tapis d’éveil, du sac de sport posé au même endroit, d’une descente de lit. Faites l’inventaire des textiles qui touchent le sol : dans un trois-pièces moderne, la liste tient sur une demi-page, et le foyer figure presque à coup sûr dedans. Un logement récent a donc une vraie qualité : on peut vérifier vite et complètement, si l’on accepte de bouger les meubles.',
      '**Quatrième idée : « notre chat ne sort pas ».** Il ne sort pas, mais vous, si. Un visiteur accompagné de son chien, un séjour chez des amis, une caisse de transport prêtée, un fauteuil rapporté d’une brocante (la commune en organise en juin et en septembre) peuvent suffire. Une seule femelle fécondée lance l’affaire, avec environ 25 œufs par jour. Ces œufs glissent du pelage et se répartissent partout où le chat a dormi. Trois semaines plus tard, le chat d’intérieur a des puces et chacun jure que c’est impossible.',
      '**Cinquième idée : « l’hiver va régler le problème ».** Dans une maison chauffée, il ne remplace aucun traitement. La durée du cycle varie de 12 à 174 jours selon la température et l’humidité, et une pièce à vivre reste tiède en janvier. Le froid relatif d’une chambre d’amis n’aide pas davantage : au frais, une puce formée peut patienter jusqu’à un an dans son cocon. Attendre revient donc à laisser les générations se succéder dans le séjour et une réserve dormir au bout du couloir. Notre dossier [tout savoir sur les puces](/blog/puces-tout-savoir) reprend chaque étape de ce développement.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Bussy-Saint-Georges (77600) : comment nous procédons dans un logement récent',
    etapes: [
      { t: 'Reconstituer les entrées', x: 'La conversation démarre sans reproche. Avez-vous un animal, en avez-vous gardé un, avez-vous acheté un tapis ou un fauteuil, qui vivait là avant vous ? Quelques photos par WhatsApp complètent le récit. Le devis est gratuit, avec un traitement **dès 120 € TTC pour un appartement** ; pour une maison ou un local, il se calcule selon la surface et les sols.' },
      { t: 'Lire les textiles, puis les contours', x: 'Dans un intérieur moderne, le technicien va du tapis vers les murs. Il retourne ce qui se retourne, éclaire le dessous des lits et du canapé, longe les plinthes, ouvre les placards bas, puis passe au garage, à la buanderie ou à la terrasse s’il y en a. Sans aucune trace de puce, nous cherchons un autre responsable avec vous.' },
      { t: 'Traiter sans abîmer les finitions', x: 'L’**insecticide professionnel** et le **régulateur de croissance** sont appliqués sur les sols et les textiles concernés, l’un contre les adultes, l’autre contre la génération qui grandit. La **vapeur sèche** se réserve aux tissus qui la supportent. Signalez-nous un parquet huilé, une laine délicate ou un sol sous garantie : le choix de la technique en dépend.' },
      { t: 'Passer le relais', x: 'Vous repartez avec des gestes précis : aspirer tous les jours ou un jour sur deux, jeter le sac dehors, garder les pièces occupées. Des adultes peuvent encore sortir pendant deux semaines environ. Un second passage se décide si besoin. L’attestation est remise à celui qui en a l’usage : occupant, bailleur ou syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Bussy-Saint-Georges (77600) : cinq situations types dans du récent',
    cas: [
      { t: 'Le chat qui n’a jamais mis une patte dehors', x: 'Situation type : un deux-pièces au troisième étage, un chat d’appartement, un sol stratifié. Une amie est passée avec son chien le mois précédent. Le foyer se cache dans l’arbre à chat et sous le tapis. On soigne l’animal chez le vétérinaire, on traite toutes les pièces, on lave les housses. L’arbre à chat, lui, se traite ou se remplace.' },
      { t: 'Le premier appartement, livré puis meublé d’occasion', x: 'Imaginons un jeune couple qui équipe son logement avec un canapé et deux tapis de seconde main. Piqûres au bout de dix jours, aucun animal. L’immeuble est hors de cause. L’examen des coutures et du dessous des coussins oriente vers le canapé, puis vers le sol qui l’entoure. Le traitement couvre les deux, faute de quoi l’un réinfesterait l’autre.' },
      { t: 'La maison de ville et la baie toujours ouverte', x: 'Cas type : pas d’animal, un jardin, un chat de passage qui a pris ses habitudes sur les coussins de la terrasse. Des puces se montrent près de la baie vitrée. Il faut traiter la pièce, laver ou jeter les coussins, puis les ranger dans un coffre fermé. Sans cette dernière étape, le chat reviendrait avec un nouvel arrivage.' },
      { t: 'Le studio loué, impeccable à la remise des clés', x: 'Autre exemple : 1 242 résidences principales de Bussy n’ont qu’une pièce (Insee). Dans l’une d’elles, un locataire est piqué dès la première semaine. Studio repeint, sol neuf, mais une moquette conservée dans le placard. Le locataire capture une puce, prévient le propriétaire par écrit, et la recherche commence par ce mètre carré oublié.' },
      { t: 'Le pavillon où l’on a tout lavé trois fois', x: 'Scénario type : le chien se gratte, la famille lessive, aspire, recommence. Les puces diminuent, puis repartent. Le ménage n’a rien raté ; il a retiré des œufs sans atteindre assez de larves ni de cocons. L’**exterminateur** apporte ce qui manquait, un régulateur de croissance et des surfaces traitées jusque sous les meubles.' },
    ],
  },
  quiPaie: {
    titre: 'Des puces dans un logement récent de Bussy-Saint-Georges : qui prend le traitement en charge ?',
    paras: [
      'La modernité de l’immeuble ne change rien aux principes. Un bailleur doit louer un logement décent, « exempt de toute infestation d’espèces nuisibles et parasites », selon l’article 6 de la loi du 6 juillet 1989. Bussy compte **46,4 % de ménages locataires** (Insee, 2023), et parmi eux 1 565 occupent un logement HLM loué vide. Si les puces précédaient votre arrivée, le propriétaire ou l’organisme est le premier à prévenir, par un message daté accompagné d’images.',
      'La question se retourne quand l’origine est chez vous. Un animal accueilli après la signature, un tapis rapporté d’une brocante : l’occupant assume alors, en règle générale, le coût du traitement. Chez les propriétaires occupants (51,5 % des ménages), le débat n’existe pas. Reste l’immeuble. Si des chats ou des rongeurs se sont installés dans un local commun, c’est le syndic qui agit ; la dépense de désinsectisation des parties communes figure ensuite parmi les charges récupérables.',
      'Et la garantie du constructeur ? Ne comptez pas dessus sans avoir pris conseil : elle vise des défauts du bâtiment, et des puces n’en sont pas un. Si le désaccord s’installe avec votre bailleur, l’ADIL renseigne gratuitement les deux parties, et le conciliateur de justice peut les réunir. Le reste de nos conseils se trouve dans [nuisibles en location ou en copropriété, qui paie](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mon appartement de Bussy-Saint-Georges est neuf : comment peut-il avoir des puces ?', a: 'Elles sont entrées avec quelqu’un ou quelque chose, jamais avec le béton. Animal du foyer, chien d’un invité, tapis ou fauteuil d’occasion, vêtements posés près d’un panier infesté : voilà les pistes à examiner. L’âge du bâtiment ne joue que sur le nombre de recoins à traiter.' },
    { q: 'Avoir des puces veut-il dire que la maison est sale ?', a: 'Non. Une puce adulte vit de sang et une femelle pond aussi bien dans un salon rangé. Le ménage diminue la quantité d’œufs et rend le traitement plus efficace, mais il n’interdit pas l’entrée. Vous n’avez aucune raison de cacher le problème à votre vétérinaire, à votre bailleur ou à nous.' },
    { q: 'Je n’ai que du carrelage et du stratifié : où se cacheraient-elles ?', a: 'Dans tout ce qui recouvre ces sols, et le long de leurs bords. Tapis, panier, arbre à chat, plaid tombé derrière le canapé, retrait sous la plinthe, fond de placard. Un sol dur se nettoie plus facilement qu’une moquette, et l’inspection y est plus rapide.' },
    { q: 'Les puces peuvent-elles passer d’un appartement à l’autre dans ma résidence ?', a: 'Cela arrive surtout par les animaux, les textiles et les allées et venues, plutôt que par les cloisons. Si votre voisin de palier est piqué lui aussi, parlez-en au syndic afin que l’on regarde les espaces partagés. Un cas isolé se règle d’abord dans le logement touché.' },
    { q: 'Que faire avant la livraison ou l’emménagement dans un logement récent ?', a: 'Aspirez à fond avant de poser les tapis, y compris dans les placards, et inspectez les meubles qui ne sortent pas du magasin. Si un animal a vécu là, demandez-le clairement. Faites voir le vôtre au vétérinaire avant le grand jour plutôt qu’après les premières démangeaisons.' },
    { q: 'La brocante de Bussy est-elle risquée pour les puces ?', a: 'Pas en elle-même : le risque dépend de l’objet et de l’endroit où il a dormi. Un vase ou un livre ne pose guère de question. Un tapis, un pouf, un panier pour chien en posent une. Ouvrez les coutures, secouez dehors, lavez à 60 °C ce qui le permet avant de le poser sur votre sol.' },
    { q: 'Combien coûte un traitement anti-puces à Bussy-Saint-Georges ?', a: 'Pour un appartement, il commence **à 120 € TTC**. Le devis est gratuit et dépend de la surface, des textiles et des annexes. Le traitement d’une maison, d’un commerce ou d’une résidence est chiffré au cas par cas. Le détail se trouve sur la page [prix d’un traitement contre les puces](/tarifs/puces).' },
    { q: 'Mon parquet est sous garantie : votre produit risque-t-il de le tacher ?', a: 'Tout dépend de la finition : décrivez-la-nous avant la visite. Le technicien choisit le traitement en fonction du support ; la vapeur, par exemple, ne convient pas à tous les bois. Conservez la notice du fabricant à portée de main, elle tranche bien des questions.' },
    { q: 'Le chauffage au sol favorise-t-il les puces ?', a: 'La chaleur joue sur la vitesse du cycle, qui va de 12 à 174 jours selon la température et l’humidité. Un sol tiède n’attire pas de puces à lui seul : il faut qu’un animal ou un objet les apporte. Mentionnez-le au téléphone, cela aide à préparer l’intervention.' },
    { q: 'Je promène mon chien autour des lacs du Génitoy : dois-je changer d’endroit ?', a: 'Non, inutile de renoncer à la promenade. Évitez simplement de le laisser fouiller longuement sous les buissons ou dans un terrier, puis passez le peigne au retour. Une protection régulière, choisie avec le vétérinaire, compte plus que le lieu de sortie.' },
    { q: 'Pourquoi suis-je le seul de la famille à être piqué ?', a: 'Peut-être parce que les autres ne réagissent pas. Toutes les peaux ne marquent pas de la même façon, et l’habitude de marcher pieds nus compte aussi. L’absence de boutons chez votre conjoint n’exclut donc rien. Une paire de chaussettes blanches montantes, portée une heure au salon, aide à lever le doute.' },
    { q: 'Un fumigène acheté dans le commerce peut-il régler le problème dans un petit logement ?', a: 'Non. L’université du Kentucky ne recommande pas ces diffuseurs contre les puces. Même dans un studio, les stades cachés sous les meubles et au fond des fibres restent à traiter. Vous auriez surtout vidé les lieux un après-midi pour retrouver des adultes plus tard.' },
    { q: 'Faut-il jeter le tapis et l’arbre à chat ?', a: 'Pas systématiquement. Un tapis en bon état se traite ou se lave. Un arbre à chat très imprégné, avec ses niches et ses poteaux de corde, est plus difficile à assainir ; s’il est usé, son remplacement peut être raisonnable. Emballez-le avant de traverser l’appartement.' },
    { q: 'Combien de temps après le passage verrai-je encore des puces ?', a: 'Quelques-unes peuvent apparaître pendant deux semaines environ, le temps que les cocons s’ouvrent. Il est normal d’en croiser encore un peu dans les semaines qui suivent, de moins en moins. Si leur présence dépasse quatre semaines, rappelez-nous : un nouveau traitement peut être nécessaire.' },
    { q: 'Je suis propriétaire bailleur à Bussy : le logement était récent, suis-je tout de même concerné ?', a: 'Oui, l’obligation de décence s’applique quel que soit l’âge du bien. Faites contrôler le logement si l’occupant signale des puces dès son arrivée ou si son prédécesseur avait un animal. Une attestation après intervention vous permettra de montrer ce qui a été fait.' },
    { q: 'Les puces transmettent-elles quelque chose à mon chat ou à mes enfants ?', a: 'Elles peuvent transmettre un ténia, **Dipylidium caninum**, quand une puce porteuse est avalée. L’animal est le premier concerné, l’enfant rarement. Parlez-en au vétérinaire pour le chat, au médecin pour un enfant qui présente un signe inhabituel.' },
    { q: 'Et si ce ne sont pas des puces ?', a: 'Alors nous ne traitons pas contre des puces. Une photo nette ou un insecte collé sur un adhésif permet déjà de trier. La page [identifier un nuisible](/identifier-nuisible) vous aide à comparer, et l’inspection confirme. Mieux vaut un doute levé qu’un produit appliqué pour rien.' },
    { q: 'Peut-on rester dans le logement pendant l’intervention ?', a: 'Non, prévoyez de sortir avec les enfants et les animaux pendant l’application. Vous rentrez quand les surfaces sont sèches et que le technicien vous a donné son accord. Pensez à l’aquarium et à la cage du lapin en préparant la visite, et signalez-les au moment du devis.' },
    { q: 'Intervenez-vous aussi autour de Bussy-Saint-Georges ?', a: 'Oui, dans les communes qui la bordent, comme Bussy-Saint-Martin, Collégien ou Ferrières, et dans tout le secteur. Un peu plus loin, sans toucher Bussy, [Champs-sur-Marne](/puces/champs-sur-marne) et [Chelles](/puces/chelles) ont leur page. Pour le reste du département : [puces en Seine-et-Marne](/puces/seine-et-marne).' },
    { q: 'Bébé rampe sur le tapis et nous avons vu une puce : que faire ce soir ?', a: 'Traitez la situation comme une urgence, sans affolement. Installez l’enfant dans une pièce sans tapis, roulez le textile suspect dans un sac fermé, aspirez, puis appelez-nous. N’appliquez aucun produit sur sa peau sans avis médical et ne vaporisez rien dans sa chambre.' },
  ],
  faqComplete: true,
  sources: [
    INSEE_BUSSY,
    GEO,
    WIKI_VILLE,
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
      titre: 'Puces dans un logement récent à Bussy-Saint-Georges (77600) : sept réponses courtes',
      points: [
        '**Est-ce une question de propreté ?** Non, l’insecte vit de sang et voyage sur les animaux ou les textiles.',
        '**Est-ce possible dans du neuf ?** Oui, dès qu’un animal, un visiteur ou un meuble les apporte.',
        '**Où chercher ?** Sous les tapis, dans le panier, au pied du canapé, au ras des plinthes.',
        '**Que traite-t-on ?** Le logement entier ; le vétérinaire s’occupe du chat ou du chien.',
        '**À quel prix ?** Dès 120 € TTC en appartement, sur devis gratuit pour une maison ([tarifs puces](/tarifs/puces)).',
        '**Quand est-ce fini ?** Des sorties tardives restent possibles deux semaines environ ; l’intervention est garantie 1 an.',
        '**Que ne faut-il pas faire ?** Fermer la pièce et attendre : au frais, un cocon peut tenir jusqu’à douze mois.',
      ],
    },
    barometre: 'Âge des immeubles, nombre de pièces, statut des occupants : ces données de l’Insee décrivent Bussy-Saint-Georges, pas la présence de puces. Les chiffres sur l’insecte sont tirés des références placées en fin de page et repris dans [le cycle de vie de la puce](/blog/cycle-de-vie-puce).',
    interventionNote: 'Des piqûres, alors que vous n’avez pas d’animal ? L’article [des puces à la maison sans animal](/blog/puces-maison-sans-animal) détaille les autres origines. Pour une vue d’ensemble de la prestation, voyez [notre traitement des puces](/services/puces).',
    methodes: {
      titre: 'Traitement anti-puces à Bussy-Saint-Georges : le bon geste pour chaque élément d’un intérieur moderne',
      intro: 'Un logement récent n’a pas besoin d’un arsenal, il a besoin de précision. Le technicien répartit les techniques selon ce qu’il trouve posé sur le sol, plutôt que selon le nombre de mètres carrés.',
      items: [
        { t: 'Pour le tapis épais', x: 'Une aspiration lente, à l’endroit puis à l’envers, prépare le passage de la vapeur ou de l’insecticide. Le sol caché dessous est traité à son tour.' },
        { t: 'Pour le canapé d’angle', x: 'On le décolle du mur. Coutures, dessous des assises et pieds reçoivent la technique qui convient au tissu, après vérification de son étiquette.' },
        { t: 'Pour le carrelage et le stratifié', x: 'Le centre de la pièce demande peu. L’effort porte sur les bords, les seuils et les joints, avec l’insecticide et son régulateur de croissance.' },
        { t: 'Pour les placards et dressings', x: 'Une chute de moquette, un sac oublié, un fond poussiéreux : on vide le bas, on aspire, on traite le pourtour si des indices le justifient.' },
        { t: 'Pour le linge et le couchage', x: 'Tout ce qui supporte 60 °C part en machine. Le reste est isolé dans un sac, puis examiné avec vous pour décider de le garder ou non.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Bussy-Saint-Georges : six engagements concrets',
      items: [
        { t: 'Aucun jugement', x: 'Une maison bien tenue peut avoir des puces. Nous posons des questions pour trouver l’origine, pas pour noter votre ménage.' },
        { t: 'Un diagnostic avant le produit', x: 'Sans adulte, larve, cocon ni indice sérieux, nous ne pulvérisons pas à l’aveugle.' },
        { t: 'Une annonce de prix sans déplacement', x: 'Des photos et une surface suffisent à préparer un devis gratuit, que vous acceptez ou non à tête reposée.' },
        { t: 'Des techniciens formés', x: 'Le Certibiocide est exigé pour employer des biocides professionnels ; nos intervenants en sont titulaires.' },
        { t: 'De la réserve', x: 'Dans une résidence où chacun se croise, un véhicule sans marquage peut être demandé.' },
        { t: 'Un an de garantie', x: 'Le dossier n’est pas refermé le soir de la visite : si les puces persistent, nous reprenons la question.' },
      ],
    },
    attente: {
      titre: 'Puces à Bussy-Saint-Georges : ranger intelligemment, sans tout désinfecter',
      faire: [
        'Lister les **textiles posés au sol**, pièce par pièce.',
        'Laver à **60 °C** le couchage de l’animal et les plaids qu’il partage avec vous.',
        'Écarter le **canapé et les lits** des murs, d’une main environ.',
        'Aspirer **lentement**, puis sortir le sac de l’appartement.',
        'Prendre rendez-vous chez le **vétérinaire** pour chaque animal du foyer.',
      ],
      eviter: [
        'Déplacer un tapis infesté **sans l’emballer**.',
        'Mélanger **javel et produits du commerce** en espérant aller plus vite.',
        'Confier le chat à des **proches** avant sa consultation.',
        'Lessiver les plinthes **juste après** le traitement.',
        'Passer l’éponge sur le problème **par gêne** : les semaines perdues profitent aux larves.',
      ],
      note: 'Vous revenez de congés et les piqûres commencent en posant les valises ? Ce scénario a son explication propre : [des puces au retour de vacances](/blog/puces-retour-de-vacances-logement-vide).',
    },
    tarifsIntro: 'À Bussy-Saint-Georges, 10,8 % des résidences principales n’ont qu’une pièce et 23,8 % en ont cinq ou davantage (Insee). On comprend qu’un seul tarif ne puisse convenir à toutes. Le devis, gratuit, tient compte de la surface à traiter, des textiles présents et des annexes où l’animal a ses habitudes.',
    garantie: {
      titre: 'Garantie des puces à Bussy-Saint-Georges : ce qui est normal, ce qui ne l’est pas',
      paras: [
        'Normal : une puce isolée au quatrième ou au dixième jour. Le produit ne dissout pas les cocons ; les adultes qui en sortent doivent ensuite traverser une surface traitée. Marcher dans la pièce et passer l’aspirateur accélère ces sorties. Notez la date et l’endroit, vous verrez la courbe redescendre.',
        'Pas normal : des piqûres régulières au-delà de quatre semaines, ou des adultes toujours présents dans la même zone. Appelez alors sans attendre. La **garantie d’un an** sert à cela, et nous revoyons ensemble les trois oublis classiques : un animal non soigné, une pièce jamais ouverte, un textile revenu trop tôt.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux et résidences de Bussy-Saint-Georges : des locaux récents, une même vigilance',
      intro: 'Une moquette de couloir posée l’an dernier peut recevoir une puce aujourd’hui. Pour les professionnels, tout l’enjeu est de circonscrire la zone sans fermer davantage que nécessaire. Chaque demande fait l’objet d’un devis.',
      items: [
        { t: 'Hôtels', x: 'La commune en compte quatre, pour 434 chambres (Insee). Une chambre signalée est bloquée, inspectée jusqu’à la tête de lit et à la moquette, puis traitée si des puces sont confirmées.' },
        { t: 'Bureaux et parcs d’activités', x: 'Au sud, le long de l’A4, se trouvent les parcs Gustave-Eiffel et Léonard-de-Vinci. Dalles de moquette et fauteuils en tissu se traitent le soir ou le week-end.' },
        { t: 'Copropriétés et bailleurs', x: 'Si des chats ou des rongeurs occupent un local, on traite l’endroit et on cherche par où ils entrent. L’attestation est remise au gestionnaire.' },
        { t: 'Commerces et restaurants', x: 'Banquettes, tapis d’entrée, réserve : nous intervenons hors présence du public, et le technicien précise les consignes à respecter avant la réouverture.' },
      ],
    },
    prevention: {
      titre: 'Garder un logement de Bussy-Saint-Georges sans puces : cinq habitudes qui valent mieux qu’un grand ménage',
      items: [
        { t: 'Mettre les meubles d’occasion en quarantaine', x: 'Un balcon abrité ou un garage, une lampe, dix minutes d’examen : c’est moins long que de traiter tout l’appartement.' },
        { t: 'Choisir des textiles qui passent en machine', x: 'Un tapis lavable et une housse amovible valent mieux qu’une belle laine que personne n’ose nettoyer.' },
        { t: 'Aspirer là où personne ne marche', x: 'Sous le lit, derrière le canapé, au fond du dressing : les larves aiment le calme, pas les passages.' },
        { t: 'Protéger même le chat d’intérieur', x: 'Le vétérinaire dira quelle protection convient à un animal qui ne sort pas, et à quel rythme.' },
        { t: 'Fermer la terrasse aux siestes étrangères', x: 'Coussins rangés, gamelle rentrée, dessous de la lame de bois bouché : le chat du voisin ira dormir chez lui.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Bussy-Saint-Georges (77600) : quand le doute n’est plus permis',
      paras: [
        'Plusieurs puces vues dans la même heure, un nourrisson piqué, un animal qui se gratte jusqu’au sang (là, le vétérinaire d’abord), une chambre d’hôtel à rouvrir : dites le mot **urgence** dès le début de l’appel. Nous répondons 7 jours sur 7, le soir et le week-end aussi.',
        'Composez le **07 68 07 72 19** ou écrivez sur WhatsApp. Indiquez la surface, la nature du sol, l’étage, la présence d’un animal et ce que vous avez déjà appliqué. Une photo de l’insecte, même imparfaite, vaut une longue description. Et laissez de côté les excuses sur l’état du salon : pour l’**élimination** des puces, il nous faut une adresse, pas une maison modèle.',
      ],
    },
    mairieNote: 'La mairie de Bussy-Saint-Georges n’intervient pas pour des puces dans un logement privé. Elle peut en revanche être informée d’animaux errants sur l’espace public, ou d’un logement loué dont l’état général pose un problème de salubrité.',
  },
}

export default fiche
