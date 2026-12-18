// Puces à Fresnes : page refondue sur le modèle de Créteil (18/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/fresnes.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94034', 'Fresnes')
const WIKI = wiki('Fresnes', 'Bièvre et ru de Rungis, quartiers et grands ensembles, A6 et A86, logement, écoquartier, village ancien')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Appartement d’un grand ensemble des quartiers Nord, pavillon d’un lotissement des années 1930, logement neuf de l’écoquartier de la Cerisaie, résidence bâtie sur les anciennes prairies de la Bièvre : à Fresnes, dix-neuf puces sur vingt vivent loin de l’animal. Nous identifions leur porte d’entrée, puis nous traitons sols, textiles et couchages.',
  societe: {
    titre: 'Société de désinsectisation à Fresnes (94260) : une ville d’immeubles où les puces s’installent dans les sols',
    paras: [
      'Dans un foyer infesté, dix-neuf puces sur vingt ne se trouvent pas sur le chien ou le chat. Les données compilées sur la puce du chat placent **95 %** de la population dans l’habitat, à l’état d’œuf, de larve ou de cocon, et **5 %** seulement sur l’animal. Une pipette ou un collier ne règle donc qu’une petite part du problème. À Fresnes, notre **société de désinsectisation** s’attaque au reste : jointures du parquet, moquettes, canapés, paniers.',
      'Avec **29 528 habitants** pour **3,55 km²** (Insee), la commune atteint **8 314 habitants au km²**. D’après Wikipédia, **85,4 %** des logements étaient des appartements en 2019, contre **13,2 %** de maisons, et l’encyclopédie énumère dix-huit grands ensembles, du **Clos La Garenne** aux **Corsaires**. L’**A6** et l’**A86** découpent le territoire : secteur résidentiel à l’ouest, lui-même coupé en nord et sud par l’A86, écoquartier et parcs d’activités de la **Cerisaie**, puis **plaine de Montjean** de l’autre côté des autoroutes.',
      'Nos techniciens **Certibiocide** arrivent de **Saint-Maurice**, du lundi au dimanche, soirées comprises. Quand des rongeurs se trouvent à l’origine des puces, nous enchaînons avec une [dératisation à Fresnes](/deratisation/fresnes) ou un traitement contre les [souris à Fresnes](/souris/fresnes) ; nous luttons aussi contre les [punaises de lit à Fresnes](/punaises-de-lit/fresnes), dont les boutons induisent parfois en erreur.',
    ],
  },
  chiffres: [
    { valeur: '8 314 hab/km²', texte: 'à Fresnes, où 29 528 habitants se partagent 3,55 km² : des immeubles serrés, des animaux qui vivent toute l’année sur des sols chauffés, et des caves partagées entre voisins.', source: GEO },
    { valeur: '85,4 %', texte: 'des logements fresnois étaient des appartements en 2019 (Wikipédia) : caves, paliers et locaux communs entrent dans l’enquête autant que la pièce où l’on se fait piquer.', source: WIKI },
    { valeur: '35 %', texte: 'd’une population de puces se compose de larves, à côté de 50 % d’œufs, 10 % de cocons et 5 % d’adultes : les insectes qui sautent ne forment que la partie visible.', source: WIKI_FLEA },
    { valeur: '12 à 174 jours', texte: 'pour boucler le cycle de l’œuf à l’adulte, selon la chaleur et l’humidité : dans un appartement chauffé, le développement se poursuit pendant l’hiver.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Fresnes : du centre-ville aux quartiers Sud, cinq secteurs passés au crible',
    intro: 'Wikipédia décrit une commune fragmentée par ses autoroutes : à l’ouest, les **quartiers Nord** et les **quartiers Sud** de part et d’autre de l’A86, le **centre-ville** et les **quartiers Ouest** ; à l’est, la **Cerisaie** et la **plaine de Montjean**. Grands ensembles, pavillons, logements neufs, maisons du vieux village : chaque type de bâti a ses cachettes et ses sources de puces.',
    zones: [
      {
        nom: 'Le centre-ville : Clos La Garenne, Val de Bièvre et Maurice-Ténine',
        texte: 'Trois grands ensembles sont rattachés au centre-ville par Wikipédia : le **Clos La Garenne**, le **Val de Bièvre**, surnommé « Les 32 », et **Maurice-Ténine**. Avec **6,3 %** de logements vacants en 2019, des appartements restent inoccupés entre deux baux ; quand l’occupant sortant vivait avec un chat, des cocons peuvent rester sous les plinthes ou dans la moquette, et l’université du Kentucky observe que leurs adultes attendent alors l’arrivée des nouveaux habitants. Dans ces immeubles, nous questionnons d’abord sur la date d’entrée dans les lieux, puis nous inspectons chambre, séjour et entrée avant tout traitement.',
        photo: photoVille('fresnes', 'kiosque-parc-municipal.jpg', 'Kiosque octogonal à toit de bardeaux sur poteaux de bois dans le parc municipal de Fresnes', 'Le **kiosque du parc municipal** : les puces qu’un chien rapporte de promenade poursuivent leur cycle dans l’appartement, au pied du canapé et dans son panier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kiosque_Parc_Municipal_-_Fresnes_(FR94)_-_2022-05-29_-_1.jpg'),
      },
      {
        nom: 'Les quartiers Nord, de la Fosse aux Loups aux Corsaires',
        texte: 'Au nord de l’A86, Wikipédia range la **Fosse aux Loups**, la **Lutèce**, la **Vallée aux Renards**, **Charcot-Zola**, les **Groux**, **Bergonié-Frères Lumière** et les **Corsaires** ; une partie du secteur est en outre isolée par le **domaine pénitentiaire**, construit de 1895 à 1900. La **place Charcot**, piétonne et entourée de commerces, y a été inaugurée en 2018. Dans les résidences de ce secteur, des piqûres au rez-de-chaussée sans animal au foyer font regarder vers le sous-sol : le NPIC compte les **rongeurs** et les chats errants parmi les porteurs de puces, et une cave où passent des souris peut suffire.',
        photo: photoVille('fresnes', 'allee-parc-des-sports.jpg', 'Allée bordée de grands peupliers au parc des sports de Fresnes', 'Une **allée de peupliers au parc des sports** : à l’ombre humide des grands arbres, les jeunes puces tiennent mieux qu’en plein soleil.', 'Like tears in rain', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_des_sports_(5),_Fresnes.jpg'),
      },
      {
        nom: 'L’ouest : la Peupleraie, le Moulin de Berny et les anciennes prairies de la Bièvre',
        texte: 'Venue d’Antony, la **Bièvre** se divisait à Fresnes en deux bras. Le bras mort serpentait dans des prairies où ont été bâtis, dans les années 1960 et 1970, les immeubles de **La Peupleraie** et du **Domaine du Moulin de Berny** ; le **ru de Rungis** y rejoignait la rivière, près de l’actuel carrefour de la rue Yvon et du boulevard Pasteur. Les **Anémones** complètent les quartiers Ouest. Aux abords des berges, l’ombre et l’humidité conviennent aux jeunes puces (NPIC), alors que les pelouses ensoleillées les dessèchent : un chien qui fouille les fourrés humides en rapporte plus aisément qu’en traversant une prairie dégagée.',
        photo: photoVille('fresnes', 'ru-de-rungis-aulnes.jpg', 'Le ru de Rungis serpente entre des berges de terre et des touffes de joncs au parc des Aulnes à Fresnes', 'Le **ru de Rungis** au parc des Aulnes : herbes hautes et terre humide à l’ombre composent le décor où les jeunes puces résistent le mieux au dehors.', 'Like tears in rain', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_des_Aulnes_(9).jpg'),
      },
      {
        nom: 'Le sud et l’est : Thibaudes, Tourvoies, Gémeaux et l’écoquartier de la Cerisaie',
        texte: 'Au sud de l’A86, Wikipédia cite les **Thibaudes**, la **Sablonière**, dite « La Poterne », la **Cerisaie**, les **Gémeaux** et les **Tourvoies**. Près du centre commercial de la Cerisaie, un **écoquartier** est habité depuis fin 2014 ; son **Îlot K**, immeuble allongé et arrondi qui longe l’A6, sert de mur antibruit au reste du quartier. Plus à l’est, au-delà des autoroutes, s’étendent la **plaine agricole de Montjean** et le **parc d’activités Médicis**. Dans un logement neuf, personne n’a laissé de cocons ; les puces y entrent avec un animal, un meuble d’occasion ou un rongeur venu des terres voisines.',
        photo: photoVille('fresnes', 'promenade-de-l-aqueduc.jpg', 'Chemin de terre entre de jeunes arbres et des piquets de bois sur la promenade de l’Aqueduc à Fresnes', 'La **promenade de l’Aqueduc** : un chien qui fouille les herbes en lisière du chemin peut rentrer à la maison avec quelques puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Aqueduc_-_Fresnes_(FR94)_-_2022-05-29_-_1.jpg'),
      },
      {
        nom: 'Le vieux Fresnes : Saint-Éloi, fermes et lotissements pavillonnaires',
        texte: 'Avant de devenir une commune de banlieue, Fresnes était un village rural : au début du XXe siècle, Wikipédia y décompte **125 maisons**, une vingtaine d’ateliers et **neuf exploitations agricoles** sur 341 hectares, autour de l’**église Saint-Éloi** bâtie au Moyen Âge. Les premiers lotissements apparaissent dans les années 1930, et le petit **ru de Fresnes** disparaît vers 1925 sous les pavillons. Ces maisons, avec leurs parquets, leurs caves et leurs jardins, posent d’autres questions qu’un appartement : chat du voisinage sous l’appentis, chien qui dort au sous-sol, plancher ancien aux joints ouverts.',
        photo: photoVille('fresnes', 'ferme-cottinville.jpg', 'La ferme de Cottinville à Fresnes', 'La **ferme de Cottinville**, témoin du Fresnes agricole : dans une maison ancienne, larves et cocons de puces se calent dans les jointures du plancher.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_Cottinville_-_Fresnes_(FR94)_-_2022-05-30_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Fresnes : quatre images pour savoir à quoi vous avez affaire',
    intro: 'Rapide, minuscule, la puce se trahit par ses traces plus que par sa silhouette. Mettez ces photos en regard de ce que vous observez sur l’animal, sur le sol ou sur vos jambes ; en cas d’hésitation, une photo transmise par WhatsApp nous permet de trancher gratuitement.',
    items: [
      {
        nom: 'L’insecte adulte : 1 à 3 mm, brun sombre',
        texte: 'Aplatie latéralement comme une lame, dépourvue d’ailes, la puce adulte glisse entre les poils et franchit d’un bond **18 cm** à la verticale, **33 cm** à l’horizontale. Plus de **90 %** des puces récoltées sur les chats et les chiens appartiennent à la même espèce, la **puce du chat**. Elle ne représente pourtant que **5 %** des effectifs d’une infestation : derrière chaque adulte aperçu se cachent œufs, larves et cocons.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** adulte, celle qui grimpe sur les chevilles dans un appartement du centre-ville de Fresnes comme dans un pavillon.' },
      },
      {
        nom: 'La larve : blanche, sans pattes, cachée',
        texte: 'Allongée et pâle, la larve n’a pas de pattes et ne monte pas sur l’animal. Elle se tient dans la moquette, sous les meubles, au fond du panier, dans les fentes du parquet, et pèse **35 %** d’une population. L’aspirateur la capture mal : il recueille environ **90 % des œufs** d’une moquette, mais **15 à 27 %** seulement des larves. D’où l’intérêt d’un traitement appliqué directement sur les sols.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** grossie : dans un logement fresnois, elle vit dans les fibres du tapis ou sous le lit, jamais dans le pelage.' },
      },
      {
        nom: 'Le cocon : discret, résistant, patient',
        texte: 'Avant de devenir adulte, la larve se tisse un **cocon** couvert de poussière, invisible le long des plinthes ou sous un sommier. La puce formée peut y rester **jusqu’à 12 mois** si la température est fraîche (université de Californie). Après un traitement avec régulateur de croissance, des adultes continuent donc d’apparaître pendant **environ deux semaines** : ils sortent de cocons constitués avant notre passage.',
        photo: { ...PH_COCONS, legende: 'Une rangée de **cocons de puces** contre une plinthe : dans un appartement resté vacant entre deux locataires, ils guettent le prochain occupant.' },
      },
      {
        nom: 'Les piqûres : chevilles et mollets d’abord',
        texte: 'Plusieurs points rouges proches les uns des autres, qui grattent, principalement sur le bas des jambes : la puce attaque depuis le sol et son saut plafonne vers 18 cm. Les morsures de punaises de lit et de moustiques se présentent différemment ([les distinguer](/blog/piqures-punaise-puce-ou-moustique-difference)). Si une lésion s’infecte ou si la réaction vous inquiète, un médecin ou un pharmacien vous conseillera.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** réunies en petit groupe : à Fresnes comme ailleurs, elles apparaissent d’abord autour des chevilles.' },
      },
    ],
  },
  local: {
    titre: 'Fresnes au quotidien : changements de locataire, caves partagées, parcs au bord de l’eau',
    paras: [
      'Moins d’un habitant sur deux est propriétaire de son logement à Fresnes (**48,8 %** en 2019, selon Wikipédia) : les entrées et les sorties de locataires rythment la vie des résidences. Un état des lieux impeccable ne garantit rien si l’occupant précédent avait un chat ; ses cocons dorment dans la moquette ou les rainures du sol, et l’université du Kentucky décrit des émergences repoussées jusqu’à l’arrivée de nouveaux habitants. Gardez des photos datées des piqûres et prévenez le bailleur par écrit dès les premiers jours.',
      'Dans une ville qui compte dix-huit grands ensembles selon Wikipédia, les caves et les locaux communs jouent un rôle à part. Une souris installée au sous-sol, un chat errant qui dort près d’une porte de service, et les logements situés au-dessus se retrouvent piqués sans posséder d’animal (le NPIC cite rongeurs et faune errante parmi les sources). Notre technicien relève ces indices et vous indique s’il faut associer une [dératisation à Fresnes](/deratisation/fresnes) au traitement de l’appartement. Notre article [des puces dans une maison sans animal](/blog/puces-maison-sans-animal) explore les autres hypothèses.',
      'Fresnes compte aussi ses espaces verts : la **Bièvre**, rendue à l’air libre en 2003 sur 200 mètres dans le **parc des Prés de la Bièvre**, le **ru de Rungis**, les parcs **André-Villette**, des **Aulnes** et des **sports**. Pour un chien, la balade n’a rien de dangereux en plein soleil, puisque la lumière dessèche les jeunes puces ; les zones ombragées et humides le long de l’eau sont un autre terrain. Un antiparasitaire prescrit par le vétérinaire et un regard sur le pelage au retour limitent ce risque.',
      'Restent les congés. Un appartement fermé trois semaines en été, un chat parti en pension, et les adultes formés avant le départ attendent dans leurs cocons ; ils peuvent y patienter jusqu’à un an au frais. Aspirez tout le logement le jour du retour et jetez le sac dans le local à poubelles. Si les boutons persistent, appelez-nous ([puces au retour de vacances](/blog/puces-retour-de-vacances-logement-vide)).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Fresnes (94260) : déroulé de notre intervention',
    etapes: [
      { t: 'Un échange pour cerner l’origine', x: 'Depuis quand habitez-vous l’appartement ? Votre chat sort-il sur le balcon ou à la cave ? Avez-vous voyagé, récupéré un canapé, adopté un animal ? Ces éléments orientent le traitement. Sur photo, nous confirmons la présence de puces et vous communiquons le prix : à partir de **120 € TTC** l’appartement, maison ou local professionnel sur devis gratuit ([nos prix en détail](/tarifs/puces)).' },
      { t: 'Une inspection méthodique', x: 'Le technicien examine en premier le coin de l’animal, puis le salon, les chambres et l’entrée : tapis, sommiers, rainures du parquet, bas de murs. En résidence, il descend voir la cave si vous en avez une et note les traces de rongeurs ; en pavillon, il inspecte le sous-sol, l’abri et le dessous de la terrasse.' },
      { t: 'Le traitement des surfaces', x: 'Un **insecticide professionnel**, mélangé à un **régulateur de croissance** qui empêche œufs et larves d’évoluer en adultes, est pulvérisé sur tous les sols concernés et sur les tissus d’ameublement ; la **vapeur sèche** prend le relais sur le canapé et le couchage. Le traitement de l’animal revient à votre vétérinaire : nous nous calons sur sa date pour agir des deux côtés en même temps.' },
      { t: 'Le suivi et la garantie', x: 'Une quinzaine de jours durant, quelques puces sortent encore des cocons. L’aspirateur doit passer tous les jours, ou au moins un jour sur deux, et son sac finir dehors ; évitez les lavages à grande eau. Au-delà de **4 semaines** de présence, un nouveau traitement peut être utile : nous revenons alors, **si besoin**, dans le cadre de la **garantie 1 an**, avec attestation pour le bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Fresnes (94260) : cinq histoires que l’on retrouve dans la ville',
    cas: [
      { t: 'L’appartement repris dans un grand ensemble du centre-ville', x: 'Aucun animal, un logement propre, et pourtant les premières nuits sont ponctuées de démangeaisons. Le locataire précédent avait un chat, et les cocons attendaient dans la moquette de la chambre. Nous traitons l’ensemble des pièces, remettons une attestation, et vous adressez votre demande au bailleur.' },
      { t: 'Le chat qui ne sort jamais, dans les quartiers Nord', x: 'Un chat d’intérieur se gratte, alors qu’il n’a pas mis une patte dehors depuis des mois. Les puces sont venues de la cave, d’un ancien occupant ou d’un fauteuil acheté d’occasion. Pendant que le vétérinaire soigne le chat, nous traitons griffoir, panier, canapé et sols ; sans cela, il se réinfesterait aussitôt.' },
      { t: 'Le rez-de-chaussée piqué sans animal', x: 'Dans une résidence, un logement bas subit des piqûres alors qu’aucun animal n’y vit. Les traces relevées près des caves orientent vers des souris ou un chat errant. Nous traitons l’appartement, signalons au gestionnaire ce que nous avons constaté, et proposons une intervention contre les [souris à Fresnes](/souris/fresnes) dans les sous-sols.' },
      { t: 'Le pavillon du vieux Fresnes et son jardin', x: 'Le chien reçoit son antiparasitaire, mais revient du jardin avec des puces. Sous l’appentis ou dans un coin ombragé derrière la haie, un chat du voisinage a pris ses quartiers. Nous traitons la maison, sous-sol compris, et vous montrons les zones à éclaircir pour que le soleil y pénètre.' },
      { t: 'L’écoquartier et le meuble chiné', x: 'Un appartement neuf, sans prédécesseur, et des puces quelques semaines après l’arrivée d’un fauteuil acheté d’occasion ou d’un chaton adopté. Nous traitons le logement et l’objet en cause, et vous orientons vers le vétérinaire pour l’animal.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Fresnes : locataire, bailleur ou syndic, qui finance le traitement ?',
    paras: [
      'Côté locataires, la loi du 6 juillet 1989 prévoit, en son article 6, que le bailleur délivre un logement exempt d’infestation par des espèces nuisibles ou des parasites, et service-public.fr rappelle qu’un logement décent ne doit pas abriter d’animaux nuisibles. Des puces présentes dès votre arrivée, sans animal chez vous, relèvent donc en principe du **propriétaire**. Envoyez-lui un courrier avec photos, date d’entrée et, si possible, un témoignage du voisinage.',
      'Lorsque l’infestation provient de votre propre animal après votre installation, les frais vous incombent en règle générale. Si la source se trouve dans les parties communes (souris dans les caves, chats installés dans un local), c’est au **bailleur** ou au **syndic** d’agir ; la désinsectisation des communs figure parmi les **charges récupérables**, qu’il pourra répartir ensuite entre les locataires.',
      'Dans un grand ensemble, alerter en même temps le gardien, le gestionnaire et les voisins de palier évite de traiter un appartement isolé pendant que l’origine reste active. Notre attestation précise les pièces traitées et la cause probable ; elle appuie votre démarche ([qui paie les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'À Fresnes, combien coûte le traitement anti-puces d’un appartement ?', a: 'Le prix démarre à **120 € TTC** pour un appartement, et le devis reste gratuit tant que vous n’avez rien accepté. Maison, infestation massive ou local : le prix s’établit sur devis ([consulter nos tarifs](/tarifs/puces)).' },
    { q: 'En cas d’urgence, intervenez-vous à Fresnes le soir ou le week-end ?', a: 'Oui, sept jours sur sept, y compris en soirée, depuis Saint-Maurice. Prévenez-nous si un bébé est piqué ou si vous devez rendre les clés sous peu : la date d’intervention s’adapte.' },
    { q: 'Je viens d’emménager au Clos La Garenne ou au Val de Bièvre et je suis piqué : le logement était-il infesté ?', a: 'Sans animal chez vous, c’est l’explication la plus probable : un ancien locataire avec un chat, des cocons restés au sol, et des adultes qui sortent à votre arrivée, phénomène décrit par l’université du Kentucky. Photographiez les piqûres et écrivez au bailleur.' },
    { q: 'J’habite au rez-de-chaussée dans les quartiers Nord et je me fais piquer sans avoir d’animal : pourquoi ?', a: 'Cherchez du côté des caves et des locaux du bas de l’immeuble : souris ou chat errant peuvent y abandonner des puces qui montent jusqu’à vous. Prévenez le gestionnaire par écrit ; si des rongeurs sont trouvés, une [dératisation à Fresnes](/deratisation/fresnes) accompagne le traitement de votre logement.' },
    { q: 'Mon immeuble de la Peupleraie est proche du ru et de la Bièvre : y a-t-il plus de puces près de l’eau ?', a: 'Le NPIC ne parle pas de l’eau, mais des recoins ombragés et humides, qui conviennent aux jeunes puces, alors que le plein soleil les dessèche. Au retour de promenade le long des berges, vérifiez le pelage du chien et aspirez l’entrée.' },
    { q: 'Je promène mon chien au parc des Prés de la Bièvre : risque-t-il d’attraper des puces ?', a: 'Le risque reste limité sur les pelouses dégagées. Il augmente dans les fourrés et au contact d’autres animaux. L’antiparasitaire prescrit par le vétérinaire constitue la protection de base ; s’il se gratte malgré tout, faites-le examiner et regardez son couchage.' },
    { q: 'Nous habitons l’écoquartier de la Cerisaie, dans un immeuble récent : comment des puces ont-elles pu entrer ?', a: 'Dans un logement neuf, la piste de l’ancien occupant disparaît. Restent votre animal, un meuble ou un tapis d’occasion, ou un rongeur qui circule près du bâtiment. Envoyez-nous une photo de l’insecte : l’identification est gratuite et oriente la suite.' },
    { q: 'Ma maison du vieux Fresnes a des parquets anciens et une cave : faut-il tout traiter ?', a: 'Les jointures d’un vieux plancher logent œufs, larves et cocons hors d’atteinte de l’aspirateur ; elles sont donc traitées en priorité. La cave entre dans le traitement si l’animal y descend, si des tissus y sont entreposés ou si des rongeurs y passent : le technicien tranche après inspection.' },
    { q: 'Notre pavillon a un jardin où passent les chats du quartier : comment éviter que les puces entrent ?', a: 'Repérez où ces chats se couchent (sous un appentis, au pied d’une haie, dans un abri) et rendez ces endroits moins accueillants en les dégageant pour laisser entrer la lumière. Protégez votre propre animal avec le vétérinaire. Si la maison est déjà infestée, un traitement des sols s’impose.' },
    { q: 'L’appartement que je loue est resté vide plusieurs mois avant mon arrivée : est-ce un facteur de risque ?', a: 'Oui, si l’occupant précédent avait un animal. Dans un logement vacant, l’émergence des adultes peut être différée jusqu’à l’arrivée de nouveaux habitants (université du Kentucky). Si les piqûres commencent dans les jours qui suivent l’emménagement, avertissez le bailleur.' },
    { q: 'Traitez-vous les locaux professionnels des parcs d’activités de la Cerisaie et de Médicis ?', a: 'Oui, sur devis : salon de toilettage, cabinet vétérinaire, local qui accueille des animaux, vestiaire signalé par le personnel. Nous intervenons hors des heures d’ouverture et laissons une attestation pour vos dossiers.' },
    { q: 'Plusieurs appartements de notre grand ensemble ont des puces : par où commencer ?', a: 'Par la recherche d’une source commune : cave, local à vélos, palier où dort un chat errant, souris au sous-sol. Demandez au bailleur ou au syndic de la faire rechercher dans les parties communes, puis faites traiter chaque logement touché, pour que les deux actions se tiennent.' },
    { q: 'Traiter l’animal et le logement le même jour, est-ce nécessaire ?', a: 'C’est préférable, à quarante-huit heures près. Un chat traité seul se réinfeste sur le tapis ; un appartement traité seul reçoit de nouveau les puces portées par l’animal. Le produit pour votre compagnon se choisit chez le vétérinaire.' },
    { q: 'Avec un enfant en bas âge et un chat, quand pourrons-nous revenir dans l’appartement ?', a: 'Une fois les sols secs, à l’heure indiquée par le technicien. Le chat sort pendant l’intervention, l’aquarium est couvert et sa pompe éteinte, et l’enfant ne rejoue par terre qu’après séchage.' },
    { q: 'Pourquoi aspirer chaque jour pendant deux semaines après le traitement ?', a: 'Parce que des adultes émergent encore durant cette période, depuis des cocons formés avant notre passage, selon l’université de Californie, et que l’aspirateur emporte la grande part des œufs d’une moquette. Videz-le chaque fois dans une poubelle à l’extérieur du logement.' },
    { q: 'J’ai utilisé un fumigène avant de vous appeler : était-ce utile ?', a: 'Peu, d’après l’université du Kentucky, qui ne recommande pas ces produits contre les puces. Larves et cocons restent protégés dans les fibres et les fentes. Signalez-le au technicien : il adaptera son intervention aux surfaces à traiter.' },
    { q: 'Mon enfant a pu avaler une puce : y a-t-il un risque de ver ?', a: 'Le ténia **Dipylidium caninum** se transmet par l’ingestion d’une puce ; l’animal est le premier concerné, l’enfant plus rarement. Pour l’enfant, consultez un médecin ou un pharmacien ; pour le chien ou le chat, le vétérinaire. Supprimer les puces du logement met fin à cette voie de transmission.' },
    { q: 'Les puces s’en vont-elles d’elles-mêmes en hiver ?', a: 'Pas dans un logement chauffé : le cycle, de 12 à 174 jours selon la température et l’humidité, continue tant que les sols restent tièdes. Une infestation découverte en décembre se traite de la même façon qu’en été, avec le même suivi par l’aspirateur.' },
    { q: 'Venez-vous dans les communes qui bordent Fresnes ?', a: 'Oui : à l’est, [Rungis](/puces/rungis), dont la voie des Laitières marque la limite ; au nord, [L’Haÿ-les-Roses](/puces/l-hay-les-roses), où la Bièvre poursuit son cours. À l’ouest, Antony relève de notre page [Hauts-de-Seine](/puces/hauts-de-seine), au sud Wissous de notre page [Essonne](/puces/essonne), et l’ensemble du département figure sur la page [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Comment obtenir un devis rapidement ?', a: 'Prenez en photo l’insecte capturé, vos boutons, le panier et le revêtement du sol, ajoutez votre quartier et la surface, puis contactez-nous par WhatsApp ou au **07 68 07 72 19**. Votre **exterminateur** vous répond avec un prix.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Fresnes (94260) : sept points clés',
      points: [
        '**Coût** : traitement anti-puces d’un appartement à partir de 120 € TTC ; devis offert pour une maison ou un local ([grille tarifaire](/tarifs/puces)).',
        '**Le logement, cible principale** : 95 % des puces vivent dans les sols et les tissus.',
        '**La source identifiée** : animal, locataire précédent, cave visitée par des rongeurs, chat errant, meuble d’occasion.',
        '**Produit professionnel avec régulateur de croissance** sur sols et textiles, complété par la vapeur sèche.',
        '**Action conjointe avec le vétérinaire**, qui traite l’animal à la même date.',
        '**Aspirateur chaque jour** pendant une quinzaine, retour si besoin, garantie 1 an.',
        '**Urgence** : toute la semaine, soirées comprises, depuis Saint-Maurice ; véhicule sans marquage sur demande.',
      ],
    },
    barometre: 'Les mesures et durées citées sur cette page (taille, saut, ponte, cycle) s’appuient sur des sources publiques indiquées plus bas. Pour en savoir davantage, voyez la page [traitement contre les puces](/services/puces) et l’article [le cycle de vie de la puce](/blog/cycle-de-vie-puce).',
    interventionNote: 'Tout comprendre sur l’insecte, ses stades et ses habitudes : lisez [les puces, tout savoir](/blog/puces-tout-savoir). Pour écarter une autre bestiole, essayez [notre outil d’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Les moyens que nous employons pour l’élimination des puces à Fresnes',
      intro: 'Les quatre stades de la puce ne se trouvent pas aux mêmes endroits ; nous combinons donc plusieurs moyens, chacun avec une fonction précise.',
      items: [
        { t: 'Pulvérisation avec régulateur de croissance', x: 'Réalisée par un technicien certifié Certibiocide sur les sols, en bordure de murs et sur les tissus d’ameublement, elle frappe les adultes et bloque l’évolution des œufs et des larves. Elle forme la base de l’intervention, car elle atteint les stades cachés.' },
        { t: 'Vapeur sèche sur les tissus', x: 'Brûlante et très peu humide, elle traite sans produit supplémentaire les coussins, les assises et le couchage de l’animal, en complément de la pulvérisation.' },
        { t: 'Aspiration régulière', x: 'Efficace sur les œufs (environ 90 % retirés d’une moquette), nettement moins sur les larves (15 à 27 %) : elle accompagne le traitement sans le remplacer.' },
        { t: 'Machine à 60 °C', x: 'Draps, plaids, housses, coussin du panier : avant notre visite, tout ce qui se lave passe à 60 °C ; ce qui ne se lave pas reçoit la vapeur.' },
        { t: 'Bombes et fumigènes : non', x: 'L’université du Kentucky ne les recommande pas contre les puces. Nous leur préférons une application dirigée vers les fentes et les fibres où se logent larves et cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Six arguments pour choisir notre société de désinsectisation à Fresnes',
      items: [
        { t: 'Un devis clair', x: 'À partir de 120 € TTC pour un appartement ; pour le reste, un prix établi gratuitement sur photo, annoncé avant tout déplacement.' },
        { t: 'Une cause recherchée', x: 'Ancien locataire, cave, chat errant, voyage, fauteuil chiné : sans origine identifiée, l’infestation revient. Nous enquêtons à chaque visite.' },
        { t: 'Un traitement complet', x: 'Toutes les pièces où vit l’animal, ses couchages, les tissus et, en résidence, l’entrée et la cave si nécessaire.' },
        { t: 'Des techniciens certifiés', x: 'Titulaires du Certibiocide, ils manipulent des produits réservés aux professionnels et vous donnent des consignes précises pour la suite.' },
        { t: 'De la discrétion', x: 'Un véhicule sans logo sur demande : dans un grand ensemble, vos voisins n’ont pas à savoir pourquoi nous venons.' },
        { t: 'Des preuves écrites', x: 'Garantie 1 an, retour si besoin, attestation à transmettre au bailleur ou au syndic.' },
      ],
    },
    attente: {
      titre: 'Préparer votre logement de Fresnes avant notre traitement contre les puces',
      faire: [
        'Aspirer les sols, les bas de murs, le canapé et sous les lits, puis descendre le **sac** au local à poubelles.',
        'Passer en machine chaude (**60 °C**) la literie, les housses et le coussin de l’animal.',
        'Caler un rendez-vous chez le **vétérinaire** à une date proche de la nôtre.',
        'Libérer le **sol** des objets qui l’encombrent.',
        'Garder une **photo** de l’insecte ou des boutons pour le devis.',
      ],
      eviter: [
        'Les **diffuseurs** insecticides du commerce.',
        'Un lavage des sols à **grande eau** la veille.',
        'Le transfert du panier dans **une autre pièce**, qui élargirait la zone à traiter.',
        'Compter sur la seule désinsectisation du logement en négligeant **l’animal**.',
        'La mise **à la cave** de coussins infestés, où les cocons attendraient.',
      ],
      note: 'Vous êtes piqué sans animal à la maison ? [Ce guide sur les puces sans animal](/blog/puces-maison-sans-animal) recense les pistes à vérifier ; envoyez-nous ensuite une photo.',
    },
    tarifsIntro: 'Surface, pièces parcourues par l’animal, parquet ou carrelage : ces trois éléments fixent le prix à Fresnes, communiqué avant toute visite.',
    garantie: {
      titre: 'Puces toujours visibles après le traitement à Fresnes : le rôle de la garantie',
      paras: [
        'Revoir des puces après notre visite fait partie du scénario prévu : les cocons libèrent encore des adultes pendant deux semaines environ, et selon les entomologistes du Kentucky, quelques individus traînent parfois davantage. Gardez l’aspirateur en service.',
        'Passé **4 semaines**, une présence persistante peut appeler un second traitement : la garantie d’**un an** nous fait revenir, avec un diagnostic de la cause (animal non soigné, cave, chat errant, pièce négligée).',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics et professionnels de Fresnes : agir sur les puces à l’échelle d’un immeuble',
      intro: 'Quand l’origine se trouve dans les communs, plusieurs appartements peuvent être touchés ; rapport et attestation suivent chaque passage.',
      items: [
        { t: 'Bailleurs et gardiens', x: 'Visite des sous-sols et des locaux, traitement des communs et des logements qui se plaignent, dératisation si des rongeurs sont en cause.' },
        { t: 'Syndics de copropriété', x: 'Traitement des espaces communs et des lots touchés, rapport utilisable en assemblée ou en conseil syndical.' },
        { t: 'Propriétaires bailleurs', x: 'Traitement d’un appartement vacant entre deux locations quand l’occupant sortant avait un animal, avec justificatif pour le dossier.' },
        { t: 'Métiers liés aux animaux', x: 'Salons de toilettage, pensions, cabinets vétérinaires : un calendrier de passages sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : éviter le retour des puces dans votre logement de Fresnes',
      items: [
        { t: 'Antiparasitaire à jour', x: 'Choisi et dosé par le vétérinaire, il protège l’animal et, par ricochet, l’appartement.' },
        { t: 'Aspirateur hebdomadaire', x: 'Plinthes, tapis et canapé aspirés chaque semaine : les œufs partent avant d’éclore.' },
        { t: 'Couchage lavé', x: 'Le coussin et la couverture de l’animal retournent en machine chaude à intervalles réguliers.' },
        { t: 'Coins d’ombre dégagés', x: 'Au jardin, ouvrez à la lumière les cachettes des chats voisins : le soleil ne laisse aucune chance aux jeunes puces.' },
        { t: 'Caves sous surveillance', x: 'Prévenez le gardien dès la première crotte de souris au sous-sol, car les rongeurs transportent des puces.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Fresnes (94260) : une société de désinsectisation disponible toute la semaine',
      paras: [
        'Nourrisson couvert de boutons, emménagement repoussé, parent âgé épuisé par les démangeaisons : ces **urgences** passent devant, y compris tard le soir et le dimanche.',
        'Envoyez votre photo par WhatsApp ou composez le **07 68 07 72 19** : un prix et un horaire vous sont proposés. Équipé de son pulvérisateur et de sa vapeur sèche, l’**exterminateur de puces** arrive de Saint-Maurice et traite tout l’appartement lors de ce passage.',
      ],
    },
    mairieNote: 'Une cave colonisée par des souris ou un local squatté par des chats concerne d’abord le **bailleur** ou le **syndic** de l’immeuble fresnois. S’il ne réagit pas et que l’hygiène du bâtiment se dégrade, adressez-vous à la mairie.',
  },
}

export default fiche
