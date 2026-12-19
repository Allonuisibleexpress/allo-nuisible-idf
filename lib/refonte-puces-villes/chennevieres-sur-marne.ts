// Puces à Chennevières-sur-Marne : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/chennevieres-sur-marne.txt (extrait Wikipédia) et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94019', 'Chennevières-sur-Marne')
const WIKI = wiki('Chennevières-sur-Marne', 'six quartiers, Marne et îles, coteaux, bourg et galeries, fort de Champigny, logement, brocante')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Pavillon accroché au coteau, appartement du Bois-l’Abbé, maison du vieux bourg posée au-dessus d’anciennes galeries, jardin qui descend vers la Marne : à Chennevières-sur-Marne, les puces arrivent avec un chien, un chat du voisinage, un ancien locataire ou une souris de sous-sol. Nous remontons jusqu’à cette origine, puis nous traitons chaque pièce concernée, du parquet au canapé.',
  societe: {
    titre: 'Société de désinsectisation à Chennevières-sur-Marne (94430) : chercher les puces au sol avant d’accuser le chien',
    paras: [
      'Un animal qui se gratte ne porte qu’une petite part du problème : sur cent puces d’un foyer infesté, il en héberge à peine cinq (**5 %**). Les quatre-vingt-quinze autres (**95 %**) sont des œufs, des larves et des cocons dispersés dans le logement, entre deux lattes, au fond d’un tapis, sous un coussin ou dans le panier. Notre **société de désinsectisation** vient à Chennevières-sur-Marne pour atteindre cette part invisible, sans laquelle le traitement de l’animal ne tient pas longtemps.',
      'Sur **5,22 km²**, la commune compte **18 710 habitants** (Insee) ; perchée à environ **104 mètres**, elle surplombe la rive gauche de la Marne, au bord de la plaine briarde qu’elle prolonge. Wikipédia y recense **six quartiers**, chacun représenté par un comité depuis 2015, des **Bords de Marne** aux **Hauts-de-Chennevières - les Bordes**, en passant par le **Bois-l’Abbé**, que la ville partage avec Champigny-sur-Marne.',
      'Nos techniciens **Certibiocide**, basés à **Saint-Maurice**, interviennent du lundi au dimanche, y compris en soirée. Quand l’enquête désigne des rongeurs, nous associons l’intervention à une [dératisation à Chennevières-sur-Marne](/deratisation/chennevieres-sur-marne) ou à un passage contre les [souris à Chennevières-sur-Marne](/souris/chennevieres-sur-marne). Et si vos boutons font plutôt penser à une punaise, la page [punaises de lit à Chennevières-sur-Marne](/punaises-de-lit/chennevieres-sur-marne) vous aidera à faire la différence.',
    ],
  },
  chiffres: [
    { valeur: '3 586 hab/km²', texte: 'à Chennevières-sur-Marne (18 710 habitants sur 5,22 km²) : un tissu qui mêle maisons avec jardin et immeubles, où chiens et chats vivent à l’intérieur comme dehors.', source: GEO },
    { valeur: '57,6 %', texte: 'de ménages propriétaires du logement qu’ils occupent (2014, chiffre cité par Wikipédia) : le reste loue, et un changement de locataire peut réveiller des cocons oubliés.', source: WIKI },
    { valeur: '50 %', texte: 'd’œufs dans une colonie type, devant les larves (35 %) et les cocons (10 %) ; les adultes, seuls à sauter sous vos yeux, ferment la marche avec 5 %.', source: WIKI_FLEA },
    { valeur: '12 à 174 jours', texte: 'entre la ponte et l’émergence de l’adulte, la durée variant avec la chaleur et l’hygrométrie : une maison chauffée n’offre aucune pause hivernale.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Chennevières-sur-Marne : du fort aux bords de Marne, cinq terrains à inspecter',
    intro: 'Six quartiers, des coteaux classés, deux îles sur la Marne, un fort en partie enterré et un vieux bourg bâti au-dessus de galeries : Chennevières-sur-Marne offre aux puces des abris très variés. Ce n’est pas le nom du quartier qui guide notre inspection, mais le logement lui-même : maison sur sous-sol, pavillon avec jardin, appartement avec caves.',
    zones: [
      {
        nom: 'Autour du fort de Champigny',
        texte: 'Construit après la guerre de 1870 et en partie enterré, le **fort de Champigny** se trouve sur le territoire canavérois ; la ville l’a racheté en **1985**, et ses anciennes carrières ont servi à abriter des troupes (Wikipédia). Talus herbeux, maçonneries couvertes de lierre, recoins abrités : ce genre de lieu peut accueillir des chats errants et de petits rongeurs, deux porteurs de puces cités par le NPIC. Un chien promené près des talus peut en rapporter : au retour, son panier et le tapis de l’entrée sont les premiers endroits que nous traitons.',
        photo: photoVille('chennevieres-sur-marne', 'fort-de-champigny.jpg', 'Les talus et les maçonneries du fort de Champigny à Chennevières-sur-Marne', 'Les **talus du fort de Champigny** : sous les maçonneries ombragées, un animal de passage peut laisser des œufs que le chien emportera.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fort_Champigny_Chennevi%C3%A8res_Marne_3.jpg'),
      },
      {
        nom: 'Les Bordes et les Hauts-de-Chennevières',
        texte: 'Le nom des **Bordes** se retrouve à la fois dans celui d’un quartier, les **Hauts-de-Chennevières - les Bordes**, et dans celui de la **ferme des Bordes**, avec sa grange de pierre au toit de tuiles rouges. Grange, appentis, tas de bois ou garage entrouvert : ces abris servent de dortoir aux chats du voisinage et parfois aux rongeurs, et les œufs de puces tombent là où l’animal se couche. Nous inspectons donc l’abri de jardin et le garage autant que le séjour.',
        photo: photoVille('chennevieres-sur-marne', 'ferme-des-bordes.jpg', 'Grange en pierre au toit de tuiles rouges et pelouse de la ferme des Bordes à Chennevières-sur-Marne', 'La **ferme des Bordes** et sa grange de pierre : dans un bâtiment ouvert où dorment des chats, les œufs de puces s’accumulent au sol.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_Bordes_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'Le parc du château des Rets et ses sous-bois',
        texte: 'Le **parc du château des Rets** montre un sous-bois serré, tapissé de lierre et de jeunes arbres. Ombre, humidité, litière de feuilles : c’est le décor que recherchent les jeunes puces, alors que le soleil direct les dessèche (NPIC). Un chien qui fouille les fourrés d’une lisière peut en rapporter. Si les piqûres commencent à la maison, notre traitement vise d’abord les endroits où l’animal dort et se repose.',
        photo: photoVille('chennevieres-sur-marne', 'parc-du-chateau-des-rets.jpg', 'Le sous-bois touffu de lierre et de jeunes arbres du parc du château des Rets', 'Le **sous-bois du parc des Rets**, lierre et jeunes arbres : à l’ombre et dans l’humidité, les jeunes puces résistent mieux qu’en plein soleil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Ch%C3%A2teau_Rets_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'Le vieux bourg, ses murs de pierre et son sous-sol',
        texte: 'En 1709, Chennevières n’était qu’un village de **164 habitants** ; son noyau subsiste sous le nom de « bourg », serré autour de l’**église Saint-Pierre**, que les Monuments historiques ont classée (Wikipédia). Sous la commune court un réseau de **galeries maçonnées**, sans doute liées aux anciennes carrières de calcaire. Dans une maison ancienne, les parquets aux lattes disjointes et les planchers posés sur cave offrent aux larves des fentes hors de portée de l’aspirateur.',
        photo: photoVille('chennevieres-sur-marne', 'ruelle-colombert.jpg', 'Ruelle étroite entre deux hauts murs de pierre avec des bornes à Chennevières-sur-Marne', 'La **ruelle Colombert**, entre deux hauts murs de pierre : dans une maison ancienne, les larves de puces se cachent au creux des lattes du parquet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ruelle_Colombert_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2022-04-09_-_2.jpg'),
      },
      {
        nom: 'Les Bords de Marne et leurs deux îles',
        texte: 'À l’ouest, la Marne borde la commune, à qui appartiennent deux îles fluviales, celle des **Vignerons** et celle d’**Amour** (Wikipédia). Le nom même de Chennevières viendrait de lieux humides où l’on cultivait le chanvre. Au bord de l’eau, haies épaisses, terrains en pente et dessous de terrasse restent frais et ombragés, un recoin favorable aux jeunes puces dès qu’un chat du quartier vient y dormir.',
        photo: photoVille('chennevieres-sur-marne', 'rue-du-port.jpg', 'La rue du Port, bordée de haies, près des bords de Marne à Chennevières-sur-Marne', 'La **rue du Port**, bordée de haies, près des bords de Marne : sous une haie fraîche ou une terrasse, un chat de passage peut semer des œufs de puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Port_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2022-04-09_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Chennevières-sur-Marne : quatre photos pour savoir à quoi vous avez affaire',
    intro: 'Une puce file trop vite pour qu’on l’observe à l’œil nu : ce sont ses stades cachés et ses piqûres qui la trahissent. Un doute ? Une photo envoyée sur WhatsApp suffit, nous identifions l’insecte gratuitement.',
    items: [
      {
        nom: 'L’adulte, un insecte de 1 à 3 mm',
        texte: 'Sans ailes, brun foncé, le corps **aplati latéralement** pour circuler dans un pelage, son bond la hisse à **18 cm** et la projette à **33 cm**. Sur un chien comme sur un chat, neuf puces sur dix au moins (plus de **90 %**) sont des **puces du chat**, malgré leur nom. Les adultes ne constituant que **5 %** de l’ensemble, chaque puce aperçue en suppose dix-neuf autres, invisibles.',
        photo: { ...PH_PUCE, legende: '**Puce du chat**, stade adulte : chien de pavillon ou chat d’appartement, c’est elle que l’on retrouve à Chennevières.' },
      },
      {
        nom: 'La larve, au ras du sol',
        texte: 'Blanchâtre, en forme de petit ver **dépourvu de pattes**, la larve vit à l’écart de l’animal, dans la poussière du tapis, du panier ou des rainures du plancher. Elle pèse **35 %** des effectifs, juste derrière les œufs. Si l’aspirateur enlève environ **90 %** des œufs d’une moquette, il ne happe que **15 à 27 %** des larves : nous traitons donc les sols eux-mêmes.',
        photo: { ...PH_LARVE, legende: '**Larve de puce**, sans pattes : logée entre les lattes d’un plancher ancien, elle échappe à la brosse de l’aspirateur.' },
      },
      {
        nom: 'Le cocon, collé aux plinthes',
        texte: 'Une fois sa croissance achevée, la larve s’entoure d’un **cocon** peu visible, logé dans un angle ou contre une plinthe. La puce adulte, déjà formée, y demeure, au frais, jusqu’à **12 mois**. C’est de là que sortent les puces observées pendant une quinzaine après notre traitement : les cocons formés avant notre venue s’ouvrent peu à peu, d’où l’aspiration quotidienne.',
        photo: { ...PH_COCONS, legende: '**Cocons** serrés contre une plinthe : dans une maison canavéroise close tout l’été, les puces y patientent jusqu’au retour des occupants.' },
      },
      {
        nom: 'Les piqûres, sur le bas des jambes',
        texte: 'Des boutons rouges serrés, qui grattent, entre la cheville et le mollet : partie du sol, la puce pique à la hauteur où son saut la porte. Les punaises de lit et les moustiques laissent des marques différentes, que nous comparons dans [puce, punaise ou moustique : les différences](/blog/piqures-punaise-puce-ou-moustique-difference). Une piqûre qui rougit, gonfle ou s’infecte se montre au pharmacien ou au médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** groupées sur la jambe : à Chennevières comme ailleurs, la puce saute depuis le sol et vise les chevilles.' },
      },
    ],
  },
  local: {
    titre: 'Chennevières-sur-Marne au fil de l’année : locations, vacances, brocantes et sous-sols',
    paras: [
      'Avec **57,6 %** de ménages propriétaires en 2014 (Wikipédia), la commune compte aussi une large part de locataires, et chaque départ ouvre une fenêtre aux puces. L’occupant précédent avait un chat, le logement reste vide le temps de quelques travaux, et les cocons patientent sous la moquette. Des entomologistes de l’université du Kentucky le notent : quand personne n’habite les lieux, l’émergence des adultes peut attendre les prochains occupants. Piqué dès la première semaine ? Photographiez, datez et écrivez au bailleur ([logement vide ou retour de congés : le piège des puces](/blog/puces-retour-de-vacances-logement-vide)).',
      'Deuxième porte d’entrée, plus inattendue : l’objet d’occasion. La **brocante du centre-ville** a lieu en mai et en octobre, d’après Wikipédia. Or un meuble rembourré qui a longtemps servi de couche à un chat peut contenir des œufs ou des cocons, qu’il vienne d’une brocante ou d’une petite annonce. Avant de l’installer au salon, aspirez-le dehors dans ses moindres coutures et passez la vapeur sur les tissus. Notre article [des puces chez soi sans animal](/blog/puces-maison-sans-animal) détaille les autres pistes.',
      'Troisième piste, les **rongeurs**. Le **Bois-l’Abbé**, quartier classé prioritaire et partagé avec Champigny-sur-Marne, rassemble des immeubles avec caves et parties communes. Partout où une souris ou un rat s’installe, ses puces peuvent gagner les logements proches (NPIC). Sans animal à la maison, des piqûres au rez-de-chaussée ou près d’une cave font chercher un rongeur avant tout : nous en relevons les traces et, si besoin, organisons une [dératisation à Chennevières-sur-Marne](/deratisation/chennevieres-sur-marne) avec le syndic ou le bailleur.',
      'Reste le calendrier. Le cycle demande entre **12 et 174 jours**, selon qu’il fait chaud et humide ou non ; dehors, il ralentit en hiver, mais une maison chauffée garde aux larves une chaleur stable. Les beaux jours restent la période où chiens et chats passent davantage de temps dans les jardins du coteau et des bords de Marne, et où ils rapportent des puces. Une infestation remarquée en octobre ne disparaîtra donc pas avec les premiers froids : mieux vaut lancer le traitement dès les premiers boutons.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Chennevières-sur-Marne (94430) : quatre temps, de l’appel au suivi',
    etapes: [
      { t: 'Comprendre avant de chiffrer', x: 'Un chien, un chat, une maison achetée récemment, un retour de congés, un fauteuil chiné ? Nos questions servent à retrouver l’origine, car c’est elle qui fixe l’étendue du traitement. Sur photo (insecte ou boutons), nous validons l’identification puis donnons un chiffre : **dès 120 € TTC** pour un appartement ; maison et locaux passent par un devis ([tarifs anti-puces](/tarifs/puces)).' },
      { t: 'Suivre le parcours de l’animal', x: 'Point de départ : le couchage de l’animal. Ensuite, le technicien suit ses habitudes, canapé, tapis, fentes du plancher, plinthes, dessous des lits et des meubles bas. Dans une maison sur sous-sol, il visite la cave et le garage. Sans animal au foyer, cette visite cherche la trace d’un rongeur ou d’un chat venu du dehors.' },
      { t: 'Traiter les sols et les tissus', x: 'Au pulvérisateur, nous appliquons sur sols et tissus d’ameublement un **insecticide professionnel** auquel s’ajoute un **régulateur de croissance** : œufs et larves ne parviennent plus au stade adulte. La **vapeur sèche** prend le relais sur coussins, canapé et couchage. Votre vétérinaire se charge de l’animal (nous ne le traitons pas) : fixer les deux rendez-vous à quelques jours d’écart prive les puces de leurs deux refuges.' },
      { t: 'Surveiller la quinzaine suivante', x: 'Les cocons continuent de s’ouvrir durant **deux semaines** environ. Aspirateur tous les jours, ou au minimum un jour sur deux, sans laver les sols à l’eau, et contenu du bac jeté hors du logement. Si des puces sautent encore après **4 semaines**, un second traitement peut être utile : nous l’assurons **si besoin**, dans le cadre de notre **garantie 1 an**, et laissons une attestation pour la copropriété ou le bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Chennevières-sur-Marne (94430) : cinq scénarios canavérois',
    cas: [
      { t: 'Des piqûres dans une maison du coteau tout juste achetée', x: 'Les anciens propriétaires avaient un chat ; les nouveaux, sans animal, se réveillent piqués quelques jours après la remise des clés. Des cocons patientaient dans la moquette d’une chambre et entre les lattes du séjour. Nous traitons toutes les pièces où vivait le chat d’avant.' },
      { t: 'Un appartement du Bois-l’Abbé sans animal, et des boutons quand même', x: 'Au rez-de-chaussée d’un immeuble, une famille sans chien ni chat découvre des boutons sur les jambes des enfants. La piste mène aux parties communes : un rongeur dans les caves, un chat qui dort dans un local. Nous traitons l’appartement, transmettons nos constats au bailleur et proposons de régler la source : [souris à Chennevières-sur-Marne](/souris/chennevieres-sur-marne).' },
      { t: 'Le chien qui revient du jardin plein de puces', x: 'Malgré son antiparasitaire, le chien d’un pavillon des Bordes se gratte sans arrêt. Un chat errant a fait de l’abri de jardin sa chambre, et des œufs se sont accumulés à l’ombre du plancher. Pendant que le vétérinaire adapte l’antiparasitaire du chien, nous traitons la maison et conseillons de condamner l’abri et de dégager les recoins.' },
      { t: 'Un retour de vacances qui commence par des boutons', x: 'La maison est restée fermée trois semaines en août, le chat en pension. Dès la première soirée, les chevilles de toute la famille sont piquées : les puces formées attendaient dans leurs cocons. Une aspiration complète à l’arrivée, puis notre traitement de toutes les pièces où passait le chat, coupent le cycle.' },
      { t: 'Le fauteuil chiné dans une brocante', x: 'Un fauteuil en velours rapporté d’une brocante trône au salon ; dix jours plus tard, les premières piqûres apparaissent. Nous le traitons à la vapeur sèche, traitons le sol autour et vérifions qu’aucune autre pièce n’est touchée.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Chennevières-sur-Marne : propriétaire, locataire ou copropriété, qui règle la facture ?',
    paras: [
      'Ce que dit le droit : un propriétaire qui loue doit fournir un logement sans infestation, ni nuisibles ni parasites (loi du 6 juillet 1989, article 6), et la fiche service-public.fr sur la décence du logement exclut elle aussi les animaux nuisibles. Les puces repérées juste après l’emménagement sont donc, en principe, son affaire : envoyez-lui un courrier ou un courriel avec photos datées et date de remise des clés.',
      'En cours de bail, des puces venues de votre propre animal restent en général à votre charge. Autre cas : l’origine se situe dans les espaces collectifs (caves, local à poubelles, chat réfugié dans un local technique). C’est alors au **syndic** ou au **bailleur** d’intervenir, et la dépense de désinsectisation des parties communes peut être répercutée aux locataires au titre des **charges récupérables**.',
      'Propriétaire de votre pavillon, vous réglez vous-même l’intervention. En immeuble, au Bois-l’Abbé par exemple, alerter le gestionnaire et les voisins du palier dans la foulée évite de désinfester un logement tandis que la source continue d’alimenter les autres. Sur notre attestation figurent les pièces traitées et la cause probable ([nuisibles : ce que paie le locataire, le bailleur ou la copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement anti-puces pour un appartement à Chennevières-sur-Marne ?', a: 'Pour un appartement, le tarif part de **120 € TTC**. Pour un pavillon avec sous-sol et jardin, une infestation installée depuis des mois ou des locaux professionnels, le devis est gratuit et vous parvient avant notre venue ([grille des tarifs puces](/tarifs/puces)).' },
    { q: 'Venez-vous en urgence à Chennevières-sur-Marne un soir de semaine ou un samedi ?', a: 'Oui. Nos équipes partent de Saint-Maurice 7j/7, soirées et week-ends inclus. Dites-nous au téléphone si un nourrisson a été piqué ou si vous emménagez dans les prochains jours : le créneau en tiendra compte.' },
    { q: 'Notre maison sur le coteau possède une cave : faut-il la traiter aussi ?', a: 'Uniquement quand votre animal y va, quand vous y stockez des tissus ou quand des indices de rongeurs y apparaissent. Nous l’inspectons à chaque visite de maison et l’ajoutons au traitement quand c’est justifié.' },
    { q: 'J’habite au Bois-l’Abbé et mon voisin de palier a aussi des puces : que faire ?', a: 'Prévenez ensemble le bailleur ou le syndic, par écrit. Deux logements touchés dans le même immeuble font penser à une source commune, rongeurs en cave ou chat installé dans un local. Les parties communes doivent alors être traitées en plus des appartements.' },
    { q: 'Les galeries creusées sous Chennevières peuvent-elles amener des puces chez moi ?', a: 'Une galerie ou une cave ne produit pas de puces : il faut un animal porteur, rongeur ou chat. Si votre sous-sol communique avec un espace ancien, surveillez les crottes de souris et les sacs rongés, et signalez-les.' },
    { q: 'Une maison proche des bords de Marne attire-t-elle davantage les puces ?', a: 'Pas en soi. Ce sont les coins frais et ombragés (haies, dessous de terrasse, abri de jardin) qui favorisent les jeunes puces. Près de la rivière, surveillez surtout les chats de passage qui dorment sous vos terrasses.' },
    { q: 'Mon chien se promène vers le fort de Champigny : peut-il en rapporter des puces ?', a: 'Oui, comme lors de toute promenade où il croise d’autres animaux. Les talus ombragés et les broussailles conviennent aux jeunes puces bien mieux qu’une pelouse exposée au soleil. Gardez son antiparasitaire à jour, demandé au vétérinaire, et inspectez son pelage au retour.' },
    { q: 'J’ai rapporté un fauteuil de la brocante du centre-ville : comment éviter les puces ?', a: 'Avant de le rentrer, aspirez coutures, dessous et coussins à l’extérieur, puis passez la vapeur sur les tissus si vous le pouvez. Si des piqûres apparaissent dans les deux semaines, prévenez-nous : nous traiterons le meuble et le sol autour.' },
    { q: 'Je loue une maison ancienne du bourg avec un vieux parquet : comment traitez-vous les lattes ?', a: 'Nous insistons sur les joints entre les lattes et le pied des plinthes, où larves et cocons se cachent. Après notre passage, l’embout fin de l’aspirateur glissé dans les rainures, chaque jour ou un jour sur deux, termine le travail.' },
    { q: 'Un chat errant dort dans l’abri de jardin de notre pavillon des Hauts-de-Chennevières : risque-t-on des puces ?', a: 'Oui. Là où un chat se couche régulièrement, des œufs tombent au sol et donnent des larves à l’ombre. Fermez l’abri, retirez les vieux coussins ou cartons, laissez entrer la lumière ; si votre animal se gratte, consultez votre vétérinaire.' },
    { q: 'Locataires d’un pavillon canavérois, nous sommes piqués dès l’arrivée : à qui nous adresser ?', a: 'Écrivez au propriétaire en joignant des photos et la date de votre arrivée : la loi de 1989 sur les rapports locatifs lui impose de remettre un logement sans parasites. Dans une maison inoccupée, les adultes peuvent d’ailleurs rester enfermés dans leurs cocons tant que personne n’emménage (université du Kentucky).' },
    { q: 'Faut-il prévoir de s’absenter le jour du traitement ?', a: 'Oui, le temps du passage puis du séchage : le technicien précise à quelle heure revenir selon le produit choisi. Emmenez l’animal, couvrez l’aquarium et éteignez sa pompe, et gardez les jeunes enfants loin des sols jusqu’au séchage complet.' },
    { q: 'Sept jours après votre intervention, des puces sautent toujours : est-ce normal ?', a: 'Oui. L’université de Californie indique que les émergences se poursuivent environ deux semaines après un traitement associant un régulateur de croissance. Passé quatre semaines, rappelez-nous.' },
    { q: 'Notre chat vit en appartement sans jamais sortir : d’où viennent ses puces ?', a: 'D’un autre animal entré chez vous, d’un meuble d’occasion, de rongeurs dans l’immeuble ou d’un ancien occupant. Une puce adulte franchit 33 cm d’un bond et chaque femelle dépose quelque 25 œufs quotidiennement : il suffit de quelques individus pour lancer une infestation.' },
    { q: 'Les puces peuvent-elles rendre malade ma famille ou mon animal ?', a: 'Elles peuvent transmettre le ténia **Dipylidium caninum** lorsqu’un animal, ou plus rarement un enfant, avale une puce. En cas de doute, consultez le vétérinaire ou le médecin.' },
    { q: 'Les fumigènes et l’aspirateur suffisent-ils pour se débarrasser des puces ?', a: 'L’université du Kentucky déconseille les fumigènes contre ces insectes. Quant à l’aspirateur, il n’attrape qu’entre 15 et 27 % des larves présentes : sans traitement ciblé des sols et des tissus, le cycle continue.' },
    { q: 'Avec l’hiver, les puces vont-elles disparaître d’elles-mêmes ?', a: 'Non. À l’extérieur, les basses températures les ralentissent, mais les sols d’une maison chauffée restent tièdes. Au frais d’un garage ou d’une cave, l’adulte formé peut même rester douze mois dans son cocon, selon l’université de Californie.' },
    { q: 'Pourquoi traiter les textiles et pas seulement les sols ?', a: 'Parce que larves et cocons se logent aussi dans le canapé, les coussins, les plaids et le couchage de l’animal. Nous traitons ces tissus à l’insecticide ou à la vapeur sèche selon leur nature ; le linge lavable passe à 60 °C avant que nous arrivions.' },
    { q: 'Traitez-vous aussi les puces dans les communes qui touchent Chennevières-sur-Marne ?', a: 'Oui : [Sucy-en-Brie](/puces/sucy-en-brie), [Ormesson-sur-Marne](/puces/ormesson-sur-marne), [La Queue-en-Brie](/puces/la-queue-en-brie), [Le Plessis-Trévise](/puces/le-plessis-trevise), [Champigny-sur-Marne](/puces/champigny-sur-marne) et [Saint-Maur-des-Fossés](/puces/saint-maur-des-fosses) sont limitrophes, et nos techniciens se rendent dans le reste du [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Quelles photos envoyer pour recevoir un devis gratuit ?', a: 'Photographiez une puce si vous en attrapez une, les boutons sur la peau, la corbeille de l’animal et le sol (parquet, carrelage, moquette). Précisez la surface, le nombre de pièces, maison ou appartement. Par WhatsApp ou au **07 68 07 72 19**, un **exterminateur** de notre équipe vous répond avec un prix.' },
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
      titre: 'Se débarrasser des puces à Chennevières-sur-Marne (94430) : 7 repères',
      points: [
        '**Prix de départ** : 120 € TTC l’appartement ; maison, sous-sol ou local sur devis ([prix](/tarifs/puces)).',
        '**Le vrai réservoir** : sols et tissus abritent 95 % des puces, l’animal seulement 5 %.',
        '**Origine recherchée** : chien ou chat, ancien occupant, maison restée fermée, meuble chiné, rongeurs du sous-sol.',
        '**Insecticide professionnel et régulateur de croissance** pour les sols et les tissus, complétés par la vapeur sèche sur canapé et coussins.',
        '**Animal confié au vétérinaire**, avec un calendrier calé sur le nôtre.',
        '**Deux semaines d’aspiration** après le traitement, nouvelle visite si besoin, garantie 1 an.',
        '**Urgence** : 7j/7, soirs et week-ends, techniciens partis de Saint-Maurice ; véhicule banalisé sur demande.',
      ],
    },
    barometre: 'Les chiffres sur la puce (saut, ponte, durée du cycle, répartition par stade) sont tous tirés des sources publiques citées en bas de page. Pour le détail des stades, voyez [le cycle de vie de la puce](/blog/cycle-de-vie-puce) ; pour notre méthode générale, la page [puces : notre service en Île-de-France](/services/puces).',
    interventionNote: 'Avant de nous appeler, l’outil [identifier un nuisible](/identifier-nuisible) vous aide à confirmer que ce sont des puces ; le guide [les puces, tout savoir](/blog/puces-tout-savoir) explique ce que vise chacune de nos étapes.',
    methodes: {
      titre: 'Élimination des puces à Chennevières-sur-Marne : ce que fait chaque outil',
      intro: 'Œufs au sol, larves dans les fibres, cocons qui patientent : un seul moyen ne peut pas tout couvrir.',
      items: [
        { t: 'Le pulvérisateur et le régulateur de croissance', x: 'Notre technicien Certibiocide traite au pulvérisateur sols, plinthes et textiles avec un insecticide professionnel. Le régulateur associé bloque la métamorphose des œufs et des larves : il frappe la part de la colonie qui reste hors de vue.' },
        { t: 'La vapeur sèche', x: 'Brûlante mais presque sans humidité, elle traite coussins, assises et matelas de l’animal sans les tremper, sur les tissus où l’on veut limiter l’insecticide.' },
        { t: 'L’aspirateur, chaque jour', x: 'Il retire près de neuf œufs sur dix d’une moquette, mais au mieux une larve sur quatre (15 à 27 %) : un complément du traitement, jamais un substitut. Sac ou bac se vident dehors.' },
        { t: 'La machine à 60 °C', x: 'Draps, plaids, housses, couchage de l’animal : un cycle à 60 °C avant notre arrivée. Les pièces non lavables, elles, passent sous la vapeur.' },
        { t: 'Les fumigènes, à laisser au magasin', x: 'Contre les puces, l’université du Kentucky les déconseille : mieux vaut viser précisément sols et textiles, où se tiennent les stades immatures.' },
      ],
    },
    pourquoi: {
      titre: 'Puces à Chennevières-sur-Marne : ce qu’apporte notre société de désinsectisation, en six points',
      items: [
        { t: 'Un prix connu d’avance', x: 'Appartement : à partir de 120 € TTC. Maison : devis gratuit sur photo, transmis avant tout trajet.' },
        { t: 'La source avant le produit', x: 'Animal, ancien locataire, retour de congés, meuble chiné, souris en cave : sans cause réglée, les puces reviennent, alors nous commençons par elle.' },
        { t: 'La maison dans son ensemble', x: 'Chaque pièce où vit l’animal, la cave ou le garage s’il y dort, les textiles et le couchage : pas seulement la pièce où apparaissent les boutons.' },
        { t: 'Des produits manipulés par des professionnels', x: 'Techniciens titulaires du Certibiocide, produits professionnels autorisés, consignes claires pour protéger enfants et animaux pendant le séchage.' },
        { t: 'Un véhicule banalisé', x: 'Sur simple demande, rien sur notre véhicule n’indique la nature de la visite à vos voisins.' },
        { t: 'Un engagement écrit', x: 'Garantie 1 an, retour sur place si besoin, attestation destinée au bailleur ou à la copropriété.' },
      ],
    },
    attente: {
      titre: 'Préparer votre logement de Chennevières-sur-Marne avant notre passage',
      faire: [
        '**Aspirer** sols, plinthes, assises et dessous des lits dans chaque pièce, puis déposer le **sac, bien noué**, dans le conteneur de la rue.',
        'Laver à **60 °C** draps, couvertures légères et coussin de l’animal.',
        'Réserver une consultation chez le **vétérinaire** dans les jours qui entourent notre venue.',
        'Libérer les **sols** : jouets, chaussures, cartons, linge posé à terre.',
        'Envoyer une **photo** d’une puce, des boutons ou du panier pour le devis.',
      ],
      eviter: [
        'Vaporiser un **fumigène** ou une bombe du commerce juste avant notre venue.',
        'Passer une serpillière **détrempée** la veille.',
        'Changer le panier de **pièce**, au risque d’étendre la zone touchée.',
        'Compter sur le traitement du logement pour **remplacer** celui de l’animal.',
        'Ranger coussins et plaids infestés au **sous-sol** ou au garage : les cocons y attendront.',
      ],
      note: 'Aucun animal chez vous mais des boutons chaque matin ? Les causes possibles sont listées dans [des puces à la maison sans animal](/blog/puces-maison-sans-animal) ; une photo nous permettra ensuite de trancher.',
    },
    tarifsIntro: 'Pour un traitement anti-puces à Chennevières-sur-Marne, le prix tient à la surface, au nombre de pièces occupées par l’animal, à la présence d’une cave et au revêtement des sols. Vous le connaissez avant notre venue, sur simple photo ou par téléphone.',
    garantie: {
      titre: 'Des puces encore là après notre passage à Chennevières-sur-Marne ? Le rôle de la garantie',
      paras: [
        'Quelques puces dans les jours suivants ne signent pas un échec. Les cocons formés avant notre passage s’ouvrent pendant une quinzaine ; l’université du Kentucky ajoute que quelques individus peuvent subsister plusieurs semaines. Poursuivez l’aspiration, le produit continue d’agir.',
        'Passé **4 semaines**, si l’activité ne faiblit pas, un nouveau traitement peut se justifier. Durant **un an**, nous revenons sur place, identifions la cause du maintien (animal sans antiparasitaire, souris, chat errant, pièce restée fermée) et retraitons si besoin.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics et professionnels de Chennevières-sur-Marne : quand les puces touchent tout un immeuble',
      intro: 'Chaque passage donne lieu à un rapport écrit et à une attestation.',
      items: [
        { t: 'Bailleurs sociaux et syndics', x: 'Caves, locaux à poubelles, cours : nous cherchons l’origine (rongeurs, chats), traitons parties communes et appartements touchés, et faisons le lien avec la dératisation.' },
        { t: 'Propriétaires bailleurs', x: 'Logement vacant traité avant l’arrivée du locataire suivant lorsque l’ancien avait un chien ou un chat, avec attestation pour le dossier.' },
        { t: 'Établissements qui accueillent des animaux', x: 'Toiletteurs, pensions, refuges : contrats de suivi des sols et des tissus, sur devis.' },
        { t: 'Agences et gestionnaires', x: 'Traitement calé entre l’état des lieux de sortie et l’entrée suivante, pour qu’un nouveau locataire ne découvre pas de puces.' },
      ],
    },
    prevention: {
      titre: 'Garder la maison sans puces à Chennevières-sur-Marne',
      items: [
        { t: 'L’antiparasitaire', x: 'Prescrit par le vétérinaire et donné sans trou dans le calendrier, il protège l’animal et, du même coup, vos sols.' },
        { t: 'L’aspiration régulière', x: 'Sols, plinthes, canapé : un passage régulier retire les œufs avant qu’ils n’éclosent.' },
        { t: 'Le couchage lavé', x: 'Panier, coussins et plaids de l’animal : un lavage à 60 °C de temps en temps, sans attendre les boutons.' },
        { t: 'Le jardin éclairci', x: 'Recoins sous la terrasse, pied de haie, arrière de cabane : dégagez ces coins sombres, car le soleil fait sécher les jeunes puces.' },
        { t: 'Les caves surveillées', x: 'Crottes de souris, sacs rongés : signalez-les sans attendre au gestionnaire ou faites-les traiter, car les rongeurs ramènent des puces.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Chennevières-sur-Marne (94430) : notre société de désinsectisation répond 7j/7',
      paras: [
        'Un bébé couvert de boutons, une entrée dans les lieux compromise, un parent âgé que les démangeaisons empêchent de dormir : pour nous, ce sont des **urgences**, prises avant les autres demandes, soir et week-end inclus.',
        'Par WhatsApp (une photo suffit) ou au **07 68 07 72 19**, vous obtenez un tarif et un rendez-vous au cours de l’échange. L’**exterminateur de puces** quitte Saint-Maurice avec pulvérisateur et appareil à vapeur sèche, et traite l’ensemble du logement lors de cette visite.',
      ],
    },
    mairieNote: 'Rongeurs en cave, chats installés dans une cour : à Chennevières-sur-Marne, ces sources de puces relèvent d’abord du **bailleur** ou du **syndic**, à prévenir par écrit. Sans réponse de leur part, et si l’hygiène du bâtiment se dégrade, les services municipaux, compétents en matière de salubrité locale, peuvent être saisis.',
  },
}

export default fiche
