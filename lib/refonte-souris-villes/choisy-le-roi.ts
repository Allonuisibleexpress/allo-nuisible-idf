import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Choisy-le-Roi (refonte du 19/12/2026). Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/choisy-le-roi.txt (extrait Wikipédia) et infos.py ; faits sur la souris :
// lib/refonte-souris-commun.ts. Voisines : les 7 communes limitrophes de l’extrait, toutes dotées d’une page souris.
// Photos : 2 inédites (hôtel de ville, promenade du quai des Gondoles) ; 3 reprises faute d’autre photo pour le
// secteur (gare et Barbusse : cafards ; allée des Terrasses-de-Seine : puces).
const GEO = geo('94022', 'Choisy-le-Roi')
const WIKI = wiki('Choisy-le-Roi', 'Seine sur les deux rives, dalle et immeubles de grande hauteur, Barbusse, château, patrimoine, parcs, transports, climat')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Gaines des tours de la dalle, caves du secteur Barbusse, communs de l’ancien château, maisons de meulière et quais de Seine : à Choisy-le-Roi, la souris domestique a des adresses sur les deux rives. Notre dératiseur repère son refuge, la capture le long de ses chemins et scelle chaque fente de 6 mm qui lui servait de porte.',
  societe: {
    titre: 'Société de dératisation à Choisy-le-Roi (94600) : une ville coupée par la Seine, des souris sur chaque berge',
    paras: [
      'D’après l’Insee, Choisy-le-Roi abrite **45 946 habitants** sur **5,42 km²**. Wikipédia souligne un trait rare : hormis Paris, aucune autre commune de la petite couronne n’enjambe la **Seine** comme elle, avec des quartiers sur chaque rive. Au centre se dresse la « **dalle** » et ses trois immeubles de grande hauteur, dont les deux plus élevés atteignent **88 et 81 mètres** ; huit autres immeubles très hauts complètent le tableau, tous voués au logement sauf une tour de bureaux des années 1960. Autour, le bourg historique, l’ancien domaine royal, le secteur **Barbusse** et des rues de maisons avec jardin. Ce relief vertical et horizontal multiplie les cachettes pour un rongeur qui pèse au plus une trentaine de grammes.',
      'La souris domestique se glisse dans une fissure de **6 mm**, se bâtit un lit de papier, de laine minérale ou de tissu mis en charpie et n’a même pas besoin de boire, ses aliments lui apportant assez d’humidité, explique l’université de Californie. Elle ne s’écarte guère de son abri : **9 mètres**, rarement plus. D’où la méthode de notre **société de dératisation** : localiser ce nid, comprendre par où l’animal circule, puis seulement engager le traitement.',
      'Depuis **Saint-Maurice**, nos techniciens **Certibiocide** rejoignent Choisy-le-Roi 7j/7, y compris en soirée et le week-end. Pour un surmulot des berges, voyez la [dératisation à Choisy-le-Roi](/deratisation/choisy-le-roi). De petits insectes bruns autour de l’évier ? Ce sont plutôt des [cafards à Choisy-le-Roi](/cafards/choisy-le-roi). Et lorsqu’un appartement déborde d’affaires où les souris nichent à l’aise, un [nettoyage Diogène à Choisy-le-Roi](/nettoyage-diogene/choisy-le-roi) prépare le terrain.',
    ],
  },
  chiffres: [
    { valeur: '8 475 hab/km²', texte: 'à Choisy-le-Roi selon l’Insee : des logements tassés les uns contre les autres, reliés par des caves, des colonnes montantes et des cloisons mitoyennes que la souris emprunte sans jamais sortir.', source: GEO },
    { valeur: '88 m', texte: 'la hauteur du plus haut des trois immeubles de la dalle, d’après Wikipédia : dans une tour, une gaine technique fait office d’ascenseur pour la souris, du sous-sol jusqu’aux derniers paliers.', source: WIKI },
    { valeur: '25 cm', texte: 'd’un bond, sans élan : c’est ce que franchit une souris selon l’université du Nebraska. Un rebord de baignoire ou une marche de cave ne l’arrêtent pas.', source: NEBRASKA_G1105 },
    { valeur: '18 à 21 jours', texte: 'de gestation, 5 à 10 portées par an de 5 ou 6 petits chacune (université de Californie) : en un hiver passé au chaud, deux souris fondent une dynastie.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Choisy-le-Roi : du château à la Seine, cinq secteurs passés en revue',
    intro: 'Plutôt qu’un découpage administratif, nous suivons les paysages que décrit Wikipédia : le **centre historique** né autour du château, la **dalle** et la gare, le secteur **Barbusse**, côté nord de l’avenue Jean-Jaurès, les **berges de Seine** avec le quartier des Gondoles, et les rues de **maisons de meulière**. Chacun cache la souris à sa façon.',
    zones: [
      {
        nom: 'Le centre historique, la mairie et les vestiges du château',
        texte: 'Le château royal a presque disparu. Wikipédia n’en signale plus que deux éléments : son entrée, avec ses pavillons de gardiens, son fossé sec et son saut-de-loup, qui sert de cadre à la **mairie** au milieu d’un parc paysager du Second Empire, et une aile de communs devenue la **cité Anatole-France**. Le centre compte aussi la **cathédrale Saint-Louis-et-Saint-Nicolas**, siège du diocèse de 1966 à 1987, et la **Maison des Pages**, de 1792 (Wikipédia). Un bâti de cet âge a des faiblesses que la souris exploite : maçonneries reprises au fil du temps, vieux planchers, caves anciennes.',
        photo: photoVille('choisy-le-roi', 'hotel-de-ville.jpg', 'L’hôtel de ville de Choisy-le-Roi sur une carte postale ancienne', 'L’**hôtel de ville** sur une carte postale ancienne : dans les bâtiments d’époque du centre, la souris profite des joints fatigués et des planchers anciens.', 'carte postale ancienne', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_Ville,_Choisy-le-Roi.jpg'),
      },
      {
        nom: 'La dalle, ses tours et la gare du RER C',
        texte: 'Sur la dalle s’élèvent trois immeubles de grande hauteur, baptisés tours de l’Église, de la Seine et du Parc. La ville conserve aussi, près de la gare actuelle du **RER C**, son **ancienne gare** de 1875, décorée de céramiques produites à Choisy-le-Roi (Wikipédia). Dans un immeuble de grande hauteur, la souris ne prend pas l’escalier : elle grimpe dans les **gaines techniques**, le long des descentes d’eau, derrière les coffrages, et peut surgir à un étage élevé sans être passée par la porte. Traiter le seul logement où elle apparaît ne sert à rien si le sous-sol et la colonne restent ouverts ; nous travaillons donc avec le gestionnaire de la tour.',
        photo: photoVille('choisy-le-roi', 'gare-rer-c.jpg', 'Le bâtiment voyageurs de la gare du RER C à Choisy-le-Roi', 'La **gare du RER C** : dans les tours de la ville, sous-sols et gaines forment pour la souris un réseau vertical complet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Choisy_Roi_1.jpg'),
      },
      {
        nom: 'Le secteur Barbusse, au nord de l’avenue Jean-Jaurès',
        texte: 'Classé quartier prioritaire, le secteur **Barbusse** s’étend au-delà de l’avenue Jean-Jaurès, vers le nord (Wikipédia). On y trouve notamment le **square Salvador-Allende**. Dans une résidence collective, la souris prospère là où l’on entrepose : caves remplies d’affaires, locaux à poubelles, locaux vélos. Un traitement durable passe par le bailleur, qui seul peut faire intervenir sur l’ensemble des parties communes ; de votre côté, un courrier daté avec photos accélère les choses.',
        photo: photoVille('choisy-le-roi', 'square-salvador-allende-barbusse.jpg', 'Pelouse et arbres du square Salvador-Allende, secteur Barbusse, Choisy-le-Roi', 'Le **square Salvador-Allende**, dans le secteur Barbusse : une pelouse ne nourrit guère la souris ; une cave encombrée, bien davantage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Salvador_Allende_-_Choisy-le-Roi_(FR94)_-_2022-04-07_-_1.jpg'),
      },
      {
        nom: 'La Seine, le quai et le quartier des Gondoles',
        texte: 'Un bac sur la Seine est attesté depuis des siècles, et en 1738 une liaison fluviale entre Paris et Moret desservait Choisy deux fois par semaine (Wikipédia). Aujourd’hui, une piste cyclable longe la Seine, le quartier des **Gondoles** accueille une **ferme pédagogique** avec ses animaux, et la ville compte un parc et une médiathèque du même nom. Au bord de l’eau, c’est le rat qui creuse ; la souris, elle, préfère les immeubles et les maisons proches, où elle trouve chaleur et nourriture. Pour une galerie dans la berge ou des crottes d’un centimètre, voyez la [dératisation à Choisy-le-Roi](/deratisation/choisy-le-roi).',
        photo: photoVille('choisy-le-roi', 'promenade-quai-gondoles.jpg', 'La promenade du quai des Gondoles entre une grille blanche et un muret au bord de la Seine', 'La **promenade du quai des Gondoles**, entre grille et muret : le long du fleuve, les rongeurs des berges sont des rats ; la souris s’abrite dans les logements voisins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_Gondoles_-_Choisy-le-Roi_(FR94)_-_2022-04-11_-_2.jpg'),
      },
      {
        nom: 'Allées de meulière et maisons avec jardin',
        texte: 'Choisy-le-Roi compte aussi des rues bordées de murs de meulière, comme l’**allée des Terrasses-de-Seine**. Derrière ces murs, une maison individuelle a en général un garage, parfois une cave, un abri au fond du terrain, des haies. La meulière, pierre poreuse et irrégulière, laisse des vides entre les blocs quand le joint vieillit : voilà des accès de 6 mm tout trouvés. Un composteur ou un sac de graines pour les oiseaux retient ensuite l’animal près de la façade. Le traitement d’une maison se chiffre après une visite qui va de la cave au grenier.',
        photo: photoVille('choisy-le-roi', 'allee-des-terrasses-de-seine.jpg', 'Murs de meulière bordant l’allée des Terrasses-de-Seine, à Choisy-le-Roi', 'Pierres de meulière le long de l’**allée des Terrasses-de-Seine** : quand le joint se creuse entre deux pierres, la souris y trouve une entrée à sa taille.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Terrasses_Seine_-_Choisy-le-Roi_(FR94)_-_2021-03-09_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Choisy-le-Roi : quatre images pour ne pas la confondre',
    intro: 'Rares sont ceux qui la voient en plein jour : la souris sort surtout à la nuit tombante et peu avant l’aurore, d’après l’université du Nebraska. À Choisy-le-Roi, ce sont donc ses traces qu’on remarque, sous l’évier d’un appartement de la dalle ou au fond du garage d’une maison de meulière. Rapprochez ce que vous trouvez de ces quatre photos, ou faites-nous parvenir la vôtre.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Du nez au bout de la queue, **13 à 18 cm**, dont **7,5 à 10 cm** rien que pour la queue, et une masse de **11 à 30 g**, d’après l’université de Californie et Wikipédia. Oreilles larges, museau pointu, robe grise ou brune. Le jeune rat a des pattes plus épaisses et une tête plus lourde ; en cas d’hésitation, la photo tranche ([rat ou souris ?](/blog/rat-ou-souris-comment-reconnaitre)).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : surprise sur un palier de tour comme dans la cuisine d’une maison choisyenne.' },
      },
      {
        nom: 'Des crottes en forme de grain de riz',
        texte: 'Noires, effilées, de **3 à 6 mm** : l’université du Nebraska en dénombre **50 à 75** par animal en vingt-quatre heures, ce qui explique qu’elles s’amoncellent en quelques nuits contre les plinthes, au fond des tiroirs, derrière les appareils. Gare au balai : la souris figure, pour Santé publique France, au nombre des rongeurs qui entretiennent la **leptospirose** ; l’université de Californie y joint **salmonellose** et **chorioméningite lymphocytaire** ([crottes de rat, crottes de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).',
        photo: { ...PH_CROTTES, legende: 'Quelques **crottes** posées près de pièces de monnaie : à Choisy-le-Roi, nous les cherchons d’abord derrière le réfrigérateur, sous l’évier et dans les gaines.' },
      },
      {
        nom: 'Le placard pillé et le nid caché',
        texte: 'Paquet de céréales grignoté dans un coin, poussière de carton, papier réduit en lanières, **odeur musquée** quand on ouvre la porte : un rongeur a pris ses habitudes. Il niche à proximité, dans une boule de matériaux déchiquetés glissée derrière un tiroir, sous le bac de douche ou au creux d’un carton oublié ([souris dans la cuisine : la marche à suivre](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Crottes éparpillées **au fond d’un placard**, contre la cloison : chez un Choisyen, c’est en général le premier signe que l’on remarque.' },
      },
      {
        nom: 'Les fentes qui lui servent de porte',
        texte: 'Dès **6 mm**, un trou devient un passage : tuyau traversant une dalle, gaine de câble, grille d’aération, bas de porte, vide entre deux pierres de meulière. Pour les condamner, l’université du Nebraska cite la **laine d’inox**, le **cuivre** en treillis, le **mortier** ou un grillage aux **mailles de 6 mm**. La paille de fer ne tient pas : elle rouille ([les portes d’entrée des souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **souris réfugiée dans une fente** de façade : sur une maison de meulière, nous passons chaque joint creusé au crible.' },
      },
    ],
  },
  local: {
    titre: 'Choisy-le-Roi côté souris : tours, fleuve, carrefours et hiver',
    paras: [
      'Une ville qui monte en hauteur crée des chemins invisibles. Dans les immeubles de la dalle et les huit autres tours de la commune, les vides techniques font communiquer tous les niveaux, du parking au dernier palier. La souris s’en sert comme d’un escalier de service. Elle peut ainsi apparaître au dixième étage sans avoir traversé un seul couloir. Pour un syndic, le traitement efficace commence au sous-sol, puis remonte colonne par colonne.',
      'Au bord de la Seine, la commune forme un pôle de transport du sud-est parisien, selon Wikipédia : gare du **RER C**, tramway **T9** et ses quatre arrêts communaux, de Verdun - Hoche à Four - Peary en passant par Rouget-de-Lisle et Carle - Darthé, RD86 d’est en ouest, RD5 du nord au sud, **A86**, bus du réseau francilien et navette municipale, et bientôt un terminus de la ligne T Zen 5. Commerces et livraisons suivent ce trafic, et leurs réserves demandent un suivi pour ne pas devenir des garde-manger.',
      'Météo-France rattache la commune, qui possède sa propre station météorologique, au climat océanique altéré : précipitations faibles et hiver froid. C’est à l’approche des premiers froids que la souris cherche à rentrer. Dehors, elle vit moins d’un an ; sous un toit, **deux à trois ans** (Wikipédia), et se reproduit dès l’âge de **5 ou 6 semaines**, précise l’université de Californie. Un hiver sans intervention suffit à faire d’un intrus isolé une colonie.',
      'Enfin, Choisy-le-Roi est une ville de parcs : parc interdépartemental des sports avec sa base nautique, mais aussi les parcs des Gondoles, de la Mairie et Maurice-Thorez, recense Wikipédia. Pique-niques, poubelles de promenade et graines tombées des mangeoires nourrissent les rongeurs à la belle saison. À l’automne, une souris nourrie dehors tout l’été cherche un toit tout proche : faire vérifier ses accès avant l’hiver évite d’héberger une colonie jusqu’au printemps.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Choisy-le-Roi (94600) : notre méthode en quatre temps',
    etapes: [
      { t: 'Un premier avis sur photo', x: 'Une image par WhatsApp (crotte, sachet entamé) ou un appel au **07 68 07 72 19** nous permet de confirmer l’espèce et de vous indiquer le montant avant de nous déplacer. Un appartement démarre **dès 120 € TTC** ; pour une maison, un commerce ou des parties communes, nous chiffrons sur devis ([nos tarifs](/tarifs/deratisation)).' },
      { t: 'La recherche du nid', x: 'Lampe en main, nous remontons les indices (crottes, traces grasses, débris) jusqu’au gîte : coffrage de baignoire, socle de cuisine, faux plafond, cave, garage. Chaque orifice de 6 mm ou plus est noté. En tour, nous ouvrons les trappes de gaine ; en maison, nous vérifions grilles, seuils et joints de meulière ; en commerce, réserves et local à déchets.' },
      { t: 'Le piégeage ciblé', x: 'Sur chaque trajet, deux pièges mécaniques ou connectés se répondent, séparés de **3 mètres** au plus, distance que préconise l’université de Californie. Des plaques de glu longent les plinthes, et des **postes cadenassés** renferment un appât biocide à usage professionnel. Pour un foyer qui refuse tout raticide, le [multicapture Ekomille](/services/deratisation-ecologique) remplace ces postes.' },
      { t: 'Fermer, vérifier, garantir', x: 'Une fois les souris capturées, nous condamnons les passages : mortier, grillage fin, cuivre ou inox. Nous revenons vérifier le résultat ; un second passage est organisé si besoin ou selon ce que prévoit le devis. Le traitement donne lieu à une **attestation** et à une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Choisy-le-Roi (94600) : cinq situations typiques',
    cas: [
      { t: 'Une souris au douzième étage d’une tour', x: 'Elle surgit de sous le meuble d’évier alors que l’appartement est en hauteur. Elle est venue par la colonne d’eau ou la gaine électrique. Nous traitons le logement, scellons les jours autour des canalisations et signalons la colonne au gestionnaire, pour qu’un traitement du sous-sol empêche la suivante de monter.' },
      { t: 'Les caves d’une résidence collective', x: 'Cartons éventrés, crottes dans les box, locataires inquiets. Nous posons des postes cadenassés et numérotés, relevés à chaque passage, puis fermons trappes et passages de gaines. Le bailleur reçoit un compte rendu par zone ; si des crottes bien plus grosses apparaissent, la [dératisation à Choisy-le-Roi](/deratisation/choisy-le-roi) prend le relais.' },
      { t: 'Une maison de meulière avec jardin', x: 'La souris passe du garage à la cuisine par un joint creusé ou une grille de soupirail. Le traitement commence par une visite de bas en haut ; nous piégeons au garage et dans la cuisine, refermons les vides entre les pierres au mortier et doublons les grilles d’un grillage fin.' },
      { t: 'Un restaurant près de la gare', x: 'Une cuisine commerciale relève du règlement (CE) 852/2004, qui exige des procédures écrites de maîtrise des nuisibles. Nous installons un réseau de postes numérotés, tenons le registre, délivrons une attestation pour les contrôles et passons hors du service.' },
      { t: 'Un logement ancien près du parc de la Mairie', x: 'Grattements sous le plancher, crottes dans un placard mural, odeur musquée. Dans ce bâti d’époque, les vides entre solives servent de couloirs. Nous repérons les sorties, piégeons à leur débouché et rebouchons les passages repérés, en accord avec la copropriété si les parties communes sont en cause.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Choisy-le-Roi : locataire, bailleur, syndic, qui paie quoi ?',
    paras: [
      'Le bailleur doit livrer un logement sans infestation d’espèces nuisibles ni parasites : c’est l’article 6 de la loi du 6 juillet 1989. Service-public.fr ajoute que la décence suppose l’absence d’animaux nuisibles. Si les souris sont là dès votre arrivée, écrivez au bailleur avec photos datées : c’est à lui de missionner et de payer le traitement.',
      'Dans une tour ou une résidence, caves, parkings, gaines et locaux à poubelles sont des parties communes. Leur dératisation se décide au niveau du syndic ou du bailleur, puis se répercute sur les locataires au titre des charges récupérables (service-public.fr). Un logement traité seul, au-dessus d’un sous-sol infesté, retombe vite : signalez le problème au gardien et à vos voisins.',
      'Propriétaire d’une maison, vous prenez l’intervention à votre charge ; commerçant, vous devez pouvoir présenter vos mesures de lutte. Notre document final indique quelles pièces ont été traitées et quels accès ont été fermés. Pour aller plus loin : [location, copropriété : qui règle les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget pour se débarrasser des souris d’un appartement choisyen ?', a: '**Dès 120 € TTC**, que le logement soit petit ou grand. Une maison avec garage, un commerce ou des parties communes se chiffrent gratuitement, sur photo ou après visite ; vous validez le prix avant que nous commencions ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Une souris un dimanche soir : intervenez-vous en urgence à Choisy-le-Roi ?', a: 'Oui, 7j/7, soirées et week-ends compris. Bébé dans la chambre, restaurant qui attend une inspection, câbles grignotés derrière le tableau électrique : un message WhatsApp ou un appel suffit pour obtenir un horaire et un tarif.' },
    { q: 'J’habite une tour de la dalle : comment une souris arrive-t-elle si haut ?', a: 'Elle n’emprunte ni l’ascenseur ni l’escalier : elle grimpe à l’intérieur des murs, dans les vides techniques qui partent du sous-sol. Chez vous, elle débouche là où un tuyau traverse la cloison, sous l’évier ou derrière la baignoire. Le traitement de votre logement inclut la fermeture de ces jours ; nous alertons aussi le gestionnaire pour la colonne.' },
    { q: 'Secteur Barbusse : les caves de notre résidence sont envahies de souris, que faire ?', a: 'Écrivez au bailleur en joignant des photos : parties communes, les caves relèvent de lui, traitement compris. Chez vous, sortez de la cave cartons et vêtements, et rangez la nourriture dans des boîtes hermétiques. Sans action sur tout le sous-sol, les souris reviendront.' },
    { q: 'Ma maison en meulière a des murs anciens : par où entrent les souris ?', a: 'Par les joints creusés entre les pierres, les grilles de soupirail, le bas de la porte du garage et les traversées de tuyaux. La meulière est poreuse et irrégulière, et un vide de 6 mm suffit. Le traitement d’une maison en meulière passe par un tour complet des murs, puis par le rebouchage au mortier ou avec un grillage fin.' },
    { q: 'Nous vivons près du quai des Gondoles : ce sont des souris ou des rats ?', a: 'Près de l’eau, les terriers et les grosses crottes signent le rat. La souris domestique, elle, vit dans les bâtiments et laisse des crottes de 3 à 6 mm. Envoyez-nous une photo avec une pièce pour l’échelle. Pour des rats, voyez la [dératisation à Choisy-le-Roi](/deratisation/choisy-le-roi).' },
    { q: 'La ferme pédagogique des Gondoles attire-t-elle les souris chez nous ?', a: 'Rien ne permet de le dire. Ce qui fait venir une souris dans un logement, c’est un abri chaud et une source de nourriture à quelques mètres. Vérifiez vos entrées (grilles, bas de portes, passages de tuyaux) et vos provisions : c’est là que porte notre traitement.' },
    { q: 'Je tiens un commerce près de la gare du RER C : quelles obligations ?', a: 'Si vous vendez ou préparez des denrées, vous êtes concerné par le règlement 852/2004 : plan de lutte, suivi écrit, justificatifs pour l’inspection. Notre traitement s’organise en postes numérotés, relevés consignés à chaque visite et attestation, le tout hors des heures d’ouverture.' },
    { q: 'J’habite la cité Anatole-France, dans les anciens communs du château : est-ce plus exposé ?', a: 'Un bâtiment ancien présente des joints vieillis, des planchers sur solives et des caves, que la souris sait utiliser. Ce n’est pas une fatalité : nous repérons les vides et les sorties, posons les pièges à leur débouché et refermons les accès, en coordination avec le syndic pour les parties communes.' },
    { q: 'Intervenez-vous sur les deux rives de Choisy-le-Roi ?', a: 'Oui, de part et d’autre de la Seine, dans toute la commune, en semaine comme le week-end.' },
    { q: 'Je loue un appartement en courte durée : comment gérer une souris entre deux voyageurs ?', a: 'Agissez vite : un voyageur qui croise une souris ne l’oublie pas. Rangez toute nourriture laissée par les précédents locataires, posez un piège de surveillance et appelez-nous. Notre article [une souris dans une location saisonnière](/blog/souris-airbnb-saint-maur-des-fosses) raconte un cas réel.' },
    { q: 'Puis-je libérer au parc des Gondoles la souris prise dans mon piège ?', a: 'Mauvaise idée : relâchée dans un rayon d’environ 800 mètres, une souris sait rentrer, d’après l’université de Californie. Et en ville, un nouveau toit n’est jamais loin. La capture vivante ne vaut que suivie du rebouchage immédiat des accès.' },
    { q: 'Ces petites crottes noires sont-elles bien celles d’une souris ?', a: 'Taille de 3 à 6 mm, regroupement le long des plinthes ou au fond des tiroirs : le profil correspond. Une seule souris en laisse 50 à 75 en vingt-quatre heures selon l’université du Nebraska, quand les crottes de rat sont bien plus grosses. Pour en avoir le cœur net, envoyez-nous un cliché avec une pièce.' },
    { q: 'Quelle est la bonne façon de nettoyer des crottes de souris ?', a: 'Les CDC américains conseillent d’aérer une demi-heure, de porter des gants, de mouiller les crottes avec un mélange d’un volume de Javel pour neuf d’eau, d’attendre 5 minutes et d’essuyer avec du papier jeté en sac fermé. Surtout pas d’aspirateur ni de balai à sec ([leptospirose : se protéger](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'J’entends gratter dans la cloison en fin de soirée : est-ce une souris ?', a: 'C’est l’hypothèse la plus probable : selon l’université du Nebraska, la souris est la plus remuante au crépuscule et dans les heures qui précèdent le jour, jusqu’à une quarantaine de sorties. Le nid peut se loger dans l’isolant d’un doublage. Les pièges se posent à ses points de sortie ([quand la souris loge dans les cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Les souris peuvent-elles déclencher un incendie en rongeant les câbles ?', a: 'L’université de Californie cite ce risque : en rongeant la gaine des fils électriques, la souris peut provoquer un court-circuit. Dans les faux plafonds, les gaines de tour et les combles, chaque gaine abîmée est signalée dans notre compte rendu, pour qu’un électricien la contrôle.' },
    { q: 'Faut-il miser sur un répulsif à ultrasons ou sur la paille de fer ?', a: 'Non. L’université de Californie estime les ultrasons d’une efficacité très limitée ([ultrasons : notre avis](/blog/ultrasons-anti-rongeurs-efficaces)). La paille de fer s’oxyde et la souris s’y fraie un chemin ; mortier, cuivre ou inox durent bien plus. La recherche du nid et le colmatage restent indispensables.' },
    { q: 'Sous combien de jours un logement est-il débarrassé de ses souris ?', a: 'Tout dépend de la colonie et des entrées. Les pièges travaillent dès la pose ; les appâts demandent quelques jours, rappelle l’université de Californie. Au contrôle, nous constatons la fin des captures et des consommations, avec un second passage si besoin ; le colmatage empêche de nouvelles entrées.' },
    { q: 'Quelles communes voisines de Choisy-le-Roi couvrez-vous ?', a: 'Les sept qui la bordent : [Thiais](/souris/thiais) côté ouest, [Vitry-sur-Seine](/souris/vitry-sur-seine) côté nord-ouest, [Alfortville](/souris/alfortville) côté nord-est, [Créteil](/souris/creteil) côté est, [Valenton](/souris/valenton) et [Villeneuve-Saint-Georges](/souris/villeneuve-saint-georges) vers le sud-est, [Orly](/souris/orly) vers le sud-ouest. Pour le reste du département : [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Quelle garantie, et comment obtenir un devis ?', a: 'Douze mois de **garantie** : une souris revient dans une pièce traitée, nous repassons et reprenons le traitement. Pour le devis, gratuit, composez le **07 68 07 72 19** ou envoyez une photo sur WhatsApp. Un utilitaire sans marquage peut venir si vous préférez la discrétion.' },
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
      titre: 'Souris à Choisy-le-Roi (94600) : sept repères pour agir',
      points: [
        '**Dès 120 € TTC** pour un appartement ; devis gratuit pour une maison, un commerce ou un immeuble ([tarifs](/tarifs/deratisation)).',
        '**6 mm de jour** suffisent à une souris : nous rebouchons tous les accès trouvés, après les captures.',
        '**Elle niche tout près** : son rayon d’action dépasse rarement 9 mètres.',
        '**En tour**, gaines et colonnes relient le sous-sol aux étages : le traitement part d’en bas.',
        '**En maison de meulière**, joints, soupiraux, garage et abri de jardin sont à contrôler.',
        '**Pièges, glu, postes cadenassés** ou multicapture sans raticide, selon le lieu.',
        '**Chaque jour**, y compris le soir et le week-end, avec des techniciens Certibiocide, une attestation et un an de garantie.',
      ],
    },
    barometre: 'Les valeurs de cette page ont toutes une origine vérifiable, indiquée en regard de chacune. Notre page de référence sur le sujet : [les souris en Île-de-France](/services/souris).',
    interventionNote: 'Un cas réel décrit pas à pas : [notre intervention à la glu chez un particulier parisien du 11e](/blog/souris-plaque-engluee-paris-11). Vous voulez surveiller vous-même ? Voyez [où placer un piège](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Nos outils contre les souris à Choisy-le-Roi : cinq techniques, une stratégie',
      intro: 'Gaine de tour, cave de résidence, garage en meulière : à chaque lieu son matériel. Voici comment se mène l’élimination des souris à Choisy-le-Roi.',
      items: [
        { t: 'Les pièges mécaniques ou connectés', x: 'Disposés en duo sur le passage, avec un écart maximal de 3 mètres. Les versions connectées signalent une capture à distance : idéal pour une cave ou un parking où l’on passe peu.' },
        { t: 'Les plaques engluées', x: 'Couchées le long des murs, là où la souris se déplace, et contrôlées à chaque visite. Jamais là où un enfant ou un animal pourrait s’y coller.' },
        { t: 'Les postes d’appâtage cadenassés', x: 'Boîtier verrouillé contenant un appât biocide professionnel, mis en place par un technicien **Certibiocide**. Effet en plusieurs jours : adapté aux sous-sols et aux gaines.' },
        { t: 'Le multicapture sans raticide', x: 'Le [système Ekomille](/services/deratisation-ecologique) fonctionne sans le moindre produit, pensé pour les jardins, les crèches et les foyers avec animaux.' },
        { t: 'Le rebouchage des accès', x: 'Sans lui, d’autres souris prendront la place : mortier, grillage aux mailles de 6 mm, cuivre ou inox, comme le recommande l’université du Nebraska.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de dératisation à Choisy-le-Roi : six engagements',
      items: [
        { t: 'Le prix d’abord', x: 'Vous le connaissez avant notre venue : dès 120 € TTC en appartement, devis offert ailleurs.' },
        { t: 'Un dératiseur méthodique', x: 'Son traitement commence par une enquête : où niche la souris, où passe-t-elle, que mange-t-elle ?' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide est exigé pour utiliser les biocides professionnels ; toute l’équipe en est titulaire.' },
        { t: 'Des passages refermés', x: 'Une fois les captures faites, chaque trou découvert est obturé.' },
        { t: 'Une attestation complète', x: 'Entrées repérées, pièces traitées, dispositif posé : un document à transmettre au bailleur, au syndic ou à l’inspection.' },
        { t: 'Une équipe voisine, même en urgence', x: 'Depuis Saint-Maurice, 7j/7, et dans un véhicule banalisé si vous le demandez.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Choisy-le-Roi : les réflexes utiles et les erreurs',
      faire: [
        'Mettre à l’abri riz, pâtes, biscuits et croquettes, dans des **bocaux** ou des **boîtes en fer**.',
        'Sortir les **déchets** tous les soirs, sac fermé.',
        'Prendre en photo quelques **crottes** près d’une pièce de monnaie.',
        'Repérer **où et quand** vous voyez ou entendez la souris.',
        'Libérer l’accès sous l’**évier**, aux trappes de gaine et à la **cave**.',
      ],
      eviter: [
        'Aspirer ou balayer les **crottes** à sec.',
        'Obturer les trous **avant** notre passage : ce sont nos meilleurs indices.',
        'Glisser des **sachets de raticide** derrière les meubles, là où les enfants jouent.',
        'Laisser les **gamelles** des animaux remplies la nuit.',
        'Faire confiance à un **boîtier à ultrasons**.',
      ],
      note: 'Une souris vient de traverser votre cuisine ? Les bons réflexes sont dans [notre article sur la souris en cuisine](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'À Choisy-le-Roi, le prix dépend du lieu (appartement, maison, commerce, tour ou résidence), du nombre de pièces concernées et des accès à refermer : un appartement se traite dès 120 € TTC ; maisons, commerces et immeubles se chiffrent sur devis gratuit.',
    garantie: {
      titre: 'Souris revenue à Choisy-le-Roi ? Notre garantie s’applique',
      paras: [
        'Une souris qui revient a trouvé un passage resté libre : orifice derrière un meuble fixe, gaine commune d’une tour, grille de cave ou joint de meulière non traité.',
        'Douze mois durant, nous revenons sur place, identifions la faille et traitons de nouveau ce que couvrait le devis. Lorsque la source se trouve dans une gaine ou une cave commune, notre rapport écrit vous sert d’argument auprès du syndic ou du bailleur.',
      ],
    },
    pros: {
      titre: 'Commerces, syndics et bailleurs à Choisy-le-Roi : la surveillance des souris dans la durée',
      intro: 'Une souris chez un professionnel, ce sont des marchandises perdues, du câblage endommagé et le risque d’un contrôle d’hygiène défavorable. Nous adaptons la fréquence des visites.',
      items: [
        { t: 'Restaurants et commerces alimentaires', x: 'Plan de postes, registre à jour, attestation, visites en dehors du service : ce que demande le 852/2004.' },
        { t: 'Syndics de tours', x: 'Traitement colonne par colonne, du sous-sol aux étages, avec rapport par gaine.' },
        { t: 'Bailleurs', x: 'Caves, locaux à poubelles et parkings traités ensemble, compte rendu zone par zone.' },
        { t: 'Bureaux et établissements recevant du public', x: 'Faux plafonds, cuisines d’étage, salles : interventions hors des heures d’ouverture.' },
      ],
    },
    prevention: {
      titre: 'Une fois le traitement fini : tenir votre logement de Choisy-le-Roi fermé aux souris',
      items: [
        { t: 'Les accès', x: 'Surveillez le bas des murs, les traversées de tuyaux, les grilles et les joints ; rebouchez tout orifice de 6 mm ou plus.' },
        { t: 'La nourriture', x: 'Tout ce qui se mange dans des boîtes closes, mangeoires loin des murs, gamelles vidées avant la nuit.' },
        { t: 'Les déchets', x: 'Sacs fermés, bacs propres : signalez au gardien une trappe ou un conteneur défectueux.' },
        { t: 'La cave et le garage', x: 'Cartons et vêtements surélevés sur des étagères ou rangés dans des caisses fermées.' },
        { t: 'Un piège témoin', x: 'Un piège laissé derrière l’électroménager ou au fond du garage signale le premier retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Choisy-le-Roi (94600) : un exterminateur disponible 7 jours sur 7',
      paras: [
        'Rongeur aperçu près d’un lit d’enfant, crottes dans une cuisine professionnelle avant l’inspection, câble entaillé près du compteur : nous considérons ces **urgences** comme prioritaires, y compris le soir et le week-end.',
        'Un coup de téléphone au **07 68 07 72 19**, ou une photo par WhatsApp, et vous savez combien et quand. Notre véhicule part de Saint-Maurice chargé de pièges, de boîtiers à clé et de quoi reboucher : l’élimination débute au premier rendez-vous.',
      ],
    },
    mairieNote: 'À Choisy-le-Roi, c’est vers le syndic ou le bailleur qu’on se tourne d’abord pour des souris en immeuble. Lorsque la source se trouve chez un voisin qui ne fait rien, ou sur un terrain à l’abandon, la mairie peut intervenir au nom de l’hygiène et de la salubrité.',
  },
}
export default fiche
