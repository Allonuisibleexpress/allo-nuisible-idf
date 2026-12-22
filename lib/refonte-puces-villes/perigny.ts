// Puces à Périgny : page refondue sur le modèle de Créteil (22/12/2026).
// Faits sur la ville : infos.py (Insee : 2 724 habitants, 2,76 km², 987 hab/km²) ; article Wikipédia complet
// (maquettes/outils/derat-blocs/wiki/perigny.txt) : environ 30 km au sud-est de Paris, méandre de l’Yerres à l’est, Rigaude,
// plateau de Brie, Essonne au sud et Seine-et-Marne à l’est, altitude 42 à 97 m, climat (hiver froid, station de Mandres-les-Roses),
// cadre champêtre, logements (171 en 1968, 1 064 en 2017 ; en 2017 : 852 maisons soit 80,1 %, 51 logements vacants),
// trois fiefs autour de l’église Saint-Leu-et-Saint-Gilles, canalisations anciennes de Périgny-le-Petit, moulin sur l’Yerres,
// château de Périgny-le-Petit (XVIIe), communes limitrophes.
// Colombier, puits de la ruelle des Clos, sentier sous les Jardins, rue du Moulin-Neuf, route de Varennes-Jarcy : descriptions des photos.
// Limitrophes (article de la commune) : Mandres-les-Roses (page puces), Servon, Brie-Comte-Robert, Varennes-Jarcy, Boussy-Saint-Antoine (sans page puces).
// Écartés : personnalités et événement de 1938, noms des écoles, date de reconstruction de l’église (XVIe ou XVIIIe selon les
// passages de l’article), menhir non confirmé, chiffres Insee 2023 repris de nos anciennes pages, chemins et puits non situés par l’article.
// Photos : 5 jamais utilisées sur les pages fourmis et chenilles de la ville ; aucune ne partage son fichier Commons avec une autre.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94056', 'Périgny')
const WIKI = wiki('Périgny (Val-de-Marne)', 'Yerres, Rigaude, relief et climat ; parc pavillonnaire recensé entre 1968 et 2017 ; anciens fiefs, moulin, château ; voisines')

