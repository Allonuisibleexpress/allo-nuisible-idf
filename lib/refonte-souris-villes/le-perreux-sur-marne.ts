import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris au Perreux-sur-Marne (refonte du 18/12/2026). Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/le-perreux-sur-marne.txt et infos.py ; faits sur la souris : lib/refonte-souris-commun.ts.
const GEO = geo('94058', 'Le Perreux-sur-Marne')
const WIKI = wiki('Le Perreux-sur-Marne', 'bords de Marne, inondation de 1910, habitat, lotissement du Parc, desserte, nom')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Au Perreux-sur-Marne, la souris vit au rythme des maisons : vide sanitaire d’une villa des bords de Marne, cave d’un pavillon du sud bâti sur d’anciens terrains inondables, garage du Parc du Perreux, réserve d’un commerce près de la mairie. Nous trouvons son gîte et le trou qui lui sert d’entrée, la capturons, puis fermons la maison derrière elle.',
  societe: {
    titre: 'Société de dératisation au Perreux-sur-Marne (94170) : une ville de maisons face à la Marne',
    paras: [
      'On l’appelle la « Perle de l’Est parisien » : la ville longe la **Marne**, dont le lit marque sa limite orientale et méridionale (Wikipédia). **35 260 habitants** y vivent sur **3,96 km²** (Insee). *Petrosa*, « la pierreuse » : c’est ainsi que des moines de Saint-Maur auraient désigné le site, pour la nature de son sol. Le Perreux a grandi à partir des années 1860 avec le chemin de fer : des Parisiens aisés y ont bâti **pavillons et villas**, en particulier dans le sud, sur des terrains libres mais inondables, proches de la gare.',
      'Ce passé se lit encore dans le logement : **29,1 %** de maisons individuelles en 2023 (Wikipédia), avec caves, sous-sols, garages, vides sanitaires et jardins. La souris domestique y entre par une fente de **6 mm**, garnit son nid de papier, de tissu ou d’isolant, sans chercher à boire, l’eau de ses aliments lui suffisant (université de Californie). Voilà pourquoi notre **société de dératisation** fait d’abord le tour du bâti, du soupirail à la toiture, avant de poser le moindre piège.',
      'Chaque jour de la semaine, nos techniciens **Certibiocide** rejoignent Le Perreux depuis **Saint-Maurice**. Côté rats, berges et regards, voyez la [dératisation au Perreux-sur-Marne](/deratisation/le-perreux-sur-marne) ; pour une maison ou un appartement saturé d’objets où les souris nichent dans les piles, le [nettoyage Diogène au Perreux-sur-Marne](/nettoyage-diogene/le-perreux-sur-marne) précède parfois le piégeage.',
    ],
  },
  chiffres: [
    { valeur: '29,1 %', texte: 'des logements du Perreux sont des maisons individuelles (Wikipédia, 2023) : chaque maison apporte sa cave, son garage ou son vide sanitaire, chemins possibles du jardin à la cuisine.', source: WIKI },
    { valeur: '1/4', texte: 'de la commune était sous l’eau lors de la crue de janvier 1910, pendant plusieurs semaines (Wikipédia) : les terrains bas du sud gardent des caves fraîches, refuges discrets pour les rongeurs.', source: WIKI },
    { valeur: '9 m', texte: 'environ : la distance que la souris franchit rarement depuis son nid (université de Californie). Aperçue dans le cellier, elle loge dans la maison ou juste contre elle.', source: UC_IPM_SOURIS },
    { valeur: '18 à 21 jours', texte: 'de gestation, puis 5 ou 6 semaines pour que les petits deviennent adultes, selon l’université de Californie : entrée au garage en octobre, une femelle a des descendants avant Noël.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris au Perreux-sur-Marne : des berges au Parc, cinq paysages à surveiller',
    intro: 'Entre la Marne, qui ferme la ville à l’est et au sud, et la RN 34 qui la traverse au nord, Le Perreux juxtapose des berges, des terrains bas autrefois inondés, un ancien domaine de château loti en pavillons, un centre commerçant et des rues de villas anciennes. Ces cinq paysages offrent à la souris des abris et des portes d’entrée qui diffèrent.',
    zones: [
      {
        nom: 'Les berges de la Marne, côté maisons',
        texte: 'Le long de la rive, on passe du **pont de Bry** à la **passerelle de Bry**, qui a résisté à la crue de 1910 (Wikipédia). Les maisons qui regardent l’eau ont jardin, sous-sol et soupiraux. La souris domestique ne vient pas de la rivière : elle n’a pas besoin de boire. Elle vient du jardin, des haies et des abris, puis entre par une grille d’aération ou un seuil de garage. Sur ces terrains, nous faisons aussi la part du rat, plus lié à l’eau : la taille des crottes et des trous tranche.',
        photo: photoVille('le-perreux-sur-marne', 'ile-des-loups-ponton.jpg', 'Ponton sur la Marne gonflée par la crue, avec l’île des Loups en face, au Perreux-sur-Marne', 'Un **ponton face à l’île des Loups**, Marne en crue : quand l’eau monte, ce sont les sous-sols des maisons de la rive qu’il faut surveiller.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Loups_-_Le_Perreux-sur-Marne_(FR94)_-_2021-02-07_-_1.jpg'),
      },
      {
        nom: 'Les terrains bas du sud, inondés en 1910',
        texte: 'Lors de l’hiver 1910, la Marne a recouvert le quart du territoire communal pendant des semaines, et l’eau ne s’est retirée que fin février (Wikipédia). Les quartiers les plus touchés, comme la **Maltournée**, sont ceux que les Parisiens avaient lotis en pavillons près de la gare. Ces maisons ont en général cave et vide sanitaire. Après de fortes pluies, un sous-sol qui prend l’humidité incite ses occupants à remonter. Le traitement commence là : contrôle des soupiraux, des regards et des traversées de canalisations, puis fermeture au grillage fin ou au mortier.',
        photo: photoVille('le-perreux-sur-marne', 'crue-1910-zones-inondees.jpg', 'Carte ancienne des quartiers du Perreux-sur-Marne recouverts par la crue de janvier 1910', 'La **carte des zones inondées en 1910** : dans ces secteurs bas, les pavillons ont gardé des caves fraîches où une souris passe l’hiver.', 'Georges Le Gars', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Crue_de_janvier_1910,_Le_Perreux,_zones_inond%C3%A9es.jpg'),
      },
      {
        nom: 'Le Parc du Perreux, l’ancien domaine du château',
        texte: 'Au cœur de la ville, le **Parc** occupe l’ancien domaine du château du Perreux, réduit aujourd’hui à une seule aile ; une centaine de pavillons s’y partagent les anciennes terres, et l’accès des voitures y est régulé (Wikipédia). Le contrôle des véhicules n’arrête pas un rongeur : grands jardins, haies, dépendances, garages et caves forment un ensemble continu où la souris passe d’une propriété à l’autre. Nous traitons la maison, puis conseillons d’en parler aux voisins, car une souris piégée chez vous peut être remplacée par celle d’à côté.',
        photo: photoVille('le-perreux-sur-marne', 'avenue-du-chateau.jpg', 'Grilles et arbres le long de l’avenue du Château, dans le Parc du Perreux', 'L’**avenue du Château**, dans le Parc : derrière les grilles, jardins et haies se suivent, et les souris passent de l’un à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Ch%C3%A2teau_-_Le_Perreux-sur-Marne_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'Le centre, la mairie et la gare du RER E',
        texte: 'Le centre-ville rassemble l’**hôtel de ville**, où une bibliothèque existait dès 1887, et le conservatoire, installé dans des locaux du centre. La gare **Nogent - Le Perreux**, sur le RER E, se trouve à l’ouest du centre, en limite avec Nogent (Wikipédia). Dans un centre comme celui-ci, les immeubles en copropriété partagent caves, cours et locaux à poubelles, et les boutiques alimentaires ont des réserves. Une souris installée sous le plancher d’un commerce monte vers les logements par les gaines. Pour les caves et les cours, nous convenons du traitement avec le syndic ; pour une boutique, nous venons avant l’ouverture.',
        photo: photoVille('le-perreux-sur-marne', 'hotel-de-ville.jpg', 'L’hôtel de ville du Perreux-sur-Marne au bout de son allée bordée d’ifs', 'L’**hôtel de ville** et son allée d’ifs : autour, immeubles et commerces partagent caves et réserves, terrain de chasse des souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Le_Perreux-sur-Marne_(FR94)_-_2021-03-21_-_1.jpg'),
      },
      {
        nom: 'Villas anciennes, ruelles et murs de clôture',
        texte: 'Le Perreux garde des rues de **villas** de la fin du XIXe siècle et du début du XXe, certaines ornées dans le style Art nouveau, et des passages étroits entre murs de clôture. Ces maisons ont des murs de moellons, des caves, des planchers sur vide sanitaire et des combles parfois peu isolés. Un joint qui s’effrite, une pierre qui bouge, un plancher disjoint : la souris passe par là. Nous inspectons à la lampe les soubassements et les combles, puis rebouchons au mortier, à la fibre d’inox ou au grillage, en respectant le bâti ancien.',
        photo: photoVille('le-perreux-sur-marne', 'rue-des-cent-marches.jpg', 'La rue des Cent-Marches, ruelle étroite entre deux rangées de grilles, au Perreux-sur-Marne', 'La **rue des Cent-Marches**, étroite et bordée de clôtures : au pied des murs et des grilles, les souris circulent de jardin en jardin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Cent_Marches_-_Le_Perreux-sur-Marne_(FR94)_-_2021-03-20_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'La souris au Perreux-sur-Marne : l’animal et trois indices à repérer',
    intro: 'Discrète, la souris s’active surtout au crépuscule et dans les heures qui précèdent le lever du jour, note l’université du Nebraska. Dans une maison du Perreux, on la découvre plutôt par ses traces, au cellier, au garage ou dans un placard de cuisine. Voici à quoi elles ressemblent ; une photo envoyée par WhatsApp nous permet de confirmer.',
    items: [
      {
        nom: 'Mus musculus, la souris des maisons',
        texte: 'Elle mesure **13 à 18 cm** en comptant une queue de **7,5 à 10 cm** (université de Californie) et pèse **11 à 30 g** (Wikipédia). Agile, elle grimpe aux crépis rugueux, saute à **25 cm** environ et se glisse par **6 mm** (université du Nebraska). Ses grandes oreilles et ses pattes fines la distinguent d’un jeune rat ([rat ou souris : les différences](/blog/rat-ou-souris-comment-reconnaitre)).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** : au Perreux, elle passe l’hiver au sous-sol d’un pavillon et sort le soir explorer la cuisine.' },
      },
      {
        nom: 'Les crottes, en traînées le long des murs',
        texte: 'Des bâtonnets noirs de **3 à 6 mm**, dont un animal produit **50 à 75** chaque jour selon l’université du Nebraska, sur les étagères du cellier, derrière le congélateur, dans les tiroirs. Elles se ramassent avec précaution : pour Santé publique France, la souris compte parmi les rongeurs qui hébergent la **leptospirose** ; l’université de Californie y ajoute la **chorioméningite lymphocytaire** ([leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention)).',
        photo: { ...PH_CROTTES, legende: 'Pièces de 10 et 20 centimes posées à côté de **crottes de souris** : c’est cette échelle qui nous fait trancher entre souris et rat sur votre photo.' },
      },
      {
        nom: 'Le nid, au fond d’un meuble ou d’un carton',
        texte: 'Papier déchiqueté, laine de verre arrachée, tissu effiloché roulés en boule : c’est le nid. On le trouve derrière la plinthe d’un meuble de cuisine, dans un carton de cave, au fond d’un placard à chaussures ou dans l’isolant des combles. Une **odeur musquée** persistante et des emballages percés complètent le tableau ([que faire d’une souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Fond de placard, pied de cloison, **crottes** alignées : dans une maison du Perreux, ce recoin et le dessous de l’évier passent en premier.' },
      },
      {
        nom: 'Les entrées dans la maçonnerie',
        texte: 'Joint de moellon dégradé, fissure de soubassement, grille de vide sanitaire rouillée, trou autour d’un tuyau d’arrosage, jour sous la porte du garage : une ouverture de **6 mm** suffit. L’université du Nebraska conseille d’y mettre du **cuivre tressé**, de l’**inox en fibre**, une **grille à mailles de 6 mm** ou un **mortier** ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Tapie dans la fente d’une façade, contre une pierre, une **souris** : le genre de passage que nous cherchons au pied des villas anciennes.' },
      },
    ],
  },
  local: {
    titre: 'Le Perreux côté souris : maisons, saisons, résidences secondaires et vie de quartier',
    paras: [
      'Au Perreux, la question des souris est d’abord celle des maisons. Un pavillon offre ce qu’un appartement n’a pas : un sous-sol, un garage, un abri de jardin, un vide sanitaire, des combles. Chacun est une pièce où l’on entre peu, où un carton, un sac de terreau ou une pile de journaux devient un nid. Le jardin, avec ses haies, son composteur et la mangeoire des oiseaux, fournit le reste. Le traitement d’une maison se chiffre sur devis, après le tour complet du bâti.',
      'Météo-France rattache la commune à un climat océanique altéré, aux hivers froids (Wikipédia). Ce froid compte : l’espérance de vie d’une souris passe de moins d’un an en plein air à deux ou trois ans à l’abri (Wikipédia). C’est à l’automne qu’elle cherche une maison, et une fois au chaud elle enchaîne de **cinq à dix portées** annuelles, de cinq ou six petits chacune (université de Californie). Les premiers grattements dans le plafond, en novembre, annoncent rarement une souris seule : mieux vaut agir dès cet indice.',
      'Wikipédia compte **2,3 %** de résidences secondaires et **8,2 %** de logements vacants dans la commune en 2023. Une maison fermée plusieurs semaines, sans bruit ni lumière, est un terrain idéal : au retour, crottes sur le plan de travail, sachets percés dans le placard, laine de verre arrachée au grenier. Avant une longue absence, rangez toute nourriture dans le métal ou le verre et posez un piège témoin contre un mur du cellier ; il vous dira au retour si un visiteur est passé.',
      'La ville compte aussi six écoles maternelles publiques, des collèges, un lycée, une médiathèque, un conservatoire de plus de 600 élèves et le centre des bords de Marne (Wikipédia). Dans ces établissements, cuisines, réserves et locaux techniques demandent un dispositif hors de portée des enfants, et parfois sans raticide : le [piège multicapture Ekomille](/services/deratisation-ecologique) répond à ce besoin. Nous intervenons pendant les vacances ou hors des heures d’ouverture.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris au Perreux-sur-Marne (94170) : quatre temps, de l’avis à distance au contrôle',
    etapes: [
      { t: 'Un premier avis à distance', x: 'Une photo de crottes, de laine de verre arrachée ou d’un sac de croquettes percé, à envoyer par WhatsApp, ou un appel au **07 68 07 72 19** : l’identification est faite, le traitement chiffré. Appartement : **dès 120 € TTC**. Maison, boutique, immeuble : devis gratuit ([nos tarifs](/tarifs/deratisation)).' },
      { t: 'Le tour complet de la maison', x: 'Du soupirail aux combles : cellier, garage, chaufferie, vide sanitaire, placards de cuisine, coffrages. Le technicien suit crottes et traces jusqu’au nid et repère toutes les brèches de 6 mm et plus, dans la maçonnerie comme autour des tuyaux.' },
      { t: 'Le piégeage sur les trajets', x: 'Sur chaque trajet, deux pièges, mécaniques ou connectés, avec 3 mètres d’écart maximum comme l’indique l’université de Californie ; le long des murs, des plaques engluées ; là où c’est utile, des **boîtiers d’appâtage** verrouillés, chargés d’un biocide professionnel. Sans raticide : le multicapture Ekomille.' },
      { t: 'Fermer, puis vérifier', x: 'Les accès trouvés sont bouchés après les captures : treillis, fibre d’inox, grillage fin ou mortier. Un contrôle suit ; un second passage a lieu si besoin. Le traitement est couvert **un an**, et une attestation est remise pour votre bailleur, votre syndic ou votre assureur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris au Perreux-sur-Marne (94170) : cinq cas du quotidien',
    cas: [
      { t: 'Le pavillon du sud et sa cave fraîche', x: 'Crottes sur l’étagère à conserves, bocal de riz renversé, grattements sous le plancher du salon. La souris vit dans la cave ou le vide sanitaire et monte par le passage d’une canalisation. Pose de pièges en cave et en cuisine, puis fermeture des traversées et doublage de la grille d’aération par un grillage à mailles fines.' },
      { t: 'La villa ancienne aux combles visités', x: 'Bruits de course au-dessus des chambres à la tombée du jour, laine de verre tassée, gaines électriques entaillées. L’université de Californie rappelle qu’une souris qui ronge des fils peut provoquer un incendie. Pièges dans les combles, contrôle des passages en rive de toit et dans les murs de moellons, rebouchage au mortier.' },
      { t: 'La maison du bord de Marne avec jardin', x: 'Composteur ouvert, graines pour les oiseaux, abri de jardin plein de sacs : la souris a trouvé une base. Le traitement porte sur l’abri et la maison ; nous fermons le bas des portes et conseillons sur le rangement. Si les trous sont larges et les crottes grosses, c’est plutôt un rat : voyez la [dératisation au Perreux-sur-Marne](/deratisation/le-perreux-sur-marne).' },
      { t: 'L’appartement en copropriété près de la gare', x: 'La souris arrive par la colonne d’eau ou le coffrage de la cuisine depuis la cave commune. Le traitement du logement s’accompagne du rebouchage des passages ; pour le sous-sol, un courrier au syndic, appuyé par notre constat, permet de traiter l’immeuble entier.' },
      { t: 'La boulangerie ou le traiteur du centre', x: 'Sacs de farine entamés, crottes dans la réserve : le règlement (CE) 852/2004 oblige les exploitants alimentaires à organiser la lutte contre les nuisibles. Postes numérotés, plan, cahier de relevés et justificatif pour le contrôle sanitaire, avec des visites avant l’ouverture.' },
    ],
  },
  quiPaie: {
    titre: 'Traitement des souris au Perreux-sur-Marne : qui doit payer ?',
    paras: [
      'Pour une maison occupée par son propriétaire, le cas est simple : vous décidez et vous payez. En location, le bailleur doit fournir un logement sans nuisibles ni parasites : c’est l’article 6 de la loi du 6 juillet 1989, que service-public.fr reprend dans sa fiche sur le logement décent. Locataire confronté à des souris dès l’arrivée, écrivez au propriétaire, photos datées jointes.',
      'En copropriété, caves, locaux à poubelles, parkings souterrains et gaines relèvent des parties communes : la dératisation y est décidée par le syndic, et son coût figure parmi les charges récupérables auprès des locataires (service-public.fr). Signalez le problème au syndic et à vos voisins : traiter un appartement quand la cave reste occupée ne tient pas.',
      'Commerçant ou restaurateur, vous devez prouver votre plan contre les nuisibles ; une école, une crèche ou une association a intérêt à garder une trace écrite. Notre attestation décrit accès trouvés, zones traitées et dates. Le guide complet : [qui paie les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour déloger des souris d’un appartement au Perreux-sur-Marne ?', a: 'Pour un appartement : **dès 120 € TTC**. Une maison de la cave aux combles, une boutique ou les communs d’un immeuble font l’objet d’un devis gratuit, d’après photo ou visite, arrêté avant le traitement ([tarifs](/tarifs/deratisation)).' },
    { q: 'Des souris un dimanche au Perreux : intervenez-vous en urgence ?', a: 'Oui, 7j/7, le soir et le week-end aussi. Une souris dans une chambre d’enfant, une réserve de boulangerie souillée, des fils rongés dans les combles justifient une intervention rapide. Appelez ou envoyez une photo : un horaire vous est proposé depuis Saint-Maurice.' },
    { q: 'Maison sur les berges : la Marne est-elle responsable de mes souris ?', a: 'Non, la souris domestique n’a pas besoin d’eau à boire (université de Californie) ; elle cherche plutôt la chaleur d’une maison à l’automne, un jardin, une haie, un abri. Les rongeurs qui creusent près de l’eau sont plutôt des rats : voyez la [dératisation au Perreux-sur-Marne](/deratisation/le-perreux-sur-marne).' },
    { q: 'Mon pavillon est dans un secteur inondé en 1910 : la cave favorise-t-elle les souris ?', a: 'Une cave fraîche et calme, encombrée de cartons, est un refuge d’hiver. L’humidité ne l’attire pas en soi, mais un sous-sol peu visité, oui. Rangez sur étagères, en bacs fermés, et vérifiez soupiraux et traversées de tuyaux. Le traitement de la cave se termine par un rebouchage au mortier ou au grillage fin.' },
    { q: 'J’habite le Parc du Perreux : pourquoi les souris passent-elles d’une maison à l’autre ?', a: 'Parce que les jardins s’enchaînent, haies, clôtures et dépendances comprises. Une souris peut passer de chez votre voisin à votre garage en une nuit. Après notre traitement, prévenez les maisons voisines : une action concertée tient plus longtemps qu’une maison traitée seule.' },
    { q: 'Les murs en moellons de ma villa ancienne laissent-ils passer les souris ?', a: 'Oui, si les joints se creusent : une ouverture de 6 mm suffit. Nous inspectons les soubassements, les passages de câbles et de tuyaux, les rives de toiture, puis rebouchons avec du mortier ou de l’inox en fibre, sans abîmer le bâti ancien.' },
    { q: 'Notre résidence secondaire au Perreux reste fermée l’hiver : comment éviter les souris ?', a: 'Avant de partir : aucune nourriture hors du métal ou du verre, poubelles vidées, sacs de graines retirés du garage, ouvertures de plus de 6 mm bouchées. Laissez un piège témoin contre un mur du cellier. Si vous trouvez des crottes au retour, envoyez-nous une photo avant de nettoyer.' },
    { q: 'Des souris dans la cave commune de notre copropriété près de la gare : qui contacter ?', a: 'Écrivez au syndic en joignant des photos, puisque la cave fait partie des communs. Videz votre box de tout ce qui ferait un nid et mettez la nourriture en boîtes closes. Seul un traitement de tout le sous-sol, commandé par le syndic, coupe la route des gaines.' },
    { q: 'Je tiens un commerce alimentaire dans le centre du Perreux : quelles obligations ?', a: 'Le règlement (CE) 852/2004 oblige tout exploitant alimentaire à maîtriser les nuisibles par des procédures : emplacement des postes, contrôles, registre, preuves à montrer à l’inspecteur. Nos visites se calent avant ou après vos heures de vente, attestation à la clé.' },
    { q: 'Mon abri de jardin est plein de crottes : faut-il traiter aussi la maison ?', a: 'L’un mène en général à l’autre : la souris fait la navette entre l’abri, le garage et la cuisine. Nous contrôlons les deux. Dans l’abri, rangez graines et terreau en bidons fermés, surélevez les sacs, bouchez les interstices au grillage fin plutôt qu’à la paille de fer, qui rouille.' },
    { q: 'Puis-je relâcher une souris capturée vivante sur les bords de Marne ?', a: 'Ce n’est pas une solution : l’université de Californie indique qu’une souris lâchée à quelque 800 mètres retrouve encore sa route, et les berges du Perreux sont bordées de maisons. Capturer vivant ne sert que si l’on referme la maison aussitôt.' },
    { q: 'L’école ou la crèche de mon enfant a des souris : quelle méthode utilisez-vous ?', a: 'Une méthode adaptée aux enfants : pièges et postes fermés à clé hors de portée, ou multicapture sans raticide (Ekomille), et des interventions hors des heures d’accueil. La décision revient à l’établissement ou à son gestionnaire, à qui nous remettons un compte rendu.' },
    { q: 'Comment savoir si les petites crottes du cellier sont celles d’une souris ?', a: 'Des crottes de 3 à 6 mm, sombres, regroupées le long des murs ou au fond des étagères : c’est très probablement une souris (50 à 75 crottes quotidiennes selon l’université du Nebraska). Un rat laisse des crottes nettement plus longues ; photographiez-les près d’une pièce et nous tranchons ([crottes de rat ou de souris : le guide](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).' },
    { q: 'Des bruits dans le plafond la nuit : souris ou autre animal ?', a: 'Une souris est probable : l’université du Nebraska compte jusqu’à 40 sorties quotidiennes, concentrées en début de nuit et avant le jour. Nous cherchons ses passages dans les combles et les doublages, posons les pièges sur ses trajets et fermons ensuite ses entrées.' },
    { q: 'Comment nettoyer le cellier après des souris ?', a: 'Les centres américains de contrôle des maladies conseillent : fenêtres ouvertes une demi-heure, gants enfilés, Javel diluée à raison d’un volume pour neuf d’eau pulvérisée sur les souillures, cinq minutes de contact, puis essuyage au papier, aussitôt mis en sac fermé. Pas de balai, pas d’aspirateur.' },
    { q: 'Une souris peut-elle abîmer la voiture ou l’électricité du garage ?', a: 'Oui pour l’électricité : en rongeant l’isolant des câbles, elle crée un risque d’incendie signalé par l’université de Californie. Dans un garage, le tableau électrique, les câbles et tout ce qui est stocké au sol méritent une vérification. Nous signalons les dégâts repérés ; un électricien se charge des réparations.' },
    { q: 'Les répulsifs à ultrasons vendus en magasin fonctionnent-ils ?', a: 'Très peu, juge l’université de Californie ([ce que nous en pensons](/blog/ultrasons-anti-rongeurs-efficaces)). Même chose pour la paille de fer, qui rouille. Ce qui marche : trouver le nid, piéger sur les trajets et fermer les accès.' },
    { q: 'Combien de temps pour se débarrasser des souris dans une maison ?', a: 'Selon le nombre de souris et d’accès. Les pièges capturent dès les premières nuits, alors que l’appât des postes demande plusieurs jours, précise l’université de Californie. Nous revenons vérifier, avec un second passage si besoin ; une maison bien refermée reste ensuite protégée.' },
    { q: 'Travaillez-vous aussi dans les villes qui bordent Le Perreux ?', a: 'Bien sûr. [Nogent-sur-Marne](/souris/nogent-sur-marne) partage avec Le Perreux la gare Nogent - Le Perreux ; le Val de Fontenay, à [Fontenay-sous-Bois](/souris/fontenay-sous-bois), touche la commune ; [Bry-sur-Marne](/souris/bry-sur-marne) se trouve sur la rive opposée, au bout du pont de Bry. Le reste du [Val-de-Marne](/souris/val-de-marne) est couvert aussi.' },
    { q: 'Que prévoit la garantie ? Comment avoir un devis ?', a: 'Les lieux traités restent couverts **un an** : en cas de retour, nous revenons faire le constat et reprendre le traitement. Devis gratuit par téléphone au **07 68 07 72 19** ou sur photo WhatsApp ; véhicule sans logo sur demande.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris au Perreux-sur-Marne (94170) : sept choses à savoir',
      points: [
        '**Dès 120 € TTC** en appartement ; maison, commerce ou parties communes : devis offert ([nos tarifs](/tarifs/deratisation)).',
        '**Une fente de 6 mm** lui suffit : chaque entrée trouvée est fermée après les captures.',
        '**Son nid est à quelques mètres** de l’endroit où vous la voyez, rarement à plus de 9 mètres.',
        '**En maison**, le contrôle va du vide sanitaire aux combles, garage et abri compris.',
        '**En copropriété**, caves et locaux à poubelles relèvent du syndic.',
        '**Pièges, plaques, postes fermés à clé**, ou multicapture sans raticide pour les écoles et les jardins.',
        '**Disponibles 7j/7**, y compris soirs et week-ends ; intervenants Certibiocide ; un an de garantie.',
      ],
    },
    barometre: 'Rien n’est inventé ici : mesures, portées et rayon d’action de la souris viennent de publications universitaires (Californie, Nebraska) et de Santé publique France ; les données sur la ville, de l’Insee et de Wikipédia. Nos méthodes complètes : [souris en Île-de-France](/services/souris).',
    interventionNote: 'Un cas réel suivi de bout en bout : [le récit d’une capture à la glu, à Paris 11e](/blog/souris-plaque-engluee-paris-11). Pour une maison prêtée ou louée en saison : [souris, piège à glu et gîte de location](/blog/souris-piege-glu-gite-location).',
    methodes: {
      titre: 'Pièges, postes, multicapture et rebouchage : nos méthodes contre les souris au Perreux',
      intro: 'Une villa aux combles visités, une cave de pavillon, une réserve de commerce et une école réclament chacun leur dispositif. Voici ce que notre dératiseur emporte pour l’élimination des souris, et quand il s’en sert.',
      items: [
        { t: 'Pièges classiques ou connectés', x: 'Posés en binôme sur les trajets, à 3 mètres au plus. Les connectés préviennent d’une capture, pratique dans une résidence secondaire ou une cave peu visitée.' },
        { t: 'Plaques engluées', x: 'Le long des murs, sur le passage de la souris, contrôlées à chaque visite, uniquement là où ni enfant ni animal ne peut les atteindre.' },
        { t: 'Boîtes d’appâtage sous clé', x: 'Garnies par un technicien **Certibiocide** d’un produit biocide professionnel, qui agit en plusieurs jours. Utiles en sous-sol et en parties communes.' },
        { t: 'Multicapture Ekomille', x: 'Sans aucun raticide, le [piège Ekomille](/services/deratisation-ecologique) convient aux écoles, aux crèches, aux potagers et aux foyers avec animaux.' },
        { t: 'Rebouchage des accès', x: 'Cuivre tressé, laine d’inox, grillage de 6 mm ou mortier, comme le recommande l’université du Nebraska, selon que le mur est en moellons ou en parpaing.' },
      ],
    },
    pourquoi: {
      titre: 'Souris au Perreux-sur-Marne : pourquoi faire appel à notre société de dératisation',
      items: [
        { t: 'Un prix connu avant de venir', x: 'Le montant vous est donné avant le déplacement : dès 120 € TTC pour un appartement, devis pour le reste.' },
        { t: 'Un vrai tour du bâti', x: 'De la cave au grenier : le traitement porte sur le nid et les entrées, pas seulement sur la pièce où la souris s’est montrée.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, la certification exigée pour les produits biocides professionnels.' },
        { t: 'Des entrées refermées', x: 'Rebouchage après les captures, adapté à la maçonnerie, afin qu’aucune autre souris ne reprenne le chemin.' },
        { t: 'Une attestation claire', x: 'Pour le syndic, le bailleur, l’assureur ou le contrôle d’hygiène.' },
        { t: 'Disponibles, même en urgence', x: 'Une équipe partie de Saint-Maurice chaque jour, voiture banalisée possible.' },
      ],
    },
    attente: {
      titre: 'En attendant le dératiseur au Perreux : bons réflexes et faux pas',
      faire: [
        'Mettre à l’abri riz, farine, gâteaux secs et croquettes, en **bocaux ou boîtes métalliques**.',
        'Retirer du garage les **sacs de graines** et de terreau ouverts.',
        'Prendre une photo des **crottes**, une pièce posée à côté pour l’échelle.',
        'Tenir un petit relevé : **quelle pièce, quelle heure**.',
        'Dégager l’accès à la **cave**, au vide sanitaire, au garage et aux combles.',
      ],
      eviter: [
        'Nettoyer les **crottes** au balai ou à l’aspirateur.',
        'Combler les trous **en avance** : c’est par eux que nous remontons au nid.',
        'Disperser des **granulés** achetés en jardinerie dans la maison.',
        'Laisser la **mangeoire** des oiseaux pleine contre la façade.',
        'Miser sur un **répulsif à ultrasons**.',
      ],
      note: 'Pour poser un piège en attendant notre venue : [où poser un piège à souris](/blog/ou-poser-piege-a-souris).',
    },
    tarifsIntro: 'Trois éléments font le prix au Perreux-sur-Marne : le lieu (appartement, maison de la cave aux combles, boutique, communs d’immeuble), le nombre de pièces visitées par la souris et les brèches à fermer. Appartement : dès 120 € TTC. Le reste : devis gratuit.',
    garantie: {
      titre: 'Le Perreux-sur-Marne : que se passe-t-il si la souris revient ?',
      paras: [
        'Si une souris réapparaît, c’est en général par une entrée qui n’avait pas pu être fermée : derrière un meuble encastré, sous un plancher, dans un mur mitoyen, ou depuis la maison voisine.',
        'Durant **douze mois**, chaque retour dans les lieux prévus au devis donne lieu à une nouvelle visite : constat, recherche du passage, reprise du traitement. Quand la souris vient d’un voisin ou des communs, notre compte rendu écrit appuie votre démarche.',
      ],
    },
    pros: {
      titre: 'Souris chez les professionnels du Perreux-sur-Marne : un suivi sur mesure',
      intro: 'Marchandises abîmées, câbles rongés, parents inquiets ou contrôle d’hygiène : pour un professionnel, une souris a un coût. Nous adaptons le suivi à chaque lieu.',
      items: [
        { t: 'Boulangeries, traiteurs et restaurants', x: 'Plan des postes, cahier de suivi et attestation, visites hors service, pour satisfaire au règlement 852/2004.' },
        { t: 'Écoles, crèches et équipements culturels', x: 'Dispositif hors de portée, option sans raticide, interventions hors des heures d’accueil.' },
        { t: 'Syndics de copropriété', x: 'Caves, locaux à poubelles et parkings traités en une fois, compte rendu par zone.' },
        { t: 'Cabinets et bureaux', x: 'Faux plafonds, réserves et coins cuisine traités en dehors des heures de travail.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : garder votre maison du Perreux à l’abri des souris',
      items: [
        { t: 'La maçonnerie', x: 'Chaque automne, inspectez soubassements, grilles d’aération et passages de tuyaux ; rebouchez toute ouverture de 6 mm.' },
        { t: 'Le jardin', x: 'Composteur fermé, mangeoire éloignée de la façade, bois de chauffage stocké loin des murs.' },
        { t: 'Le garage et l’abri', x: 'Graines, croquettes et terreau en bidons fermés, sacs surélevés.' },
        { t: 'La cave', x: 'Des rayonnages et des caisses étanches, pas de carton à même le sol.' },
        { t: 'Le piège témoin', x: 'Un piège contre un mur du cellier ou du garage signale une visite avant qu’une famille ne s’installe.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris au Perreux-sur-Marne (94170) : un exterminateur joignable 7j/7',
      paras: [
        'Une souris qui traverse la chambre des enfants, une boulangerie à la veille d’un contrôle, des fils entaillés dans les combles : ces **urgences** sont traitées en priorité, soirs et week-ends compris.',
        'Téléphonez au **07 68 07 72 19** ou envoyez une image sur WhatsApp ; tarif et horaire vous sont communiqués sans attendre. Le technicien part de Saint-Maurice avec son matériel de capture et de rebouchage, et lance l’élimination dès sa première visite.',
      ],
    },
    mairieNote: 'Au Perreux-sur-Marne, des souris en copropriété se signalent d’abord au syndic. Si une maison abandonnée, un terrain en friche ou un voisin négligent entretient le problème sans réagir, il reste possible d’alerter la mairie sur ce problème d’hygiène.',
  },
}
export default fiche
