import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Villejuif (refonte du 18/12/2026). Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/villejuif.txt et infos.py ; faits sur la souris : lib/refonte-souris-commun.ts.
const GEO = geo('94076', 'Villejuif')
const WIKI = wiki('Villejuif', 'plateau, coteaux, Monsivry, habitat, axes routiers, métro et tramway, parcs')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Villejuif vit perchée sur un plateau, sans rivière, avec plus de huit logements sur dix en appartement. Les souris y passent par les gaines des immeubles, les réserves des commerces de l’ancienne route de Fontainebleau, les sous-sols des hôpitaux de Monsivry ou les cabanes des jardins des Hautes-Bruyères. Nous localisons leur gîte, les capturons sur leurs trajets et murons leurs entrées.',
  societe: {
    titre: 'Société de dératisation à Villejuif (94800) : un plateau d’immeubles, d’hôpitaux et de jardins',
    paras: [
      'Villejuif loge **60 183 personnes** sur **5,28 km²**, soit **11 399 au km²** selon l’Insee. Perchée au bout du **plateau de Longboyau**, que bordent la Seine et la Bièvre, elle se partage entre un **Haut-Villejuif** de plateau et un **Bas-Villejuif** de pentes, côté est comme côté ouest ; aucun ruisseau ne la draine (Wikipédia). En 2017, les espaces construits couvraient **85,48 %** du territoire. Pour une souris, cela signifie peu de champs, mais une suite presque continue de caves, de gaines, de réserves et de faux plafonds.',
      'Un rongeur de quelques dizaines de grammes n’a besoin ni de rivière ni de grand espace : une fente de **6 mm** suffit pour entrer, du papier ou de l’isolant pour le nid, et la nourriture lui apporte l’eau dont il a besoin (université de Californie). La souris restant presque toute sa vie à moins de **9 mètres** de son gîte, notre **société de dératisation** part à sa recherche avant tout traitement, dans le logement, le local commun ou la cave d’à côté.',
      'Basés à **Saint-Maurice**, nos techniciens **Certibiocide** se rendent à Villejuif 7j/7. Pour les rats qui remontent des égouts, consultez la [dératisation à Villejuif](/deratisation/villejuif). Si les souris s’abritent dans un logement envahi par les objets, un [nettoyage Diogène à Villejuif](/nettoyage-diogene/villejuif) peut précéder le piégeage. Et quand des piqûres s’ajoutent au problème, voyez les [puces à Villejuif](/puces/villejuif).',
    ],
  },
  chiffres: [
    { valeur: '81,2 %', texte: 'des logements villejuifois étaient des appartements en 2022, pour 15,6 % de maisons (Wikipédia) : la souris y circule surtout par l’intérieur des immeubles, de la cave aux cuisines.', source: WIKI },
    { valeur: '11 399 hab/km²', texte: 'à Villejuif selon l’Insee : des appartements accolés, des caves et des colonnes partagées, et des souris qui changent d’appartement sans jamais mettre le nez dehors.', source: GEO },
    { valeur: '6 mm', texte: 'suffisent au passage d’une souris domestique, indique l’université de Californie : l’interstice laissé autour d’un tuyau de radiateur fait l’affaire.', source: UC_IPM_SOURIS },
    { valeur: '40', texte: 'allers-retours quotidiens au maximum, concentrés juste après le crépuscule et avant le lever du jour, d’après l’université du Nebraska : de jour, on ne remarque presque rien.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Villejuif : du plateau aux coteaux, cinq secteurs et leurs cachettes',
    intro: 'Wikipédia distingue le **Haut-Villejuif**, sur le plateau, du **Bas-Villejuif**, sur les coteaux, et rappelle d’anciens lieux comme **Monsivry**, les **Sorrières** ou **Gournay**. Nous en tirons cinq secteurs, chacun avec ses bâtiments, ses abris et ses passages préférés des souris.',
    zones: [
      {
        nom: 'L’ancienne Grande rue et le cœur de ville',
        texte: 'La ville s’est développée le long de l’ancienne route royale vers Fontainebleau, la future RN 7, surnommée « Grande rue », dont le tracé suivait l’avenue de Paris, puis la rue Jean-Jaurès et l’avenue de Stalingrad ; artisans et commerçants s’y sont fixés (Wikipédia). Sur un axe commerçant de ce type, boutiques en pied d’immeuble et logements à l’étage partagent réserves et caves. Une souris logée dans la réserve d’une épicerie remonte vers les appartements par la colonne d’évacuation. Dans une boutique alimentaire, nous calons le traitement hors des heures de vente.',
        photo: photoVille('villejuif', 'parc-pablo-neruda.jpg', 'Pelouses et grands arbres du parc Pablo-Neruda, derrière l’hôtel de ville de Villejuif', 'Le **parc Pablo-Neruda**, derrière l’hôtel de ville : à quelques rues, les réserves et caves des commerces du centre abritent les souris du quartier.', 'Rémi Mathis', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_-_Parc_Pablo-Neruda_03.jpg'),
      },
      {
        nom: 'Monsivry, les hôpitaux et la mémoire du plâtre',
        texte: 'Au nord-ouest, l’ancienne seigneurie de **Monsivry** a vécu de la vigne, puis de l’extraction du gypse pour le plâtre de Paris ; le quartier abrite aujourd’hui les hôpitaux **Paul-Guiraud** et **Paul-Brousse** (Wikipédia). Plus loin, la station **Villejuif - Gustave Roussy** de la ligne 14 dessert les abords de l’hôpital du même nom. Cuisines centrales, internats, réserves, galeries techniques : sur ces sites, nous posons des postes verrouillés et numérotés, avec plan de localisation et registre, en accord avec les services techniques.',
        photo: photoVille('villejuif', 'hopital-paul-brousse.jpg', 'Portail d’entrée de l’hôpital Paul-Brousse, à Villejuif', 'Monsivry, devant l’**hôpital Paul-Brousse** : dans un établissement de soins, chaque poste anti-souris est verrouillé, numéroté et reporté sur un plan.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Hopital_Paul-Brousse_Villejuif.jpg'),
      },
      {
        nom: 'Sur le point culminant : le parc des Hautes-Bruyères',
        texte: 'Le parc départemental des **Hautes-Bruyères** marque le point le plus haut du Val-de-Marne (Wikipédia). Il a été aménagé à partir de 1980 sur une carrière de sablons, en deux tranches ouvertes en 1987 et en 2000, et compte **85 parcelles de jardins familiaux**. Cabanes en bois, sacs de semences, composteurs, outils posés au sol : une souris trouve sur une parcelle le gîte et le couvert. Pour un jardinier, le bon réflexe tient en trois mots : ranger, surélever, fermer. Pour une maison voisine, nous contrôlons la façade côté jardin.',
        photo: photoVille('villejuif', 'hautes-bruyeres-grand-arbre.jpg', 'Grand arbre aux branches étalées à l’horizontale sur l’esplanade sablée du parc des Hautes-Bruyères, à Villejuif', 'Le **grand arbre de l’esplanade des Hautes-Bruyères** : non loin, les cabanes des jardins familiaux tentent les souris dès les premiers froids.', 'Société d’histoire locale et de protection du patrimoine de Villejuif', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_2023_-_parc_des_Hautes-Bruy%C3%A8res_02.jpg'),
      },
      {
        nom: 'Le Bas-Villejuif, sur les coteaux de l’est et de l’ouest',
        texte: 'Sur le coteau est, le lieu-dit des **Sorrières** survit dans l’allée des Hautes-Sorrières, et le hameau de **Gournay**, entre le bourg et Ivry, dans l’avenue du même nom ; le point le plus bas de la commune se trouve au nord-est, vers Le Kremlin-Bicêtre et Ivry (Wikipédia). À l’ouest, l’A6 sépare la ville de Cachan. Dans un pavillon à sous-sol, garage et jardin, la souris entre au ras du sol : soupirail, seuil de garage, ventilation de vide sanitaire. Après le tour de la maison, nous fermons ces ouvertures au mortier ou au grillage serré.',
        photo: photoVille('villejuif', 'parc-emile-zola.jpg', 'Terrain en terre battue sous de hauts conifères au parc Émile-Zola, à Villejuif', 'Le **parc Émile-Zola**, au nord-est, à la limite de Vitry : sur les coteaux, jardins et pavillons voisins accueillent les souris à l’automne.', 'Remi Mathis', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_-_Parc_Emile-Zola_03.jpg'),
      },
      {
        nom: 'Le sud : Louis-Aragon, le T7 et les parcs du sud-est',
        texte: 'Au sud, la RD 148, qui relie L’Haÿ-les-Roses à Vitry, dessert la station **Louis-Aragon**, terminus de la ligne 7 du métro et terminus nord du tramway **T7**, où un parking d’intérêt régional accueille les automobilistes (Wikipédia). Au sud-est, les parcs des **Lilas** et **Normandie-Niemen**, ce dernier le plus ancien de la ville, bordent des quartiers d’habitat. Pôle de transport, parkings, commerces de passage et immeubles : la souris s’installe dans les locaux techniques et les réserves, puis gagne les logements par les gaines.',
        photo: photoVille('villejuif', 'parc-normandie-niemen.jpg', 'Pelouse au soleil et arbres sans feuilles au parc Normandie-Niemen, à Villejuif', 'Le **parc Normandie-Niemen**, doyen des parcs de la ville, au sud-est : en hiver, les souris des environs se replient dans les sous-sols des immeubles voisins.', 'Société d’histoire locale et de protection du patrimoine de Villejuif', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_-_Parc_Normandie-Niemen_05.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Villejuif : l’animal, puis ce qu’il laisse derrière lui',
    intro: 'Dans un appartement de Villejuif, on voit rarement la souris en plein jour. On remarque plutôt un sachet percé, de minuscules crottes le long d’une plinthe ou un grattement dans la cloison à la tombée de la nuit. Voici comment lire ces signes ; une photo par WhatsApp suffit ensuite pour que nous confirmions.',
    items: [
      {
        nom: 'Le rongeur lui-même',
        texte: 'Queue incluse, la souris domestique (*Mus musculus*) fait **13 à 18 cm**, et sa seule queue **7,5 à 10 cm**, d’après l’université de Californie. Wikipédia lui donne **11 à 30 g**. Elle bondit à près de **25 cm** de hauteur (université du Nebraska) et longe les murs plutôt que de traverser une pièce. Un jeune rat a une tête plus lourde et des pattes plus épaisses ([distinguer rat et souris](/blog/rat-ou-souris-comment-reconnaitre)).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique**, vue de dessus : à Villejuif, on l’aperçoit le soir, filant le long d’une plinthe vers le meuble sous l’évier.' },
      },
      {
        nom: 'Des crottes en grains de riz noirs',
        texte: 'Elles mesurent **3 à 6 mm** et se multiplient : **50 à 75** par jour pour un seul animal, selon l’université du Nebraska. On les trouve derrière la cuisinière, dans le tiroir à ustensiles, sur le haut d’un placard. Pas de balayage à sec : Santé publique France classe la souris parmi les réservoirs de la **leptospirose**, et la **salmonellose** fait partie des infections que cite l’université de Californie ([les crottes, comment les identifier](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).',
        photo: { ...PH_CROTTES, legende: 'Deux pièces de monnaie et des **crottes de souris** : avec une telle photo, nous distinguons tout de suite la souris du rat.' },
      },
      {
        nom: 'Le garde-manger éventré et le nid',
        texte: 'Coin de paquet grignoté, miettes de carton, papier réduit en charpie et **odeur musquée** dans un placard clos : la souris a établi sa réserve. Le nid, boule de fibres de papier, de textile ou d’isolant, se cache dans le socle d’un meuble de cuisine, derrière le lave-vaisselle, dans un coffrage de colonne ou au fond d’une cave ([souris dans la cuisine : les gestes utiles](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Crottes au pied d’une cloison, dans un **placard** : dans un logement villejuifois, nous commençons par ce type de recoin, puis par les coffrages de la cuisine.' },
      },
      {
        nom: 'Les interstices de 6 mm',
        texte: 'Pourtour d’un tuyau de chauffage, passage d’une gaine électrique, trappe de visite mal ajustée, bas de porte de cave, fissure au pied d’un mur de meulière : dès **6 mm**, le passage est ouvert. L’université du Nebraska préconise de les combler avec du **cuivre tressé**, de l’**inox en fibre**, une **maille de 6 mm** ou du **mortier** ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Coincée entre pierre et mur, une **souris** : sur un pavillon des coteaux, nous vérifions chaque joint de soubassement.' },
      },
    ],
  },
  local: {
    titre: 'Villejuif et ses souris : immeubles serrés, sol de meulière, axes et hôpitaux',
    paras: [
      'Villejuif est d’abord une ville d’immeubles : **81,2 %** d’appartements en 2022 et près d’un tiers de logements sociaux (**32,3 %** des résidences principales en 2018, selon Wikipédia), avec des ensembles comme la **cité Robert-Lebon**. Dans ces bâtiments, les colonnes d’eau, gaines et coffrages relient les logements entre eux. Une souris installée au sous-sol peut visiter plusieurs cuisines de la même cage d’escalier. Le traitement durable passe donc par le logement et par les parties communes, coordonnés avec le bailleur ou le syndic.',
      'Le sous-sol du plateau est fait d’une couche de meulière de Brie couverte de limons sableux, et les coteaux ont fourni du gypse et alimenté des briqueteries (Wikipédia). Il en reste, dans les maisons anciennes, des murs de meulière et de brique aux joints parfois creusés, des caves et des soupiraux. Une souris se faufile entre deux pierres mal rejointoyées. Lors de la visite, nous examinons les soubassements, côté rue comme côté jardin.',
      'Météo-France range Villejuif sous un climat océanique altéré aux hivers froids (Wikipédia) : à l’automne, les souris se replient à l’intérieur, où leur espérance de vie passe de moins d’un an à deux ou trois ans (Wikipédia). Dans un immeuble chauffé, la reproduction s’emballe : de **cinq à dix portées** annuelles, cinq ou six petits par portée, 18 à 21 jours de gestation et une maturité atteinte en **cinq ou six semaines**, selon l’université de Californie. Le traitement est plus simple dès les premières crottes.',
      'Enfin, Villejuif est une ville de passage : ex-RN 7 transformée en boulevard urbain, ligne 7 du métro, ligne 14, tramway T7, une dizaine de lignes de bus, et des hôpitaux dont la présence génère, selon Wikipédia, un trafic automobile important. Livraisons, emballages et restes de repas suivent ce flux, des commerces aux cantines. Pour un professionnel, vider les cartons dès la réception et fermer les conteneurs chaque soir retire aux souris abri et nourriture.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Villejuif (94800) : comment nous procédons, en 4 étapes',
    etapes: [
      { t: 'Le devis avant le déplacement', x: 'Envoyez sur WhatsApp la photo d’une crotte, d’un emballage grignoté ou de l’animal, ou composez le **07 68 07 72 19**. Une fois l’animal identifié, le traitement est chiffré : appartement **dès 120 € TTC** ; pavillon, commerce, établissement ou copropriété sur devis gratuit ([nos tarifs](/tarifs/deratisation)).' },
      { t: 'L’enquête sur place', x: 'Lampe en main, le technicien suit les indices : crottes, traces grasses sur les plinthes, emballages rongés. Il ouvre les coffrages, regarde derrière l’électroménager, inspecte la cave ou le local technique, et note chaque passage de 6 mm ou plus autour des tuyaux, des gaines et des trappes.' },
      { t: 'Le dispositif de capture', x: 'Sur chaque trajet, deux pièges, mécaniques ou connectés, séparés de **3 mètres** maximum comme le conseille l’université de Californie ; des plaques collantes le long des murs ; des boîtiers d’appâtage fermés à clé, chargés d’un biocide réservé aux professionnels. Pour un jardin familial ou une école, le [multicapture Ekomille](/services/deratisation-ecologique) travaille sans raticide.' },
      { t: 'Boucher, contrôler, attester', x: 'Les captures terminées, chaque brèche est fermée avec un matériau adapté au support, métal ou mortier. Viennent ensuite une visite de contrôle et, si besoin, un second passage. Le traitement est garanti **un an** ; vous recevez une attestation pour votre bailleur, votre syndic ou un inspecteur d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Villejuif (94800) : cinq interventions qui reviennent',
    cas: [
      { t: 'Le logement social où la souris vient d’en bas', x: 'Sachet de pâtes troué, petites crottes près de l’évier : l’animal arrive du sous-sol en longeant les canalisations. Traitement du logement, fermeture des jours autour des tuyaux, puis un compte rendu adressé au bailleur pour qu’il s’occupe des caves.' },
      { t: 'Le restaurant sur l’ancienne Grande rue', x: 'Réserve visitée, sac de farine entamé, crottes près de la plonge. Le règlement (CE) 852/2004 demande à tout établissement alimentaire de maîtriser les nuisibles : postes numérotés, plan, registre, attestation, et des visites calées avant le service.' },
      { t: 'La cuisine collective d’un établissement de santé', x: 'Dans un hôpital, un internat ou une maison de retraite, le dispositif doit rester inaccessible aux patients et aux visiteurs. Postes verrouillés et repérés sur un plan, pièges dans les locaux techniques, registre de passage, et interventions calées avec les services techniques.' },
      { t: 'Le pavillon du coteau et son garage', x: 'Une souris dans le garage, puis dans la cuisine : la porte basculante laisse un jour, la grille du vide sanitaire est cassée, un sac de croquettes traîne au sol. Inspection complète, captures au garage et en cuisine, ventilations protégées par une maille fine, bas de porte posé sur la porte de garage.' },
      { t: 'Le câble rongé dans un bureau ou un commerce', x: 'Box internet coupée, gaine de câble entaillée, crottes derrière un meuble : un câble mis à nu peut mettre le feu, avertit l’université de Californie. Nous traitons hors des horaires d’ouverture, posons pièges et postes le long des goulottes et signalons les câbles à faire vérifier par un électricien.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Villejuif : bailleur social, syndic, propriétaire ou locataire, qui règle ?',
    paras: [
      'Un bailleur doit louer un logement débarrassé de toute infestation : c’est ce que prévoit l’article 6 de la loi du 6 juillet 1989, et service-public.fr fait de l’absence d’animaux nuisibles une condition du logement décent. Si les souris étaient là dès votre emménagement, prévenez le propriétaire ou l’organisme bailleur par écrit, photos datées en pièce jointe.',
      'Caves, locaux à poubelles, parkings et gaines relèvent des parties communes : c’est au bailleur ou au syndic de les faire dératiser, la dépense pouvant être reportée sur les charges récupérables (service-public.fr). Avec près d’un tiers de logements sociaux à Villejuif, l’organisme bailleur est l’interlocuteur principal : un signalement collectif, signé par plusieurs locataires de la même cage, pèse davantage.',
      'En pavillon, le propriétaire décide seul. Restaurant, commerce ou établissement : un justificatif de vos actions contre les nuisibles vous sera demandé, et notre attestation le fournit (accès, zones, dates). Le détail : [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À Villejuif, quel budget pour l’élimination des souris en appartement ?', a: 'Studio près du métro ou quatre-pièces en résidence : **dès 120 € TTC**. Pour un pavillon des coteaux, un commerce, un établissement ou des parties communes, le devis est gratuit, fait sur photo ou sur place, et vous l’avez en main avant le traitement ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Souris dans la cuisine un vendredi soir à Villejuif : venez-vous en urgence ?', a: 'Oui, 7j/7, soirées et week-ends inclus. Bébé à la maison, cuisine de restaurant avant une inspection, fils grignotés à côté du compteur : un appel ou un message WhatsApp, et vous obtenez tarif et horaire.' },
    { q: 'Villejuif n’a pas de rivière : d’où viennent les souris ?', a: 'La souris domestique ne dépend pas de l’eau : sa nourriture lui suffit (université de Californie). Elle habite les bâtiments, caves, gaines, réserves, faux plafonds, et suit les canalisations pour changer d’appartement. C’est le rat qui remonte des égouts : pour lui, voyez la [dératisation à Villejuif](/deratisation/villejuif).' },
    { q: 'J’habite un logement social et les souris reviennent malgré mes efforts : pourquoi ?', a: 'Parce qu’elles viennent sans doute de la cave ou d’un appartement voisin, par les colonnes et les coffrages. Rangement et pièges chez vous ne coupent pas la source. Écrivez au bailleur, si possible avec vos voisins : le traitement des parties communes, suivi du rebouchage des passages, règle le problème à l’échelle de l’immeuble.' },
    { q: 'Nous gérons un service hospitalier à Villejuif : comment se passe une intervention ?', a: 'En accord avec les services techniques : postes verrouillés hors de portée des patients, plan de localisation, registre de chaque passage, attestation. Nous intervenons aux heures convenues, en commençant par les cuisines, réserves et locaux techniques, où la souris s’installe en premier.' },
    { q: 'Jardin familial aux Hautes-Bruyères : comment protéger ma cabane des souris ?', a: 'Semences et graines en bidons hermétiques, sacs et outils sur étagère, jours de plus de 6 mm fermés par une maille fine (la paille de fer, elle, finit rouillée). Pour piéger près de potagers partagés, nous privilégions des pièges protégés ou le multicapture sans raticide.' },
    { q: 'Ma maison est sur le coteau, dans le Bas-Villejuif : par où passent les souris ?', a: 'Par le bas de la maison : soupirail sans grillage, grille de vide sanitaire, porte de garage, joints de meulière creusés, passage des canalisations. Après une inspection complète de la maison, chaque ouverture est refermée au mortier ou au grillage à mailles fines.' },
    { q: 'Je tiens un commerce alimentaire sur l’ancienne RN 7 : quelles obligations face aux souris ?', a: 'Vous relevez du règlement (CE) 852/2004 : il faut organiser la maîtrise des nuisibles et pouvoir le prouver. Plan d’implantation, fiches de relevé, registre et attestation constituent ce dossier, que nous tenons à jour en passant hors des heures de vente.' },
    { q: 'Des souris dans le local technique de notre résidence près de Louis-Aragon : à qui de jouer ?', a: 'Au gestionnaire de l’immeuble, syndic ou bailleur, puisqu’il s’agit d’une partie commune ; un courrier avec photos lance la démarche. Pour ces locaux peu visités, nous utilisons des postes verrouillés et des pièges connectés, qui signalent une capture sans qu’il faille ouvrir le local chaque jour.' },
    { q: 'Caves anciennes dans un immeuble du centre : faut-il y étendre le traitement ?', a: 'Oui, si les souris y nichent : cartons, tissus et vieux meubles en font des réserves de matériaux. Rangez en bacs fermés et sur étagères, et demandez au syndic un traitement de l’ensemble des caves. Traiter seulement l’appartement laisse la source intacte.' },
    { q: 'Puis-je relâcher une souris attrapée vivante au parc des Hautes-Bruyères ?', a: 'Ce n’est pas utile : l’université de Californie constate qu’une souris libérée à 800 mètres environ revient, et la ville est dense. La capture vivante ne vaut que suivie du rebouchage immédiat des entrées.' },
    { q: 'Mon enfant est à l’école ou à la crèche et on y a vu des souris : quelle méthode convient ?', a: 'Une méthode adaptée : pièges et postes verrouillés hors de portée, ou multicapture sans raticide, avec des passages hors des heures d’accueil. C’est l’établissement ou la collectivité qui commande l’intervention et reçoit notre rapport.' },
    { q: 'Comment reconnaître des crottes de souris ?', a: 'Taille d’un grain de riz (3 à 6 mm), couleur foncée, extrémités effilées, dépôts en ligne contre les plinthes : c’est la signature d’une souris. Un rat laisse des crottes bien plus longues. En cas de doute, une photo avec une pièce de monnaie suffit.' },
    { q: 'Des grattements dans la cloison de ma chambre, la nuit : souris ?', a: 'C’est probable. Ses déplacements ont lieu surtout en début de nuit et au petit matin, et elle peut nicher dans l’isolant d’un doublage. Nous repérons ses sorties, en général en bas de cloison ou derrière un meuble, pour y placer les pièges ([souris dans les murs et les cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Quelle est la bonne façon de nettoyer après le passage des souris ?', a: 'Méthode des centres américains de contrôle des maladies : une demi-heure d’aération, des gants, une pulvérisation de Javel coupée de neuf volumes d’eau, cinq minutes de pause, puis un essuyage au papier que l’on enferme dans un sac. Ni aspirateur ni balai ([leptospirose : prévention](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Les souris peuvent-elles provoquer un départ de feu ?', a: 'C’est un risque cité par l’université de Californie : les gaines rongées laissent les conducteurs à nu. Pendant l’inspection, nous signalons les câbles abîmés dans les faux plafonds, les combles ou derrière l’électroménager ; un électricien doit les vérifier.' },
    { q: 'Un appareil à ultrasons ou de la paille de fer peuvent-ils suffire ?', a: 'Non. L’université de Californie juge les ultrasons d’une utilité très limitée ([notre analyse](/blog/ultrasons-anti-rongeurs-efficaces)) et rappelle que la paille de fer rouille. Le cuivre, l’inox ou le mortier durent, mais rien ne vaut la recherche du nid suivie d’un traitement ciblé.' },
    { q: 'Quel délai pour se débarrasser des souris d’un logement ?', a: 'Il dépend de la colonie et du nombre de brèches. Premières prises en quelques nuits avec les pièges ; plusieurs jours pour l’appât des postes, d’après l’université de Californie. Le traitement est terminé quand plus rien ne bouge au contrôle, après un second passage si besoin, et les entrées murées ferment la porte aux suivantes.' },
    { q: 'Et autour de Villejuif, intervenez-vous ?', a: 'Oui. Villejuif domine [Ivry-sur-Seine](/souris/ivry-sur-seine) et [Vitry-sur-Seine](/souris/vitry-sur-seine) à l’est, [Arcueil](/souris/arcueil) et [Cachan](/souris/cachan) à l’ouest, et touche [Le Kremlin-Bicêtre](/souris/le-kremlin-bicetre) au nord-est. L’ensemble du [Val-de-Marne](/souris/val-de-marne) est également couvert.' },
    { q: 'Quelle garantie, et comment demander un devis ?', a: 'Douze mois de garantie sur les pièces traitées : un retour de souris entraîne une nouvelle visite et un nouveau traitement. Le devis, gratuit, se demande au **07 68 07 72 19** ou par une photo sur WhatsApp ; voiture banalisée possible.' },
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
      titre: 'Souris à Villejuif (94800) : sept repères',
      points: [
        '**Appartement dès 120 € TTC** ; pavillon, commerce, établissement, communs : devis offert ([nos tarifs](/tarifs/deratisation)).',
        '**6 mm** : la largeur qui suffit à une souris pour entrer, d’où le rebouchage après capture.',
        '**Un nid tout proche** : environ 9 mètres au plus de l’endroit où elle se montre.',
        '**En immeuble**, le traitement des caves, gaines et locaux techniques se décide avec le bailleur ou le syndic.',
        '**En pavillon**, soupiraux, vide sanitaire, garage et murs de meulière sont contrôlés.',
        '**Capture sur les trajets**, plaques, boîtiers fermés à clé, ou multicapture sans raticide.',
        '**Tous les jours**, soir et week-end inclus : équipe Certibiocide, un an de garantie, attestation remise.',
      ],
    },
    barometre: 'Aucun chiffre de cette page n’est estimé par nous : la ville vient de l’Insee et de Wikipédia, la souris des universités américaines du Nebraska et de Californie, la leptospirose de Santé publique France. Toutes nos méthodes : [souris en Île-de-France](/services/souris).',
    interventionNote: 'Une intervention réelle, étape par étape : [une souris prise à la glu dans le 11e, photos à l’appui](/blog/souris-plaque-engluee-paris-11). Les bons emplacements pour un piège témoin : [placer un piège à souris](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Logement, hôpital, commerce, jardin : nos méthodes contre les souris à Villejuif',
      intro: 'Une cuisine de logement social, un sous-sol hospitalier, une réserve de restaurant et une cabane de jardin familial n’appellent pas le même matériel. Notre dératiseur choisit parmi ces outils d’élimination selon le lieu.',
      items: [
        { t: 'Pièges en duo', x: 'Deux par trajet, à 3 mètres d’écart au maximum ; en version connectée, ils avertissent d’une prise dans un local fermé sans qu’il faille l’ouvrir.' },
        { t: 'Plaques engluées', x: 'Collées au sol contre les parois empruntées par l’animal, contrôlées à chaque visite, jamais à la portée d’enfants ou d’animaux.' },
        { t: 'Postes d’appâtage verrouillés', x: 'Remplis par un technicien **Certibiocide** d’un appât professionnel à action lente (plusieurs jours), chacun numéroté et porté sur un plan.' },
        { t: 'Multicapture sans produit', x: 'Le [piège Ekomille](/services/deratisation-ecologique) capture sans raticide : adapté aux jardins familiaux, écoles, crèches et foyers avec animaux.' },
        { t: 'Rebouchage durable', x: 'Cuivre, inox, maille de 6 mm ou mortier, matériaux conseillés par l’université du Nebraska, y compris sur les vieux murs de meulière.' },
      ],
    },
    pourquoi: {
      titre: 'Villejuif : ce que notre société de dératisation apporte contre les souris',
      items: [
        { t: 'Le prix annoncé d’emblée', x: 'Communiqué avant de venir : dès 120 € TTC en appartement, devis sans frais sinon.' },
        { t: 'Un dératiseur qui cherche la source', x: 'Le dispositif dépend du nid, des passages et de la nourriture repérés lors de la visite.' },
        { t: 'Des techniciens certifiés', x: 'Titulaires du Certibiocide, obligatoire pour employer les biocides professionnels.' },
        { t: 'Des accès fermés', x: 'Chaque trou repéré est bouché après les captures, pour que d’autres souris ne suivent pas.' },
        { t: 'Un écrit pour vos démarches', x: 'Attestation pour le bailleur, le syndic, l’établissement ou le contrôle d’hygiène.' },
        { t: 'Une équipe du département', x: 'Partie de Saint-Maurice, joignable 7j/7 en cas d’urgence, voiture sans logo si vous le souhaitez.' },
      ],
    },
    attente: {
      titre: 'Avant que nous arrivions à Villejuif : les bons gestes, les pièges à éviter',
      faire: [
        'Placer pâtes, céréales, biscuits et croquettes dans des **contenants en verre ou en métal**.',
        'Descendre les **ordures** tous les soirs, sac noué.',
        'Prendre en photo quelques **crottes**, une pièce à côté.',
        'Noter les **lieux et moments** où vous la voyez ou l’entendez.',
        'Rendre accessibles l’évier, la gaine technique et la **cave**.',
      ],
      eviter: [
        'Ramasser les crottes **à l’aspirateur ou au balai**.',
        'Obstruer les passages **avant** la visite : nous en avons besoin pour suivre l’animal.',
        'Répandre des **granulés** du commerce dans les placards.',
        'Laisser la **gamelle** de l’animal pleine pour la nuit.',
        'Se fier à un **diffuseur à ultrasons**.',
      ],
      note: 'Pour comprendre comment la souris arrive chez vous : [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
    },
    tarifsIntro: 'Le coût d’un traitement anti-souris à Villejuif tient au type de bâtiment (appartement, pavillon, commerce, établissement, communs), à l’étendue des dégâts et aux brèches à colmater. Appartement : dès 120 € TTC ; autres lieux : devis gratuit.',
    garantie: {
      titre: 'Villejuif : si les souris reviennent malgré le traitement',
      paras: [
        'Une souris qui revient a en général emprunté un passage resté ouvert : coffrage impossible à démonter, gaine commune, cave voisine non traitée, porte de local technique.',
        'La garantie court **un an** sur les lieux du devis : constat, recherche de l’accès, reprise du traitement. Quand l’origine est collective (cave, gaine), notre rapport écrit soutient votre réclamation auprès du gestionnaire.',
      ],
    },
    pros: {
      titre: 'Établissements de santé, commerces et bailleurs de Villejuif : un suivi souris',
      intro: 'Pour une structure professionnelle, une souris, ce sont des stocks perdus, des câbles abîmés, un contrôle d’hygiène compromis. Nous construisons un suivi adapté à chaque activité.',
      items: [
        { t: 'Hôpitaux, cliniques et maisons de retraite', x: 'Postes verrouillés, plan de localisation, registre de passage, interventions avec les services techniques.' },
        { t: 'Restaurants et commerces de bouche', x: 'Dispositif numéroté, relevés datés et attestation, au titre du règlement 852/2004.' },
        { t: 'Bailleurs sociaux et syndics', x: 'Caves, gaines et locaux communs traités cage par cage, compte rendu par zone.' },
        { t: 'Écoles, crèches et équipements', x: 'Interventions hors des heures d’accueil, option sans raticide.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : protéger durablement votre logement de Villejuif',
      items: [
        { t: 'Les passages', x: 'Contrôlez de temps à autre tuyaux, trappes et seuils ; une fente de 6 mm se bouche sans attendre.' },
        { t: 'La nourriture', x: 'Boîtes fermées, pas de miettes la nuit, gamelles rangées.' },
        { t: 'Les poubelles', x: 'Sacs fermés et local propre ; signalez au bailleur un conteneur abîmé.' },
        { t: 'La cave', x: 'Bacs fermés sur étagères plutôt que cartons au sol.' },
        { t: 'Le piège témoin', x: 'Laissez un piège armé derrière le frigo, contre la paroi : il trahira le moindre retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Villejuif (94800) : un exterminateur disponible 7j/7',
      paras: [
        'Souris aperçue dans la chambre d’un nourrisson, restaurant souillé à la veille d’une inspection, fils grignotés derrière le disjoncteur : ces **urgences** passent devant, soirs et week-ends compris.',
        'Un coup de fil au **07 68 07 72 19** ou une photo par WhatsApp, et vous savez rapidement combien et quand. Notre technicien quitte Saint-Maurice avec de quoi capturer et reboucher : l’élimination démarre au premier rendez-vous.',
      ],
    },
    mairieNote: 'Locataire ou copropriétaire à Villejuif, adressez-vous en premier au gestionnaire de l’immeuble. Un logement voisin insalubre, un local à l’abandon ou une friche qui nourrissent les souris sans que personne bouge : la mairie peut alors être informée pour un motif d’hygiène.',
  },
}
export default fiche
