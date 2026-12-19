import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Orly (refonte du 19/12/2026). Faits sur la ville : dossier maquettes/outils/derat-blocs/dossiers/orly.txt
// (extrait Wikipédia) et infos.py ; faits sur la souris : lib/refonte-souris-commun.ts.
// Voisines : l’extrait d’Orly n’a pas de rubrique « Communes limitrophes ». Retenues car confirmées par d’autres dossiers :
// Thiais (« Orly au sud »), Choisy-le-Roi (« Orly au sud-ouest »), Villeneuve-le-Roi (« ses voisins, Villeneuve-Saint-Georges
// et Orly »). Paray-Vieille-Poste n’a pas de page souris ; Rungis et Ablon-sur-Seine non confirmées : écartées.
// Photos : 2 inédites (ancienne mairie, ruisseau du parc Georges-Méliès) ; 3 reprises faute d’autre photo pour le secteur
// (cité de la Sablière : puces ; château de Grignon et Cité Jardin : cafards).
const GEO = geo('94054', 'Orly')
const WIKI = wiki('Orly', 'relief, quartiers, grand ensemble, logement en 2019, Grignon, château Guérin, histoire, transports, climat')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Maisons anciennes du Vieil Orly, caves du grand ensemble, pavillons de la Cité Jardin coincés entre l’aéroport et le SENIA, jardins de Grignon : à Orly, la souris domestique a le choix du logement. Nous trouvons où elle dort, la piégeons sur son parcours quotidien et colmatons les fentes de 6 mm qui lui ouvraient la maison.',
  societe: {
    titre: 'Société de dératisation à Orly (94310) : de l’aéroport à la Seine, une souris à chaque étage de la ville',
    paras: [
      'Selon l’Insee, Orly compte **24 658 habitants** répartis sur **6,69 km²**. Wikipédia décrit une commune étirée en bande depuis la rive droite de la **Seine** : la plaine alluviale près du fleuve, puis le coteau, puis le plateau de Longboyau, que l’**aéroport** occupe en partie. Sur cette bande s’enchaînent le **Vieil Orly**, le **grand ensemble** de l’est, une demi-douzaine de quartiers pavillonnaires et des zones d’activités. Côté logement, l’appartement domine nettement (plus de huit logements sur dix en 2019), la maison individuelle représentant un peu moins d’un sur cinq. Caves et gaines d’un côté, garages et vides sanitaires de l’autre : la souris a deux types de refuges.',
      'L’animal n’exige presque rien. Une fissure de **6 mm** lui suffit pour entrer, quelques charpies de papier ou de chiffon pour nicher, et sa nourriture contient assez d’eau pour qu’il se dispense de boire, selon l’université de Californie. Il reste aussi cantonné à un minuscule territoire : passé **9 mètres** autour du nid, il s’aventure peu. Pour notre **société de dératisation**, l’enseignement est clair : l’intrus aperçu dans la cuisine vit tout près, et c’est là que se joue le traitement.',
      'Depuis notre base de **Saint-Maurice**, l’équipe, titulaire du **Certibiocide**, couvre Orly toute la semaine, en soirée aussi bien que le samedi ou le dimanche. Pour des terriers sur les berges ou des crottes d’un centimètre, consultez la [dératisation à Orly](/deratisation/orly). Si ce sont des piqûres qui vous inquiètent, notre page [puces à Orly](/puces/orly) vous orientera. Et lorsqu’un logement très encombré nourrit et abrite les souris, un [nettoyage Diogène à Orly](/nettoyage-diogene/orly) passe en premier.',
    ],
  },
  chiffres: [
    { valeur: '80,4 %', texte: 'part des appartements dans le parc orlysien en 2019 (Wikipédia) : caves communes, colonnes et gaines laissent une souris aller d’un logement à son voisin sans franchir aucune porte.', source: WIKI },
    { valeur: '3 686 hab/km²', texte: 'à Orly d’après l’Insee, une densité tempérée par l’emprise de l’aéroport et des zones d’activités : entre immeubles serrés à l’est et pavillons à l’ouest, deux stratégies de lutte.', source: GEO },
    { valeur: '50 à 75', texte: 'crottes semées en vingt-quatre heures par un seul animal, chacune longue de 3 à 6 mm, selon l’université du Nebraska : une semaine suffit à tapisser un tiroir à couverts.', source: NEBRASKA_G1105 },
    { valeur: '800 m', texte: 'environ : la distance à laquelle une souris relâchée peut encore revenir, observe l’université de Californie. L’emmener à l’autre bout du quartier ne règle donc rien.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Orly : du Vieil Orly à la Cité Jardin, cinq secteurs examinés',
    intro: 'Wikipédia détaille une quinzaine de quartiers, des pavillons des **Sentiers** et du **Bas Clos** aux immeubles de la **Pierre au Prêtre** et des **Aviateurs**, sans oublier le **Fer à Cheval**, organisé autour de la place qui porte le nom de Gaston Viens. Nous les regroupons en cinq paysages qui n’offrent pas les mêmes abris à la souris.',
    zones: [
      {
        nom: 'Le Vieil Orly, berceau de la commune',
        texte: 'Ici se dresse **Saint-Germain**, l’église que Wikipédia tient pour le bâtiment le plus ancien d’Orly, place du Maréchal-Leclerc. La tour carrée de l’édifice garde le souvenir du siège de 1360 : la guerre de Cent Ans fit alors disparaître 45 % des hommes adultes du village. Bien plus tard, à l’époque des premières écoles et du bureau de poste, la première mairie fut entreprise sur la place de l’église. Dans une maison de ce noyau ancien, la souris tire parti d’un mur de moellons dont le joint s’use, d’une cave fraîche, d’un grenier où dorment cartons et vieux tissus. Nous examinons ces volumes de bas en haut avant de placer le moindre piège.',
        photo: photoVille('orly', 'ancienne-mairie-vieil-orly.jpg', 'L’ancienne mairie dans le vieil Orly', 'L’**ancienne mairie**, dans le Vieil Orly : alentour, caves et greniers des maisons anciennes accueillent la souris dès les premiers froids.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancienne_mairie_Orly_4.jpg'),
      },
      {
        nom: 'Le grand ensemble de l’est',
        texte: 'C’est en 1956, selon Wikipédia, que débute l’urbanisation rapide : blé, plantes médicinales et vigne disparaissent sous les immeubles. De là viennent les quartiers du grand ensemble : la **Pierre au Prêtre**, au centre-est, classée en ZFU, partagée en plusieurs secteurs et en rénovation ; les **Hautes Bornes**, au nord-est ; **Calmette**, les **Tilleuls** et les **Aviateurs**, plus à l’est. Ailleurs dans la ville, d’autres cités, comme celle de la **Sablière**, complètent l’habitat collectif. Sous ces bâtiments, caves, locaux à poubelles et gaines verticales forment un réseau continu : la souris descend manger au sous-sol et remonte nicher derrière un coffrage. Le traitement se mène donc à l’échelle de l’immeuble, avec le bailleur.',
        photo: photoVille('orly', 'cite-sabliere.jpg', 'Façade à balcons, rangée de garages et pelouse de la cité de la Sablière, à Orly', 'La **cité de la Sablière**, ses balcons et ses garages : dans un immeuble, le box encombré et le local à poubelles attirent la souris bien plus que la pelouse.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Sabli%C3%A8re_-_Orly_(FR94)_-_2022-06-04_-_1.jpg'),
      },
      {
        nom: 'Le parc Georges-Méliès et les quartiers de pavillons',
        texte: 'Des centaines de maisons ont poussé à Orly de 1910 à 1938. Wikipédia en dessine aujourd’hui plusieurs quartiers : **Georges Méliès**, coincé entre le noyau ancien et les pistes, **les Sentiers** côté nord, le **Parc de la Cloche** côté sud, non loin de la gare d’Orly-Ville, et le **Bas Clos** côté est. La commune possède aussi le **parc Georges-Méliès**, que traverse un ruisseau. Box ou garage, vide sanitaire, cabane au fond du terrain, réserve de bûches : la souris trouve dans un pavillon plusieurs points d’appui. Elle entre par une grille d’aération cassée ou sous une porte de garage, puis gagne la cuisine par les traversées de tuyaux.',
        photo: photoVille('orly', 'ruisseau-du-parc-georges-melies.jpg', 'Le ruisseau qui traverse le parc Georges-Méliès entre deux berges plantées', 'Le **ruisseau du parc Georges-Méliès** : inutile à la souris domestique, qui boit à peine ; à l’automne, c’est la chaleur d’une maison qu’elle cherche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ruisseau_Parc_Georges_M%C3%A9li%C3%A8s_-_Orly_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'Grignon, le hameau partagé avec Thiais',
        texte: 'Au nord de la commune, à l’ouest de la Pierre au Prêtre, **Grignon** est un quartier de pavillons. Le hameau s’étend sur Orly et sur Thiais. Son **château**, avenue Paul-Vaillant-Couturier, figurait sur la carte des chasses ; son jardin est devenu un parc à l’anglaise, avec rivière, allées sinueuses et serres (Wikipédia). Autour, les maisons avec jardin connaissent la même question chaque automne : comment empêcher la souris de passer du potager au garage ? Grillage fin derrière les grilles d’aération, seuils ajustés, graines rangées dans du métal : la prévention commence là.',
        photo: photoVille('orly', 'chateau-grignon.jpg', 'Façade du château de Grignon derrière sa grille et son mur de pierre, à Orly', 'Le **château de Grignon** derrière sa grille : dans les vieux murs de pierre du quartier, un joint creusé devient vite une porte pour la souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Grignon_-_Orly_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'La Cité Jardin, l’aéroport et les zones d’activités',
        texte: 'Tout à l’ouest, Wikipédia décrit la **Cité Jardin** comme un quartier de maisons isolé, bordé au sud par l’aéroport et à l’est par le **SENIA**, une zone d’activités. Les **Chaudronniers**, au sud-ouest, et le **Clos Pantin**, à l’ouest, touchent eux aussi l’aéroport ; une partie du Clos Pantin est en friche, en cours de renouvellement. Entrepôts, quais de livraison, palettes et cartons offrent à la souris abri et nourriture, et les maisons voisines en reçoivent la visite. Pour un site professionnel, le dispositif repose sur un plan de postes numérotés et sur un registre.',
        photo: photoVille('orly', 'cite-jardin-rue-goujon.jpg', 'Maisons à toits de tuiles derrière leurs haies, rue Pierre-Goujon, dans la Cité Jardin d’Orly', 'Les maisons de la **Cité Jardin**, rue Pierre-Goujon : entre zone d’activités et aéroport, chaque garage et chaque haie se contrôlent avant l’hiver.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pierre_Goujon_-_Orly_(FR94)_-_2022-04-14_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Orly : la reconnaître, elle et ses traces, en quatre clichés',
    intro: 'De jour, on la croise rarement ; elle vit au rythme du crépuscule et des dernières heures de la nuit, d’après l’université du Nebraska. À Orly, ce sont ses indices qui la dénoncent, sous l’évier d’un appartement des Aviateurs ou au fond d’un garage de la Cité Jardin. Ces quatre photos vous aident à trancher ; à défaut, envoyez-nous la vôtre.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Mesurée du museau à la pointe de la queue, elle fait **13 à 18 cm**, la queue seule en représentant **7,5 à 10 cm**, et pèse entre **11 et 30 g** d’après l’université de Californie et Wikipédia. Oreilles rondes et grandes, pelage grisâtre ou brunâtre, petits yeux noirs. Un jeune rat se distingue par des pattes et une tête plus massives ; envoyez une photo si vous hésitez ([rat ou souris : comment trancher](/blog/rat-ou-souris-comment-reconnaitre)).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique**, éclair gris qui traverse la cuisine, dans un appartement du grand ensemble comme dans une maison de Grignon.' },
      },
      {
        nom: 'Les crottes qui la trahissent',
        texte: 'Des grains noirs et allongés, de **3 à 6 mm**, qu’un seul animal disperse par **50 à 75** chaque jour, a calculé l’université du Nebraska. Ils s’alignent contre les murs, dans les tiroirs, derrière le four. N’y passez pas le balai : la **leptospirose** compte la souris parmi ses rongeurs réservoirs, d’après Santé publique France, et l’université de Californie mentionne en outre la **salmonellose** et la **chorioméningite lymphocytaire** ([distinguer les crottes](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).',
        photo: { ...PH_CROTTES, legende: 'Quelques **crottes de souris** près de petite monnaie : dans un logement d’Orly, nous les cherchons derrière l’électroménager et au fond des placards bas.' },
      },
      {
        nom: 'Les provisions entamées et le nid',
        texte: 'Un paquet de pâtes troué, des miettes de carton, des lanières de papier, et ce relent **musqué** qui monte quand on ouvre le placard : la souris a trouvé son garde-manger. Son nid, une boule de matériaux arrachés (papier, laine isolante, chiffon), se loge dans un recoin tiède, derrière un tiroir, sous le bac de douche ou dans un carton du garage ([les gestes à adopter en cuisine](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Des **crottes au pied d’une cloison**, au fond d’un placard : un indice que nous trouvons aussi bien dans une cuisine du Fer à Cheval que dans un pavillon des Sentiers.' },
      },
      {
        nom: 'Les interstices qui lui ouvrent la porte',
        texte: 'Tout jour de **6 mm** au moins fait l’affaire : tuyau d’évacuation, câble qui traverse une cloison, aération de vide sanitaire, seuil de garage, mur de moellons. Pour les boucher durablement, l’université du Nebraska propose quatre matériaux : **mortier**, grillage aux **mailles de 6 mm**, **cuivre** tressé ou **fibre d’inox**. La paille de fer se dégrade en rouillant ([par où passent les souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **souris blottie entre mur et pierre** : sur les façades anciennes du Vieil Orly et de Grignon, chaque joint creusé se vérifie.' },
      },
    ],
  },
  local: {
    titre: 'Orly côté souris : pistes, entrepôts, logements et saisons',
    paras: [
      'Le plateau d’Orly fut d’abord un terrain d’aviation réservé aux pionniers, avant de devenir un aéroport de dimension mondiale en 1945 (Wikipédia). Autour se sont installées les zones du SENIA, des Chaudronniers et du Clos Pantin. Ce monde d’entrepôts et de livraisons fait circuler palettes, cartons et denrées ; une souris peut voyager dans un colis et s’installer dans la réserve qui le reçoit. Pour un site professionnel, le traitement passe par des contrôles à la réception et des postes le long des murs.',
      'Wikipédia relève aussi qu’en 2019 moins d’un habitant sur trois était propriétaire de son logement (**32,5 %**), et que **4,6 %** des logements restaient vacants. Avec une population surtout locataire, le bailleur pèse lourd : c’est lui qui commande le traitement des parties communes. Un logement inoccupé, où nul n’entre durant des saisons entières, peut en outre servir de base paisible à une colonie : mieux vaut en avertir le gestionnaire.',
      'La typologie de Météo-France classe Orly en climat océanique altéré, dans une région à faible pluviométrie, notamment au printemps. Quand la température chute, la souris quitte haies et talus pour une cave, une chaufferie ou un doublage. Exposée au dehors, elle meurt avant un an ; protégée par un toit, elle tient deux ou trois ans (Wikipédia). Chaque femelle met bas **5 à 10 fois** dans l’année, cinq ou six petits à chaque fois, eux-mêmes capables de se reproduire au bout de **5 ou 6 semaines** (université de Californie). Ignorer un premier signe en novembre, c’est héberger une colonie en mars.',
      'Orly regarde enfin vers son fleuve : Wikipédia évoque la reconquête des rives de la Seine, du côté est de la commune. Près de l’eau, comme autour de l’étang du parc du château Guérin, que nourrissent des sources venues du plateau de Rungis, c’est le rat qui creuse ; la souris domestique, elle, recherche les bâtiments. La commune est desservie par le **RER C** (Les Saules, Orly-Ville), les tramways **T7** et **T9** et la ligne **14** à la station Thiais-Orly : près des gares, commerces et locaux à déchets demandent un suivi régulier.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Orly (94310) : les quatre étapes de notre intervention',
    etapes: [
      { t: 'Le chiffrage sans déplacement', x: 'Montrez-nous sur WhatsApp une crotte ou un emballage rongé, ou décrivez-nous la scène au **07 68 07 72 19** : l’identification se fait à distance, et le prix tombe avant toute visite. Un appartement se traite **dès 120 € TTC** ; un pavillon, un local professionnel ou des parties communes passent par un devis ([tarifs détaillés](/tarifs/deratisation)).' },
      { t: 'Le repérage du nid et des entrées', x: 'Faisceau de lampe au ras du sol, notre technicien piste les indices jusqu’au refuge : socle de cuisine, coffrage de baignoire, faux plafond, cave, garage. La moindre ouverture de 6 mm entre dans son relevé. Dans le grand ensemble, il visite gaines et sous-sols ; dans un pavillon, vide sanitaire, garage et grilles ; dans un entrepôt, quais et réserves.' },
      { t: 'Le dispositif sur les trajets', x: 'Les pièges, mécaniques ou connectés, travaillent en tandem et ne s’écartent pas de plus de **3 mètres**, règle reprise de l’université de Californie. Des plaques de glu épousent le bas des murs ; des **boîtiers d’appâtage à clé** abritent un biocide professionnel. Chez qui refuse tout raticide, le [multicapture Ekomille](/services/deratisation-ecologique) prend la place de ces boîtiers.' },
      { t: 'Le colmatage et le contrôle', x: 'Les captures terminées, nous fermons les passages au mortier, au grillage fin, au cuivre ou à l’inox. Nous repassons ensuite pour constater le résultat ; un second passage intervient si besoin ou selon ce que prévoit le devis. Le traitement est garanti **un an** et fait l’objet d’une **attestation**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Orly (94310) : cinq cas que nous rencontrons',
    cas: [
      { t: 'Un appartement à la Pierre au Prêtre', x: 'Crottes sous l’évier, sachet de riz éventré : la souris a grimpé depuis la cave en suivant la descente d’eau. Le traitement de l’appartement s’accompagne du scellement des jours autour des tuyaux et d’un constat écrit pour le bailleur ; tant que le sous-sol reste ouvert, une autre souris empruntera la même voie.' },
      { t: 'Un pavillon de la Cité Jardin', x: 'D’abord au garage, puis dans la cuisine : la souris s’est faufilée par une grille de vide sanitaire fendue. Nous parcourons la maison de bas en haut, piégeons ses chemins, posons un grillage fin derrière chaque grille et reprenons le bas de la porte du garage.' },
      { t: 'Un entrepôt du SENIA ou des Chaudronniers', x: 'Palettes grignotées, crottes sur les rayonnages, cartons souillés. Nous installons des postes numérotés le long des murs et des quais, relevés à chaque visite, et proposons un contrôle systématique des arrivages. Registre et attestation complètent le dispositif.' },
      { t: 'Des grattements dans une vieille maison du Vieil Orly', x: 'Grattements derrière une cloison, crottes au grenier, odeur musquée dans la cave. La souris passe par un joint de moellon érodé ou un soupirail. Le traitement couvre la maison entière ; les passages repérés sont ensuite refermés au mortier ou au cuivre.' },
      { t: 'Un commerce de bouche près de la place Gaston-Viens', x: 'Toute activité alimentaire tombe sous le règlement (CE) 852/2004, qui réclame des procédures de lutte contre les nuisibles. Nous déployons un réseau de postes numérotés, consignons chaque visite dans un registre et fournissons une attestation à montrer aux contrôleurs, en intervenant boutique fermée.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Orly : qui doit payer le traitement ?',
    paras: [
      'En location, deux références s’imposent : l’article 6 de la loi du 6 juillet 1989, qui exige du bailleur un logement sans infestation d’espèces nuisibles ni parasites, et service-public.fr, pour qui un logement décent n’abrite pas d’animaux nuisibles. Souris présentes dès l’emménagement ? Un courrier au propriétaire, avec des photos datées, lui rappelle que le traitement est pour lui.',
      'Dans le grand ensemble comme en copropriété, caves, locaux à poubelles, parkings et gaines appartiennent aux parties communes. Leur dératisation est organisée par le bailleur ou le syndic ; service-public.fr indique qu’elle fait partie des charges que l’on répercute sur les locataires. Un appartement traité seul, au-dessus d’une cave infestée, retombe vite : alertez le gardien et vos voisins.',
      'Propriétaire d’un pavillon, vous assumez seul la dépense ; entreprise ou commerce, vous devez pouvoir justifier vos mesures de lutte. Le document que nous remettons liste les accès découverts et les pièces traitées. Pour aller au bout de la question : [qui paie, du locataire, du bailleur ou du syndic ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel prix pour traiter des souris dans un appartement à Orly ?', a: '**Dès 120 € TTC** pour un appartement, quelle que soit sa taille. Pavillon, entrepôt, boutique ou parties communes : devis offert, établi d’après photo ou sur place. Le montant vous est donné avant que nous commencions ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Pouvez-vous intervenir en urgence à Orly un soir ou un week-end ?', a: 'Oui, tous les jours, y compris en soirée et le week-end. Enfant qui a vu une souris dans sa chambre, réserve de restaurant inspectée le lendemain, fils grignotés près du disjoncteur : un appel ou un message WhatsApp, et nous calons un rendez-vous et un tarif.' },
    { q: 'Dans une maison ancienne du Vieil Orly, quelles sont les entrées des souris ?', a: 'Par le bas, en règle générale : soupirail non grillagé, porte de cave qui ferme mal, joint de moellon creusé, conduite qui perce la maçonnerie. Il suffit de 6 mm. Notre technicien fait le tour des façades et des pièces, puis bouche au mortier ou au treillis métallique.' },
    { q: 'Des souris dans les caves de la Pierre au Prêtre : à qui m’adresser ?', a: 'Au bailleur, par écrit et avec photos : les caves sont des parties communes. De votre côté, retirez cartons et vêtements stockés au sol et rangez les aliments dans des boîtes hermétiques. Si le sous-sol n’est pas traité dans son ensemble, les souris remonteront par les gaines.' },
    { q: 'Des travaux de rénovation dans notre résidence peuvent-ils faire bouger les souris ?', a: 'Les travaux ouvrent caves et réseaux : profitez-en pour faire obturer gaines et trappes avant qu’on les referme. Prévenez le bailleur dès qu’une trace de rongeur apparaît sur le chantier, afin d’inscrire le traitement au planning.' },
    { q: 'Vivre à la Cité Jardin, près du SENIA, expose-t-il davantage aux souris ?', a: 'Un voisinage d’entrepôts peut amener des rongeurs à proximité. Vérifiez vos grilles d’aération, le bas de la porte du garage et les traversées de tuyaux, rangez graines et croquettes dans du métal. Notre traitement d’un pavillon commence par ces points, puis piège sur les trajets repérés.' },
    { q: 'Comment protéger un entrepôt des Chaudronniers ou du SENIA contre les souris ?', a: 'Vérifiez chaque livraison à son arrivée, stockez sur des rayonnages tenus à distance des murs et sortez les emballages vides plusieurs fois par jour. Côté traitement, nous posons des postes sécurisés et numérotés le long des parois et des quais, avec registre de suivi et attestation.' },
    { q: 'J’ai une maison avec jardin à Grignon : comment éviter que les souris passent du potager à la maison ?', a: 'Doublez les grilles d’aération d’un grillage fin, bouchez toute fente de plus de 6 mm, ajustez les seuils, tenez le tas de bûches à distance des murs et conservez les graines dans des boîtes métalliques. La paille de fer est à proscrire : elle rouille.' },
    { q: 'Je tiens un commerce près de la place Gaston-Viens : quelles obligations ?', a: 'Si vous vendez ou préparez des denrées, le règlement européen 852/2004 vous demande un plan de lutte contre les nuisibles et des justificatifs pour l’inspection. Notre traitement prend la forme de postes numérotés, de relevés notés à chaque passage et d’une attestation, en dehors des heures d’ouverture.' },
    { q: 'J’habite près des bords de Seine : souris ou rats ?', a: 'Au bord du fleuve, galeries dans la terre et crottes épaisses désignent le rat. La souris domestique, elle, s’installe dans les bâtiments et ses crottes ne dépassent pas 6 mm. Photographiez-en une à côté d’une pièce, nous trancherons. Pour les rats : [dératisation à Orly](/deratisation/orly).' },
    { q: 'Un logement inoccupé sur mon palier peut-il servir de refuge aux souris ?', a: 'C’est possible : un logement que personne n’ouvre offre calme et cachettes. Signalez-le au bailleur ou au syndic, à qui il revient de faire contrôler les lieux. De votre côté, fermez les passages de tuyaux et de gaines partagés avec ce logement.' },
    { q: 'Le parc Georges-Méliès est-il un bon endroit pour relâcher une souris capturée vivante ?', a: 'Non : l’université de Californie a constaté qu’une souris lâchée dans un rayon de 800 mètres environ revient. Un piège vivant n’a de sens que si l’on bouche ensuite les accès du logement.' },
    { q: 'Ces petites crottes noires viennent-elles bien d’une souris ?', a: 'Trois à six millimètres, disposées contre les plinthes ou au fond d’un tiroir : tout l’indique. D’après l’université du Nebraska, un seul animal en sème 50 à 75 chaque jour ; un rat en laisse de bien plus volumineuses. Pour confirmation, transmettez-nous un cliché pris à côté d’une pièce.' },
    { q: 'Comment nettoyer les crottes sans prendre de risque pour sa santé ?', a: 'Le protocole des CDC américains tient en quelques gestes : ouvrir les fenêtres une demi-heure, enfiler des gants, imprégner les crottes d’eau de Javel coupée (un volume pour neuf d’eau), laisser agir 5 minutes, ramasser au papier absorbant et jeter le tout dans un sac noué. Aspirateur et balai sont proscrits ([leptospirose et prévention](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Ça gratte dans le doublage la nuit : est-ce une souris ?', a: 'L’hypothèse tient : pour l’université du Nebraska, la souris s’active surtout entre la tombée du jour et l’aurore, et multiplie les sorties, jusqu’à quarante. L’isolant d’un doublage lui offre un nid idéal. Repérer ses points de sortie nous dit où poser les pièges ([la souris dans les cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Les souris peuvent-elles abîmer l’installation électrique ?', a: 'Oui, et l’université de Californie évoque même le risque d’incendie lié aux câbles rongés. Combles, faux plafonds, arrière des appareils : nous y repérons les gaines entamées et vous signalons celles qu’un électricien doit vérifier.' },
    { q: 'Ultrasons et paille de fer : est-ce efficace ?', a: 'Pas vraiment. L’université de Californie qualifie l’utilité des ultrasons de très limitée ([ultrasons anti-rongeurs](/blog/ultrasons-anti-rongeurs-efficaces)). La paille de fer rouille et cède ; le cuivre, l’inox ou le mortier résistent. Seuls le nid trouvé et les trous bouchés règlent le problème.' },
    { q: 'En combien de temps se débarrasser des souris ?', a: 'La réponse varie selon l’effectif et les entrées. Un piège peut faire sa première prise la nuit même, quand un appât a besoin de plusieurs jours (université de Californie). Au contrôle, plus de captures ni de consommation : c’est le signal attendu, avec un second passage si besoin ; le colmatage verrouille ensuite les accès.' },
    { q: 'Votre équipe se déplace-t-elle aussi autour d’Orly ?', a: 'Oui. Trois communes qui touchent Orly ont leur page : [souris à Thiais](/souris/thiais), [souris à Choisy-le-Roi](/souris/choisy-le-roi), [souris à Villeneuve-le-Roi](/souris/villeneuve-le-roi). Pour le reste du département, voyez la page [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Quelle garantie offrez-vous et comment obtenir un devis ?', a: 'Un an de **garantie** : si une souris réapparaît dans une pièce couverte, nous revenons et reprenons le traitement. Pour le devis, sans frais, composez le **07 68 07 72 19** ou adressez une simple photo par WhatsApp. Si vous le souhaitez, nous arrivons dans un véhicule neutre.' },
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
      titre: 'Souris à Orly (94310) : les sept points à retenir',
      points: [
        '**Dès 120 € TTC** l’appartement ; pavillon, entrepôt, boutique ou parties communes sur devis offert ([tarifs](/tarifs/deratisation)).',
        '**6 mm** d’ouverture et la souris est dedans : nous bouchons chaque accès repéré, captures faites.',
        '**Le nid est proche** : passé 9 mètres, la souris ne s’aventure guère.',
        '**Dans le grand ensemble**, la cave, les gaines et le local à poubelles sont l’affaire du bailleur.',
        '**En pavillon**, vide sanitaire, garage, grilles et abri de jardin sont les premiers points à voir.',
        '**Quatre outils** : pièges, plaques de glu, boîtiers à clé, multicapture sans raticide.',
        '**Sept jours sur sept**, soirées comprises : techniciens Certibiocide, attestation, un an de garantie.',
      ],
    },
    barometre: 'Mesures, crottes, reproduction, distance de retour : chaque donnée chiffrée de cette page est rattachée à une source publique identifiée. Pour aller plus loin sur nos méthodes : [nos solutions contre les souris](/services/souris).',
    interventionNote: 'Une capture réelle, du premier indice à la prise : [notre chantier à la glu dans le 11e arrondissement](/blog/souris-plaque-engluee-paris-11). Pour une location de vacances touchée : [une souris dans un gîte](/blog/souris-piege-glu-gite-location).',
    methodes: {
      titre: 'Pièges, glu, postes, multicapture : nos méthodes contre les souris à Orly',
      intro: 'Cave de grand ensemble, garage de pavillon, réserve d’entrepôt : chaque lieu réclame son dispositif. Voici de quoi dispose notre dératiseur pour l’élimination des souris à Orly.',
      items: [
        { t: 'Pièges mécaniques et connectés', x: 'Toujours à deux sur un même trajet, à 3 mètres au plus l’un de l’autre. Les connectés envoient une alerte à chaque prise, commode dans un entrepôt ou une cave rarement ouverts.' },
        { t: 'Plaques engluées', x: 'Couchées au pied des murs sur les passages et vérifiées à chaque visite, jamais à portée d’un enfant ou d’un animal.' },
        { t: 'Postes d’appâtage sécurisés', x: 'Un boîtier à clé, un biocide à usage professionnel, un technicien **Certibiocide** pour l’installer. L’effet prend quelques jours ; nous les réservons aux sous-sols et aux quais.' },
        { t: 'Multicapture sans raticide', x: 'Le [piège Ekomille](/services/deratisation-ecologique) attrape sans produit : pour un potager, une école, une maison où vivent chats ou chiens.' },
        { t: 'Rebouchage', x: 'Cuivre tressé, inox, grillage fin ou mortier : faute de cette étape, la place laissée libre attire une nouvelle souris.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de faire confiance à notre société de dératisation à Orly',
      items: [
        { t: 'Un prix annoncé avant', x: 'Sur photo ou au téléphone : dès 120 € TTC en appartement, devis offert dans les autres cas.' },
        { t: 'Un dératiseur qui cherche', x: 'Son traitement s’appuie sur un vrai diagnostic : où est le nid, par où passe l’animal, que mange-t-il.' },
        { t: 'Des techniciens certifiés', x: 'Tous détiennent le Certibiocide, sans lequel aucun biocide professionnel ne peut être utilisé.' },
        { t: 'Des accès refermés', x: 'Chaque trou découvert est bouché dès que les captures sont faites.' },
        { t: 'Une attestation', x: 'Remise au bailleur, au syndic ou à l’inspection : accès repérés, pièces traitées.' },
        { t: 'Une équipe proche, même en urgence', x: 'Depuis Saint-Maurice, chaque jour de la semaine, et dans un véhicule neutre à votre demande.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Orly : les bons réflexes',
      faire: [
        'Mettre céréales, riz, biscuits et croquettes en **bocaux** ou en **boîtes de fer**.',
        'Descendre les **ordures** tous les soirs.',
        'Photographier deux ou trois **crottes** avec une pièce à côté.',
        'Noter les **heures** et les **pièces** où la souris se manifeste.',
        'Laisser libres le dessous de l’évier, la **cave** et le **garage**.',
      ],
      eviter: [
        'Passer le balai ou l’aspirateur sur les **crottes** sèches.',
        'Reboucher les trous **avant** notre venue : ils guident notre diagnostic.',
        'Semer des **granulés de grande surface** là où passent enfants et animaux.',
        'Garder les **gamelles** remplies jusqu’au matin.',
        'Croire qu’un **appareil à ultrasons** suffira.',
      ],
      note: 'Une souris vient de vous passer entre les pieds ? Les premiers gestes sont expliqués dans [souris dans la cuisine : que faire](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'À Orly, trois paramètres fixent le prix : le type de lieu (appartement, pavillon, entrepôt, boutique, parties communes), l’étendue des pièces touchées et le nombre d’accès à fermer. Un appartement démarre dès 120 € TTC ; tout le reste passe par un devis offert.',
    garantie: {
      titre: 'Les souris reviennent à Orly ? Notre garantie couvre ce cas',
      paras: [
        'Une souris de retour signale en règle générale un passage oublié : trou caché derrière un meuble fixé au mur, gaine commune, aération de vide sanitaire, cave d’à côté restée sans traitement.',
        'Un an durant, nous revenons constater, trouvons la brèche et reprenons le traitement des lieux inscrits au devis. Si la source se situe dans les parties communes, notre rapport écrit vous donne du poids face au bailleur ou au syndic.',
      ],
    },
    pros: {
      titre: 'Entrepôts, commerces et bailleurs d’Orly : un suivi contre les souris',
      intro: 'Stock souillé, câbles entaillés, inspection qui tourne mal : pour une entreprise, une souris coûte cher. La cadence de nos visites suit votre activité.',
      items: [
        { t: 'Logistique et zones d’activités', x: 'Quais, réserves et palettes contrôlés, plan de postes numérotés et registre.' },
        { t: 'Commerces alimentaires et restaurants', x: 'Un dispositif calé sur le règlement 852/2004, une attestation, des visites hors service.' },
        { t: 'Bailleurs du grand ensemble', x: 'Caves, gaines et locaux à poubelles traités ensemble, rapport zone par zone.' },
        { t: 'Écoles et équipements publics', x: 'Visites en dehors des heures d’accueil, dispositifs que le public ne peut pas atteindre.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder votre logement d’Orly à l’abri des souris',
      items: [
        { t: 'Les passages', x: 'Un regard de temps à autre au pied des murs, aux tuyaux, aux grilles ; toute ouverture de 6 mm se bouche.' },
        { t: 'La nourriture', x: 'Provisions sous couvercle, gamelles vidées le soir, mangeoire à oiseaux loin des murs.' },
        { t: 'Les déchets', x: 'Sacs noués, local à poubelles tenu propre, conteneur abîmé signalé au gardien.' },
        { t: 'La cave et le garage', x: 'Cartons et vêtements surélevés sur des étagères, caisses fermées plutôt que sacs.' },
        { t: 'La surveillance', x: 'Un piège laissé derrière le frigo ou au fond du garage trahit tout retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Orly (94310) : un exterminateur disponible 7 jours sur 7',
      paras: [
        'Un rongeur près du lit d’un enfant, des crottes sur les étagères d’une cuisine de restaurant avant l’inspection, un câble entamé derrière le compteur : ces **urgences** passent devant les autres demandes, en soirée comme le samedi et le dimanche.',
        'Un appel au **07 68 07 72 19**, ou une photo transmise par WhatsApp, suffit pour connaître le tarif et l’heure de passage. Notre technicien quitte Saint-Maurice avec pièges, boîtiers à clé et matériaux de colmatage : l’élimination commence dès son arrivée.',
      ],
    },
    mairieNote: 'À Orly, des souris en immeuble se signalent en premier lieu au bailleur ou au syndic. Lorsqu’un logement délaissé ou une parcelle à l’abandon du voisinage entretient le problème, la mairie peut être alertée, au nom de l’hygiène et de la salubrité publiques.',
  },
}
export default fiche
