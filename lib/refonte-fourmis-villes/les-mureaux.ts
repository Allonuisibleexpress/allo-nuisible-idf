// Fourmis aux Mureaux (78130), refonte du 23/12/2026. Fil de la page : dedans ou dehors (la fourmi tolérée au jardin, traitée dès
// qu’elle franchit la limite). La page souris de la ville suit un autre fil (la brèche dans le mur).
// Faits sur la ville : geo.api (78440 : 34 632 habitants, 12,37 km²), Insee RP 2023 (12 371 logements, 4 121 maisons, 8 077 appartements,
// 57,6 % de locataires, 50,9 % des ménages installés depuis 10 ans ou plus, 1 hôtel de 41 chambres) et article Wikipédia du dossier
// derat-blocs (cinq kilomètres de Seine, ru d’Orgeval enterré puis rouvert en 2016, zones inondables, Bècheville, climat, limitrophes).
// Aucune commune limitrophe n’a de page fourmis : Mantes-la-Jolie et Poissy sont citées comme villes de la vallée, pas comme voisines.
// Écartés : toponymie (fil de la page souris), entreprises nommées, quartiers dits en difficulté, chiffres du logement de 2014,
// photos oseraie-puits, oseraie-bassin et oseraie-mur (contenu différent de la légende d’origine), fourmis dans un lieu nommé.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('78440', 'Les Mureaux')
const INSEE_MUR = { label: 'Insee, dossier complet, Les Mureaux (78440) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78440' }
const WIKI_VILLE = wiki('Les Mureaux', 'bords de Seine, ru d’Orgeval et quartier Molière, zones inondables, château de Bècheville, climat, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Sous le rosier, la fourmi travaille pour vous. Sous l’évier, elle travaille contre vous. Entre les deux, il y a un seuil, une baie ou un tuyau, et c’est là que tout se décide. Aux Mureaux, entre parcs, berges de Seine et résidences, nous laissons les colonies du dehors à leur place et nous traitons celles qui ont passé la limite.',
  societe: {
    titre: 'Société de désinsectisation aux Mureaux (78130) : la fourmi du jardin n’est pas celle du salon',
    paras: [
      'Faut-il tuer toutes les fourmis autour d’une maison ? Non, ce serait un travail inutile, et sans fin. Dehors, elles aèrent le sol et recyclent les débris, explique l’université du Kentucky. Notre métier de **société de désinsectisation** commence au moment où elles entrent dans un logement ou creusent une boiserie. Tracer cette limite avec vous est la première chose que nous faisons, avant même d’ouvrir la mallette.',
      'La ville s’y prête bien. Elle longe la Seine sur environ **cinq kilomètres** (Wikipédia) et compte **34 632 habitants**. Sur ses **12 371 logements**, un tiers sont des maisons (**4 121**) et près de deux tiers des appartements (**8 077**), selon l’Insee en 2023. Une maison a une limite au ras du sol, avec une terrasse derrière. Un appartement en a une autre, plus discrète : le balcon, la gaine, le pied de la colonne d’eau.',
      'Nous partons de Saint-Maurice et intervenons chaque jour, soir et week-end inclus, avec des techniciens **Certibiocide**. D’autres insectes traversent aussi la frontière du jardin. Pour des guêpes qui entrent sous une tuile, voyez [nid de guêpes aux Mureaux](/destruction-nid-guepes/les-mureaux). Pour des chenilles en procession sur une pelouse, la page [chenilles processionnaires aux Mureaux](/chenilles-processionnaires/les-mureaux) vous indique comment vous en écarter.',
    ],
  },
  chiffres: [
    { valeur: '4 121 maisons', texte: 'aux Mureaux, soit 33,3 % des logements (Insee, 2023). Pour chacune, la visite commence par l’extérieur : le bord de la terrasse, le bas des portes et l’endroit où les tuyaux entrent.', source: INSEE_MUR },
    { valeur: '50,9 %', texte: 'des ménages muriautins occupent leur logement depuis dix ans ou plus (Insee, 2023). Assez longtemps pour savoir si la file revient chaque année par la même porte, et ce souvenir nous fait gagner du temps.', source: INSEE_MUR },
    { valeur: '3 à 5 mm', texte: 'pour une ouvrière de fourmi noire des jardins, l’espèce qui passe le plus facilement du massif à la cuisine. Un joint de seuil usé lui laisse toute la place nécessaire.', source: WIKI_LASIUS },
    { valeur: 'Mai et juin', texte: 'concentrent l’essaimage de la fourmi charpentière, qui se prolonge parfois jusqu’en août. Des ailées dehors ne réclament rien. Des ailées dans le salon posent la question d’un nid à l’intérieur.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis aux Mureaux : où passe la limite, de la place de la mairie aux berges',
    intro: 'Un parc, un quai, une place pavée, un quartier réaménagé autour de l’eau, un ancien domaine : la limite entre leur monde et le nôtre change de forme d’un lieu à l’autre. Ces cinq secteurs servent de repères. Aucun n’est désigné comme infesté, et nous n’avons pas de chiffre qui permettrait de les classer.',
    zones: [
      {
        nom: 'Le centre, autour de l’hôtel de ville',
        texte: 'La mairie associe un bâtiment moderne et une maison de pierre, face à une place pavée. Là où l’ancien touche le neuf, il y a toujours un raccord à regarder. Pour un logement en rez-de-chaussée, la rue commence au paillasson. Nous regardons la marche, la barre de seuil et l’angle où le pavé rejoint la façade. Une fourmi qui niche sous le trottoir n’a pas besoin d’un jardin pour entrer ; elle a besoin de deux millimètres de jour.',
        photo: photoVille('les-mureaux', 'hotel-de-ville.jpg', 'L’hôtel de ville des Mureaux, bâtiment à lames grises accolé à une maison de pierre, devant une place pavée', 'L’**hôtel de ville** des Mureaux et sa place pavée : en centre-ville, la limite entre dehors et dedans tient à une barre de seuil.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Les_Mureaux_-_Mairie01.jpg'),
      },
      {
        nom: 'La voie verte et les abords de la Seine',
        texte: 'Le long du fleuve, une clôture de bois sépare le chemin de la pelouse. Vous avez peut-être la même au fond du jardin. Ses poteaux touchent la terre, prennent la pluie et vieillissent par le pied. La fourmi charpentière cherche justement du bois humide ou abîmé. Une clôture isolée peut attendre. Si elle rejoint le mur d’un garage ou d’une véranda, nous vérifions ce point de contact et vous conseillons de l’en écarter.',
        photo: photoVille('les-mureaux', 'cloture-berge.jpg', 'Clôture en bois le long d’un trottoir, devant une pelouse et des voiliers bâchés, aux Mureaux', 'Une **clôture de bois** au bord de la voie verte : dans un jardin, on surveille l’endroit où une telle clôture touche la maison.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_verte_Robert_Arnaud_vers_la_base_de_loisirs.jpg'),
      },
      {
        nom: 'Le parc de l’Oseraie',
        texte: 'Pelouse fleurie, grands arbres, massif contre un perron : le parc et sa maison à tourelles montrent la situation idéale pour une fourmi, avec du sol meuble d’un côté et des pierres de l’autre. Dans un parc public, nous n’avons rien à en dire. Chez un particulier qui aurait le même massif appuyé à sa façade, nous proposerions une bande dégagée au pied du mur. L’université de Californie donne ce conseil pour la végétation comme pour le paillage.',
        photo: photoVille('les-mureaux', 'oseraie-maison.jpg', 'La maison de brique et de meulière du parc de l’Oseraie aux Mureaux, avec ses tourelles et ses lucarnes', 'La maison du **parc de l’Oseraie** : chez vous, gardez un peu d’air entre les massifs et le mur.', 'PHILDIC', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Parc_de_l%27Oseraie_1.JPG'),
      },
      {
        nom: 'Le quartier Molière et son ruisseau',
        texte: 'Le **ru d’Orgeval** avait disparu sous terre pendant l’urbanisation des années 1950 et 1960. Depuis **2016**, il coule de nouveau à l’air libre au cœur du quartier (Wikipédia). Les immeubles voisins vivent donc près de l’herbe et de l’eau. En étage, la question reste la même : la file vient-elle du balcon ou de la gaine ? Nous suivons quelques ouvrières jusqu’à leur sortie de scène, ce qui évite de traiter la mauvaise pièce.',
        photo: photoVille('les-mureaux', 'parc-moliere.jpg', 'Le ru d’Orgeval à ciel ouvert dans le parc Molière des Mureaux, bordé de salicaires et de plantes aquatiques', 'Le **ru d’Orgeval** rouvert au parc Molière : au bord de l’eau, les fourmis ont leur rôle ; dans une cuisine, non.', 'Mureaux', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Les_Mureaux_-_Parc_Moli%C3%A8re.jpg'),
      },
      {
        nom: 'Bècheville et les maisons avec pelouse',
        texte: 'Le château actuel de **Bècheville** a été construit entre 1850 et 1860 (Wikipédia). Son herbe tondue fait envie à tout propriétaire de pavillon. Dans un jardin, une pelouse peut se couvrir par endroits de petits dômes de terre, notamment au bord des dalles. Inutile de les noyer sous un insecticide : ils ne gênent que le coup d’œil. Nous relevons plutôt la distance entre ces dômes et la porte-fenêtre, puis nous cherchons si une file fait le trajet.',
        photo: photoVille('les-mureaux', 'becheville.jpg', 'Le château de Bècheville aux Mureaux, façade de brique et de pierre derrière une vaste pelouse', 'La pelouse du **château de Bècheville** : dans l’herbe, une fourmilière se regarde ; contre une porte-fenêtre, elle se surveille.', 'PHILDIC', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Becheville_-_1_(Les_Mureaux).JPG'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis du dehors, fourmi du dedans : les quatre espèces à reconnaître aux Mureaux',
    intro: 'Trois de ces espèces arrivent en général de l’extérieur et profitent d’une ouverture. La pharaon fait l’inverse : elle vit entre nos murs chauffés. Savoir dans quel camp se trouve la vôtre change le lieu du traitement, et parfois sa durée.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'La frontalière par excellence. Son ouvrière brun noir de **3 à 5 mm** loge sous une dalle, dans un talus ou un muret, et vient se ravitailler chez vous. Sa colonie rassemble **5 000 à 15 000 individus** selon la saison. Elle ne vit pas dans votre cuisine : elle y fait des courses. Le traitement vise donc le point de passage, avec un appât que la file rapporte dehors, jusqu’à la reine.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : aux Mureaux, elle dort sous la terrasse et passe le seuil pour manger.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'C’est elle, l’habitante du dedans. Jaune pâle, longue de **1,5 à 2,5 mm**, elle vit toute l’année dans les bâtiments chauffés, immeubles, hôpitaux ou résidences. Inutile d’inspecter la pelouse : son nid se cache dans une cloison, une gaine, près d’un tuyau tiède. Nous n’utilisons pas d’aérosol contre elle, seulement un appât adapté. Les occupants des étages voisins sont interrogés, car sa limite à elle n’est pas votre porte palière.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans une résidence chauffée des Mureaux, elle passe l’année entre nos murs.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Grande et sombre, **7 à 15 mm** pour l’ouvrière, environ **19 mm** pour la reine, elle passe du dehors au dedans par le bois. Un poteau, une souche, puis un bas de porte ou un encadrement qui a pris l’eau. La sciure au pied d’une boiserie est l’indice à photographier. Dans ce cas, nous traitons les galeries, puis nous cherchons d’où vient l’humidité, sans quoi l’invitation reste valable.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : si elle entre dans une maison des Mureaux, cherchez le bois mouillé qui l’intéresse.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Pelouse, dalles, pavés : tout son domaine est dehors. Brun foncé, petite, elle travaille près du sol et dépose un peu de terre fine entre deux joints. Tant qu’elle reste là, elle ne justifie pas de devis. Si quelques-unes se montrent derrière une baie vitrée de plain-pied, l’entrée est toute proche : nous la repérons, posons l’appât à cet endroit, puis le joint est repris.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : une voisine de terrasse, que l’on arrête à la baie vitrée et pas avant.' },
      },
    ],
  },
  local: {
    titre: 'Pluie, crue, balcon, rez-de-jardin : ce qui rapproche les fourmis des logements muriautins',
    paras: [
      '**L’eau qui monte.** Les quartiers riverains de la Seine et ceux qui bordent la RD 43 sont classés en zone inondable (Wikipédia). Un sol gorgé d’eau, une cave humide, une plinthe qui sèche mal : après un tel épisode, ce sont vos bois que nous examinons. La charpentière ne vient pas avec la crue, mais un bois resté mouillé peut l’intéresser plus tard. Aérez, séchez, et remplacez ce qui s’effrite.',
      '**Le balcon, ce morceau de dehors.** La ville compte **8 077 appartements** (Insee, 2023), où l’extérieur se limite en général à un balcon, quand il y en a un. Une jardinière, un sac de terreau ou un tapis d’herbe synthétique y retiennent l’humidité. Soulevez-les au printemps. Si une file en sort, le problème se règle dehors, sans toucher à la cuisine, et la visite en est simplifiée.',
      '**La saison froide.** Les Mureaux connaissent un hiver froid et un printemps peu arrosé, selon la typologie de Météo-France citée par Wikipédia. Quand le jardin est au repos, une fourmi qui circule encore à l’intérieur dit quelque chose d’important : elle n’a peut-être plus besoin du dehors. Photographiez-la avec soin. C’est en janvier que l’hypothèse de la pharaon devient la plus parlante.',
      '**Le jardin d’à côté.** Une limite de propriété n’est pas une limite de colonie. Le nid peut se trouver sous l’allée du voisin et la file aboutir chez vous. Inutile de vous fâcher : l’appât se pose de votre côté et les ouvrières l’emportent du leur. Vous préférez comprendre avant d’agir ? Notre article sur [le mode de vie des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) raconte ce qui se passe sous la dalle.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis aux Mureaux (78130) : du dehors au dedans, puis retour',
    etapes: [
      { t: 'De quel côté sont-elles ?', x: 'Au téléphone (**07 68 07 72 19**) ou par WhatsApp, nous vous posons cette question en premier. Deux photos suffisent : la fourmi, et l’endroit où elle apparaît. Si tout se passe dehors, nous vous dirons qu’aucun traitement n’est utile. Sinon, vous recevez un prix : **dès 120 € TTC** en appartement, devis gratuit pour une maison ou un local, avec les explications de la page [prix fourmis](/tarifs/fourmis).' },
      { t: 'Le tour extérieur', x: 'Le technicien fait le tour des ouvertures, du garage, de la terrasse ou du balcon. Il cherche les dômes de terre, les bois qui touchent le sol, les branches contre le mur. En immeuble, il regarde le palier et la gaine, qui jouent le rôle du jardin.' },
      { t: 'Le point de passage', x: 'À l’intérieur, il suit la file jusqu’à l’endroit exact où elle disparaît. Le **gel appât professionnel**, choisi pour l’espèce, est déposé de ce côté-ci. Les ouvrières font le reste du chemin et nourrissent la reine, d’où l’élimination de la colonie. Un nid à découvert, dans la terre ou une boiserie, reçoit un traitement ciblé.' },
      { t: 'La limite refermée', x: 'En général, la file maigrit sous **48 h**, tandis que la colonie entière peut demander plusieurs semaines. Nous contrôlons, avec un second passage si besoin. Quand plus rien ne circule, le joint ou le tour de tuyau est calfeutré. Vous gardez l’attestation, et les zones traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis aux Mureaux (78130) : cinq situations types de part et d’autre du seuil',
    cas: [
      { t: 'Dehors seulement : rien à faire', x: 'Des petits tas de terre apparaissent entre les dalles d’une allée. Aucune fourmi dans la maison, aucun bois touché. Nous conseillons de balayer, de regarnir les joints au sable si l’aspect vous gêne et de surveiller la porte la plus proche. Un traitement n’apporterait rien de plus.' },
      { t: 'Une patte dehors, une patte dedans', x: 'Une file entre sous la baie coulissante, prend une croquette et repart vers la terrasse. Le rail est plein de terre et de miettes. L’appât se place près du rail, à l’abri, la gamelle recule d’un mètre. Le nettoyage du rail attend la fin du passage.' },
      { t: 'Dedans, sans aucun dehors', x: 'Troisième étage, fenêtres fermées, mois de décembre, et des points jaunes autour du chauffe-eau. Chercher un nid sur la pelouse n’aurait aucun sens. Nous traitons l’hypothèse d’une fourmi pharaon, avec un appât près des points d’eau, et proposons au gestionnaire d’interroger les logements reliés à la même gaine.' },
      { t: 'La terrasse en bois qui touche le mur', x: 'De grandes fourmis sortent entre deux lames, juste sous la porte du séjour. Une planche s’enfonce sous le doigt. Les galeries sont traitées, la planche est remplacée, et l’on ménage un vide entre la structure et la façade. La limite entre la terrasse et la maison existe de nouveau.' },
      { t: 'Le local à vélos d’une résidence', x: 'Des fourmis longent la porte du local, qui donne sur un massif paillé. Personne n’en voit dans les logements. Nous informons le syndic, déplaçons la question vers le bas de porte et le paillage, et ne posons un appât que si la file progresse vers la cage d’escalier.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis aux Mureaux : dedans, dehors, parties communes, à chacun sa facture',
    paras: [
      '**Dans le logement loué.** Aux Mureaux, **57,6 %** des ménages sont locataires (Insee, 2023). La loi du 6 juillet 1989, à son article 6, impose au bailleur un logement décent, et l’absence de nuisibles et de parasites fait partie des critères présentés par service-public.fr. Signalez la file par écrit, avec des images. Si l’insecte vient d’un défaut du bâtiment, le propriétaire est votre premier interlocuteur. L’entretien quotidien, lui, reste le vôtre.',
      '**Sur le palier et dans les gaines.** Dès qu’une colonie circule entre plusieurs appartements, une décision individuelle perd son sens. Le **syndic** ou le bailleur peut commander un traitement d’ensemble. La désinsectisation des parties communes compte parmi les charges récupérables, dans les conditions décrites par service-public.fr. Notre attestation indique les locaux visités, pour que chacun sache ce qui a été fait.',
      '**Dans le jardin.** Le propriétaire d’une maison décide et paie. Un jardin loué se partage selon le bail et la nature du travail à faire. Un dôme de terre au milieu du gazon ne vaut pas une dispute ; un appui de fenêtre rongé mérite un courrier. En cas de doute, l’ADIL vous renseignera, et notre article [locataire, bailleur ou syndic : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) fait le tour du sujet.',
    ],
  },
  faq: [
    { q: 'Faut-il détruire une fourmilière qui se trouve au milieu de la pelouse ?', a: 'Non, sauf gêne réelle pour les occupants. Au milieu du gazon, elle travaille la terre et ne menace pas la maison. Passez la tondeuse un peu plus haut et observez. Notre avis change si une file se dirige vers une porte, ou si le nid se trouve sous le portique des enfants.' },
    { q: 'À quelle distance de la maison un nid devient-il préoccupant ?', a: 'Aucune distance précise ne fait foi, c’est le trajet qui compte. Un nid collé au mur peut n’envoyer personne chez vous, et un nid au fond du jardin alimenter une file jusqu’à l’évier. Regardez le bas des portes en fin de journée : si rien n’entre, laissez faire.' },
    { q: 'Quel budget prévoir pour des fourmis dans un appartement aux Mureaux ?', a: 'Comptez à partir de **120 € TTC**. Le montant vous est donné avant le rendez-vous, sur la base de vos photos. Maison avec terrasse, commerce, hôtel ou bateau-logement : nous établissons un devis gratuit. Les critères sont expliqués sur la page [tarifs du traitement anti-fourmis](/tarifs/fourmis).' },
    { q: 'J’habite près de la Seine : les fourmis entrent-elles quand le fleuve monte ?', a: 'Nous ne pouvons pas vous l’affirmer, car rien de solide ne le démontre pour une maison donnée. En revanche, un bois qui a pris l’eau intéresse la fourmi charpentière. Après une montée des eaux, contrôlez les plinthes, les bas de porte et l’escalier de la cave, puis laissez-les sécher complètement.' },
    { q: 'La réouverture du ru d’Orgeval change-t-elle quelque chose pour les immeubles proches ?', a: 'Rien ne permet de le dire, et un ruisseau n’est pas une fourmilière. Ce qui compte pour votre logement se trouve à quelques mètres : la jardinière, la porte-fenêtre, la gaine. Une fourmi trouvée au troisième étage a peu de chances d’avoir été attirée par le cours d’eau.' },
    { q: 'Je vis en rez-de-jardin dans une résidence : le jardin privatif est-il traité ?', a: 'Seulement si le nid qui vous gêne s’y trouve et reste accessible. Nous commençons par la porte-fenêtre, car c’est elle qui vous protège. Dites-nous qui entretient la pelouse, vous ou la copropriété : un traitement sur une partie commune demande l’accord du syndic.' },
    { q: 'Mon balcon est au sixième étage : comment des fourmis y sont-elles arrivées ?', a: 'Elles ont pu voyager dans un pot, un sac de terreau ou monter par la façade. Soulevez les bacs et regardez la terre près des trous d’écoulement. Si la file part de là, isolez le pot et envoyez-nous une photo. Rempoter dans la cuisine ferait entrer le problème.' },
    { q: 'Une fourmilière sous les pavés de mon allée peut-elle les faire bouger ?', a: 'Elle déplace du sable et de la terre fine, ce qui peut creuser un joint. Un pavé qui s’enfonce a en général d’autres causes, comme l’eau ou un lit de pose usé. Regarnissez le joint et surveillez. Si la file rejoint l’entrée, le traitement se fera au seuil.' },
    { q: 'Je suis propriétaire à Bècheville et j’ai un abri de jardin : que contrôler ?', a: 'Le plancher et le bas des parois, là où le bois touche la terre. Piquez avec un tournevis fin, cherchez de la sciure, vérifiez que la gouttière ne coule pas dessus. Un abri sain se conserve en le posant sur des plots. Un abri attaqué et appuyé contre la maison appelle un diagnostic.' },
    { q: 'Traitez-vous une péniche habitée amarrée aux Mureaux ?', a: 'Oui, sur devis, à condition qu’elle serve de logement. Sur un bateau, le dehors commence au bastingage : nous regardons les pots du pont, les amarres et la passerelle. Les appâts sont placés en boîtes, pour que rien ne tombe à l’eau. Précisez le lieu d’amarrage et l’accès.' },
    { q: 'Pourquoi poser l’appât à l’intérieur si le nid se trouve dehors ?', a: 'Parce que les ouvrières passent à cet endroit à coup sûr. Dehors, la pluie, le soleil et les autres insectes compliquent les choses. À l’intérieur, les gouttes restent propres et la file les trouve. Quand le nid est visible et accessible, nous combinons les deux.' },
    { q: 'Et si le nid est chez mon voisin, a-t-il son mot à dire ?', a: 'Pour l’appât posé chez vous, non : nous ne franchissons pas la clôture. Prévenir votre voisin reste une bonne idée, car il voit peut-être la même file de son côté. Si un nid doit être traité directement sur son terrain, il nous faut son accord.' },
    { q: 'Comment empêcher mon chien d’approcher du gel sur la terrasse ?', a: 'Nous ne laissons pas de gouttes à l’air libre à sa portée. Elles vont sous un rebord, dans une fente ou dans une boîte fixée. Montrez-nous ses habitudes : le coin où il dort, celui où il creuse. Nous choisirons un autre emplacement en conséquence.' },
    { q: 'La bombe a vidé la terrasse de ses fourmis, pourquoi en ai-je maintenant dans l’entrée ?', a: 'La colonie est toujours là et cherche un autre passage. L’université de Californie rappelle que les pulvérisations touchent les ouvrières visibles, pas le nid. Arrêtez l’aérosol, laissez passer quelques jours si possible, puis montrez-nous la nouvelle file. C’est sur elle que nous poserons l’appât.' },
    { q: 'Dans combien de temps ma cuisine sera-t-elle tranquille ?', a: 'La circulation baisse en général sous 48 heures. L’université de Californie parle d’une nette diminution en 5 à 10 jours avec un appât, et de plusieurs semaines pour la colonie entière. Entre les deux, quelques retardataires passeront encore le seuil : laissez-les emporter leur part.' },
    { q: 'Des fourmis ailées couvrent ma terrasse un soir d’été : dois-je vous appeler ?', a: 'Non, si elles restent dehors. C’est le moment où de jeunes reines et des mâles quittent leur nid. Fermez les fenêtres une heure ou deux et balayez le lendemain. Le même spectacle au plafond du salon mérite au contraire un appel. Voyez aussi notre article [fourmis volantes](/blog/fourmis-volantes-maison).' },
    { q: 'L’hôtel ou le commerce que je gère donne sur un massif : que me conseillez-vous ?', a: 'De traiter la porte avant le massif. Nous examinons le seuil de livraison, la terrasse et le local à déchets, hors présence du public. Un paillis épais contre la vitrine peut être reculé par votre jardinier. L’attestation remise vous sert lors d’un contrôle d’hygiène.' },
    { q: 'Peut-on obtenir une visite d’urgence le week-end aux Mureaux ?', a: 'Oui, nos équipes sont joignables et se déplacent aussi le samedi et le dimanche. Une file qui atteint un lit, une table à langer ou un étal compte comme une urgence. Appelez le **07 68 07 72 19** en précisant de quel côté du seuil se trouvent les insectes, et nous chercherons un créneau.' },
    { q: 'Quelles villes proches des Mureaux couvrez-vous ?', a: 'Flins-sur-Seine, Bouafle, Ecquevilly, Chapet et Verneuil-sur-Seine, qui touchent la commune, ainsi que Meulan-en-Yvelines, de l’autre côté du pont. Plus loin dans la vallée, consultez [fourmis à Mantes-la-Jolie](/fourmis/mantes-la-jolie) ou [fourmis à Poissy](/fourmis/poissy). La méthode commune est décrite sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'La garantie d’un an couvre-t-elle aussi mon jardin ?', a: 'Elle couvre les zones traitées, telles qu’elles figurent sur votre attestation. Si nous avons traité la baie et la cuisine, c’est là qu’elle s’applique. Voir de nouvelles fourmis sous les rosiers reste normal. Les voir repasser la baie ne l’est pas : appelez-nous et nous viendrons contrôler.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_MUR, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis aux Mureaux (78130) : à gauche le jardin, à droite la maison',
      points: [
        '**Dans l’herbe** : on observe, on ne traite pas.',
        '**Au bord de la terrasse** : on cherche si une file part vers une porte.',
        '**Sur le seuil** : on photographie, on ne bouche rien avant la visite.',
        '**Dans la cuisine** : appât adapté, aliments rangés, aucune bombe.',
        '**Dans le bois** : on traite la galerie et on supprime l’humidité.',
        '**Côté budget** : dès 120 € TTC pour un appartement, devis gratuit pour une maison ou un local ([prix](/tarifs/fourmis)).',
        '**Côté garantie** : un an sur les zones traitées, au 07 68 07 72 19 si la file revient.',
      ],
    },
    barometre: 'Les nombres de cette page mesurent des logements, des insectes ou des durées, et chacun renvoie à la liste des sources plus bas : Insee, universités de Californie et du Kentucky, encyclopédie en ligne. Aucun ne prétend compter les fourmis des Mureaux, ni dehors ni dedans.',
    interventionNote: 'Pas certain que ce soit une fourmi ? Un insecte seul se confond facilement, une file rarement. Comparez avec les photos de la page [reconnaître les fourmis](/fourmis), ou passez par l’outil [identifier un nuisible](/identifier-nuisible) si le doute demeure.',
    methodes: {
      titre: 'Traitement anti-fourmis aux Mureaux : un outil pour chaque côté de la porte',
      intro: 'Le même produit partout serait une erreur. Ce qui convient à une gaine d’immeuble n’a pas de sens dans un massif, et l’inverse est tout aussi vrai. Voici comment nous répartissons les moyens.',
      items: [
        { t: 'Côté maison : le gel', x: 'Quelques gouttes d’appât près du passage, jamais une ligne continue. Elles sont placées dans des recoins secs, choisies pour l’espèce et laissées en place le temps nécessaire.' },
        { t: 'Sur la limite : l’observation', x: 'L’université du Kentucky recommande de suivre les ouvrières jusqu’à leur entrée. Dix minutes à genoux près d’une baie valent mieux qu’un litre de produit.' },
        { t: 'Côté jardin : la retenue', x: 'Nous ne pulvérisons ni la pelouse ni les massifs. Un nid accessible qui alimente la file peut être traité sur place, précisément, et lui seul.' },
        { t: 'Dans le bois : la galerie', x: 'Une boiserie creusée se traite de l’intérieur de la cavité. La pièce est ensuite remplacée si elle a perdu sa solidité.' },
        { t: 'Partout ailleurs : rien', x: 'Pas de fumigène dans une pièce vide. L’université du Kentucky constate que ces diffuseurs manquent les insectes cachés, et une reine au fond de son nid en fait partie.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation qui sait s’arrêter à la porte',
      items: [
        { t: 'Le droit de ne rien faire', x: 'Quand vos fourmis restent au jardin, nous vous le disons au téléphone et la conversation s’arrête là.' },
        { t: 'Un diagnostic des deux côtés', x: 'Le technicien ne se contente pas de la cuisine. Il regarde ce qui se trouve derrière le mur.' },
        { t: 'Un traitement mesuré', x: 'La quantité posée correspond à la file observée, pas à la surface du logement.' },
        { t: 'Des emplacements expliqués', x: 'Vous savez où se trouvent les gouttes, et ce qu’il ne faut pas laver.' },
        { t: 'Un devis lisible', x: 'Gratuit, écrit, reçu avant le déplacement, avec la part extérieure indiquée s’il y en a une.' },
        { t: 'Une attestation utile', x: 'Propriétaire, syndic ou inspecteur : chacun y trouve la date, le lieu et la nature du traitement.' },
      ],
    },
    attente: {
      titre: 'Avant la visite aux Mureaux : ce que l’on fait dedans, ce que l’on évite dehors',
      faire: [
        'Reculer les **pots de fleurs** posés contre la porte.',
        'Fermer les **aliments** et relever la gamelle après le repas.',
        'Observer la **baie** ou le balcon en fin d’après-midi.',
        'Marquer d’un **morceau d’adhésif** l’endroit où la file disparaît.',
        'Prévenir le **gardien** si le palier est concerné.',
      ],
      eviter: [
        'Verser de l’**eau bouillante** sur la terrasse, au risque de vous brûler.',
        'Traiter la **pelouse** entière par précaution.',
        'Poncer une **boiserie** suspecte avant notre passage.',
        'Rentrer les **jardinières** dans la cuisine.',
        'Passer le **nettoyeur haute pression** sur le seuil la veille.',
      ],
      note: 'La file a déjà pris possession du plan de travail ? Les conseils de l’article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) vous aideront à manger tranquille en attendant.',
    },
    tarifsIntro: 'Aux Mureaux, un appartement se traite à partir de 120 € TTC. Pour une maison, le devis distingue ce qui se passe à l’intérieur et ce qui se passe autour : baie, terrasse, abri accolé, bois touché. Envoyez une photo prise de la cuisine vers le jardin, puis une autre du jardin vers la cuisine.',
    garantie: {
      titre: 'Fourmis aux Mureaux : la garantie d’un an s’arrête où le traitement s’arrête',
      paras: [
        'Nous garantissons les zones traitées pendant un an. Cette phrase a l’avantage d’être claire : l’attestation cite la baie du séjour, la cuisine, la salle d’eau, et c’est là que nous revenons contrôler si la file réapparaît. Un complément est réalisé si besoin.',
        'Nous ne garantissons pas un jardin sans fourmis, et nous serions malhonnêtes de le faire. Elles y vivent, c’est leur place. Ce que nous voulons obtenir, c’est une limite qui tienne. Si vous modifiez une terrasse ou percez un mur dans l’année, dites-le-nous lors du contrôle : un nouveau trou crée un nouveau passage.',
      ],
    },
    pros: {
      titre: 'Restaurants, hôtel, foyers et entreprises des Mureaux : tenir la limite pendant les horaires d’ouverture',
      intro: 'Une porte de commerce s’ouvre cent fois par jour. Elle ne peut pas être une frontière étanche, alors nous travaillons sur ce qui se trouve juste derrière. Les passages ont lieu en dehors des heures d’accueil, avec un véhicule banalisé sur demande.',
      items: [
        { t: 'Restaurants avec terrasse', x: 'Pieds de table, desserte, seuil de la salle : une miette tombée dehors peut attirer une file jusqu’au bar. Appâts protégés à l’intérieur, et une attestation de traitement à montrer lors d’un contrôle (règlement (CE) 852/2004).' },
        { t: 'Hôtel', x: 'La ville compte un hôtel de 41 chambres (Insee, 2023). Pour ce type d’établissement, nous partons de la chambre signalée, puis de celles qui partagent sa gaine, sans alerter les étages.' },
        { t: 'Ateliers et entrepôts', x: 'Un quai de chargement mélange le dehors et le dedans toute la journée. Nous contrôlons les palettes humides, la salle de pause et le bas des portes sectionnelles.' },
        { t: 'Bailleurs, foyers et Ehpad', x: 'Espaces verts entretenus d’un côté, chambres chauffées de l’autre : l’espèce indique lequel est concerné. Notre exterminateur précise à l’équipe quels locaux ont été traités et ce qu’il ne faut pas nettoyer.' },
      ],
    },
    prevention: {
      titre: 'Chacun chez soi : cinq gestes pour garder les fourmis dehors aux Mureaux',
      items: [
        { t: 'Une bande sèche contre la façade', x: 'Trente centimètres sans paillage ni feuillage suffisent à rendre un trajet visible. Vous verrez la file avant qu’elle n’atteigne la porte.' },
        { t: 'Un rail de baie propre', x: 'Aspirez la terre et les miettes une fois par mois. Vérifiez que les joints brosse touchent bien le bas du vantail.' },
        { t: 'Des repas dehors qui restent dehors', x: 'Secouez la nappe loin de la porte et rentrez les assiettes sans attendre le café.' },
        { t: 'Du bois qui ne touche rien', x: 'Bûches, lames et poteaux se tiennent à distance du mur et du sol. L’air qui circule les garde secs.' },
        { t: 'Des trous rebouchés', x: 'Climatisation, fibre, arrosage : chaque percement mérite un tour de mastic, dedans comme dehors.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis aux Mureaux (78130) : quand la limite a cédé',
      paras: [
        'Un nid sous la haie n’est pas une **urgence**. Une chambre de bébé traversée par une file, des ailées qui sortent d’une cloison, une cuisine de restaurant touchée avant le service en sont une. Entre ces deux extrêmes, décrivez-nous la situation : nous vous dirons si elle peut attendre la semaine suivante.',
        'Téléphonez au **07 68 07 72 19**, tous les jours, ou écrivez sur WhatsApp. L’**exterminateur** vient de Saint-Maurice avec les appâts correspondant aux espèces possibles. D’ici là, éloignez le lit ou le berceau du mur, protégez la nourriture et laissez la file continuer sa route.',
      ],
    },
    mairieNote: 'Les parcs, les berges aménagées et les trottoirs des Mureaux sont gérés par les collectivités, pas par les riverains. Une fourmilière dans un massif public ne demande en principe aucun signalement. Pour un immeuble, écrivez au bailleur ou au syndic ; pour une maison, la décision appartient au propriétaire.',
  },
}

export default fiche
