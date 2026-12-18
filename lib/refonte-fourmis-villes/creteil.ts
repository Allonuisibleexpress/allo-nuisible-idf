// Fourmis à Créteil : page modèle de la refonte des pages fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/creteil.txt (Wikipédia).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94028', 'Créteil')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Une file de fourmis noires qui traverse le plan de travail jusqu’au sucrier, de minuscules fourmis jaunes dans la salle de bains d’un immeuble chauffé, des fourmis ailées au printemps, de la sciure sous une poutre près de la Marne : à Créteil, chaque situation renvoie à une espèce différente. Nous l’identifions, remontons la piste, puis visons la reine avec un appât adapté.',
  societe: {
    titre: 'Société de désinsectisation à Créteil (94000) : des fourmis entre Marne, lac et immeubles chauffés',
    paras: [
      'Préfecture du Val-de-Marne, Créteil compte 93 397 Cristoliens pour **11,42 km²**, soit **8 179 habitants au km²** (recensement Insee). Le terrain est plat, entre la vallée de la Seine et la **Marne**, qui borde la ville à l’est et y dessine son ultime méandre avant le confluent. Au sud-ouest, un **lac** a remplacé une ancienne sablière au milieu des années 1970. Pour les fourmis, cela fait deux mondes : dehors, berges, pelouses, jardins familiaux et terrasses ; dedans, des immeubles chauffés tout l’hiver.',
      'Les fourmis qui courent sur l’évier ne sont que des ouvrières en mission, entre une source de sucre ou de gras et un nid invisible : sous une dalle, dans le joint d’un seuil, derrière une plinthe, au creux d’une boiserie humide. La reine ne quitte jamais ce nid. Notre **société de désinsectisation** ne cherche donc pas à tuer le plus de fourmis possible : elle cherche par où elles entrent, quelle espèce c’est, et comment faire porter un appât jusqu’à la reine.',
      'Notre base est à **Saint-Maurice**, à quelques kilomètres au nord ; par l’A86 et ses échangeurs de l’Échat, du Centre et des Bordières, nous gagnons n’importe quel quartier, y compris le soir et le dimanche. À Créteil, nous traitons aussi les [souris](/souris/creteil), les [puces](/puces/creteil), les [punaises de lit](/punaises-de-lit/creteil), les [nids de guêpes](/destruction-nid-guepes/creteil) et les rats ([dératisation à Créteil](/deratisation/creteil)).',
    ],
  },
  chiffres: [
    { valeur: '8 179 hab/km²', texte: 'à Créteil : des logements serrés les uns contre les autres, où une piste de fourmis gagne l’appartement voisin par un passage de tuyau ou une fente de cloison.', source: GEO },
    { valeur: '20 ans', texte: 'environ : la durée de vie d’une reine de fourmi noire des jardins, avec un record de 28 ans et 8 mois en laboratoire. Tant qu’elle pond, les ouvrières tuées sont remplacées : c’est elle qu’il faut atteindre.', source: WIKI_LASIUS },
    { valeur: '5 à 10 jours', texte: 'pour voir nettement moins de fourmis après la pose d’un appât, selon l’université de Californie. L’élimination de la colonie entière peut demander plusieurs semaines : la patience fait partie du traitement.', source: UC_IPM_FOURMIS },
    { valeur: '1,5 à 2,5 mm', texte: 'la taille d’une ouvrière de fourmi pharaon, jaune pâle. Cette espèce vit toute l’année dans les bâtiments chauffés : une piste active en janvier dans un appartement doit la faire soupçonner.', source: WIKI_PHARAON },
  ],
  quartiers: {
    titre: 'Fourmis à Créteil : des îles de la Marne au Mont-Mesly, cinq terrains bien distincts',
    intro: 'Créteil est découpée en **vingt quartiers**. Pour une fourmi, le nom du quartier importe peu : ce qui compte, c’est ce qu’elle y trouve, de la terre et des dalles pour nicher, de l’humidité, du bois, de la chaleur, des miettes. Voici cinq secteurs, cinq problèmes différents.',
    zones: [
      {
        nom: 'Les îles de la Marne : Brise-Pain, ses haies et ses jardins familiaux',
        texte: 'Sur l’**île Brise-Pain**, des rues bordées de haies mènent aux **jardins familiaux**, le long du **bras du Chapitre** et du **bras Sainte-Catherine**. Terre meuble et tas de déchets verts conviennent à la fourmi noire des jardins, qui aère le sol et recycle les débris : nous ne la traitons que si elle gagne un abri, un garage ou la maison. Une palissade ou un abri en bois qui reste humide au bord de l’eau mérite en revanche un coup d’œil : c’est le terrain de la charpentière.',
        photo: photoVille('creteil', 'rue-de-l-ecluse.jpg', 'La rue de l’Écluse bordée de haies et de clôtures sur l’île Brise-Pain à Créteil', 'La **rue de l’Écluse**, sur l’île Brise-Pain : haies, clôtures et jardins, où les fourmis ne posent problème que si elles entrent dans la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_%C3%89cluse_-_Cr%C3%A9teil_(FR94)_-_2021-02-25_-_1.jpg'),
      },
      {
        nom: 'L’île de loisirs et les terrasses du bord du lac',
        texte: 'Autour du **lac**, les prairies de l’île de loisirs, les allées pavées et les terrasses du **Front de Lac** offrent aux fourmis des gazons des milliers de joints où nicher. Elles restent en général dehors ; les ennuis commencent en rez-de-jardin, quand une colonie installée sous la terrasse trouve la porte-fenêtre. Côté **Pointe du Lac**, où s’arrête la ligne 8 et d’où part le Câble 1, les jardinières de pied d’immeuble servent aussi de point de départ aux pistes.',
        photo: photoVille('creteil', 'lac-ile-de-loisirs.jpg', 'Prairie de l’île de loisirs du lac de Créteil', 'Les **prairies de l’île de loisirs** du lac : sous les pelouses et les dalles voisines, les fourmis des gazons attendent le premier seuil mal joint.', 'Sebfun', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Cr%C3%A9teil_parc_du_lac.jpg'),
      },
      {
        nom: 'La colline du Mont-Mesly et ses tours',
        texte: 'Urbanisé dès **1955**, le **Mont-Mesly**, plus haut relief de la commune, alterne immeubles, dalles et pentes boisées. Deux cas s’y présentent. Au rez-de-chaussée, la fourmi noire des jardins entre depuis les pelouses par les joints du sol. Dans les étages, une fourmi minuscule et jaune pâle n’a pas grimpé du dehors : elle vit dans le bâtiment, au chaud, et c’est en général la pharaon. Ces deux espèces n’appellent pas le même produit, d’où l’identification avant tout traitement.',
        photo: photoVille('creteil', 'mont-mesly-ile-de-loisirs.jpg', 'Arbres en pente et tours à l’horizon vus depuis l’île de loisirs vers le Mont-Mesly à Créteil', 'Les pentes boisées et les **tours du Mont-Mesly** : dans les étages chauffés, une fourmi jaune pâle vient du bâtiment, pas de la pelouse.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mont_Mesly_@_%C3%8Ele_de_loisirs_de_Cr%C3%A9teil_01.jpg'),
      },
      {
        nom: 'Autour de Henri-Mondor : l’Échat et le campus',
        texte: 'Le quartier de l’**Échat**, desservi par le métro depuis 1973, s’organise autour du **CHU Henri-Mondor** ; une station plus loin, l’arrêt **Université** dessert le campus de l’université Paris-Est Créteil. Grands bâtiments chauffés en continu, résidences, studios avec kitchenette : c’est le type de bâti où peut s’installer la pharaon, qui vit dans les immeubles, les hôpitaux et les résidences chauffés. Des fourmis de deux millimètres près d’un point d’eau ? Prévenez le gestionnaire et envoyez-nous une photo.',
        photo: photoVille('creteil', 'hopital-henri-mondor.jpg', 'Le bâtiment principal de l’hôpital Henri-Mondor à Créteil', 'Le **CHU Henri-Mondor**, à l’Échat : alentour, résidences et logements étudiants chauffés, le genre de bâtiment qui oblige à bien identifier une fourmi minuscule.', 'Sam67fr', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:Creteil_-_Hopital_Henri_Mondor.jpg'),
      },
      {
        nom: 'Maisons anciennes : du vieux village aux avenues pavillonnaires',
        texte: 'Le **Vieux Créteil** garde le plan du village médiéval, une étoile à cinq branches autour de l’église Saint-Christophe et du colombier. Avec les avenues pavillonnaires, c’est le domaine des **maisons anciennes** : poutres, planchers, cadres de fenêtres, vérandas, appentis. Une boiserie qui a pris l’eau, une gouttière qui fuit contre un linteau ou un poteau planté à même la terre suffisent à attirer la charpentière ; un petit tas de sciure au pied du bois la trahit.',
        photo: photoVille('creteil', 'avenue-de-ceinture.jpg', 'Une maison en briques derrière un mur de pierre et une grille avenue de Ceinture à Créteil', 'Une **maison en briques avenue de Ceinture** : dans le bâti ancien, on inspecte poutres, seuils et vérandas, où la charpentière cherche le bois humide.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_71_Avenue_Ceinture_-_Cr%C3%A9teil_(FR94)_-_2021-02-25_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle fourmi avez-vous à Créteil ? 4 espèces à comparer avant le traitement',
    intro: 'Derrière le mot « fourmis » se cachent des insectes qui ne vivent ni ne mangent au même endroit : l’appât qui attire l’une peut laisser l’autre indifférente. Comparez taille et couleur avec ces photos, une pièce de monnaie à côté pour l’échelle.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Ouvrière de **3 à 5 mm**, brun-noir. Sa colonie compte **5 000 à 15 000 individus** selon la saison, et sa reine vit **une vingtaine d’années**. Elle niche dehors, dans la pelouse, sous une dalle ou dans une jardinière, et entre chercher du sucre en file indienne. C’est la fourmi des cuisines de rez-de-chaussée et des maisons avec jardin, du lac aux bords de Marne.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : celle des files vers le sucrier, des terrasses du Front de Lac aux potagers de l’île Brise-Pain.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Ouvrière de **1,5 à 2,5 mm**, **jaune pâle**, presque invisible sur un carrelage clair. Elle ne vit pas au jardin mais toute l’année dans les **bâtiments chauffés** (immeubles, hôpitaux, résidences), près des points d’eau, dans les cloisons et les gaines. Une bombe tue les ouvrières visibles sans atteindre le nid : seul un appât adapté en vient à bout.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon**, jaune pâle et minuscule : dans une tour du Mont-Mesly ou une résidence de l’Échat, elle vient du bâtiment lui-même.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'La géante : ouvrière de **7 à 15 mm**, reine d’environ **19 mm**. Elle ne mange pas le bois, elle le creuse pour y loger son nid, et choisit du **bois humide ou déjà abîmé**. Ses ailés essaiment surtout en **mai et juin**, parfois jusqu’en août. De la sciure au pied d’une poutre, d’un chambranle ou d’une terrasse en bois est le signe à ne pas ignorer.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sa présence dans une maison du Vieux Créteil signale presque à coup sûr un bois humide quelque part.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Petite fourmi **brun foncé** des pelouses, des **dalles** et des **pavés**. Elle creuse sous les terrasses et entre les joints, d’où les petits monticules de sable fin sur les allées. Elle ne pose problème que lorsqu’elle trouve un seuil ou une fissure pour entrer, en rez-de-jardin ou dans une véranda.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : petite et brun foncé, elle niche sous les dalles et les pavés des terrasses cristoliennes.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Créteil au fil de l’année : essaimages, hiver chauffé et maisons qui ont connu l’eau',
    paras: [
      'Au **printemps** et en **été** apparaissent des fourmis ailées : ce sont les reines et les mâles qui quittent la colonie pour essaimer, surtout entre **mai et juin** chez la charpentière. Une nuée devant une fenêtre, près du lac ou d’un jardin, ne prouve pas que le nid est chez vous. Des ailés qui sortent d’une plinthe ou d’un placard, à l’intérieur, signalent au contraire un nid dans le logement : photographiez-les et gardez-en quelques-uns dans un bocal ([fourmis volantes dans la maison](/blog/fourmis-volantes-maison)).',
      'Météo-France classe Créteil en climat **océanique altéré**, aux hivers froids. Les fourmis des pelouses se font discrètes à la mauvaise saison. Dans un immeuble chauffé, rien ne s’arrête : une piste active en décembre ou en janvier, en étage, oriente vers une espèce installée dans le bâtiment, comme la pharaon, plutôt que vers la fourmi du square d’en bas.',
      'La Marne a marqué l’histoire de la ville par ses crues, en **1910**, en **1955** ou encore en **1970**, et c’est en prévision d’une crue centennale que le lac a été aménagé. Près des berges, un plancher bas, une poutre de cave ou un seuil qui ont déjà pris l’eau restent des bois fragiles, ce que cherche justement la charpentière. Nous y inspectons boiseries basses, pieds de murs et zones de condensation, puis indiquons ce qu’il faut assécher ou remplacer.',
      'Côté jardins, la ville a une vieille tradition de culture : vignes du Mont-Mesly au Moyen Âge, maraîchage dans la plaine au XIXe siècle, jardins familiaux aujourd’hui. Au potager, les fourmis ont leur utilité : le traitement anti-fourmis ne se justifie que si elles entrent dans la maison ou abîment quelque chose. Le geste le plus utile ne coûte rien : éloigner des murs paillage, jardinières et végétation, qui servent de pont jusqu’aux fenêtres.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Créteil (94000) : de la piste jusqu’à la reine, en 4 étapes',
    etapes: [
      { t: 'L’espèce sur photo', x: 'Envoyez une photo nette, une pièce de monnaie à côté. Taille et couleur nous disent s’il s’agit d’une fourmi des jardins, d’une pharaon, d’une charpentière ou d’une fourmi des gazons. Le prix vous est annoncé d’emblée : **dès 120 € TTC** en appartement ; maison, jardin ou local sur devis ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'La piste et l’entrée', x: 'Sur place, le technicien suit les ouvrières jusqu’à leur point d’entrée : fente de plinthe, joint de carrelage, passage de tuyau sous l’évier, prise électrique, seuil de porte-fenêtre. Dehors, il cherche le nid sous les dalles, au pied des murs, dans les jardinières ou dans une boiserie.' },
      { t: 'L’appât qui va au nid', x: 'Nous posons un **gel appât professionnel choisi pour l’espèce**, en petites touches sur le trajet des fourmis. Les ouvrières le rapportent au nid et le partagent jusqu’à la reine. Quand le nid est accessible, dehors ou dans une boiserie, nous le traitons de façon ciblée. Nos techniciens sont certifiés **Certibiocide**.' },
      { t: 'Colmatage, contrôle, garantie', x: 'Les entrées repérées sont bouchées ou signalées. Le résultat est en général visible sous **48 h**, mais la colonie entière peut demander plusieurs semaines. Nous contrôlons, avec un second passage si besoin. **Garantie 1 an**, attestation remise au besoin à votre propriétaire, à votre syndic ou à un inspecteur d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Créteil (94000) : cinq situations et ce que nous y faisons',
    cas: [
      { t: 'La file noire vers le sucrier, en rez-de-jardin', x: 'En rez-de-jardin près du lac, des fourmis noires traversent la cuisine chaque après-midi. Le nid est dehors, sous les dalles. Appât sur la piste et devant le seuil, porte-fenêtre calfeutrée, et nous vous montrons quel bac à plantes sert de relais.' },
      { t: 'Des fourmis minuscules et jaunes dans un immeuble chauffé', x: 'Elles sortent autour du lavabo, d’une prise, d’un radiateur, et reviennent malgré les bombes. C’est le profil de la pharaon. Nous traitons au gel, sans pulvérisation, qui ne toucherait que les ouvrières visibles, et vous disons quoi signaler au syndic si vos voisins en voient aussi.' },
      { t: 'Des ailés qui sortent d’une plinthe au printemps', x: 'En mai, des fourmis ailées apparaissent dans le séjour, toujours au même endroit. Le nid est dans la maison : sous un plancher, derrière un doublage, dans un encadrement. Nous identifions l’espèce, trouvons la cavité et traitons à cet endroit précis.' },
      { t: 'De la sciure sous une poutre, dans une maison ancienne', x: 'Un petit tas de copeaux fins au pied d’un poteau de véranda ou d’une solive de cave, et de grosses fourmis sombres alentour : la charpentière creuse un bois humide. Nous traitons le nid dans la boiserie, puis vous indiquons d’où vient l’eau (gouttière, condensation, remontée par le sol), car sans bois sain elle reviendra.' },
      { t: 'Une terrasse ou un potager envahi', x: 'Monticules de sable entre les pavés, pistes sur la table de jardin : nous vérifions d’abord qu’elles gênent vraiment, car au jardin elles aèrent la terre. Nous agissons quand elles entrent dans la maison, un abri ou une terrasse en bois, avec un appât plutôt qu’un produit répandu au sol.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Créteil : qui paie le traitement, locataire, propriétaire ou copropriété ?',
    paras: [
      'Selon l’article 6 de la loi du 6 juillet 1989, le logement loué doit être **décent**, ce qui suppose l’absence d’animaux nuisibles et de parasites (service-public.fr). Si les fourmis étaient déjà là à votre arrivée, ou si elles profitent d’un défaut du bâtiment, comme une boiserie pourrie ou des joints ouverts, la prise en charge revient en principe au **propriétaire**. Écrivez-lui avec photos et dates.',
      'Si l’invasion est apparue en cours de bail et reste limitée à votre cuisine, le traitement est en général à la charge du locataire, comme l’entretien courant. Lorsque plusieurs appartements d’une résidence sont touchés, ce qui peut arriver avec la pharaon, ou que les fourmis sortent des parties communes, c’est au **syndic** ou au **bailleur** de commander une intervention d’ensemble ; son coût pour les parties communes peut ensuite figurer dans les charges locatives.',
      'Propriétaire d’une maison, vous réglez vous-même le traitement ; un commerce alimentaire doit prouver qu’il maîtrise les nuisibles. Notre attestation précise l’espèce, les zones traitées et les entrées repérées, de quoi appuyer une demande auprès d’un propriétaire ou d’un syndic ([qui paie les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement anti-fourmis dans un appartement à Créteil ?', a: 'À partir de **120 € TTC** pour un appartement. Une maison avec jardin, une terrasse, une copropriété ou un commerce sont chiffrés sur devis gratuit, établi d’après vos photos et avant que nous nous déplacions ([nos tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'J’habite en étage dans une tour du Mont-Mesly : comment des fourmis arrivent-elles si haut ?', a: 'Si elles sont minuscules et jaune pâle, elles ne sont sans doute pas montées du square : la pharaon vit dans les bâtiments chauffés, dans les cloisons et les gaines, et circule d’un logement à l’autre. Si elles sont noires et plus grandes, cherchez une jardinière ou un balcon fleuri qui sert de relais. Une photo suffit pour trancher.' },
    { q: 'Je loge dans une résidence près de l’Échat et je vois de toutes petites fourmis autour du lavabo : que faire ?', a: 'Ne pulvérisez rien : un spray tue quelques ouvrières et laisse le nid intact. Prévenez le gestionnaire par écrit et envoyez-nous une photo. Si c’est une pharaon, le traitement se fait au gel, idéalement dans tous les logements touchés en même temps.' },
    { q: 'Étudiant près de la station Université, j’ai des fourmis dans ma kitchenette : qui prévenir ?', a: 'Le propriétaire ou le gestionnaire de la résidence, par écrit, avec photos. En attendant, fermez sucre et biscuits dans des boîtes hermétiques. Si vous payez vous-même, un studio se traite **dès 120 € TTC**.' },
    { q: 'Des fourmis dans plusieurs appartements de notre copropriété du Nouveau Créteil : qui organise le traitement ?', a: 'Le **syndic**, à la demande des copropriétaires. Traiter un logement isolé quand la colonie circule dans les gaines revient à déplacer le problème chez le voisin. Nous proposons une intervention groupée, appartement par appartement puis dans les parties communes, avec une attestation pour chaque logement.' },
    { q: 'Faut-il traiter les fourmis de notre parcelle aux jardins familiaux de l’île Brise-Pain ?', a: 'En général non. Selon l’université du Kentucky, les fourmis aèrent le sol et recyclent les débris : on n’intervient que si elles entrent dans un bâtiment ou abîment quelque chose. Surveillez plutôt les bois de l’abri : s’ils restent humides et que de la sciure apparaît, faites-nous signe.' },
    { q: 'Ma maison près des bords de Marne a déjà subi une inondation : risque-t-elle les fourmis charpentières ?', a: 'Le risque existe : la charpentière choisit le **bois humide ou abîmé** pour creuser son nid. Contrôlez planchers bas, poutres de cave, seuils et pieds de poteaux. Le signe à repérer est un petit tas de sciure fine au pied d’une boiserie, avec de grosses fourmis sombres de 7 à 15 mm.' },
    { q: 'Des fourmis volantes autour de chez moi près du lac en juin : faut-il s’inquiéter ?', a: 'Pas forcément. Ce sont des reines et des mâles qui quittent leur colonie pour essaimer, et ils peuvent venir des pelouses voisines. Inquiétez-vous s’ils sortent de l’intérieur du logement, d’une plinthe ou d’un placard, plusieurs jours de suite : le nid est alors chez vous.' },
    { q: 'Ma terrasse dallée au Front de Lac se couvre de petits tas de sable : ce sont des fourmis ?', a: 'Sans doute une colonie installée sous les dalles, fourmi des gazons ou fourmi noire des jardins, qui rejette le sable de ses galeries. Tant qu’elle reste dehors, un coup de balai suffit. Si elle passe sous la porte-fenêtre, nous posons l’appât devant le seuil et calfeutrons les joints.' },
    { q: 'Traitez-vous les commerces et restaurants de Créteil Soleil et du centre ?', a: 'Oui. Le règlement (CE) 852/2004 sur l’hygiène alimentaire oblige les exploitants à maîtriser les nuisibles. Notre exterminateur vient hors des heures d’ouverture, en véhicule banalisé si vous le souhaitez, y compris en urgence avant un contrôle, et laisse une attestation pour les services d’hygiène.' },
    { q: 'Pouvez-vous intervenir en urgence un dimanche ou en soirée à Créteil ?', a: 'Nous travaillons tous les jours, dimanches et soirées compris ; une chambre de bébé envahie passe devant. Un appel au **07 68 07 72 19** ou une photo par WhatsApp suffit pour fixer un créneau.' },
    { q: 'Pourquoi les fourmis reviennent-elles quand je les tue avec une bombe ou un fumigène ?', a: 'Parce que le spray ne tue que les ouvrières qu’il touche, sans atteindre le nid (université de Californie), et que les diffuseurs automatiques n’atteignent pas les insectes cachés (université du Kentucky). La reine continue de pondre. Pire, un insecticide sur la piste fait bouder l’appât que nous posons ensuite.' },
    { q: 'Au bout de combien de temps ne voit-on plus de fourmis ?', a: 'Le résultat est en général visible sous **48 h**. L’université de Californie compte 5 à 10 jours pour une baisse nette avec un appât, et plusieurs semaines pour l’élimination de la colonie entière. Voir des fourmis sur le gel les premiers jours est bon signe : elles le transportent au nid.' },
    { q: 'Que dois-je faire, et ne pas faire, pendant que l’appât agit ?', a: 'Ne lavez pas la piste et ne pulvérisez rien dessus : les ouvrières doivent continuer à venir chercher le gel, que vous ne déplacez pas. Rangez en revanche sucre, miel, fruits et croquettes, pour que l’appât reste leur seule nourriture.' },
    { q: 'Le gel est-il accessible aux enfants et aux animaux ?', a: 'Nous le posons en très petites quantités, dans des fentes, derrière les appareils ou dans des boîtiers, hors de portée. Signalez-nous dès l’appel la présence d’un bébé, d’un chat ou d’un chien : le technicien adapte les emplacements et vous les montre en partant.' },
    { q: 'Comment distinguer une fourmi charpentière d’une fourmi noire des jardins ?', a: 'Par la taille d’abord : 7 à 15 mm pour une ouvrière charpentière, 3 à 5 mm pour la fourmi noire des jardins. La première laisse de la sciure près du bois qu’elle creuse ; la seconde trace des pistes vers le sucre. Notre page sur [les espèces de fourmis](/fourmis) montre les différences en photos.' },
    { q: 'Petites bêtes dans la cuisine : fourmis ou jeunes cafards ?', a: 'Une fourmi a une taille très fine entre le thorax et l’abdomen, des antennes coudées, et avance en file. Un jeune cafard est plus large, sans taille marquée, et court se cacher dès qu’on allume. Si c’est un cafard, le traitement est différent : voir notre page [cafards à Créteil](/cafards/creteil).' },
    { q: 'Quelle garantie après le traitement des fourmis ?', a: 'Une **garantie d’un an** : si la même espèce revient dans les zones traitées, nous revenons constater et compléter le traitement. Elle suppose de ne pas pulvériser d’insecticide sur l’appât et de nous prévenir dès les premières fourmis.' },
    { q: 'Intervenez-vous dans les villes voisines de Créteil ?', a: 'Nos équipes couvrent les sept communes qui touchent Créteil : [Maisons-Alfort](/fourmis/maisons-alfort), [Alfortville](/fourmis/alfortville), [Saint-Maur-des-Fossés](/fourmis/saint-maur-des-fosses), [Bonneuil-sur-Marne](/fourmis/bonneuil-sur-marne), [Limeil-Brévannes](/fourmis/limeil-brevannes), [Valenton](/fourmis/valenton) et [Choisy-le-Roi](/fourmis/choisy-le-roi), et plus largement tout le département.' },
    { q: 'Comment obtenir un devis pour des fourmis à Créteil ?', a: 'Envoyez par WhatsApp une photo de la fourmi et de l’endroit où elle passe, ou téléphonez au **07 68 07 72 19**. Nous reconnaissons l’espèce, jugeons de l’ampleur de la colonie et vous adressons un prix écrit. Le devis ne coûte rien et n’engage pas.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Créteil', 'géographie, Marne et crues, lac, Mont-Mesly, quartiers, histoire, transports, climat'),
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Créteil (94000) : l’essentiel en 7 points',
      points: [
        '**Prix** : dès 120 € TTC pour un appartement ; maison, jardin et professionnels sur devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Quatre espèces** à distinguer : fourmi noire des jardins, pharaon des immeubles chauffés, charpentière du bois humide, fourmi des gazons sous les dalles.',
        '**La piste d’abord** : nous suivons les ouvrières jusqu’à leur entrée avant de poser quoi que ce soit.',
        '**Un appât pour la reine** : gel professionnel choisi pour l’espèce, rapporté au nid par les ouvrières.',
        '**Pas de bombe** avant notre passage : elle épargne le nid et gâche l’appât.',
        '**Garantie 1 an** et attestation écrite, utile face à un propriétaire, un syndic ou un service d’hygiène.',
        '**Tous les jours**, en soirée comme le week-end, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Taille des ouvrières, longévité des reines, délai d’action des appâts : nos chiffres viennent d’universités et d’encyclopédies citées en bas de page. Pour comprendre comment vit une colonie, lisez notre article [fourmis : mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Vous hésitez encore sur l’insecte ? Notre [outil d’identification des nuisibles](/identifier-nuisible) vous guide en quelques questions, et notre page [traitement des fourmis](/services/fourmis) détaille la méthode.',
    methodes: {
      titre: 'Appât, nid ou colmatage : comment nous traitons les fourmis à Créteil',
      intro: 'Une file de fourmis des jardins dans une cuisine du Front de Lac, une colonie de pharaon dans une résidence de l’Échat, un nid de charpentières dans une maison ancienne : trois problèmes, trois réponses.',
      items: [
        { t: 'Le gel appât adapté à l’espèce', x: 'Selon l’espèce et la saison, les fourmis cherchent du sucre, des protéines ou du gras : le gel est choisi en fonction, posé en touches discrètes sur la piste, puis partagé dans le nid jusqu’à la reine et au couvain.' },
        { t: 'Le traitement ciblé du nid', x: 'Quand le nid est accessible, sous une dalle, au pied d’un mur ou dans une boiserie, le technicien **Certibiocide** le traite directement, en complément de l’appât. Pour la charpentière, c’est le bois creusé qui est visé.' },
        { t: 'Le colmatage des entrées', x: 'Seuils, bas de fenêtres, passages de tuyaux et de câbles : l’université du Kentucky recommande de calfeutrer ces points après avoir suivi la piste. Nous les repérons pendant la visite.' },
        { t: 'L’humidité et les abords', x: 'Un bois sec n’intéresse pas la charpentière, et une façade dégagée offre moins de passages. Nous signalons les fuites, les gouttières à reprendre et le paillage ou la végétation à éloigner des murs, comme le conseille l’université de Californie.' },
        { t: 'Ce que nous n’utilisons pas', x: 'Ni pulvérisation sur les pistes pendant que l’appât agit, ni fumigène qui laisse les nids intacts : effet immédiat, puis retour des fourmis par un autre chemin.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Créteil : six bonnes raisons de faire appel à notre société de désinsectisation',
      items: [
        { t: 'Un prix connu à l’avance', x: 'Dès 120 € TTC pour un appartement, devis écrit et gratuit pour le reste, sur une simple photo.' },
        { t: 'L’espèce identifiée', x: 'Pharaon, fourmi des jardins, charpentière ou fourmi des gazons : chacune a son appât et son point faible.' },
        { t: 'La reine visée', x: 'Notre objectif est l’élimination de la colonie, pas un sol propre pendant deux jours.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, produits professionnels autorisés, posés en petites quantités hors de portée.' },
        { t: 'Un regard sur le bâti', x: 'Joints, seuils, bois humide : nous expliquons pourquoi les fourmis entrent, pour qu’elles ne reviennent pas.' },
        { t: 'Une équipe toute proche', x: 'Depuis Saint-Maurice, nous revenons contrôler à Créteil sans difficulté, de l’Échat aux Bordières.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Créteil : ce qui aide, ce qui nuit',
      faire: [
        'Enfermer **sucre, miel, confiture, céréales** et biscuits dans des boîtes hermétiques.',
        'Ramasser la **gamelle** du chien ou du chat après le repas.',
        'Repérer le **trajet** des fourmis et l’endroit où elles disparaissent.',
        'Photographier une fourmi avec une **pièce** de monnaie à côté.',
        'Noter si vous voyez de la **sciure** ou des fourmis ailées.',
      ],
      eviter: [
        'Pulvériser une **bombe** insecticide sur la piste.',
        'Allumer un **fumigène** dans la pièce.',
        'Effacer la piste au **vinaigre** ou à l’eau de Javel juste avant notre venue.',
        'Poser des **appâts du commerce** un peu partout.',
        'Boucher l’entrée avant que nous l’ayons vue : la colonie en trouverait une autre.',
      ],
      note: 'Pour la cuisine en particulier : [fourmis dans la cuisine, comment s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'À Créteil, le prix d’un traitement anti-fourmis dépend de l’espèce, de la surface à traiter et de la présence d’un jardin ou d’une terrasse. Nous le fixons sur photo, avant de venir.',
    garantie: {
      titre: 'Des fourmis de retour à Créteil ? Ce que prévoit notre garantie',
      paras: [
        'Si des fourmis réapparaissent, nous cherchons la cause : en général une colonie voisine qui a trouvé une nouvelle entrée (terrasse, jardinière, logement d’à côté), un bois resté humide pour la charpentière, ou un insecticide pulvérisé sur la piste, qui a tué les ouvrières avant qu’elles rapportent l’appât.',
        'Pendant **un an**, si la même espèce revient dans les zones traitées, nous revenons constater et compléter le traitement. Quand la colonie vient d’un palier, d’une gaine commune ou de chez un voisin, notre constat écrit vous aide à obtenir une action du syndic ou du bailleur.',
      ],
    },
    pros: {
      titre: 'Commerces, résidences et syndics de Créteil : un plan contre les fourmis',
      intro: 'Dans une ville de commerces et de grandes résidences, une piste dépasse vite un seul local : l’intervention s’adapte au lieu, avec un document à chaque passage.',
      items: [
        { t: 'Restaurants et commerces de bouche', x: 'Autour de Créteil Soleil, de la préfecture et du centre : traitement hors service, appâts placés loin des denrées, attestation pour les contrôles prévus par le règlement (CE) 852/2004.' },
        { t: 'Syndics et bailleurs', x: 'Passage dans chaque logement concerné puis dans les parties communes, indispensable avec la pharaon, et compte rendu par appartement.' },
        { t: 'Résidences étudiantes et foyers', x: 'Kitchenettes et cuisines partagées : toutes les chambres touchées traitées le même jour, sinon la colonie se replie chez le voisin.' },
        { t: 'Établissements recevant du public', x: 'Bâtiments chauffés en permanence : identification précise, gel discret, horaires adaptés, véhicule banalisé sur demande.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter le retour des fourmis à Créteil',
      items: [
        { t: 'Les joints', x: 'Refaites les joints de seuil, de plinthe et de carrelage abîmés ; bouchez les passages de tuyaux sous l’évier.' },
        { t: 'Les abords', x: 'Gardez une bande dégagée au pied des murs : pas de paillage, de bac à plantes ni de branches contre la façade.' },
        { t: 'Le bois', x: 'Réparez fuites et gouttières, aérez la cave, remplacez une boiserie pourrie : la charpentière ne s’installe que dans le bois humide ou abîmé.' },
        { t: 'La cuisine', x: 'Essuyez les traces de sucre et de gras, rangez les fruits mûrs, sortez la poubelle chaque soir.' },
        { t: 'La surveillance', x: 'Au printemps, regardez les seuils et les terrasses : une nouvelle piste repérée tôt se règle plus vite.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Créteil (94000) : notre société de désinsectisation se déplace vite',
      paras: [
        'Une invasion dans la cuisine d’un restaurant avant un contrôle, des fourmis dans la chambre d’un nourrisson, des ailés qui sortent par dizaines d’un mur : nous traitons ces **urgences** en priorité, y compris le dimanche et le soir.',
        'Votre photo par WhatsApp ou un appel au **07 68 07 72 19**, et nous revenons vers vous avec un tarif et une heure de passage. L’**exterminateur** qui se déplace arrive de Saint-Maurice avec des appâts adaptés aux quatre espèces que l’on rencontre en ville.',
      ],
    },
    mairieNote: 'À Créteil, une colonie installée dans les parties communes relève du syndic ou du bailleur : c’est à eux qu’il faut écrire d’abord. Sans réponse et si la salubrité du bâtiment est atteinte, la mairie peut être alertée.',
  },
}

export default fiche
