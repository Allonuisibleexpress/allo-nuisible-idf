import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Vigneux-sur-Seine, refonte du 23/12/2026. Angle : l’époque du bâti (meulière, Castors, tours de 1963, immeubles récents,
// péniches) dit par où entre la souris. Faits : geo.api (91657), Insee RP 2023, article Wikipédia (dossier derat-blocs).
// Limitrophes avec page souris : Villeneuve-le-Roi, Ablon-sur-Seine, Athis-Mons, Villeneuve-Saint-Georges.
const GEO = geo('91657', 'Vigneux-sur-Seine')
const WIKI_VILLE = wiki('Vigneux-sur-Seine', 'quartiers, histoire de l’urbanisation, lacs, ru d’Oly, forêt de Sénart, marché, gare, occupation des sols, communes limitrophes')
const INSEE_VIG = { label: 'Insee, dossier complet, Vigneux-sur-Seine (91657) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91657' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une maison de meulière, un pavillon bâti par ses habitants dans les années 1950, une tour de 1963, un immeuble neuf en lisière de Sénart, une péniche habitée : à Vigneux-sur-Seine, la souris ne passe pas par la même ouverture selon l’âge du logement. Dites-nous de quand date le vôtre, nous saurons déjà où regarder.',
  societe: {
    titre: 'Société de dératisation à Vigneux-sur-Seine (91270) : à chaque époque du bâti, sa porte à souris',
    paras: [
      'Vigneux-sur-Seine rassemble **31 466 habitants** sur **8,97 km²** (Insee), entre quatre kilomètres de rive droite de la Seine et la forêt de Sénart. Longtemps village agricole, la commune a changé de visage avec les carrières de sable, le chemin de fer, puis les lotissements et les grands ensembles, raconte Wikipédia. Cette histoire se lit encore dans les murs : une façade de meulière voisine avec un pavillon d’après-guerre, une tour avec une résidence sortie de terre il y a quelques années.',
      'Pour un dératiseur, ces dates valent un plan. Dans une maison ancienne, on soupçonne le joint creusé et le soupirail ; dans un immeuble des années 1960, la gaine et la trappe technique ; dans un logement récent, le percement mal rebouché derrière le meuble de cuisine. Une ouverture d’environ **6 mm** suffit à l’animal (université de Californie). Notre **société de dératisation** cherche donc cette ouverture avant de choisir le matériel, puis bâtit le traitement autour d’elle.',
      'Le **Certibiocide** est détenu par chacun de nos techniciens. Ils viennent de Saint-Maurice, tous les jours de la semaine, y compris le soir, le samedi et le dimanche. Un animal plus gros aperçu près d’un lac ou d’un égout relève plutôt de la [dératisation à Vigneux-sur-Seine](/deratisation/vigneux-sur-seine). Si ce sont des insectes qui filent sous l’évier, ouvrez la page [cafards à Vigneux-sur-Seine](/cafards/vigneux-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '31,7 %', texte: 'des résidences principales de Vigneux-sur-Seine ont été achevées entre 1946 et 1970 (Insee, 2023). Dans un bâti de cet âge, tuyaux et câbles ont pu être remplacés plusieurs fois, et chaque remplacement peut laisser un trou.', source: INSEE_VIG },
    { valeur: '25,8 %', texte: 'datent au contraire de 2006 à 2020 (Insee, 2023). Neuf ne veut pas dire étanche : un fourreau ouvert ou un seuil de garage mal ajusté fait très bien l’affaire d’une souris.', source: INSEE_VIG },
    { valeur: '6 mm', texte: 'c’est l’ouverture à partir de laquelle il faut reboucher, quel que soit l’âge du mur, selon l’université du Nebraska : l’épaisseur d’un crayon ordinaire.', source: NEBRASKA_G1105 },
    { valeur: '9 mètres', texte: 'au plus, en général, entre le nid d’une souris et l’endroit où elle mange (université de Californie). L’animal de votre cuisine loge donc très probablement dans le bâtiment, pas au bord du lac.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Vigneux-sur-Seine : cinq quartiers, cinq façons de construire, cinq inspections',
    intro: 'Des rues pavillonnaires autour des anciens domaines, de grands ensembles au milieu, des résidences récentes en bordure : voilà comment Wikipédia décrit la commune. Nous la parcourons ici du clocher à la forêt, avec les points que notre technicien examine dans chaque type de logement.',
    zones: [
      {
        nom: 'L’église Saint-Pierre, le boulevard Henri-Barbusse et le marché',
        texte: 'L’église du centre a été élevée à partir de **1909** ; la halle du marché date de **1911** (Wikipédia). Le **boulevard Henri-Barbusse** concentre les principaux commerces et banques, tandis que des rues plus calmes, faites de maisons et de petits immeubles, partent de chaque côté. Une réserve de magasin et la cuisine du logement situé au-dessus peuvent partager une même descente d’eau. Quand des crottes apparaissent chez l’un, nous proposons de regarder aussi chez l’autre : le traitement d’un seul étage laisserait le passage ouvert.',
        photo: photoVille('vigneux-sur-seine', 'eglise-saint-pierre.jpg', 'L’église Saint-Pierre en meulière et sa flèche à Vigneux-sur-Seine', 'L’**église Saint-Pierre** et sa meulière : dans une maison montée avec la même pierre, nous sondons les joints au ras du sol, là où une souris se faufile sans être vue.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Eglise_Saint_Pierre,_Vigneux-sur-Seine.jpg'),
      },
      {
        nom: 'La Croix-Blanche, ses tours et ses chantiers',
        texte: 'Les grands ensembles de la **Croix-Blanche** remontent à **1963** ; ils sont depuis plusieurs années en démolition ou en réhabilitation (Wikipédia). Des travaux ouvrent des gaines, déplacent des cloisons, percent des façades : autant profiter de cette période pour faire refermer proprement chaque passage. Dans un appartement en étage, nous inspectons le pied des colonnes, l’arrière des WC, le dessous de l’évier et la porte palière. Si l’immeuble possède des caves ou un local à déchets, leur contrôle se demande au bailleur.',
        photo: photoVille('vigneux-sur-seine', 'croix-blanche-tours.jpg', 'Les tours de la Croix-Blanche en réhabilitation au-dessus des arbres à Vigneux-sur-Seine', 'Les **tours de la Croix-Blanche** pendant leur réhabilitation : un chantier est le bon moment pour vérifier les gaines et les trappes que l’on ne voit jamais.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Remodelage_de_la_tour_27,_Croix_Blanche_ou_Concorde,_Vigneux-sur-Seine.jpg'),
      },
      {
        nom: 'Les Rouvres et les Bergeries, sur d’anciens domaines',
        texte: 'Un château, des terres, puis des lots à bâtir : plusieurs quartiers de Vigneux sont nés du découpage de grandes propriétés pendant l’**entre-deux-guerres** (Wikipédia). Aux Bergeries, un grand ensemble des années 1960 s’y est ajouté. Dans un pavillon loti à cette époque, extension, véranda et garage accolé ont pu être construits à des dates différentes. La souris profite justement des raccords : nous suivons la ligne où le mur neuf rejoint l’ancien, dedans comme dehors, avant de passer au traitement.',
        photo: photoVille('vigneux-sur-seine', 'ecole-rouvres.jpg', 'École de meulière et pavillon bas à tuiles rouges derrière une grille, quartier des Rouvres à Vigneux-sur-Seine', 'Aux **Rouvres**, un bâtiment de meulière et un volume bas à tuiles se côtoient : chez un particulier, c’est à la jonction de deux constructions que nous cherchons la fente.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ecole_Les_Rouvres,_Vigneux-sur-Seine,_France.jpg'),
      },
      {
        nom: 'Port Premier, des péniches et des immeubles récents',
        texte: 'Vigneux possède un quartier sur l’eau : **Port Premier**, avec ses péniches amarrées, ses immeubles récents et l’île de loisirs du Port-aux-Cerises pour voisine (Wikipédia). Nous traitons aussi les **péniches habitées**. À bord, l’inspection porte sur ce qui relie le bateau au quai (passerelle, câbles, tuyaux), puis sur les doublages, les coffres et le dessous des planchers. Nous y privilégions les pièges, faciles à retrouver dans un volume aussi compact. Dans les immeubles voisins, l’examen commence par le garage et les gaines.',
        photo: photoVille('vigneux-sur-seine', 'port-premier.jpg', 'Des péniches habitées amarrées au Port Premier de Vigneux-sur-Seine', 'Les péniches de **Port Premier** : pour un bateau-logement, chaque câble et chaque passerelle qui touche le quai mérite un coup d’œil.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Port-Premier,_Vigneux-sur-Seine.jpg'),
      },
      {
        nom: 'La lisière de Sénart et ses résidences nouvelles',
        texte: 'Prairie du Poste des Friches, Bois des Vallées, Clos de la Régale : en bordure de la **forêt de Sénart**, des immeubles ont poussé sur des terrains longtemps en friche (Wikipédia). Près d’un bois, le petit rongeur entré au garage n’est pas toujours une souris domestique, il peut s’agir d’un mulot. Une photo nette aide à trancher. Nous contrôlons ensuite le joint du portail, les grilles d’aération et la cave ou le cellier, puis tout ce qui touche la façade : tas de bois, jardinières, abri.',
        photo: photoVille('vigneux-sur-seine', 'senart-bois-coupe.jpg', 'Piles de rondins au bord d’un chemin forestier sous des arbres nus, en forêt de Sénart à Vigneux-sur-Seine', 'Des rondins en **forêt de Sénart** : à la maison, une pile de bois comme celle-ci se range loin du mur, sinon elle sert de cachette à deux pas de la porte.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Forêt_de_Sénart,_Vigneux-sur-Seine.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître une souris à Vigneux-sur-Seine : ce que l’on voit, ce qu’elle laisse',
    intro: 'Entre une forêt, des lacs et des immeubles, on peut confondre souris, mulot et jeune rat. Voici les quatre éléments que nous vous demandons de regarder avant de nous écrire. Deux photos bien cadrées remplacent une longue description.',
    items: [
      {
        nom: 'La souris domestique, grise et menue',
        texte: 'Elle pèse entre **11 et 30 g** (Wikipédia), à peu près le poids de quelques pièces de monnaie. Sa queue, longue de **7,5 à 10 cm**, compte pour plus de la moitié d’une longueur totale de 13 à 18 cm (université de Californie). Les oreilles paraissent grandes pour la tête, le museau est pointu. Si l’animal vous semble lourd, avec une queue épaisse, comparez avec notre guide [rat ou souris](/blog/rat-ou-souris-comment-reconnaitre) avant de choisir un piège.',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** à découvert : à Vigneux comme ailleurs, on l’aperçoit surtout le soir, au moment où elle quitte l’abri d’un meuble.' },
      },
      {
        nom: 'Ses crottes, un grain de riz noir et pointu',
        texte: 'Entre **50 et 75** par jour et par animal, longues de 3 à 6 mm : l’université du Nebraska donne là un moyen simple de mesurer l’activité. Nettoyez une étagère à l’humide, regardez le lendemain, comptez. Elles se concentrent près du nid et de la nourriture. Évitez de les toucher : Santé publique France cite la souris au nombre des rongeurs porteurs de la **leptospirose**. Un doute sur la taille ? Voyez [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à côté de pièces de monnaie : posez vous aussi un repère avant de photographier, la taille fait la différence avec le rat.' },
      },
      {
        nom: 'Un fond de placard qui raconte tout',
        texte: 'Miettes de carton, sachet de pâtes percé dans l’angle, **odeur musquée** : le placard bas de la cuisine est le premier que nous ouvrons. La souris n’a pas besoin d’eau, celle de ses aliments lui suffit (université de Californie). Un sac de riz ou de croquettes lui fournit donc le repas complet. Videz le meuble, mettez les denrées saines dans du verre ou du métal, et regardez la cloison du fond : la réponse est derrière.',
        photo: { ...PH_PLACARD, legende: 'Des crottes **au pied d’une cloison** : dans une cuisine de Vigneux, elles indiquent le côté par lequel la souris arrive, donc le trou à trouver.' },
      },
      {
        nom: 'La fente que l’âge du mur a ouverte',
        texte: 'Un joint de meulière qui s’effrite, un enduit décollé, une plinthe qui a travaillé : l’ouverture n’a rien de spectaculaire. L’université du Nebraska recommande des matières que ses dents n’entament pas : **mortier**, treillis de **cuivre**, fibre d’**inox**, maille métallique de 6 mm. Oubliez la paille de fer ordinaire, qui rouille. Notre article [par où entrent les souris](/blog/souris-par-ou-entrent-elles) passe en revue les endroits oubliés d’un logement.',
        photo: { ...PH_FENTE, legende: 'Une **souris blottie entre une pierre et un mur** : une terrasse ou un perron qui s’est écarté de la façade offre exactement ce genre d’abri.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des souris à Vigneux-sur-Seine ? Forêt, lacs, marché et logements habités de longue date',
    paras: [
      'La ville est plus verte qu’on ne le croit : en 2017, **38,87 %** de son territoire relevait des terres agricoles, de la forêt et des milieux assimilés, contre 51,02 % d’espaces construits (Wikipédia). Un jardin de Vigneux peut donc toucher un talus, une berge ou un sous-bois. À la belle saison, les petits rongeurs y trouvent graines et cachettes. Quand le froid s’installe, une maison chauffée devient bien plus accueillante, et une souris peut y vivre deux à trois ans, contre moins d’un an dehors.',
      'Autre trait local : on y reste. En 2023, **52,0 %** des ménages occupaient leur logement depuis dix ans ou plus, et les propriétaires depuis **18,9 ans** en moyenne (Insee). Une cave, un grenier ou un garage se remplit avec les années : vêtements d’enfants, revues, vieux coussins, matériel de camping. C’est de la matière à nid, car la souris déchiquette papier, tissu et isolant pour s’installer. Un tri du sous-sol fait partie du traitement au même titre que les pièges.',
      'À l’inverse, l’Insee comptait **855 logements vacants** en 2023, contre 565 en 2017. Un appartement fermé ou une maison en succession prive tout le monde de l’alerte la plus simple, celle de l’habitant qui entend gratter. Si une femelle s’y installe, elle peut avoir cinq à dix portées dans l’année, de cinq ou six petits chacune (université de Californie). Le voisin mitoyen est alors le premier à s’en apercevoir, et il faut convaincre le propriétaire d’ouvrir la porte.',
      'Reste l’eau, très présente avec la Seine, le **lac Montalbot**, le lac Frayé et le ru d’Oly, en partie souterrain. Elle inquiète, à tort s’il s’agit de souris : l’animal ne la recherche pas. En revanche, une partie de la commune se trouve en plaine inondable, et l’humidité répétée fatigue les enduits et les joints d’un sous-sol. Après une montée des eaux, faites le tour de la cave une lampe à la main : une fissure rebouchée au printemps évite un traitement en hiver.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Vigneux-sur-Seine (91270) : quatre temps, de la photo au mortier',
    etapes: [
      { t: 'Une image et une date', x: 'Envoyez sur WhatsApp une photo des crottes ou du trou, avec l’année approximative du bâtiment. Vous pouvez aussi appeler le **07 68 07 72 19**. Le traitement d’un appartement est proposé **dès 120 € TTC** ; maison, péniche, commerce ou immeuble font l’objet d’un devis gratuit, expliqué sur la page [tarifs de dératisation](/tarifs/deratisation).' },
      { t: 'Une inspection guidée par le bâti', x: 'Meulière, parpaing, béton ou cloison légère : le technicien adapte son parcours. Il ouvre les trappes, tire les socles de cuisine, éclaire les gaines et suit les crottes jusqu’à leur point de départ. Il vérifie aussi que l’animal est bien une souris.' },
      { t: 'Un dispositif posé sur le trajet', x: 'Pièges mécaniques ou connectés par paires, à trois mètres d’écart au maximum, plaques engluées le long des murs, ou postes d’appâtage fermés à clé réservés aux professionnels. Vous souhaitez éviter le raticide ? Le [piège multicapture Ekomille](/services/deratisation-ecologique) est une possibilité à étudier ensemble.' },
      { t: 'Une fermeture faite pour durer', x: 'Une fois les captures terminées, nous rebouchons les accès repérés avec un matériau adapté au mur. Un nouveau passage peut être prévu si besoin, selon le devis. Vous recevez une attestation, et la **garantie d’un an** s’applique.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Vigneux-sur-Seine (91270) : cinq situations types, selon l’âge du logement',
    cas: [
      { t: 'La maison de meulière des années 1920', x: 'Bruits sous le plancher du salon, crottes dans l’escalier de la cave. Le suspect est le mur enterré : joints vidés, soupirail sans grille, ancien passage de charbon. Pièges en cave et au rez-de-chaussée, puis reprise au mortier et grillage fin sur chaque aération.' },
      { t: 'Le pavillon bâti dans les années 1950', x: 'La cuisine a été refaite deux fois et l’ancienne évacuation dort derrière les meubles, jamais bouchée. La souris l’emprunte. Le traitement consiste à déposer les plinthes de cuisine, à piéger au ras du mur, puis à condamner le tuyau abandonné et le trou qui l’entoure.' },
      { t: 'L’appartement dans une tour des années 1960', x: 'Une souris aperçue au sixième étage n’a pas grimpé la façade : elle a suivi une colonne. On traite le logement, on ferme autour des tuyaux, et l’on demande au gestionnaire de faire vérifier les logements reliés à la même gaine.' },
      { t: 'Le trois-pièces livré il y a dix ans', x: 'Tout semble hermétique, sauf derrière le lave-vaisselle, où le percement fait le double du tuyau. Deux plaques, deux pièges, un peu de treillis de cuivre et de mortier : sur ce type de cas, le rebouchage compte davantage que la quantité de matériel.' },
      { t: 'Le commerce du boulevard et sa réserve', x: 'Des cartons rongés au pied d’un rayonnage, une livraison stockée contre le mur. Nous équipons la réserve en dehors des heures d’ouverture, traitons les accès et rappelons la règle de base : rien au sol, un espace libre derrière chaque étagère.' },
    ],
  },
  quiPaie: {
    titre: 'Souris dans un logement loué ou acheté à Vigneux-sur-Seine : qui commande, qui règle ?',
    paras: [
      'En 2023, **50,7 %** des ménages de Vigneux étaient locataires et **47,8 %** propriétaires de leur logement (Insee). Pour les seconds, pas de débat dans une maison : ils choisissent l’entreprise et paient le traitement. En appartement, le propriétaire s’occupe de ses pièces, le syndic des parties communes.',
      'En location, un bailleur ne peut pas proposer un logement infesté : c’est le sens de l’article 6 de la loi du 6 juillet 1989, et la fiche de Service-public.fr sur le logement décent va dans la même direction. Signalez les souris par un écrit daté, photos jointes, et gardez une copie. Pour les **35,0 %** de ménages logés en HLM vide (Insee), le courrier va à l’organisme. Si rien ne bouge, prenez conseil auprès de l’ADIL, puis d’un conciliateur de justice.',
      'Quand une entreprise traite la cave, le hall ou le local à poubelles, cette dépense compte parmi les charges que le bailleur peut récupérer sur ses locataires (Service-public.fr). Cela n’enlève rien à l’intérêt d’un signalement rapide. Nous avons rassemblé les cas courants dans [nuisibles en location ou copropriété, qui paie](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour un traitement contre les souris à Vigneux-sur-Seine ?', a: 'Pour un appartement, le traitement démarre **à 120 € TTC**. Une maison avec cave et garage, une péniche ou un magasin demandent un devis, gratuit, établi d’après vos photos ou sur place. Le reste de la grille se consulte ici : [nos tarifs](/tarifs/deratisation).' },
    { q: 'J’habite en lisière de Sénart : est-ce une souris ou un mulot ?', a: 'Les deux sont possibles près d’un bois, et la différence est difficile à faire quand l’animal file sous une étagère. Envoyez une photo de la bête, même prise par le piège, ou des crottes. Dans les deux cas, il faut fermer l’accès, mais l’emplacement des pièges ne sera pas le même.' },
    { q: 'Traitez-vous les péniches habitées de Port Premier ?', a: 'Oui, nous intervenons sur les bateaux-logements. Dites-nous comment on monte à bord, où passent l’eau et l’électricité et quelles trappes s’ouvrent. Le technicien cherche les liaisons avec le quai, pose des pièges aux endroits accessibles et protège les passages de câbles avec un matériau que la souris ne ronge pas.' },
    { q: 'Mon immeuble de la Croix-Blanche est en travaux : cela peut-il amener des souris ?', a: 'Oui, c’est possible : un chantier dérange les animaux présents et ouvre des passages provisoires. Bouchez les fentes autour de vos tuyaux, gardez les denrées dans des boîtes rigides et signalez les traces au gestionnaire. Précisez l’étage et la pièce, cela aide à remonter la bonne colonne.' },
    { q: 'Ma maison a été construite par des Castors dans les années 1950, que faut-il vérifier ?', a: 'Commencez par tout ce qui a été ajouté ou remplacé : évacuations, arrivée de gaz, chauffe-eau, extension. L’autoconstruction donne des maisons toutes différentes, sans plan type. Regardez aussi le bas des murs de cave et le dessous de l’escalier, puis envoyez-nous quelques images.' },
    { q: 'Le lac Montalbot ou le lac Frayé attirent-ils les souris ?', a: 'L’eau elle-même, non : la souris se contente de l’humidité de sa nourriture. Ce qui peut l’intéresser, ce sont les graines, les restes de pique-nique et la végétation basse. Un trou de belle taille dans une berge évoque plutôt un rat, sujet de la page [dératisation à Vigneux-sur-Seine](/deratisation/vigneux-sur-seine).' },
    { q: 'Je tiens un stand ou un commerce près du marché Anatole-France : comment protéger mes stocks ?', a: 'Stockez en bacs fermés et hors du sol, dégagez les murs et contrôlez les cartons à leur arrivée. Une souris grimpe et saute à environ 25 cm : une palette basse ne l’arrête pas. Nous pouvons équiper la réserve et remettre une attestation, utile en cas de contrôle d’hygiène.' },
    { q: 'Ma cave a pris l’eau lors d’une crue : dois-je craindre des souris ensuite ?', a: 'La crue n’apporte pas forcément de souris, mais elle peut dégrader joints, portes et cartons. Une fois la cave sèche, jetez ce qui est mouillé, brossez les murs et repérez les trous de plus de 6 mm. Fermez-les avec du mortier, qui supporte l’humidité mieux que la mousse.' },
    { q: 'Nous sommes dans un immeuble neuf près du Clos de la Régale : comment une souris a-t-elle pu entrer ?', a: 'Par le parking, une porte restée ouverte, un carton d’emménagement ou un fourreau non bouché. Vérifiez d’abord les arrivées d’eau sous l’évier et derrière les WC. Si la construction est récente, prévenez aussi le syndic : un défaut répété d’un logement à l’autre se corrige mieux à l’échelle du bâtiment.' },
    { q: 'La maison voisine est vide et j’entends gratter au mur mitoyen : que faire ?', a: 'Prévenez son propriétaire par écrit, avec la date des bruits, et proposez une inspection commune. De votre côté, faites poser des pièges au pied du mur et fermer vos ouvertures. Notre article [souris dans les murs](/blog/souris-dans-les-murs-cloisons) aide à localiser le bruit avant de percer quoi que ce soit.' },
    { q: 'Une souris peut-elle venir par la gare ou les voies du RER D ?', a: 'Rien ne permet de l’affirmer pour un logement donné. Un talus offre de la végétation et des abris, mais la souris vit dans un rayon très court. Si vous habitez près de la voie ferrée, le plus utile reste d’inspecter votre propre façade et le bas de vos portes.' },
    { q: 'Faut-il vider la cave avant votre venue ?', a: 'Pas entièrement. Dégagez un passage le long des murs et l’accès aux compteurs, puis laissez les traces en place, elles nous guident. Le tri viendra après le piégeage, car déplacer des cartons habités vers l’étage reviendrait à déménager la souris avec eux.' },
    { q: 'Peut-on éviter le poison avec des enfants à la maison ?', a: 'Oui. Pièges mécaniques sous un meuble ou dans une boîte, plaques derrière un socle, rebouchage soigné : un traitement sans raticide est possible dans un logement familial. Si un appât est nécessaire, il reste dans un poste verrouillé, hors de portée. Dites-nous l’âge des enfants et la présence d’animaux.' },
    { q: 'Que valent les boîtiers à ultrasons vendus pour les garages ?', a: 'Peu de chose : leur intérêt est très limité d’après l’université de Californie. L’appareil ne ferme aucun trou et n’enlève pas la nourriture. Consacrez plutôt cette somme à un bas de porte et à deux grilles métalliques. Le sujet est développé dans [les ultrasons sont-ils efficaces](/blog/ultrasons-anti-rongeurs-efficaces).' },
    { q: 'Je loue une chambre à des voyageurs et j’ai vu une souris : comment réagir ?', a: 'Suspendez l’accès au garde-manger, photographiez les traces et prévenez-nous avec les dates d’arrivée. Une plaque ou un piège mal placé dans une chambre fait mauvais effet : il vaut mieux des emplacements cachés et un accès refermé. Voir aussi [un cas de souris en location de courte durée](/blog/souris-airbnb-saint-maur-des-fosses).' },
    { q: 'Comment nettoyer un garage où une souris a vécu ?', a: 'Aérez pendant 30 minutes, portez des gants, mouillez crottes et nid avec de l’eau de Javel diluée (un volume pour neuf d’eau) et attendez cinq minutes. Essuyez avec du papier jetable. Balai et aspirateur sont à proscrire sur des crottes sèches, rappellent les centres américains de contrôle des maladies.' },
    { q: 'Au bout de combien de temps est-on débarrassé des souris ?', a: 'Un piège peut fonctionner la première nuit, alors qu’un appât agit en plusieurs jours. La durée dépend du nombre d’animaux, des étages reliés et surtout du trou d’entrée. Un pavillon encombré prend davantage de temps qu’un studio. Le technicien vous donne son estimation après l’inspection, sans promesse en l’air.' },
    { q: 'Êtes-vous joignables pour une urgence un dimanche à Vigneux ?', a: 'Oui, nous travaillons tous les jours, week-end compris. Décrivez ce qui rend la situation urgente : bébé dans la pièce, câble rongé, commerce qui ouvre le lendemain. En attendant, fermez la porte, glissez un linge serré dessous et ne laissez ni gamelle ni corbeille de fruits accessible.' },
    { q: 'Intervenez-vous contre les souris dans les communes voisines de Vigneux-sur-Seine ?', a: 'Oui : au nord-est à [Villeneuve-Saint-Georges](/souris/villeneuve-saint-georges), et de l’autre côté de la Seine à [Ablon-sur-Seine](/souris/ablon-sur-seine), [Villeneuve-le-Roi](/souris/villeneuve-le-roi) et [Athis-Mons](/souris/athis-mons). Pour Draveil, Montgeron et le reste du département, consultez la page [souris en Essonne](/souris/essonne).' },
    { q: 'Que se passe-t-il si je revois une souris quelques mois après le traitement ?', a: 'Appelez-nous : la garantie est d’un an. Nous regardons si un nouveau trou est apparu ou si un ancien s’est rouvert. Notez l’endroit et l’heure de l’observation, et signalez tout chantier récent dans la maison. Les conditions sont écrites sur votre devis.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_VIG, WIKI_VILLE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à Vigneux-sur-Seine (91270) : ce qu’il faut retenir en une minute',
      points: [
        '**Le bon réflexe** : dire l’âge du bâtiment, il oriente la recherche dès l’appel.',
        '**Maison ancienne** : joints de meulière, soupirail, cave et escalier.',
        '**Immeuble des années 1960** : colonnes de tuyaux, trappes et porte palière.',
        '**Logement récent** : percements derrière la cuisine et accès au parking.',
        '**Prix** : dès 120 € TTC en appartement, devis gratuit pour tout le reste.',
        '**Matériel** : pièges, plaques, postes fermés à clé, ou formule sans raticide.',
        '**Après** : ouvertures rebouchées, attestation et garantie d’un an.',
      ],
    },
    barometre: 'Les nombres cités pour Vigneux-sur-Seine viennent du recensement 2023 de l’Insee et de Wikipédia. Ils décrivent des logements et un territoire, jamais une quantité de souris. La biologie de l’animal est tirée de publications universitaires et d’organismes de santé. Le déroulé complet, valable dans toute la région, se trouve ici : [notre service contre les souris](/services/souris).',
    interventionNote: 'Pour voir à quoi ressemble une capture réelle, lisez [notre chantier de Paris 11e](/blog/souris-plaque-engluee-paris-11). Le logement n’a rien d’une maison de Vigneux, mais le raisonnement est identique : repérer le trajet, poser contre le mur, puis fermer.',
    methodes: {
      titre: 'Pièges, plaques, appâts : quelle méthode contre les souris dans votre logement de Vigneux ?',
      intro: 'Aucun outil ne convient partout. Une cave humide abîme la colle, une péniche manque de place, un salon demande de la discrétion. Voici nos choix, matériau par matériau et pièce par pièce.',
      items: [
        { t: 'Le piège mécanique, pour les caves et les garages', x: 'Il supporte la poussière et le froid. Placé par paire, déclencheur contre le mur, il capture une souris qui longe toujours les parois.' },
        { t: 'La plaque engluée, pour les meubles de cuisine', x: 'Très plate, elle se glisse derrière un socle ou sous un évier. Elle doit rester au sec, hors de portée des enfants et des animaux.' },
        { t: 'Le piège connecté, pour les lieux que l’on visite peu', x: 'Local technique, résidence secondaire, maison en vente : il signale la prise sans qu’il faille ouvrir chaque jour.' },
        { t: 'Le poste verrouillé, pour une présence installée', x: 'Il renferme un produit biocide destiné aux professionnels. Seul un technicien Certibiocide de notre équipe le pose et le manipule.' },
        { t: 'Le rebouchage, pour toutes les époques', x: 'Mortier dans la pierre, treillis de cuivre autour d’un tuyau, grillage fin sur une aération. C’est la seule méthode qui continue d’agir quand les pièges sont repartis.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des souris à Vigneux-sur-Seine : ce que change notre façon de travailler',
      items: [
        { t: 'Nous lisons le bâtiment', x: 'L’année, les matériaux et les travaux passés donnent les premières pistes, avant même d’ouvrir un placard.' },
        { t: 'Nous nommons l’animal', x: 'Souris, mulot ou rat : l’élimination ne commence qu’une fois le doute levé.' },
        { t: 'Nous fermons derrière nous', x: 'Le colmatage fait partie de la méthode. Sans lui, la prochaine souris trouvera la même entrée.' },
        { t: 'Nous annonçons le prix avant', x: 'Un devis gratuit précise ce qui sera fait, sur photo quand elle suffit, sinon après visite.' },
        { t: 'Nous savons rester discrets', x: 'Demandez un véhicule banalisé si vous ne voulez pas que la rue ou la résidence s’interroge.' },
        { t: 'Nous laissons une preuve', x: 'L’attestation d’intervention peut être transmise à votre bailleur, au syndic ou lors d’un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Une souris chez vous à Vigneux-sur-Seine : les gestes utiles avant notre arrivée',
      faire: [
        'Noter **l’heure et la pièce** de chaque bruit ou apparition.',
        'Mettre riz, pâtes et croquettes dans des **boîtes en métal ou en verre**.',
        'Dégager **vingt centimètres** le long des murs de la cave et du garage.',
        'Chercher l’**année de construction** et la date des derniers travaux.',
        'Prévenir le **voisin de palier** ou de mur mitoyen, qui a peut-être vu la même chose.',
      ],
      eviter: [
        'Boucher le trou **avant d’avoir piégé** : la souris resterait dans la cloison.',
        'Verser du **raticide en vrac** dans une cave ou un jardin.',
        'Relâcher l’animal **près du lac** : il peut revenir, même de 800 mètres.',
        'Aspirer des **crottes sèches**.',
        'Changer les pièges de place **tous les soirs**.',
      ],
      note: 'Vous avez déjà des pièges ? Notre guide [où poser un piège à souris](/blog/ou-poser-piege-a-souris) montre les bons emplacements. Laissez-les armés jusqu’à notre passage et dites-nous lesquels ont pris.',
    },
    tarifsIntro: 'À Vigneux-sur-Seine, un appartement se traite dès 120 € TTC. Pour une maison, une péniche, un commerce ou un immeuble, le devis est gratuit : il tient compte de la surface, des niveaux, de l’encombrement et des ouvertures à fermer.',
    garantie: {
      titre: 'Un an de garantie à Vigneux-sur-Seine, même quand la maison continue de bouger',
      paras: [
        'Un pavillon ancien travaille, un tuyau se remplace, un joint de garage finit par céder. Si des souris reviennent pendant l’année qui suit le traitement, contactez-nous : la garantie est là pour cela. Nous reprenons la recherche à partir des accès déjà connus.',
        'Conservez le devis et l’attestation avec les papiers du logement. Et prévenez-nous si vous faites percer un mur ou changer la cuisine : quelques minutes de rebouchage le jour des travaux valent mieux qu’un nouvel épisode.',
      ],
    },
    pros: {
      titre: 'Commerces, copropriétés et locaux de Vigneux-sur-Seine : garder les souris à distance',
      intro: 'Pour un professionnel, une seule crotte dans une réserve coûte plus cher qu’un traitement. Nous adaptons l’intervention à vos horaires et à votre activité, toujours sur devis.',
      items: [
        { t: 'Commerces alimentaires et restaurants', x: 'Le règlement (CE) 852/2004 demande une organisation contre les nuisibles. Nous inspectons réserve, arrière-cour et zone de livraison, puis remettons une attestation.' },
        { t: 'Syndics et bailleurs', x: 'Un traitement par colonne de logements plutôt que porte par porte, avec les caves et le local à déchets quand il y en a.' },
        { t: 'Bureaux et locaux des zones d’activités', x: 'À la Pierre à Mousseaux ou à la Fosse Montalbot, nous regardons quais, faux plafonds et coin repas, là où les miettes s’accumulent.' },
        { t: 'Foyers et Ehpad', x: 'Des dispositifs fermés et cachés, une intervention calme, coordonnée avec le responsable du site.' },
      ],
    },
    prevention: {
      titre: 'Empêcher les souris de revenir à Vigneux-sur-Seine : cinq contrôles selon votre logement',
      items: [
        { t: 'Meulière : la tournée des joints', x: 'Une fois par an, passez un tournevis dans les joints bas. Ceux qui se vident se refont au mortier, avant l’hiver.' },
        { t: 'Pavillon : les tuyaux oubliés', x: 'Après chaque rénovation, demandez ce que devient l’ancienne évacuation. Un tube coupé et laissé ouvert est une entrée.' },
        { t: 'Appartement : la trappe des WC', x: 'Ouvrez-la, éclairez autour de la colonne et faites fermer tout jour de plus de 6 mm.' },
        { t: 'Logement neuf : la cave et le parking', x: 'Ne stockez ni graines ni croquettes au sous-sol, et signalez une porte qui ne ferme plus.' },
        { t: 'Bord de forêt : une bande nette', x: 'Tondez au pied de la façade, éloignez le bois de chauffage et rentrez les mangeoires la nuit.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Vigneux-sur-Seine (91270) : comment nous joindre',
      paras: [
        'Un câble électrique dénudé, une souris dans un lit d’enfant, un restaurant qui découvre des crottes avant le service : ce sont de vraies urgences. Si un fil est touché, coupez le circuit et n’y mettez pas les mains, car des câbles rongés peuvent provoquer un incendie (université de Californie).',
        'Composez le **07 68 07 72 19** ou écrivez sur WhatsApp, tous les jours, le soir et le week-end aussi. Trois informations suffisent pour commencer : le quartier, l’époque du bâtiment et l’endroit des traces. Notre exterminateur prépare ainsi le matériel qui convient à votre logement.',
      ],
    },
    mairieNote: 'Dépôt d’ordures, terrain à l’abandon ou rongeurs visibles dans une rue de Vigneux-sur-Seine : le signalement se fait auprès de la mairie, compétente pour la salubrité publique. Dans un logement, une cave privée ou un jardin, c’est à l’occupant, au propriétaire ou au syndic de faire appel à une entreprise.',
  },
}
export default fiche
