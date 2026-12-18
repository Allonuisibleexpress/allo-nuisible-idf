// Puces à Joinville-le-Pont : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr (94042) et dossier maquettes/outils/derat-blocs/dossiers/joinville-le-pont.txt (Wikipédia).
// Voisines dites limitrophes : Saint-Maurice (dossier de Saint-Maurice : « voisine de Joinville-le-Pont à l’est ») et Paris 12e
// par le bois de Vincennes (Wikipédia : Joinville « jouxte par l’est la ville de Paris »). Saint-Maur, Champigny, Nogent cités sans être dites limitrophes.
// Faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94042', 'Joinville-le-Pont')
const WIKI_J = wiki('Joinville-le-Pont', 'la Marne et ses deux îles, le canal de Saint-Maur, le ru de Polangis, les quartiers du Haut et du Bas, les logements recensés en 2022, guinguettes et anciennes maisons de week-end')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Le chien revient du bord de l’eau et ne cesse plus de se gratter, un trois-pièces de Joinville-le-Haut pique ses occupants dès la rentrée, le chat d’une villa de Polangis dort dehors sous la terrasse : à Joinville-le-Pont, chaque rive a ses puces. Avant de pulvériser quoi que ce soit, nous remontons jusqu’à leur point de départ.',
  societe: {
    titre: 'Société de désinsectisation à Joinville-le-Pont (94340) : des puces sur les deux rives de la Marne',
    paras: [
      'Sur **2,29 km²**, Joinville-le-Pont loge **20 525 habitants** (Insee), soit près de **9 000 personnes au kilomètre carré**. La rivière la partage : côté ouest, **Joinville-le-Haut**, fait du centre, de Vautier, des Canadiens, de la résidence Espérance et du quai de la Marne ; côté est, **Joinville-le-Bas**, où Polangis et Palissy se font face par-dessus l’avenue du Général-Gallieni. L’**île Fanac**, au milieu, sert de pile au pont.',
      'On imagine que l’animal porte le problème : c’est l’inverse. D’après l’article de Wikipédia sur la puce du chat, sur cent puces d’une maison infestée, **95** vivent au sol et dans les tissus, à l’état d’œuf, de larve ou de cocon, et **5** seulement sur le chien ou le chat. Notre **société de désinsectisation** s’occupe de ces quatre-vingt-quinze-là ; le vétérinaire, de l’animal.',
      'L’équipe, titulaire du **Certibiocide**, part de **Saint-Maurice**, la commune qui touche Joinville à l’ouest, et se déplace du lundi au dimanche, tard le soir compris. Sur place, nous luttons aussi contre les rongeurs porteurs de puces dans les sous-sols ([dératisation à Joinville-le-Pont](/deratisation/joinville-le-pont), [souris à Joinville-le-Pont](/souris/joinville-le-pont)) et contre les [punaises de lit à Joinville-le-Pont](/punaises-de-lit/joinville-le-pont), qu’on prend parfois pour des puces.',
    ],
  },
  chiffres: [
    { valeur: '8 982 hab/km²', texte: 'calculés sur les 20 525 Joinvillais et les 2,29 km² de la commune : halls, cours et caves se partagent, et une infestation partie d’un foyer peut toucher l’étage.', source: GEO },
    { valeur: '22,2 %', texte: 'de maisons individuelles en 2022, face à 77,5 % d’appartements, selon Wikipédia : chez les uns la puce vit dans le parquet, chez les autres dans la niche et sous la terrasse.', source: WIKI_J },
    { valeur: '1 sur 20', texte: 'seulement des puces d’une infestation est adulte : la moitié sont des œufs, plus d’un tiers des larves, une sur dix un cocon. Ce qui saute sous vos yeux est la face émergée.', source: WIKI_FLEA },
    { valeur: '25 par jour', texte: 'c’est le rythme de ponte d’une femelle de puce du chat, pour un total de 1 000 à 2 000 œufs sur sa vie : trois ou quatre adultes ramenés des berges ont de quoi coloniser un salon.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Joinville-le-Pont : cinq morceaux de ville, cinq terrains de chasse',
    intro: 'Rivière, îles, canal de Saint-Maur et ru de Polangis : Joinville vit au rythme de l’eau. Les Parisiens y venaient canoter le dimanche, s’attabler en guinguette et passer le week-end dans de petites maisons de bord de Marne. Devenue ville d’appartements, elle garde villas et jardins, et nos inspections changent d’un secteur à l’autre.',
    zones: [
      {
        nom: 'Polangis, Palissy et les jardins du ru',
        texte: 'Sur la rive est, **Joinville-le-Bas** rassemble **Polangis** et **Palissy**, de part et d’autre de l’ancienne N 4. Polangis est traversé par un petit canal creusé autrefois pour les rameurs, le **ru de Polangis**, que bordent des jardins. La pelouse exposée en plein soleil ne vaut rien aux jeunes puces, qu’elle dessèche ; le dessous d’un massif touffu ou d’un abri, ombragé et humide, leur va en revanche très bien (NPIC). Qu’un matou du voisinage s’y installe pour la nuit, et le chien de la maison remporte des œufs jusque dans le séjour.',
        photo: photoVille('joinville-le-pont', 'eglise-sainte-anne-polangis.jpg', 'L’église Sainte-Anne de Polangis à Joinville-le-Pont', 'L’**église Sainte-Anne de Polangis** : dans ce quartier de jardins, le pied des haies, ombragé et humide, convient aux jeunes puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Ste_Anne_Polangis_Joinville_Pont_1.jpg'),
      },
      {
        nom: 'Le plan d’eau, le port et les guinguettes',
        texte: 'Là où les Joinvillais d’autrefois apprenaient à nager, dans des bassins creusés à même la Marne, s’étend aujourd’hui un **port de plaisance** ; quelques **guinguettes** reprennent vie chaque week-end de beaux jours, note Wikipédia. Rien à craindre du quai ensoleillé ; les talus humides à l’ombre sont une autre affaire. Un chien qui y fourrage, ou qui se couche contre un congénère, peut rentrer avec quelques adultes, et chaque femelle sème ensuite sa ponte quotidienne sur le paillasson et dans le panier.',
        photo: photoVille('joinville-le-pont', 'guinguette-chez-gegene.jpg', 'Une guinguette au bord de la Marne à Joinville-le-Pont', 'Une **guinguette des bords de Marne** : après la balade sur les quais, c’est le panier du chien qui reçoit les œufs des puces rapportées.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Restaurant_Chez_G%C3%A9g%C3%A8ne_-_Joinville-le-Pont_(FR94)_-_2021-02-07_-_2.jpg'),
      },
      {
        nom: 'Les deux îles et le canal de Saint-Maur',
        texte: 'Posée dans le lit de la rivière, l’**île Fanac** soutient le pont et abrite l’**École municipale des arts** ainsi que le club d’**aviron** de 1883, ravagé par le feu en 2005 et reconstruit à l’identique deux ans après. L’**île des Saints-Pères**, cernée par le **canal de Saint-Maur**, loge des services liés à la navigation. Le NPIC cite rongeurs et animaux sauvages parmi les porteurs de puces, et un chat sans maître peut aussi en semer. Un riverain piqué qui n’a pas d’animal nous amène donc à regarder les caves et les abris proches de la rivière.',
        photo: photoVille('joinville-le-pont', 'ile-des-saints-peres.jpg', 'L’île des Saints-Pères et ses arbres au milieu de l’eau à Joinville-le-Pont', 'L’**île des Saints-Pères**, entre Marne et canal : sous la ramure des berges, l’ombre humide profite aux jeunes puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Saints_P%C3%A8res_-_Joinville-le-Pont_(FR94)_-_2021-02-25_-_1.jpg'),
      },
      {
        nom: 'Joinville-le-Haut, côté appartements',
        texte: 'Rive ouest, le **centre**, **Vautier**, les **Canadiens**, la **résidence Espérance** et le **quai de la Marne** composent Joinville-le-Haut. En appartement, l’origine se trouve d’abord sous le même toit : un chat qui fait le tour du balcon, un locataire précédent qui en avait un, un fauteuil chiné. Larves et cocons gagnent alors les lames du parquet, le dessous du lit, l’angle des plinthes. Quand c’est un voisin du rez-de-chaussée, sans animal, qui se gratte les chevilles, nous pensons sous-sol : souris, rat ou chat réfugié en cave, que nous signalons au syndic avant d’envisager une [dératisation à Joinville-le-Pont](/deratisation/joinville-le-pont).',
        photo: photoVille('joinville-le-pont', 'college-jules-ferry.jpg', 'Le collège Jules-Ferry à Joinville-le-Pont, bâtiment de brique rouge et aile blanche', 'Le **collège Jules-Ferry**, l’un des deux collèges de la commune : un adolescent piqué aux chevilles, et c’est le sol de la maison que l’on inspecte en premier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Coll%C3%A8ge_Jules_Ferry_-_Joinville-le-Pont_(FR94)_-_2020-08-27_-_1.jpg'),
      },
      {
        nom: 'Les villas nées des maisons de week-end',
        texte: 'Au XIXe siècle, les citadins attirés par le canotage ont fait construire au bord de l’eau des **résidences secondaires** découpées en pièces indépendantes, pour trois ou quatre familles à la fois. Wikipédia rapporte que ces logements ont depuis fusionné en villas. Quand leur plancher est en bois, œufs, larves et cocons se faufilent entre les lattes, là où la brosse ne passe pas. Le traitement anti-puces suit alors les joints, contourne chaque marche d’escalier, s’attarde sur la place préférée de l’animal, puis sort vers la terrasse et la cabane de jardin si le chat y fait la sieste.',
        photo: photoVille('joinville-le-pont', 'maisons-lucarnes-persiennes.jpg', 'Deux maisons jumelles sous un toit de tuiles, avec lucarnes et persiennes découpées, à Joinville-le-Pont', 'Deux **maisons jumelles à lucarnes** : sous un vieux plancher, les larves de puces trouvent des interstices que l’aspirateur n’atteint pas.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Joinville-le-Pont_(94)_Maisons_585.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Joinville-le-Pont : l’insecte, ses stades et ses traces en images',
    intro: 'Minuscule et vive, la puce se fait rarement voir : on la soupçonne d’abord à cause d’un animal nerveux ou de démangeaisons. Voici ses trois stades visibles et la marque qu’elle laisse. Un doute ? Une photo sur WhatsApp, et nous nommons l’insecte sans frais.',
    items: [
      {
        nom: 'L’adulte, plat et sans ailes',
        texte: 'De **1 à 3 mm**, couleur brun foncé, privé d’ailes, il a le corps **comprimé latéralement** (NPIC). D’une détente, il franchit **33 cm** à l’horizontale et **18 cm** à la verticale. Chien ou chat, l’hôte importe peu : plus de neuf puces sur dix prélevées sur ces animaux appartiennent à l’espèce **puce du chat**. L’adulte ne compte que pour un vingtième de la population : trois insectes aperçus justifient déjà de traiter le sol.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** adulte : c’est elle que portent aussi bien les chiens que les chats de Joinville-le-Pont.' },
      },
      {
        nom: 'La larve, au ras du sol',
        texte: 'Blanchâtre, en forme de petit ver sans pattes, la larve reste à terre : dans le tapis, au fond du panier, entre deux lattes, sous la commode. Elle pèse **35 %** de l’effectif. L’aspirateur la retient mal, autour de **15 à 27 %** des larves d’une moquette quand il ramasse **90 %** des œufs (Wikipédia).',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : villa de Polangis ou studio du centre, elle se tient au sol et ne monte pas sur l’animal.' },
      },
      {
        nom: 'Le cocon, contre les plinthes',
        texte: 'Pour se transformer, la larve tisse un **cocon** discret contre une plinthe, sous un sommier ou au coin d’une pièce. Environ un dixième de la population vit à ce stade, celui qui résiste : au frais, la puce achevée peut y rester enfermée **une année entière** (université de Californie). C’est ce qui explique les quelques sorties observées une quinzaine de jours encore après notre intervention : elles proviennent de cocons tissés avant.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** contre une plinthe : dans une villa joinvillaise close pendant l’été, ils guettent le retour de la famille.' },
      },
      {
        nom: 'Les piqûres, en grappes sur les chevilles',
        texte: 'Plusieurs petits points rouges rapprochés, qui grattent, sur les chevilles et le mollet : depuis le sol, avec ses 18 cm de détente verticale, l’insecte n’atteint guère au-delà. Pour ne pas confondre : [piqûres de punaise, de puce ou de moustique](/blog/piqures-punaise-puce-ou-moustique-difference). Pour toute inquiétude sur une piqûre, demandez l’avis d’un médecin ou d’un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** en grappe : le bas de la jambe, à hauteur de saut depuis le plancher.' },
      },
    ],
  },
  local: {
    titre: 'Joinville-le-Pont au fil des saisons : bords de Marne, rentrées et clés qui changent de mains',
    paras: [
      'Aux beaux jours, chiens et maîtres reprennent possession des quais, des abords du port et des jardins de Polangis, et c’est en silence qu’une infestation commence. Entre l’œuf et l’adulte, il faut compter de **12 à 174 jours**, au gré de la chaleur et de l’humidité (Wikipédia) : la promenade fautive peut dater de plusieurs semaines quand surgissent les premières démangeaisons.',
      'La rentrée de septembre réserve une autre surprise. Logement clos, chat confié à une pension ou à la famille, retour de congés : au frais, une puce déjà formée tient **jusqu’à douze mois** dans son cocon (université de Californie), et l’université du Kentucky observe que, dans un local inoccupé, les adultes peuvent différer leur sortie jusqu’au retour des habitants. D’où ces piqûres dès la première nuit. Le réflexe : un grand coup d’aspirateur partout dès le jour du retour, sac jeté dans la poubelle extérieure, et notre article sur les [puces au retour de vacances ou dans un logement vide](/blog/puces-retour-de-vacances-logement-vide) pour la suite.',
      'En 2022, Wikipédia comptait **93 %** de résidences principales et **4,9 %** de logements vacants à Joinville : les baux se suivent. Un arrivant sans animal piqué dès sa première semaine récupère vraisemblablement les puces de son prédécesseur, dont les cocons ont survécu au ménage de départ dans les rainures du parquet. Conservez l’état des lieux d’entrée, faites des photos datées et écrivez au bailleur avant toute intervention.',
      'Dernier cas de figure : ni animal, ni emménagement récent. Le NPIC rappelle que rongeurs et animaux sauvages introduisent eux aussi des puces dans les habitations, et un chat errant en dépose là où il dort. Nous fouillons alors caves, cabanes et locaux de rez-de-chaussée. Si des souris sont en cause, notre page [souris à Joinville-le-Pont](/souris/joinville-le-pont) explique comment couper la source ; pour le canapé de seconde main et les autres hypothèses, voyez notre article sur les [puces dans une maison sans animal](/blog/puces-maison-sans-animal).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Joinville-le-Pont (94340) : du premier appel au suivi',
    etapes: [
      { t: 'Un premier échange, à distance', x: 'Avez-vous un animal, depuis quand occupez-vous les lieux, revenez-vous de voyage, avez-vous rapporté un meuble ou un tapis d’occasion ? Ces réponses guident le diagnostic. Avec la photo d’un insecte ou de vos piqûres, nous confirmons la puce et chiffrons : **dès 120 € TTC** pour un appartement, sur devis pour une villa ou un local professionnel ([tarifs du traitement anti-puces](/tarifs/puces)).' },
      { t: 'L’inspection guidée par l’animal', x: 'Le technicien commence là où dort votre compagnon, puis remonte ses trajets : fauteuil préféré, tapis, rebord de fenêtre, dessous de lit, joints du plancher. Pour une villa, il visite aussi sous-sol, combles, terrasse, cabane et niche ; en immeuble, il relève tout indice de rongeur côté caves. Chez une personne sans animal, cette inspection désigne l’origine.' },
      { t: 'La pulvérisation et la vapeur', x: 'Un **insecticide professionnel associé à un régulateur de croissance** couvre sols, plinthes et tissus d’ameublement : l’adulte succombe, l’œuf et la larve ne grandissent plus. Le générateur de **vapeur sèche** prend ensuite le relais sur l’assise du canapé, les coussins et le panier. L’animal relève de son vétérinaire ; nous ajustons la date pour que son traitement et le nôtre tombent ensemble.' },
      { t: 'Deux semaines de vigilance, un an de garantie', x: 'Une quinzaine de jours durant, quelques adultes émergent encore : passez l’aspirateur quotidiennement ou un jour sur deux, évitez la serpillière détrempée et videz le réservoir hors du logement. Si l’activité dépasse **4 semaines**, l’université du Kentucky juge qu’un nouveau traitement peut être nécessaire : nous repassons alors **si besoin**, au titre de la **garantie 1 an**, attestation à l’appui pour votre bailleur ou votre syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Joinville-le-Pont (94340) : cinq appels que nous recevons',
    cas: [
      { t: 'Un chien qui ne tient plus en place après les quais', x: 'Balade quotidienne sur les berges de la Marne, puis un chien qui se mordille sans arrêt et une famille piquée aux chevilles. Le vétérinaire s’occupe du chien ; nous traitons le logement à la date de sa consultation ou le lendemain, panier, tapis, canapé et dessous de lit inclus, afin que les puces tombées au sol ne remontent pas sur lui.' },
      { t: 'Un appartement du centre, un ancien locataire qui avait un chat', x: 'Pas d’animal chez vous, un intérieur impeccable, et malgré cela des boutons dès la première semaine. Les cocons de l’occupant précédent n’attendaient qu’un nouvel arrivant. Nous traitons sols et tissus et rédigeons une attestation à envoyer au propriétaire, à qui la loi impose de louer un logement sans parasites.' },
      { t: 'Une villa de Polangis et le matou du voisin', x: 'Votre chat sort au jardin ; un autre, étranger à la maison, a élu domicile sous la terrasse ou dans la cabane. Les œufs s’accumulent dans ces coins sombres, et chaque retour à l’intérieur en rapporte. Nous traitons la villa et vous indiquons quoi dégager : dessous de terrasse, pied de haie, vieux coussins de salon de jardin, que le soleil assainira ensuite en desséchant les jeunes puces.' },
      { t: 'Le retour du mois d’août', x: 'Fermé tout l’été, le logement paraissait sain. Dès le premier soir, démangeaisons au salon puis dans la chambre : les puces attendaient, enfermées au frais. Nous traitons toutes les pièces où l’animal vivait avant le départ, sans nous limiter à celle où l’on se fait piquer, et laissons un calendrier d’aspiration pour la quinzaine suivante.' },
      { t: 'Un rez-de-chaussée sans animal, à deux pas de la rivière', x: 'Aucun chien, aucun chat, et les piqûres reviennent chaque semaine. Près des berges, un rongeur en cave ou un chat sans maître blotti sous un escalier peut tout expliquer. Nous traitons le logement, notons ce que nous observons et, s’il y a des rats ou des souris, montons une intervention de dératisation avec le syndic.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Joinville-le-Pont : propriétaire, locataire ou syndic, qui règle la note ?',
    paras: [
      'Depuis la loi du 6 juillet 1989 (article 6), un logement mis en location doit être remis **exempt de parasites et d’espèces nuisibles** ; service-public.fr compte aussi l’absence d’animaux nuisibles au nombre des conditions de décence. Des puces qui se manifestent dès la remise des clés, dans un appartement repris ou longtemps vide, sont donc en principe l’affaire du **propriétaire** : écrivez-lui rapidement, avec des photos datées.',
      'Si c’est votre propre animal qui a apporté les puces en cours de location, la dépense vous revient normalement. Tout change quand l’origine est collective : souris dans les caves, chats installés dans la cour ou le local à vélos. Le **syndic** ou le **bailleur** doit alors agir, et la désinsectisation des parties communes figure dans la liste officielle des **charges récupérables**, refacturables aux locataires.',
      'En copropriété, avertissez à la fois le gestionnaire et vos voisins de palier : désinfester un appartement pendant que le foyer d’origine prospère en cave ne sert à rien. Notre attestation énumère les pièces traitées et désigne la source présumée ; pour le détail des obligations, lisez [nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour se débarrasser des puces dans un appartement de Joinville-le-Pont ?', a: 'Le traitement d’un appartement commence à **120 € TTC**, devis gratuit compris, avant tout déplacement. Villa avec jardin, infestation ancienne ou local professionnel : nous établissons un devis adapté ([nos tarifs contre les puces](/tarifs/puces)).' },
    { q: 'Pouvez-vous intervenir en urgence à Joinville-le-Pont un soir ou un dimanche ?', a: 'Oui, notre base de Saint-Maurice touche la commune et nous travaillons sept jours sur sept, en soirée aussi. Nourrisson piqué, emménagement le lendemain : signalez-le, le créneau en tient compte.' },
    { q: 'Mon chien longe chaque jour les quais de Marne : peut-il y ramasser des puces ?', a: 'C’est possible, à l’ombre humide des talus et des buissons ou au contact d’autres chiens, nettement moins sur un quai en plein soleil, puisque le soleil dessèche les jeunes puces (NPIC). Votre vétérinaire vous conseillera la protection adaptée.' },
    { q: 'Ma maison borde le ru de Polangis : l’eau toute proche attire-t-elle les puces ?', a: 'L’eau ne crée pas de puces. En revanche, un recoin à la fois ombragé et humide (dessous de terrasse, haie dense, abri) leur convient, si un animal y dort. Dégagez ces endroits et laissez-y entrer le soleil.' },
    { q: 'Un chat errant passe ses nuits dans notre jardin de Palissy : faut-il s’inquiéter pour la maison ?', a: 'Oui : les œufs qu’il laisse là où il se couche donnent des larves, des cocons puis des adultes, que votre propre animal rentre ensuite. Évitez de le nourrir près de chez vous, fermez l’accès aux abris et prévenez la mairie si une colonie s’installe.' },
    { q: 'Je viens d’arriver dans un logement de Joinville-le-Haut et je suis piqué, sans animal : que faire ?', a: 'Soupçonnez l’occupant précédent : dans un logement vide, la sortie des puces peut attendre l’arrivée de quelqu’un (université du Kentucky). Photos des piqûres, état des lieux sous la main, courrier au propriétaire, puis appelez-nous.' },
    { q: 'Notre villa, ancienne maison de week-end, garde un plancher en bois : se traite-t-il à part ?', a: 'Il demande de la minutie : le produit doit atteindre chaque joint et le pied des plinthes, où logent œufs, larves et cocons. Ensuite, quinze jours durant, passez l’embout plat de l’aspirateur dans les rainures, un jour sur deux au moins.' },
    { q: 'Les caves de notre immeuble du quai de la Marne ont des puces : qui doit s’en charger ?', a: 'Les caves sont des parties communes : le syndic ou le bailleur doit faire rechercher la source (rongeur, chat réfugié) et traiter. Envoyez-lui un écrit illustré. Si votre appartement est touché, il fait l’objet d’un traitement distinct.' },
    { q: 'À Joinville-le-Bas, notre chat dort dans la cabane du jardin : faut-il la traiter aussi ?', a: 'Oui, dès lors qu’il y passe du temps : coussins, couverture et plancher de la cabane conservent œufs et cocons. Nous l’ajoutons au devis. Sortez les vieux tissus et ouvrez largement pour faire entrer la lumière.' },
    { q: 'Notre chat ne quitte jamais notre appartement des bords de Marne : comment a-t-il attrapé des puces ?', a: 'Plusieurs voies existent sans sortie : puces d’un ancien occupant, meuble d’occasion, rongeur dans l’immeuble, autre animal du foyer. Le vétérinaire soigne le chat pendant que nous traitons l’appartement, pour rompre le cycle des deux côtés.' },
    { q: 'Notre maison joinvillaise reste close plusieurs mois par an : comment rouvrir sans puces ?', a: 'Au départ, aspirez chaque pièce, lavez à 60 °C le couchage de l’animal et sortez le sac. Au retour, recommencez le premier jour, car une puce formée tient jusqu’à un an dans son cocon au frais (université de Californie). Si les piqûres persistent, appelez-nous.' },
    { q: 'Le froid de l’hiver fait-il disparaître les puces d’une maison chauffée ?', a: 'Non : la durée du cycle varie avec la chaleur et l’humidité, et des sols chauffés entretiennent l’activité toute l’année. Une infestation de décembre se traite comme une infestation estivale.' },
    { q: 'Faut-il d’abord traiter l’animal ou le logement ?', a: 'Les deux à la fois, ou à un jour ou deux d’écart. L’animal soigné seul se réinfeste sur le sol ; le logement traité seul reçoit de nouvelles puces par l’animal. Le vétérinaire choisit le produit, nous nous calons sur sa date.' },
    { q: 'Quand peut-on rentrer à la maison après la pulvérisation ?', a: 'Après séchage complet du produit sur les sols et les tissus ; le technicien vous donne l’horaire selon la formule utilisée. D’ici là, l’animal est confié à des proches, l’aquarium couvert avec sa pompe coupée, et les petits ne jouent pas au sol.' },
    { q: 'Une semaine après le traitement, je vois encore quelques puces : est-ce normal ?', a: 'Oui : les puces formées avant notre venue quittent leurs cocons pendant une quinzaine de jours (université de Californie). Continuez l’aspiration. Au-delà d’un mois, prévenez-nous : nous revenons si besoin, garantie à l’appui.' },
    { q: 'Mon chat a un ténia : les puces peuvent-elles en être la cause ?', a: 'Oui : **Dipylidium caninum** se transmet quand l’animal avale une puce, plus rarement quand un enfant en avale une. Pour l’animal, c’est le vétérinaire qui tranche ; pour l’enfant, consultez un médecin ou un pharmacien. Éliminer les puces du logement interrompt la chaîne.' },
    { q: 'Puis-je déclencher un fumigène du commerce avant votre passage ?', a: 'Nous vous le déconseillons, l’université du Kentucky ne le recommandant pas contre les puces. Notre traitement cible directement les sols, les plinthes et les tissus, là où se développent larves et cocons.' },
    { q: 'Comment être sûr qu’il s’agit de puces et non d’un autre insecte ?', a: 'Des piqûres groupées sur le bas des jambes orientent vers la puce. Une photo de l’insecte permet de trancher : nous l’identifions gratuitement, et notre **exterminateur** prévoit le bon traitement. Notre outil [identifier un nuisible](/identifier-nuisible) peut vous mettre sur la piste.' },
    { q: 'Travaillez-vous aussi autour de Joinville-le-Pont ?', a: 'Oui. Joinville touche [Saint-Maurice](/puces/saint-maurice), siège de notre base, et le [12e arrondissement de Paris](/puces/paris-12) par le bois de Vincennes. Nous allons aussi, en suivant la Marne, à [Saint-Maur-des-Fossés](/puces/saint-maur-des-fosses), [Champigny-sur-Marne](/puces/champigny-sur-marne) ou [Nogent-sur-Marne](/puces/nogent-sur-marne), et dans tout le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Que m’envoyer pour obtenir un prix sans visite ?', a: 'Par WhatsApp ou au **07 68 07 72 19** : une photo de l’insecte si possible, de vos piqûres, du panier et du revêtement de sol, avec la surface, le type de logement (appartement ou villa) et votre quartier. Le chiffrage est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_J,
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
      titre: 'Se débarrasser des puces à Joinville-le-Pont (94340) : sept repères',
      points: [
        '**Tarif** : dès 120 € TTC le traitement anti-puces d’un appartement, devis pour une villa ou un local ([détail des prix](/tarifs/puces)).',
        '**Le sol avant l’animal** : 95 puces sur 100 vivent dans le logement.',
        '**Une source à identifier** : animal, ancien occupant, maison close, rongeur ou chat errant près de l’eau.',
        '**Sols et tissus** pulvérisés avec un régulateur de croissance, panier et canapé à la vapeur sèche.',
        '**Le vétérinaire** traite l’animal à la même date.',
        '**Quinze jours d’aspiration** ensuite, second passage si besoin, garantie 1 an.',
        '**Urgence** : 7j/7, en soirée et le week-end, depuis Saint-Maurice ; véhicule banalisé à la demande.',
      ],
    },
    barometre: 'Dimensions, saut, ponte, durée du cycle : chaque donnée chiffrée de cette page provient d’une source publique citée plus bas. Pour comprendre les étapes de la vie de l’insecte, voyez [le cycle de vie de la puce](/blog/cycle-de-vie-puce), puis notre page [traitement des puces en Île-de-France](/services/puces).',
    interventionNote: 'Habitudes, stades, idées reçues : tout est rassemblé dans [les puces, tout savoir](/blog/puces-tout-savoir). Encore un doute sur l’insecte ? [Identifier un nuisible](/identifier-nuisible) pose les bonnes questions pour vous.',
    methodes: {
      titre: 'Pulvérisation, vapeur, aspiration : l’élimination des puces à Joinville-le-Pont',
      intro: 'Chaque stade a sa cachette, chaque outil sa cible. Aucun ne suffit isolément : c’est l’assemblage qui vient à bout de l’infestation.',
      items: [
        { t: 'Pulvérisation avec régulateur de croissance', x: 'Appliquée au sol, aux plinthes et aux tissus par un technicien Certibiocide, elle tue les adultes et stoppe la croissance des œufs et des larves.' },
        { t: 'Vapeur sèche', x: 'Brûlante et presque sans eau, elle traite canapé, coussins et panier sans produit, en appui de la pulvérisation.' },
        { t: 'Aspirateur', x: 'Il avale neuf œufs sur dix d’une moquette, mais à peine une larve sur quatre : précieux avant comme après, insuffisant à lui seul.' },
        { t: 'Lavage à 60 °C', x: 'Plaids, draps, housses et coussin du panier passent en machine à 60 °C avant notre arrivée ; le canapé et les coussins passent à la vapeur.' },
        { t: 'Pas de fumigène', x: 'Déconseillé contre les puces par l’université du Kentucky ; nous préférons viser précisément les zones où se cachent larves et cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation vous apporte contre les puces à Joinville-le-Pont',
      items: [
        { t: 'Le tarif d’abord', x: 'Dès 120 € TTC pour un appartement, chiffrage gratuit sur photo pour une villa ou un commerce, avant tout déplacement.' },
        { t: 'Une enquête sur l’origine', x: 'Sans source trouvée, l’infestation repart : animal, bail récent, logement fermé, rongeurs, chat errant ou meuble chiné, nous passons tout en revue.' },
        { t: 'Toutes les pièces concernées', x: 'Chaque pièce que traverse l’animal, ses couchages et les tissus, au-delà de la seule chambre où l’on se réveille piqué.' },
        { t: 'Certibiocide', x: 'Des produits professionnels autorisés, maniés par des techniciens certifiés qui vous expliquent quoi faire avec enfants et animaux.' },
        { t: 'Discrétion', x: 'Un véhicule banalisé si vous le demandez : personne dans la rue ne saura pourquoi nous sommes là.' },
        { t: 'Engagement écrit', x: 'Garantie 1 an, nouveau passage si besoin, attestation remise pour le propriétaire ou le syndic.' },
      ],
    },
    attente: {
      titre: 'Préparer votre logement de Joinville-le-Pont avant le traitement des puces',
      faire: [
        'Passer l’**aspirateur** sur chaque sol, plinthe, canapé, sous chaque lit, et sortir le **sac** fermé du logement.',
        'Laver à **60 °C** couverture et coussin du panier, plaids, draps et housses.',
        'Prendre date chez le **vétérinaire** pour le même jour que notre passage.',
        'Ramasser tout ce qui traîne **par terre** : jouets, chaussures, sacs, linge.',
        'Photographier **l’insecte**, vos **piqûres** ou le couchage de l’animal pour le chiffrage.',
      ],
      eviter: [
        'Déclencher un **fumigène** ou vider une bombe insecticide.',
        'Passer une **serpillière trempée** juste avant notre venue.',
        'Déménager le panier dans une **autre pièce**, ce qui élargit la zone infestée.',
        'Oublier l’**animal** en misant tout sur le logement.',
        'Ranger les textiles douteux dans la **cabane de jardin** ou la cave : les puces vous y attendront.',
      ],
      note: 'Vous êtes piqué sans avoir d’animal ? Notre article [puces à la maison sans animal](/blog/puces-maison-sans-animal) passe en revue les causes possibles, puis envoyez-nous une photo.',
    },
    tarifsIntro: 'À Joinville-le-Pont, la somme dépend de la surface, des pièces occupées par l’animal, de la nature du sol et, pour une villa, du jardin et de ses dépendances. Nous l’annonçons avant de venir, à partir d’une photo ou d’un simple appel.',
    garantie: {
      titre: 'Des puces encore là après le traitement à Joinville-le-Pont ? Notre garantie',
      paras: [
        'Croiser une puce ou deux la semaine suivante est attendu : les adultes formés avant notre passage sortent de leurs cocons une quinzaine de jours durant, et l’université du Kentucky précise que quelques-unes peuvent subsister plusieurs semaines.',
        'Passé **un mois**, une activité persistante peut justifier un nouveau traitement. La **garantie d’un an** couvre ce retour, précédé d’une recherche de la cause : animal resté sans soin, rongeurs, chat errant, pièce oubliée.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs et professionnels de Joinville-le-Pont : les puces à l’échelle d’un bâtiment',
      intro: 'Une source collective contamine plusieurs foyers à la fois. Chaque intervention se conclut par un compte rendu et une attestation.',
      items: [
        { t: 'Syndics de copropriété', x: 'Caves, cours, locaux : enquête sur l’origine (rongeurs, chats), traitement des parties communes et des appartements touchés, coordination avec la dératisation.' },
        { t: 'Bailleurs', x: 'Désinsectisation d’un logement libre avant l’entrée du locataire suivant, si le précédent avait un animal, attestation jointe au dossier.' },
        { t: 'Établissements du bord de l’eau', x: 'Si des chats ou des rongeurs rôdent près des réserves et des terrasses : inspection et traitement des puces sur devis, en dehors des heures d’ouverture.' },
        { t: 'Métiers de l’animal', x: 'Salon de toilettage, pension, refuge : suivi régulier des sols et des tissus, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage à Joinville-le-Pont : tenir les puces à distance',
      items: [
        { t: 'Un animal suivi', x: 'Une protection antiparasitaire définie avec le vétérinaire et renouvelée comme il l’indique.' },
        { t: 'Des sols aspirés', x: 'Un passage régulier sur sols, plinthes et canapé enlève les œufs avant leur éclosion.' },
        { t: 'Un couchage propre', x: 'Couverture et coussin du panier en machine à 60 °C, à fréquence régulière.' },
        { t: 'Un jardin aéré', x: 'Dessous de terrasse, pied de haie, cabane : dégagez les recoins où dorment les chats, le soleil y desséchera les jeunes puces.' },
        { t: 'Des caves surveillées', x: 'Signalez au syndic ou au propriétaire la moindre trace de rat ou de souris : une colonie peut faire monter des puces dans les étages.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Joinville-le-Pont (94340) : notre société de désinsectisation répond 7j/7',
      paras: [
        'Bébé criblé de piqûres, entrée dans les lieux impossible, parent âgé privé de sommeil : nous classons ces appels comme des **urgences** et les traitons en priorité, soirs et week-ends inclus.',
        'Écrivez-nous sur WhatsApp, photo jointe, ou composez le **07 68 07 72 19** : vous repartez avec un prix et une heure de passage. Notre **exterminateur de puces** quitte Saint-Maurice avec pulvérisateur et générateur de vapeur, pour traiter tout le logement en une visite.',
      ],
    },
    mairieNote: 'À Joinville-le-Pont, si des puces proviennent de rongeurs ou de chats errants installés dans les parties communes, c’est au **syndic** ou au **bailleur** qu’il faut s’adresser en premier. Pour des animaux errants sur les berges ou la voie publique, ou quand la salubrité de l’immeuble est menacée, adressez-vous à la mairie.',
  },
}

export default fiche
