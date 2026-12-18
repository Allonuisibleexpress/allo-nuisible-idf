import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Vitry-sur-Seine : refonte du 18/12/2026. Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/vitry-sur-seine.txt et infos.py ; faits sur la souris : sources de lib/refonte-souris-commun.ts.
// Voisines confirmées (dossier vitry-sur-seine.txt, Wikipédia) : Ivry-sur-Seine, Alfortville, Choisy-le-Roi, Thiais, Chevilly-Larue, Villejuif.
const GEO = geo('94081', 'Vitry-sur-Seine')
const WIKI = wiki('Vitry-sur-Seine', 'Seine, Port-à-l’Anglais, géologie et carrières, espaces verts, logement, transports, tramways')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Première ville du Val-de-Marne par sa population, la Seine sur tout son flanc est, des immeubles bâtis pour l’essentiel entre 1949 et 1974, des pavillons, d’anciennes carrières sous le plateau et un quart de la surface en espaces verts : à Vitry, la souris a le choix du logis. Nous la débusquons, la piégeons, puis murons chacune de ses portes d’entrée.',
  societe: {
    titre: 'Société de dératisation à Vitry-sur-Seine (94400) : la première ville du Val-de-Marne face aux souris',
    paras: [
      '**93 963 habitants** vivent sur les **11,66 km²** de la commune (Insee), qui est à la fois la commune la plus peuplée et la plus étendue du Val-de-Marne, selon Wikipédia. Elle occupe la **rive gauche de la Seine**, à quatre kilomètres environ au sud de Paris, entre le fleuve à l’est, l’**A86** au sud, la **RN7** à l’ouest et le glacis du **fort d’Ivry** au nord. Le parc compte **79,6 % d’appartements** et **18,8 % de maisons** (2018) : la souris des Vitriots vit d’abord en immeuble, sans dédaigner les pavillons.',
      'Faiblement urbanisée au début du XXe siècle, la ville s’est développée à partir de l’entre-deux-guerres, s’est industrialisée, puis a vu sortir de terre l’essentiel de ses logements entre **1949 et 1974** (Wikipédia). Pour une souris domestique, un immeuble de cette époque offre un réseau de gaines, de colonnes et de caves continu du sous-sol au dernier étage. Son rayon d’action reste court, rarement plus de **9 mètres** selon l’université de Californie, mais il enjambe les cloisons d’un logement à l’autre. Notre **société de dératisation** cartographie donc ce réseau en premier : le traitement vient ensuite.',
      'L’équipe, formée de techniciens **Certibiocide**, part de **Saint-Maurice** et travaille tous les jours, y compris le soir et le dimanche. Terriers, crottes de grande taille, trous dans un jardin : il s’agit plutôt de rats, voyez la [dératisation à Vitry-sur-Seine](/deratisation/vitry-sur-seine). Voyez aussi nos pages [cafards à Vitry-sur-Seine](/cafards/vitry-sur-seine) et [punaises de lit à Vitry-sur-Seine](/punaises-de-lit/vitry-sur-seine). Et quand l’encombrement empêche d’accéder aux murs, un [nettoyage Diogène à Vitry-sur-Seine](/nettoyage-diogene/vitry-sur-seine) ouvre la voie au traitement.',
    ],
  },
  chiffres: [
    { valeur: '8 059 hab/km²', texte: 'selon l’Insee : à Vitry, une large part de la population vit en immeuble collectif, et une souris installée dans une cave peut desservir toute une cage d’escalier.', source: GEO },
    { valeur: 'Près de 60 %', texte: 'du parc vitriot date de la période 1949-1974, selon Wikipédia : caves, gaines et colonnes d’origine, joints vieillis, chacun de ces éléments peut servir de passage à une souris.', source: WIKI },
    { valeur: '25 %', texte: 'de la surface communale est occupée par des espaces verts, parcs, squares et jardins privatifs (Wikipédia) : de quoi héberger les souris à la belle saison, au pied même des immeubles.', source: WIKI },
    { valeur: '6 mm', texte: 'suffisent à une souris domestique pour franchir un mur, d’après les chercheurs californiens : l’espace libre autour d’une conduite de radiateur, dans un immeuble des années 1960, lui ouvre la voie.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Cinq paysages vitriots et leurs souris, des quais au glacis du fort d’Ivry',
    intro: 'Le conseil municipal a redécoupé Vitry en **onze quartiers** (Wikipédia). Plutôt que de les passer en revue un à un, nous décrivons cinq paysages qui changent la façon dont une souris s’installe et la manière de la déloger.',
    zones: [
      {
        nom: 'La plaine de la Seine et le Port-à-l’Anglais',
        texte: 'À l’est, la ville borde la **Seine**. Le **barrage éclusé du Port-à-l’Anglais**, achevé en 1864 sur la rive vitriote, a été reconstruit entre 1971 et 1973, et le **pont du Port-à-l’Anglais** reste le seul franchissement vers Alfortville (Wikipédia). La plaine alluviale est sableuse ; la crue centennale de 1910 l’a marquée, et la plus récente grande crue remonte à 1956. Le long des quais, talus enherbés et pistes cyclables bordent le fleuve. La souris y vit dehors l’été, puis gagne caves, garages et rez-de-chaussée dès que le froid arrive.',
        photo: photoVille('vitry-sur-seine', 'quai-de-seine-talus.jpg', 'Talus enherbé entre le quai et la piste cyclable au bord de la Seine à Vitry-sur-Seine', 'Le **talus du quai de Seine**, entre la route et la piste cyclable : une bande d’herbe haute où la souris passe l’été, avant de chercher un sous-sol chauffé à proximité.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fleuve_Seine_-_Vitry-sur-Seine_(FR94)_-_2026-05-23_-_1.jpg'),
      },
      {
        nom: 'Tours et barres de l’après-guerre, côté souris',
        texte: 'Wikipédia évalue à plus de **40 %** la part des HLM dans les logements de la ville, et recense **quatre quartiers prioritaires**, où réside environ un Vitriot sur quatre. Dans les barres et les tours de l’après-guerre, la souris installe son nid dans une cave encombrée ou un local technique, puis gagne les cuisines en empruntant canalisations verticales et fourreaux électriques. Un appartement traité seul retrouve vite des visiteurs : le traitement utile associe les logements touchés, les caves et les locaux communs, avec le bailleur.',
        photo: photoVille('vitry-sur-seine', 'square-honore-de-balzac.jpg', 'Massifs rouges, haies basses et arbres devant des immeubles au square Honoré-de-Balzac à Vitry-sur-Seine', 'Le **square Honoré-de-Balzac**, ses massifs et ses haies devant les immeubles : la végétation au pied des façades sert de relais aux souris entre l’extérieur et les caves.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Honor%C3%A9_Balzac_-_Vitry-sur-Seine_(FR94)_-_2021-03-11_-_1.jpg'),
      },
      {
        nom: 'Autour de l’hôtel de ville, sur le tracé du tram T9',
        texte: 'Le **tramway T9**, en service depuis le 10 avril 2021, partage la ville en deux sur le tracé de la D5 et passe par la mairie, où une gare de la ligne 15 doit lui être reliée (Wikipédia). Les nouveaux logements se concentrent sur cet axe et entre le centre et la gare RER. Commerces, restaurants, immeubles récents avec parkings et locaux poubelles : la souris suit la nourriture et les cartons. Dans une boutique, elle loge sous une vitrine réfrigérée ou derrière une plinthe de réserve.',
        photo: photoVille('vitry-sur-seine', 'clocher-saint-germain.jpg', 'Au bout d’une rue aux arbres taillés, le clocher de pierre de l’église Saint-Germain, à Vitry-sur-Seine', 'Le **clocher de l’église Saint-Germain**, au bout d’une rue plantée : dans les maisons anciennes, nous vérifions chaque soupirail et chaque joint de maçonnerie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Germain_-_Vitry-sur-Seine_(FR94)_-_2025-01-18_-_1.jpg'),
      },
      {
        nom: 'Du plateau de Longboyau aux anciennes pépinières',
        texte: 'Vitry s’étend du **plateau de Longboyau** jusqu’à la vallée. Son sous-sol, exploité jusqu’au début du XXe siècle, a laissé d’**anciennes carrières**, surtout sur le plateau : calcaire grossier au nord, gypse au sud (Wikipédia). La ville était aussi terre de **pépinières**, notamment de lilas, au point qu’on a envisagé de la rebaptiser « Vitry-aux-Arbres ». Aujourd’hui, le **parc départemental des Lilas**, le **parc du Coteau-Marcel-Rosette**, le **parc Joliot-Curie** et le **parc Daniel-Ferry** s’ajoutent aux jardins privatifs. Haies, abris et composteurs y fixent la souris près des maisons.',
        photo: photoVille('vitry-sur-seine', 'parc-des-lilas-noue.jpg', 'Une noue plantée le long d’une allée d’arbres dans le parc des Lilas', 'Une **noue plantée dans le parc des Lilas** : fossés végétalisés et prairies abritent les petits rongeurs, qui n’ont que quelques mètres à franchir pour atteindre un abri de jardin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Lilas_-_Vitry-sur-Seine_(FR94)_-_2021-03-12_-_4.jpg'),
      },
      {
        nom: 'Au nord et à l’ouest : fort d’Ivry, Malassis et Moulin-Vert',
        texte: 'Au nord, la commune touche le glacis du **fort d’Ivry** ; le calcaire grossier affleure jusqu’au quartier des **Malassis** (Wikipédia). À l’ouest, le **tram T7** longe la RN7 avec les arrêts **Domaine Chérioux** et **Moulin Vert**, terminus du bus 132 près de la cité du Moulin-Vert, et deux branches de la **ligne 7 du métro** desservent les quartiers nord-ouest. Maisons jumelles de la cité-jardin, immeubles à soubassement de pierre, petits collectifs : ici, la souris change de logement en traversant un mur mitoyen ou une cave commune.',
        photo: photoVille('vitry-sur-seine', 'square-pelvoux.jpg', 'Le square Pelvoux longeant un immeuble aux soubassements de pierre à Vitry', 'Le **square Pelvoux**, le long d’un immeuble au soubassement de pierre : au ras du sol, un joint creusé ou un soupirail ouvert lui ouvre l’immeuble.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Pelvoux_-_Vitry-sur-Seine_(FR94)_-_2021-03-19_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier une souris à Vitry-sur-Seine : l’animal, ses crottes, son nid, ses passages',
    intro: 'Une souris se montre à peine : elle fait jusqu’à 40 sorties par jour, de préférence avant l’aube et après le coucher du soleil (université du Nebraska). Mieux vaut apprendre à lire ses traces, dans la cuisine d’une tour comme dans un cellier de pavillon. Un doute ? Une image envoyée par WhatsApp nous permet de vous répondre.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Une queue de **7,5 à 10 cm**, un total de **13 à 18 cm** du nez à l’extrémité de la queue (université de Californie), un poids qui va de **11 à 30 g** (Wikipédia) : c’est un animal minuscule, capable de bondir à **25 cm** environ (université du Nebraska). Si le rongeur aperçu paraît plus trapu, avec une tête large, il peut s’agir d’un jeune rat ([souris ou rat : les différences](/blog/rat-ou-souris-comment-reconnaitre)).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique**, grise et vive : à Vitry, on la croise au pied d’un placard de cuisine dans une tour comme dans le cellier d’un pavillon.' },
      },
      {
        nom: 'Les crottes, de 3 à 6 mm',
        texte: 'Foncées et allongées, elles mesurent **3 à 6 mm** ; l’université du Nebraska en compte **50 à 75** par souris en une journée. Elles s’accumulent le long des plinthes et au fond des meubles bas. Ramassez-les avec des gants : la souris est l’un des rongeurs réservoirs de la **leptospirose** selon Santé publique France, et l’université de Californie cite deux autres maladies, **salmonellose** et **chorioméningite lymphocytaire** ([reconnaître les crottes](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).',
        photo: { ...PH_CROTTES, legende: 'Deux pièces de monnaie posées près de **crottes de souris** : c’est ce repère de taille qui nous permet de distinguer souris et rat sur votre photo.' },
      },
      {
        nom: 'Le garde-manger pillé et le nid',
        texte: 'Paquet de biscuits ouvert par un coin, riz répandu, rouleau d’essuie-tout grignoté, **odeur musquée** dans un meuble fermé : la souris s’est servie. Elle fabrique son nid avec des fibres arrachées, papier, isolant, tissu, et le cache dans un endroit chaud : sous le four, derrière le réfrigérateur, dans un doublage ou un carton de cave ([les bons gestes en cuisine](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Des **crottes dans un placard**, au ras d’une cloison : dans une cuisine vitriote, nous suivons ensuite le coffrage des tuyaux jusqu’à son entrée dans le mur.' },
      },
      {
        nom: 'Les brèches dans les murs et les sols',
        texte: 'Une souris passe partout où **6 mm** sont libres : traversée de canalisation, gaine électrique, soupirail, bas de porte de cave, fissure d’un soubassement ancien. Pour combler ces brèches, l’université du Nebraska conseille du **cuivre tressé**, de la **fibre d’inox**, une grille de **6 mm** de maille au plus ou du **mortier**, que la souris ne peut pas ronger ([ses voies d’entrée](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Entre la pierre et le mur, une **souris logée dans un interstice** : sur une maison ancienne de Vitry, ces fentes au pied de la façade sont à fermer.' },
      },
    ],
  },
  local: {
    titre: 'Vitry côté souris : immeubles d’après-guerre, pavillons, rail et espaces verts',
    paras: [
      'L’histoire du logement vitriot éclaire nos interventions. Près de **60 %** des logements datent de 1949 à 1974, plus de 40 % sont des HLM, et le parc privé compte plus de **30 % de maisons individuelles** (Wikipédia). Deux mondes, donc : l’immeuble, où la souris circule par l’intérieur, et le pavillon, où elle arrive du jardin. Dans le premier, le traitement se pense par cage d’escalier ; dans le second, par façade et par annexe.',
      'La ville est traversée par la ligne ferroviaire **Paris-Bordeaux**, avec deux gares du **RER C**, Vitry-sur-Seine et **Les Ardoines**, et un train toutes les quinze minutes (Wikipédia). La ligne 15 du métro doit y passer à l’automne 2027, avec l’aménagement de la gare des Ardoines. Autour des voies, des entrepôts et des ateliers hérités de l’industrialisation, palettes, cartons et zones de stockage peu visitées offrent à la souris un abri sans dérangement.',
      'Un quart de la surface communale est en espaces verts : trois grands parcs, le parc départemental des Lilas, **neuf squares** et **sept places** (Wikipédia). Pour la souris, ce vert n’est pas un problème en soi ; il le devient quand il touche une façade mal fermée. Massifs collés aux soupiraux, haies contre une grille de vide sanitaire, composteur appuyé au mur d’un garage : ce sont ces contacts que nous repérons.',
      'Wikipédia accorde à la souris moins d’un an de vie en plein air, deux à trois ans sous un toit. Avec l’hiver froid du climat local, que Météo-France classe en océanique altéré, les animaux se replient vers caves et logements dès l’automne. Là, la reproduction s’emballe : une femelle met bas 5 à 10 fois par an, environ 5 ou 6 petits chaque fois, au terme de 18 à 21 jours de gestation, d’après l’université de Californie. Attendre le printemps pour agir, c’est laisser une colonie s’installer.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Vitry-sur-Seine (94400) : notre méthode en quatre étapes',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Photographiez une crotte, un emballage grignoté ou l’animal, puis envoyez l’image par WhatsApp ; le **07 68 07 72 19** fonctionne aussi. Nous confirmons l’espèce et chiffrons l’intervention : à partir de **120 € TTC** en appartement, sur devis gratuit pour un pavillon, une boutique, un entrepôt ou des parties communes ([nos prix](/tarifs/deratisation)).' },
      { t: 'Sur les traces, jusqu’au gîte', x: 'Arrivé chez vous, le technicien suit les indices pour remonter au nid : meubles de cuisine, coffrages de colonnes, plinthes, dessous de baignoire, cave. En pavillon, il examine le pourtour de la maison ; en entrepôt, le pied des racks et les quais. Il dresse la liste des brèches de 6 mm et plus.' },
      { t: 'Le piégeage ciblé', x: 'Pièges mécaniques ou connectés installés à deux, tous les **3 mètres** au plus sur les trajets, conformément aux conseils de l’université de Californie ; plaques engluées longeant les plinthes ; **postes d’appâtage** cadenassés avec un biocide réservé aux professionnels. Pour éviter tout raticide, nous proposons le [piège multicapture Ekomille](/services/deratisation-ecologique).' },
      { t: 'La fermeture et le suivi', x: 'Une fois les souris capturées, chaque brèche est bouchée au métal ou au mortier. Nous revenons vérifier le résultat ; un second passage a lieu si besoin ou selon ce que prévoit le devis. Le traitement est couvert **un an**, et l’attestation remise sert face au propriétaire, à la copropriété ou à un inspecteur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Vitry-sur-Seine (94400) : cinq situations vitriotes',
    cas: [
      { t: 'La cuisine d’un logement HLM', x: 'Crottes dans le tiroir à couverts, sachet de farine percé : la souris vient d’un autre étage par la colonne d’eau ou de la cave. Nous traitons le logement, fermons le jour autour des canalisations et transmettons un constat écrit au bailleur, pour que caves et locaux communs soient traités à leur tour.' },
      { t: 'Le pavillon proche de la Seine', x: 'Une souris dans le cellier, puis dans la cuisine, entrée par un soupirail sans grillage ou sous la porte du garage. Traitement du sous-sol et de la cuisine par pièges, contrôle du vide sanitaire, grilles doublées d’un grillage fin et seuil refait au mortier.' },
      { t: 'L’entrepôt ou l’atelier près des voies', x: 'Palettes posées au sol, emballages, coin repas : la souris s’installe dans un recoin que personne ne déplace. Postes numérotés sur le pourtour, pièges connectés entre les racks, chaque relevé noté, et un certificat à montrer à vos donneurs d’ordre.' },
      { t: 'Le restaurant sur le tracé du T9', x: 'Toute entreprise alimentaire doit organiser la lutte contre les nuisibles depuis le règlement (CE) 852/2004. Notre traitement repose sur un dispositif numéroté en cuisine et en réserve, un registre tenu à jour et des passages avant le service ou après la fermeture, pour ne jamais gêner la clientèle.' },
      { t: 'L’appartement aux fils grignotés', x: 'Box internet coupé, gaine de lampe entaillée, crottes derrière le meuble télé. L’université de Californie le signale : des fils rongés peuvent provoquer un incendie. Recherche du nid dans le doublage ou le faux plafond, pièges sur les sorties, rebouchage et conseil de faire vérifier l’installation électrique.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Vitry-sur-Seine : bailleur, locataire, syndic, qui doit agir et payer ?',
    paras: [
      'En 2018, Wikipédia chiffre à **36,5 %** la part des Vitriots propriétaires de leur logement : la question touche donc d’abord les locataires. Pour eux, le bailleur est tenu, par l’article 6 de la loi du 6 juillet 1989, de livrer un logement sans infestation de nuisibles ni de parasites ; service-public.fr cite d’ailleurs l’absence d’animaux nuisibles comme condition de décence. Écrivez-lui dès les premiers signes, clichés datés en pièce jointe.',
      'Caves, gaines, locaux poubelles et parkings relèvent de l’immeuble tout entier : leur dératisation revient au bailleur social ou au syndic, dont le coût peut être répercuté aux locataires dans les charges récupérables, selon service-public.fr. Prévenez vos voisins : un signalement groupé pèse davantage et permet de traiter l’immeuble d’un coup.',
      'Propriétaire d’un pavillon, vous traitez votre maison et ses annexes à vos frais ; restaurateur, commerçant ou entreprise, il vous faut pouvoir démontrer votre plan contre les nuisibles. Notre attestation recense les accès découverts et les zones traitées. Pour le détail juridique : [répartition des frais en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte la chasse aux souris dans un appartement vitriot ?', a: 'Du studio au quatre-pièces, le tarif part de **120 € TTC**. Pavillon, local commercial, entrepôt, résidence entière : nous chiffrons gratuitement sur photo ou après visite, et vous validez le montant avant le début des travaux ([tarifs détaillés](/tarifs/deratisation)).' },
    { q: 'Une souris aperçue un dimanche soir près de la gare des Ardoines : intervenez-vous en urgence ?', a: 'Oui : nous intervenons tous les jours, soirées et week-ends compris. Décrivez ce qui se passe au téléphone, ou montrez-le en photo sur WhatsApp, et vous recevez un horaire et un tarif. Les cas d’**urgence**, enfant en bas âge, câbles rongés, cuisine professionnelle avant contrôle, passent devant.' },
    { q: 'J’habite un immeuble des années 1960 : pourquoi les souris y circulent-elles si facilement ?', a: 'Parce que ces bâtiments, comme près de 60 % des logements de Vitry construits entre 1949 et 1974, ont des colonnes, des gaines et des caves qui relient tous les niveaux, et des joints qui ont vieilli. Nous fermons les passages chez vous et signalons au gestionnaire la colonne concernée.' },
    { q: 'Logement HLM à Vitry et souris dans la cuisine : quelle démarche ?', a: 'Un courrier au bailleur, accompagné de photos et de la date des premières traces. Il lui revient de faire traiter votre logement et, si les souris viennent de l’immeuble, les caves et locaux communs. Gardez une copie de votre courrier et invitez vos voisins touchés à écrire aussi.' },
    { q: 'Ma maison est près de la Seine, au Port-à-l’Anglais : le fleuve amène-t-il des souris ?', a: 'Pas directement : la souris domestique trouve dans sa nourriture l’eau qui lui est nécessaire (université de Californie). Ce sont les talus, les jardins et la chaleur de votre maison qui l’attirent. Le rongeur qui suit les berges est plutôt le surmulot ; pour des terriers ou de grosses crottes, voyez la [dératisation à Vitry-sur-Seine](/deratisation/vitry-sur-seine).' },
    { q: 'J’habite une maison jumelle de la cité-jardin du Moulin-Vert : mon voisin a des souris, vont-elles passer chez moi ?', a: 'C’est possible : deux maisons accolées partagent un mur, parfois des combles ou un vide sanitaire continus. Prévenez votre voisin, inspectez le pied du mur mitoyen côté cave et cuisine, et faites traiter les deux maisons en même temps si possible.' },
    { q: 'Restaurant près de la mairie, sur le tracé du T9 : que vérifiera un contrôle sanitaire ?', a: 'Que vous luttez contre les nuisibles et que vous pouvez le prouver : c’est ce qu’exige le règlement européen 852/2004 de toute entreprise alimentaire. Nos postes numérotés, notre registre de visites et l’attestation que nous laissons constituent ces preuves.' },
    { q: 'Notre entrepôt est situé près de la voie ferrée : comment le protéger des souris ?', a: 'Stockez tout sur racks ou palettes surélevées, éloignées des murs, gardez les portes de quai closes, sortez les emballages vides et faites place nette au coin repas en fin de journée. Pour notre part, le traitement combine postes sur le pourtour et pièges connectés au cœur du stockage, relevés à intervalles réguliers.' },
    { q: 'Puis-je relâcher une souris prise vivante dans le parc des Lilas ?', a: 'Inutile : à 800 mètres environ, une souris retrouve encore son chemin, d’après l’université de Californie, et Vitry compte 8 059 habitants au km² (Insee). Capturer vivant n’a de sens qu’avec un logement refermé juste après.' },
    { q: 'Les squares au pied des immeubles de Vitry attirent-ils les souris ?', a: 'La ville compte neuf squares (Wikipédia). La végétation n’est pas en cause, mais les déchets laissés au sol et les massifs collés aux soupiraux rapprochent les souris des caves.' },
    { q: 'Ma cave d’immeuble est encombrée de cartons : par quoi commencer ?', a: 'Rangez ce qui doit y rester dans des bacs plastiques fermés et surélevés. Les cartons, le papier et les textiles fournissent à la souris de quoi faire son nid. Ensuite, alertez la copropriété ou le bailleur : un traitement de toutes les caves d’un coup donne un meilleur résultat que celui d’une seule.' },
    { q: 'J’ai un pavillon avec jardin à Vitry : où cherchez-vous les souris ?', a: 'Là où la maison rencontre l’extérieur : soupirail, aération du vide sanitaire, bas de la porte du garage, traversée de canalisation, et dans le jardin l’abri et le composteur. Dedans, cellier, chaufferie, meuble d’évier et combles. Les brèches relevées sont bouchées après les captures.' },
    { q: 'J’emménage dans un immeuble neuf le long de la D5 : peut-il déjà y avoir des souris ?', a: 'Oui, si des gaines ou des fourreaux restent ouverts, notamment au sous-sol et dans les parkings. Le parc de logements grandit le long de la D5 (Wikipédia). À la moindre crotte, prévenez le syndic ou le promoteur, et envoyez-nous une photo.' },
    { q: 'Comment reconnaître des crottes de souris ?', a: 'Trois à six millimètres, une forme effilée, une couleur sombre, des alignements contre les murs : c’est la signature d’une souris, qui en sème de 50 à 75 chaque jour selon les chercheurs du Nebraska. Bien plus grosses, elles trahiraient un rat. Prenez-les en photo près d’une pièce et envoyez-nous l’image pour un avis gratuit.' },
    { q: 'Des bruits de grattement dans la cloison la nuit : souris ou autre chose ?', a: 'Une souris est probable, car c’est la nuit qu’elle multiplie ses sorties, jusqu’à quarante par jour selon l’université du Nebraska. Le nid se loge parfois dans l’isolant d’un doublage ou d’un faux plafond. Nous localisons les sorties pour y poser les pièges sans ouvrir les murs ([souris dans les murs et cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Quelle méthode pour assainir un endroit sali par les souris ?', a: 'La recommandation des autorités sanitaires américaines (CDC) : une demi-heure d’aération, des gants, puis crottes et urine imbibées d’un mélange d’eau de Javel et d’eau dans la proportion d’un pour neuf. Cinq minutes plus tard, on essuie au papier, jeté dans un sac clos. L’aspirateur est proscrit ([se protéger de la leptospirose](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Une souris peut-elle causer un incendie ?', a: 'Oui, l’université de Californie mentionne ce risque : la souris ronge la gaine des fils électriques. Lors de notre visite, tout câble entamé repéré au grenier, au-dessus d’un faux plafond ou derrière un appareil vous est signalé : un électricien devra le contrôler.' },
    { q: 'Ultrasons, paille de fer, granulés : ces solutions suffisent-elles ?', a: 'Non. Les ultrasons ne servent quasiment à rien d’après l’université de Californie ([notre article](/blog/ultrasons-anti-rongeurs-efficaces)) ; la paille de fer rouille ; les granulés posés au hasard exposent enfants et animaux. Pour se débarrasser des souris, il faut trouver le nid, piéger aux bons endroits et fermer les accès.' },
    { q: 'Quelle est la durée d’un traitement contre les souris ?', a: 'Avec les pièges, les captures commencent dans les premières nuits ; il faut quelques jours à l’appât des postes pour agir (université de Californie). La visite suivante constate la fin des prises et de la consommation d’appât, avec un second passage si besoin. Ensuite, un piège de surveillance bien placé suffit à détecter un retour ([où poser un piège à souris](/blog/ou-poser-piege-a-souris)).' },
    { q: 'Intervenez-vous dans les communes voisines de Vitry et comment obtenir un devis ?', a: 'Oui. Vitry touche [Villejuif](/souris/villejuif), [Chevilly-Larue](/souris/chevilly-larue), [Thiais](/souris/thiais), [Choisy-le-Roi](/souris/choisy-le-roi), [Alfortville](/souris/alfortville) et [Ivry-sur-Seine](/souris/ivry-sur-seine), où nous intervenons aussi, comme partout dans le [Val-de-Marne](/souris/val-de-marne). Pour un devis gratuit : **07 68 07 72 19** ou une photo par WhatsApp ; le traitement est garanti **un an**.' },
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
      titre: 'Souris à Vitry-sur-Seine (94400) : les 7 points à connaître',
      points: [
        '**Dès 120 € TTC** pour un appartement à Vitry ; pavillon, commerce, entrepôt et parties communes sur devis gratuit ([tarifs](/tarifs/deratisation)).',
        '**En immeuble**, la souris voyage par les colonnes et les caves : le bailleur ou le syndic doit traiter les parties communes.',
        '**En pavillon**, nous commençons par les soupiraux, le garage, le vide sanitaire et la remise.',
        '**Le gîte reste à portée** : au-delà de 9 mètres, la souris s’aventure peu.',
        '**Une brèche de 6 mm** suffit : nous refermons chaque accès après les captures.',
        '**Pièges, plaques, postes cadenassés** ou piège Ekomille sans raticide.',
        '**Tous les jours de l’année**, avec des techniciens certifiés Certibiocide, un an de garantie et un document écrit.',
      ],
    },
    barometre: 'Dimensions, reproduction, crottes, sorties nocturnes : nos informations sur l’animal reprennent les publications des universités de Californie et du Nebraska ainsi que de Santé publique France, et nos données communales s’appuient sur l’Insee et Wikipédia. Méthodes détaillées : [notre service souris](/services/souris).',
    interventionNote: 'En images, une vraie capture : [plaque engluée et souris dans un logement du 11e arrondissement](/blog/souris-plaque-engluee-paris-11). Pour surveiller ensuite : [où poser un piège à souris](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Immeuble, pavillon ou entrepôt : nos méthodes contre les souris à Vitry-sur-Seine',
      intro: 'Une cave de grand ensemble, un cellier de pavillon et un quai de chargement n’appellent pas les mêmes outils. Notre dératiseur les combine selon le lieu pour mener l’élimination des souris à Vitry.',
      items: [
        { t: 'Les pièges mécaniques ou connectés', x: 'Toujours en duo sur un passage, à trois mètres maximum l’un de l’autre. Les modèles connectés préviennent dès qu’ils se déclenchent : idéal pour un entrepôt ou une cave fermée.' },
        { t: 'Les plaques engluées', x: 'Posées au pied des murs, sur les trajets de la souris, et contrôlées à chaque visite, là où ni enfant ni animal ne peut les atteindre.' },
        { t: 'Les postes d’appâtage cadenassés', x: 'Chargés par un technicien **Certibiocide** d’un biocide professionnel, ils restent verrouillés. L’appât agit en quelques jours : la solution pour les grandes caves et les sous-sols de résidence.' },
        { t: 'Le piège Ekomille', x: 'Le [multicapture Ekomille](/services/deratisation-ecologique) capture sans aucun raticide : pour une crèche, un jardin potager ou une maison avec animaux.' },
        { t: 'Le rebouchage', x: 'Cuivre tressé, fibre d’inox, grillage fin ou mortier : sans lui, une autre souris finit par entrer.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à Vitry-sur-Seine : pourquoi confier le problème à notre équipe',
      items: [
        { t: 'Le prix connu d’avance', x: 'Vous le connaissez avant notre venue : 120 € TTC au moins en appartement, et un devis offert pour un autre type de lieu.' },
        { t: 'Un dératiseur qui cherche', x: 'Nid, trajets, nourriture : le traitement découle de ce que nous trouvons sur place.' },
        { t: 'Des techniciens Certibiocide', x: 'La certification obligatoire pour utiliser des biocides professionnels.' },
        { t: 'Des brèches refermées', x: 'Chaque accès repéré est bouché après les captures, pour éviter le retour.' },
        { t: 'Un écrit qui fait foi', x: 'Accès repérés, zones traitées, dates : de quoi répondre au propriétaire, à la copropriété ou à un contrôle.' },
        { t: 'Une base dans le département', x: 'Saint-Maurice, dans le Val-de-Marne ; une équipe joignable chaque jour, en urgence aussi, et une voiture sans logo sur demande.' },
      ],
    },
    attente: {
      titre: 'Les heures qui précèdent notre venue à Vitry : à faire, à proscrire',
      faire: [
        'Placer farine, pâtes, céréales et croquettes dans des **contenants hermétiques**.',
        'Vider la **poubelle** quotidiennement, couvercle rabattu.',
        'Prendre un cliché net des **crottes**, avec une pièce comme échelle.',
        'Tenir la liste des **lieux** et des **heures** où l’animal se signale.',
        'Libérer l’accès sous l’évier, derrière le réfrigérateur et à la **cave**.',
      ],
      eviter: [
        'Aspirer les crottes ou les **balayer à sec**.',
        'Colmater les trous **avant** notre visite : ils nous guident vers le nid.',
        'Répandre des **granulés** achetés en magasin.',
        'Laisser de la **nourriture** pour animaux en libre-service la nuit.',
        'Compter sur un appareil à **ultrasons**.',
      ],
      note: 'Une souris vient d’apparaître ? Nos premiers conseils : [souris dans la cuisine, que faire](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'À Vitry-sur-Seine, nous chiffrons selon trois critères : le type de lieu (appartement, pavillon, commerce, entrepôt, parties communes), l’étendue des traces et les brèches à boucher. Un appartement démarre à 120 € TTC ; le reste fait l’objet d’un devis gratuit.',
    garantie: {
      titre: 'Des souris de retour à Vitry ? Ce que prévoit notre garantie',
      paras: [
        'Le retour d’une souris signale un accès oublié : brèche derrière un meuble fixe, colonne commune non traitée, cave voisine, garage mitoyen.',
        'Douze mois durant, nous reprenons le traitement des lieux inscrits au devis : constat, recherche de l’accès, nouveau piégeage. Lorsque la source se trouve hors de chez vous, dans l’immeuble ou chez un voisin, notre rapport vous sert à obtenir une action de leur part.',
      ],
    },
    pros: {
      titre: 'Bailleurs, commerces et entreprises de Vitry : un suivi souris adapté',
      intro: 'En entreprise, une seule souris peut gâcher un stock, abîmer un réseau de câbles ou faire échouer une inspection. Nous adaptons la fréquence des visites à l’activité.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Traitement des caves, gaines et locaux communs par bâtiment, avec compte rendu par zone.' },
        { t: 'Restaurants et commerces de bouche', x: 'Postes repérés par numéro, cahier de suivi, visites hors service : de quoi satisfaire au règlement 852/2004.' },
        { t: 'Entrepôts et ateliers', x: 'Postes en périphérie, pièges connectés dans le stockage, relevés réguliers.' },
        { t: 'Crèches, écoles et équipements', x: 'Passages quand les enfants sont partis, multicapture sans produit si vous le souhaitez.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder son logement vitriot sans souris',
      items: [
        { t: 'Les accès', x: 'Deux fois l’an, faites le tour des soubassements, des traversées de tuyaux et des aérations, et bouchez toute fente de 6 mm.' },
        { t: 'La nourriture', x: 'Contenants fermés, gamelles rangées le soir, pas de graines contre la façade.' },
        { t: 'Les déchets', x: 'Ordures en sacs fermés, conteneur couvert, et un mot au gestionnaire si le local à ordures est dégradé.' },
        { t: 'La cave', x: 'Bacs plastiques fermés et surélevés plutôt que cartons posés au sol.' },
        { t: 'La surveillance', x: 'Un piège laissé contre un mur, derrière le réfrigérateur ou à la cave, signale tout retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Vitry-sur-Seine (94400) : un exterminateur 7 jours sur 7',
      paras: [
        'Un tout-petit qui dort près d’un placard visité, une cuisine professionnelle souillée à la veille d’une visite des services sanitaires, une gaine attaquée près du compteur : à Vitry, ces **urgences** sont prises en charge en priorité, soirées et week-ends compris.',
        'Un coup de fil au **07 68 07 72 19** ou un message WhatsApp avec photo, et vous obtenez tarif et horaire. Le technicien vient équipé de quoi piéger, sécuriser et colmater : l’élimination démarre lors de ce premier passage.',
      ],
    },
    mairieNote: 'À Vitry-sur-Seine, la première démarche pour des souris en immeuble vise le bailleur ou le syndic. Rongeurs dans un square, sur un trottoir ou sur une friche qui alimente le problème : la commune, compétente en matière de salubrité, peut être prévenue.',
  },
}
export default fiche
