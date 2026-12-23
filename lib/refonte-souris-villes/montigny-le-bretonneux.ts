import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Montigny-le-Bretonneux, refonte du 23/12/2026. Angle : une ville nouvelle bâtie en une génération, dont les joints et
// les traversées de réseaux vieillissent au même rythme. Faits : Insee RP 2023 (426 logements en 1975, 10 517 en 1990, 15 677 en
// 2023 ; 9 755 résidences principales de 1971 à 1990, soit 67,0 % ; 4 407 maisons, 10 990 appartements ; 1 545 logements d’une
// pièce ; 5 730 personnes seules ; 7 hôtels, 565 chambres) ; dossier derat-blocs (Wikipédia : quartiers, eau, emplois, limites).
// Écartés : « neuf quartiers » (Wikipédia n’en décrit que huit), entreprises, architecte et artistes nommés, étymologie discutée.
const GEO = geo('78423', 'Montigny-le-Bretonneux')
const WIKI_VILLE = wiki('Montigny-le-Bretonneux', 'quartiers, ville nouvelle, bassin de la Sourderie, canal, ruisseau de Gironde, emplois et étudiants, communes limitrophes')
const INSEE_MON = { label: 'Insee, dossier complet, Montigny-le-Bretonneux (78423) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78423' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'En 1975, Montigny-le-Bretonneux comptait 426 logements ; quinze ans plus tard, 10 517. Une ville entière est sortie de terre en une génération, et ses joints, ses gaines et ses bas de porte ont aujourd’hui le même âge. La souris profite de cette usure. Nous repérons l’endroit qui a cédé, nous la piégeons, puis nous réparons le passage.',
  societe: {
    titre: 'Société de dératisation à Montigny-le-Bretonneux (78180) : quand une ville nouvelle prend de l’âge',
    paras: [
      'Deux logements sur trois, exactement **67,0 %** des résidences principales, ont été achevés entre 1971 et 1990 (Insee, 2023). C’est la signature d’une ville nouvelle. Pour les **32 465 habitants**, cela peut se traduire, dans une même résidence, par des plans qui se répètent : cuisines dos à dos, gaines identiques, garages en rangée. Quand le mastic d’un tuyau a séché chez l’un, celui du voisin mérite d’être regardé aussi.',
      'Notre **société de dératisation** part de cette logique. Dans une résidence, nous cherchons le défaut qui se reproduit d’un appartement à l’autre. Dans un lotissement, nous comparons la façade avec celle d’à côté. Une fois la faille comprise, le traitement devient plus simple : des pièges à la sortie, puis un rebouchage en matériau dur au même endroit dans chaque logement concerné.',
      'Les techniciens viennent de Saint-Maurice, tous les jours, y compris le soir et le week-end. Tous possèdent le **Certibiocide**. Des galeries au bord d’un bassin ou des crottes longues de plus d’un centimètre orientent vers le rat, dont s’occupe la page [dératisation à Montigny-le-Bretonneux](/deratisation/montigny-le-bretonneux). De petites traces noires au pied d’une machine à café, avec des insectes, relèvent plutôt des [cafards à Montigny-le-Bretonneux](/cafards/montigny-le-bretonneux).',
    ],
  },
  chiffres: [
    { valeur: '426 → 10 517', texte: 'logements entre 1975 et 1990 (Insee) : le parc a été multiplié par plus de vingt en quinze ans, et ses réseaux ont été posés presque en même temps.', source: INSEE_MON },
    { valeur: '39,1 %', texte: 'des ménages se composent d’une seule personne (Insee, 2023). Quand on part tôt et que l’on rentre tard, une souris peut circuler des semaines sans témoin.', source: INSEE_MON },
    { valeur: '5 ou 6 semaines', texte: 'suffisent à une jeune souris pour devenir adulte (université de Californie). Entre un premier bruit et une vraie colonie, il s’écoule donc peu de temps.', source: UC_IPM_SOURIS },
    { valeur: '40 fois', texte: 'par jour, au plus : c’est le nombre de sorties qu’une souris peut faire (université du Nebraska). Elle passe et repasse devant le même angle, et c’est là que nous l’attendons.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Montigny-le-Bretonneux : cinq quartiers, cinq plans d’architecte à relire',
    intro: 'Au nord, la gare, les bureaux et les commerces ; au sud, les maisons ; entre les deux, des résidences et des bassins. L’urbanisme de Montigny a été pensé d’avance, ce qui aide à deviner où passent les conduits. Nous ne tenons pour sûr que ce que la visite confirme, mais ces repères font gagner du temps.',
    zones: [
      {
        nom: 'Saint-Quentin, entre la gare et le canal',
        texte: 'C’est le centre de la ville et celui de l’ancienne ville nouvelle, avec la gare, des centres commerciaux, un théâtre et des immeubles autour d’un **canal** aménagé dans les années 1980 (Wikipédia). Logements, restaurants et bureaux s’y superposent. Quand une souris apparaît au troisième étage, nous demandons ce qu’il y a au rez-de-chaussée et au sous-sol. Le conduit d’extraction, la gaine électrique ou le passage des livraisons peuvent relier deux activités qui s’ignorent.',
        photo: photoVille('montigny-le-bretonneux', 'canal.jpg', 'Le canal du quartier Saint-Quentin à Montigny-le-Bretonneux, ses gradins de pierre, deux grands anneaux d’acier et des immeubles modernes', 'Le **canal** et ses immeubles : dans un quartier où tout se superpose, nous lisons le bâtiment de bas en haut avant de poser quoi que ce soit.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bassin_Montigny-le-Bretonneux.jpg'),
      },
      {
        nom: 'La Sourderie et les immeubles posés sur l’eau',
        texte: 'Quartier le plus peuplé de la commune (Wikipédia), la Sourderie abrite l’hôtel de ville et de grands immeubles ocre dont le pied touche le **bassin**. L’eau fait-elle venir les souris ? Non : elles se contentent de l’humidité de leurs aliments. En revanche, une façade à redents, avec colonnes, balcons et recoins, multiplie les raccords à surveiller. Nous regardons les loges à compteurs, les jonctions entre béton et cloison et le bas des portes de service.',
        photo: photoVille('montigny-le-bretonneux', 'arcades-lac.jpg', 'Les immeubles ocre à colonnes des Arcades du Lac à Montigny-le-Bretonneux, leur pied plongeant dans le bassin de la Sourderie', 'Les **Arcades du Lac**, les pieds dans le bassin : l’eau n’y est pour rien dans la venue d’une souris, les raccords d’une façade découpée comptent bien plus.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Arcades_du_Lac_05.jpg'),
      },
      {
        nom: 'Les Prés, au cœur de la commune',
        texte: 'Au centre de Montigny, ce quartier résidentiel réunit surtout des logements sociaux (Wikipédia). Notre visite y commence dehors : massif contre la façade, ventilation basse, porte du local à poubelles. Nous passons ensuite au hall, puis aux cuisines. Si le gestionnaire donne son accord, nous préférons regarder plusieurs logements le même jour, car une souris signalée au rez-de-chaussée peut avoir été vue au-dessus sans que personne ne l’ait écrit.',
        photo: photoVille('montigny-le-bretonneux', 'allee-boite-livres.jpg', 'Boîte à livres en bois blanc devant une clôture de ganivelles, quartier des Prés à Montigny-le-Bretonneux', 'Une **boîte à livres** aux Prés : le papier, la souris ne le lit pas, elle en fait des nids. Gardez vos cartons de livres loin du sol de la cave.', 'Petit Chat', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Montigny-le-Bretonneux_-_Les_pr%C3%A8s_-_bo%C3%AEte_%C3%A0_livres.jpg'),
      },
      {
        nom: 'Le Village, avant la ville nouvelle',
        texte: 'À l’ouest, autour de l’église Saint-Martin, de l’ancienne mairie-école et du château de la Couldre, le **Village** existait des siècles avant les grues. L’Insee ne recense que **183** résidences principales d’avant 1919 dans toute la commune : ces maisons sont une exception, et elles demandent un autre regard. Moellons, planchers sur solives, cheminée désaffectée, dépendance accolée : la souris peut y circuler dans l’épaisseur même de la construction. Nous avançons pièce par pièce, sans précipitation.',
        photo: photoVille('montigny-le-bretonneux', 'mairie-ecole.jpg', 'L’ancienne mairie-école de Montigny-le-Bretonneux, façade claire à pans de bois vert d’eau, inscription Mairie-École sous le pignon', 'L’**ancienne mairie-école** du Village : dans une construction de cette époque, planchers et encadrements ont travaillé, et chaque jeu mérite un coup de lampe.', 'Peter Potrowl', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Montigny-le-Bretonneux_-_Ancienne_mairie-%C3%A9cole_-_1.jpg'),
      },
      {
        nom: 'Le Manet et le Plan de l’Église, côté jardins',
        texte: 'Au sud, on change de décor : le **Plan de l’Église** ne compte que des pavillons, et le Manet en réunit surtout, près de sa ferme et de son château (Wikipédia). Plus loin coule le ruisseau de Gironde, à la limite de Magny-les-Hameaux. Dans ces maisons, la porte de garage, la sortie de sèche-linge et la trappe des combles sont nos trois premiers arrêts. Nous regardons aussi si un abri de jardin touche le mur, car il offre alors une cachette au ras de la façade.',
        photo: photoVille('montigny-le-bretonneux', 'ferme-manet-mare.jpg', 'Les bâtiments de pierre de la ferme du Manet à Montigny-le-Bretonneux, reflétés dans une mare bordée de roseaux', 'La **ferme du Manet** et sa mare : autour, les maisons ont des jardins, donc des abris, des haies et des portes de garage à contrôler avant l’automne.', 'Peter Potrowl', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Montigny-le-Bretonneux_-_Ferme_du_Manet_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris ou simple bruit d’immeuble ? Quatre vérifications chez vous à Montigny-le-Bretonneux',
    intro: 'Une canalisation qui se dilate, un store, un robot aspirateur : un logement des années 1980 a son répertoire de bruits. Pour savoir si un rongeur s’y ajoute, laissez les oreilles de côté et servez-vous de vos yeux. Voici ce que l’on peut constater en faisant le tour de l’appartement ou de la maison.',
    items: [
      {
        nom: 'Vérification 1 : la taille de l’animal',
        texte: 'Vous l’avez aperçu ? Comparez avec un stylo. De la tête au bout de la queue, la souris domestique fait **13 à 18 cm**, et la queue seule **7,5 à 10 cm** (université de Californie). Elle pèse de **11 à 30 g** (Wikipédia), moins qu’un petit pot de yaourt. Au-delà, nous ne parlons plus du même animal. Notre page [comment distinguer un rat d’une souris](/blog/rat-ou-souris-comment-reconnaitre) aide à lever le doute.',
        photo: { ...PH_SOURIS, legende: 'Une **souris** sur du béton brut, le sol d’un box ou d’un local à vélos : c’est en allumant la minuterie que l’on a une chance de la voir.' },
      },
      {
        nom: 'Vérification 2 : le dessous et l’arrière des appareils',
        texte: 'Lave-vaisselle, réfrigérateur, machine à café : la chaleur et les miettes s’y rejoignent. Tirez l’appareil et cherchez des grains foncés de **3 à 6 mm** (université du Nebraska). Leur aspect frais ou sec renseigne sur l’activité récente. Santé publique France cite la souris parmi les réservoirs de la **leptospirose**, et l’université de Californie y ajoute la **salmonellose** et la **chorioméningite lymphocytaire** : nettoyez avec des gants, jamais à sec.',
        photo: { ...PH_CROTTES, legende: 'Des **crottes** à l’échelle de deux pièces de monnaie : derrière un réfrigérateur, elles s’accumulent sans que l’on s’en doute.' },
      },
      {
        nom: 'Vérification 3 : le placard que l’on ouvre le moins',
        texte: 'Un appartement de personne seule a toujours une étagère oubliée : apéritif, pâtes en réserve, sacs réutilisables. Une odeur de **musc**, un coin de sachet cisaillé ou un petit tas de fibres suffisent à la trahir. Sortez les denrées, gardez les emballages troués dans un sac fermé pour nous les montrer, et jetez leur contenu.',
        photo: { ...PH_PLACARD, legende: 'Fond de **placard** et pied de cloison : dans une cuisine en ligne, le même angle se retrouve chez le voisin de l’autre côté du mur.' },
      },
      {
        nom: 'Vérification 4 : les joints qui ont l’âge de l’immeuble',
        texte: 'Un mastic posé il y a quarante ans se rétracte, un fourreau se fend, un bas de porte se tasse. Il ne faut que **6 mm** environ à la souris (université de Californie). Regardez la rosace du tuyau de chauffage, la trappe de la baignoire, la dalle du faux plafond. Les matériaux conseillés par l’université du Nebraska résistent aux dents : **mortier**, **treillis de cuivre**, **fibre d’inox**, **grillage** à mailles de 6 mm.',
        photo: { ...PH_FENTE, legende: 'Une souris juvénile dans l’**écart** entre un mur et une pierre : un joint disparu produit exactement ce genre de cachette.' },
      },
    ],
  },
  local: {
    titre: 'Montigny-le-Bretonneux, une ville au même âge : ce que cela change face aux souris',
    paras: [
      'Une commune construite d’un seul élan vieillit d’un seul élan. Entre 1971 et 1990, **9 755** résidences principales y ont été livrées (Insee). Les pièces d’usure de l’époque, joints, colliers, grilles en plastique, arrivent en fin de vie ensemble. Nous conseillons aux copropriétés d’en tirer parti : quand un logement révèle une faille autour de la colonne, inscrire la vérification des autres à l’ordre du jour coûte moins d’énergie que de découvrir la même chose dix fois.',
      'Le jour, la ville change de visage. Wikipédia y situe environ **40 000 emplois** et **15 000 étudiants**, concentrés au nord, vers la gare et le **Pas du Lac**. Des milliers de repas se prennent sur place, au bureau, à la cafétéria, sur un coin de table. Le soir, les corbeilles restent, les équipes partent. Une souris s’active justement après la tombée de la nuit et avant l’aube (université du Nebraska). Dans un immeuble d’activité, l’heure du ramassage des déchets compte donc autant que les pièges.',
      'Les petits logements ont leur propre histoire, plus discrète. L’Insee compte **1 545** résidences principales d’une pièce en 2023, contre 841 en 2012. Un étudiant ou un salarié en mission peut n’y rester que quelques mois, repartir l’été et laisser la kitchenette fermée. Un traitement mené pendant l’absence de l’occupant se prépare : clés confiées, denrées retirées, accord du bailleur. Nous privilégions alors le piège connecté, qui prévient de la capture.',
      'Quant à l’eau, elle est partout, étang de Saint-Quentin au nord, bassins au centre, ruisseau de Gironde au sud. Elle attire surtout les promeneurs. Une berge plantée offre un couvert aux petits rongeurs, mais un mur bien fermé les laisse dehors. En lisière, la bonne question n’est pas « combien y en a-t-il dehors ? », mais « par où pourraient-ils entrer chez moi ? ».',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Montigny-le-Bretonneux (78180) : une méthode qui suit le plan du bâtiment',
    etapes: [
      { t: 'Comprendre le logement', x: 'Année approximative, étage, position de la cuisine, présence d’un parking ou d’un garage : quelques réponses au **07 68 07 72 19** ou sur WhatsApp, avec des photos, et nous savons quoi prévoir. Un appartement est traité **dès 120 € TTC**. Le devis est gratuit pour une maison, des bureaux ou un immeuble ([tarifs détaillés](/tarifs/deratisation)).' },
      { t: 'Ouvrir ce qui se démonte', x: 'Plinthes de cuisine, trappe de baignoire, façade de gaine : ce sont les portes de service de la souris. Le technicien les ouvre, éclaire, repère les crottes et note les raccords défaillants, puis remet tout en place.' },
      { t: 'Intercepter', x: 'Des pièges mécaniques ou connectés sont posés par paires contre les parois, espacés de trois mètres au maximum. Des plaques engluées couvrent les passages plats. Le cas échéant, un appât professionnel est placé dans un **poste fermé à clé** et agit en plusieurs jours. Une option sans raticide existe avec l’[Ekomille](/services/deratisation-ecologique).' },
      { t: 'Remettre à neuf les passages', x: 'Après les captures, les raccords usés sont comblés au mortier, au cuivre ou à l’inox. Nous contrôlons que l’activité a cessé, avec un second passage si besoin. Vous repartez avec une attestation et une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Montigny-le-Bretonneux (78180) : cinq situations types d’une ville nouvelle',
    cas: [
      { t: 'Situation type : deux cuisines dos à dos', x: 'Même plan en miroir, même trou derrière l’évier, une seule souris pour deux familles. Chacun croit que le problème vient de l’autre. Nous traitons les deux côtés dans la même visite, avec un piège à chaque sortie, puis nous fermons la traversée commune sur toute son épaisseur.' },
      { t: 'Situation type : le plateau de bureaux', x: 'Des miettes sous les postes de travail, une crotte près d’un boîtier de sol : le plancher technique sert de tunnel. Nous intervenons hors présence du personnel, soulevons quelques dalles, posons les dispositifs et demandons que la vaisselle et les biscuits quittent les tiroirs.' },
      { t: 'Situation type : le pavillon en bande', x: 'Les garages se touchent et la rangée partage parfois un même vide sous toiture. La souris vue au numéro 4 peut venir du numéro 8. Traitement du garage et des combles, joint de porte remplacé, et mot glissé aux voisins pour qu’ils regardent chez eux.' },
      { t: 'Situation type : le studio fermé tout l’été', x: 'Au retour, des sachets de nouilles percés et une odeur tenace. Les surfaces sont d’abord nettoyées à l’humide, puis le traitement place deux pièges près de l’évier et une plaque derrière le petit réfrigérateur. L’attestation est transmise au bailleur, et le passage est rebouché après les captures.' },
      { t: 'Situation type : la chambre d’hôtel', x: 'Un client signale un bruit derrière la tête de lit. Il faut agir sans alarmer l’étage : véhicule banalisé demandé à l’avance, contrôle de la gaine entre deux chambres, plaques invisibles et vérification de la lingerie. La chambre voisine est examinée en même temps.' },
    ],
  },
  quiPaie: {
    titre: 'Copropriétaire, locataire ou étudiant à Montigny-le-Bretonneux : qui règle le traitement des souris ?',
    paras: [
      'Montigny compte davantage de propriétaires que de locataires : ils occupent **55,6 %** des résidences principales (Insee, 2023). Chez vous, vous choisissez et vous payez. Mais si la souris arrive par une gaine ou un parking collectif, la copropriété est concernée. Écrivez au syndic, décrivez le trajet supposé et demandez que le sujet soit traité pour l’immeuble, pas seulement pour votre palier.',
      'Les **6 320** ménages locataires, dont **3 008** en HLM, relèvent d’une autre règle. L’article 6 de la loi du 6 juillet 1989 veut que le bailleur remette un logement sans espèces nuisibles ni parasites, et service-public.fr rattache ce point à la décence du logement. Étudiant en meublé, la démarche est identique : un message daté, des photos, une demande claire. Conservez la réponse, même brève.',
      'Une ligne « dératisation » dans vos charges ne doit pas vous étonner : pour les parties communes, elle est récupérable (service-public.fr). Elle ne règle pas pour autant ce qui se passe derrière votre évier. En cas de blocage, l’**ADIL** renseigne gratuitement, et un conciliateur de justice peut aider à trouver un accord. Pour préparer l’échange : [location, copropriété et nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mon immeuble date des années 1980 : est-ce un handicap contre les souris ?', a: 'Ce n’est ni une fatalité ni une protection. À cet âge, ce sont les joints autour des tuyaux et les grilles qu’il faut regarder, bien plus que les murs porteurs. L’avantage est que le défaut peut se répéter : une fois trouvé dans une cuisine, il devient facile à rechercher dans les autres.' },
    { q: 'Le bassin de la Sourderie attire-t-il les souris dans les appartements ?', a: 'Non, l’eau n’est pas ce qu’une souris recherche, puisque ses aliments lui en apportent. Un bassin peut intéresser le rat, dont les besoins sont différents. Chez vous, inspectez plutôt les raccords de façade, la porte de service et la gaine de la cuisine.' },
    { q: 'À combien s’élève le traitement d’un appartement à Montigny-le-Bretonneux ?', a: 'Il est proposé **dès 120 € TTC**. Le prix définitif figure sur le devis, que vous recevez avant de vous engager. Pour une maison, un bureau ou une copropriété, il dépend des surfaces, des accès et du nombre de points à fermer : [consulter la grille](/tarifs/deratisation).' },
    { q: 'Nous avons des souris au bureau, près de la gare : qui doit vous appeler ?', a: 'L’occupant des locaux peut nous appeler directement pour ses bureaux. Si l’immeuble a un gestionnaire technique, prévenez-le aussi : c’est lui qui peut faire ouvrir les gaines et les sous-sols communs. Nous pouvons échanger avec les deux et venir en dehors des heures de travail.' },
    { q: 'Le plancher technique de nos locaux peut-il cacher un nid ?', a: 'Oui, c’est un vide sombre, tranquille et rempli de câbles. Une souris peut y trouver de quoi s’abriter, à moins de neuf mètres d’une kitchenette. Nous soulevons les dalles aux endroits stratégiques plutôt que partout, en suivant les crottes et les arrivées de réseaux.' },
    { q: 'J’habite un pavillon du Plan de l’Église : par où commencer l’inspection ?', a: 'Par la porte de garage. Fermez-la en plein jour, éteignez et cherchez les rais de lumière dans les angles. Continuez avec la grille de ventilation, la sortie de hotte et l’arrivée de la fibre. Terminez par la trappe des combles, lampe allumée, sans marcher sur l’isolant.' },
    { q: 'Le ruisseau de Gironde passe au bout du chemin : dois-je craindre l’automne ?', a: 'Il n’y a pas de quoi s’inquiéter, mais c’est la bonne saison pour vérifier. Quand il fait froid, un garage tiède devient intéressant pour un petit rongeur vivant en lisière. Rentrez les sacs de graines, dégagez le pied du mur et remplacez un joint de porte fatigué.' },
    { q: 'Je loue ma maison du Village : les vieux murs compliquent-ils le traitement ?', a: 'Un peu, car la souris dispose de davantage de vides. On ne bouche pas un mur ancien en une heure. Nous fermons d’abord les passages vers les pièces de vie, puis nous indiquons au propriétaire les joints à reprendre à l’extérieur.' },
    { q: 'Mon studio est resté fermé pendant les vacances, comment vérifier s’il a été visité ?', a: 'Avant de ranger vos courses, passez la main gantée sous l’évier, tirez le petit réfrigérateur et regardez les sachets restés sur l’étagère. Sans crotte ni emballage percé, tout va bien. Sinon, photographiez avant de nettoyer et prévenez le bailleur aussitôt.' },
    { q: 'Une souris dans le parking souterrain peut-elle monter dans l’ascenseur ou l’escalier ?', a: 'Elle peut surtout emprunter les conduits qui partent du sous-sol. Une porte coupe-feu qui ferme mal lui convient aussi. Demandez au syndic de faire vérifier les bas de porte, les fourreaux et le local à déchets, et évitez de stocker de la nourriture dans votre box.' },
    { q: 'Pourquoi ma voisine a-t-elle des souris depuis mes travaux de cuisine ?', a: 'Il est possible qu’un perçage ait ouvert un passage dans la cloison commune, ou que l’animal ait changé de trajet. Demandez à l’artisan où il a traversé le mur. Un traitement coordonné entre les deux logements vaut mieux que des reproches.' },
    { q: 'Les croquettes de mon chat nourrissent-elles une souris ?', a: 'C’est très possible si la gamelle reste pleine la nuit. Une souris grignote de petites quantités et revient sans cesse. Retirez le bol le soir, versez le sac dans un seau à couvercle et dites-nous qu’un chat vit là : nous choisirons un matériel hors de sa portée.' },
    { q: 'Vaut-il mieux des plaques ou des pièges dans une cuisine intégrée ?', a: 'Les deux se complètent. Derrière une plinthe clipsée, la hauteur est faible et la plaque se glisse facilement. À côté de la colonne d’eau, un piège mécanique trouve sa place. Pour vos propres essais, lisez [où installer un piège](/blog/ou-poser-piege-a-souris).' },
    { q: 'Une souris peut-elle atteindre un plan de travail ?', a: 'Oui. Elle saute à environ 25 cm (université du Nebraska) et grimpe le reste en s’aidant d’un torchon, d’un câble ou d’un côté de meuble. Une corbeille à fruits n’est donc pas à l’abri. Laissez le plan de travail vide et sec avant la nuit.' },
    { q: 'Faut-il jeter toute la nourriture d’un placard visité ?', a: 'Jetez ce qui était ouvert, percé ou emballé dans du papier et du carton. Les conserves et les bocaux fermés se gardent après un lavage soigneux. Pour l’étagère, aérez trente minutes, puis utilisez de la Javel diluée au dixième, avec cinq minutes de contact, et des gants (CDC américains).' },
    { q: 'Nous avons un nouveau-né : quel traitement choisir ?', a: 'Dites-le-nous dès l’appel, car cela change le choix du matériel. Nous pouvons travailler avec des pièges enfermés ou un appareil sans raticide, placés hors des pièces où dort le bébé. Le nettoyage à l’humide des traces passe avant tout le reste, biberons et tétines rangés dans une boîte.' },
    { q: 'Comment savoir si l’élimination est vraiment terminée ?', a: 'Les crottes le disent. Nettoyez une zone témoin, attendez quelques jours et revenez avec une lampe. Si elle est restée nette, si les pièges sont vides et si aucun emballage n’est touché, l’activité a cessé. C’est aussi ce que vérifie le technicien lors du contrôle.' },
    { q: 'Puis-je prendre rendez-vous un samedi à Montigny-le-Bretonneux ?', a: 'Oui, le samedi, le dimanche et en soirée. Quelques détails se règlent au téléphone avant la visite : accès au parking, code de l’immeuble, présence du gardien. Plus ces points sont clairs, plus le temps passé chez vous sert à chercher la souris.' },
    { q: 'Traitez-vous Guyancourt, Voisins-le-Bretonneux et les autres communes voisines ?', a: 'Oui. À l’ouest, reportez-vous à la page [souris à Trappes](/souris/trappes). Guyancourt à l’est, Voisins-le-Bretonneux au sud-est, Bois-d’Arcy et Saint-Cyr-l’École au nord, Magny-les-Hameaux au sud font partie de notre secteur : tout est regroupé sur [souris dans les Yvelines](/souris/yvelines).' },
    { q: 'La garantie couvre-t-elle aussi le logement de mon voisin ?', a: 'Non, elle est attachée aux pièces traitées et indiquées sur votre devis, pendant un an. Si votre voisin signale à son tour des souris, il peut demander sa propre intervention, ou le syndic peut commander un traitement commun, ce qui a plus de sens lorsque la gaine est en cause.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_MON,
    WIKI_VILLE,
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
      titre: 'Montigny-le-Bretonneux (78180) et les souris : le résumé en sept lignes',
      points: [
        '**Le bâti** : deux logements sur trois ont été construits entre 1971 et 1990, leurs joints aussi.',
        '**Le passage** : un vide de 6 mm environ autour d’un tuyau suffit.',
        '**Le signe** : des crottes de 3 à 6 mm derrière un appareil ménager.',
        '**Le voisinage** : en immeuble, la même faille se retrouve de l’autre côté de la cloison.',
        '**Le traitement** : pièges, plaques ou postes à clé, option sans raticide, puis rebouchage.',
        '**Le tarif** : dès 120 € TTC en appartement, devis gratuit ailleurs ([prix](/tarifs/deratisation)).',
        '**La suite** : attestation remise et garantie d’un an.',
      ],
    },
    barometre: 'Nous citons l’Insee pour l’âge et la taille des logements, Wikipédia pour les quartiers et les emplois, les universités de Californie et du Nebraska pour la souris, les CDC américains pour le nettoyage. Ces statistiques décrivent la ville, pas la présence de rongeurs. Pour la méthode complète : [notre service contre les souris](/services/souris).',
    interventionNote: 'Un chantier réel à lire : [la souris prise sur plaque à Paris 11e](/blog/souris-plaque-engluee-paris-11). Vous louez un meublé à des voyageurs ? Notre récit d’une [souris dans un logement de courte durée](/blog/souris-airbnb-saint-maur-des-fosses) montre comment réagir entre deux séjours.',
    methodes: {
      titre: 'Quel dispositif contre les souris à Montigny-le-Bretonneux, du studio au plateau de bureaux ?',
      intro: 'Le matériel dépend moins de la souris que du lieu : hauteur sous les meubles, présence du public, absence des occupants. Nous combinons ces cinq moyens selon ce que montre la visite.',
      items: [
        { t: 'Plaques sous les meubles intégrés', x: 'Extra-plates, elles prennent place derrière la plinthe de cuisine, au bord de la cloison, sans gêner l’usage des lieux.' },
        { t: 'Pièges mécaniques au garage et au local technique', x: 'Deux appareils voisins contre le mur, sur la ligne des traces. Simples à contrôler, ils supportent le froid et la poussière.' },
        { t: 'Pièges connectés dans les logements vides', x: 'Studio d’étudiant l’été, bureau fermé la semaine de Noël : la capture est signalée à distance.' },
        { t: 'Postes verrouillés dans les parties communes', x: 'Réservés aux techniciens certifiés, ils contiennent un appât à usage professionnel, inaccessible aux enfants et aux animaux.' },
        { t: 'Ekomille près des jardins et des cuisines collectives', x: 'La [capture multiple sans raticide](/services/deratisation-ecologique) évite toute présence de poison là où elle n’est pas souhaitée.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de dératisation apporte à une ville bâtie en série',
      items: [
        { t: 'Un raisonnement par plan', x: 'Quand deux logements se ressemblent, le passage trouvé dans l’un nous indique où regarder dans l’autre.' },
        { t: 'Un interlocuteur pour chacun', x: 'Occupant, syndic ou responsable de site : nous adaptons les explications et les horaires.' },
        { t: 'Une réparation qui dure', x: 'Le mastic vieilli est remplacé par un matériau que la souris n’attaque pas, et non par une couche de mousse.' },
        { t: 'Une qualification vérifiable', x: 'Le Certibiocide de nos techniciens encadre l’usage des produits professionnels.' },
        { t: 'Un devis lisible', x: 'Pièces concernées, matériel, points à reboucher : tout est écrit avant l’accord.' },
        { t: 'Une venue sans publicité', x: 'Au bureau comme en résidence, vous pouvez demander un véhicule sans marquage.' },
      ],
    },
    attente: {
      titre: 'Une souris à Montigny-le-Bretonneux ce soir : l’essentiel avant notre venue',
      faire: [
        'Vider la **corbeille du bureau** ou de la chambre, pas seulement celle de la cuisine.',
        'Dégager l’accès à la **trappe de gaine** et à la baignoire.',
        'Enfermer les **denrées sèches** dans du verre, du métal ou du plastique épais.',
        'Demander au voisin de **cuisine mitoyenne** s’il a vu des crottes.',
        'Noter l’**heure et la pièce** à chaque observation.',
      ],
      eviter: [
        'Remettre du **silicone** sur le trou, facile à ronger.',
        'Secouer un **nid** ou le jeter à mains nues.',
        'Répandre du **poison** dans un parking ou un jardin.',
        'Aspirer les **crottes** sèches sous un meuble.',
        'Attendre la **prochaine assemblée générale** pour prévenir le syndic.',
      ],
      note: 'Si la souris est bloquée derrière une cloison, ne percez pas : notre article [souris dans les murs](/blog/souris-dans-les-murs-cloisons) décrit ce qui fonctionne.',
    },
    tarifsIntro: 'Le traitement d’un appartement à Montigny débute dès 120 € TTC. Les 4 407 maisons de la commune, les bureaux et les immeubles entiers font l’objet d’un devis gratuit, car le nombre de garages, de gaines et d’ouvertures y varie davantage.',
    garantie: {
      titre: 'Souris de retour à Montigny-le-Bretonneux ? Un an de garantie pour ne pas repartir de zéro',
      paras: [
        'Un joint refait tient, celui d’à côté peut lâcher à son tour : c’est la réalité d’un immeuble dont toutes les pièces ont le même âge. Notre garantie d’un an prend ce risque en compte dans les pièces traitées. Vous nous montrez la nouvelle trace, nous revenons chercher le nouveau point faible.',
        'Pour vous, cela signifie garder deux choses, l’attestation et le devis où figurent les endroits rebouchés. Pour la copropriété, c’est l’occasion de dresser peu à peu la carte des raccords à rénover, et d’éviter qu’un voisin découvre l’an prochain ce que vous savez déjà.',
      ],
    },
    pros: {
      titre: 'Bureaux, hôtels, restaurants et résidences : prévenir les souris au cœur de Saint-Quentin-en-Yvelines',
      intro: 'Avec sept hôtels et leurs **565 chambres** (Insee), des sièges d’entreprise, des centres commerciaux et des campus, Montigny-le-Bretonneux accueille du monde toute la journée. Une souris filmée dans un hall fait vite parler. Mieux vaut avoir regardé les points sensibles avant.',
      items: [
        { t: 'Immeubles de bureaux', x: 'Tisaneries, faux planchers, locaux d’archives : nous ciblons ces lieux et proposons une venue avant l’arrivée des équipes ou après leur départ.' },
        { t: 'Hôtels', x: 'Chambres, office d’étage, salle de petit déjeuner et réserve sont vus dans cet ordre, avec des dispositifs que les clients ne remarquent pas.' },
        { t: 'Restaurants et cafétérias', x: 'Le règlement (CE) 852/2004 vous demande des procédures contre les nuisibles. Notre attestation documente l’intervention pour vos contrôles.' },
        { t: 'Résidences, foyers et syndics', x: 'Une visite par colonne, l’affichage d’une note aux occupants et le rebouchage des traversées communes évitent les traitements à répétition.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les souris à Montigny-le-Bretonneux : cinq rendez-vous avec son logement',
      items: [
        { t: 'À chaque changement d’appareil', x: 'Le lave-linge sort, profitez-en : regardez le mur derrière et comblez ce qui bâille.' },
        { t: 'À la rentrée', x: 'Dans un studio rouvert après l’été, contrôlez l’évier et les réserves avant de remplir les placards.' },
        { t: 'Au premier froid', x: 'Côté pavillon, vérifiez le joint du garage et déplacez les sacs de graines dans un seau fermé.' },
        { t: 'Avant l’assemblée générale', x: 'Faites inscrire l’état des gaines et des bas de porte du parking à l’ordre du jour, photos jointes.' },
        { t: 'Le dernier jour de la semaine', x: 'Au bureau, videz les tiroirs à biscuits et sortez les déchets : deux nuits sans personne laissent le champ libre à une souris.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Montigny-le-Bretonneux (78180) : logement, bureau ou hôtel, qui appeler ?',
      paras: [
        'Un câble rongé dans un local informatique, une souris dans une salle de petit déjeuner, un nourrisson dans la pièce voisine : voilà des cas où l’**urgence** se comprend. Mettez hors tension ce qui est abîmé, isolez la pièce et joignez-nous au **07 68 07 72 19**, le soir et le week-end compris.',
        'Précisez s’il s’agit d’un appartement, d’un pavillon ou d’un site professionnel, et qui peut ouvrir la gaine ou le sous-sol. L’**exterminateur** organise son matériel en conséquence. Une souris isolée, aperçue une fois, n’a rien de dramatique : nous vous dirons quoi observer d’ici le rendez-vous et si l’urgence se justifie.',
      ],
    },
    mairieNote: 'Pour une rue, un square ou un bassin public où des rongeurs circulent, écrivez à la mairie de Montigny-le-Bretonneux en indiquant le lieu précis. Pour un logement, un bureau ou un parking privé, la démarche revient au propriétaire, à l’entreprise ou au syndic, qui peut nous confier le traitement.',
  },
}
export default fiche
