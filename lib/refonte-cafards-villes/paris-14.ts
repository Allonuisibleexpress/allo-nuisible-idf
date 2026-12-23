// Cafards à Paris 14e (75014) : page écrite pour l’arrondissement le 23/12/2026.
// Faits locaux : geo.api.gouv.fr, Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-14.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75114', 'Paris 14e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 14e Arrondissement (75114) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75114' }
const WIKI_P14 = wiki('14e arrondissement de Paris', 'quartiers, Catacombes, Cité internationale universitaire, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une villa près du parc Montsouris, un immeuble d’après-guerre à Plaisance, une brasserie du boulevard du Montparnasse : dans le 14e, quatre générations de bâtiments se partagent les rues. Dites-nous quand le vôtre a été construit, montrez-nous le cafard, et nous saurons par où commencer.',
  societe: {
    titre: 'Société de désinsectisation à Paris 14e (75014) : l’âge de l’immeuble, premier indice contre les cafards',
    paras: [
      'Peu d’arrondissements affichent un tel équilibre. Parmi les résidences principales du 14e construites avant 2021, **23,8 %** datent d’avant 1919, **19,9 %** de l’entre-deux-guerres, **21,2 %** des années 1946 à 1970 et **22,9 %** des années 1971 à 1990 (Insee). Aucune époque ne l’emporte vraiment. Nous préférons poser la question de la date dès le premier appel.',
      'L’arrondissement de l’Observatoire compte **136 455 habitants** sur **5,61 km²**, répartis entre Montparnasse, Plaisance, le Petit-Montrouge et le Parc-de-Montsouris. En sous-sol s’étendent d’anciennes carrières, dont les Catacombes sont la partie célèbre. Cette curiosité ne fait pas venir les blattes. Ce qui nous intéresse se trouve plus près de vous : cave, siphon, trappe, cuisine. Une **société de désinsectisation** utile commence par le banal.',
      'Au départ de **Saint-Maurice**, nos rendez-vous s’étalent du lundi au dimanche, journée et soirée, sans changement de tarif. Selon ce que vous avez trouvé, consultez aussi [punaises de lit à Paris 14e](/punaises-de-lit/paris-14), [dératisation à Paris 14e](/deratisation/paris-14), [puces à Paris 14e](/puces/paris-14) ou [nid de guêpes à Paris 14e](/destruction-nid-guepes/paris-14).',
    ],
  },
  chiffres: [
    { valeur: '16 789', texte: 'résidences principales du 14e datent d’avant 1919, et 16 145 des années 1971 à 1990. Deux âges, deux listes de vérifications avant de poser le premier point de gel.', source: INSEE },
    { valeur: '7 048', texte: 'chambres d’hôtel dans l’arrondissement, réparties entre 99 établissements. Une vigilance de routine dans les offices coûte moins qu’une chambre retirée de la vente.', source: INSEE },
    { valeur: '18 à 50', texte: 'œufs par oothèque de blatte germanique. Une seule capsule passée inaperçue derrière une plinthe suffit pour que tout recommence.', source: WIKI_GERMANIQUE },
    { valeur: '7 jours', texte: 'ou davantage : le temps qu’il faut à un appât pour faire nettement baisser une colonie. L’université de Californie lui reconnaît de meilleurs résultats qu’aux pulvérisations. Notre traitement commence donc par là, quel que soit l’âge des murs.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Paris 14e : Montparnasse, Denfert, Plaisance, Montsouris et la Cité universitaire',
    intro: 'Le tour de l’arrondissement en cinq haltes. À chacune, une question à se poser avant d’appeler et le premier geste de notre technicien une fois sur place.',
    zones: [
      {
        nom: 'Montparnasse, du boulevard au cimetière',
        texte: 'Brasseries, restaurants, hôtels, salles de spectacle : autour du **cimetière du Montparnasse** et du boulevard, on mange et on dort à toute heure. Question à se poser : l’insecte a-t-il été vu côté salle, côté cuisine ou côté livraison ? Le technicien part de ce point et refait le chemin inverse des assiettes. Chez un particulier, il demande si un commerce occupe le bas de l’immeuble et s’il partage une évacuation.',
        photo: photoVille('paris-14', 'cimetiere-du-montparnasse.jpg', 'L’allée principale du cimetière du Montparnasse bordée d’arbres', 'Le **cimetière du Montparnasse** : dans les rues voisines, brasseries et hôtels appellent un contrôle de la livraison à la plonge.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Principale_Cimeti%C3%A8re_Montparnasse_-_Paris_XIV_(FR75)_-_2024-08-29_-_1.jpg'),
      },
      {
        nom: 'Denfert-Rochereau, la rue Daguerre et Alésia',
        texte: 'Entre la place **Denfert-Rochereau**, où l’on descend aux Catacombes, la **rue Daguerre** et ses commerces, puis l’église Saint-Pierre-de-Montrouge, vers Alésia, on passe d’une rue commerçante à des adresses d’habitation. Question à se poser : avez-vous une cave, et quand y êtes-vous descendu pour la dernière fois ? Le technicien y cherche un siphon sec, un regard, des cartons posés à même le sol, puis remonte vers la cuisine.',
        photo: photoVille('paris-14', 'denfert-rochereau.jpg', 'Les pavillons de l’ancienne barrière d’octroi sur la place Denfert-Rochereau', 'La place **Denfert-Rochereau** : les Catacombes n’y sont pour rien, mais une cave oubliée mérite une visite à la lampe.', 'Coyau', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Barri%C3%A8re_d%27Enfer,_place_Denfert-Rochereau,_Paris_05.jpg'),
      },
      {
        nom: 'Plaisance, Pernety et la rue Raymond-Losserand',
        texte: 'Le long de la **rue Raymond-Losserand** se mêlent commerces, immeubles anciens et récents, cours et résidences. Question à se poser : votre immeuble a-t-il une gaine, un local à poubelles, un gardien ? Selon la réponse, nous appelons le syndic avant la visite ou nous commençons par votre seul logement. Un numéro de bâtiment et d’escalier évite de confondre deux adresses voisines dans une même résidence.',
        photo: photoVille('paris-14', 'rue-raymond-losserand.jpg', 'Une rue commerçante et ses immeubles dans le quartier de Plaisance', 'La **rue Raymond-Losserand** : bâtiments de tous âges, donc une même question avant chaque visite, celle de la date de construction.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Raymond_Losserand_-_Paris_XIV_(FR75)_-_2021-08-01_-_4.jpg'),
      },
      {
        nom: 'Le parc Montsouris, ses villas et ses maisons',
        texte: 'Près du **parc Montsouris**, des villas et des maisons avec jardin changent la règle du jeu. Question à se poser : y a-t-il un vide sanitaire, une buanderie, une évacuation extérieure ? Le jardin attire toutes sortes d’insectes, qui ne sont pas des cafards pour autant. Nous identifions d’abord, puis nous cherchons du côté des pièces basses avant de regarder les chambres.',
        photo: photoVille('paris-14', 'square-de-montsouris-pavee.jpg', 'La chaussée pavée en pente du square de Montsouris, ses rosiers blancs, ses grilles et ses façades de maisons', 'La rue pavée du **square de Montsouris** : dans une maison, la buanderie et l’évacuation extérieure passent avant les étages.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Montsouris_-_Paris_XIV_(FR75)_-_2021-07-31_-_1.jpg'),
      },
      {
        nom: 'La Cité internationale universitaire et le boulevard Jourdan',
        texte: 'Sur **34 hectares**, la **Cité internationale universitaire** réunit maisons d’étudiants, pelouses et cuisines collectives. Question à se poser : la cuisine est-elle à vous seul ou partagée ? Dans le second cas, un traitement de votre chambre ne suffira sans doute pas. Nous travaillons à la demande des gestionnaires, avec un ordre précis : espace commun, réserves, chambres signalées, puis contrôle des mêmes points.',
        photo: photoVille('paris-14', 'cite-universitaire.jpg', 'La grande pelouse et le bâtiment central de la Cité internationale universitaire', 'La grande pelouse de la **Cité internationale universitaire** : en hébergement collectif, la cuisine partagée se contrôle avant les chambres.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:La_pelouse_de_la_cit%C3%A9_Universitaire_de_Paris.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Portrait-robot du cafard aperçu dans le 14e : quatre fiches illustrées',
    intro: 'Taille, robe, démarche : trois colonnes suffisent pour remplir une fiche de signalement. Joignez une photo, même floue, et le lieu exact de la rencontre.',
    items: [
      {
        nom: 'Fiche 1, la blatte germanique',
        texte: 'Taille : **13 à 16 mm**. Robe : brun clair, **deux bandes sombres** à l’arrière de la tête. Démarche : rapide, elle disparaît dès que la lumière s’allume. Adresse habituelle : cuisine ou salle de bains, à l’intérieur exclusivement. Points à fouiller : charnières, moteur du réfrigérateur, dessous de plaque. Son arrivée passe par un objet ou par un voisin de tuyau, pas par la pelouse du parc.',
        photo: { ...PH_GERMANIQUE, legende: 'Fiche 1 : la **blatte germanique**, brun clair, deux bandes sombres, toujours pressée.' },
      },
      {
        nom: 'Fiche 2, la blatte orientale',
        texte: 'Taille : **18 à 29 mm**. Robe : presque noire, brillante. Démarche : lente, sans envol possible. Adresse habituelle : caves, égouts, canalisations. Sa ponte est déposée près d’une source de nourriture, **12 à 18 œufs** par capsule. Dans une maison comme dans un immeuble, sa présence invite à regarder les évacuations. Voyez aussi notre page [cafard noir dans la maison](/blog/cafard-noir-maison).',
        photo: { ...PH_ORIENTALE, legende: 'Fiche 2 : la **blatte orientale**, plus grande et plus lente, à chercher près des évacuations.' },
      },
      {
        nom: 'Fiche 3, la capsule d’œufs',
        texte: 'Taille : **environ 6 mm** pour l’espèce germanique. Forme : un petit étui brun, bombé, marqué de fines côtes. Contenu : une trentaine d’œufs en général. Durée : à peu près **trente jours** avant l’éclosion, que la femelle passe presque entièrement avec son étui. Conduite à tenir : photo, sachet fermé, poubelle extérieure, et message à notre équipe avec le lieu de la découverte.',
        photo: { ...PH_OOTHEQUE, legende: 'Fiche 3 : l’**oothèque**, un étui brun que la femelle garde presque jusqu’au bout.' },
      },
      {
        nom: 'Fiche 4, la jeune blatte',
        texte: 'Taille : **3 mm environ** à la sortie de l’œuf. Robe : foncée. Signe particulier : aucune aile. Confusion possible : fourmi, petit coléoptère, punaise. Ce qu’elle révèle : une reproduction récente, proche de l’endroit où vous l’avez vue. Un ruban adhésif transparent permet de la prélever pour la photographier au calme ([comparer avec un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Fiche 4 : de **jeunes blattes germaniques**, sans ailes, signe d’une naissance récente.' },
      },
    ],
  },
  local: {
    titre: 'Quatre âges de construction, quatre façons de chercher les cafards dans le 14e',
    paras: [
      '**Avant 1919 : 16 789 résidences principales.** Un immeuble de cet âge a connu plusieurs plombiers. Nous vérifions donc ce qui a été ajouté : une salle de bains dans une ancienne chambre, un évier déplacé, un coffrage jamais rouvert. Si le plancher est en bois, nous examinons le tour des tuyaux qui le traversent. Le gel se glisse dans ces interstices sans toucher aux parquets ni aux moulures.',
      '**De 1919 à 1945 : 13 987 résidences principales.** Nous demandons ici s’il existe une courette d’aération, un garde-manger sous la fenêtre ou un ancien vide-ordures. Ces équipements ne se trouvent pas partout, mais lorsqu’ils sont là, on les oublie. Un garde-manger condamné derrière un meuble offre un abri frais et tranquille. Une planche déposée, un coup de lampe, et la question est réglée.',
      '**De 1946 à 1990 : 14 920 puis 16 145 résidences principales.** Nous cherchons une gaine commune et des cuisines superposées. Le plan de l’étage type aide à comprendre pourquoi deux logements éloignés sur le palier se touchent par les tuyaux. Une demande au syndic, un créneau d’ouverture des trappes, et le contrôle porte sur la colonne au lieu de s’arrêter à une porte. Le traitement peut alors être coordonné entre les logements qui le partagent, avec une seule date et un seul compte rendu.',
      '**Depuis 1991 : 5 644, puis 2 967 depuis 2006.** Les constructions récentes sont moins représentées. Leur point à surveiller est l’entrée des objets : cuisine livrée, réfrigérateur d’occasion, cartons de déménagement. Nous regardons aussi si les réservations autour des tuyaux ont bien été rebouchées. Un logement neuf laisse voir ses défauts plus facilement, profitez-en avant l’installation des meubles.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 14e (75014) : notre façon de procéder, date de l’immeuble en main',
    etapes: [
      { t: 'Cinq questions au téléphone', x: 'Date de construction, étage, pièces touchées, présence d’un commerce, produits déjà utilisés. Vos réponses et une photo donnent un prix : **dès 120 € TTC** pour un T1 ou un T2. Maison, grand logement ou établissement reçoivent un devis gratuit ([consulter les tarifs](/tarifs/cafards)).' },
      { t: 'Le contrôle des points probables', x: 'La liste préparée à partir de vos réponses est vérifiée sur place, puis corrigée. Le technicien se fie aux traces, pas aux habitudes. Une hypothèse qui ne tient pas est abandonnée devant vous, et le plan de traitement change avec elle.' },
      { t: 'L’action sur la colonie', x: 'Le **gel appât** sert de base. Si la population est dense, un professionnel **Certibiocide** pulvérise un insecticide dans les zones cachées. La **vapeur sèche** complète le traitement sur les matériaux qui la supportent.' },
      { t: 'La clôture, après vérification', x: 'Le retour éventuel suit le calendrier du devis, une fois la période d’éclosion passée. Vous disposez alors d’une **attestation**, d’une **garantie d’un an** et d’un relevé des ouvertures à refermer.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 14e (75014) : cinq exemples fictifs pour situer le vôtre',
    cas: [
      { t: 'Exemple : un deux-pièces d’avant 1919', x: 'Les insectes apparaissent dans la salle de bains, jamais dans la cuisine. Dans ce cas fictif, la baignoire a été posée sur une ancienne estrade de bois. Le technicien soulèverait la trappe de visite, poserait l’appât autour de l’évacuation et proposerait de fermer le jour laissé autour du tuyau.' },
      { t: 'Exemple : une villa avec buanderie', x: 'Une famille trouve deux gros cafards sombres près de la machine à laver. La cuisine, à l’étage, est vide de toute trace. Nous limiterions l’action au niveau bas : siphon, regard, bas de murs, seuil. Un traitement de toute la maison serait une dépense sans utilité. En revanche, la famille recevrait la liste des évacuations à maintenir en eau.' },
      { t: 'Exemple : une brasserie un jour de marché', x: 'La terrasse est pleine et un serveur voit une blatte près du percolateur. Notre conseil serait de retirer discrètement l’insecte, de noter l’heure et de ne rien vaporiser. La machine, tiède en permanence, serait démontée de son socle après la fermeture, avec le comptoir et la plonge.' },
      { t: 'Exemple : une cuisine partagée en résidence', x: 'Douze casiers, deux réfrigérateurs, un micro-ondes. Personne ne se sent responsable. Le gestionnaire ferait vider les casiers la veille. Nous poserions les appâts, puis reviendrions selon le devis. Une règle courte resterait affichée : aliments fermés, table essuyée, poubelle sortie.' },
      { t: 'Exemple : un appartement en travaux', x: 'L’ancienne cuisine est déposée et des blattes courent sur le mur nu. C’est le meilleur moment pour agir, à condition de suspendre la pose des meubles. Nous traiterions les traversées visibles, laisserions l’appât travailler, et l’artisan refermerait ensuite les trous un par un.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards dans le 14e : la facture selon votre situation, du studio loué à la maison familiale',
    paras: [
      '**Location.** Le bailleur doit remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites**, c’est l’article 6 de la loi du 6 juillet 1989. Dans le 14e, **44 940** résidences principales sont louées. Au premier insecte, écrivez à votre propriétaire en décrivant les faits : où, quand, combien. Évitez les accusations. Demandez une date d’intervention et proposez vos disponibilités, le dossier avancera plus vite.',
      '**Copropriété.** Un copropriétaire paie pour son lot, la copropriété pour ses parties communes. Si la cave commune ou une gaine est touchée, demandez au **syndic** d’organiser la désinsectisation. La dépense figure parmi les **charges récupérables** auprès des locataires, d’après service-public.fr. L’assemblée n’a pas besoin d’attendre dix logements touchés pour voter un contrôle : un constat précis suffit à ouvrir la discussion.',
      '**Maison individuelle ou meublé.** Dans une maison occupée par son propriétaire, tout repose sur lui, y compris l’évacuation enterrée côté jardin. Dans un meublé, la liste du mobilier fourni aide à savoir si l’appareil infesté appartient au bailleur. Si un désaccord s’installe, consultez l’**ADIL**, puis un **conciliateur de justice** au besoin. Ils éclairent et rapprochent, sans trancher à la place d’un juge.',
    ],
  },
  faq: [
    { q: 'Quel est le tarif d’une désinsectisation anti-cafards dans le 14e ?', a: 'Pour un logement d’une ou deux pièces, il commence à **120 € TTC**. Une villa, un appartement familial, une brasserie ou une cage d’escalier font l’objet d’un devis gratuit. Le prix tient compte de la surface touchée et non de l’adresse. Voir [les tarifs du traitement](/tarifs/cafards).' },
    { q: 'Les Catacombes et les carrières font-elles remonter des cafards chez moi ?', a: 'Non, rien ne permet de l’affirmer. Les blattes d’appartement viennent d’un objet ou d’un logement relié au vôtre. Les grosses blattes sombres vivent plutôt dans les caves et les canalisations. Si vous en voyez, ce sont ces passages précis qu’il faut contrôler, pas les anciennes carrières.' },
    { q: 'Comment connaître l’année de construction de mon immeuble ?', a: 'Regardez les diagnostics remis à l’achat ou à la location, le règlement de copropriété, ou demandez au syndic. Une fourchette nous suffit : avant 1919, entre-deux-guerres, après-guerre, années 1970 ou plus récent. Elle ne décide pas à elle seule du traitement, mais elle nous dit s’il faut prévoir l’ouverture d’une gaine, un contrôle de cave ou un examen des planchers.' },
    { q: 'J’ai une maison près du parc Montsouris : faut-il traiter le jardin ?', a: 'Non, dans le cas des cafards de cuisine, cela ne servirait à rien : la blatte germanique vit dans la maison. Nous vérifions les évacuations, la buanderie et les seuils. Si l’insecte vient réellement du jardin, il s’agit peut-être d’une autre espèce, que nous identifierons sur photo avant toute action.' },
    { q: 'Traitez-vous les brasseries et restaurants du boulevard du Montparnasse ?', a: 'Oui. Nous choisissons avec vous le créneau le plus calme, tôt le matin ou après le service. La visite couvre les livraisons, la cuisine, le bar et les réserves. Le règlement européen 852/2004 impose des procédures de lutte contre les nuisibles : nous vous remettons les éléments utiles pour les documenter.' },
    { q: 'Je loge à la Cité universitaire et j’ai vu un cafard : qui prévenir ?', a: 'Le gestionnaire de votre maison ou résidence, par écrit et sans attendre. Précisez s’il se trouvait dans votre chambre ou dans un espace partagé. Ne traitez pas seul la cuisine commune : un produit mal choisi peut gêner le travail prévu. Nous intervenons ensuite à la demande de l’établissement, qui informe les autres résidents de la date et des zones concernées.' },
    { q: 'La machine à café peut-elle vraiment abriter des blattes ?', a: 'Oui. Elle réunit chaleur, eau et marc humide. Regardez sous l’appareil et dans le tiroir à capsules, débranchez-la avant toute manipulation et ne pulvérisez rien à l’intérieur. Pour une machine professionnelle, le démontage du socle est à prévoir avec votre prestataire habituel ou avec le technicien le jour de la visite.' },
    { q: 'Un chineur du marché aux puces de la porte de Vanves peut-il rapporter des cafards ?', a: 'C’est possible avec un meuble de cuisine, un petit appareil ou une caisse ayant séjourné dans un local infesté. Retournez l’objet, ouvrez les tiroirs, regardez les angles collés. En cas de doute, laissez-le dans l’entrée sur un papier blanc pendant une nuit, entouré de pièges collants, avant de lui trouver une place.' },
    { q: 'Mon logement date des années 1970 : le voisin du dessous est-il concerné ?', a: 'Peut-être, si vos cuisines sont superposées et partagent une gaine. Demandez-lui simplement s’il a vu des insectes depuis un mois. Nous pouvons ensuite comparer des pièges posés chez vous deux. Une réponse négative ne ferme pas la question : un occupant qui se lève tôt et dort tôt ne croise pas toujours les blattes.' },
    { q: 'Peut-on traiter pendant des travaux de cuisine ?', a: 'Oui, et c’est même le bon moment. Les murs sont nus, les tuyaux visibles et les refuges accessibles. Prévoyez notre passage après la dépose et avant les nouveaux meubles. Le plâtre frais et la poussière gênent toutefois la tenue du gel : l’artisan doit aspirer la zone avant notre arrivée.' },
    { q: 'Comment se passe une intervention dans un Ehpad du 14e ?', a: 'Nous préparons la visite avec la direction : plan des unités, horaires des repas, résidents fragiles, accès de service. La cuisine, les offices et les chambres signalées sont traités séparément. Le gel limite les déplacements des résidents. Après chaque passage, le registre indique les produits, les zones et les personnes informées.' },
    { q: 'Que faire d’urgence si je vois dix cafards en rallumant la lumière ?', a: 'Laissez-les fuir et regardez où ils entrent : sous un meuble, derrière une plinthe, le long d’un tuyau. C’est l’information la plus précieuse de la soirée. Prenez une photo, couvrez les aliments, videz la poubelle. En cas d’**urgence**, appelez le **07 68 07 72 19**, y compris un dimanche soir. Ne videz pas un aérosol dans la fente repérée.' },
    { q: 'L’acide borique en poudre remplace-t-il un professionnel ?', a: 'Non. Il peut tuer lentement une partie des adultes, mais ne traverse pas la capsule des œufs, et son usage dans une cuisine demande de vraies précautions. Une poudre dispersée ne dit pas non plus d’où vient la colonie. Nos explications figurent dans [les remèdes maison à l’essai](/blog/cafards-remedes-maison-acide-borique-bicarbonate).' },
    { q: 'Les cafards vus dans la chambre viennent-ils du lit ?', a: 'Non, ils ne vivent pas du dormeur comme une punaise de lit. Ils cherchent un abri, de l’eau ou des miettes. Regardez la table de nuit, le verre d’eau, le radiateur et le mur commun avec la salle de bains. Notre dossier [cafard dans la chambre](/blog/cafard-dans-la-chambre) aide à remonter la piste.' },
    { q: 'Combien de visites faut-il pour venir à bout de la colonie ?', a: 'Cela dépend de son ancienneté, du nombre de refuges et des logements reliés. Le devis précise ce qui est prévu. L’appât demande **sept jours ou plus** pour une baisse nette (université de Californie), et les capsules éclosent sur plusieurs semaines. Un contrôle trop précoce ne prouverait donc pas grand-chose. Entre deux passages, gardez les pièges en place et notez les captures : cette courbe vaut mieux qu’une impression.' },
    { q: 'Je suis allergique : quelles précautions prendre ?', a: 'Signalez votre asthme ou votre allergie dès l’appel. Les déjections et les mues de blattes contiennent des **allergènes** : évitez de balayer à sec, préférez un chiffon humide que vous jetez ensuite. Pour le traitement, nous privilégions le gel. Si un autre produit est nécessaire, sa fiche et la durée d’absence vous sont données avant.' },
    { q: 'Mon propriétaire habite à l’étranger : comment faire avancer le dossier ?', a: 'Écrivez-lui, et mettez en copie l’agence ou la personne qui gère le bien. Joignez deux photos et une proposition de rendez-vous. Nous pouvons envoyer le devis directement à ce représentant. En l’absence de réponse, l’ADIL vous indiquera les étapes suivantes. Conservez l’accusé d’envoi de chaque message, et ne commandez pas le traitement en son nom sans accord écrit.' },
    { q: 'Est-ce que l’attestation suffit pour un contrôle d’hygiène ?', a: 'Non, pas à elle seule. Elle prouve un passage, alors que les services de contrôle regardent toute l’organisation : procédures, nettoyage, stockage, suivi des pièges. Nous complétons donc le dossier avec un registre et un plan des points de contrôle. Le reste dépend de vos pratiques de tous les jours ([construire son plan](/blog/restaurant-plan-lutte-nuisibles)).' },
    { q: 'Allez-vous jusqu’à Gentilly et dans les arrondissements limitrophes ?', a: 'Oui. Nous couvrons le [5e](/cafards/paris-5) et le [6e](/cafards/paris-6) au nord, le [13e](/cafards/paris-13) à l’est, le [15e](/cafards/paris-15) à l’ouest et [Gentilly](/cafards/gentilly) au sud. Pour Montrouge et Malakoff, voyez [cafards dans les Hauts-de-Seine](/cafards/hauts-de-seine). La page [cafards à Paris](/cafards/paris) rassemble tous les arrondissements.' },
    { q: 'Que vous envoyer pour obtenir un prix sans rendez-vous ?', a: 'Trois éléments : la photo de l’insecte, le nombre de pièces et l’époque de l’immeuble. Ajoutez la liste des produits déjà employés. Un message WhatsApp ou un appel au **07 68 07 72 19** suffit. Vous recevez une estimation écrite, puis le devis gratuit si vous souhaitez aller plus loin.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P14,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Paris 14e (75014) : les 7 renseignements à avoir sous la main',
      points: [
        '**L’année de l’immeuble**, même approximative : elle oriente la recherche.',
        '**Le nombre de pièces** : dès 120 € TTC jusqu’au T2, sur devis gratuit ensuite ([tarifs](/tarifs/cafards)).',
        '**Une photo de l’insecte** : brun clair ou presque noir, ce n’est pas la même enquête.',
        '**La cave ou le jardin** : dites-nous s’il y a un siphon, un regard, une buanderie.',
        '**Le nom du syndic** ou du gestionnaire, si une gaine ou une cuisine est partagée.',
        '**Les produits déjà posés** : ils peuvent retarder l’effet du gel.',
        '**Votre horaire** : 7 jours sur 7, soirée comprise, au même tarif et avec un an de garantie.',
      ],
    },
    barometre: 'Dates de construction, nombre de logements et d’hôtels : recensement de l’Insee. Œufs, tailles et durées : universités et encyclopédies. Notre rôle est de les relier à votre cuisine. Pour aller plus loin, la page [service cafards et blattes](/services/cafards-blattes) présente les méthodes, et [le cycle de vie du cafard](/blog/cycle-de-vie-cafard) explique les délais.',
    interventionNote: 'Nos chantiers en images se trouvent un peu plus bas. Vous avez trouvé un étui brun sans insecte à côté ? Comparez-le avec les photos de [notre guide des oothèques](/blog/oeufs-de-cafards-ootheques-reconnaitre) avant de le jeter.',
    methodes: {
      titre: 'Parquet ancien ou gaine béton : choisir le traitement anti-cafards adapté au 14e',
      intro: 'La même colonie ne se rejoint pas par le même chemin selon le bâtiment. Voici comment nous passons d’un outil à l’autre, et dans quel ordre, afin que chaque étape du traitement serve la suivante au lieu de l’annuler.',
      items: [
        { t: 'Le gel, dans tous les bâtiments', x: 'C’est notre dénominateur commun. En point fin dans une rainure de parquet, au dos d’une façade de meuble ou près d’un collier de tuyau. Son succès dépend de trois conditions : pas de concurrence alimentaire, pas de spray par-dessus, pas de nettoyage trop zélé.' },
        { t: 'La vapeur sèche, selon le matériau', x: 'Carrelage, métal, ciment : oui. Bois ancien, linoléum décollé, papier : non. Le technicien fait un essai sur une zone peu visible. L’intérêt est double : atteindre des capsules d’œufs et ne pas ajouter d’insecticide près d’un plan de travail.' },
        { t: 'La pulvérisation ciblée, à dose comptée', x: 'Elle concerne les vides, les bas de murs et les locaux communs quand la colonie est étendue. Le titulaire du **Certibiocide** note la surface traitée et le produit. Vous savez quand revenir et quelles zones ne pas laver.' },
        { t: 'La fermeture des accès, avec le bon matériau', x: 'Un mastic souple pour un tuyau qui vibre, une collerette pour un évier, un mortier pour un trou de maçonnerie. Boucher trop tôt enfermerait des insectes dans le mur : nous fermons après l’action de l’appât, lorsque les captures cessent. Le traitement et la fermeture forment ainsi deux temps distincts, notés tous les deux sur le devis.' },
        { t: 'L’erreur classique : tout essayer à la fois', x: 'Gel, bombe, poudre et huile essentielle le même soir ne s’additionnent pas, ils se contrarient. Choisissez une méthode et laissez-lui le temps. Nous revenons sur ces mélanges dans [pourquoi le gel ne marche pas](/blog/gel-anti-cafard-ne-marche-pas).' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation dans le 14e : une méthode qui pose des questions avant de traiter',
      items: [
        { t: 'Un questionnaire court', x: 'Cinq questions, et le technicien arrive avec une liste de points à vérifier au lieu d’une solution toute faite.' },
        { t: 'Aucun traitement inutile', x: 'Un insecte de jardin, une seule pièce touchée, une maison saine à l’étage : nous vous le disons, même si cela réduit l’intervention.' },
        { t: 'Un devis bien décrit', x: 'Pièces, technique, contrôle et durée de garantie figurent noir sur blanc. Tout ajout demande votre accord.' },
        { t: 'Un savoir-faire réglementé', x: 'Le **Certibiocide** est exigé pour les produits professionnels. Nos techniciens en sont titulaires.' },
        { t: 'Des écrits compréhensibles', x: 'Le rapport nomme les pièces, les accès et les suites à donner. Un syndic, un propriétaire éloigné ou un responsable d’établissement peut le lire sans nous appeler, et savoir quel traitement a été fait dans quelle pièce.' },
        { t: 'Du temps pour expliquer', x: 'Pourquoi ici, pourquoi maintenant, que faire demain : vous repartez avec des réponses liées à votre logement.' },
      ],
    },
    attente: {
      titre: 'Avant la visite dans le 14e : ce qui aide vraiment, ce qui complique',
      faire: [
        'Chercher la **date de construction** dans vos papiers.',
        'Descendre à la **cave** avec une lampe et noter ce que vous voyez.',
        'Prélever un insecte au **ruban adhésif** pour la photo.',
        'Vider le **tiroir à miettes** du grille-pain et le bac à marc.',
        'Avertir les **artisans** si des travaux sont en cours.',
      ],
      eviter: [
        'Mélanger **plusieurs produits** dans la même pièce.',
        'Reboucher un **trou actif** avant le passage du technicien.',
        'Balayer à sec des **débris d’insectes**.',
        'Ranger un **achat de brocante** sans l’avoir inspecté.',
        'Traiter la **pelouse** pour des insectes de cuisine.',
      ],
      note: 'Un doute sur l’origine ? Commencez par [cafards et canalisations de salle de bains](/blog/cafards-salle-de-bain-canalisations).',
    },
    tarifsIntro: 'Du studio étudiant à la maison de ville, les surfaces du 14e varient fortement. Nous chiffrons les pièces à traiter, l’accès aux refuges et le suivi nécessaire. Le devis est gratuit, établi à distance dans les cas simples, après une visite des lieux pour un établissement complexe.',
    garantie: {
      titre: 'Revoir un cafard dans le 14e malgré le traitement : quoi faire et ce que nous garantissons',
      paras: [
        'Dans les premières semaines, quelques survivants ou de jeunes insectes peuvent encore apparaître : notez-les, sans vaporiser. Passé ce délai, un retour doit nous être signalé. La garantie d’**un an** nous engage à recontrôler et à reprendre les pièces traitées. Donnez la date et le lieu exact, ils nous évitent de repartir de zéro.',
        'Nous relisons alors la fiche du premier traitement. L’immeuble a-t-il connu des travaux, un logement a-t-il changé d’occupant, un appareil est-il entré récemment ? Si l’origine est extérieure à votre logement, le rapport le précise pour que le propriétaire, le **syndic** ou le gestionnaire puisse intervenir à son tour.',
      ],
    },
    pros: {
      titre: 'Établissements du 14e : surveiller les cafards avant qu’un client ou un résident ne les voie',
      intro: 'Un contrôle préventif est moins spectaculaire qu’une opération de crise, et bien plus confortable. Dans l’alimentaire, il s’inscrit dans les procédures demandées par le règlement européen 852/2004.',
      items: [
        { t: 'Brasseries, restaurants, traiteurs', x: 'Percolateur, plonge, chambre froide, sous-sol : une tournée régulière, des pièges numérotés, un registre à jour.' },
        { t: 'Hôtels', x: 'Pour les **99 hôtels** recensés par l’Insee dans l’arrondissement, l’enjeu est la rapidité : une chambre signalée est isolée, contrôlée avec ses voisines, puis rendue avec une trace écrite.' },
        { t: 'Résidences et cuisines partagées', x: 'Casiers vidés, appareils déplacés, consignes traduites en gestes simples : le succès dépend du groupe entier.' },
        { t: 'Ehpad et bureaux', x: 'Passages compatibles avec les soins ou les réunions, méthode discrète, référent unique et compte rendu remis à la direction.' },
      ],
    },
    prevention: {
      titre: 'Au fil des ans, garder un logement du 14e fermé aux cafards',
      items: [
        { t: 'À l’emménagement', x: 'Inspectez les placards vides, photographiez-les, demandez l’année des derniers travaux de plomberie. C’est le moment où rien ne gêne la vue.' },
        { t: 'À chaque nouveau tuyau', x: 'Demandez à l’artisan de refermer le percement avant de partir. Un trou caché par un meuble reste ouvert pendant des années.' },
        { t: 'Au retour des puces ou d’un vide-grenier', x: 'Un objet chiné passe par l’entrée, pas par la cuisine. Une nuit de quarantaine et deux pièges suffisent à lever le doute.' },
        { t: 'Avant les vacances', x: 'Eau dans les siphons, réfrigérateur trié, poubelle vide. Vérifiez aussi l’évacuation de la buanderie si vous vivez en maison.' },
        { t: 'Une fois l’an', x: 'Refaites le tour de la cave et des trappes avec le gardien ou un voisin. Deux regards valent mieux qu’un produit posé au hasard.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 14e (75014) : les bons réflexes, puis notre exterminateur',
      paras: [
        'Restez calme et observez. Un groupe de blattes en plein jour, un insecte dans une assiette servie, une chambre de résident touchée : ces **urgences** se signalent par téléphone, pas par courriel. Mettez les aliments à l’abri, éloignez les enfants et n’ouvrez pas de fumigène.',
        'Appelez ensuite le **07 68 07 72 19**. L’**exterminateur** part de Saint-Maurice avec les trois équipements : gel, vapeur, pulvérisation. Donnez-lui l’année de l’immeuble dès le téléphone : la préparation du traitement en dépend.',
      ],
    },
    mairieNote: 'Pour des cafards dans un logement privé du 14e, la première démarche concerne le **propriétaire**, le **syndic** ou le gestionnaire de la résidence. Un courrier collectif des occupants touchés a plus de poids. Si l’hygiène des parties communes continue de se dégrader, vous pouvez transmettre ce courrier à la Ville de Paris et demander quel service en assure le suivi.',
  },
}

export default fiche
