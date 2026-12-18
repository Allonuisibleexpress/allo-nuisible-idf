// Puces au Perreux-sur-Marne : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr (94058) et dossier maquettes/outils/derat-blocs/dossiers/le-perreux-sur-marne.txt (Wikipédia).
// Voisines dites limitrophes : Nogent-sur-Marne (gare « en limite avec Nogent-sur-Marne »), Bry-sur-Marne (dossier de Bry :
// « entre les villes du Perreux-sur-Marne à l’ouest… »), Champigny-sur-Marne (dossier de Champigny : la Marne « marque une délimitation
// avec Nogent-sur-Marne et Le Perreux-sur-Marne »), Fontenay-sous-Bois (dossier de Fontenay : Val de Fontenay « limitrophe » du Perreux),
// Neuilly-Plaisance (dossier de Fontenay : rivière Madame « frontière entre le Perreux et Neuilly-Plaisance »).
// Île des Loups partagée avec Nogent : dossier de Nogent. Faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94058', 'Le Perreux-sur-Marne')
const WIKI_P = wiki('Le Perreux-sur-Marne', 'Marne à l’est et au sud, crue de 1910, logements recensés en 2023, Parc du Perreux, gares et voies, histoire du lotissement')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Un jardin qui descend vers la Marne, un pavillon du Parc du Perreux dont le chat chasse sous les haies, un appartement près de la gare du RER E rouvert après l’été : au Perreux-sur-Marne, les puces se faufilent par des portes très diverses. Nous trouvons la bonne avant de traiter, du parquet au panier.',
  societe: {
    titre: 'Société de désinsectisation au Perreux-sur-Marne (94170) : des puces entre jardins et bords de Marne',
    paras: [
      'Wikipédia présente Le Perreux-sur-Marne comme une commune résidentielle de l’Est parisien, surnommée la « Perle de l’Est parisien », bordée par la **Marne à l’est et au sud**. L’Insee y recense **35 260 habitants** pour **3,96 km²**. Ville de lotissements née avec le chemin de fer, elle aligne des pavillons, des villas et des immeubles, avec une part de maisons qui atteignait **29,1 %** des logements en 2023. Nos interventions vont donc du parquet d’un trois-pièces à la niche d’un jardin.',
      'Dans une maison qui a des puces, l’animal n’en héberge qu’une fraction. L’article de Wikipédia sur la puce du chat donne l’ordre de grandeur : **5 %** sur le chien ou le chat, **95 %** dans l’habitat, sous forme d’œufs, de larves et de cocons. C’est ce réservoir dissimulé dans les sols et les tissus que vise notre **société de désinsectisation** ; le vétérinaire, lui, prend soin de l’animal.',
      'Nos techniciens, certifiés **Certibiocide**, rayonnent depuis **Saint-Maurice** sept jours sur sept, y compris en soirée, le samedi et le dimanche. Au Perreux, nous intervenons aussi quand des rongeurs amènent les puces jusque dans les sous-sols ([dératisation au Perreux-sur-Marne](/deratisation/le-perreux-sur-marne), [souris au Perreux-sur-Marne](/souris/le-perreux-sur-marne)), et contre les [punaises de lit au Perreux-sur-Marne](/punaises-de-lit/le-perreux-sur-marne), qu’on confond parfois avec elles.',
    ],
  },
  chiffres: [
    { valeur: '29,1 %', texte: 'des logements perreux étaient des maisons individuelles en 2023 selon Wikipédia, contre 70 % d’appartements : jardins, terrasses et cabanes s’ajoutent ici à la liste des cachettes.', source: WIKI_P },
    { valeur: '8,2 %', texte: 'des logements de la commune étaient vacants en 2023 (Wikipédia). D’après l’université du Kentucky, dans un logement vide, les puces peuvent rester enfermées jusqu’à ce que quelqu’un s’y installe.', source: WIKI_P },
    { valeur: '12 à 174 jours', texte: 'pour passer de l’œuf à l’adulte, selon la chaleur et l’humidité : la balade au bord de l’eau qui a tout déclenché remonte parfois à des semaines.', source: WIKI_FELIS },
    { valeur: '9 sur 10', texte: 'au moins des puces prélevées sur les chiens et les chats appartiennent à l’espèce dite puce du chat : un chien infesté ne dispense pas de regarder du côté des chats du voisinage.', source: WIKI_CATFLEA },
  ],
  quartiers: {
    titre: 'Puces au Perreux-sur-Marne : cinq décors, cinq manières de les accueillir',
    intro: 'Les moines de l’abbaye de Saint-Maur avaient baptisé l’endroit Petrosa, pour son sol pierreux. Le lotissement des terres, vers 1860, a suivi l’arrivée du chemin de fer et la construction du viaduc de Nogent ; la commune s’est détachée de Nogent en 1887. Il en reste des pavillons, des berges, un centre dense et des allées plantées, que nous n’inspectons pas de la même façon.',
    zones: [
      {
        nom: 'Le quai de Champagne et la rive est',
        texte: 'Côté levant, la rivière sépare la commune de Bry-sur-Marne ; au sud, de Champigny. Le long du **quai de Champagne**, une promenade plantée longe l’eau, et de grandes maisons anciennes se tiennent derrière leurs grilles. Pendant la crue de 1910, la **passerelle de Bry** a tenu bon, et une échelle de mesure gravée sur sa culée garde la trace de la montée des eaux. Pour un chien promené ici, la pelouse au soleil ne pose guère de problème ; les talus ombragés et humides sous les arbres conviennent en revanche aux jeunes puces (NPIC).',
        photo: photoVille('le-perreux-sur-marne', 'promenade-quai-de-champagne.jpg', 'La promenade plantée du quai de Champagne au bord de la Marne au Perreux', 'La **promenade du quai de Champagne** : sous ses arbres, l’ombre humide profite aux jeunes puces, que le plein soleil dessèche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Quai_Champagne_-_Le_Perreux-sur-Marne_(FR94)_-_2020-08-25_-_2.jpg'),
      },
      {
        nom: 'Terrains bas, caves humides et île des Loups',
        texte: 'Wikipédia rappelle qu’en janvier 1910 l’eau a noyé un quart de la ville durant des semaines ; les pavillons et villas bâtis sur les terrains libres, mais inondables, de la partie sud, proches de la gare, avaient été bâtis en zone inondable. Sur la Marne, l’**île des Loups**, que la commune partage avec Nogent, offre un sous-bois serré. Caves humides, recoins sans soleil, berges boisées : le cycle de la puce dépend de la température et de l’humidité, et rongeurs comme animaux sauvages peuvent introduire des puces dans une maison (NPIC). Dans ce secteur, nous inspectons donc le sous-sol et le vide sous plancher en plus des pièces à vivre.',
        photo: photoVille('le-perreux-sur-marne', 'parc-des-cites-unies.jpg', 'Les pelouses, les allées et les grands arbres du parc des Cités-Unies au Perreux', 'Les grands arbres du **parc des Cités-Unies** : sous leur couvert, l’ombre humide maintient les jeunes puces que le soleil des pelouses dessèche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Cit%C3%A9s_Unies_-_Le_Perreux-sur-Marne_(FR94)_-_2021-02-07_-_1.jpg'),
      },
      {
        nom: 'Le Parc et les rues de pavillons',
        texte: 'Du château qui occupait le centre de la commune, il ne reste qu’une aile ; son domaine s’est mué en **Parc du Perreux**, lotissement d’environ cent pavillons dont l’accès automobile est réglementé. Les barrières n’arrêtent pas les chats. Haies, massifs, dépendances et cabanes de jardin leur offrent des couchettes à l’abri du soleil, où les œufs s’accumulent. Après l’intérieur, nous désignons les recoins à dégager.',
        photo: photoVille('le-perreux-sur-marne', 'mail-des-droits-de-l-homme.jpg', 'Allée longeant un massif d’arbustes et le grillage d’un terrain multisports, mail des Droits-de-l’Homme', 'Le **mail des Droits-de-l’Homme** et son massif d’arbustes : sous ce genre de couvert, les chats se reposent et leurs puces pondent à l’abri du soleil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mail_Droits_Homme_-_Le_Perreux-sur-Marne_(FR94)_-_2021-03-20_-_1.jpg'),
      },
      {
        nom: 'Le centre, la gare du RER E et les immeubles',
        texte: 'La desserte passe d’abord par la gare **Nogent - Le Perreux**, sur la ligne E du RER, à l’ouest du centre-ville et en limite de Nogent ; la future ligne 15 doit s’y arrêter. Autour, les immeubles portent la part des **70 % d’appartements** recensés par Wikipédia. En étage, la piste mène d’abord à l’intérieur du logement : un animal, un ancien occupant, un meuble d’occasion. Les larves se glissent dans les rainures du parquet, les cocons s’alignent contre les plinthes. Dans une copropriété avec caves, des piqûres chez un voisin du rez-de-chaussée dépourvu d’animal orientent vers un rongeur ou un chat abrité au sous-sol.',
        photo: photoVille('le-perreux-sur-marne', 'eglise-notre-dame.jpg', 'L’église Notre-Dame-de-Toutes-Grâces au Perreux-sur-Marne', 'L’**église Notre-Dame-de-Toutes-Grâces** : en appartement, des puces sans animal dans la maison font d’abord penser à l’occupant précédent ou aux caves.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre-Dame_Toutes_Gr%C3%A2ces_Perreux_Marne_1.jpg'),
      },
      {
        nom: 'Les mails et les parcs de quartier',
        texte: 'Labellisée « trois fleurs » en 2026, la ville est parcourue d’allées plantées : le **mail Meyer**, avec sa haie épaisse et son grand conifère, le **mail Michel-Fabre**, entre murets de pierre et palissades, le **mail des Droits-de-l’Homme** et son terrain multisports, sans oublier les pelouses du **parc des Cités-Unies**. Les gazons dégagés ne retiennent guère les jeunes puces ; le pied d’une haie dense, à l’ombre, davantage. Un animal qui s’y roule ou y croise d’autres chiens peut rapporter quelques adultes, et une seule femelle pond environ **25 œufs** par jour.',
        photo: photoVille('le-perreux-sur-marne', 'mail-meyer.jpg', 'Allée sinueuse, pelouse, grand conifère et haie épaisse au mail Meyer du Perreux-sur-Marne', 'Le **mail Meyer** : la pelouse au soleil gêne les jeunes puces, le pied ombragé de la haie nettement moins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mail_Meyer_-_Le_Perreux-sur-Marne_(FR94)_-_2021-03-20_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces au Perreux-sur-Marne : repérer l’insecte et ses stades cachés',
    intro: 'La puce se trahit par un animal qui se gratte et des démangeaisons aux chevilles bien avant de se montrer. Ces quatre photos aident à confirmer. Un doute ? Votre photo sur WhatsApp, identification gratuite.',
    items: [
      {
        nom: 'L’insecte adulte',
        texte: 'Un petit corps brun foncé de **1 à 3 mm**, sans ailes, **aplati latéralement** (NPIC), doté d’une détente de **18 cm** en hauteur pour **33 cm** en longueur (Wikipédia). Sur un chien, sur un chat, neuf fois sur dix au moins, c’est la **puce du chat** que l’on retrouve. L’adulte ne forme qu’environ **5 %** de la population : si vous en attrapez plusieurs, le reste est déjà installé dans vos sols.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : au Perreux, c’est elle que l’on trouve sur les chiens comme sur les chats.' },
      },
      {
        nom: 'La larve, invisible à l’œil distrait',
        texte: 'Blanche, allongée et sans pattes, elle ne monte jamais sur l’animal : elle grandit dans les fibres d’un tapis, au fond d’un panier, entre deux lames de parquet. Les larves constituent **35 %** de la population. Sur une moquette, l’aspirateur emporte neuf œufs sur dix mais laisse sur place la grande part des larves, dont il ne capte que **15 à 27 %** (Wikipédia) : le régulateur de croissance pulvérisé au sol s’occupe du reste.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un pavillon perreux, elle se développe dans le tapis ou le panier, loin du pelage.' },
      },
      {
        nom: 'Le cocon, le stade qui patiente',
        texte: 'Avant de devenir adulte, la larve s’enveloppe d’un **cocon** discret, collé contre une plinthe, sous un meuble, dans l’angle d’une pièce. Environ **10 %** d’une infestation se trouvent à ce stade. Protégée, la puce formée peut y attendre **jusqu’à un an** si la pièce reste fraîche (université de Californie), d’où ces retardataires qui apparaissent encore une quinzaine de jours après notre pulvérisation.',
        photo: { ...PH_COCONS, legende: 'Une rangée de **cocons** au pied d’une plinthe : dans une maison du Perreux laissée vide plusieurs semaines, ils attendent les occupants.' },
      },
      {
        nom: 'Les piqûres sur le bas des jambes',
        texte: 'Des boutons rouges serrés les uns contre les autres, qui démangent, sur les chevilles et le bas du mollet : la hauteur du saut, 18 cm, explique leur emplacement. Notre article [puce, punaise de lit ou moustique : les différences](/blog/piqures-punaise-puce-ou-moustique-difference) aide à distinguer les marques. Une piqûre qui vous préoccupe se montre à un médecin ou à un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Boutons de **puces** en grappe, au bas de la jambe : l’insecte pique à la hauteur de son saut.' },
      },
    ],
  },
  local: {
    titre: 'Le Perreux au quotidien : jardins, maisons fermées, baux et rongeurs',
    paras: [
      'Avec près de trois logements sur dix en maison individuelle, Le Perreux compte des jardins à chaque coin de rue. Le chat qui sort la nuit, le chien qui se couche sous la haie, la cabane où l’on range les coussins du salon de jardin : chacun de ces lieux met la maison en contact avec les puces des animaux du voisinage. À la belle saison, les animaux restent dehors des heures et l’infestation démarre sans bruit ; il faut compter de **12 à 174 jours** entre l’œuf et l’adulte selon la chaleur et l’humidité (Wikipédia), si bien que les premières démangeaisons arrivent parfois longtemps après.',
      'Deuxième situation : la maison ou l’appartement fermé pendant les vacances, l’animal confié à une pension. L’université de Californie a mesuré qu’une puce formée tient **une année** enfermée dans son cocon si la pièce reste fraîche, et dans un logement inoccupé la sortie des adultes peut attendre le retour des habitants (université du Kentucky). Aspirez toutes les pièces le jour de votre retour, sortez le sac du logement, et suivez la marche décrite dans notre article sur les [puces après les vacances ou dans un logement vide](/blog/puces-retour-de-vacances-logement-vide).',
      'Troisième cas, celui des changements d’occupants. En 2023, Wikipédia chiffrait à **8,2 %** la part des logements vacants : entre deux baux, un appartement peut rester fermé des semaines. Si le précédent occupant avait un chat, ses puces ont pu survivre au cocon dans le parquet ou la moquette et accueillir le nouvel arrivant. Conservez l’état des lieux, photographiez vos piqûres avec la date, et prévenez par écrit le propriétaire.',
      'Enfin, les maisons sans animal. Le NPIC range rongeurs et animaux sauvages parmi les transporteurs de puces ; un chat sans maître en laisse aussi dans ses couchettes. Dans une ville bordée par l’eau sur deux côtés, avec ses caves et ses sous-sols, nous regardons donc aussi en bas. Si des souris ou des rats sont à l’origine, une [dératisation au Perreux-sur-Marne](/deratisation/le-perreux-sur-marne) supprime la source. Fauteuil chiné, carton de déménagement : notre article [puces à la maison sans animal](/blog/puces-maison-sans-animal) examine ces autres pistes.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces au Perreux-sur-Marne (94170) : déroulé d’une intervention',
    etapes: [
      { t: 'Quelques questions et une photo', x: 'Combien d’animaux, depuis quand, retour de vacances, emménagement récent, achat d’un canapé d’occasion : chaque réponse oriente la recherche. Une photo de l’insecte ou des piqûres suffit pour confirmer et vous annoncer le prix, à partir de **120 € TTC** en appartement ; pavillon ou local, sur devis ([tarifs anti-puces](/tarifs/puces)).' },
      { t: 'Le tour du logement, puis du jardin', x: 'Le technicien démarre au couchage de l’animal et reconstitue ses trajets : canapé, tapis, appui de fenêtre, dessous de lit, plinthes, rainures du parquet. Pour un pavillon, il passe au sous-sol, monte voir les combles et fait le tour du jardin, de la terrasse à la cabane. En immeuble, il note les signes de rongeurs près des caves. Pour un foyer sans animal, ce parcours révèle l’origine.' },
      { t: 'Produit au sol, vapeur sur les tissus', x: 'Nous pulvérisons un **insecticide à usage professionnel associé à un régulateur de croissance** au ras des sols, le long des plinthes et sur l’ameublement textile : les adultes disparaissent, les œufs et les larves n’arrivent plus au terme de leur développement. La **vapeur sèche** traite ensuite l’assise du canapé, les coussins et le panier. Le vétérinaire se charge de l’animal, et nous choisissons la date de notre venue en fonction de son rendez-vous.' },
      { t: 'L’après et la garantie', x: 'Une quinzaine de jours après notre passage, des adultes sortent encore des cocons formés avant : un coup d’aspirateur chaque jour ou un jour sur deux, pas de lavage à grande eau, réservoir vidé à l’extérieur. Si l’activité se prolonge **plus de 4 semaines**, l’université du Kentucky estime qu’un nouveau traitement peut être nécessaire : nous revenons **si besoin**, sous **garantie 1 an**. L’attestation remise sert pour votre bailleur ou votre syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces au Perreux-sur-Marne (94170) : cinq situations vécues sur le terrain',
    cas: [
      { t: 'Le pavillon du Parc et les chats de passage', x: 'Votre chat sort, d’autres entrent dans le jardin, et l’un d’eux dort sous la terrasse. Les œufs s’accumulent dans ces coins sombres et votre animal les rentre au salon. Nous traitons la maison, vous montrons les recoins à dégager (dessous de terrasse, pied de haie, vieux coussins) et vous rappelons que le soleil dessèche les jeunes puces.' },
      { t: 'Un appartement près de la gare repris après un locataire qui avait un chat', x: 'Aucun animal, un logement remis à neuf, et des boutons aux chevilles dès les premiers jours. Les cocons du précédent occupant avaient survécu au ménage. Nous traitons sols et tissus, remettons une attestation à adresser au propriétaire, tenu par la loi de livrer un logement sans parasites.' },
      { t: 'Un chien promené chaque matin au bord de la Marne', x: 'Le chien se gratte depuis deux semaines, puis toute la famille se fait piquer. Pendant que le vétérinaire traite le chien, nous traitons la maison, panier, tapis et canapé compris, pour que les puces restées au sol ne le réinfestent pas.' },
      { t: 'La maison rouverte après les grandes vacances', x: 'Tout l’été sans occupants, et dès la première nuit des piqûres en série. Les puces formées patientaient dans leurs cocons au frais. Nous traitons l’ensemble des pièces où vivait l’animal avant le départ, pas uniquement la chambre où l’on se fait piquer, puis nous vous laissons un calendrier d’aspiration pour les quinze jours qui suivent.' },
      { t: 'Un sous-sol humide dans le sud de la ville', x: 'Pas d’animal à la maison, mais des piqûres au rez-de-chaussée. Dans le sous-sol, des crottes de souris : les rongeurs avaient apporté leurs puces. Nous traitons le logement et vous orientons vers une intervention contre les [souris au Perreux-sur-Marne](/souris/le-perreux-sur-marne), faute de quoi les puces reviendraient avec eux.' },
    ],
  },
  quiPaie: {
    titre: 'Puces au Perreux-sur-Marne : qui prend en charge le traitement ?',
    paras: [
      'Côté location, tout part d’un texte : la loi du 6 juillet 1989, dont l’article 6 interdit de louer un bien où se seraient installés parasites ou **espèces nuisibles**. Le site service-public.fr inscrit d’ailleurs l’absence d’animaux nuisibles parmi les exigences de décence. Si les puces piquent dès la remise des clés, surtout après des semaines de vacance, c’est en principe au **propriétaire** d’en supporter le coût : prévenez-le par lettre ou courriel, clichés datés à l’appui.',
      'Si votre animal est à l’origine de l’infestation en cours de bail, le traitement vous incombe normalement. La règle s’inverse quand la cause est collective, rongeurs dans les caves ou chats installés dans une cour : le **syndic** ou le **bailleur** fait intervenir, et la réglementation des charges locatives classe la désinsectisation des parties communes dans les **dépenses récupérables**.',
      'En pavillon, le propriétaire occupant finance seul le traitement. En copropriété, prévenez le gestionnaire et les voisins concernés en même temps, faute de quoi la source continue de produire des puces au sous-sol. Pièces traitées et cause probable figurent sur notre attestation ; pour les droits et devoirs de chacun, voyez [nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel prix pour un traitement anti-puces au Perreux-sur-Marne ?', a: 'Comptez **120 € TTC** minimum pour un appartement, devis gratuit avant de venir. Pour un pavillon et son jardin, une infestation installée ou des locaux d’entreprise, nous chiffrons au cas par cas ([prix anti-puces](/tarifs/puces)).' },
    { q: 'Une urgence un samedi soir au Perreux : pouvez-vous venir ?', a: 'Oui, nos équipes basées à Saint-Maurice travaillent sept jours sur sept, soirées incluses. Un bébé piqué, une entrée dans les lieux le lendemain : dites-le dès l’appel, nous adaptons le créneau.' },
    { q: 'J’habite le Parc du Perreux et le chat du voisin dort sous ma terrasse : est-ce un problème ?', a: 'Oui, car ses puces pondent là où il se couche, et votre propre animal ramène ensuite les nouvelles générations dans la maison. Fermez l’accès au dessous de terrasse, dégagez la haie et laissez entrer le soleil, qui dessèche les jeunes puces.' },
    { q: 'Mon chien se promène sur le quai de Champagne : peut-il y attraper des puces ?', a: 'Le risque tient moins au quai qu’aux talus ombragés et humides et aux rencontres avec d’autres chiens. Une pelouse en plein soleil est défavorable aux jeunes puces (NPIC). Le vétérinaire choisira la protection.' },
    { q: 'Notre maison du sud du Perreux a une cave humide : les puces peuvent-elles s’y installer ?', a: 'L’humidité intervient dans la durée du cycle de la puce, et une cave sert parfois d’abri à des rongeurs, qui peuvent apporter des puces (NPIC). Si vous trouvez des crottes, une [dératisation au Perreux-sur-Marne](/deratisation/le-perreux-sur-marne) règle la source ; la maison se traite en parallèle.' },
    { q: 'Je viens d’emménager près de la gare Nogent - Le Perreux et je me fais piquer : d’où viennent ces puces ?', a: 'Sans animal chez vous, pensez à l’occupant précédent : dans un logement resté vide, l’émergence des puces peut être retardée jusqu’à l’arrivée de quelqu’un (université du Kentucky). Photographiez les piqûres et écrivez au propriétaire.' },
    { q: 'Habiter près de la Marne augmente-t-il le risque de puces ?', a: 'La rivière elle-même n’amène pas de puces. Ce sont les recoins ombragés et humides des jardins et des berges, les rongeurs et les animaux errants qui comptent.' },
    { q: 'Notre vieille villa du Perreux a des parquets anciens : les puces s’y cachent-elles ?', a: 'Oui, entre les lames : œufs, larves et cocons s’y abritent du passage de l’aspirateur. Le traitement suit chaque rainure et le pied des plinthes ; ensuite, glissez l’embout plat de l’aspirateur dans les joints un jour sur deux pendant deux semaines.' },
    { q: 'Notre chat a pris ses quartiers dans l’abri de jardin : l’inclure au traitement ?', a: 'Si le chat y passe ses nuits, oui : couverture, coussins et plancher de la cabane gardent œufs et cocons. Nous l’intégrons au devis. Sortez les tissus usés et laissez la porte ouverte au soleil.' },
    { q: 'Aux Joncs-Marins, mon chien croise d’autres chiens chaque jour : comment éviter les puces ?', a: 'Le contact entre animaux est une voie de transmission. Une protection antiparasitaire choisie avec le vétérinaire, un coup d’œil au pelage après la promenade et une aspiration régulière du panier et des tapis limitent les risques à la maison.' },
    { q: 'Nous partons tout l’été et laissons la maison fermée : que faire avant et après ?', a: 'Avant de partir, aspirez chaque pièce, lavez le couchage de l’animal à 60 °C et sortez le sac. Au retour, recommencez dès le premier jour : une puce formée peut attendre jusqu’à un an dans son cocon au frais (université de Californie).' },
    { q: 'En plein hiver, faut-il encore traiter des puces au Perreux ?', a: 'Oui. Dehors, le froid ralentit les choses ; à l’intérieur, le chauffage maintient les sols tièdes, et le développement de la puce, qui dépend de la température et de l’humidité, se poursuit. Un traitement de janvier se mène comme un traitement d’août.' },
    { q: 'Faut-il traiter le chien et la maison en même temps ?', a: 'Oui, ou à un ou deux jours d’intervalle. Soigné seul, l’animal se recharge en puces au sol ; traitée seule, la maison voit revenir les puces de l’animal. Le vétérinaire choisit le produit, nous calons notre date sur la sienne.' },
    { q: 'Combien de temps quitter la maison pendant l’intervention ?', a: 'Jusqu’au séchage complet du produit, dont le technicien vous donne l’heure selon la formule employée. L’animal reste ailleurs, l’aquarium est couvert et sa pompe arrêtée, les enfants ne jouent pas au sol avant le séchage.' },
    { q: 'Est-il normal de voir encore quelques puces après votre passage ?', a: 'Oui, pendant une quinzaine de jours : les adultes formés avant le traitement sortent de leurs cocons (université de Californie). Aspirez régulièrement. Au-delà de 4 semaines, appelez-nous, nous revenons si besoin.' },
    { q: 'Les puces peuvent-elles transmettre un ver à notre chien ?', a: 'Oui, c’est même la voie connue du ténia **Dipylidium caninum** : un chien ou un chat qui ingère une puce peut s’infester, et plus exceptionnellement un enfant. Le vétérinaire suit l’animal ; pour un enfant, voyez un médecin ou un pharmacien.' },
    { q: 'Un fumigène acheté en grande surface peut-il suffire ?', a: 'Non, et c’est aussi l’avis de l’université du Kentucky, qui ne les conseille pas contre les puces. Larves et cocons se cachent au ras du sol : c’est là que doit porter le produit.' },
    { q: 'Comment distinguer une piqûre de puce avant de vous appeler ?', a: 'Des boutons groupés sur les chevilles évoquent la puce. Si vous capturez l’insecte, photographiez-le : nous l’identifions gratuitement, et notre **exterminateur** sait quel traitement prévoir. L’outil [identifier un nuisible](/identifier-nuisible) vous guide aussi.' },
    { q: 'Venez-vous dans les villes qui entourent Le Perreux-sur-Marne ?', a: 'Oui, dans chacune de celles qui la touchent : [Nogent-sur-Marne](/puces/nogent-sur-marne), [Bry-sur-Marne](/puces/bry-sur-marne), [Champigny-sur-Marne](/puces/champigny-sur-marne), [Fontenay-sous-Bois](/puces/fontenay-sous-bois) et Neuilly-Plaisance, côté [Seine-Saint-Denis](/puces/seine-saint-denis), ainsi que dans tout le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Que transmettre pour recevoir un devis rapidement ?', a: 'Quelques clichés (l’insecte capturé, vos boutons, le panier, le revêtement de sol), la superficie, appartement ou pavillon, le nom de votre rue ou de votre quartier : envoyez le tout sur WhatsApp ou appelez le **07 68 07 72 19**, le devis ne coûte rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_P,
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
      titre: 'Se débarrasser des puces au Perreux-sur-Marne (94170) : l’essentiel en sept lignes',
      points: [
        '**Budget** : à partir de 120 € TTC pour traiter un appartement contre les puces ; pavillon ou local chiffré sur devis ([grille des prix](/tarifs/puces)).',
        '**Cible principale** : le sol et les tissus, qui abritent 95 puces sur 100.',
        '**Origine à élucider** : animal de la maison, chats des jardins voisins, précédent occupant, logement resté clos, rongeurs en sous-sol.',
        '**Double action** : produit à régulateur de croissance pour les sols, vapeur sèche pour panier et canapé.',
        '**Vétérinaire** pour l’animal, à la même date que nous.',
        '**Quinze jours d’aspirateur** ensuite ; nouveau passage si besoin, garantie d’un an.',
        '**Urgence** : chaque jour, soir et week-end inclus, au départ de Saint-Maurice ; voiture banalisée à la demande.',
      ],
    },
    barometre: 'Longueur du bond, nombre d’œufs, durée de développement, proportion de chaque stade : nos chiffres sont tous adossés aux sources listées en pied de page. Le dossier complet se trouve dans [les puces, tout savoir](/blog/puces-tout-savoir) ; notre offre régionale est décrite sur la page [désinsectisation contre les puces en Île-de-France](/services/puces).',
    interventionNote: 'Ce que chaque geste du technicien vise, stade par stade, est expliqué dans [le cycle de vie de la puce](/blog/cycle-de-vie-puce). Pour vérifier qu’il s’agit bien de puces, [identifier un nuisible](/identifier-nuisible) vous pose quelques questions simples.',
    methodes: {
      titre: 'Régulateur de croissance, vapeur, aspirateur : l’élimination des puces au Perreux-sur-Marne',
      intro: 'L’œuf tombe du pelage, la larve fuit la lumière au fond du tapis, le cocon se colle aux plinthes : à chaque cachette correspond un outil, et nous les faisons travailler ensemble.',
      items: [
        { t: 'Pulvérisation professionnelle', x: 'Un insecticide doublé d’un régulateur de croissance, que notre technicien Certibiocide applique au plancher, aux plinthes et aux tissus : l’adulte meurt, la descendance ne parvient pas à maturité.' },
        { t: 'Générateur de vapeur sèche', x: 'Chaleur intense et très peu d’eau, pour l’assise du canapé, les coussins et le couchage de l’animal, sans produit.' },
        { t: 'Aspiration', x: 'Redoutable sur les œufs d’une moquette, médiocre sur les larves (15 à 27 % retirées) : elle épaule le traitement, elle ne le remplace pas.' },
        { t: 'Lavage chaud', x: 'Panier, plaids, draps et housses en machine à 60 °C la veille ; le canapé et les gros coussins passent à la vapeur.' },
        { t: 'Fumigènes exclus', x: 'L’université du Kentucky les déconseille contre les puces : nous préférons travailler pièce par pièce là où larves et cocons se développent.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation au Perreux-sur-Marne : six engagements contre les puces',
      items: [
        { t: 'Un tarif annoncé', x: 'À partir de 120 € TTC pour un appartement ; pour un pavillon ou un commerce, un devis gratuit établi sur photo, sans déplacement.' },
        { t: 'L’origine avant tout', x: 'Chats du quartier, animal du foyer, bail récent, maison fermée, rongeurs, fauteuil chiné : nous cherchons jusqu’à trouver, faute de quoi les puces reviendraient.' },
        { t: 'Intérieur et extérieur', x: 'Chaque pièce où passe l’animal, ses couchettes, les tissus, et au besoin la terrasse et la cabane.' },
        { t: 'Le Certibiocide', x: 'Des produits réservés aux professionnels, manipulés par des techniciens certifiés qui vous disent quoi faire avec les enfants et les animaux.' },
        { t: 'Une arrivée sans enseigne', x: 'Sur simple demande, nous venons dans un véhicule banalisé.' },
        { t: 'Des engagements signés', x: 'Garantie d’un an, retour si besoin, attestation destinée au propriétaire, au bailleur ou au syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue au Perreux-sur-Marne : préparer la maison contre les puces',
      faire: [
        'Un passage d’**aspirateur** complet (sols, plinthes, assise du canapé, dessous des lits), le **sac** noué puis déposé à l’extérieur.',
        'Une machine à **60 °C** pour la couverture du panier, les plaids, les draps et les housses.',
        'Un rendez-vous chez le **vétérinaire** calé sur notre date.',
        'Des **sols** dégagés, sous les meubles bas compris.',
        'Une **photo** de l’insecte, de vos piqûres ou du couchage, pour chiffrer.',
      ],
      eviter: [
        'Allumer un **fumigène** ou vider un aérosol du commerce.',
        'Laver le carrelage à **grande eau** la veille.',
        'Installer le panier dans une **nouvelle pièce** : la zone à traiter s’agrandit.',
        'Oublier les **soins de l’animal**.',
        'Stocker les coussins douteux dans la **cabane** ou au sous-sol, où les puces vous attendront.',
      ],
      note: 'Vous vous faites piquer alors que personne n’a d’animal chez vous ? Lisez d’abord [puces à la maison sans animal](/blog/puces-maison-sans-animal), puis écrivez-nous avec une photo.',
    },
    tarifsIntro: 'Au Perreux-sur-Marne, notre devis tient compte de la superficie, des pièces où vit l’animal, du type de revêtement et, en pavillon, du jardin et des dépendances. Le chiffre vous est donné à distance, sur photo ou au téléphone, avant toute visite.',
    garantie: {
      titre: 'Encore des puces après le traitement au Perreux-sur-Marne ? Notre garantie',
      paras: [
        'Les premiers jours, quelques adultes peuvent encore se montrer : ils émergent de cocons tissés avant notre venue durant une quinzaine de jours, et l’université du Kentucky admet que certains subsistent plusieurs semaines. Rien d’anormal, poursuivez l’aspiration.',
        'Passé **un mois**, une activité qui dure peut appeler un nouveau traitement. Notre **garantie d’un an** prévoit ce retour, précédé d’une recherche de ce qui a coincé : animal resté sans soin, chats du voisinage, rongeurs, pièce laissée de côté.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs et professionnels du Perreux-sur-Marne : traiter les puces d’un immeuble',
      intro: 'Une origine collective touche plusieurs foyers à la fois. Chacune de nos visites se solde par une attestation et un compte rendu écrit.',
      items: [
        { t: 'Copropriétés', x: 'Quand plusieurs lots se grattent, nous remontons la piste jusqu’aux caves ou à la cour, traitons communs et logements atteints, et associons une dératisation si les rongeurs sont en cause.' },
        { t: 'Bailleurs privés', x: 'Désinsectisation d’un appartement libre avant l’arrivée du locataire suivant, quand l’ancien avait un animal ; attestation pour le dossier.' },
        { t: 'Maisons louées', x: 'Pavillon entre deux occupants : contrôle du jardin, de la cabane et du sous-sol en plus des pièces, sur devis.' },
        { t: 'Métiers animaliers', x: 'Salons de toilettage, pensions, refuges : passages réguliers sur sols et tissus, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement au Perreux-sur-Marne : garder la maison sans puces',
      items: [
        { t: 'Protection de l’animal', x: 'Un antiparasitaire prescrit par le vétérinaire, à renouveler comme il l’indique.' },
        { t: 'Aspirateur régulier', x: 'Sols, plinthes, canapé : enlever les œufs avant qu’ils n’éclosent coupe le cycle à la racine.' },
        { t: 'Couchage lavé', x: 'Coussin et couverture du panier en machine à 60 °C, de façon régulière.' },
        { t: 'Jardin ouvert à la lumière', x: 'Dessous de terrasse, pied de haie, cabane : dégagez les couchettes des chats, le soleil dessèche les jeunes puces.' },
        { t: 'Sous-sol sous contrôle', x: 'Au moindre indice de souris ou de rat en cave, faites intervenir : les rongeurs transportent des puces.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces au Perreux-sur-Marne (94170) : une société de désinsectisation disponible 7j/7',
      paras: [
        'Bébé couvert de boutons, état des lieux d’entrée compromis, parent âgé qui ne trouve plus le sommeil : ces cas sont des **urgences**, et ils passent avant les autres, en soirée comme le week-end.',
        'Envoyez votre photo sur WhatsApp ou téléphonez au **07 68 07 72 19** : prix et heure de passage vous sont indiqués sur-le-champ. Notre **exterminateur de puces** arrive de Saint-Maurice muni du pulvérisateur et de la vapeur sèche, pour traiter la maison entière dès la première visite.',
      ],
    },
    mairieNote: 'Au Perreux-sur-Marne, quand des rongeurs ou des chats errants installés dans les parties communes sont à l’origine des puces, prévenez en priorité le **syndic** ou le **bailleur**. Animaux errants sur les berges ou la voie publique, immeuble dont la salubrité se dégrade : la mairie peut alors être alertée.',
  },
}

export default fiche
