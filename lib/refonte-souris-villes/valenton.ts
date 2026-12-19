import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Valenton (refonte du 19/12/2026). Faits sur la ville : infos.py et dossier
// maquettes/outils/derat-blocs/dossiers/valenton.txt (extrait Wikipédia) ; faits sur la souris : lib/refonte-souris-commun.ts.
// Chiffres de surface (84 ha d’espaces verts, 26,88 ha de la Plage bleue, 600 logements du Val Pompadour) absents de l’extrait
// Wikipédia (seulement dans le texte de la page dératisation) : écartés.
// Voisines : rubrique « Communes limitrophes » vide. Retenues car confirmées par un dossier : Créteil (« Valenton au sud »),
// Choisy-le-Roi (« Valenton et Villeneuve-Saint-Georges au sud-est »), Villeneuve-Saint-Georges (Tourelles « limitrophe avec
// Villeneuve-Saint-Georges »). Limeil-Brévannes et Bonneuil-sur-Marne non confirmées : écartées.
// Photos : 4 inédites (parc de la Plage bleue n° 08, cour du presbytère, petit pavillon de la Tourelle, station du Câble 1) ;
// 1 reprise faute d’autre photo du triage (talus de friches, déjà sur la page cafards).
const GEO = geo('94074', 'Valenton')
const WIKI = wiki('Valenton', 'quartiers, parc de la Plage bleue, histoire, bombardement de 1944, triage, usine Seine-Amont, zones d’activités, Câble 1, climat')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Barres HLM de la Lutèce tournées vers le parc de la Plage bleue, maisons du Coteau et des Tourelles, logements récents du Val Pompadour, restaurants et moyennes surfaces du Champ-Saint-Julien : sur un peu plus de 5 km², Valenton juxtapose des abris très différents pour la souris domestique. Notre méthode : remonter la piste jusqu’au nid, piéger sur l’itinéraire nocturne, puis murer chaque fente de 6 mm.',
  societe: {
    titre: 'Société de dératisation à Valenton (94460) : huit quartiers, huit façons d’héberger une souris',
    paras: [
      'Selon l’Insee, **14 406 habitants** se partagent les **5,31 km²** de Valenton. Wikipédia y décrit huit quartiers aux visages tranchés : le **Fonx** et le **centre-ville**, commerçants ; la **Lutèce**, cité de logements sociaux en lisière de la **Plage bleue** ; le **Coteau**, sur le plateau, et les **Tourelles**, sur son flanc, tous deux pavillonnaires ; les **Polognes**, à l’est du Coteau ; le **Champ-Saint-Julien**, zone commerciale ; et le **Val Pompadour**, en pleine expansion. S’y ajoutent, au nord, un site de transport combiné rail-route et l’usine d’assainissement **Seine-Amont**, ainsi qu’un triage ferroviaire.',
      'La souris domestique se moque des frontières de quartier. Il lui faut trois choses : une fissure de **6 mm** à peine, des matériaux à mettre en charpie (carton, laine de verre, chiffon) et de quoi grignoter. L’université de Californie précise qu’elle se passe d’eau libre et reste cantonnée autour de son nid, à moins de **9 mètres** d’ordinaire. Toute la méthode de notre **société de dératisation** découle de ce trait : trouver le nid, puis barrer l’itinéraire que l’animal emprunte nuit après nuit.',
      'L’équipe, titulaire du **Certibiocide**, part de **Saint-Maurice** et tourne 7j/7, y compris en soirée et le week-end. Si le visiteur est un rat (crottes bien plus grosses, terriers, galeries), reportez-vous à la [dératisation à Valenton](/deratisation/valenton). Pour un logement encombré jusqu’au plafond où les souris ont fait leur nid dans les piles, un [nettoyage Diogène à Valenton](/nettoyage-diogene/valenton) peut s’imposer avant la pose des pièges.',
    ],
  },
  chiffres: [
    { valeur: '2 711 hab/km²', texte: 'à Valenton d’après l’Insee : entre les immeubles restent des jardins, des parcs et des friches, terrain des allers-retours de la souris entre dehors et dedans.', source: GEO },
    { valeur: '274 sur 518', texte: 'immeubles de Valenton totalement ou partiellement détruits lors des bombardements de 1944 sur la gare de triage voisine (Wikipédia) : la ville a dû relever une bonne part de ses bâtiments, ce qui explique un parc d’âges très mêlés.', source: WIKI },
    { valeur: '5 à 6 semaines', texte: 'suffisent à une jeune souris pour devenir adulte et se reproduire à son tour, selon l’université de Californie : une colonie s’installe en un hiver.', source: UC_IPM_SOURIS },
    { valeur: '25 cm', texte: 'environ : le bond vertical dont la souris est capable, mesuré par l’université du Nebraska. Marche, rebord de placard ou plinthe ne font pas obstacle.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Valenton : de la Plage bleue au Val Pompadour, cinq secteurs passés au crible',
    intro: 'Les huit quartiers cités par Wikipédia se regroupent, pour la souris, en cinq ensembles : la **Lutèce** et la **Plage bleue**, le **centre-ville** et le **Fonx**, le **plateau** du Coteau, des Polognes et des Tourelles, le **Val Pompadour**, et le **Champ-Saint-Julien** avec les zones d’activités et le triage.',
    zones: [
      {
        nom: 'Lutèce : la cité et le parc départemental',
        texte: 'La **Lutèce** est composée surtout de logements sociaux et HLM, en bordure du **parc départemental de la Plage bleue** (Wikipédia). Le parc occupe une ancienne terre maraîchère, devenue carrière de sablon puis mosaïque de bassins nourris par la nappe ; un plan d’eau y a servi de baignade avant sa fermeture en 1979, et le département y a créé le parc à partir de 1987. Pelouses et massifs d’un côté, caves et locaux à conteneurs de l’autre : la souris fait la navette. Le traitement des sous-sols se coordonne avec le bailleur.',
        photo: photoVille('valenton', 'parc-de-la-plage-bleue.jpg', 'Le parc départemental de la Plage bleue à Valenton, avec son plan d’eau', 'Le **plan d’eau de la Plage bleue** et ses rives : un cadre de promenade où la souris reste dehors tant que les restes de pique-nique ne l’attirent pas vers les immeubles voisins.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_d%C3%A9partemental_de_la_Plage-Bleue_08.jpg'),
      },
      {
        nom: 'Le centre-ville et le Fonx',
        texte: 'Commerces, appartements et **marché principal** se concentrent au **centre-ville** ; quant au **Fonx**, Wikipédia lui attribue des commerces et une école élémentaire. Valenton garde aussi des bâtiments anciens, comme l’**église Notre-Dame-de-l’Assomption**, construite puis remaniée selon Wikipédia. Arrière-boutiques, réserves de commerces de bouche, caves d’immeubles, dépendances anciennes : la souris y circule par les sous-sols et les gaines. Pour un commerce, nous passons hors des heures d’ouverture.',
        photo: photoVille('valenton', 'cour-du-presbytere.jpg', 'Cour du presbytère de Valenton, toit d’ardoise et grands arbres', 'La **cour du presbytère**, son toit d’ardoise et ses grands arbres : dans le bâti ancien de Valenton, greniers et dépendances offrent des recoins tranquilles où une souris peut installer son nid.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Presbyt%C3%A8re_-_Valenton_(FR94)_-_2022-05-11_-_2.jpg'),
      },
      {
        nom: 'Le Coteau, les Polognes et les Tourelles',
        texte: 'Sur le plateau, le **Coteau** mêle pavillons et quelques immeubles ; les **Polognes**, à l’est, comptent des logements sociaux ; les **Tourelles**, sur le flanc du Coteau et en limite de Villeneuve-Saint-Georges, sont pavillonnaires (Wikipédia). D’une rue à l’autre, on passe donc du garage et du vide sanitaire à la cave d’immeuble partagée. Haies, potagers et abris de jardin donnent à la souris un camp de base dehors ; l’automne venu, elle cherche le sous-sol chauffé le plus proche.',
        photo: photoVille('valenton', 'petit-pavillon-tourelle.jpg', 'Le petit pavillon classé dit la Tourelle à Valenton', 'Le **petit pavillon classé dit la Tourelle** : maçonneries anciennes et abords plantés, le genre d’endroit où chaque joint ouvert au ras du sol mérite un coup de lampe.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Petit_Pavillon_Tourelle_-_Valenton_(FR94)_-_2022-05-11_-_1.jpg'),
      },
      {
        nom: 'Le Val Pompadour et ses logements neufs',
        texte: 'À la différence des parties villeneuvoise et cristolienne de Pompadour, le **Val Pompadour** valentonnais est un quartier d’habitations, en pleine expansion selon Wikipédia, avec, pour le relier, le RER D en gare de **Créteil-Pompadour**, le Trans-Val-de-Marne et des bus. Un premier quartier d’habitat individuel y voit le jour en 1936 ; la ZAC du Val Pompadour y ajoute aujourd’hui des logements neufs. Bâtiment récent ne veut pas dire étanche : passages de gaines mal calfeutrés, portes de parking, locaux à vélos laissent filer une souris vers les étages.',
        photo: photoVille('valenton', 'station-cable.jpg', 'La station Valenton du téléphérique Câble 1', 'Une **station du Câble 1** à Valenton : nouvelles liaisons, nouveaux chantiers et nouveaux bâtiments, que nous inspectons dès les premières traces de souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Station_Valenton_C%C3%A2ble_IdF_Ligne_1_-_Valenton_(FR94)_-_2025-12-17_-_1.jpg'),
      },
      {
        nom: 'Le Champ-Saint-Julien, les zones d’activités et le triage',
        texte: 'Moyennes surfaces, entreprises, tables de restaurant : voilà le **Champ-Saint-Julien**, accolé au quartier Nord de Villeneuve-Saint-Georges. Wikipédia compte **onze zones d’activités** sur la commune, où ressortent commerce, transport et services, administration publique et construction, ainsi qu’un **triage** ferroviaire toujours en place. Quais de livraison, palettes, cartons, cuisines professionnelles : ces lieux exigent un suivi organisé, avec dispositif numéroté et registre, pour satisfaire aux règles d’hygiène alimentaire.',
        photo: photoVille('valenton', 'friches-gare-de-triage.jpg', 'Friches en talus au-dessus des voies ferrées du triage de Valenton', 'Les **talus du triage**, vus depuis la Plage bleue : friches et broussailles abritent une petite faune, et les bâtiments d’activité voisins doivent fermer leurs accès au ras du sol.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_triage_de_Valenton_@_Parc_d%C3%A9partemental_de_la_Plage-Bleue_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Repérer une souris à Valenton : quatre photos pour reconnaître l’animal et ses traces',
    intro: 'Sortie surtout à la tombée du jour et dans la dernière partie de la nuit (université du Nebraska), la souris laisse plus d’indices qu’elle ne se montre : un placard sali dans un appartement de la Lutèce, un sac de graines percé au fond d’un garage du Coteau. Rapprochez ce que vous voyez des photos ci-dessous ; au moindre doute, envoyez-nous un cliché.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Du museau au bout de la queue, **13 à 18 cm**, la queue seule comptant pour **7,5 à 10 cm** ; sur la balance, **11 à 30 g** (sources : université de Californie, Wikipédia en anglais). Une ouverture de **6 mm** la laisse passer. Si le rongeur aperçu vous paraît nettement plus massif, pensez au rat et voyez [rat ou souris, comment trancher](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique**, gris-brun et fine : celle qui traverse une cuisine du Val Pompadour ou un sous-sol des Tourelles à la nuit tombée.' },
      },
      {
        nom: 'Les crottes, indice numéro un',
        texte: 'Sombres, effilées, de **3 à 6 mm** : l’université du Nebraska en compte **50 à 75 par souris et par jour**. Leur concentration vous indique le trajet, au pied des murs, derrière la cuisinière, dans un tiroir. Pas d’aspirateur : Santé publique France range la souris parmi les porteurs de **leptospirose**, et l’université de Californie y ajoute **salmonellose** et **chorioméningite lymphocytaire** ([distinguer crottes de rat et de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à côté de pièces : un cliché de ce type, envoyé depuis Valenton, nous suffit pour reconnaître l’auteur sans déplacement.' },
      },
      {
        nom: 'Les réserves entamées et le nid',
        texte: 'Paquet de céréales ouvert par le coin, croquettes éparpillées, carton rongé en dentelle, **odeur musquée** dans un meuble fermé : les signes d’une souris qui se sert. Le nid, pelote de papier mâché, de laine minérale ou de chiffon, se cache à proximité : sous l’évier, derrière une plinthe de placard, dans un carton oublié à la cave ([les bons réflexes en cuisine](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Des **crottes dans un fond de placard**, contre la cloison : dans une cuisine valentonnaise, nous déplaçons l’électroménager et ouvrons les socles pour trouver le nid.' },
      },
      {
        nom: 'Les fentes, portes d’entrée',
        texte: 'Dès **6 mm**, un interstice devient une porte : tuyau qui traverse le mur sous l’évier, fourreau électrique, aération de vide sanitaire, bas de porte de garage râpé, joint de façade ouvert, porte de local à vélos. Pour les fermer, l’université du Nebraska préconise **laine de cuivre**, **paille d’inox**, **treillis métallique de maille 6 mm** ou **mortier** ([les entrées favorites des souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **souris lovée dans une fente** de maçonnerie : façade d’une maison du Coteau ou muret de potager, nous colmatons ce genre d’ouverture une fois les captures faites.' },
      },
    ],
  },
  local: {
    titre: 'Valenton côté souris : une ville verte, des rails, un passé bombardé et des quartiers neufs',
    paras: [
      'Valenton est une ville de grands espaces ouverts : la **Plage bleue**, des parcs de quartier, le **cimetière intercommunal** paysager édifié en 1973, les talus du triage. Wikipédia rappelle aussi son passé agricole : vigne d’abord, puis arbres fruitiers, légumes et élevage. Pour la souris, ces milieux sont des garde-manger d’été. Quand le froid arrive, elle se rapproche des façades et cherche une brèche. Le traitement d’un logement situé en bordure d’espace vert commence donc toujours par le tour des murs extérieurs.',
      'Le second fil, c’est le **rail**. Le développement économique de Valenton s’est noué autour des voies juste avant la Seconde Guerre mondiale ; en 1944, les bombes destinées à la gare de triage de Villeneuve-Saint-Georges ont détruit ou endommagé 274 de ses 518 immeubles (Wikipédia). La ville a poursuivi son évolution après-guerre, jusqu’aux ZAC du Val Pompadour et du Colombier. Chaque génération de bâtiments a ses faiblesses : joints de pierre usés dans l’ancien, gaines percées au fil des rénovations dans l’après-guerre, calfeutrements oubliés dans le neuf.',
      'Sous un climat océanique altéré (classement de Météo-France cité par Wikipédia), l’hiver pousse la souris à l’intérieur. Sa longévité y gagne : moins d’une année en plein air, contre deux ou trois sous un toit, d’après Wikipédia en anglais. La reproduction ne s’interrompt pas : **18 à 21 jours** de gestation, **5 à 10 portées** annuelles, chacune de cinq ou six souriceaux en moyenne (université de Californie). Le traitement le plus économique est celui qu’on lance dès les premières crottes, avant que la deuxième génération n’arrive.',
      'Enfin, Valenton vit au rythme de ses activités : moyennes surfaces et restaurants du Champ-Saint-Julien, site de transport combiné rail-route, usine Seine-Amont mise en service en 1987, fêtes en plein air comme le **Carnavalenton** fin juin ou le Festival de l’Oh à la Plage bleue. Partout où l’on mange, stocke ou jette de la nourriture, un dispositif de surveillance contre les souris a sa place. Côté maisons, nous chiffrons le traitement une fois la visite terminée, de la cave aux combles.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Valenton (94460) : quatre étapes, du cliché à la fente rebouchée',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Un cliché WhatsApp de crottes ou de sachet entamé, ou un appel au **07 68 07 72 19** : nous identifions l’animal et donnons le tarif sur-le-champ, **dès 120 € TTC** en appartement. Maison, local commercial, sous-sol de résidence : devis gratuit ([tarifs détaillés](/tarifs/deratisation)).' },
      { t: 'La recherche du nid', x: 'Le technicien commence par la pièce où vous avez vu les traces et élargit le cercle : socles de cuisine, coffrages de tuyaux, plinthes, placard technique, garage, cave, combles. Il note chaque fente de 6 mm et plus, qu’elle donne sur une gaine d’immeuble, un vide sanitaire ou une réserve de commerce.' },
      { t: 'La pose du dispositif', x: 'Pièges mécaniques ou connectés, installés **par deux** et séparés de **3 mètres** au plus sur le passage (université de Californie), plaques engluées collées contre les plinthes, **boîtes d’appâtage** cadenassées contenant un biocide à usage professionnel. Sans aucun raticide, le [piège multicapture Ekomille](/services/deratisation-ecologique) prend la relève.' },
      { t: 'Le rebouchage et le contrôle', x: 'Quand les captures ont eu lieu, nous fermons les fentes avec du treillis métallique, de la fibre d’inox, un grillage fin ou du mortier. Une visite de vérification vient ensuite, et un second passage si besoin. Douze mois de garantie couvrent le traitement ; l’attestation remise sert face au propriétaire, au gestionnaire ou à l’inspecteur d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Valenton (94460) : cinq interventions types',
    cas: [
      { t: 'Un appartement à la Lutèce ou aux Polognes', x: 'Des crottes parmi les fourchettes, un paquet de spaghettis troué : l’animal grimpe depuis la cave en suivant la gaine technique ou le coffrage des canalisations. Le traitement porte d’abord sur le logement ; nous fermons ensuite les jours autour des canalisations et transmettons au bailleur la liste des accès communs à traiter.' },
      { t: 'Un pavillon du Coteau ou des Tourelles', x: 'Grattements dans le plafond du garage, laine isolante tirée en lambeaux, sac de graines vidé : l’entrée se cache sous la porte de garage ou derrière une grille de vide sanitaire tordue. Notre traitement commence par l’inspection de la maison entière, pièges au garage et dans la cuisine, grilles doublées d’un grillage fin.' },
      { t: 'Un immeuble récent du Val Pompadour', x: 'D’abord aperçue près des vélos, la souris finit par entrer chez un locataire du bas : les passages de gaines ou un bas de porte de parking sont restés ouverts. Nous posons un dispositif au sous-sol, scellons les traversées et remettons au syndic un rapport des points à reprendre.' },
      { t: 'Un restaurant du Champ-Saint-Julien', x: 'Traces dans la réserve, emballages rongés : en vertu du règlement 852/2004, la maîtrise des nuisibles fait partie des obligations de l’exploitant. Postes repérés par un numéro, cahier de suivi, attestation, et passages calés avant le service ou après la fermeture.' },
      { t: 'Une maison ancienne avec cave', x: 'Soubassement de pierre, cave voûtée, grenier : la souris a l’embarras du choix. Pour ce traitement, nous suivons les crottes depuis la cave, contrôlons soupiraux et joints, puis rebouchons au mortier et posons un grillage sur les ouvertures d’aération.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Valenton : qui paie l’intervention, du propriétaire au bailleur social ?',
    paras: [
      'Locataire ? La loi du 6 juillet 1989, en son article 6, impose au bailleur de fournir un logement sans infestation d’espèces nuisibles ni de parasites, et service-public.fr fait de l’absence de nuisibles une condition de décence. Si les souris étaient là à votre arrivée, adressez un courrier au propriétaire avec des photos datées : à lui de faire venir un professionnel.',
      'Cité HLM ou copropriété, même règle : caves, locaux à conteneurs, vide-ordures et gaines sont communs, et leur dératisation incombe au gestionnaire, puis se répercute sur les locataires au titre des charges récupérables (service-public.fr). Prévenez le gestionnaire dès que vous nous contactez : un appartement traité au-dessus d’une cave peuplée reste exposé.',
      'Propriétaire d’une maison, la décision vous appartient ; restaurateur ou commerçant, vous devez pouvoir prouver votre plan contre les nuisibles. Notre attestation précise les points d’entrée relevés et les pièces traitées. Pour aller plus loin : [qui règle la facture des nuisibles, bailleur, locataire ou syndic](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Souris dans mon appartement à Valenton : combien vais-je payer ?', a: 'Du petit studio du Val Pompadour au quatre-pièces de la Lutèce, le traitement d’un appartement démarre **dès 120 € TTC**. Maison sur sous-sol, commerce, parties communes : devis gratuit établi sur photo ou après visite, avec un prix arrêté avant de commencer ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Urgence souris à Valenton un samedi soir : êtes-vous joignables ?', a: 'Oui, nos tournées couvrent les sept jours, soirées et week-ends inclus. Souris près d’un berceau, réserve de traiteur à assainir avant une inspection, gaine électrique rongée : un coup de fil ou un message WhatsApp suffit, créneau et prix suivent sans tarder.' },
    { q: 'J’habite la Lutèce, au bord de la Plage bleue : les souris viennent-elles du parc ?', a: 'Le parc héberge sa petite faune, mais ce qui conduit la souris dans votre immeuble, ce sont les caves, les locaux à conteneurs et les gaines. Écrivez au bailleur, gardez vos provisions dans des boîtes étanches et ne laissez rien traîner au pied du bâtiment. Le traitement des parties communes reste la clé.' },
    { q: 'Mon pavillon du Coteau a un vide sanitaire : comment savoir si la souris passe par là ?', a: 'Cherchez crottes et traces grasses de frottement autour des grilles d’aération, de la trappe d’accès et des passages de tuyaux. Une grille tordue ou rouillée suffit. Nous descendons dans le vide sanitaire, piégeons le trajet, puis doublons chaque grille d’un treillis dont la maille ne dépasse pas 6 mm.' },
    { q: 'J’ai emménagé dans un logement neuf du Val Pompadour : par où la souris est-elle passée ?', a: 'Un immeuble récent reste perméable si les trémies techniques, les fourreaux de câbles ou les portes de parking ne ferment pas parfaitement. La souris arrive par le sous-sol, puis suit les colonnes. Signalez-le au syndic : ces défauts se reprennent dans les parties communes.' },
    { q: 'Je tiens un restaurant au Champ-Saint-Julien : quelles obligations face aux souris ?', a: 'Le texte de référence, le règlement (CE) 852/2004, demande à toute entreprise alimentaire de maîtriser les nuisibles de façon documentée : surveillance, relevés, actions correctives, justificatifs pour l’inspection. De notre côté : postes numérotés, registre à jour, attestation remise, et des visites calées hors du service.' },
    { q: 'Ma maison des Tourelles touche Villeneuve-Saint-Georges : faut-il traiter avec les voisins ?', a: 'C’est une bonne idée quand les jardins se touchent : une souris ignore les limites communales. Prévenir vos voisins, quelle que soit leur commune, et fermer les accès de chaque maison évite qu’elle passe d’un sous-sol à l’autre.' },
    { q: 'Les talus du triage et les zones d’activités envoient-ils des souris vers les habitations ?', a: 'Friches et talus abritent une petite faune, et les entrepôts offrent cartons et palettes. Pour un logement, l’étanchéité du bâtiment prime : grilles, seuils, passages de gaines. Pour une entreprise, il faut une ceinture de postes numérotés autour des quais et des réserves.' },
    { q: 'Mon appartement est au rez-de-chaussée près du centre-ville : suis-je plus exposé ?', a: 'Un rez-de-chaussée est plus proche des caves, des locaux poubelles et des commerces, donc des chemins de la souris. Gardez un œil sur les seuils, les traversées de canalisations et le caisson de la colonne d’eau : notre traitement inclut leur vérification et leur obturation.' },
    { q: 'Un grattement léger dans le mur, la nuit : souris ou autre chose ?', a: 'Discret, au crépuscule ou peu avant le jour, ce bruit colle bien au profil de la souris, capable de quelque 40 sorties par jour (université du Nebraska). L’isolant d’un doublage lui sert parfois de chambre. Nous localisons ses trous de sortie au ras des plinthes et y plaçons les pièges.' },
    { q: 'À quel endroit un piège à souris a-t-il une chance de servir ?', a: 'Collé à la paroi, perpendiculaire au mur, là où les crottes s’accumulent : arrière du frigo, dessous d’évier, fond du placard pillé. Toujours une paire, espacée de 3 mètres au maximum, recommande l’université de Californie ([placer ses pièges au bon endroit](/blog/ou-poser-piege-a-souris)).' },
    { q: 'Puis-je relâcher une souris vivante à la Plage bleue ?', a: 'Non : même lâchée à quelque 800 mètres, elle sait revenir, indique l’université de Californie. Et la Plage bleue est cernée de logements, où elle chercherait aussitôt un nouvel abri. Le piège vivant ne se conçoit qu’avec un rebouchage immédiat des entrées.' },
    { q: 'Ramasser des crottes de souris : quelles précautions prendre ?', a: 'Le protocole américain des CDC : aérer une demi-heure, enfiler des gants, imbiber les crottes d’eau de Javel diluée à un dixième, laisser agir cinq minutes, puis essuyer au papier jetable, à jeter dans un sac fermé. Pas d’aspirateur, pas de balai à sec ([leptospirose : risques et prévention](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Une souris peut-elle déclencher un incendie chez moi ?', a: 'L’université de Californie l’envisage : à force de ronger la gaine des fils, la souris met le cuivre à nu. Les câbles abîmés que nous voyons derrière les appareils, près du tableau ou dans les combles vous sont signalés, pour vérification par un électricien.' },
    { q: 'Ultrasons, paille de fer : valent-ils quelque chose contre les souris ?', a: 'Pour les ultrasons, l’université de Californie parle d’une utilité très limitée ([ultrasons anti-rongeurs](/blog/ultrasons-anti-rongeurs-efficaces)). La paille de fer, elle, rouille et finit par se désagréger ; cuivre tressé, inox ou mortier tiennent bien mieux. L’efficacité vient du nid trouvé et des fentes comblées.' },
    { q: 'Se débarrasser des souris à Valenton prend combien de temps ?', a: 'Pas de délai type : tout dépend du nombre d’animaux et d’accès. Un piège peut fonctionner la première nuit, un appât sous clé met plusieurs jours (université de Californie). La visite de contrôle constate la fin des prises et des consommations ; à défaut, un second passage si besoin, et le rebouchage barre la route aux suivantes.' },
    { q: 'Faut-il éloigner les enfants et le chat pendant le traitement ?', a: 'Non, la famille reste à la maison. Postes sous clé, pièges calés là où ni petits ni animaux n’ont accès : nous vous montrons chaque emplacement et vous demandons de les laisser en place jusqu’à notre retour.' },
    { q: 'Je loue mon appartement à des voyageurs : que faire si un client voit une souris ?', a: 'Agir vite : retirer toute nourriture des placards, vider les poubelles, nous envoyer une photo des traces. Nous intervenons entre deux séjours et refermons les entrées pour éviter une récidive ([souris dans une location saisonnière](/blog/souris-airbnb-saint-maur-des-fosses)).' },
    { q: 'Et dans les villes qui bordent Valenton, intervenez-vous ?', a: 'Oui : [Créteil](/souris/creteil) borde Valenton au nord, [Choisy-le-Roi](/souris/choisy-le-roi) se trouve au nord-ouest, et [Villeneuve-Saint-Georges](/souris/villeneuve-saint-georges) longe les Tourelles. Le reste du département figure sur la page [souris dans le Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Garantie et devis : comment ça marche à Valenton ?', a: 'Le traitement ouvre douze mois de garantie, pièce par pièce : nouvelle apparition, nouveau passage de notre part pour constater et agir. Pour le devis, sans frais ni engagement, composez le **07 68 07 72 19** ou envoyez une photo par WhatsApp. La voiture peut être banalisée à votre demande.' },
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
      titre: 'Souris à Valenton (94460) : le résumé en sept lignes',
      points: [
        '**Appartement à Valenton : dès 120 € TTC** ; pavillons, boutiques et résidences chiffrés gratuitement ([grille tarifaire](/tarifs/deratisation)).',
        '**Une fissure de 6 mm**, et la souris est chez vous : nous comblons chacune après les captures.',
        '**Son abri est voisin** : 9 mètres environ, au plus et d’ordinaire, le séparent de l’endroit où elle se montre.',
        '**Cité ou copropriété** : sous-sols, gaines et locaux à conteneurs sont l’affaire du gestionnaire.',
        '**Maison** : vide sanitaire, garage, abri de jardin et chaque grille d’aération sont inspectés.',
        '**Restauration et commerce** : registre, postes numérotés et attestation au titre du règlement 852/2004.',
        '**Du lundi au dimanche (7j/7)**, avec des techniciens Certibiocide et douze mois de garantie.',
      ],
    },
    barometre: 'Poids, taille, portées, crottes, rayon d’action : pour l’animal, nous nous appuyons sur deux universités américaines (Californie, Nebraska) et sur Santé publique France ; pour Valenton, sur l’Insee et Wikipédia. Le détail de nos protocoles : [lutte contre la souris en Île-de-France](/services/souris).',
    interventionNote: 'Envie de voir comment se déroule une capture ? Notre récit illustré : [une plaque engluée posée dans un appartement parisien du 11e](/blog/souris-plaque-engluee-paris-11). Pour un logement mis en location : [piège à glu dans un gîte](/blog/souris-piege-glu-gite-location).',
    methodes: {
      titre: 'Contre les souris à Valenton : quel matériel pour quel lieu ?',
      intro: 'Le sous-sol d’une cité, le vide sanitaire d’une maison du Coteau et la réserve d’un restaurant du Champ-Saint-Julien n’ont pas les mêmes contraintes. Selon les cas, notre traitement mobilise les outils suivants, au service de l’élimination des souris.',
      items: [
        { t: 'Pièges mécaniques ou connectés', x: 'Installés en tandem sur le trajet, avec moins de 3 mètres entre deux pièges. La version connectée prévient le technicien dès qu’elle se déclenche, pratique dans un entrepôt fermé le week-end.' },
        { t: 'Plaques engluées', x: 'Collées bien à plat contre la plinthe, dans l’axe de passage, relevées à chaque visite et jamais placées là où un enfant ou un animal pourrait marcher dessus.' },
        { t: 'Postes d’appâtage verrouillés', x: 'Le biocide professionnel reste enfermé sous clé ; la pose revient à un technicien **Certibiocide**. Son action s’étale sur plusieurs jours, ce qui convient aux grandes caves de résidence et aux périmètres d’entrepôts.' },
        { t: 'Multicapture sans raticide', x: 'Avec le [piège Ekomille](/services/deratisation-ecologique), la capture se fait sans aucun produit : piste à privilégier près d’une école, d’un potager partagé ou d’animaux domestiques.' },
        { t: 'Le rebouchage', x: 'Laine de cuivre, fibre d’acier inoxydable, grillage maille 6 mm, mortier (université du Nebraska) : un traitement sans rebouchage n’est qu’une pause.' },
      ],
    },
    pourquoi: {
      titre: 'Valenton : ce qui distingue notre société de dératisation, en six points',
      items: [
        { t: 'Le prix d’abord', x: 'Annoncé avant le déplacement, sur simple photo : dès 120 € TTC pour un appartement.' },
        { t: 'Une inspection avant la pose', x: 'Nid, passages et nourriture sont localisés en premier ; notre dératiseur ne pose rien au hasard.' },
        { t: 'La certification', x: 'Chaque technicien détient le Certibiocide, sésame légal pour les biocides professionnels.' },
        { t: 'Le rebouchage systématique', x: 'Les fentes relevées sont comblées une fois les captures faites.' },
        { t: 'Un écrit à présenter', x: 'Bailleur, syndic ou inspecteur reçoivent un document listant accès et pièces traités.' },
        { t: 'La proximité', x: 'Départ de Saint-Maurice, 7j/7, voiture banalisée si la discrétion compte.' },
      ],
    },
    attente: {
      titre: 'Valenton : les heures avant notre arrivée, ce qu’il faut faire et ne pas faire',
      faire: [
        'Enfermer gâteaux secs, riz et nourriture du chat dans des **bocaux ou des boîtes en fer**.',
        'Descendre les **déchets** le soir même, sans laisser de sac ouvert.',
        'Faire une **photo des crottes** avec une pièce posée à côté.',
        'Garder une trace **des heures et des pièces** où la souris se manifeste.',
        'Laisser libres l’accès sous l’évier, le placard de chaudière, la **cave** et le garage.',
      ],
      eviter: [
        'Passer l’aspirateur sur les crottes ou les balayer **sans les humidifier**.',
        'Combler les trous **avant** la visite : le technicien a besoin de les voir.',
        'Éparpiller des **sachets de poison** achetés en magasin là où un enfant joue.',
        'Remplir la **gamelle** du chien le soir pour toute la nuit.',
        'Croire qu’un **émetteur à ultrasons** fera le travail.',
      ],
      note: 'Première apparition ce soir ? Les gestes à adopter : [souris dans la cuisine, que faire](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'Notre devis tient compte de trois paramètres : la nature du bien, le nombre de pièces à couvrir et la quantité de fentes à combler. À Valenton, un appartement commence dès 120 € TTC ; maison avec vide sanitaire, commerce ou parties communes reçoivent un devis gratuit.',
    garantie: {
      titre: 'Garantie d’un an à Valenton : que se passe-t-il si une souris revient ?',
      paras: [
        'Une souris revenue après traitement trahit d’ordinaire une voie d’accès oubliée : orifice derrière un meuble fixé, gaine partagée, grille de vide sanitaire, cave mitoyenne restée hors traitement.',
        'Pendant douze mois, notre technicien revient, cherche la faille et reprend le traitement des pièces inscrites au devis. Quand la source est commune à l’immeuble, son rapport écrit vous aide à obtenir l’intervention du gestionnaire.',
      ],
    },
    pros: {
      titre: 'Restauration, entrepôts, bailleurs : notre suivi anti-souris pour les professionnels de Valenton',
      intro: 'Côté entreprise, la facture d’une souris se lit en stock jeté, en câbles à remplacer, voire en mauvaise note d’hygiène. Le calendrier des visites s’adapte à votre rythme.',
      items: [
        { t: 'Restaurants et commerces de bouche', x: 'Registre à jour, postes numérotés, attestation pour le contrôle (852/2004), passages hors des heures de service.' },
        { t: 'Entrepôts et zones d’activités', x: 'Ceinture de postes autour des quais et des stocks, relevés programmés, plan des emplacements, traitement renforcé en cas de capture.' },
        { t: 'Bailleurs et syndics', x: 'Sous-sol complet de la résidence, gaines et locaux à conteneurs, avec un bilan par cage d’escalier.' },
        { t: 'Résidences et établissements de soins', x: 'Chambres, offices et réserves traités dans la même campagne, pour ne laisser aucun refuge.' },
      ],
    },
    prevention: {
      titre: 'Une fois les souris parties : garder la maison ou l’appartement fermé à Valenton',
      items: [
        { t: 'Les fentes', x: 'Une inspection par saison des soubassements, des tuyaux traversants et des grilles ; ce qui dépasse 6 mm se bouche.' },
        { t: 'Les provisions', x: 'Contenants étanches, mangeoire à oiseaux éloignée des murs, croquettes rangées avant la nuit.' },
        { t: 'Les ordures', x: 'Sacs noués ; prévenez le gestionnaire si un local à conteneurs reste ouvert ou endommagé.' },
        { t: 'Le sous-sol', x: 'Rien posé directement au sol : étagères, caisses à couvercle, cartons triés.' },
        { t: 'Un piège sentinelle', x: 'Laissé contre une paroi de la cave ou derrière l’électroménager, il trahit la moindre récidive.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Valenton (94460) : un exterminateur joignable 7 jours sur 7',
      paras: [
        'Rongeur dans la chambre d’un tout-petit, réserve de restaurant salie à la veille d’une visite sanitaire, gaine électrique grignotée : ces **urgences** passent en tête de notre planning, y compris le soir et le week-end.',
        'Un appel au **07 68 07 72 19**, ou une photo envoyée par WhatsApp, et vous connaissez l’heure de passage et le prix. Le technicien arrive de Saint-Maurice avec de quoi piéger, appâter sous clé et reboucher, afin que l’élimination démarre dès ce premier rendez-vous.',
      ],
    },
    mairieNote: 'À Valenton, le premier destinataire d’un signalement de souris en immeuble est le bailleur ou le syndic. Lorsque le foyer se situe dans un logement voisin ou sur une parcelle abandonnée et que vos relances restent lettre morte, la mairie peut être alertée pour un motif d’hygiène.',
  },
}
export default fiche
