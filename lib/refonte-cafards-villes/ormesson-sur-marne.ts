import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

// Ormesson-sur-Marne (94490) : faits tirés de infos_caf.py (geo.api.gouv.fr) et de l’article Wikipédia de la commune
// (repris dans maquettes/outils/derat-blocs/dossiers/ormesson-sur-marne.txt). Logements et ménages : Insee RP 2023
// (infos_caf.py). Écartés : domaine de 140 ha, golf, relief chiffré, dates du moulin et de l’église (venus de la page dératisation du site),
// mention « chef-lieu d’arrondissement » jugée douteuse. Rédigé le 18/12/2026, corrigé le 23/12/2026.
const GEO = geo('94055', 'Ormesson-sur-Marne')
const WIKI = wiki('Ormesson-sur-Marne', 'Morbras, toponymie, Amboile, transports, climat')
const INSEE = { label: 'Insee, dossier complet, Ormesson-sur-Marne (94055) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94055' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Rues de pavillons et impasses fleuries, ancien bourg d’Amboile autour de l’église, maisons qui descendent vers le Morbras, hauteurs du château d’eau : à Ormesson-sur-Marne, un cafard se cherche dans toute la maison. Nous identifions l’espèce sur photo, puis remontons jusqu’à la pièce où elle se reproduit, qui n’est pas toujours la cuisine.',
  societe: {
    titre: 'Société de désinsectisation à Ormesson-sur-Marne (94490) : une ville de maisons, des cafards de maison',
    paras: [
      'Ormesson-sur-Marne réunit **10 977 habitants** sur **3,43 km²** (Insee), soit environ **3 200 habitants au km²**. L’Insee y recense **3 888 maisons** en 2023, soit **87,6 %** des logements, et **528 appartements**. Pour un technicien, cela veut dire surtout des maisons individuelles, avec cuisine, sous-sol ou cellier, salle de bains à l’étage et parfois vide sanitaire.',
      'Dans une maison, la blatte peut arriver avec un simple objet. Un carton de supermarché laissé au cellier, un sac de pommes de terre, une machine à laver achetée d’occasion, une valise rentrée de vacances peuvent introduire quelques **blattes germaniques**, qui se fixent ensuite près de la chaleur des appareils. L’autre espèce, la **blatte orientale**, choisit les niveaux bas et humides et remonte par les évacuations. Le rôle de notre **société de désinsectisation** est de distinguer les deux dès le départ.',
      'Nous travaillons depuis **Saint-Maurice**, sur la boucle de la Marne, et venons tous les jours, en soirée comme le samedi et le dimanche, sans hausse de tarif. À Ormesson, nos techniciens s’occupent aussi des [punaises de lit](/punaises-de-lit/ormesson-sur-marne), des [fourmis](/fourmis/ormesson-sur-marne), des [souris](/souris/ormesson-sur-marne) et des [nids de frelons](/destruction-nid-frelon/ormesson-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '87,6 %', texte: 'des logements d’Ormesson-sur-Marne sont des maisons en 2023 (3 888 sur 4 441, Insee) : la visite d’un technicien y couvre plusieurs niveaux, du sous-sol à la salle de bains de l’étage.', source: INSEE },
    { valeur: '52,5 %', texte: 'des résidences principales ormessonnaises ont cinq pièces ou plus (2 179 sur 4 155, Insee 2023). Le chiffre décrit les logements, pas les cafards ; il explique pourquoi une maison se chiffre sur devis.', source: INSEE },
    { valeur: '30 000', texte: 'descendants en une année, c’est ce que peut produire une seule femelle de blatte germanique quand tout lui est favorable, selon l’université de Californie. De quoi ne pas laisser traîner les premiers insectes.', source: UC_IPM },
    { valeur: '6 mm', texte: 'pour une oothèque de blatte germanique, qui renferme une trentaine d’œufs (de 18 à 50). Cette petite capsule brune, trouvée dans un tiroir, laisse penser que l’insecte se reproduit chez vous.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Cafards à Ormesson-sur-Marne : du Morbras aux hauteurs, ce qui change selon le secteur',
    intro: 'Entre le **Morbras**, qui longe le sud-est de la commune, et les hauteurs où se dresse le **château d’eau**, Ormesson offre plusieurs visages : l’ancien bourg d’**Amboile** et son église, le domaine du **château**, les rues et impasses de **pavillons** reliées par des sentiers. Ce qui suit résume nos priorités d’inspection dans chacun.',
    zones: [
      {
        nom: 'Le Morbras et le moulin d’Amboile',
        texte: 'Au sud-est, le **Morbras** longe Ormesson ; l’ancien **moulin d’Amboile** rappelle que ce cours d’eau faisait autrefois tourner une roue. Dans une maison de fond de vallée, nous demandons d’abord si le niveau bas est humide : caves et canalisations sont le domaine de la **blatte orientale**. Pour un gros insecte noir vu dans une buanderie, nous inspectons en priorité l’évacuation du lave-linge, le regard du sous-sol et le pied des canalisations.',
        photo: photoVille('ormesson-sur-marne', 'moulin-d-amboile.jpg', 'Le moulin d’Amboile à Ormesson-sur-Marne, maison à toit de tuiles et lucarne à horloge derrière un portail de fer', 'Le **moulin d’Amboile**, près du Morbras : dans les maisons du fond de vallée, une buanderie ou un sous-sol humide se vérifie en premier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moulin_Amboile_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Le château, sa pièce d’eau et le domaine',
        texte: 'Construit à partir de 1598 sur l’ancienne paroisse d’Amboile et classé monument historique en 1889, d’après Wikipédia, le **château d’Ormesson** se reflète dans sa pièce d’eau au milieu d’un grand parc privé. Un parc ne produit pas de blattes domestiques : l’espèce germanique vit à l’intérieur des bâtiments. Pour les maisons qui le bordent, le risque vient de l’intérieur, d’un colis ou d’un appareil, comme partout ailleurs dans la commune. Inutile de chercher la source dans les arbres.',
        photo: photoVille('ormesson-sur-marne', 'derat-chateau-et-piece-d-eau.jpg', 'Le château d’Ormesson et le pont sur sa pièce d’eau, vus depuis le parc, à Ormesson-sur-Marne', 'Le **château d’Ormesson** et sa pièce d’eau : la verdure du domaine n’abrite pas la blatte des cuisines, qui ne vit qu’à l’intérieur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Ormesson_Marne_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'L’ancien bourg d’Amboile, autour de l’église',
        texte: 'Avant de prendre le nom d’Ormesson après l’érection du marquisat en 1758, puis celui d’Ormesson-sur-Marne en 1927, la paroisse s’appelait **Amboile**. Autour de l’église **Notre-Dame-de-l’Assomption** se tient le cœur de l’ancien bourg. Les logements d’avant 1919 sont rares dans la commune : **1,1 %** des résidences principales (Insee 2023). Quand une maison a un cellier enterré, une cave de pierre ou des conduites refaites par morceaux au fil des décennies, les recoins frais se multiplient : la blatte orientale peut y trouver son compte. Là, le niveau bas mérite une visite aussi longue que la cuisine.',
        photo: photoVille('ormesson-sur-marne', 'eglise-notre-dame.jpg', 'L’église Notre-Dame-de-l’Assomption d’Ormesson-sur-Marne', 'L’église **Notre-Dame-de-l’Assomption**, au cœur de l’ancien bourg d’Amboile : dans une maison ancienne, le cellier se visite avant le placard à épices.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre_Dame_Assomption_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Les impasses et les sentiers pavillonnaires',
        texte: 'Squares en impasse comme le **square Victor-Hugo**, sentiers étroits entre deux murs comme celui de la **Garenne-Fermée** ou de **Gournay** : l’essentiel d’Ormesson est fait de maisons et de jardins. Les cafards n’y voyagent pas de jardin en jardin. Une colonie de germaniques reste dans la maison qui l’a reçue, mais elle s’y étend : du lave-vaisselle à la salle de bains de l’étage, en passant par le chauffe-eau. C’est pourquoi nous traitons toujours la maison dans son ensemble, pièce d’eau par pièce d’eau.',
        photo: photoVille('ormesson-sur-marne', 'square-victor-hugo.jpg', 'Le square Victor-Hugo, impasse bordée de haies taillées et de pavillons', 'Le **square Victor-Hugo**, impasse de pavillons : une colonie reste dans la maison qui l’a reçue, mais gagne vite toutes ses pièces d’eau.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Victor_Hugo_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Les hauteurs du château d’eau',
        texte: 'Depuis la vallée du Morbras, les rues grimpent vers les hauteurs de la commune, où se dresse le **château d’eau**. L’altitude ne protège pas des cafards : la **blatte germanique** se contente de la vapeur d’un lave-vaisselle et des gouttes autour de l’évier. Si l’insecte est petit et brun clair, nous commençons derrière l’électroménager encastré, avant de descendre au sous-sol.',
        photo: photoVille('ormesson-sur-marne', 'chateau-d-eau.jpg', 'Le château d’eau d’Ormesson-sur-Marne, cuve de béton blanc, avec un talus herbeux au premier plan', 'Le **château d’eau**, sur les hauteurs : ici comme ailleurs, la petite blatte brun clair se cherche derrière les appareils encastrés.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Eau_-_Ormesson-sur-Marne_(FR94)_-_2022-05-01_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier un cafard à Ormesson-sur-Marne : les 4 images qui permettent de trancher',
    intro: 'Dans un pavillon ormessonnais, savoir quelle blatte se promène chez vous donne déjà une idée de l’endroit où chercher. Regardez ces quatre photos ; si vous hésitez encore, faites-nous parvenir la vôtre, nous vous répondons sans frais.',
    items: [
      {
        nom: 'La blatte germanique, la petite brun clair des cuisines',
        texte: 'Longue de **13 à 16 mm**, d’un brun clair tirant sur le jaune, elle porte **deux rayures sombres** parallèles juste derrière la tête. Elle ne quitte jamais l’intérieur et choisit les endroits tièdes et humides : socle du réfrigérateur, cuve du lave-vaisselle, charnières du meuble sous l’évier. Elle court vite et se cache au moindre rai de lumière ([cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** et ses deux rayures : l’espèce des cuisines, même dans un pavillon des hauteurs.' },
      },
      {
        nom: 'La blatte orientale, la noire des niveaux bas',
        texte: 'Plus massive, **18 à 29 mm**, d’un brun profond virant au noir, avec un aspect verni. Peu rapide, elle ne vole pas. Ses refuges : égouts, regards, conduites, caves. La femelle abandonne sa capsule de **12 à 18 œufs** près d’une source de nourriture. Dans une maison proche du Morbras ou un cellier enterré du vieux bourg, un gros insecte noir surpris la nuit oriente vers elle ([le cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Adultes et nymphes de **blatte orientale** : la grosse espèce sombre des sous-sols et des évacuations.' },
      },
      {
        nom: 'La capsule d’œufs, ou oothèque',
        texte: 'Un étui brun et côtelé, gros comme un grain de riz. Chez la germanique, il mesure **environ 6 mm** et contient de 18 à 50 œufs, une trentaine en moyenne. La femelle le garde accroché presque jusqu’à l’éclosion, au bout d’environ un mois d’incubation : c’est pourquoi un traitement doit prévoir le retour des nymphes ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **femelle de blatte germanique** transporte sa capsule d’œufs, accrochée à l’arrière de son corps.' },
      },
      {
        nom: 'Les nymphes, ou jeunes blattes',
        texte: 'Les nouveau-nés mesurent **environ 3 mm**, sont foncés et n’ont pas d’ailes. Ils passent pour des fourmis, des araignées minuscules ou des punaises de lit. Plusieurs tailles visibles au même endroit trahissent des générations successives : la colonie ne fait que commencer à se montrer ([bébé cafard : le reconnaître](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes de blatte germanique**, sombres et sans ailes, faciles à prendre pour des fourmis.' },
      },
    ],
  },
  local: {
    titre: 'Vivre à Ormesson-sur-Marne sans cafards : les points propres à la ville',
    paras: [
      'Prenons une maison avec un **niveau bas** : sous-sol complet, garage attenant ou cellier. On y range la machine à laver, le congélateur, les packs d’eau et les cartons des achats en gros. Cet espace chaud par endroits (moteurs, chaudière), humide par d’autres (évacuations), peu visité et encombré, peut très bien convenir aux blattes. Le désencombrer avant notre passage rend le traitement plus facile à placer. L’époque de construction compte aussi pour savoir où regarder : **37,2 %** des résidences principales d’Ormesson ont été achevées entre 1971 et 1990, et **26,6 %** entre 1946 et 1970 (Insee 2023). Une cuisine refaite depuis peut masquer d’anciens passages de tuyaux derrière ses meubles neufs : signalez-nous les travaux dont vous avez connaissance.',
      'Le climat de la commune, océanique altéré avec un hiver froid selon Météo-France (cité par Wikipédia), pousse les habitants à chauffer leur maison plusieurs mois par an. Or la blatte germanique ne devient plus adulte sous **15 °C**, d’après l’université Rutgers : une cuisine et une salle de bains chauffées restent bien au-dessus. Une colonie installée à la rentrée peut donc continuer à se développer en hiver.',
      'Pour les transports, la commune est desservie par des lignes de bus, dont les **437**, **438**, **440**, **447** et **448** et la **308**, d’après Wikipédia. Que les courses arrivent en bus, en voiture ou en livraison, le point de vigilance est le même : la germanique peut voyager dans un carton, dont les cannelures lui offrent une cachette. Déballez vos achats à l’entrée et sortez les emballages vides avant le soir ([gel anti-cafard qui ne marche pas](/blog/gel-anti-cafard-ne-marche-pas)).',
      'Le jardin enfin, très présent dans cette ville de pavillons, peut inquiéter à tort. Il n’est pas en cause pour la blatte des cuisines, qui vit à l’intérieur. Il peut l’être, en revanche, pour la blatte orientale si un regard extérieur mal fermé ou une descente d’eaux pluviales communique avec le sous-sol. Vérifier ces regards fait partie de notre inspection, et vous indiquer comment les fermer fait partie du conseil.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Ormesson-sur-Marne (94490) : nos quatre temps de travail',
    etapes: [
      { t: 'Avant de venir : l’identification', x: 'Votre image, prise au téléphone, nous dit si c’est la germanique ou l’orientale, et donc s’il faut prévoir le sous-sol. Le tarif est arrêté avant la visite : un T1 ou un T2 à partir de **120 € TTC**, une maison sur devis gratuit ([nos prix cafards](/tarifs/cafards)).' },
      { t: 'Sur place : la tournée de la maison', x: 'Le technicien fait le tour complet : cuisine, cellier, sous-sol, buanderie, salles d’eau, et vide sanitaire si une trappe y donne accès. Il démonte au besoin la plinthe d’un meuble de cuisine ou le capot d’un appareil, car des nids peuvent se cacher derrière.' },
      { t: 'Le traitement adapté à l’espèce', x: 'Pour la germanique, des points de **gel appât** professionnel dans les fissures et autour des appareils. Pour l’orientale, une pulvérisation ciblée d’**insecticide professionnel** au niveau bas, réalisée par un technicien **Certibiocide**. La **vapeur sèche** complète, sans produit, sur les joints et les zones proches des aliments.' },
      { t: 'Ensuite : contrôle et garantie', x: 'Les capsules pondues avant notre visite libèrent des nymphes dans les semaines suivantes : un contrôle, avec un complément si besoin, est organisé selon ce que prévoit le devis. Vous gardez une **garantie d’un an** et un rapport écrit des pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Ormesson-sur-Marne (94490) : cinq exemples types',
    cas: [
      { t: 'Le cellier du sous-sol, près du congélateur', x: 'Imaginons : on descend chercher une bouteille, on allume, des blattes filent derrière le congélateur. La chaleur du moteur et les cartons stockés au sol forment un bon abri. Nous vidons le coin avec vous, traitons au gel et à la vapeur, et vous conseillons de ranger sur étagères plutôt qu’au sol.' },
      { t: 'La buanderie d’une maison proche du Morbras', x: 'Situation type : de gros insectes sombres le soir près du lave-linge. La blatte orientale a pu remonter par l’évacuation ou le regard. Contrôle des siphons, pulvérisation ciblée au niveau bas, conseils pour fermer les passages de conduites, puis vérification de la cuisine.' },
      { t: 'La cuisine équipée qui cache tout', x: 'Dans une cuisine encastrée, les blattes peuvent vivre derrière les plinthes et dans le vide entre meubles et mur, invisibles le jour. Nous déposons les plinthes accessibles, plaçons le gel au plus près des nids et vous montrons où les traces s’accumulent ([cycle de vie du cafard](/blog/cycle-de-vie-cafard)).' },
      { t: 'La maison achetée avec ses blattes', x: 'Autre exemple : une maison achetée récemment, et des blattes dès les premières semaines. Elles ont pu rester derrière l’électroménager laissé sur place, ou venir avec vos cartons. Si vous le pouvez, faites traiter avant d’installer les meubles, quand tout est accessible.' },
      { t: 'La location meublée entre deux occupants', x: 'Un propriétaire qui loue un pavillon ou une partie de maison doit la remettre exempte de nuisibles. Nous traitons entre deux baux, quand le logement est vide, et remettons une attestation à joindre au dossier ([qui paie le traitement](/blog/nuisibles-location-copropriete-qui-paie)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Ormesson-sur-Marne : à qui revient la facture du traitement ?',
    paras: [
      'À Ormesson, **81,8 %** des résidences principales sont occupées par leur propriétaire en 2023, et **16,3 %** par un locataire (Insee). Le **propriétaire occupant** d’une maison commande le traitement et le paie : le devis porte alors sur sa maison, avec les niveaux et les pièces à traiter.',
      'Si vous louez, l’article 6 de la loi du 6 juillet 1989 oblige votre bailleur à vous remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Des blattes découvertes dans les premiers jours, ou cachées derrière un électroménager fourni avec la location, sont en principe à sa charge. Une infestation qui se déclare après des mois d’occupation, liée à l’usage du logement, peut rester à la vôtre. Avant toute commande, écrivez au propriétaire, avec date et photos.',
      'Si votre logement fait partie d’une copropriété, caves, local à poubelles et gaines relèvent du syndic. Leur désinsectisation est une **charge récupérable**, que le propriétaire peut répercuter sur le locataire (service-public.fr). Notre rapport précise par où passaient les insectes, ce qui aide à demander une intervention dans les parties communes. En cas de blocage, l’**ADIL** vous renseigne sur vos droits ; un **conciliateur de justice** peut rapprocher les points de vue, sans trancher.',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les cafards à Ormesson-sur-Marne ?', a: 'Un T1 ou un T2 se traite à partir de **120 € TTC**. Pour une maison, le prix dépend du nombre de niveaux, du sous-sol et de l’espèce : il est chiffré gratuitement, par écrit, avant le déplacement ([nos tarifs](/tarifs/cafards)).' },
    { q: 'Est-ce que vous venez en urgence le soir à Ormesson-sur-Marne ?', a: 'Oui, et sans majoration : une soirée, un samedi ou un dimanche coûtent le même prix qu’un jour ouvré. Téléphonez au **07 68 07 72 19** : le créneau de l’exterminateur et le prix sont convenus pendant la conversation.' },
    { q: 'J’habite une maison près du Morbras : pourquoi ai-je de gros cafards noirs ?', a: 'Le cours d’eau n’en envoie pas. La blatte orientale, la grosse espèce sombre, vit dans les caves, les égouts et les conduites : un niveau bas humide ou un siphon à sec peut la laisser entrer. Vérifiez vos évacuations peu utilisées, puis faites-nous inspecter le sous-sol.' },
    { q: 'Le parc du château peut-il envoyer des cafards dans mon pavillon ?', a: 'Non pour la blatte des cuisines, qui vit à l’intérieur. Un insecte brun vu au jardin peut être d’une tout autre espèce : une photo nous permet de vérifier ([insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)).' },
    { q: 'Ma maison est dans le vieux bourg d’Amboile : est-ce plus exposé ?', a: 'Pas du seul fait de son âge : une maison ancienne n’attire pas les cafards en soi, mais un cellier de pierre, une cave ou des conduites refaites par tronçons leur offrent des cachettes. Nous y consacrons plus de temps au niveau bas, et vous indiquons les passages à reboucher.' },
    { q: 'Des blattes dans le sous-sol, près du congélateur : faut-il tout vider ?', a: 'Pas tout, mais le coin infesté, oui. Les cartons posés au sol et la chaleur du moteur leur servent de refuge. Rangez sur des étagères, jetez les emballages inutiles, puis laissez-nous traiter derrière l’appareil et le long des murs.' },
    { q: 'Je vis sur les hauteurs, près du château d’eau : d’où viennent mes petits cafards clairs ?', a: 'Probablement d’un apport : carton, sac, électroménager d’occasion, valise. La blatte germanique s’installe ensuite près de la chaleur des appareils encastrés, même dans une maison sèche. Le traitement se concentre alors sur la cuisine et les salles d’eau.' },
    { q: 'Mon pavillon a un vide sanitaire : peut-il abriter des cafards ?', a: 'C’est possible pour la blatte orientale, si le vide sanitaire est humide et relié aux canalisations. Nous l’inspectons s’il est accessible par une trappe ; sinon, nous traitons les points de passage vers la maison : traversées de tuyaux, gaines, bas de cloisons.' },
    { q: 'Je loue une maison à Ormesson : qui paie si j’ai des cafards ?', a: 'Si les insectes étaient là avant votre arrivée, en principe le bailleur, tenu par la loi du 6 juillet 1989 de fournir un logement exempt de nuisibles. Si l’infestation apparaît plus tard et vient de l’usage du logement, elle peut rester à votre charge. Prévenez d’abord par un écrit daté ; l’ADIL peut vous renseigner.' },
    { q: 'Une ou deux blattes, est-ce déjà une infestation ?', a: 'Peut-être : un insecte isolé a pu arriver dans un carton, mais il peut aussi trahir une colonie cachée. Cherchez des crottes, des mues ou une capsule d’œufs, posez un piège collant près du réfrigérateur et envoyez-nous une photo. Agir tôt évite que la situation tourne à l’urgence.' },
    { q: 'Comment différencier la germanique de l’orientale ?', a: 'La germanique est petite (13 à 16 mm), brun clair, avec deux rayures sombres derrière la tête, et rapide. L’orientale est grosse (18 à 29 mm), presque noire, luisante, lente, et ne vole pas. La première vit dans la cuisine, la seconde dans les niveaux bas ([petit cafard marron clair](/blog/petit-cafard-marron-clair)).' },
    { q: 'Combien de jours faut-il pour que le gel agisse ?', a: 'L’université de Californie observe une baisse nette après **une semaine ou davantage**. Les blattes doivent d’abord trouver le gel, le consommer, puis contaminer leurs congénères dans les cachettes. Le bilan se fait au bout de deux à trois semaines.' },
    { q: 'Pourquoi déconseillez-vous les insecticides en aérosol ?', a: 'Parce qu’ils tuent seulement les blattes touchées et font fuir les autres dans les cloisons, les plinthes et le sous-sol. Leur dépôt rend aussi le gel moins attirant. Si vous en avez utilisé, signalez-le avant notre visite ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Les cafards sont-ils mauvais pour les enfants ?', a: 'Ils peuvent l’être : les blattes portent des **allergènes** qui peuvent aggraver un asthme (Wikipédia), et elles passent des évacuations aux surfaces de la cuisine. Pour un enfant qui a des difficultés à respirer, parlez-en à votre médecin, et faites traiter le logement.' },
    { q: 'Le traitement est-il compatible avec mon chat ou mon chien ?', a: 'Oui, avec des précautions : le gel est déposé dans des fentes inaccessibles, et après une pulvérisation les animaux restent hors de la pièce le temps indiqué par le technicien. Rangez gamelles et litière pendant l’intervention.' },
    { q: 'Faut-il quitter la maison pendant votre passage ?', a: 'Pas pour un traitement au gel. Après une pulvérisation, en revanche, il faut s’absenter quelques heures et aérer, surtout avec un nourrisson ou une personne enceinte. Le technicien vous donne le délai exact.' },
    { q: 'Proposez-vous une solution sans produit chimique ?', a: 'Oui, pour les zones accessibles : la **vapeur sèche** détruit insectes et œufs dans les joints ou derrière un appareil, sans produit. Elle convient près des aliments, mais ne suffit pas toujours contre une colonie installée dans un vide sanitaire : nous vous le disons alors clairement.' },
    { q: 'Votre garantie à Ormesson-sur-Marne couvre-t-elle un retour ?', a: 'Oui, pendant **un an** sur les pièces traitées : si les blattes reviennent, nous revenons constater et traiter de nouveau. Elle suppose quelques précautions de votre part (aliments rangés, siphons pleins, aucun aérosol sur le gel) et un signalement rapide.' },
    { q: 'Allez-vous aussi dans les villes qui entourent Ormesson-sur-Marne ?', a: 'Oui, dans les quatre communes limitrophes : [Chennevières-sur-Marne](/cafards/chennevieres-sur-marne), [La Queue-en-Brie](/cafards/la-queue-en-brie), [Noiseau](/cafards/noiseau) et [Sucy-en-Brie](/cafards/sucy-en-brie), ainsi que dans tout le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Que faut-il nous envoyer pour obtenir un devis ?', a: 'Une photo nette de l’insecte, ou de ses traces, sur WhatsApp, avec quelques mots : maison ou appartement, présence d’un sous-sol, pièces où vous voyez les blattes. Vous pouvez aussi appeler le **07 68 07 72 19**. Le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI,
    RUTGERS_1322,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Ormesson-sur-Marne (94490) : ce qu’il faut savoir en 7 points',
      points: [
        '**Coût** : à partir de 120 € TTC pour un T1 ou un T2, une maison sur devis gratuit et écrit ([nos tarifs](/tarifs/cafards)).',
        '**Une ville de pavillons** (87,6 % de maisons, Insee 2023) : nous traitons la maison entière, du sous-sol aux salles d’eau de l’étage.',
        '**Germanique ou orientale** : la cuisine pour la première, le niveau bas et les évacuations pour la seconde.',
        '**Gel appât** pour la blatte des cuisines, **pulvérisation ciblée** au sous-sol, **vapeur sèche** près des aliments.',
        '**Rapport écrit** et **garantie d’un an** sur les pièces traitées.',
        '**Propriétaire occupant** : il décide et règle ; **locataire** : écrivez d’abord à votre bailleur.',
        '**Disponibles tous les jours**, soirées et week-ends sans supplément, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Les tailles, la ponte et le délai d’action du gel cités ici viennent de l’université de Californie et de Wikipédia, les chiffres de logement de l’Insee, les règles de droit de textes officiels. Pour comprendre le rythme de reproduction des blattes, lisez notre [guide du cycle de vie du cafard](/blog/cycle-de-vie-cafard) et notre page [cafards et blattes en Île-de-France](/services/cafards-blattes).',
    interventionNote: 'Plus bas sur la page, des photos de nos chantiers en cuisine. Pour savoir si vous avez bien affaire à un cafard : [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards).',
    methodes: {
      titre: 'Quel traitement contre les cafards dans une maison d’Ormesson-sur-Marne ?',
      intro: 'Une cuisine encastrée sur les hauteurs, une buanderie humide près du Morbras et un cellier encombré ne se traitent pas avec le même outil. Voici ce que nous utilisons, et dans quel cas.',
      items: [
        { t: 'Le gel appât', x: 'Des gouttes de la taille d’une tête d’épingle, posées dans les fentes et autour des appareils. Les blattes le consomment, regagnent leur abri et y contaminent les autres. L’université de Californie le considère plus performant que les insecticides pulvérisés.' },
        { t: 'La pulvérisation au niveau bas', x: 'Pour la blatte orientale et les fortes infestations : un insecticide professionnel à effet rémanent, appliqué par un technicien **Certibiocide** le long des murs du sous-sol, autour des conduites et des regards, loin des surfaces alimentaires.' },
        { t: 'La vapeur sèche', x: 'Un jet très chaud et presque sec, qui détruit insectes et oothèques dans les joints, sous les meubles et derrière la cuisinière. Utile dans une cuisine où l’on veut éviter tout dépôt, et en complément du gel.' },
        { t: 'Le rebouchage des passages', x: 'Trous autour des tuyaux, trappes mal ajustées, regards sans couvercle : sans fermeture de ces accès, la blatte orientale peut revenir. Nous les repérons et vous indiquons comment les fermer.' },
        { t: 'Ce que nous déconseillons', x: 'Diffuseurs, fumigènes et bombes du commerce : ils dispersent la colonie et rendent le gel moins appétent. Les remèdes maison n’atteignent pas les œufs ([acide borique et bicarbonate](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
      ],
    },
    pourquoi: {
      titre: 'Six bonnes raisons de faire appel à notre société de désinsectisation à Ormesson-sur-Marne',
      items: [
        { t: 'Un devis avant le déplacement', x: 'T1 ou T2 à partir de 120 € TTC, maison chiffrée gratuitement d’après vos photos, par écrit.' },
        { t: 'La maison entière', x: 'Sous-sol, cellier, vide sanitaire, cuisine encastrée : la visite suit les tuyaux et les sources de chaleur.' },
        { t: 'La bonne espèce identifiée', x: 'La germanique et l’orientale n’ont ni les mêmes cachettes ni le même traitement : nous les distinguons dès la photo.' },
        { t: 'Des produits professionnels', x: 'Techniciens titulaires du **Certibiocide**, produits autorisés, gel placé hors de portée des enfants et des animaux.' },
        { t: 'Un document à garder', x: 'Le rapport liste les pièces traitées et les accès repérés, utile entre propriétaire et locataire.' },
        { t: 'Des créneaux pratiques', x: 'Soirées, samedis et dimanches au même tarif, pour ne pas poser de jour de congé.' },
      ],
    },
    attente: {
      titre: 'Avant notre visite à Ormesson-sur-Marne : les gestes utiles et les erreurs à éviter',
      faire: [
        'Ranger les **denrées** ouvertes (pâtes, riz, biscuits, croquettes) dans des bocaux fermés.',
        'Désencombrer le **cellier** ou le coin du sous-sol où vous voyez les blattes.',
        'Remplir d’eau les **siphons** de la buanderie et des salles d’eau peu utilisées.',
        'Laisser l’accès libre à l’**évier**, au réfrigérateur et au lave-vaisselle.',
        'Noter les **pièces** et les heures où vous apercevez les insectes.',
      ],
      eviter: [
        'Les **aérosols** et **fumigènes**, qui dispersent la colonie.',
        'Nettoyer à grande eau les **plinthes** la veille du passage.',
        'Déplacer un **appareil infesté** dans une autre pièce.',
        'Stocker des **cartons** vides au sous-sol en attendant.',
        'Écraser une femelle porteuse d’**oothèque** sans jeter la capsule.',
      ],
      note: 'Si les blattes se montrent surtout dans la salle de bains, lisez [cafards dans la salle de bains et les canalisations](/blog/cafards-salle-de-bain-canalisations).',
    },
    tarifsIntro: 'À Ormesson-sur-Marne, une maison se chiffre au cas par cas : le prix tient compte du nombre de niveaux, du sous-sol, de l’espèce et de l’étendue de l’infestation. Il vous est annoncé avant que nous nous déplacions.',
    garantie: {
      titre: 'Les cafards réapparaissent à Ormesson-sur-Marne ? Ce que couvre la garantie',
      paras: [
        'Une récidive se comprend avant de se traiter. Dans une maison ormessonnaise, les causes à vérifier sont un **siphon redevenu sec** au sous-sol, un nouveau carton ou appareil infesté, des capsules écloses après notre passage, ou un aérosol pulvérisé sur le gel.',
        'Pendant **douze mois**, toute réapparition dans une pièce traitée nous fait revenir constater et traiter de nouveau. Nous vous expliquons aussi ce qui a permis le retour, pour que cela ne se reproduise pas.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et bailleurs d’Ormesson-sur-Marne : un suivi contre les cafards',
      intro: 'Toute activité qui manipule des denrées doit, selon le règlement européen sur l’hygiène alimentaire, disposer de procédures de lutte contre les nuisibles. Nous les mettons en place avec vous.',
      items: [
        { t: 'Commerces de proximité', x: 'Boulangerie, épicerie, traiteur : contrôle des réserves et des livraisons, gel près des moteurs de froid, visites régulières.' },
        { t: 'Restauration', x: 'Plonge, fourneaux, chambre froide : traitement en dehors du service, plan de lutte, cahier de passages et attestation pour les contrôles.' },
        { t: 'Propriétaires bailleurs', x: 'Traitement d’une maison ou d’un logement entre deux locations, attestation à remettre au nouveau locataire.' },
        { t: 'Bureaux', x: 'Salle de pause, coin cuisine, local d’archives : intervention hors des heures d’accueil, rapport écrit.' },
      ],
    },
    prevention: {
      titre: 'Une fois les cafards partis : garder sa maison d’Ormesson-sur-Marne protégée',
      items: [
        { t: 'Le sous-sol rangé', x: 'Étagères plutôt que cartons au sol, congélateur décollé du mur, coin buanderie dégagé : moins de cachettes, moins de risques.' },
        { t: 'Les évacuations', x: 'Un peu d’eau chaque semaine dans les siphons peu utilisés, couvercles sur les regards intérieurs et extérieurs.' },
        { t: 'Les achats', x: 'Déballer les courses à l’entrée, sortir les cartons, inspecter tout électroménager d’occasion avant de l’installer.' },
        { t: 'La cuisine', x: 'Aliments en bocaux, gamelles rangées le soir, dessous du four et du lave-vaisselle nettoyés de temps en temps.' },
        { t: 'Le contrôle', x: 'Un piège collant derrière le réfrigérateur et un au sous-sol : vous verrez tout de suite si une blatte revient.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Ormesson-sur-Marne (94490) : notre société de désinsectisation, 7 jours sur 7',
      paras: [
        'Des blattes qui sortent en plein jour, une cuisine envahie avant de recevoir la famille, des cafards dans la chambre d’un enfant, un commerce à la veille d’une inspection : ces **urgences** passent en priorité dans notre planning, chaque jour de la semaine.',
        'Un appel au **07 68 07 72 19** ou une photo sur WhatsApp, et nous vous donnons un tarif et un horaire. Notre **exterminateur de cafards** arrive de Saint-Maurice avec gel, pulvérisateur et appareil à vapeur, pour traiter la maison dès la première visite.',
      ],
    },
    mairieNote: 'À Ormesson-sur-Marne, les cafards d’une maison sont l’affaire de son propriétaire ou de son occupant. En copropriété, une infestation des parties communes se signale d’abord au syndic ; si rien n’est fait et que la salubrité de l’immeuble est en cause, la mairie peut être sollicitée.',
  },
}

export default fiche
