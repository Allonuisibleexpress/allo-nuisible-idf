// Fourmis à Nogent-sur-Marne : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/nogent-sur-marne.txt (Wikipédia).
// Voisines : Paris 12e par le bois de Vincennes et Le Perreux-sur-Marne (île des Loups partagée) d’après le dossier de Nogent,
// Fontenay-sous-Bois d’après le dossier de Fontenay (Val de Fontenay limitrophe de Nogent), Champigny-sur-Marne d’après
// le dossier de Champigny (la Marne marque la limite avec Nogent).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94052', 'Nogent-sur-Marne')
const WIKI_VILLE = wiki('Nogent-sur-Marne', 'coteau et rues en pente, Marne et île des Loups, bois de Vincennes, six quartiers, logement en 2009, gares RER, port de plaisance, bords de Marne réaménagés, climat, histoire agricole')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'À Nogent-sur-Marne, les rues descendent du coteau jusqu’à la rivière, et les fourmis suivent la même pente : nids dans les murets, les talus et les jardins en gradins, files qui aboutissent à une cuisine en contrebas, minuscules ouvrières blondes dans les immeubles chauffés. Nous reconnaissons l’espèce, puis nous visons la reine.',
  societe: {
    titre: 'Société de désinsectisation à Nogent-sur-Marne (94130) : les fourmis, du haut du coteau jusqu’aux berges',
    paras: [
      'Nogent-sur-Marne réunit **32 455 habitants** sur **2,80 km²**, soit **11 597 habitants au km²** (Insee, via geo.api.gouv.fr). Wikipédia la décrit posée au flanc d’un **coteau** qui domine, au sud et à l’est, une boucle de la **Marne** : d’où ses rues très pentues, à l’image du bas de la rue Bauyn-de-Perreuse. À l’ouest, la ville s’arrête au **bois de Vincennes**, propriété de Paris ; son point le plus haut se trouve au nord-est, dans le quartier des **Maréchaux**, près du fort de Nogent. Au dernier détail publié, en 2009, on comptait **84,6 %** d’appartements et **14,7 %** de maisons.',
      'Sur un terrain incliné, la pluie ruisselle vers le bas, les murs de soutènement retiennent la terre et les jardins s’étagent en paliers. Une fourmi y trouve des fissures, des joints de pierre et des sols meubles à foison. La file qui traverse votre évier peut partir d’un nid situé plus haut, dans un muret ou une plate-bande, ou d’un nid logé dans le bâtiment lui-même. Notre **société de désinsectisation** remonte cette file, identifie l’insecte et choisit l’appât qui lui correspond, car un gel inadapté reste intact sur le carrelage.',
      'Notre base de **Saint-Maurice** est reliée à Nogent par l’A4 et l’A86, que Wikipédia cite parmi les accès de la ville : nous y intervenons tous les jours, en soirée et le week-end. À Nogent, nous traitons aussi les [punaises de lit](/punaises-de-lit/nogent-sur-marne), les [cafards](/cafards/nogent-sur-marne), les [puces](/puces/nogent-sur-marne), les [frelons](/destruction-nid-frelon/nogent-sur-marne), les [guêpes](/destruction-nid-guepes/nogent-sur-marne), les [chenilles processionnaires](/chenilles-processionnaires/nogent-sur-marne) et les rongeurs ([dératisation à Nogent-sur-Marne](/deratisation/nogent-sur-marne)).',
    ],
  },
  chiffres: [
    { valeur: '11 597 hab/km²', texte: 'à Nogent-sur-Marne d’après l’Insee : immeubles du centre, résidences et maisons serrées sur le coteau partagent murs et réseaux, et une colonie passe sans difficulté d’une adresse à la suivante.', source: GEO },
    { valeur: '14,7 %', texte: 'des logements nogentais étaient des maisons en 2009 (Wikipédia), soit environ un sur sept. Jardin en pente, terrasse, véranda, boiseries : chez soi, la fourmi des jardins et la charpentière ont alors leur mot à dire.', source: WIKI_VILLE },
    { valeur: '5 000 à 15 000', texte: 'ouvrières dans une colonie de fourmi noire des jardins, selon la saison. Celles que vous écrasez sur le plan de travail n’en représentent qu’une infime part : seul un appât rapporté au nid touche le reste.', source: WIKI_LASIUS },
    { valeur: 'Mai et juin', texte: 'les deux mois où la fourmi charpentière essaime le plus, parfois jusqu’en août. Des ailés de grande taille qui sortent d’une boiserie à cette période trahissent un nid dans le bois de la maison.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Nogent-sur-Marne : haies, gradins, massifs, dalles et balcons, cinq décors passés au crible',
    intro: 'Depuis 2008, la ville est découpée en six secteurs dotés d’un conseil de quartier : **Beauté Baltard**, **le Bois-Porte de Nogent**, **Nogent Village**, **Plaisance** (avec les Maréchaux), **le Port sous la Lune** et **les Viselets** (Wikipédia). Plutôt qu’un tour administratif, cinq lieux photographiés illustrent ci-dessous les configurations qui comptent face aux fourmis.',
    zones: [
      {
        nom: 'Le chemin de l’Île-de-Beauté : une maison ancienne derrière ses haies',
        texte: 'Le long du **chemin de l’Île-de-Beauté**, une maison ancienne se devine derrière des haies épaisses. Ce décor réunit deux sujets. D’abord la végétation plaquée contre les murs, qui sert d’échelle aux fourmis noires jusqu’aux fenêtres et aux seuils. Ensuite les boiseries d’une maison qui a des années : volets, appuis, linteaux, marquise, véranda. Si l’une d’elles reste humide, elle peut accueillir une colonie de charpentières, que l’on repère à la sciure accumulée au pied du bois.',
        photo: photoVille('nogent-sur-marne', 'maison-chemin-ile-de-beaute.jpg', 'Maison ancienne en partie masquée par des haies, chemin de l’Île-de-Beauté à Nogent-sur-Marne', 'Une **maison du chemin de l’Île-de-Beauté** : haies collées aux murs et vieilles boiseries, les deux points que nous contrôlons dans une maison ancienne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_36_chemin_%C3%8Ele_Beaut%C3%A9_-_Nogent-sur-Marne_(FR94)_-_2020-08-25_-_1.jpg'),
      },
      {
        nom: 'Le jardin des Coignard : pelouse en gradins et vieux mur de pierre',
        texte: 'Le **jardin des Coignard** étage sa pelouse en gradins au pied d’un vieux mur de pierre et d’une façade ancienne ; la photo le montre sous la neige. C’est le paysage du coteau en miniature. Les joints d’un mur de pierre sèche ou mal rejointoyé peuvent abriter des colonies de fourmis noires ou de fourmis des gazons, qui hivernent à l’abri puis reprennent leurs allées et venues au printemps. Dans un jardin privé en terrasses, la colonie installée dans le muret du haut peut descendre jusqu’à la porte de cuisine du bas.',
        photo: photoVille('nogent-sur-marne', 'jardin-des-coignard.jpg', 'Pelouse en gradins enneigée devant un vieux mur de pierre et une façade ancienne, jardin des Coignard à Nogent-sur-Marne', 'Le **jardin des Coignard** sous la neige : dans les joints du vieux mur, les colonies hivernent et ressortent au printemps.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Coignard_-_Nogent-sur-Marne_(FR94)_-_2021-02-13_-_1.jpg'),
      },
      {
        nom: 'Le parc Watteau : allées ombragées et massifs',
        texte: 'Au **parc Watteau**, une allée serpente entre de grands arbres et des massifs plantés. Un massif paillé garde la terre fraîche et meuble, idéale pour creuser des galeries ; les racines et les bordures offrent d’autres abris. Dans un parc public, ces colonies ne gênent personne et participent même à la vie du sol. La leçon vaut pour les jardins privés et les cours d’immeubles : l’université de Californie recommande de tenir paillage et plantations à distance des façades, pour couper la route des fourmis vers les ouvertures.',
        photo: photoVille('nogent-sur-marne', 'parc-watteau.jpg', 'Allée sinueuse entre de grands arbres et des massifs fleuris au parc Watteau à Nogent-sur-Marne', 'Le **parc Watteau** et ses massifs : un sol paillé et meuble que les fourmis apprécient, à reproduire loin des murs chez soi.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Watteau_-_Nogent-sur-Marne_(FR94)_-_2023-03-03_-_2.jpg'),
      },
      {
        nom: 'Le square du Petit-Vin-Blanc : esplanade dallée et bacs plantés',
        texte: 'Le **square du Petit-Vin-Blanc** se présente comme une esplanade dallée ponctuée de bacs plantés et de bancs. Sous les dalles, la fourmi des gazons creuse ses galeries et rejette de petits monticules de sable dans les joints ; dans la terre des bacs, la fourmi noire peut fonder une colonie. Ce sont les deux espèces à savoir reconnaître sur la terrasse dallée d’une maison ou d’un rez-de-jardin. Tant que les fourmis restent dehors, rien ne presse ; si elles passent sous une baie vitrée, l’appât se pose au seuil.',
        photo: photoVille('nogent-sur-marne', 'square-petit-vin-blanc.jpg', 'Esplanade dallée avec bacs plantés et bancs au square du Petit-Vin-Blanc à Nogent-sur-Marne', 'Le **square du Petit-Vin-Blanc** : sous les dalles la fourmi des gazons, dans les bacs la fourmi noire, comme sur une terrasse privée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Petit_Vin_Blanc_-_Nogent-sur-Marne_(FR94)_-_2023-02-23_-_1.jpg'),
      },
      {
        nom: 'La résidence des Vergers-du-Fort : balcons de brique et logements chauffés',
        texte: 'Avec ses **balcons arrondis en brique**, la **résidence des Vergers-du-Fort** illustre l’habitat collectif, qui représentait 84,6 % des logements en 2009. Deux espèces sont à distinguer dans ce type d’immeuble. La fourmi noire, qui peut nicher dans une jardinière de balcon et descendre vers la cuisine. Et la pharaon, jaune pâle, qui vit dans les bâtiments chauffés, voyage par les gaines et les cloisons et se montre même en hiver. Le repère vaut pour tout immeuble chauffé : une file blonde qui persiste en plein hiver doit faire penser à elle.',
        photo: photoVille('nogent-sur-marne', 'residence-vergers-du-fort.jpg', 'Façade de brique et balcons arrondis d’une résidence d’habitation des Vergers-du-Fort à Nogent-sur-Marne', 'La **résidence des Vergers-du-Fort** : en immeuble chauffé, une fourmi blonde active en hiver doit faire penser à la pharaon.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%A9sidence_Vergers_Fort_-_Nogent-sur-Marne_(FR94)_-_2020-08-25_-_5.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle fourmi court chez vous à Nogent-sur-Marne ? Quatre espèces à départager',
    intro: 'Le mot « fourmi » regroupe des insectes aux mœurs opposées : l’une vit sous la pelouse, l’autre dans les cloisons d’un immeuble, une troisième dans une poutre mouillée. Mesurez-la à côté d’une règle ou d’une pièce, notez sa couleur et l’endroit où elle passe : c’est la moitié du diagnostic.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Brun sombre, **3 à 5 mm**. Une colonie rassemble **5 000 à 15 000 individus** selon la saison, autour d’une reine qui vit **environ vingt ans**. Elle s’installe en pleine terre, sous une dalle, au pied d’un muret ou dans une jardinière. Sur le coteau, sa file serrée descend vers la cuisine la plus proche, attirée par le sucré.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : celle des murets, des terrasses et des jardins en gradins de Nogent.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Minuscule (**1,5 à 2,5 mm**) et **jaune pâle**. Elle ignore le jardin : elle vit à longueur d’année dans les **bâtiments chauffés**, immeubles, résidences, hôpitaux, nichée dans les doublages, autour des canalisations et dans les gaines techniques. Ses colonies circulent d’un logement à l’autre ; un aérosol ne tue que les ouvrières visibles. Le remède passe par un gel spécifique, posé dans tous les logements touchés.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : blonde, presque invisible, elle se reconnaît à sa présence en plein hiver dans un immeuble chauffé.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Ouvrière de **7 à 15 mm**, reine d’environ **19 mm**. Elle creuse ses galeries dans un **bois humide ou déjà abîmé**, sans le manger, et rejette une sciure fine. Elle essaime surtout en **mai et juin**, parfois jusqu’en août. Dans une maison du coteau ou des bords de Marne, nous la cherchons dans les boiseries basses, les terrasses en bois et les pièces exposées aux infiltrations.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans une maison nogentaise, sa présence désigne une boiserie qui reste mouillée.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Fourmi de petite taille, **brun foncé**, attachée aux **pelouses**, aux **dalles** et aux **pavés**. Ses galeries passent sous les terrasses ; le sable qu’elle remonte forme de minuscules cônes dans les joints des allées. Elle n’entre dans une véranda ou un rez-de-jardin que par une fissure de seuil ou un joint ouvert.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : brun foncé, elle peuple les esplanades dallées et les allées pavées de la ville.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Nogent-sur-Marne : ce que changent la pente, la Marne et l’hiver',
    paras: [
      'La pente commande tout. L’eau qui dévale le coteau s’accumule au pied des murs du bas, contre les soubassements, les seuils et les boiseries les plus proches du sol. C’est là que la charpentière trouve le bois humide qu’elle recherche, et là que la fourmi noire installe ses nids dans des joints restés frais. Dans une maison en contrebas d’une rue en pente, le traitement commence donc par le niveau bas : cave, buanderie, porte de jardin, plancher sur vide sanitaire.',
      'Au sud, la Marne. Après la Seconde Guerre mondiale, d’après Wikipédia, les bords de Marne ont été réaménagés : comblement de son bras mort, construction du centre nautique et du port de plaisance, aujourd’hui le deuxième d’Île-de-France après celui de l’Arsenal. Pontons, abris, terrasses et caillebotis en bois au contact de l’eau sont exposés à l’humidité, ce qui intéresse la charpentière. Les restaurants et guinguettes du bord de l’eau, avec terrasses et cuisines, relèvent de leur côté du règlement (CE) 852/2004 sur l’hygiène alimentaire.',
      'Nogent appartient à un climat **océanique altéré**, aux hivers froids et au printemps peu pluvieux, selon la typologie publiée par Météo-France en 2020 ; la station la plus proche est à Joinville-le-Pont. Les colonies du dehors hivernent puis reprennent au printemps, et les premières files dans les cuisines apparaissent avec les beaux jours. Une file qui ne faiblit pas en janvier, dans un appartement, signale à l’inverse une espèce logée dans le bâtiment. Les ailés de mai-juin, eux, font l’objet de notre article sur les [fourmis volantes dans la maison](/blog/fourmis-volantes-maison).',
      'La ville a longtemps été peuplée de vignerons et d’agriculteurs, et l’on y cultive encore son jardin. Au potager, les fourmis rendent service : selon l’université du Kentucky, elles aèrent la terre et recyclent les débris, et l’on n’intervient que si elles pénètrent dans la maison ou abîment quelque chose. Notre traitement anti-fourmis vise donc la colonie qui entre, pas toutes celles du jardin. Ce qui aide le plus, c’est une bande de terre dégagée au pied des murs, sans paillage ni bac contre la façade.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Nogent-sur-Marne (94130) : notre déroulé en quatre étapes',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Vous nous envoyez la photo d’une ouvrière, une pièce de monnaie à côté, et celle de l’endroit où elle circule. Nous en déduisons l’espèce probable et le prix : **dès 120 € TTC** pour un appartement ; maison avec jardin, terrasse, restaurant ou copropriété sur devis ([nos tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'L’enquête sur place', x: 'Le technicien part de la file et la suit jusqu’à sa source : seuil de porte-fenêtre, joint de dallage, fissure de soubassement, passage de canalisation, prise murale. Dans un jardin en pente, il inspecte murets, marches et pieds de façade, en remontant vers le haut du terrain.' },
      { t: 'L’appât et le nid', x: 'Sur le trajet, de minuscules dépôts de **gel appât professionnel, sélectionné pour l’espèce**. Les ouvrières le consomment, le transportent et le partagent jusqu’à la reine. Un nid accessible (muret, dalle, boiserie) reçoit en plus un traitement ciblé. Tous nos techniciens sont certifiés **Certibiocide**.' },
      { t: 'Le suivi', x: 'Les entrées sont bouchées ou signalées, vous recevez la liste des gestes à éviter pendant que le gel agit, puis nous contrôlons, avec un second passage si besoin. Le résultat se constate en général sous **48 h** ; la colonie entière peut demander plusieurs semaines. **Garantie 1 an** et attestation sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Nogent-sur-Marne (94130) : cinq situations du coteau à la rivière',
    cas: [
      { t: 'La cuisine en contrebas d’un jardin en pente', x: 'Une file noire entre chaque après-midi par la porte de la buanderie. Le nid se trouve plus haut, dans le joint d’un muret. Gel sur la piste et au seuil, traitement du muret, et conseil pour dégager la terre adossée au mur de la maison.' },
      { t: 'Un restaurant des bords de Marne avant l’été', x: 'Des fourmis sur la terrasse et jusqu’en cuisine, à quelques jours d’un contrôle. Passage avant le service, gel loin des denrées, joints de la terrasse traités, attestation conforme au règlement (CE) 852/2004.' },
      { t: 'Une file blonde au quatrième étage, en décembre', x: 'Des ouvrières de deux millimètres autour du lavabo, en plein hiver : profil de la pharaon. Gel dans les points de passage, aucun aérosol, et un mot pour le syndic afin de traiter les logements voisins au même moment.' },
      { t: 'De la sciure sous une terrasse en bois', x: 'Un petit tas de copeaux sous les lames et de grosses fourmis sombres : la charpentière a investi un bois resté humide. Traitement du nid dans les lambourdes, puis repérage de ce qui retient l’eau (contact avec la terre, mauvaise pente, feuilles accumulées).' },
      { t: 'Des ailés qui sortent d’une plinthe en mai', x: 'Plusieurs jours de suite, des fourmis ailées apparaissent au même endroit du séjour. Le nid est dans la maison. Identification de l’espèce, recherche de la cavité derrière la plinthe ou sous le plancher, traitement localisé.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Nogent-sur-Marne : propriétaire, locataire ou copropriété, à qui revient la facture ?',
    paras: [
      'Le bailleur doit fournir un logement **décent** (article 6 de la loi du 6 juillet 1989), donc sans animaux nuisibles ni parasites, comme le rappelle service-public.fr. Des fourmis déjà présentes à l’emménagement, ou attirées par un défaut du bâti (bois pourri par une infiltration, joints manquants), engagent sa responsabilité : signalez-les-lui par courrier ou par courriel, avec des photos datées.',
      'Une colonie apparue en cours de location et circonscrite à votre logement relève en général de l’entretien courant, donc du locataire. Quand la file sort d’un local commun, d’une cave ou d’une gaine, ou que plusieurs appartements sont visités, ce qui arrive avec la pharaon, c’est au **syndic** ou au bailleur d’agir pour tout l’immeuble ; la désinsectisation des parties communes compte parmi les charges que le bailleur peut récupérer.',
      'Le propriétaire d’une maison paie son propre traitement ; le restaurateur, lui, doit prouver qu’il maîtrise les nuisibles. Dans tous les cas, notre attestation décrit l’espèce, les zones traitées et les accès repérés, pièce utile face à un bailleur ou en assemblée de copropriété ([nuisibles en location et en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'À combien revient un traitement anti-fourmis dans un appartement de Nogent-sur-Marne ?', a: 'À partir de **120 € TTC** pour un appartement. Une maison avec jardin, une terrasse, un restaurant ou une copropriété font l’objet d’un devis gratuit, établi d’après vos photos avant tout déplacement ([détail des tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Ma maison est en bas d’une rue en pente : pourquoi les fourmis arrivent-elles toujours par la cuisine ?', a: 'Parce que la cuisine est la pièce la plus proche du nid et de la nourriture. Sur un coteau, les colonies s’installent dans les murets, les marches et les plates-bandes situés plus haut, puis descendent vers la porte la plus accessible. Nous remontons la file jusqu’au nid avant de traiter.' },
    { q: 'Mon jardin en terrasses est retenu par des murets de pierre : faut-il traiter les fourmis qui y vivent ?', a: 'Pas systématiquement : au jardin, elles aèrent le sol (université du Kentucky). Nous traitons la colonie du muret seulement si sa file entre dans la maison, un abri ou une véranda, en complément d’un appât posé sur le trajet.' },
    { q: 'J’ai une terrasse en bois près de la Marne : risque-t-elle la fourmi charpentière ?', a: 'Oui, dès qu’une lame ou une lambourde reste mouillée ou s’abîme : elle ne s’attaque qu’à ce bois-là. Vérifiez les lambourdes et les lames au contact de la terre. Une sciure fine sous la terrasse, avec de grosses fourmis sombres de 7 à 15 mm, mérite un diagnostic.' },
    { q: 'Traitez-vous les restaurants et guinguettes des bords de Marne ?', a: 'Oui, hors service, avec des appâts placés à l’écart des aliments et des boissons. Le règlement (CE) 852/2004 impose aux exploitants de maîtriser les nuisibles : notre attestation en apporte la preuve lors d’une inspection. Véhicule banalisé sur demande.' },
    { q: 'J’habite un immeuble neuf près de la gare RER : peut-on avoir des fourmis dans du neuf ?', a: 'Oui. D’après Wikipédia, les abords de la gare Nogent-sur-Marne sont en chantier depuis 2016 pour accueillir bureaux et logements. Un bâtiment récent reste chauffé, possède des gaines et des jardinières de balcon : la fourmi noire comme la pharaon peuvent s’y installer.' },
    { q: 'Je tiens un commerce de bouche près du marché du centre : comment tenir les fourmis à distance ?', a: 'Stockez sucre, farine et fruits dans des contenants fermés, nettoyez chaque soir les traces sucrées et faites reprendre les joints de seuil. Si une file apparaît, appelez-nous avant d’utiliser un insecticide, qui compromettrait l’appât. Intervention hors des heures d’ouverture.' },
    { q: 'Mon immeuble borde le bois de Vincennes : les fourmis viennent-elles de la forêt ?', a: 'Celles du rez-de-chaussée peuvent arriver de la lisière en longeant la façade. Dans les étages, en hiver, des fourmis minuscules et blondes ne viennent pas du bois : elles vivent dans le bâtiment. La couleur, la taille et la saison suffisent en général à trancher sur photo.' },
    { q: 'Sur les hauteurs, vers le fort de Nogent, les fourmis sont-elles différentes de celles du bord de l’eau ?', a: 'Ce sont les mêmes espèces. Ce qui change, c’est le type de lieu : terre et dalles pour la fourmi noire et la fourmi des gazons, immeubles chauffés pour la pharaon, bois humide pour la charpentière. Le quartier compte moins que le bâtiment.' },
    { q: 'Les fourmis passent d’un appartement à l’autre dans notre copropriété : qui doit agir ?', a: 'Le **syndic**, saisi par écrit. Un traitement isolé chasse la colonie chez le voisin, surtout avec la pharaon, qui voyage par les gaines. Nous intervenons le même jour dans chaque logement concerné puis dans les parties communes, avec un compte rendu par lot.' },
    { q: 'Pouvez-vous intervenir en urgence à Nogent-sur-Marne un samedi soir ?', a: 'Oui, nous travaillons sept jours sur sept, soirées incluses. Une **urgence** (cuisine professionnelle avant un contrôle, chambre d’enfant envahie) est traitée en priorité. Un appel au **07 68 07 72 19** ou une photo sur WhatsApp suffit.' },
    { q: 'Le vinaigre ou l’eau de Javel suffisent-ils à faire partir une file ?', a: 'Ce ne sont pas des traitements : ils effacent la piste odorante pour quelques heures, sans toucher le nid ni la reine. Pire, ils empêchent notre technicien de suivre la file jusqu’à son origine. Avant notre passage, laissez-la telle quelle.' },
    { q: 'Les fumigènes du commerce sont-ils efficaces contre les fourmis ?', a: 'Non, selon l’université du Kentucky : ces diffuseurs automatiques n’atteignent pas les insectes cachés dans les murs ou le sol. L’université de Californie ajoute que les pulvérisations tuent les ouvrières visibles sans atteindre le nid. La colonie reste intacte.' },
    { q: 'Combien de temps faut-il pour que les fourmis disparaissent ?', a: 'Les premiers effets apparaissent en général sous **48 h**. Avec un appât, précise l’université de Californie, il faut 5 à 10 jours pour une diminution marquée, et parfois plusieurs semaines avant l’élimination de la colonie entière. Ne touchez pas au gel entre-temps.' },
    { q: 'Comment préparer mon logement avant votre visite ?', a: 'Rangez les aliments sucrés et les croquettes, notez le trajet des fourmis, photographiez une ouvrière et signalez toute sciure ou tout insecte ailé. N’utilisez aucun insecticide sur la file : nous devons pouvoir la suivre.' },
    { q: 'Le gel est-il placé hors de portée des enfants et des animaux ?', a: 'Oui. Il est appliqué en points de la taille d’une tête d’épingle, glissés dans des interstices, derrière l’électroménager ou à l’intérieur de boîtiers clos. Un bébé, un chien, un lapin en liberté ? Dites-le-nous : les emplacements sont choisis en fonction, et vous les connaissez à la fin de la visite.' },
    { q: 'Fourmi charpentière ou fourmi noire : comment faire la différence ?', a: 'Mesurez-la : une charpentière atteint 7 à 15 mm, la fourmi noire des jardins 3 à 5 mm. Regardez ensuite ce qu’elle laisse : de la sciure au pied d’un bois mouillé pour l’une, une file vers le sucré pour l’autre. Photos comparées sur notre page [les espèces de fourmis](/fourmis).' },
    { q: 'Que se passe-t-il si les fourmis reviennent après le traitement ?', a: 'Vous êtes couvert par notre **garantie d’un an** : même espèce, mêmes pièces, et l’exterminateur repasse pour vérifier et compléter. Seules conditions : n’avoir vaporisé aucun insecticide sur le gel et nous appeler sans attendre.' },
    { q: 'Intervenez-vous dans les communes limitrophes de Nogent-sur-Marne ?', a: 'Oui : [Le Perreux-sur-Marne](/fourmis/le-perreux-sur-marne), avec qui Nogent partage l’île des Loups, [Fontenay-sous-Bois](/fourmis/fontenay-sous-bois), [Champigny-sur-Marne](/fourmis/champigny-sur-marne), de l’autre côté de la Marne, et le [12e arrondissement de Paris](/fourmis/paris-12) par le bois de Vincennes.' },
    { q: 'Comment recevoir un devis pour des fourmis à Nogent-sur-Marne ?', a: 'Une photo de la fourmi et de son passage par WhatsApp, ou un appel au **07 68 07 72 19**. Nous identifions l’espèce, évaluons l’ampleur de la colonie et vous envoyons un prix écrit, gratuit et sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Se débarrasser des fourmis à Nogent-sur-Marne (94130) : 7 choses à savoir',
      points: [
        '**Coût** : 120 € TTC minimum pour un appartement ; maison, jardin et locaux professionnels sur devis offert ([tarifs](/tarifs/fourmis)).',
        '**Une ville en pente** : les nids sont en général plus haut que l’endroit où les fourmis entrent.',
        '**Quatre espèces** : fourmi noire des murets et terrasses, pharaon des immeubles chauffés, charpentière des bois mouillés, fourmi des gazons sous les dalles.',
        '**Le nid comme objectif** : un gel adapté que les ouvrières portent jusqu’à la reine.',
        '**Aucun insecticide** sur la file avant notre passage, sinon l’appât est boudé.',
        '**Garantie d’un an**, attestation pour bailleur, syndic ou inspection sanitaire.',
        '**Tous les jours**, soir et week-end, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Dimensions des ouvrières, durée de vie des reines, efficacité des appâts : nos données sur les fourmis s’appuient sur des universités et des encyclopédies, celles sur Nogent-sur-Marne sur l’Insee et Wikipédia, toutes listées en fin de page. La vie d’une colonie, de l’essaimage à la fondation, est expliquée dans notre article [tout savoir sur les fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Un insecte que vous ne savez pas nommer ? Quelques réponses dans notre [outil d’identification](/identifier-nuisible) suffisent en général ; et pour connaître le protocole complet, rendez-vous sur la page [désinsectisation contre les fourmis](/services/fourmis).',
    methodes: {
      titre: 'Maison en pente, terrasse ou immeuble : nos méthodes contre les fourmis à Nogent-sur-Marne',
      intro: 'Une colonie dans un muret de jardin, une autre dans les gaines d’une résidence, une troisième dans les lambourdes d’une terrasse : la méthode change avec le lieu et l’espèce.',
      items: [
        { t: 'Le gel appât', x: 'Choisi selon l’espèce et la saison (attrait pour le sucre, les protéines ou le gras), il est déposé en touches discrètes sur le trajet et rapporté au nid par les ouvrières, jusqu’au couvain et à la reine.' },
        { t: 'Le traitement localisé du nid', x: 'Dans un muret, sous une dalle ou dans une boiserie, le technicien **Certibiocide** applique un produit autorisé directement sur le nid quand il est accessible, en complément de l’appât.' },
        { t: 'L’étanchéité des accès', x: 'Seuils, bas de portes-fenêtres, passages de canalisations et de câbles : après avoir suivi la file, nous indiquons les points à calfeutrer, comme le recommande l’université du Kentucky.' },
        { t: 'Le terrain autour de la maison', x: 'Sur un coteau, la terre et le paillage s’accumulent contre les murs du haut. Les dégager, comme le conseille l’université de Californie, prive les fourmis d’un pont vers les ouvertures.' },
        { t: 'Les produits que nous écartons', x: 'Pulvérisation sur les pistes et fumigènes : ils déplacent le problème sans atteindre la reine et rendent l’appât moins attractif.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Nogent-sur-Marne : six arguments pour notre société de désinsectisation',
      items: [
        { t: 'Prix connu d’avance', x: 'Dès 120 € TTC en appartement, devis gratuit et écrit sur photo pour le reste.' },
        { t: 'Identification systématique', x: 'Fourmi noire, pharaon, charpentière ou fourmi des gazons : pas de traitement sans espèce identifiée.' },
        { t: 'Élimination de la colonie', x: 'Nous visons la reine : c’est la condition d’un résultat durable.' },
        { t: 'Techniciens certifiés', x: 'Certibiocide, produits professionnels autorisés, doses minimes et bien placées.' },
        { t: 'Lecture du terrain', x: 'Pente, murets, humidité des boiseries : nous expliquons pourquoi les fourmis entrent chez vous.' },
        { t: 'Proximité', x: 'Depuis Saint-Maurice, nous revenons contrôler sans difficulté, du port aux Maréchaux.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Nogent-sur-Marne : à faire et à proscrire',
      faire: [
        'Fermer hermétiquement **sucre, miel, sirops** et céréales.',
        'Retirer la **nourriture** des animaux entre les repas.',
        'Observer d’où sort la **file** et où elle se dirige.',
        'Garder deux ou trois fourmis dans un **bocal** fermé.',
        'Regarder s’il y a de la **sciure** près des boiseries ou de la terrasse.',
      ],
      eviter: [
        'Asperger la file d’**aérosol** insecticide.',
        'Utiliser un **fumigène** dans la maison.',
        'Lessiver la piste au **vinaigre** avant notre arrivée.',
        'Semer des **boîtes-appâts** achetées en magasin un peu partout.',
        'Colmater l’accès avant que nous l’ayons repéré.',
      ],
      note: 'Une file vers le sucrier ? Lisez nos conseils : [fourmis dans la cuisine, que faire](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'À Nogent-sur-Marne, le prix d’un traitement anti-fourmis tient à l’espèce, à la surface concernée et à la présence d’un jardin en pente, d’une terrasse ou de parties communes. Il vous est donné sur photo, avant tout déplacement.',
    garantie: {
      titre: 'Retour des fourmis à Nogent-sur-Marne : ce que couvre notre garantie',
      paras: [
        'Une réapparition s’explique : colonie voisine entrée par un autre accès (muret, terrasse, logement mitoyen), boiserie restée mouillée dans le cas de la charpentière, ou aérosol utilisé sur la file, qui a supprimé les porteuses avant que le gel atteigne le nid. Nous identifions la cause avant toute reprise.',
        'Pendant les **douze mois** qui suivent, la même espèce revue dans les pièces traitées déclenche une nouvelle visite et un complément de traitement. Une colonie issue d’un local commun ou de chez un voisin ? Notre rapport écrit appuie votre démarche auprès du syndic ou du bailleur.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces et copropriétés de Nogent-sur-Marne : un suivi contre les fourmis',
      intro: 'Ville touristique tournée vers la Marne, Nogent compte terrasses, commerces de bouche et résidences. Chaque lieu appelle une organisation propre, et chaque visite donne lieu à un document.',
      items: [
        { t: 'Guinguettes et restaurants', x: 'Passages hors service, appâts éloignés des denrées, attention particulière aux terrasses et à leurs joints, attestation au titre du règlement (CE) 852/2004.' },
        { t: 'Commerces du centre', x: 'Traitement avant l’ouverture, réserve et arrière-boutique comprises, conseils de stockage.' },
        { t: 'Syndics et bailleurs', x: 'Tous les appartements touchés traités dans la même journée, puis caves, halls et gaines, avec une fiche par logement.' },
        { t: 'Établissements et résidences', x: 'Dans des locaux tempérés toute l’année, l’espèce est confirmée avant de traiter ; gel invisible du public, visites aux heures creuses, voiture sans logo si besoin.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : protéger durablement sa maison ou son appartement nogentais',
      items: [
        { t: 'Le pied des murs', x: 'Dégagez terre, paillage et feuilles accumulés contre la façade, surtout côté haut du terrain.' },
        { t: 'Les murets et marches', x: 'Faites rejointoyer les pierres disjointes près de la maison : moins de cavités, moins de nids.' },
        { t: 'Le bois', x: 'Réparez gouttières et infiltrations, aérez cave et vide sanitaire, remplacez la lame ou la lambourde pourrie.' },
        { t: 'La cuisine', x: 'Rien de sucré à l’air libre, gamelle rangée, poubelle fermée et sortie chaque soir.' },
        { t: 'Le printemps', x: 'Au retour des beaux jours, inspectez seuils et terrasses : une file prise au début se règle plus vite.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Nogent-sur-Marne (94130) : nous intervenons vite, même le week-end',
      paras: [
        'Restaurant envahi à la veille d’un service chargé ou d’un contrôle, fourmis dans un lit d’enfant, ailés qui sortent en nombre d’une boiserie : ces **urgences** passent avant le reste, y compris le dimanche et le soir.',
        'Contactez-nous au **07 68 07 72 19** ou par WhatsApp avec une photo : nous vous proposons un tarif et un créneau. L’**exterminateur** qui se déplace vient de Saint-Maurice avec des appâts adaptés aux quatre espèces décrites sur cette page.',
      ],
    },
    mairieNote: 'Une file issue d’un hall ou d’une cave d’immeuble nogentais concerne en premier lieu le syndic ou le bailleur, à prévenir par écrit. Un nid installé dans un parc ou un square public relève, lui, des services municipaux.',
  },
}

export default fiche
