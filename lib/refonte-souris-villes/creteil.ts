import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Créteil : page modèle de la refonte souris (18/12/2026). Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/creteil.txt et infos.py ; faits sur la souris : sources de lib/refonte-souris-commun.ts.
const GEO = geo('94028', 'Créteil')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Caves du Mont-Mesly, parkings souterrains autour du lac, faux plafonds des bureaux de la préfecture, cabanons des îles de la Marne : à Créteil, la souris domestique trouve un abri à chaque niveau de la ville. Nous suivons ses traces jusqu’au nid, posons pièges et postes sécurisés, puis rebouchons ses passages de 6 mm.',
  societe: {
    titre: 'Société de dératisation à Créteil (94000) : une préfecture à deux visages pour les souris',
    paras: [
      'Préfecture du Val-de-Marne, Créteil rassemble **93 397 habitants** sur **11,42 km²** (Insee). Pour une souris, la ville offre deux mondes collés l’un à l’autre. D’un côté, le Créteil bâti à partir de **1955**, du **Mont-Mesly** au « Nouveau Créteil » de la préfecture, avec ses **caves**, ses **parkings souterrains** et ses **locaux à poubelles**. De l’autre, la plaine entre Seine et Marne, ses îles, ses **jardins** et ses **pavillons**, où l’animal circule entre haies, garages et vides sanitaires.',
      'La souris domestique ne demande presque rien : une ouverture d’environ **6 mm**, un peu de papier, d’isolant ou de tissu pour son nid, et de quoi grignoter. Elle n’a même pas besoin de point d’eau (université de Californie). Surtout, elle s’éloigne rarement à plus de **9 mètres** de son nid : celle qui file sous votre four loge tout près, dans une cloison ou le socle d’un meuble de cuisine. Notre **société de dératisation** part de là : trouver le nid et le chemin avant tout traitement, plutôt que de disperser du produit au hasard.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice**, juste au nord de Créteil, 7 jours sur 7. Pour les rats des berges, voyez la [dératisation à Créteil](/deratisation/creteil) ; pour les insectes des gaines, [cafards à Créteil](/cafards/creteil). Un logement très encombré, où les souris nichent dans les piles de papiers, demande parfois un [nettoyage Diogène à Créteil](/nettoyage-diogene/creteil) avant tout piégeage.',
    ],
  },
  chiffres: [
    { valeur: '8 179 hab/km²', texte: 'à Créteil, d’après les données Insee : des logements serrés qui partagent caves, colonnes et vides techniques, des couloirs tout trouvés d’un appartement à l’autre.', source: GEO },
    { valeur: '6 mm', texte: 'suffisent à une souris domestique pour se glisser dans un bâtiment, selon l’université de Californie : le jour laissé autour d’un tuyau de chauffage mal jointé lui ouvre la porte.', source: UC_IPM_SOURIS },
    { valeur: '9 m', texte: 'environ : la distance au-delà de laquelle une souris s’aventure rarement depuis son nid (université de Californie). Vue dans la cuisine, elle loge tout près.', source: UC_IPM_SOURIS },
    { valeur: '50 à 75', texte: 'crottes par jour et par souris, de 3 à 6 mm chacune, d’après l’université du Nebraska : en quelques nuits, le fond d’un placard en est parsemé.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Créteil : du lac aux îles de la Marne, ce que cache chaque secteur',
    intro: 'Créteil compte **vingt quartiers** (Wikipédia). Côté souris, ils forment cinq paysages aux cachettes et aux entrées différentes : le **lac** au sud-ouest, le **Mont-Mesly** à l’est, l’**Échat** avec l’hôpital et l’université, le **centre** autour de la préfecture, et les **îles et bras de la Marne**.',
    zones: [
      {
        nom: 'Le lac, le Front de Lac et la Pointe du Lac',
        texte: 'Le **lac de Créteil**, ancienne sablière devenue plan d’eau au milieu des années 1970, est bordé de résidences et de l’**île de loisirs**. Autour de la **Pointe du Lac**, terminus de la ligne 8, les immeubles ont des **parkings souterrains** et des locaux techniques où une souris vit à l’écart de tout passage. Leurs points faibles : chemins de câbles vers les étages, trappes de visite, bas de portes coupe-feu. Nous les inspectons à la lampe avant tout traitement, en distinguant la souris du rat, qui se plaît davantage sur les berges.',
        photo: photoVille('creteil', 'lac-de-creteil-roseaux.jpg', 'Le lac de Créteil, ses roseaux au premier plan et des tours à l’horizon', 'Le **lac de Créteil** et ses roseaux : les rives sont plutôt le terrain du rat, les sous-sols chauffés des résidences voisines celui de la souris.', 'Paul Fleury', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Le_lac_de_Cr%C3%A9teil_-_panoramio_(1).jpg'),
      },
      {
        nom: 'Le Mont-Mesly, la colline des caves',
        texte: 'Seule colline de la ville, le **Mont-Mesly** a fourni de la pierre à plâtre dès le XVIIe siècle avant d’être couvert d’immeubles collectifs à partir de 1955. Sous ces résidences s’alignent des **caves** où chacun entrepose cartons, vieux matelas et sacs de vêtements : la matière première d’un nid. De là, la souris rejoint les cuisines par les **gaines** et les colonnes. Un traitement qui tient couvre donc le sous-sol entier, décidé avec le **bailleur** ou le **syndic**.',
        photo: photoVille('creteil', 'mont-mesly-place-abbaye.jpg', 'La place de l’Abbaye au Mont-Mesly, une sculpture en pierre et des immeubles', 'La **place de l’Abbaye**, au Mont-Mesly : sous les immeubles, les caves encombrées fournissent aux souris de quoi garnir leur nid.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Abbaye_-_Cr%C3%A9teil_(FR94)_-_2021-03-26_-_2.jpg'),
      },
      {
        nom: 'L’Échat, l’hôpital Henri-Mondor et l’université',
        texte: 'Autour de la station **L’Échat**, ouverte en 1973, le **CHU Henri-Mondor** et l’**université Paris-Est Créteil**, avec plus de **25 000 étudiants**, font vivre un secteur de résidences étudiantes, de cuisines collectives et de locaux techniques. Poubelle de couloir mal fermée, colis entassés, paquet de pâtes ouvert : la souris y mange en toute saison. Dans un studio, elle arrive en général par le coffrage de la kitchenette ou le tuyau d’évacuation. En résidence, le traitement de toutes les cuisines collectives d’un étage se fait le même jour.',
        photo: photoVille('creteil', 'hopital-henri-mondor.jpg', 'Le bâtiment principal de l’hôpital Henri-Mondor à Créteil', 'L’**hôpital Henri-Mondor**, à l’Échat : tout autour, résidences étudiantes et cuisines collectives où une souris trouve à manger en toute saison.', 'Sam67fr', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:Creteil_-_Hopital_Henri_Mondor.jpg'),
      },
      {
        nom: 'Le Nouveau Créteil : les Choux, la préfecture et Créteil Soleil',
        texte: 'Autour de la **préfecture**, de l’**hôtel de ville** et du centre commercial **Créteil Soleil** se mêlent logements, bureaux et commerces. Les souris y profitent de ce que personne ne regarde : le dessus des **faux plafonds**, les goulottes de câbles, les réserves des boutiques, les **locaux poubelles** des restaurants. Installée au-dessus des dalles d’un bureau, une souris descend le soir visiter les tiroirs. Aux **Choux**, les tours cylindriques du quartier, les colonnes techniques relient tous les étages. Pour les commerces, le traitement se fait avant l’ouverture ou après la fermeture.',
        photo: photoVille('creteil', 'square-marcel-pagnol.jpg', 'Bancs, massif fleuri et aire de jeux du square Marcel-Pagnol à Créteil avec les choux en fond', 'Le **square Marcel-Pagnol** et, en fond, les tours des **Choux** : dans un immeuble haut, les colonnes techniques servent d’escalier aux souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Marcel_Pagnol_-_Cr%C3%A9teil_(FR94)_-_2021-03-31_-_1.jpg'),
      },
      {
        nom: 'Les îles, les bras de la Marne et les pavillons',
        texte: 'À l’est, la **Marne** achève sa dernière boucle avant de rejoindre la Seine. Le long du **quai de halage**, des bras du **Chapitre** et **Sainte-Catherine**, et sur les îles **Brise-Pain** ou **Sainte-Catherine**, Créteil change d’échelle : maisons, haies, potagers, **jardins familiaux** et cabanons. La souris va et vient entre dehors et dedans : tas de bois, abri de jardin, garage, **vide sanitaire**, puis cuisine. Nous contrôlons les grilles d’aération, le seuil du garage et les passages de gaines, puis nous les fermons au grillage fin ou au mortier.',
        photo: photoVille('creteil', 'jardins-familiaux-brise-pain.jpg', 'Cabanons en bois et parcelles des jardins familiaux de l’île Brise-Pain à Créteil', 'Les **jardins familiaux de l’île Brise-Pain** : un sachet de graines oublié dans un cabanon suffit à fixer une souris sur la parcelle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardins_Familiaux_%C3%8Ele_Brise_Pain_-_Cr%C3%A9teil_(FR94)_-_2021-03-04_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître une souris à Créteil : l’animal et ses traces en 4 photos',
    intro: 'On voit rarement la souris elle-même : elle est surtout active après la tombée de la nuit et avant l’aube (université du Nebraska). Ce sont ses traces qui la trahissent, dans un placard de cuisine du Mont-Mesly comme dans un cabanon de l’île Brise-Pain. Comparez avec ces photos, ou envoyez-nous la vôtre sur WhatsApp.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: '**13 à 18 cm** queue comprise, dont **7,5 à 10 cm** de queue, pour un poids de **11 à 30 g** (université de Californie, Wikipédia). Elle se faufile par une fente de **6 mm** et saute à **environ 25 cm** de haut (université du Nebraska). En cas de doute avec un jeune rat, une photo nette tranche ([rat ou souris : les différences](/blog/rat-ou-souris-comment-reconnaitre)).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : celle que l’on surprend le soir le long d’une plinthe, dans un appartement cristolien comme dans un pavillon des bords de Marne.' },
      },
      {
        nom: 'Les crottes, le premier indice',
        texte: '**3 à 6 mm**, sombres, et **50 à 75 par jour** et par souris (université du Nebraska). On les trouve le long des murs et au fond des tiroirs. Ne les balayez pas et ne les aspirez pas à sec : la souris fait partie des rongeurs réservoirs de la **leptospirose** (Santé publique France), et l’université de Californie cite aussi la **salmonellose** et la **chorioméningite lymphocytaire** ([reconnaître des crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de pièces de monnaie : quelques millimètres chacune, à chercher derrière le réfrigérateur ou dans le tiroir à couverts.' },
      },
      {
        nom: 'Le fond des placards et le nid',
        texte: 'Sachets percés, miettes de carton, papier déchiqueté, **odeur musquée** dans un placard fermé : la souris a trouvé une réserve. Son nid, une boule de fibres arrachées à du papier, de l’isolant ou du tissu, se cache derrière un tiroir, sous une baignoire ou dans un carton de cave ([souris dans la cuisine : que faire](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Des **crottes au fond d’un placard**, au pied d’une cloison : dans une cuisine de Créteil, c’est là et derrière l’électroménager que nous regardons en premier.' },
      },
      {
        nom: 'Les passages par les fentes',
        texte: 'Toute ouverture de **6 mm** ou plus est une porte : passage d’un tuyau sous l’évier, gaine électrique, grille d’aération de vide sanitaire, bas de porte de garage, fissure au pied d’un mur de pierre ou de brique. L’université du Nebraska conseille de les boucher avec du **treillis de cuivre**, de la **fibre d’inox**, un **grillage à mailles de 6 mm** ou du **mortier** ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **souris dans une fente** entre un mur et une pierre : sur une maison des îles de la Marne, chaque interstice de façade se contrôle.' },
      },
    ],
  },
  local: {
    titre: 'Créteil côté souris : sous-sols, hiver, flux de marchandises et jardins',
    paras: [
      'Une grande partie de Créteil vit au-dessus d’un sous-sol : caves du Mont-Mesly, parkings du Front de Lac et de la Pointe du Lac, réserves des commerces du centre. Ces espaces restent à l’abri du gel, sont peu visités et reçoivent des objets que plus personne ne range. Il ne manque à la souris que la nourriture, à quelques mètres : un local poubelles mal fermé, un sac de croquettes au fond d’un box. La supprimer fait partie du traitement, au même titre que les pièges.',
      'Dehors, une souris vit moins d’un an ; à l’abri d’un bâtiment, deux à trois ans (Wikipédia). Le climat de Créteil, océanique altéré avec un hiver froid selon Météo-France, donne tout son prix à une cave tiède ou à une chaufferie. Et à l’abri, rien ne freine sa reproduction : **5 à 10 portées par an** d’environ 5 ou 6 petits, 18 à 21 jours de gestation, des jeunes adultes vers **5 ou 6 semaines** (université de Californie). Un couple installé en novembre peut devenir une petite colonie avant le printemps.',
      'Créteil est aussi une ville de flux : quatre stations de la **ligne 8**, le **RER D** à Créteil-Pompadour, les bus en site propre **TVM** et **393**, l’**A86**, le téléphérique **Câble 1** depuis décembre 2025. Ce trafic s’accompagne de livraisons, de cartons et de déchets alimentaires autour du centre commercial. Pour un commerce, vérifier les colis à la réception et évacuer les emballages chaque soir retire aux souris des cachettes toutes prêtes.',
      'Enfin, Créteil garde un visage de bourg et de pavillons. Le village médiéval, né au croisement de cinq routes, ne comptait qu’une soixantaine de maisons vers 1390 ; autour de l’église Saint-Christophe et du colombier, dans les secteurs pavillonnaires et sur les îles, on trouve des maisons avec cave, sous-sol et jardin. La souris y entre par le bas : soupirail, grille de vide sanitaire, porte de garage. Composteur, graines pour oiseaux et gamelles laissées dehors la retiennent près de la façade. Le traitement d’un pavillon se chiffre sur devis, après une visite de la cave aux combles.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Créteil (94000) : du diagnostic au rebouchage, en 4 étapes',
    etapes: [
      { t: 'Le diagnostic sur photo', x: 'Une photo de crottes ou d’un sachet rongé sur WhatsApp, ou un appel au **07 68 07 72 19** : nous confirmons souris ou rat et donnons le prix avant de venir. **Dès 120 € TTC** pour un appartement ; maison, commerce ou copropriété sur devis ([nos tarifs](/tarifs/deratisation)).' },
      { t: 'La recherche du nid et des passages', x: 'Lampe à la main, le technicien suit les crottes jusqu’au nid : socles des meubles de cuisine, coffrages, plinthes, faux plafond, cave. Il note chaque ouverture de 6 mm et plus : gaines et caves en résidence, vide sanitaire et garage en pavillon, réserve en commerce.' },
      { t: 'Les pièges et les postes', x: 'Pièges mécaniques ou connectés posés **par paires**, tous les **3 mètres** au plus le long des passages (université de Californie), plaques engluées contre les murs, et **postes d’appâtage sécurisés** fermés à clé, garnis d’un produit biocide réservé aux professionnels. Sans raticide, le [piège multicapture Ekomille](/services/deratisation-ecologique) est une autre voie.' },
      { t: 'Le rebouchage et le contrôle', x: 'Une fois les captures faites, les passages sont fermés : treillis métallique, fibre d’inox, grillage fin ou mortier. Suivent un contrôle, puis un second passage si besoin ou selon ce que prévoit le devis. **Garantie 1 an** et attestation pour le bailleur, le syndic ou le contrôle d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Créteil (94000) : cinq situations que nous connaissons bien',
    cas: [
      { t: 'La cuisine d’un appartement au Mont-Mesly', x: 'Crottes dans le tiroir à couverts, paquet de céréales percé : le nid se trouve en général sous le meuble d’évier ou dans le coffrage de la colonne d’eau, et la souris monte de la cave. Nous traitons le logement, refermons le jour autour des tuyaux et signalons la cave au syndic ou au bailleur, sans quoi une autre souris reprendra le même chemin.' },
      { t: 'Le parking ou la cave d’une résidence près du lac', x: 'Boxes remplis de cartons, câbles qui montent vers les étages : postes d’appâtage fermés à clé et numérotés, relevés à chaque visite, puis fermeture des trappes et des passages de gaines. Des crottes bien plus grosses signalent un rat : voyez alors la [dératisation à Créteil](/deratisation/creteil).' },
      { t: 'Des grattements dans le faux plafond d’un bureau', x: 'Bruits en fin de journée, gaines rongées, crottes sur un clavier le matin. Attention : des fils rongés peuvent causer un incendie, rappelle l’université de Californie. Traitement hors des heures de travail, pièges au-dessus des dalles, goulottes rebouchées.' },
      { t: 'Le pavillon au bord de la Marne', x: 'Une souris au garage, puis dans la cuisine, entrée par une grille de vide sanitaire abîmée ou un bas de porte, attirée par les graines, le composteur ou la gamelle du chien. Visite de la cave aux combles, pièges au garage et à la cuisine, grilles doublées d’un grillage à mailles de 6 mm.' },
      { t: 'Le commerce de bouche ou le restaurant du centre', x: 'Le règlement européen 852/2004 impose aux exploitants alimentaires des procédures de lutte contre les nuisibles. Pour une boulangerie, une épicerie ou un restaurant, nous posons un dispositif numéroté, tenons un registre des contrôles et remettons une attestation pour l’inspection, avec des passages hors service.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Créteil : locataire, propriétaire ou syndic, qui règle la facture ?',
    paras: [
      'La loi du 6 juillet 1989 (article 6) oblige le bailleur à louer un logement exempt de toute infestation d’espèces nuisibles et parasites ; service-public.fr rappelle qu’un logement décent ne doit pas abriter d’animaux nuisibles. Souris présentes à votre arrivée ou dans les premières semaines : demandez par écrit au propriétaire de prendre le traitement en charge, photos datées à l’appui.',
      'En résidence, caves, parkings, locaux poubelles et gaines sont des parties communes : leur dératisation relève du syndic ou du bailleur, et son coût entre dans les charges récupérables sur les locataires (service-public.fr). Traiter un seul appartement quand les souris vivent dans la cave revient à écoper sans boucher la voie d’eau : prévenez le gestionnaire et vos voisins de palier.',
      'Propriétaire d’un pavillon, vous gérez seul votre maison ; commerçant, vous devez pouvoir justifier vos mesures contre les nuisibles. Notre attestation détaille les points d’entrée trouvés et les pièces traitées. Le détail des règles : [nuisibles en location et en copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour des souris dans un appartement de Créteil ?', a: '**Dès 120 € TTC** pour un appartement, du studio près de l’université au grand logement du Mont-Mesly. Maison avec sous-sol, commerce ou parties communes : prix sur devis gratuit, après photo ou visite, toujours connu avant l’intervention ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Pouvez-vous venir en urgence le soir ou le week-end à Créteil ?', a: 'Oui, 7 jours sur 7, soirées et week-ends compris. Souris dans la chambre d’un bébé, cuisine de restaurant à la veille d’un contrôle, fils rongés près du tableau électrique : décrivez la situation par téléphone ou sur WhatsApp, nous proposons un créneau et un prix depuis notre base voisine de Saint-Maurice.' },
    { q: 'Des souris dans les caves de ma résidence au Mont-Mesly : à qui m’adresser ?', a: 'Au syndic ou au bailleur, par écrit, photos à l’appui : les caves sont des parties communes. De votre côté, retirez ce qui peut servir de nid (cartons, papiers, textiles) et rangez la nourriture dans du métal ou du verre. Sans traitement du sous-sol entier, les souris remontent par les gaines.' },
    { q: 'J’habite dans une tour des Choux : comment une souris arrive-t-elle jusqu’à mon étage ?', a: 'Par l’intérieur du bâtiment : gaines techniques, colonnes d’eau et coffrages relient les étages, et la souris s’y déplace à l’abri des regards. Elle entre chez vous par le jour laissé autour d’une canalisation, sous l’évier ou derrière la baignoire. Nous refermons ces passages et prévenons le gestionnaire si la colonne est touchée.' },
    { q: 'Il y a des souris dans le parking souterrain de mon immeuble près du lac : faut-il s’inquiéter ?', a: 'Oui si rien n’est fait : le parking communique avec les étages par les gaines et les escaliers. Regardez la taille des crottes, 3 à 6 mm pour une souris, bien plus pour un rat, plus présent près de l’eau. Prévenez le syndic : le parking se traite avec des postes fermés à clé, hors de portée des enfants.' },
    { q: 'Je loue un studio près de l’université : les souris viennent-elles de chez moi ?', a: 'Pas forcément : en résidence étudiante, elles circulent entre chambres, cuisines collectives et locaux poubelles. Prévenez le gestionnaire par écrit, rangez vos provisions dans des boîtes fermées et ne gardez pas de déchets dans la chambre. Chez un particulier, c’est en principe au bailleur de faire venir un professionnel.' },
    { q: 'Ma maison est au bord de la Marne : les souris viennent-elles de la rivière ?', a: 'Pas directement. La souris domestique n’a pas besoin de boire (université de Californie) : ce qui l’attire, ce sont le jardin, les haies, l’abri de jardin et la chaleur de la maison. Le rongeur des berges est plutôt le surmulot ; pour de gros terriers près de l’eau, voyez la [dératisation à Créteil](/deratisation/creteil).' },
    { q: 'Mon cabanon des jardins familiaux de l’île Brise-Pain est visité par les souris : que faire ?', a: 'Rangez graines et semences dans des bidons fermés, surélevez ce qui est posé au sol et bouchez les interstices de plus de 6 mm au grillage fin. Évitez la paille de fer, qui rouille vite au bord de la Marne. Pour un piégeage, nous adaptons le dispositif aux enfants et aux animaux qui passent dans les jardins.' },
    { q: 'J’ai une maison ancienne avec cave dans le vieux Créteil : par où entrent les souris ?', a: 'Par le bas : soupirail sans grillage, porte de cave mal ajustée, fissure dans un mur de pierre, tuyau qui traverse les fondations, grille de vide sanitaire cassée. Une ouverture de 6 mm suffit. Nous faisons le tour de la maison à la lampe, de la cave au grenier, puis rebouchons au mortier ou au treillis métallique.' },
    { q: 'Des souris dans le faux plafond de nos bureaux près de la préfecture : comment traitez-vous ?', a: 'Hors des heures de bureau. Le technicien soulève les dalles, cherche crottes et nid au-dessus, puis pose des pièges et, si nécessaire, des postes fermés à clé. Il repère les goulottes et les passages de câbles qui servent de chemin, et les referme. De votre côté, ne laissez aucun en-cas dans les tiroirs.' },
    { q: 'Je tiens un commerce alimentaire près de Créteil Soleil : quelles sont mes obligations ?', a: 'Le règlement (CE) 852/2004 impose aux exploitants alimentaires des procédures de lutte contre les nuisibles : surveillance, contrôles réguliers, registre, preuves pour l’inspection. Nous posons des postes numérotés, notons chaque relevé et remettons une attestation, en passant avant l’ouverture ou après la fermeture.' },
    { q: 'Puis-je relâcher une souris capturée vivante au parc du lac ou au bord de la Marne ?', a: 'Mieux vaut éviter : selon l’université de Californie, une souris relâchée jusqu’à environ 800 mètres peut retrouver son chemin, et le lac comme les berges sont bordés d’habitations. Le piège vivant n’a de sens que si les passages sont rebouchés juste après.' },
    { q: 'Les petites crottes noires de mon placard sont-elles bien des crottes de souris ?', a: 'Si elles mesurent 3 à 6 mm et se concentrent le long des murs, au fond des tiroirs ou derrière les appareils, c’est très probable : une souris en laisse 50 à 75 par jour (université du Nebraska). Celles d’un rat sont bien plus grosses. Envoyez une photo avec une pièce de monnaie pour comparer.' },
    { q: 'J’entends gratter la nuit dans la cloison : est-ce forcément une souris ?', a: 'Pas forcément, mais c’est un bon indice : la souris est surtout active après la tombée de la nuit et avant l’aube, et sort jusqu’à 40 fois par jour (université du Nebraska). Son nid peut être dans l’isolant des doublages ; nous cherchons ses sorties pour y poser les pièges ([souris dans les murs et cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Puis-je passer l’aspirateur sur les crottes de souris ?', a: 'Non, ni aspirateur ni balai à sec. Les centres américains de contrôle des maladies conseillent d’aérer 30 minutes, de mettre des gants, de pulvériser de l’eau de Javel diluée (1 volume pour 9 d’eau), d’attendre 5 minutes, puis d’essuyer avec du papier jeté dans un sac fermé ([leptospirose : prévention](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Une souris peut-elle vraiment provoquer un incendie ?', a: 'Oui, l’université de Californie cite ce risque : la souris ronge les gaines des fils électriques. Dans les faux plafonds, près des tableaux électriques et dans les combles, nous relevons ces dégâts pendant l’inspection et vous signalons ceux à faire vérifier par un électricien.' },
    { q: 'Ultrasons ou paille de fer : ces solutions suffisent-elles contre les souris ?', a: 'Non. Les ultrasons ont une utilité très limitée selon l’université de Californie ([notre article](/blog/ultrasons-anti-rongeurs-efficaces)). La paille de fer bouche un trou un temps, puis rouille ; treillis de cuivre, fibre d’inox ou mortier tiennent mieux. Rien ne remplace la recherche du nid et le rebouchage.' },
    { q: 'Combien de temps faut-il pour se débarrasser des souris ?', a: 'Cela dépend du nombre de souris et des passages. Les pièges agissent dès les premières nuits, les appâts des postes en plusieurs jours (université de Californie). Le contrôle après traitement vérifie que captures et consommations ont cessé, avec un second passage si besoin ; le rebouchage empêche les suivantes d’entrer.' },
    { q: 'Intervenez-vous dans les communes voisines de Créteil ?', a: 'Oui, dans toutes les communes limitrophes : [Maisons-Alfort](/souris/maisons-alfort), [Alfortville](/souris/alfortville), [Saint-Maur-des-Fossés](/souris/saint-maur-des-fosses), [Bonneuil-sur-Marne](/souris/bonneuil-sur-marne), [Limeil-Brévannes](/souris/limeil-brevannes), [Valenton](/souris/valenton) et [Choisy-le-Roi](/souris/choisy-le-roi), ainsi que dans tout le [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Que couvre la garantie et comment obtenir un devis ?', a: 'Une **garantie d’un an** sur les lieux traités : si les souris reviennent, nous revenons constater et traiter. Le devis est gratuit et sans engagement, au **07 68 07 72 19** ou sur photo par WhatsApp. Véhicule banalisé sur demande, pour rester discret vis-à-vis du voisinage.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Créteil', 'quartiers, lac, Marne, Mont-Mesly, transports, climat'),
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
      titre: 'Souris à Créteil (94000) : ce qu’il faut retenir en 7 points',
      points: [
        '**Dès 120 € TTC** pour un appartement à Créteil ; pavillon, commerce et parties communes sur devis gratuit ([nos tarifs](/tarifs/deratisation)).',
        '**Une ouverture de 6 mm** suffit à une souris : chaque passage repéré est rebouché après les captures.',
        '**Le nid est tout proche** : en général à moins de 9 mètres de l’endroit où vous voyez la souris.',
        '**En résidence**, caves, parkings et locaux poubelles relèvent du syndic ou du bailleur.',
        '**En pavillon**, vide sanitaire, garage, abri de jardin et grilles d’aération sont à contrôler.',
        '**Pièges, plaques engluées et postes fermés à clé**, ou piège multicapture sans raticide.',
        '**7j/7**, soirs et week-ends, techniciens Certibiocide, garantie 1 an et attestation.',
      ],
    },
    barometre: 'Taille, reproduction, crottes, distance au nid : chaque chiffre de cette page vient d’une source publique (universités de Californie et du Nebraska, Santé publique France, Insee). Nos méthodes en détail : [souris en Île-de-France](/services/souris).',
    interventionNote: 'Une vraie capture racontée pas à pas : [notre intervention à la plaque engluée dans le 11e arrondissement](/blog/souris-plaque-engluee-paris-11). Pour placer un piège de surveillance : [où poser un piège à souris](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Pièges, plaques, postes ou multicapture : nos méthodes contre les souris à Créteil',
      intro: 'Un sous-sol de résidence, un faux plafond de bureau et un cabanon de jardin n’appellent pas le même dispositif. Voici nos outils pour l’élimination des souris.',
      items: [
        { t: 'Les pièges mécaniques et connectés', x: 'Posés par paires sur les passages, tous les 3 mètres au plus. Les modèles connectés signalent une capture à distance, utile dans un parking ou une réserve peu visités.' },
        { t: 'Les plaques engluées', x: 'Placées à plat contre les murs, là où la souris longe la paroi, et vérifiées à chaque visite. Nous les réservons aux endroits hors de portée des enfants et des animaux.' },
        { t: 'Les postes d’appâtage sécurisés', x: 'Boîtiers fermés à clé contenant un produit biocide réservé aux professionnels, posés par un technicien **Certibiocide**. L’appât agit en plusieurs jours. Adaptés aux grands sous-sols et aux parkings.' },
        { t: 'Le piège multicapture sans raticide', x: 'Le [piège Ekomille](/services/deratisation-ecologique) capture les rongeurs sans produit : une option pour un jardin potager, une école ou un foyer avec des animaux.' },
        { t: 'Le rebouchage', x: 'L’étape qui fait durer le résultat : treillis de cuivre, fibre d’inox, grillage à mailles de 6 mm ou mortier (université du Nebraska).' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de confier vos souris à notre société de dératisation à Créteil',
      items: [
        { t: 'Le prix avant le déplacement', x: 'Sur photo ou par téléphone : dès 120 € TTC pour un appartement, devis gratuit pour une maison, un commerce ou une copropriété.' },
        { t: 'Un dératiseur qui cherche avant de poser', x: 'Le traitement se joue au diagnostic : le nid, les passages et ce qui nourrit la souris.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, la certification obligatoire pour utiliser les produits biocides professionnels.' },
        { t: 'Des passages refermés', x: 'Les ouvertures trouvées sont rebouchées après les captures : sinon, d’autres souris prennent la place.' },
        { t: 'Une attestation qui sert', x: 'Pour le syndic, le bailleur ou le contrôle d’hygiène, avec les points d’entrée et les pièces traitées.' },
        { t: 'Une équipe voisine, même en urgence', x: 'Basée à Saint-Maurice, disponible 7j/7, avec un véhicule banalisé sur demande.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Créteil : les gestes utiles, les erreurs à éviter',
      faire: [
        'Mettre céréales, riz, biscuits et croquettes dans des **boîtes en verre ou en métal**.',
        'Sortir la **poubelle** chaque soir et garder le couvercle fermé.',
        'Photographier les **crottes** à côté d’une pièce de monnaie pour le devis.',
        'Noter **où et à quelle heure** vous voyez ou entendez la souris.',
        'Dégager l’accès au dessous de l’évier, au placard de la chaudière et à la **cave**.',
      ],
      eviter: [
        'Balayer ou aspirer les crottes **à sec**.',
        'Boucher les trous **avant** notre passage : nous devons voir par où passe la souris.',
        'Semer des **granulés du commerce** dans les placards, à portée des enfants.',
        'Laisser la **gamelle** de l’animal pleine toute la nuit.',
        'Compter sur un boîtier à **ultrasons** pour régler le problème.',
      ],
      note: 'Une souris vient d’apparaître ? Lisez [souris dans la cuisine : que faire](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'À Créteil, le prix dépend du lieu (appartement, pavillon avec sous-sol, commerce, parties communes), des pièces touchées et des passages à reboucher : dès 120 € TTC pour un appartement, sur devis gratuit pour le reste.',
    garantie: {
      titre: 'Souris revenues à Créteil ? Ce que prévoit notre garantie',
      paras: [
        'Une souris qui réapparaît a en général trouvé un passage resté ouvert : trou derrière un meuble impossible à déplacer, gaine commune, grille de vide sanitaire, ou cave voisine jamais traitée.',
        'Pendant **un an**, nous revenons constater, chercher l’entrée et traiter à nouveau les lieux couverts par le devis. Si l’origine est dans les parties communes, notre constat écrit appuie votre demande au syndic ou au bailleur.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux et résidences de Créteil : un suivi contre les souris',
      intro: 'Pour un professionnel, une souris coûte des marchandises souillées, du câblage abîmé, parfois un contrôle d’hygiène raté. Nous réglons le suivi sur l’activité.',
      items: [
        { t: 'Restauration et commerces de bouche', x: 'Postes numérotés, registre, attestation et passages hors service, pour répondre au règlement 852/2004.' },
        { t: 'Bureaux et services', x: 'Faux plafonds, goulottes, cuisines d’étage : traitement hors des heures de travail.' },
        { t: 'Syndics et bailleurs', x: 'Caves, parkings, locaux poubelles : traitement du sous-sol entier et compte rendu zone par zone.' },
        { t: 'Résidences étudiantes et foyers', x: 'Cuisines collectives et chambres traitées le même jour, pour ne laisser aucun refuge.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder votre logement de Créteil à l’abri des souris',
      items: [
        { t: 'Les passages', x: 'Vérifiez de temps en temps le pied des murs, les passages de tuyaux et les grilles d’aération ; rebouchez toute ouverture de 6 mm ou plus.' },
        { t: 'La nourriture', x: 'Boîtes hermétiques, pas de graines pour oiseaux contre la façade, gamelles rangées la nuit.' },
        { t: 'Les déchets', x: 'Sacs fermés, local poubelles propre : signalez au gestionnaire un conteneur cassé ou qui déborde.' },
        { t: 'La cave et le garage', x: 'Moins de cartons et de textiles posés à même le sol, des étagères et des bacs fermés.' },
        { t: 'La surveillance', x: 'Un piège posé contre le mur derrière le réfrigérateur ou dans la cave signale tout de suite un retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Créteil (94000) : un exterminateur disponible 7 jours sur 7',
      paras: [
        'Une souris dans la chambre d’un enfant, des crottes dans la réserve d’un restaurant à la veille d’une inspection, des fils rongés derrière un tableau électrique : ce sont des **urgences**, traitées en priorité, soirs et week-ends compris.',
        'Appelez le **07 68 07 72 19** ou envoyez une photo sur WhatsApp : nous vous donnons le prix et un créneau rapidement. Notre technicien arrive de Saint-Maurice avec pièges, postes sécurisés et matériel de rebouchage, pour commencer l’élimination dès la première visite.',
      ],
    },
    mairieNote: 'À Créteil, les souris d’un immeuble se signalent d’abord au syndic ou au bailleur. Si un logement voisin ou un terrain laissé à l’abandon entretient le problème et que rien ne bouge, la mairie peut être saisie au titre de l’hygiène et de la salubrité.',
  },
}
export default fiche
