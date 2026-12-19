import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Chevilly-Larue (refonte du 19/12/2026). Faits sur la ville : infos.py, dossier
// maquettes/outils/derat-blocs/dossiers/chevilly-larue.txt (extrait trop court : article Wikipédia « Chevilly-Larue » complet
// et article « Marché d’intérêt national de Rungis ») ; faits sur la souris : lib/refonte-souris-commun.ts.
// Voisines (Wikipédia, « Communes limitrophes ») : L’Haÿ-les-Roses, Villejuif, Vitry-sur-Seine, Thiais, Rungis, Fresnes.
// Photos : 4 inédites (rue Jaume, square Gabriel-Rouge, rue du Saut-du-Loup, parc du Petit-le-Roy n° 05) ; 1 reprise faute
// d’autre photo pour le marché (station ligne 14 et T7, déjà sur la page cafards).
const GEO = geo('94021', 'Chevilly-Larue')
const WIKI = wiki('Chevilly-Larue', 'plateau de Longboyau, trois secteurs, logement en 2022, constructions de 1954 à 1962, vieux village, séminaire, parc du Petit-le-Roy, transports, climat, fêtes')
const WIKI_MIN = wiki('Marché d’intérêt national de Rungis', 'partage avec Rungis, activité de nuit, secteurs, déchets')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Pavillons de Larue, tours et barres de Chevilly bâties entre 1954 et 1962, vieilles maisons de la rue Jaume, entrepôts de la moitié nord du marché de Rungis : à Chevilly-Larue, chaque type de bâti offre à la souris domestique sa propre cachette. Notre traitement part de là : localiser le nid, piéger sur le parcours nocturne, puis colmater les fentes de 6 mm par lesquelles elle s’invitait.',
  societe: {
    titre: 'Société de dératisation à Chevilly-Larue (94550) : un plateau sans rivière, mais rempli de garde-manger',
    paras: [
      'D’après l’Insee, la commune loge **19 826 personnes** sur une surface de **4,22 km²**. Son assise, le **plateau de Longboyau**, n’est parcourue par aucune rivière, note Wikipédia. La commune se lit d’ouest en est en trois bandes : **Larue**, à dominante pavillonnaire ; au centre, la partie nord du **marché d’intérêt national** dit « de Rungis » ; puis **Chevilly**, avec des immeubles collectifs au nord et des maisons au sud.',
      'Pour ce petit rongeur, la combinaison est idéale. Il lui faut une fente d’à peine **6 mm**, quelques brins de laine de verre, de carton ou de chiffon pour garnir un nid, et un peu de nourriture : l’université de Californie note qu’il peut se passer de boire, l’eau des aliments lui suffisant. Il vit aussi tout près de sa réserve, en général à moins de **9 mètres**. Notre **société de dératisation** commence donc chaque visite en cherchant ce nid, avant de décider où poser quoi.',
      'Nos techniciens titulaires du **Certibiocide** partent de **Saint-Maurice** sept jours sur sept, soirées et dimanches inclus dans le planning. Des crottes nettement plus grosses évoquent plutôt des rats : voyez alors la [dératisation à Chevilly-Larue](/deratisation/chevilly-larue). Et quand un logement saturé d’objets cache des nids partout, un [débarras Diogène à Chevilly-Larue](/nettoyage-diogene/chevilly-larue) précède parfois le piégeage.',
    ],
  },
  chiffres: [
    { valeur: '4 694 hab/km²', texte: 'à Chevilly-Larue selon l’Insee, avec des immeubles et des maisons serrés qui se partagent murs mitoyens, caves et réseaux : des trajets discrets tout trouvés pour une souris.', source: GEO },
    { valeur: '80,1 %', texte: 'des logements de Chevilly-Larue étaient des appartements en 2022, la maison individuelle ne pesant que 15,1 % (Wikipédia) : la souris emprunte donc d’abord gaines et colonnes.', source: WIKI },
    { valeur: '18 à 21 jours', texte: 'de gestation pour la souris domestique, qui enchaîne de 5 à 10 portées annuelles, chacune d’environ 5 ou 6 souriceaux (université de Californie).', source: UC_IPM_SOURIS },
    { valeur: '40 sorties', texte: 'quotidiennes au plus, avec deux pics, à la brune et à l’approche de l’aube (université du Nebraska) : on l’entend bien plus qu’on ne la voit.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Chevilly-Larue : du marché de gros aux pavillons de Larue, cinq terrains différents',
    intro: 'Wikipédia découpe Chevilly-Larue en **trois grands secteurs** : Larue à l’ouest, le marché au centre, Chevilly à l’est. Pour comprendre où la souris s’installe, nous les affinons en cinq zones : le **marché**, le **vieux village**, les **immeubles du nord de Chevilly**, les **quartiers pavillonnaires**, et les **grands espaces verts** hérités du séminaire.',
    zones: [
      {
        nom: 'La moitié nord du marché de Rungis',
        texte: 'Au centre de la commune, le **marché d’intérêt national** est une zone d’accès réglementé, consacrée au commerce de gros et principale concentration d’entreprises de Chevilly-Larue. D’après Wikipédia, l’activité y culmine en pleine nuit, autour de 3 ou 4 heures, et touche aussi bien les fruits et légumes que la viande, la marée, les laitages ou l’horticulture. Palettes, cartons, cagettes, emballages : une souris peut voyager dans un chargement et finir au fond d’un entrepôt ou d’une réserve. Pour ces sites, le traitement suit un plan écrit, avec des dispositifs numérotés et contrôlés.',
        photo: photoVille('chevilly-larue', 'metro-14-tramway-t7.jpg', 'La station Chevilly-Larue du métro 14, en correspondance avec le tramway T7', 'Métro 14 et tramway **T7** se croisent à la **station Chevilly-Larue**, porte d’entrée du marché : travailleurs de nuit et marchandises y passent sans arrêt, et la souris se glisse dans ce va-et-vient.', 'Idris2000', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Chevilly-Larue_M%C3%A9tro_14_Tramway_T7_2024_07.jpg'),
      },
      {
        nom: 'Le vieux village autour de Sainte-Colombe',
        texte: 'L’ancien bourg de Chevilly s’est formé autour de l’**église Sainte-Colombe**, achevée au XVe siècle. Sa place triangulaire, inchangée depuis le Moyen Âge selon Wikipédia, est bordée par le séminaire des Spiritains, les **maisons de la rue Jaume**, une ancienne ferme et le **monastère Saint-Michel** de 1906. Dans ce bâti ancien, murs de moellons, caves, combles et anciennes dépendances ménagent des vides où un nid tient sans peine. Avant tout traitement, nous regardons le pied des façades, les soupiraux et les passages de canalisations.',
        photo: photoVille('chevilly-larue', 'maisons-rue-jaume.jpg', 'Maisons de bourg à volets derrière un mur à piliers de brique, rue Jaume à Chevilly-Larue', 'Les **maisons de la rue Jaume**, en bordure de la place de l’église : derrière ces vieux murs, la souris loge dans une cave voûtée ou sous un plancher ancien.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_5-7_Rue_Jaume_-_Chevilly-Larue_(FR94)_-_2022-05-25_-_1.jpg'),
      },
      {
        nom: 'Les ensembles collectifs : Sorbiers, Saussaie et Lallier',
        texte: 'Côté Chevilly, la partie nord est surtout collective. Pendant les Trente Glorieuses, des cités comme **les Sorbiers** ou **la Saussaie** se sont ajoutées au vieux village, avant d’être réhabilitées ou reconstruites. Le quartier prioritaire **Les Sorbiers - Lallier** comptait 3 619 habitants sur 13 hectares en 2020 (Wikipédia). Dans ces immeubles, la souris circule par les locaux à poubelles, les caves et les gaines techniques, puis entre dans une cuisine par l’interstice qui entoure une canalisation. Un appartement isolé se traite, mais le sous-sol se règle avec le gestionnaire.',
        photo: photoVille('chevilly-larue', 'square-gabriel-rouge.jpg', 'Grands marronniers, sol de gravillons, bancs et massifs au square Gabriel-Rouge à Chevilly-Larue', 'Le **square Gabriel-Rouge** et ses marronniers : un coin d’ombre agréable, à condition que les restes de goûter ne finissent pas au pied des bancs, là où les souris viennent fouiller.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Gabriel_Rouge_-_Chevilly-Larue_(FR94)_-_2022-05-25_-_1.jpg'),
      },
      {
        nom: 'Larue, Bretagne et les rues pavillonnaires',
        texte: 'À l’ouest, **Larue** est un quartier d’habitations à dominante pavillonnaire ; à l’est, le sud de Chevilly l’est aussi, et le quartier de villas **Bretagne** date de la même époque que les cités. Avant eux, la commune vivait du maraîchage et des cultures florales, et deux briqueteries se sont installées dans l’ouest en 1906 (Wikipédia). Garage, sous-sol, abri de jardin, vide sanitaire, haie épaisse : la souris passe l’été dehors et cherche l’abri dès les premiers froids. Une grille de ventilation abîmée ou un seuil de garage mal ajusté suffit : le traitement d’une maison commence par ces points faibles.',
        photo: photoVille('chevilly-larue', 'rue-du-saut-du-loup.jpg', 'Mur de clôture enduit à lames métalliques et arbre au feuillage dense, rue du Saut-du-Loup à Chevilly-Larue', 'La **rue du Saut-du-Loup**, mur de clôture et arbre touffu : dans un jardin clos, la souris se faufile le long des murets jusqu’au garage ou au sous-sol.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Saut_Loup_-_Chevilly-Larue_(FR94)_-_2022-05-25_-_1.jpg'),
      },
      {
        nom: 'Le parc du Petit-le-Roy et les anciennes terres du séminaire',
        texte: 'Le séminaire des Spiritains, installé en 1864, vivait presque en autarcie grâce à une grande ferme, démantelée dans les années 1970. La moitié sud de ces terres est devenue le **parc départemental du Petit-le-Roy**, avec la **piscine Pierre-de-Coubertin**. La souris y vit dehors tant que la nourriture traîne ; pour les logements riverains, l’enjeu consiste à ne pas lui ouvrir le bâtiment.',
        photo: photoVille('chevilly-larue', 'parc-petit-le-roy-2.jpg', 'Vaste pelouse bordée de hauts feuillus, parc départemental du Petit-le-Roy (Chevilly-Larue)', 'Le **parc du Petit-le-Roy**, ses pelouses et ses grands arbres : un milieu ouvert où la souris trouve des graines pendant la belle saison ; aux premières gelées, elle se rapproche des maisons voisines.', 'Remi Mathis', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chevilly-Larue_-_parc_Petit-le-Roy_05.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Chevilly-Larue : l’animal et les traces qui le trahissent, en 4 photos',
    intro: 'Animal du crépuscule et du petit matin (université du Nebraska), la souris se montre peu. Ce que vous trouverez d’abord, ce sont ses indices : quelques crottes dans un tiroir d’un appartement des Sorbiers, un sac de graines percé dans un garage de Larue. Comparez, ou envoyez-nous votre photo par WhatsApp.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Du museau au bout de la queue, **13 à 18 cm**, appendice caudal de **7,5 à 10 cm** compris ; sur la balance, **11 à 30 g** (université de Californie, puis Wikipédia en anglais). Un orifice de **6 mm** lui suffit, et un bond d’**environ 25 cm** la hisse sur une marche ou une plinthe haute (université du Nebraska). Un jeune rat lui ressemble parfois : une photo nette permet de trancher ([rat ou souris, comment les distinguer](/blog/rat-ou-souris-comment-reconnaitre)).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique**, grise et menue : celle que l’on croise un soir dans une cuisine de Chevilly comme dans le sous-sol d’un pavillon de Larue.' },
      },
      {
        nom: 'Les crottes, à chercher le long des murs',
        texte: 'Une seule souris en laisse **50 à 75** chaque jour, sombres, de **3 à 6 mm** (université du Nebraska), en chapelets derrière le four ou dans le tiroir à couverts. Pas de balai à sec : le rongeur est un réservoir de **leptospirose** (Santé publique France) et peut transmettre **salmonellose** ou **chorioméningite lymphocytaire** (université de Californie). Guide visuel : [distinguer crottes de rat et de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** posées à côté de pièces de monnaie : une échelle simple pour nous envoyer une photo lisible depuis Chevilly-Larue.' },
      },
      {
        nom: 'Les placards visités et le nid',
        texte: 'Un emballage de pâtes entamé, des miettes de carton sur l’étagère et une **odeur musquée** qui flotte quand on ouvre la porte : le placard sert de garde-manger. Tout près, une boule de papier mâché, de chiffon ou de laine de verre fait office de nid, cachée sous un tiroir, contre un doublage ou dans une caisse au sous-sol ([souris dans la cuisine, les bons réflexes](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Crottes semées **dans un placard bas**, le long de la paroi : chez un particulier de Chevilly-Larue, nous déposons les plinthes des meubles bas pour inspecter l’arrière.' },
      },
      {
        nom: 'Les fentes qui servent de porte',
        texte: 'Dès **6 mm**, une ouverture devient un accès : traversée de canalisation sous l’évier, fourreau électrique, grille d’aération basse, porte de garage décollée du seuil, joint de façade fendu. Pour colmater, l’université du Nebraska conseille le **mortier**, la **fibre d’inox**, le **treillis de cuivre** ou un grillage dont la maille ne dépasse pas **6 mm** ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Petite souris tapie **entre une pierre et un mur** : sur les vieilles façades du village de Chevilly, chaque joint ouvert mérite un coup de lampe.' },
      },
    ],
  },
  local: {
    titre: 'Chevilly-Larue côté souris : marché de nuit, immeubles des années 1950, jardins et chaleur souterraine',
    paras: [
      'Le marché fait de Chevilly-Larue une commune à part. Chaque nuit, des camions livrent et repartent, des cagettes s’empilent, des emballages s’entassent avant d’être triés. Pour un rongeur opportuniste, chaque carton laissé ouvert dans un quai ou une réserve est une occasion ; côté habitations, des caves et des locaux poubelles bien fermés font la différence.',
      'Le second trait, c’est l’âge du bâti. Entre 1954 et 1962, maisons par centaines, tours et barres par dizaines ont remplacé fermes et pépinières (Wikipédia). Soixante ans plus tard, les joints se sont creusés, les gaines ont été percées et repercées au fil des travaux, les placards techniques ont accueilli de nouveaux câbles. Notre traitement inclut ce relevé des fentes, logement par logement.',
      'L’hiver joue aussi. Le climat local, océanique altéré selon Wikipédia, réserve des hivers froids. Or la souris vit plus longtemps à l’abri : guère plus de quelques mois dehors (moins d’un an), contre deux à trois années dans un bâtiment, selon Wikipédia en anglais. Et la reproduction ne s’arrête pas sous un toit : une femelle devient adulte vers **5 ou 6 semaines** et enchaîne les portées (université de Californie). Un couple installé à la Toussaint sous une maison de Larue peut former une petite colonie avant le printemps.',
      'Enfin, Chevilly-Larue reste une ville de jardins et de fêtes en plein air : fête de la ville au **parc du Saut-du-Loup** en juin, fête du jardinage sur la **promenade Maurice-Chevalier** au printemps, marché campagnard à l’automne dans le quartier Larue (Wikipédia). Graines, composteurs, mangeoires pour oiseaux et gamelles d’animaux posées dehors fixent la souris près des maisons. Pour un pavillon, le traitement se chiffre sur devis, après une visite qui va du sous-sol aux combles.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Chevilly-Larue (94550) : quatre temps, de la photo au rebouchage',
    etapes: [
      { t: 'Vous envoyez une photo, nous donnons le prix', x: 'Un cliché des crottes par WhatsApp, ou un coup de fil au **07 68 07 72 19**, et nous savons à quel rongeur nous avons affaire. Le prix suit, avant tout déplacement : **dès 120 € TTC** pour un appartement, sur devis gratuit ailleurs ([détail des tarifs](/tarifs/deratisation)).' },
      { t: 'Nous suivons la piste jusqu’au nid', x: 'Le technicien inspecte à la lampe le dessous des meubles de cuisine, les coffrages, les plinthes, le placard de la chaudière, la cave ou le garage. Il note chaque ouverture de 6 mm ou plus, de la gaine d’immeuble au seuil de garage.' },
      { t: 'Nous posons le dispositif sur le trajet', x: 'Sur le trajet repéré, nous plaçons les pièges (mécaniques ou connectés) **en binôme**, avec un écart maximal de **3 mètres** entre deux postes (université de Californie). Les plaques engluées se posent bien à plat au ras des murs. Là où il le faut, des **postes verrouillés** reçoivent un appât biocide à usage professionnel. Sans raticide du tout, c’est le [multicapture Ekomille](/services/deratisation-ecologique) qui travaille.' },
      { t: 'Nous refermons, puis nous contrôlons', x: 'Quand les captures sont faites, chaque accès relevé est colmaté (mortier, grillage serré, fibre d’inox). Une visite de contrôle suit, puis un second passage si besoin. Douze mois de garantie couvrent le traitement ; l’attestation fournie se présente au propriétaire, au syndic ou à l’inspecteur d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Chevilly-Larue (94550) : les cinq appels types',
    cas: [
      { t: 'Un appartement en étage dans une tour de la commune', x: 'Crottes sur le plan de travail, sachet de riz entamé : le rongeur emprunte le plus couramment le coffrage qui cache la colonne d’eau ou le meuble sous évier, depuis la cave ou la gaine. Nous traitons la cuisine et les pièces touchées, fermons les jours autour des tuyaux, puis signalons au gestionnaire la piste qui remonte des parties communes.' },
      { t: 'Le sous-sol d’un pavillon de Larue', x: 'Bruits de grattement au-dessus du garage, isolant arraché, graines pour oiseaux éventrées : la souris a profité d’un seuil usé ou d’une grille de ventilation tordue. Visite intégrale de la maison, pièges posés côté garage et côté cuisine, grilles doublées d’un treillis fin.' },
      { t: 'Un entrepôt ou une réserve liés au marché', x: 'Emballages percés, crottes près des palettes : postes numérotés le long des murs, pièges à l’intérieur, plan de localisation et registre des contrôles. Les attestations demandées par le règlement 852/2004 vous sont remises pour l’audit.' },
      { t: 'Une vieille maison près de la place Sainte-Colombe', x: 'Murs anciens, cave en pierre, plancher sur solives : la souris a mille cachettes. Nous cherchons les crottes le long des soubassements, dans la cave et au grenier, puis nous bouchons au mortier les joints ouverts et posons un grillage sur les soupiraux. Le traitement d’un bâti ancien demande simplement plus de temps.' },
      { t: 'Le restaurant ou la boulangerie du centre', x: 'Une souris aperçue en salle, des traces dans la réserve de farine : nous passons rideau baissé, tôt le matin ou après le service, avec un dispositif numéroté et un registre des contrôles tenu à jour pour l’inspecteur.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Chevilly-Larue : bailleur, locataire ou syndic, qui prend la facture en charge ?',
    paras: [
      'Le bailleur a une obligation claire, posée par l’article 6 de la loi du 6 juillet 1989 : louer un bien sans infestation de nuisibles ni de parasites, exigence que service-public.fr reprend dans sa définition du logement décent. Des souris dès l’emménagement ? Écrivez-lui, clichés datés à l’appui, pour qu’il fasse venir un professionnel.',
      'En immeuble, le sous-sol, le vide-ordures, le local à conteneurs et les gaines relèvent des parties communes : leur dératisation se décide donc chez le syndic ou le bailleur, qui peut ensuite en répercuter le prix dans les charges locatives (service-public.fr). Tant que la cave abrite une colonie, traiter un seul appartement revient à vider la mer à la petite cuillère : prévenez en parallèle le gestionnaire et le voisinage.',
      'Propriétaire d’une maison, vous décidez seul ; si vous tenez un commerce alimentaire, il vous faut justifier d’un plan contre les nuisibles. Sur notre attestation figurent les accès repérés et chaque pièce visitée. Le détail juridique : [qui règle la note en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget pour un appartement envahi par les souris à Chevilly-Larue ?', a: 'Du studio au cinq-pièces, **dès 120 € TTC**. Maison sur sous-sol, entrepôt, boutique ou cave commune : le devis, gratuit, se bâtit sur photo ou après visite, et le chiffre est arrêté avant le début du traitement ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Une urgence souris un dimanche ou en soirée à Chevilly-Larue, c’est possible ?', a: 'Oui, nous travaillons 7j/7, même tard le soir ou le samedi et le dimanche. Rongeur près d’un berceau, réserve alimentaire souillée avant un audit, fils mâchonnés derrière un appareil : expliquez-nous ce que vous voyez, au téléphone ou par message, et nous fixons ensemble l’horaire et le prix.' },
    { q: 'Le marché de Rungis envoie-t-il des souris vers les logements de Chevilly-Larue ?', a: 'Rien ne permet de l’affirmer pour un immeuble précis. Une souris voyage dans les cartons et les cagettes, puis reste là où elle trouve à la fois nourriture et abri. Pour un logement, caves rangées, poubelles fermées et passages rebouchés pèsent plus lourd que la distance au marché.' },
    { q: 'Je travaille dans un entrepôt alimentaire de la zone du marché : que devons-nous mettre en place ?', a: 'Le règlement (CE) 852/2004 oblige toute entreprise du secteur alimentaire à organiser la maîtrise des nuisibles. Sur le terrain, cela veut dire : postes numérotés, plan de localisation, relevés notés à chaque visite, actions correctives et attestation. Nos passages se calent hors des heures de chargement.' },
    { q: 'J’habite aux Sorbiers : la souris de ma cuisine vient-elle de la cave ?', a: 'C’est une piste sérieuse. Dans un immeuble collectif, caves, locaux poubelles et gaines communiquent avec les étages. Prévenez par écrit le bailleur ou le syndic, photos à l’appui, et dégagez le dessous de votre évier pour que le technicien voie les tuyaux. Le traitement du logement seul ne suffit pas si le sous-sol est occupé.' },
    { q: 'Mon pavillon de Larue a un sous-sol : par où passent les souris ?', a: 'Par le bas, dans l’ordre des suspects : grille de vide sanitaire tordue, seuil de la porte de garage, passage des canalisations, soupirail sans grillage, fissure du soubassement. Nous en faisons le tour avant de poser le moindre piège, puis nous refermons avec du treillis serré ou un joint de ciment.' },
    { q: 'Ma maison est ancienne, près de l’église Sainte-Colombe : est-ce plus difficile à traiter ?', a: 'Un peu plus long, oui : moellons, caves en pierre et vieux planchers cachent des vides invisibles. Nous suivons les crottes des soubassements au grenier, puis rejointoyons ou posons du treillis métallique là où le mur s’est ouvert.' },
    { q: 'J’habite une résidence récente du nouveau quartier ouvert fin 2016 : un immeuble neuf peut-il avoir des souris ?', a: 'Oui. Un bâtiment récent reste exposé tant que des réservations de gaines, des passages de câbles ou des bas de portes de parking restent mal fermés. La souris y entre par le sous-sol ou le local à vélos, puis suit les colonnes techniques. Signalez les traces au syndic dès les premières crottes, avant que la colonie s’étende.' },
    { q: 'Mon jardin borde le parc du Petit-le-Roy : les souris viennent-elles du parc ?', a: 'Un grand parc abrite une petite faune, c’est normal. La question est de savoir si votre maison lui ouvre la porte. Le traitement porte donc d’abord sur la maison : graines et croquettes dans des fûts à couvercle, bûches écartées du mur, grilles de ventilation vérifiées. Sans entrée ni nourriture, la souris reste dehors.' },
    { q: 'La géothermie et le chauffage collectif attirent-ils les souris dans les caves ?', a: 'Une cave ou un local technique tiède en hiver est un abri recherché par la souris, quelle que soit la source de chaleur. Si vous voyez des traces dans un local de chauffage, prévenez le gestionnaire : ces locaux se traitent par des postes verrouillés, puis par le colmatage des traversées de tuyaux.' },
    { q: 'Ça gratte la nuit derrière la cloison de ma chambre : faut-il penser à une souris ?', a: 'Probablement. Elle multiplie les allers-retours (jusqu’à 40 sorties quotidiennes selon l’université du Nebraska), avec un pic au crépuscule et avant le jour, et l’isolant d’un doublage lui fait un nid douillet. Le technicien repère les trous de sortie au niveau de la plinthe et y place ses pièges ([souris dans les murs et cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Où poser un piège pour savoir si la souris est toujours là ?', a: 'Contre un mur, sur le trajet supposé : dans l’angle derrière le frigo, sous l’évier, au bas du placard pillé. La souris longe les parois et explore peu loin de son nid. Évitez le milieu d’une pièce ([où poser un piège à souris](/blog/ou-poser-piege-a-souris)).' },
    { q: 'Une souris attrapée vivante : peut-on la libérer près du parc ?', a: 'Mauvaise idée : d’après l’université de Californie, lâchée à moins de 800 mètres environ, elle sait revenir. Les espaces verts de Chevilly-Larue étant entourés d’habitations, elle trouverait vite un autre logement. La capture vivante ne vaut que si les accès sont colmatés dans la foulée.' },
    { q: 'Comment nettoyer des crottes de souris en se protégeant ?', a: 'Les centres américains de contrôle des maladies (CDC) recommandent d’ouvrir les fenêtres 30 minutes, d’enfiler des gants, puis d’imbiber les crottes d’eau de Javel coupée (1 dose de Javel, 9 doses d’eau). Après 5 minutes de contact, on essuie avec de l’essuie-tout que l’on enferme dans un sac. Jamais d’aspirateur ni de balayage à sec ([leptospirose : prévention](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Les fils électriques sont-ils menacés par une souris ?', a: 'Oui. Elle entame l’isolant des câbles, ce qui peut aller jusqu’à provoquer un incendie selon l’université de Californie. Pendant l’inspection, nous notons les câbles abîmés dans les faux plafonds, derrière les appareils ou dans les combles, et vous indiquons ceux à faire contrôler par un électricien.' },
    { q: 'Répulsif à ultrasons, laine d’acier : est-ce que ça marche ?', a: 'Pas vraiment. L’université de Californie ne leur prête qu’une efficacité très limitée ([notre article](/blog/ultrasons-anti-rongeurs-efficaces)). La paille de fer finit par rouiller et laisse le trou se rouvrir ; cuivre tressé, inox ou ciment durent davantage. Rien ne remplace un nid trouvé et des passages refermés.' },
    { q: 'Il faut combien de temps, à Chevilly-Larue, pour se débarrasser des souris ?', a: 'Tout tient à la taille du groupe et au nombre de trous. Premières prises possibles dès la nuit suivant la pose ; l’appât d’un poste, lui, demande quelques jours (université de Californie). Au contrôle, nous vérifions qu’il n’y a plus ni capture ni consommation, avec un second passage si besoin ; colmater ferme ensuite la route aux suivantes.' },
    { q: 'Faut-il quitter le logement pendant l’intervention ?', a: 'Non, vous restez chez vous. Les boîtiers sont verrouillés et les pièges calés hors d’atteinte des petits et des animaux de la maison. Nous vous montrons où ils se trouvent et vous demandons simplement de ne pas les déplacer jusqu’au contrôle.' },
    { q: 'Intervenez-vous dans les communes limitrophes de Chevilly-Larue ?', a: 'Oui, dans chacune : [Fresnes](/souris/fresnes) au sud-ouest, [Rungis](/souris/rungis) au sud, [Thiais](/souris/thiais) à l’est, [Vitry-sur-Seine](/souris/vitry-sur-seine) au nord-est, [Villejuif](/souris/villejuif) au nord et [L’Haÿ-les-Roses](/souris/l-hay-les-roses) au nord-ouest, et sur le reste du [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Si les souris reviennent après votre passage à Chevilly-Larue, que se passe-t-il ?', a: 'Un an de garantie couvre les pièces traitées : nous revenons, constatons et relançons le traitement. Le devis initial reste gratuit, au **07 68 07 72 19** ou sur photo par WhatsApp, et une voiture sans inscription peut venir si la discrétion vis-à-vis des voisins compte pour vous.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_MIN,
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
      titre: 'Souris à Chevilly-Larue (94550) : l’essentiel en 7 points',
      points: [
        '**Appartement : dès 120 € TTC** ; pour une maison, un entrepôt, une boutique ou une copropriété, devis gratuit ([tarifs](/tarifs/deratisation)).',
        '**6 mm** : la taille d’une fente qui laisse passer une souris, d’où le rebouchage après les captures.',
        '**Le nid tout près** : en général moins de 9 mètres le séparent de la souris aperçue.',
        '**En immeuble**, sous-sol et gaines communes sont l’affaire du syndic ou du bailleur.',
        '**En pavillon**, grilles de vide sanitaire, garage, sous-sol et abri de jardin sont passés en revue.',
        '**Pour les pros du marché**, postes numérotés, registre et attestation (règlement 852/2004).',
        '**Disponibles 7j/7**, soirées et week-ends, techniciens titulaires du Certibiocide, un an de garantie.',
      ],
    },
    barometre: 'Taille, portées, crottes, distance au nid : chaque chiffre ici a une source publique, qu’il s’agisse des universités californienne et nebraskaise, de Santé publique France, de l’Insee ou de Wikipédia. Notre page générale : [le traitement des souris](/services/souris).',
    interventionNote: 'Pour suivre un chantier réel du début à la fin : [une souris capturée sur plaque engluée, à Paris 11e](/blog/souris-plaque-engluee-paris-11). Vous louez un meublé de tourisme ? Lisez [piège à glu dans un gîte](/blog/souris-piege-glu-gite-location).',
    methodes: {
      titre: 'Contre les souris à Chevilly-Larue : pièges, plaques, postes verrouillés et multicapture',
      intro: 'Un entrepôt de denrées, une cuisine en étage et un sous-sol de pavillon ne s’équipent pas de la même façon. Notre boîte à outils pour un traitement complet et l’élimination des souris :',
      items: [
        { t: 'Pièges mécaniques et connectés', x: 'Installés en duo sur le parcours, tous les 3 mètres ou moins. Les modèles connectés envoient une alerte à chaque prise : pratique pour une réserve ou un local fermé la journée.' },
        { t: 'Plaques engluées', x: 'Posées à plat contre la paroi que longe la souris, vérifiées à chaque visite, et réservées aux endroits où aucun enfant ni animal ne passe.' },
        { t: 'Boîtiers d’appâtage verrouillés', x: 'Ils contiennent un produit biocide réservé aux professionnels et sont posés uniquement par un technicien **Certibiocide** ; leur appât met plusieurs jours à agir, ce qui convient aux caves et aux pourtours d’entrepôts.' },
        { t: 'Multicapture sans raticide', x: 'Avec le [piège Ekomille](/services/deratisation-ecologique), aucune substance : la capture est mécanique, pratique près d’une école, d’animaux domestiques ou de denrées sensibles.' },
        { t: 'Rebouchage des passages', x: 'Mortier, grillage maille 6 mm, inox ou cuivre (université du Nebraska) : sans cette étape, le résultat ne dure pas.' },
      ],
    },
    pourquoi: {
      titre: 'Chevilly-Larue : six arguments en faveur de notre société de dératisation',
      items: [
        { t: 'Un prix annoncé d’avance', x: 'Une photo ou un appel suffit pour connaître le prix : dès 120 € TTC pour un appartement.' },
        { t: 'Un dératiseur qui inspecte d’abord', x: 'Le nid, le chemin et la nourriture sont repérés avant toute pose : c’est la base d’un traitement qui dure.' },
        { t: 'Des techniciens Certibiocide', x: 'La certification exigée pour manipuler les produits biocides professionnels.' },
        { t: 'Des entrées bouchées', x: 'Chaque fente trouvée est refermée après les captures, pour ne pas laisser la place libre aux suivantes.' },
        { t: 'Des papiers en règle', x: 'Un document remis au propriétaire, au syndic ou au contrôleur, qui recense accès trouvés et pièces visitées.' },
        { t: 'Une équipe proche', x: 'Notre base de Saint-Maurice n’est pas loin ; nous venons 7j/7, sans logo sur la voiture si vous le demandez.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue à Chevilly-Larue : ce qui aide, ce qui gêne',
      faire: [
        'Mettre farine, riz, biscuits et croquettes à l’abri dans des **pots en verre ou des boîtes métalliques**.',
        'Sortir les **ordures** tous les soirs, bac couvert.',
        'Photographier quelques **crottes** avec une pièce à côté pour l’échelle.',
        'Noter sur un papier **l’heure et l’endroit** de chaque bruit ou apparition.',
        'Libérer l’accès sous l’évier, autour de la chaudière et à la **cave ou au garage**.',
      ],
      eviter: [
        'Passer l’aspirateur ou le balai **à sec** sur les crottes.',
        'Boucher les trous **avant** la visite : le technicien doit voir le passage.',
        'Répandre du **poison du commerce** dans les placards bas.',
        'Remplir la **gamelle** du chat le soir et l’oublier jusqu’au lendemain.',
        'Brancher un diffuseur à **ultrasons** en espérant que cela suffise.',
      ],
      note: 'Première souris aperçue hier soir ? Commencez par [souris dans la cuisine : que faire](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'Le prix dépend du type de lieu, de la surface à couvrir et du nombre d’accès à colmater. À Chevilly-Larue, un appartement démarre dès 120 € TTC ; pour une maison sur sous-sol, un entrepôt, une boutique ou des parties communes, nous chiffrons gratuitement sur devis.',
    garantie: {
      titre: 'Les souris reviennent à Chevilly-Larue ? Notre garantie d’un an',
      paras: [
        'Si une souris revient, cherchez l’accès oublié : un trou caché derrière un meuble fixé au mur, une gaine commune, une grille de sous-sol, la cave du voisin restée sans traitement.',
        'Durant **douze mois**, nous revenons sur place, localisons l’entrée et traitons de nouveau les pièces que couvrait le devis. Si tout part des parties communes, notre rapport écrit appuie votre réclamation au gestionnaire.',
      ],
    },
    pros: {
      titre: 'Entrepôts, commerces et résidences de Chevilly-Larue : un suivi souris sur mesure',
      intro: 'Dans une entreprise, la souris coûte cher : stock à jeter, câblage abîmé, audit compromis.',
      items: [
        { t: 'Grossistes et entrepôts alimentaires', x: 'Postes numérotés, plan, registre et attestation, avec des passages calés sur les horaires de nuit.' },
        { t: 'Restaurants et commerces de bouche', x: 'Interventions hors service, conseils de stockage et dossier prêt pour le contrôle d’hygiène.' },
        { t: 'Bailleurs et syndics', x: 'Caves, vide-ordures, locaux poubelles : traitement de tout le sous-sol et compte rendu par zone.' },
        { t: 'Établissements et foyers', x: 'Chambres, cuisines et réserves traitées le même jour, sans laisser de refuge.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder votre logement de Chevilly-Larue fermé aux souris',
      items: [
        { t: 'Les entrées', x: 'Un tour du logement à chaque saison : pieds de murs, traversées de tuyaux, grilles ; toute fente de 6 mm et plus se rebouche.' },
        { t: 'Les réserves', x: 'Contenants hermétiques, mangeoires éloignées de la façade, gamelles rentrées le soir.' },
        { t: 'Les déchets', x: 'Sacs noués, conteneurs fermés ; signalez au gestionnaire un bac cassé ou qui déborde.' },
        { t: 'Caves et garages', x: 'Rien à même le sol : cartons et textiles sur étagères ou dans des caisses fermées.' },
        { t: 'Un piège témoin', x: 'Laissé en place contre une paroi, au sous-sol ou derrière l’électroménager, il trahit aussitôt une nouvelle visite.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Chevilly-Larue (94550) : un exterminateur joignable 7 jours sur 7',
      paras: [
        'Une souris dans la chambre d’un bébé, des traces dans un entrepôt alimentaire la veille d’un audit, une gaine électrique rongée derrière un appareil : ce sont des **urgences**, prises en priorité, soirs et week-ends compris.',
        'Composez le **07 68 07 72 19** ou envoyez votre photo par WhatsApp : horaire et prix vous sont donnés sans attendre. Le technicien arrive de Saint-Maurice avec son matériel de piégeage, ses boîtiers verrouillés et de quoi colmater, pour engager l’élimination dès ce premier rendez-vous.',
      ],
    },
    mairieNote: 'À Chevilly-Larue, signalez d’abord des souris d’immeuble au syndic ou au bailleur. Lorsqu’un appartement voisin ou une friche à l’abandon entretient le problème et que les démarches restent sans effet, la mairie peut être alertée pour une question d’hygiène publique.',
  },
}
export default fiche