const fiche: RefontePun = {
  maj: '2026-12-22',
  accroche: 'Un chien qui rentre du sentier en se mordillant les flancs, un chat qui fait la sieste dans la remise, une maison rouverte après des mois d’absence : à Périgny, village resté champêtre au-dessus de l’Yerres, les puces passent du jardin au parquet sans bruit. Nous cherchons par où elles sont arrivées, puis notre traitement couvre chaque pièce touchée.',
  societe: {
    titre: 'Société de désinsectisation à Périgny (94520) : des puces de village, entre jardins, murets et champs',
    paras: [
      'Quand l’animal se gratte, le réflexe est de s’occuper de lui seul. Or le pelage ne porte qu’une fraction minuscule de l’infestation : environ **5 %**, contre **95 %** qui demeurent dans la maison, encore œufs, larves ou cocons. C’est cette part cachée, au sol, dans les tapis, les fauteuils et le panier, que notre **société de désinsectisation** vient traiter, le vétérinaire se chargeant du chien ou du chat.',
      'Périgny, appelée aussi Périgny-sur-Yerres, réunit **2 724 habitants** sur **2,76 km²** (Insee). D’après Wikipédia, elle se trouve à environ 30 km de Paris vers le sud-est, surplombe un méandre de l’**Yerres** qui la limite côté est, mord un peu sur le **plateau de Brie** et se trouve drainée par la **Rigaude**. Au sud commence l’Essonne, à l’est la Seine-et-Marne ; l’altitude grimpe de **42 à 97 mètres**. Rares sont les logements sans bout de terrain, et c’est justement par lui que les puces entrent.',
      'Nos techniciens **Certibiocide** arrivent de **Saint-Maurice** pour le traitement, du lundi au dimanche, de jour comme en soirée. Si un rongeur a apporté les puces, la [dératisation à Périgny](/deratisation/perigny) et la page [souris à Périgny](/souris/perigny) complètent notre visite. Une série de boutons en ligne sur le dos ou les bras, plutôt qu’en grappes aux chevilles, oriente vers les [punaises de lit à Périgny](/punaises-de-lit/perigny).',
    ],
  },
  chiffres: [
    { valeur: '80 %', texte: 'des logements recensés à Périgny en 2017 étaient des maisons (852 sur 1 064, Wikipédia, données Insee) : pelouses, terrasses, remises et garages servent de relais aux puces.', source: WIKI },
    { valeur: '987 hab/km²', texte: 'à Périgny (2 724 habitants pour 2,76 km², Insee) : un habitat lâche, où chats et petits animaux circulent sans obstacle de parcelle en parcelle.', source: GEO },
    { valeur: '5 %', texte: 'seulement d’adultes dans une colonie de puces, quand les œufs pèsent 50 %, les larves 35 % et les cocons 10 % : l’insecte qui saute n’est que la partie visible.', source: WIKI_FLEA },
    { valeur: '25 œufs', texte: 'pondus quotidiennement par la femelle de la puce du chat, qui en laisse de 1 000 à 2 000 avant de mourir : il suffit de quelques individus rapportés de l’herbe pour coloniser un séjour.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Périgny : vieilles pierres, sentes ombragées, pavillons et bord des champs',
    intro: 'Moins de trois kilomètres carrés, mais des décors très variés : souvenirs de trois anciens fiefs autour de l’église paroissiale, sentes entre les clôtures, rues résidentielles, champs du plateau. Cinq photos prises dans la commune, et pour chacune ce qu’un technicien regarde quand il y est appelé pour des puces.',
    zones: [
      {
        nom: 'Sous l’échafaudage du colombier, le souvenir des domaines',
        texte: 'Wikipédia raconte un village né de trois petits fiefs, **Périgny-le-Grand**, **Montigny** et **Périgny-le-Petit**, regroupés près de l’église Saint-Leu-et-Saint-Gilles ; ce dernier conserve un **château du XVIIe siècle**, et des canalisations anciennes ont été repérées sur son domaine. Le **colombier**, tour de pierre actuellement restaurée, témoigne lui aussi du bâti ancien. Vieux murs, granges, greniers et dépendances offrent aux souris et aux chats des coins tranquilles ; il leur suffit d’y dormir quelques nuits pour y laisser des œufs, que l’on retrouve ensuite dans un tapis ou une corbeille.',
        photo: photoVille('perigny', 'colombier.jpg', 'Le colombier de Périgny, tour de pierre entourée d’un échafaudage de restauration', 'Le **colombier** en restauration : près des bâtiments anciens, un chat ou une souris de passage peut semer des puces dans les dépendances.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Colombier_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Ruelle des Clos : un puits, des planchers d’autrefois',
        texte: 'Ruelle des Clos, une margelle de pierre fermée par une porte en planches rappelle le temps où l’eau se puisait dans la cour. Dans le bâti ancien de Périgny, on peut encore trouver des planchers de bois, des escaliers, des caves et des soupiraux. Pour une puce, c’est un décor rêvé : des fentes obscures entre les lattes, un peu de fraîcheur humide au ras du sol, et la poussière riche en débris dont les larves se nourrissent. Dans ce genre de maison, notre pulvérisation insiste sur les rainures du plancher et le pied des murs.',
        photo: photoVille('perigny', 'derat-puits-ruelle-des-clos.jpg', 'Ancien puits de pierre fermé par une porte de bois, ruelle des Clos à Périgny', 'Le **puits de la ruelle des Clos** : dans les maisons d’autrefois, les larves de puces s’abritent au creux des vieilles lattes.', 'Chabe01 (tag flouté)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Puits_Ruelle_Clos_-_P%C3%A9rigny_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Sentier sous les Jardins, un tunnel de lierre',
        texte: 'Des sentes étroites se faufilent entre les clôtures de Périgny. Celle que l’on appelle **sentier sous les Jardins** montre des pavés mangés par le lierre, des ronces et un feuillage si dense qu’il garde l’ombre en plein mois de juillet. Chats du voisinage ou animaux sauvages peuvent l’emprunter à la nuit tombée, et le centre américain NPIC range la faune sauvage au nombre des hôtes qui introduisent ces parasites chez soi. Le soleil tue les jeunes stades en les desséchant ; sous ce toit végétal, ils ne risquent rien.',
        photo: photoVille('perigny', 'sentier-sous-les-jardins.jpg', 'Le sentier sous les Jardins à Périgny, chemin pavé envahi par le lierre, les ronces et les feuillages', 'Le **sentier sous les Jardins**, voûté de lierre : ombre et humidité réunies, le décor idéal des larves de puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Sous_Jardins_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Rue du Moulin-Neuf, haies hautes et terrains clos',
        texte: 'Un mur de moellons à gauche, une rangée de conifères à droite, des bornes sur le trottoir : la **rue du Moulin-Neuf** a l’allure de bien des rues résidentielles du village. Wikipédia décrit un parc de logements surtout pavillonnaire, qui a bondi de 171 unités en 1968 à 1 064 en 2017. Derrière chaque haie, il y a une terrasse, un abri, une niche peut-être. Le chien fait le tour du terrain, le chat franchit le muret, et les puces voyagent avec eux jusqu’au panier, sous le canapé et au bas du lit.',
        photo: photoVille('perigny', 'rue-du-moulin-neuf.jpg', 'La rue du Moulin-Neuf à Périgny, longée par un mur de pierre, des bornes et une haie de conifères', 'La **rue du Moulin-Neuf** et ses clôtures : derrière, terrasses et niches font passer les puces du dehors au dedans.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Moulin_Neuf_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Vers Varennes-Jarcy, herbes folles et cultures',
        texte: 'La **route de Varennes-Jarcy** emprunte son nom à la commune limitrophe du sud, située en Essonne. Sur le cliché, des graminées hautes encadrent l’asphalte, avec des champs d’un côté et les dernières habitations de l’autre. La petite faune des champs peuple ces bas-côtés et transportent leurs parasites jusque dans les jardins. Quand la moisson est faite et que les nuits fraîchissent, les rongeurs cherchent un toit : sans chat ni chien à la maison, une infestation de puces nous fait toujours vérifier cette hypothèse.',
        photo: photoVille('perigny', 'derat-route-de-varennes-jarcy.jpg', 'Route de Varennes-Jarcy bordée de hautes herbes à Périgny', 'En direction de **Varennes-Jarcy**, des herbes hautes le long des cultures : la petite faune des talus y entretient ses puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_Varennes_Jarcy_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_5.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les puces à Périgny : adulte, larve, cocon et morsures en images',
    intro: 'Les démangeaisons se remarquent bien avant l’insecte. Mettez ce que vous voyez en regard de ces quatre clichés ; au moindre doute, une photo par WhatsApp suffit, et notre avis est gratuit avant tout traitement.',
    items: [
      {
        nom: 'L’adulte, brun et bondissant',
        texte: 'Long de **1 à 3 mm**, sans ailes, il possède un corps **aplati latéralement** qui glisse dans la fourrure comme une lame. Grâce à ses pattes postérieures, il franchit **18 cm** en hauteur et **33 cm** d’un bond. Sur un chien autant que sur un chat (prélèvements à l’appui), plus de **90 %** des spécimens sont des « puces du chat ». Les adultes pesant **5 %** de la population, en surprendre trois ou quatre sur un tapis laisse deviner une foule d’autres en développement.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : l’espèce reine des pelages de chiens et de chats, à Périgny aussi.' },
      },
      {
        nom: 'La larve, discrète au ras du sol',
        texte: 'Blanchâtre, allongée, **sans aucune patte**, elle se terre loin de la lumière et ne grimpe pas sur l’animal. Elle grouille dans la poussière des tapis, des rainures du plancher ou du fond du panier ; les larves comptent pour **35 %** de la colonie. Contre elles, l’aspirateur reste faible : sur une moquette, environ **90 % des œufs** partent dans le sac, mais pas plus de **15 à 27 %** des larves. Le traitement des sols comble cet écart.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : à Périgny, on la déniche dans les fentes du parquet ou sous la corbeille, jamais dans le poil.' },
      },
      {
        nom: 'Le cocon, enrobé de poussière',
        texte: 'Une fois grande, la larve fabrique une coque soyeuse qui se couvre de débris et se fond dans le décor, au pied des plinthes, sous la commode, au fond des angles. Protégée ainsi, une puce prête à éclore peut temporiser **jusqu’à 12 mois** tant que la pièce reste fraîche. Chaleur, vibration d’un pas, souffle d’un animal : ces signaux la font sortir. D’où les piqûres qui persistent pendant environ **deux semaines** malgré un traitement doté d’un régulateur de croissance.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** alignés le long du bois : dans une maison de Périgny longtemps fermée, ils guettent les premiers pas.' },
      },
      {
        nom: 'Les morsures, au bas des jambes',
        texte: 'Des petits points rouges en bouquet, qui démangent sans répit, aux chevilles et aux mollets surtout : l’insecte bondit depuis le sol et n’atteint guère plus haut. Moustique et punaise de lit laissent d’autres signatures sur la peau, comme le montre notre comparatif [puce, punaise ou moustique : reconnaître les piqûres](/blog/piqures-punaise-puce-ou-moustique-difference). Si la peau s’infecte ou réagit fort, montrez-la à un pharmacien ou à votre médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** en bouquet sur une jambe : la hauteur du saut explique leur place.' },
      },
    ],
  },
  local: {
    titre: 'Vivre avec un jardin à Périgny : les routes que suivent les puces',
    paras: [
      'Le terrain d’abord. Wikipédia souligne que Périgny a préservé son caractère champêtre, et les photos de ses sentes et de ses rues le montrent : haies touffues, murets, jardins clos. Un matou errant qui dort sous la terrasse, un hérisson qui traverse la pelouse, et voilà des œufs tombés dans un coin sec et abrité. Votre chien s’y couche, puis rentre au salon. Débroussailler le dessous des terrasses, faucher les herbes hautes et faire entrer la lumière rend ces cachettes hostiles, puisque le soleil dessèche les jeunes puces.',
      'Ensuite, la maison qui sommeille. Résidence ouverte seulement l’été, logement quitté pour un long séjour, bien en vente qui reste vide (Wikipédia relevait 51 logements vacants en 2017) : dans un local sans occupants, l’éclosion des adultes peut se trouver retardée jusqu’à leur retour (université du Kentucky). Les premiers pas réveillent alors des cocons vieux de plusieurs mois. Avant de défaire les valises, passez l’aspirateur dans chaque pièce, jetez le sac dehors, puis lisez [puces au retour de vacances et logement vide](/blog/puces-retour-de-vacances-logement-vide) si les piqûres continuent.',
      'Troisième filière, typique d’un village bordé de cultures : les **rongeurs**. Après la récolte et aux premiers froids, mulots et souris délaissent les champs pour les garages, les combles et les vides sanitaires ; leurs puces finissent par descendre dans les chambres. Dans une maison sans animal, c’est la piste que nous vérifions en priorité. Si des crottes ou des dégâts la confirment, nous joignons à notre passage une action contre les [souris à Périgny](/souris/perigny), faute de quoi le problème reviendrait.',
      'Reste le calendrier. Le climat local, qualifié par Wikipédia d’océanique altéré avec des hivers froids, ralentit les puces en extérieur à la mauvaise saison. Mais dans une pièce chauffée, rien ne s’arrête : il faut entre **12 et 174 jours**, selon la température et l’hygrométrie, pour passer de l’œuf à l’adulte. Une infestation découverte en octobre se règle donc sans attendre avril ; [le cycle de vie de la puce](/blog/cycle-de-vie-puce) détaille pourquoi le traitement vise chaque stade.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Périgny (94520) : quatre temps pour retrouver une maison saine',
    etapes: [
      { t: 'Poser les bonnes questions', x: 'Avez-vous un chien, un chat, un lapin ? Êtes-vous installé depuis peu ? Rentrez-vous d’un séjour ? Un fauteuil ou un tapis d’occasion est-il arrivé récemment ? Un cliché de l’insecte ou des marques nous permet de valider le diagnostic. Le coût du traitement est fixé avant le trajet : **dès 120 € TTC** s’il s’agit d’un appartement, devis pour une maison avec annexes ([tarifs](/tarifs/puces)).' },
      { t: 'Inspecter du sous-sol au grenier', x: 'Le technicien débute par la corbeille de l’animal, puis refait son parcours quotidien : sofa, tapis, chambres, rainures du plancher, plinthes. À Périgny, il ouvre aussi le garage, la cave et la remise, et grimpe aux combles ou passe la tête dans le vide sanitaire si un rongeur est soupçonné. Cette visite délimite la zone à traiter et désigne la source quand la maison n’a pas d’animal.' },
      { t: 'Pulvériser et vaporiser', x: 'Le technicien applique au sol, en bas des murs et sur les tissus d’ameublement un **insecticide professionnel couplé à un régulateur de croissance** : les adultes meurent, et ni les œufs ni les larves n’arrivent à maturité. La **vapeur sèche** se charge du sofa, des coussins et du matelas canin. L’animal, lui, reçoit son soin chez le vétérinaire, idéalement à la même date, car nous n’intervenons jamais sur lui.' },
      { t: 'Accompagner les semaines suivantes', x: 'Une quinzaine de jours durant, de nouveaux adultes émergent après le traitement : passez l’aspirateur quotidiennement ou tous les deux jours, ne lessivez pas les sols et sortez le sac dès la fin. Si des puces se montrent toujours **passé 4 semaines**, la **garantie 1 an** prévoit notre retour au besoin. Une attestation est fournie pour un propriétaire ou un gestionnaire.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Périgny (94520) : cinq histoires de maisons et de jardins',
    cas: [
      { t: 'Le chien qui revient des sentes en se grattant', x: 'Promené matin et soir entre les clôtures, le chien se gratte malgré son collier. Les coins ombragés que traversent aussi les chats du quartier et la faune sauvage expliquent tout. Le vétérinaire revoit sa protection, et nous traitons l’entrée, la corbeille et le canapé où il s’installe au retour.' },
      { t: 'Une maison rachetée à une famille qui avait un chat', x: 'Les nouveaux propriétaires emménagent dans une maison vide et propre, sans animal, et découvrent des boutons aux chevilles au bout de trois nuits. Des cocons patientaient dans les lattes du séjour. Toutes les pièces où dormait l’ancien chat sont traitées, puis l’aspiration quotidienne fait le reste pendant deux semaines.' },
      { t: 'Une chambre du rez-de-chaussée, côté champs', x: 'Personne n’a d’animal dans cette famille, mais des puces sautent sur le lit d’une chambre au ras du jardin. Au garage, le technicien relève des crottes et des sacs rongés. La désinsectisation des pièces se double d’une [dératisation à Périgny](/deratisation/perigny), puisque les souris étaient la source.' },
      { t: 'La sieste du chat dans la remise', x: 'Chaque après-midi, le chat s’allonge sur de vieux coussins posés sur l’établi. Les puces y ont prospéré, puis l’ont suivi au salon. Nous traitons la maison ; de votre côté, vous jetez les coussins, aspirez le sol de la remise et la gardez fermée quelques semaines.' },
      { t: 'Le retour après un hiver d’absence', x: 'Close de novembre à mars, la maison paraît impeccable. Le premier soir, les boutons apparaissent au salon : les cocons ont réagi aux pas. Nous traitons chaque pièce où l’animal circulait avant le départ, et pas uniquement la chambre des piqûres.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Périgny : qui règle la facture, propriétaire ou locataire ?',
    paras: [
      'Dans un village composé surtout de maisons, le scénario courant est simple : le propriétaire occupant fait intervenir une entreprise et paie lui-même. Côté location, l’article 6 de la loi du 6 juillet 1989 exige du bailleur un logement **exempt de toute infestation d’espèces nuisibles et parasites** ; le logement décent, selon service-public.fr, ne doit pas abriter d’animaux nuisibles. Des puces constatées à la remise des clés relèvent donc en principe du **bailleur**, qui finance le traitement.',
      'À l’inverse, si l’animal du locataire les a introduites en cours de bail, la dépense lui incombe en général. Exception : une source partagée, comme des rongeurs au sous-sol d’une petite résidence ou des chats logés dans un local commun. La désinsectisation de ces espaces entre dans les **charges récupérables**, et il revient au syndic ou au bailleur de la commander.',
      'Quoi qu’il arrive, signalez la situation par courrier ou par courriel, joignez des clichés datés, gardez un double. Notre attestation mentionne les pièces concernées et l’origine supposée ; pour les règles, lisez [nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie), notre guide pratique.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour un traitement contre les puces dans une maison de Périgny ?', a: 'Comptez **120 € TTC** au minimum s’il s’agit d’un appartement. Pour une maison, le devis gratuit dépend du nombre de pièces, d’un étage éventuel et des annexes à inclure (cave, garage, remise). Vous connaissez la somme avant notre venue (voir [nos tarifs puces](/tarifs/puces)).' },
    { q: 'Un traitement en urgence à Périgny, un dimanche ou un soir, c’est possible ?', a: 'Oui : 7j/7, soirées et week-ends inclus. Un nourrisson piqué, une personne fragile, un emménagement imminent ? Signalez-le d’emblée, nous adaptons l’horaire.' },
    { q: 'Périgny ou Périgny-sur-Yerres : est-ce la même zone d’intervention ?', a: 'Les deux noms désignent une seule commune, que nous couvrons en entier, des rues anciennes près de l’église aux maisons qui bordent les cultures. L’adresse ne change rien au tarif ; seul compte le logement.' },
    { q: 'Mon chien attrape des puces sur les sentes du village : comment le protéger ?', a: 'Ces passages ombragés, tapissés de lierre ou de ronces, plaisent aux jeunes puces, et chats ou animaux sauvages y circulent. Demandez au vétérinaire une protection adaptée, brossez le pelage au retour et faites traiter la maison si vous voyez des puces au sol.' },
    { q: 'Maison au bord des champs, aucun animal, et des puces : comment l’expliquer ?', a: 'Les rongeurs des cultures sont le premier suspect : à l’automne, ils s’installent au garage ou dans les combles et y abandonnent leurs puces. Autres pistes : un meuble de seconde main, un précédent occupant avec un animal. Voir [des puces à la maison sans animal](/blog/puces-maison-sans-animal).' },
    { q: 'Mes vieux planchers abritent-ils des puces ?', a: 'Très probablement, si l’infestation dure : larves et cocons se glissent entre les lattes, hors d’atteinte de la brosse. Notre traitement cible ces rainures et le pied des plinthes, puis vous y passez l’embout plat de l’aspirateur pendant quinze jours.' },
    { q: 'Le chat passe ses journées dans la remise : faut-il l’inclure ?', a: 'Oui, si l’animal y séjourne. Vieux coussins, couvertures et sol peuvent receler œufs et cocons. Jetez les tissus usés, aspirez et mentionnez la remise lors du devis pour qu’elle entre dans la zone traitée.' },
    { q: 'Piqûres au retour dans notre maison de Périgny fermée depuis l’été : pourquoi ?', a: 'Au frais, l’adulte déjà formé patiente dans sa coque jusqu’à 12 mois (université de Californie), et sans occupants l’éclosion peut attendre leur retour (université du Kentucky). Aspirez l’ensemble des pièces dès l’arrivée, puis appelez-nous pour un traitement si les boutons se multiplient.' },
    { q: 'Les chats errants qui traversent le jardin sont-ils un danger ?', a: 'Ils déposent des œufs là où ils se reposent, sous une haie, une terrasse ou un abri, et votre animal les ramasse en passant. Dégagez ces endroits, faites entrer la lumière et maintenez l’antiparasitaire de votre compagnon à jour.' },
    { q: 'Le gel de janvier débarrasse-t-il Périgny de ses puces ?', a: 'Dehors, le froid les ralentit ; dedans, le chauffage entretient le cycle, long de 12 à 174 jours au gré de la température. Une infestation de décembre demande la même réponse qu’en plein été.' },
    { q: 'Cave et garage doivent-ils être traités avec les pièces à vivre ?', a: 'Uniquement si l’animal y descend ou si un rongeur s’y est installé. Le technicien les visite et tranche avec vous : traiter une cave déserte n’a aucun intérêt, mais un nid de souris impose de s’en occuper.' },
    { q: 'Un hérisson ou un renard au jardin peut-il amener des puces ?', a: 'La faune sauvage figure parmi les porteurs possibles (NPIC). Le risque passe surtout par votre chien ou votre chat s’ils partagent les mêmes cachettes. Ne nourrissez pas ces visiteurs près de la maison et gardez votre animal protégé.' },
    { q: 'Comment éliminer les puces quand le chat ne sort jamais ?', a: 'Un chat d’intérieur peut en héberger, apportées par une souris, un visiteur ou un objet acheté d’occasion. Le vétérinaire s’occupe de lui, nous de la maison, à un ou deux jours d’écart pour couper le cycle des deux côtés.' },
    { q: 'Combien de temps sortir de la maison après la pulvérisation ?', a: 'Quelques heures, le temps du séchage complet : le technicien vous précise l’heure de retour. Emmenez l’animal, recouvrez l’aquarium après avoir coupé sa pompe, et attendez que tout soit sec avant de laisser un bébé ramper.' },
    { q: 'Est-il normal de croiser encore des puces après votre visite ?', a: 'Oui, pendant une quinzaine de jours : les cocons formés avant notre venue continuent d’éclore (université de Californie). Persévérez avec l’aspirateur. Au-delà de 4 semaines, la garantie prévoit notre retour.' },
    { q: 'Un diffuseur insecticide acheté en magasin peut-il remplacer votre passage ?', a: 'Non : l’université du Kentucky déconseille les fumigènes face aux puces. Leur nuage retombe mal dans les rainures, sous les meubles et au cœur des tapis, refuges des larves et des cocons, alors qu’un traitement ciblé des sols les atteint.' },
    { q: 'Avaler une puce peut-il donner un ver à un enfant ?', a: 'Le ténia **Dipylidium caninum** passe à l’hôte qui avale une puce infectée : c’est l’animal qui est surtout concerné, l’enfant plus rarement. Au moindre doute, consultez le médecin ou le vétérinaire ; le traitement de la maison coupe cette voie de contamination.' },
    { q: 'Que faut-il nous envoyer pour chiffrer l’intervention ?', a: 'Un cliché de l’insecte si vous parvenez à l’attraper, des boutons, de la corbeille et des sols, avec la surface, le nombre de pièces et la présence d’annexes. Le devis, gratuit, se demande par WhatsApp ou au **07 68 07 72 19**.' },
    { q: 'Et dans les villes limitrophes de Périgny, intervenez-vous ?', a: 'Oui. Parmi les communes limitrophes, [Mandres-les-Roses](/puces/mandres-les-roses) dispose de sa propre page ; Servon et Brie-Comte-Robert (Seine-et-Marne), Varennes-Jarcy et Boussy-Saint-Antoine (Essonne) sont desservies sur demande. Consultez aussi [puces dans le Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Comment distinguer une puce d’un autre petit insecte ?', a: 'Brune, comprimée sur les flancs, longue de 1 à 3 mm, elle saute. Si vous hésitez, essayez l’outil [identifier un nuisible](/identifier-nuisible) ou envoyez une photo : votre **exterminateur** vous répond gratuitement.' },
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
      titre: 'Puces à Périgny (94520) : l’essentiel à retenir en 7 points',
      points: [
        '**Tarif** : appartement dès 120 € TTC, maison et annexes sur devis gratuit ([tarifs](/tarifs/puces)).',
        '**Viser l’habitat** : près de 95 % de la colonie vit dans les sols et les tissus.',
        '**Trouver la source** : sentes et jardins, chats errants, rongeurs des cultures, maison longtemps fermée, ancien occupant.',
        '**Traitement des sols et textiles** par insecticide et régulateur de croissance, vapeur pour le couchage.',
        '**Soin de l’animal** confié au vétérinaire, à la même période.',
        '**Quinze jours d’aspirateur** après le traitement, retour si besoin, garantie d’un an.',
        '**Urgence** ? Nous venons 7j/7, le soir aussi, en voiture sans logo si vous préférez.',
      ],
    },
    barometre: 'Dimensions, bonds, ponte, durée du développement : chaque nombre cité ici renvoie à une source publique, rappelée en fin de page. Pour approfondir le traitement, voyez notre page [désinsectisation contre les puces](/services/puces) et l’article [les puces, tout savoir](/blog/puces-tout-savoir).',
    interventionNote: 'Pourquoi des puces sortent-elles encore après notre visite ? Réponse détaillée dans [le cycle de vie de la puce](/blog/cycle-de-vie-puce). Un doute sur l’insecte ? Testez [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des puces à Périgny : à quoi sert chaque outil',
      intro: 'Chaque stade se réfugie dans un endroit différent, si bien qu’aucune méthode isolée ne les touche tous. Voici notre combinaison pour une maison de village.',
      items: [
        { t: 'Le produit avec régulateur de croissance', x: 'Pièce maîtresse du traitement, pulvérisé par un applicateur Certibiocide sur sols, plinthes et tissus, il élimine les adultes et bloque la métamorphose des plus jeunes.' },
        { t: 'La vapeur sèche', x: 'Très chaude mais presque sans eau, elle assainit sofa, coussins et couchage sans les mouiller, en appui du produit.' },
        { t: 'L’aspirateur', x: 'Excellent sur les œufs, médiocre sur les larves : il prépare le terrain puis stimule l’éclosion des cocons, sans remplacer la pulvérisation.' },
        { t: 'Le lavage chaud', x: 'La veille, corbeille, plaids, housses et draps vont en machine à 60 °C ; le reste attend notre vapeur.' },
        { t: 'Les fausses bonnes idées', x: 'Diffuseurs et bombes du commerce : l’université du Kentucky ne les recommande pas, car ils n’atteignent pas les cachettes des larves.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à Périgny contre les puces',
      items: [
        { t: 'Un tarif annoncé', x: 'Appartement dès 120 € TTC, maison sur devis établi gratuitement à partir de photos.' },
        { t: 'Une vraie recherche de cause', x: 'Jardin, faune, rongeurs, précédent propriétaire, maison fermée : sans la cause, les puces reviennent.' },
        { t: 'Un périmètre complet', x: 'Toutes les pièces où va l’animal, ses textiles, et les annexes si nécessaire.' },
        { t: 'Des applicateurs certifiés', x: 'Produits professionnels autorisés, mis en œuvre par des techniciens Certibiocide qui expliquent les précautions à prendre.' },
        { t: 'De la discrétion', x: 'Voiture banalisée possible : vos voisins n’en sauront rien.' },
        { t: 'Un engagement écrit', x: 'Un an de garantie après le traitement, et une attestation à remettre à qui de droit.' },
      ],
    },
    attente: {
      titre: 'Préparer votre maison de Périgny avant notre passage contre les puces',
      faire: [
        'Aspirer chaque pièce, plinthes et dessous de meubles compris, puis vider le **sac** dans le bac du jardin.',
        'Mettre en machine, à **60 °C**, tout le linge de l’animal et de la literie.',
        'Réserver le **vétérinaire** pour la même période.',
        'Libérer le **sol** : jouets, souliers, cartons, linge.',
        'Photographier un **spécimen** ou vos marques pour le devis.',
      ],
      eviter: [
        'Déclencher un **diffuseur** insecticide juste avant.',
        'Laver le carrelage **à la serpillière** juste avant.',
        'Déplacer la **corbeille** dans une autre pièce.',
        'Négliger le **soin de l’animal** en comptant sur la maison seule.',
        'Ranger des tissus infestés au **garage** ou dans l’abri.',
      ],
      note: 'Piqué sans avoir d’animal ? Notre article [des puces à la maison sans animal](/blog/puces-maison-sans-animal) vous aide à trouver la piste avant le traitement.',
    },
    tarifsIntro: 'À Périgny, le traitement anti-puces se chiffre selon la superficie, les pièces parcourues par l’animal et les annexes. Ce prix vous est communiqué avant que le technicien ne parte.',
    garantie: {
      titre: 'Encore des puces chez vous à Périgny ? Ce que prévoit la garantie',
      paras: [
        'Voir passer quelques puces dans les semaines qui suivent est attendu : les cocons s’ouvrent encore pendant une quinzaine de jours, et l’université du Kentucky précise que des individus isolés peuvent subsister un peu plus. Tenez bon avec l’aspirateur, le produit continue d’agir.',
        'Si elles sont toujours là **après 4 semaines**, une nouvelle intervention peut être utile. Pendant **un an**, nous revenons constater, cherchons ce qui a été manqué (animal non protégé, rongeurs, chat errant, pièce oubliée) et repassons au besoin.',
      ],
    },
    pros: {
      titre: 'Bailleurs, gîtes et professionnels de Périgny : venir à bout des puces',
      intro: 'Dans un logement loué ou un lieu qui reçoit des animaux, un compte rendu écrit facilite les échanges. Nous en fournissons un à chaque visite.',
      items: [
        { t: 'Propriétaires qui louent', x: 'Intervention dans une maison ou un appartement libre avant l’entrée du prochain occupant, attestation à l’appui.' },
        { t: 'Gîtes et chambres d’hôtes', x: 'Passage entre deux séjours lorsqu’un client est venu avec son chien.' },
        { t: 'Petites copropriétés', x: 'Sous-sols et locaux partagés : recherche des rongeurs ou des chats, puis désinsectisation des zones touchées.' },
        { t: 'Activités animalières', x: 'Pension, toilettage, élevage : suivi régulier des sols et textiles, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Garder sa maison de Périgny à l’abri des puces sur la durée',
      items: [
        { t: 'Un compagnon protégé', x: 'Le vétérinaire prescrit la protection, vous respectez son calendrier.' },
        { t: 'L’aspirateur en routine', x: 'Un passage chaque semaine sur sols, plinthes et canapé emporte les œufs fraîchement tombés.' },
        { t: 'Un couchage propre', x: 'La corbeille et les plaids retournent en machine chaude de temps à autre.' },
        { t: 'Un jardin ensoleillé', x: 'Haies basses taillées, dessous de terrasse dégagés : la lumière sèche les jeunes stades.' },
        { t: 'Des accès fermés aux rongeurs', x: 'Garage et combles verrouillés avant l’automne, quand les mulots quittent les cultures.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Périgny (94520) : votre société de désinsectisation, sept jours sur sept',
      paras: [
        'Quand un bébé se couvre de boutons, qu’une personne âgée ne dort plus ou qu’un emménagement se trouve bloqué, nous parlons d’**urgences** : elles passent en tête de liste, soirs et week-ends inclus.',
        'Une photo sur WhatsApp ou un appel au **07 68 07 72 19**, et vous avez un prix puis un horaire. Votre **exterminateur de puces** quitte Saint-Maurice avec pulvérisateur et vapeur, pour un traitement complet de la maison dès son arrivée.',
      ],
    },
    mairieNote: 'À Périgny, une infestation de puces partie d’un local commun où vivent rongeurs ou chats se signale au propriétaire, au syndic ou au bailleur. Quand la voie publique ou la salubrité d’un immeuble est en jeu, la mairie peut aussi être informée.',
  },
}

export default fiche
