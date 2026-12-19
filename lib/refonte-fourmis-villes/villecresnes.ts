// Fourmis à Villecresnes (94440) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94075 : 11 647 habitants, 5,62 km², 2 072 hab/km²) ; Insee, dossier complet 2023 repris dans
// maquettes/outils/derat-blocs/dossiers/villecresnes.txt (4 721 logements dont 65,0 % de maisons, 84,9 % de résidences principales
// avec garage ou place, 73,7 % de propriétaires occupants, époques d’achèvement 3,7 %, 33,1 %, 24,0 %) ; extrait Wikipédia du même
// dossier (plateau briard, Réveillon, bois Prie-Dieu et étoile de Bellevue, communes limitrophes, RN 19, D253, sept lignes de bus,
// gare fermée en 1953, quartiers et lieux-dits, projet du Bois d’Auteuil, toponymie, silex de 1894, ligne de Vincennes en 1875, école
// des Merles en 1907, 20 ha de cultures sur 300, tunnel et coulée verte, fêtes, halles du marché, Château-Gaillard, Cerçay).
// Voisines : rubrique « Communes limitrophes » de l’extrait (Limeil-Brévannes, Boissy-Saint-Léger, Marolles-en-Brie, Santeny,
// Mandres-les-Roses avec lien ; Brunoy et Yerres sans page fourmis, citées sans lien).
// Photos : 5 jamais utilisées sur la page chenilles de la ville (pas de page souris ni cafards refondue) : château de Cerçay (fichier
// distinct du pigeonnier), Château-Gaillard, coulée verte sur le tunnel, rue de la Roseraie, sentier des Alouettes.
// Écartés par prudence : altitudes et part d’espace rural (absentes de l’extrait), date de destruction de la gare (1984 ou 1994 selon
// l’extrait), rang de producteur de roses (palmarès), personnes nommées, sociétés (ancien propriétaire du terrain, promoteurs,
// employeurs), nom de la maison de retraite, étang du Réveillon, part de ménages motorisés (sans lien avec les fourmis).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94075', 'Villecresnes')
const WIKI_VC = wiki('Villecresnes', 'plateau briard, ruisseau du Réveillon, bois Prie-Dieu, communes limitrophes, routes et bus, ancienne gare, quartiers et lieux-dits, projet du Bois d’Auteuil, toponymie et histoire, tunnel et coulée verte, fêtes, halles du marché, patrimoine')
const INSEE_VC: Source = { label: 'Insee, dossier complet de Villecresnes (94075), recensement 2023 : parc de logements, époques de construction, propriétaires occupants, garages', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94075' }

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Villecresnes s’étend sur le plateau briard, entre la vallée du Réveillon, des bois et une coulée verte posée sur un tunnel ferroviaire. Près de deux logements sur trois y sont des maisons : la première question est donc de savoir si la fourmi qui entre chez vous arrive du jardin, d’une terrasse ou d’une boiserie humide. Notre travail commence dehors, au pied des murs.',
  societe: {
    titre: 'Fourmis à Villecresnes (94440) : une société de désinsectisation pour un plateau de maisons et de jardins',
    paras: [
      'Les données de geo.api.gouv.fr font état de **11 647 Villecresnois** répartis sur **5,62 km²**, ce qui représente **2 072 habitants par km²**. Wikipédia place la commune au sud-est du Val-de-Marne, sur une portion du plateau briard que traverse le ruisseau du Réveillon, affluent de l’Yerres. Le relief culmine au centre de l’étoile de Bellevue, dans le bois Prie-Dieu, et descend à son point bas là où le Réveillon quitte le territoire en direction d’Yerres.',
      'L’Insee donne la mesure de ce cadre : sur **4 721 logements**, **65,0 %** sont des maisons, et les propriétaires occupent **73,7 %** des résidences principales (2023). Pour une **société de désinsectisation**, ce profil annonce terrasses, potagers, abris, vérandas et vides sanitaires plutôt que gaines collectives. Les espèces du sol tiennent le premier rôle, la charpentière guette les bois humides, et la fourmi des immeubles chauffés concerne surtout les logements collectifs, minoritaires ici.',
      'Basés à **Saint-Maurice**, nous intervenons chaque jour, y compris le samedi, le dimanche et en soirée. À Villecresnes, notre équipe s’occupe aussi des [souris](/souris/villecresnes), des [guêpes](/destruction-nid-guepes/villecresnes), des [puces](/puces/villecresnes) et du [nettoyage des logements encombrés](/nettoyage-diogene/villecresnes) ; contre les rats, la page [dératisation à Villecresnes](/deratisation/villecresnes) détaille notre méthode.',
    ],
  },
  chiffres: [
    { valeur: '65,0 %', texte: 'de maisons parmi les 4 721 logements de la commune en 2023, d’après l’Insee. Une maison, c’est un périmètre complet à surveiller : seuil, porte-fenêtre, véranda, terrasse et soubassement forment chacun une porte possible pour une colonie du jardin.', source: INSEE_VC },
    { valeur: '84,9 %', texte: 'des résidences principales disposent d’un garage, d’un box ou d’une place réservée (Insee, 2023). Un garage attenant, avec ses étagères, ses sacs de croquettes et son bas de porte pas toujours étanche, sert de sas aux fourmis venues du jardin.', source: INSEE_VC },
    { valeur: '20 hectares', texte: 'de cultures subsistent, contre 300 avant-guerre, rappelle Wikipédia : les champs ont laissé place aux lotissements. Les fourmis du sol ont simplement changé de décor, car pelouses, massifs et dallages leur conviennent aussi bien que la terre labourée.', source: WIKI_VC },
    { valeur: '5 000 à 15 000', texte: 'individus : c’est, suivant la saison, l’effectif d’une colonie de Lasius niger d’après Wikipédia. La file aperçue sur un plan de travail n’en représente qu’une fraction : le reste vit sous une dalle ou un massif, autour de la reine.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Villecresnes : cinq photos, de Cerçay à la coulée verte',
    intro: 'Depuis les années 2000, la ville se découpe en quartiers, nous apprend Wikipédia : Centre, Justice, Gros Bois, Cerçay, Réveillon et Gare ; Cerçay et le Bois d’Auteuil sont aussi d’anciens lieux-dits. L’encyclopédie note que les espaces verts et les passages des anciennes grandes propriétés permettent de parcourir la commune à pied. Voici cinq de ces lieux, vus sous l’angle des fourmis.',
    zones: [
      {
        nom: 'Le vieux mur moussu du château de Cerçay',
        texte: 'Devant le **château de Cerçay** se dresse un **vieux mur de pierre couvert de mousse**. De ce domaine ancien, rappelle Wikipédia, subsistent le pigeonnier et les écuries. Une maçonnerie de ce genre, humide et creusée de joints, offre à la fourmi noire des jardins de multiples recoins pour nicher à sa base, tandis que la mousse et la terre accumulée retiennent l’eau. Rien de gênant tant que la colonie reste dans le mur. Si une maison voisine voit arriver une file, on la suit jusqu’à son point d’entrée, on y applique un traitement au gel, puis on rejointoie.',
        photo: photoVille('villecresnes', 'derat-chateau-de-cercay.jpg', 'Vieux mur de pierre couvert de mousse devant le château de Cerçay à Villecresnes', 'Le **château de Cerçay** et son mur moussu : joints humides et pierres disjointes, un refuge de fourmis du sol à tenir loin des seuils.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Cer%C3%A7ay_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Château-Gaillard, maison des livres',
        texte: 'Persiennes blanches, lucarnes, porche à colonnes : **Château-Gaillard** accueille la bibliothèque municipale, d’après l’encyclopédie. Les bâtiments anciens ouverts au public partagent les faiblesses des maisons de caractère : menuiseries exposées aux intempéries, appuis de fenêtre qui retiennent l’eau, boiseries d’origine. C’est là que la charpentière pourrait trouver un logis, à condition que le bois soit humide ou abîmé. Une fine poussière de bois sous un appui et de grandes ouvrières noires au printemps : deux signaux à prendre au sérieux.',
        photo: photoVille('villecresnes', 'chateau-gaillard.jpg', 'La façade de Château-Gaillard à Villecresnes, persiennes blanches, lucarnes et porche à colonnes', 'Château-Gaillard : de vieilles menuiseries qui, tenues au sec, ne laissent aucune chance à la charpentière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Gaillard_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'La coulée verte au-dessus du tunnel',
        texte: 'Dans les années 1980, raconte Wikipédia, la municipalité obtient que la ligne à grande vitesse tracée sur l’ancienne ligne de Vincennes passe en **tunnel**, ce qui permet de créer une **coulée verte** reliant le mont Ézard au bois de la Grange. Pelouse, talus et allée y dessinent aujourd’hui un long ruban parcouru par une piste cyclable. Les fourmis y vivent sans déranger personne : l’université du Kentucky leur reconnaît un rôle utile, remuer la terre et décomposer feuilles et brindilles, et réserve le traitement aux cas d’intrusion dans un logement ou de dommage. Les jardins riverains gagnent seulement à garder un pied de façade dégagé.',
        photo: photoVille('villecresnes', 'derat-coulee-verte-lgv.jpg', 'Pelouse, talus et allée de la coulée verte au-dessus du tunnel de la LGV à Villecresnes', 'Pelouses et talus de la **coulée verte**, au-dessus de la ligne à grande vitesse enterrée : un domaine de fourmis à laisser en paix.', 'Benjism89', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Coul%C3%A9e_verte_LGV_Interconnexion_Est_-_Villecresnes.jpg'),
      },
      {
        nom: 'Pavillons et haie persistante, rue de la Roseraie',
        texte: 'Une longue **haie persistante**, des **pavillons à toits de tuiles** : la **rue de la Roseraie** résume le visage résidentiel de Villecresnes. Selon l’Insee, la période 1971-1990 a vu naître un tiers des résidences principales (**33,1 %**). Dans ces maisons, les accès des fourmis sont connus : seuil de porte-fenêtre usé, joint de terrasse fissuré, passage de tuyau d’arrosage ou de câble à travers le mur. Une haie qui frôle la façade leur sert de pont. Une taille régulière et un cordon de mastic règlent l’essentiel, une fois la colonie traitée au gel.',
        photo: photoVille('villecresnes', 'rue-de-la-roseraie.jpg', 'Une longue haie persistante et des pavillons à toits de tuiles dans une rue de Villecresnes', 'La **rue de la Roseraie** : haies, pavillons et terrasses, les maisons où la fourmi noire tente sa chance au printemps.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Roseraie_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Le sentier des Alouettes, entre bois et pierre',
        texte: 'Une **clôture de bois** d’un côté, un **vieux mur de pierre** de l’autre : le **sentier des Alouettes** compte parmi les cheminements qui sillonnent la ville. Le bois d’une clôture plantée en terre, s’il reste humide, peut accueillir la charpentière ; le pied du mur, lui, peut héberger Tetramorium ou Lasius niger. Pour un riverain, deux gestes suffisent : remplacer les poteaux pourris et dégager la base des murs de sa maison.',
        photo: photoVille('villecresnes', 'sentier-des-alouettes.jpg', 'Le sentier des Alouettes à Villecresnes, entre une clôture de bois et un vieux mur de pierre', 'Le **sentier des Alouettes** : clôture de bois et vieille pierre, deux abris possibles pour les fourmis, à surveiller seulement près des maisons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Alouettes_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Villecresnes : les quatre fourmis à connaître avant tout traitement',
    intro: 'Pour savoir à quelle fourmi nous avons affaire, quatre observations comptent : sa couleur, sa longueur, l’endroit où elle apparaît et la saison. Un gros plan pris avec une pièce de monnaie pour repère, une seconde image montrant son trajet, et nous situons en général la colonie : au jardin, dans un doublage chauffé ou dans une boiserie détrempée.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'D’un noir à reflets bruns, l’ouvrière fait **3 à 5 mm**. La colonie, forte selon les mois de **5 000 à 15 000** membres, gravite autour d’une reine dont l’espérance de vie tourne autour de vingt ans ; un individu gardé en laboratoire a même tenu **28 ans et 8 mois**. Tant que la reine survit, la fourmilière se régénère. C’est l’espèce des maisons avec jardin, qui s’aventure de la terrasse jusqu’à la cuisine dès les premiers jours doux.',
        photo: { ...PH_LASIUS, legende: 'Lasius niger : nid enterré au jardin, éclaireuses en cuisine ; le gel les suit jusqu’à la reine.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'D’un jaune clair, la pharaon ne mesure que **1,5 à 2,5 mm** et ne quitte jamais les **bâtiments chauffés**, qu’il s’agisse d’immeubles, d’établissements de santé ou de résidences pour personnes âgées. Elle niche dans les doublages et voyage par les gaines et les conduites. La question se pose surtout dans les résidences collectives et les établissements chauffés de la commune ; une file pâle et ténue observée en plein hiver doit l’évoquer, et exclure toute bombe insecticide, qui ne touche que la partie émergée de la colonie.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : minuscule et pâle, elle ne vit qu’au chaud, dans les immeubles et les établissements ; seul le gel l’atteint.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Avec **7 à 15 mm** pour l’ouvrière et près de **19 mm** pour la reine, elle se distingue au premier coup d’œil. La charpentière creuse ses chambres dans un bois **humide ou abîmé** sans le dévorer, et expulse de la sciure. Les ailés sortent principalement en **mai-juin**, parfois jusqu’en août. Dans une commune de maisons, de vérandas et de vieilles demeures, ses cachettes possibles ne manquent pas : poteaux de clôture, abris, pergolas, menuiseries anciennes, bois de chauffage stocké contre un mur.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : un bois mouillé ou dégradé est sa condition, et un petit cône de sciure au sol trahit sa présence.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Petite et brun sombre, la fourmi des gazons s’installe sous les **pelouses**, les **dalles** de terrasse et les **pavés** d’allée. Elle n’abîme rien et vit dehors ; seule une baie vitrée posée au ras du dallage ou un seuil fendu peut lui ouvrir l’intérieur, et c’est seulement alors qu’un traitement se justifie.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : dalles, allées et pelouses ; tant qu’elle reste dehors, aucune intervention.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Villecresnes : ce que changent le Réveillon, les bois et les maisons',
    paras: [
      'Les premières maisons de Villecresnes, avance Wikipédia, ont été construites en forêt ou en bordure de bois ; le nom, attesté dès 1097 sous la forme Villa Creana, viendrait d’un mot d’ancien français désignant une chaumière. Des armes de silex poli, trouvées en 1894 par un cultivateur, témoignent d’une présence bien plus ancienne. Pendant des siècles, la commune vit de l’agriculture, puis de la vigne, du bois de chauffage et de la culture des roses. Le chemin de fer de la ligne de Vincennes arrive en 1875, et l’école des Merles ouvre en 1907. Ce bâti ancien, murs de pierre, dépendances, charpentes, reste un terrain où la charpentière peut s’installer dès qu’une infiltration ramollit le bois.',
      'Après la Seconde Guerre mondiale, la demande de logements fait reculer les champs. L’Insee en garde la trace : **33,1 %** des résidences principales sortent de terre entre 1971 et 1990, **24,0 %** entre 2006 et 2020, alors que **3,7 %** seulement datent d’avant 1919. Chaque génération de maisons a ses points faibles : joints de dallage fatigués et seuils usés pour les pavillons des années 1970 et 1980, gaines et fourreaux pas toujours calfeutrés pour les constructions récentes, boiseries et caves pour les demeures d’avant 1919.',
      'Le **Bois d’Auteuil**, lieu-dit qui tient son nom du bois voisin, accueille le projet d’écoquartier de la commune : un terrain de 24 hectares que la ville a souhaité racheter entre 2006 et 2012, où stade, terrains de football, piscine et tennis ont été conservés, et où l’article annonce 350 logements, dont 100 sociaux, une zone d’activités et un groupe scolaire de 17 classes. Une ludothèque municipale s’y est installée. Des logements neufs au contact d’un bois : la terre remuée par les chantiers déplace des colonies, et les finitions laissent parfois des passages autour des gaines et des menuiseries. Un gel bien placé, puis le calfeutrage, règlent en général la situation.',
      'La commune n’a plus de gare depuis la fermeture de celle de Villecresnes en 1953 ; on rejoint le RER à Boissy-Saint-Léger, Yerres ou Brunoy, et sept lignes de bus la traversent, de même que la RN 19 et la D253. Les halles du marché ouvrent le jeudi et le dimanche matin, la Fête de Villecresnes anime le dernier week-end de juin et la brocante le premier dimanche de septembre. Étals, buvettes et pique-niques n’attirent les fourmis que si des restes traînent ; pour les commerces de bouche, en revanche, le règlement (CE) 852/2004 impose une vraie maîtrise des nuisibles.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Villecresnes (94440) : quatre temps',
    etapes: [
      { t: 'Identifier à distance', x: 'Une photo de la fourmi, une pièce à côté pour l’échelle, et une autre de son trajet : ces deux images suffisent. Transmises par WhatsApp ou commentées au **07 68 07 72 19**, elles nous permettent de nommer l’espèce probable et d’annoncer un tarif : un appartement démarre à **120 € TTC** ; une maison, un jardin, un commerce ou une copropriété sont chiffrés gratuitement ([grille tarifaire](/tarifs/fourmis)).' },
      { t: 'Trouver la porte d’entrée', x: 'Chez vous, le technicien suit la file depuis l’endroit où elle vous gêne jusqu’à son origine : seuil, joint de dallage, encadrement de baie, traversée de câble ou de canalisation. Dehors, il inspecte terrasse, massifs, bordures, soubassement et abords de la véranda, en appliquant la démarche de l’université du Kentucky.' },
      { t: 'Appâter pour éteindre la colonie', x: 'Des gouttes de **gel appât professionnel**, choisi selon la fourmi en cause, sont posées sur le trajet. Chargées, les ouvrières le ramènent au nid et le partagent avec larves et reine : l’élimination de la colonie se fait de l’intérieur. Quand le nid se laisse atteindre (dalle, plate-bande, poteau, poutre), notre technicien **Certibiocide** applique en plus un traitement ciblé.' },
      { t: 'Fermer, revenir, garantir', x: 'Les entrées sont bouchées quand la file a cessé, ou signalées au propriétaire bailleur ou au syndic si la réparation leur incombe. Il ne reste en général que quelques retardataires au bout de **48 h** ; venir à bout de la colonie entière demande parfois plusieurs semaines. Nous prévoyons un contrôle et, si besoin, un second passage ; la garantie couvre **un an**, et une attestation est fournie sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Villecresnes (94440) : cinq cas de figure',
    cas: [
      { t: 'Une file qui monte de la terrasse', x: 'Au premier printemps tiède, une colonne de fourmis noires sort d’un joint de dallage, longe la baie vitrée et gagne la cuisine. Traitement au gel sur le trajet, joint refait après extinction de la colonie, jardinières décollées de la façade.' },
      { t: 'Des fourmis dans le garage', x: 'Un sac de croquettes entamé, posé au sol du garage, attire une piste venue du jardin par le bas de porte. Gel en retrait, croquettes en bac fermé, bas de porte équipé d’un joint.' },
      { t: 'Un poteau de clôture qui s’effrite', x: 'De grosses fourmis noires et une sciure fine au pied d’un poteau planté en terre, toujours humide : une charpentière. Galeries traitées, poteau à remplacer.' },
      { t: 'Une véranda envahie', x: 'Sous une véranda chauffée par le soleil, des ouvrières entrent par un seuil disjoint et s’attaquent aux miettes du goûter. Recherche du nid côté jardin, gel, seuil recalfeutré.' },
      { t: 'Une cuisine professionnelle', x: 'Dans un restaurant ou une cantine, des fourmis autour de la plonge. Intervention après le service, gel à bonne distance des denrées, attestation jointe au plan de maîtrise sanitaire.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Villecresnes : qui prend en charge le traitement ?',
    paras: [
      'Près de trois foyers sur quatre occupent un logement dont ils sont propriétaires (**73,7 %**, Insee 2023) : dans ce cas, la question est vite réglée, le propriétaire occupant finance lui-même le traitement, maison comme jardin.',
      'Si vous êtes locataire, c’est la loi du 6 juillet 1989 qui s’applique : son article 6 exige du bailleur un logement **décent**, où ne vivent ni nuisibles ni parasites (service-public.fr). Des fourmis déjà là quand vous avez emménagé, ou entretenues par un défaut du bâti (seuil disjoint, gaine ouverte, bois pourri) : la dépense revient au bailleur. Une colonie apparue ensuite dans votre seul logement reste en principe à votre charge. Envoyez votre signalement par écrit, photos datées jointes.',
      'En copropriété, si les fourmis montent d’un sous-sol, d’une gaine ou d’un local commun, le **syndic** ou le **bailleur** organise l’opération ; les frais engagés pour désinsectiser les communs figurent parmi les charges récupérables. Restaurants et commerces alimentaires répondent du règlement (CE) 852/2004 : nous leur remettons un compte rendu qui nomme l’espèce, détaille les zones traitées et liste les fentes bouchées. Pour aller plus loin : [qui paie face aux nuisibles, en location comme en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il compter pour faire traiter des fourmis à Villecresnes ?', a: 'Le seuil est de **120 € TTC** pour un appartement ; pour une maison, un jardin, un commerce ou une copropriété, le chiffrage sur photos est gratuit ([nos prix](/tarifs/fourmis)).' },
    { q: 'Ma maison est proche du Réveillon : l’humidité attire-t-elle les fourmis ?', a: 'Pour la charpentière, oui : elle ne s’attaque qu’à un bois gorgé d’eau ou dégradé. Vérifiez terrasses en bois, abris et poteaux proches de l’eau, et faites réparer toute fuite qui détrempe une boiserie.' },
    { q: 'Les fourmis de la coulée verte vont-elles envahir mon pavillon ?', a: 'Pas si les accès sont fermés. Sur les pelouses et les talus, elles jouent leur rôle de recycleuses (université du Kentucky) et n’appellent aucun produit. Côté maison, gardez une bande sans paillis ni pots contre les murs, conseil de l’université de Californie, et des seuils jointés.' },
    { q: 'J’habite le Bois d’Auteuil, dans un logement récent : pourquoi des fourmis dès la première année ?', a: 'Les chantiers ont retourné la terre et poussé des colonies à se réinstaller, parfois dans les bâtiments neufs. Fourreaux de câbles, menuiseries et seuils récents laissent encore de petits jours. Après le traitement, nous relevons ces défauts afin que vous puissiez les signaler au constructeur ou au syndic.' },
    { q: 'Ma maison du centre a des murs anciens et une cave : par où passent les fourmis ?', a: 'Par les joints de pierre creusés, le soupirail, le seuil affaissé ou les traversées de tuyaux. Nous remontons la file jusqu’à son accès, posons le gel, puis vous indiquons quelles maçonneries reprendre.' },
    { q: 'Ma véranda est envahie de fourmis au printemps à Villecresnes : que faire ?', a: 'Une véranda chauffée par le soleil, posée sur un dallage, cumule chaleur, miettes et seuils parfois imparfaits. Repérez le joint ou l’angle par lequel la file entre, évitez tout spray et envoyez-nous un cliché : posé sur ce trajet, le gel remonte jusqu’au nid.' },
    { q: 'Pourquoi des fourmis s’installent-elles dans mon garage à Villecresnes ?', a: 'Ici, 84,9 % des résidences principales disposent d’un garage ou d’une place réservée (Insee). Un garage relié au jardin par un bas de porte peu étanche offre un passage facile, surtout s’il abrite croquettes, graines ou bacs de tri mal rincés. Rangez ces produits dans des contenants fermés ; nous posons le gel sur la piste et vous conseillons un joint de bas de porte.' },
    { q: 'Je tiens un commerce de bouche à Villecresnes : quand pouvez-vous passer ?', a: 'Tôt avant l’arrivée des clients, en fin de journée ou le jour de fermeture. Le règlement (CE) 852/2004 oblige les professionnels de l’alimentation à maîtriser les nuisibles ; le gel reste à l’écart des produits et l’attestation complète votre plan de maîtrise sanitaire.' },
    { q: 'Une école, un établissement de soins ou une résidence pour personnes âgées de la ville peut-il vous solliciter ?', a: 'Oui, sur demande du gestionnaire ou de la direction. Nous choisissons un créneau sans élèves, sans soins ni repas, n’utilisons aucune pulvérisation, plaçons le gel hors d’atteinte et laissons un rapport écrit.' },
    { q: 'Je stocke mon bois de chauffage contre la maison : est-ce un risque ?', a: 'Oui, si ce bois reste humide : la charpentière peut s’y installer, puis gagner une boiserie voisine si celle-ci est elle-même humide ou abîmée. Stockez-le surélevé, à l’abri de la pluie et à distance des murs.' },
    { q: 'Mon potager du plateau est plein de fourmis : faut-il les détruire ?', a: 'Non : au potager, elles remuent la terre et décomposent les résidus végétaux (université du Kentucky). Un traitement ne se justifie qu’à partir du moment où elles pénètrent chez vous ou abîment un ouvrage.' },
    { q: 'Des ailées s’échappent d’un mur au printemps : que signifie cet essaim ?', a: 'Qu’une colonie vit probablement dans la maison, si les ailées sortent d’une cloison, d’une plinthe ou d’un plancher. Ne vaporisez rien, faites une photo et consultez [notre article consacré aux fourmis volantes](/blog/fourmis-volantes-maison).' },
    { q: 'Pourquoi déconseillez-vous les insecticides en bombe ?', a: 'Parce que l’aérosol ne frappe que les fourmis qu’il atteint et laisse le nid indemne, comme le rappelle l’université de Californie. Les fumigènes à déclenchement automatique, eux, ne parviennent pas jusqu’aux insectes dissimulés, observe l’université du Kentucky. Enfin, le produit déposé détourne les ouvrières du gel qu’elles devaient rapporter.' },
    { q: 'Au bout de combien de jours le traitement fait-il effet ?', a: 'Elles se raréfient en général dès **48 h**. Les chercheurs californiens décrivent une baisse nette en cinq à dix jours et, pour la colonie entière, parfois plusieurs semaines. Voir des ouvrières se presser autour des gouttes au début est rassurant.' },
    { q: 'Quelles erreurs ruinent l’effet du traitement après la pose ?', a: 'Nettoyer les gouttes est la première : ne les touchez pas, ne passez pas la serpillière dessus et ne vaporisez rien. Rangez sucre, gâteaux et croquettes dans des boîtes, ramassez les miettes et videz la poubelle : l’appât doit rester la seule nourriture à portée.' },
    { q: 'Le gel est-il adapté à une maison avec de jeunes enfants, un chien ou un chat ?', a: 'Les doses sont infimes et posées hors d’atteinte, dans des fissures, derrière les appareils ou dans des boîtiers. Indiquez-nous qui partage le logement : le technicien place chaque goutte en conséquence et vous montre les emplacements.' },
    { q: 'Les fourmis peuvent-elles revenir au printemps suivant ?', a: 'C’est possible, si une nouvelle colonie découvre une faille. La garantie d’**un an** porte sur l’espèce traitée : en cas de retour, nous repérons l’accès et reprenons le traitement. D’ici là, aucune bombe.' },
    { q: 'Faut-il boucher la fente avant votre passage ?', a: 'Non, sinon la colonie percera une autre issue, plus difficile à trouver. L’université du Kentucky recommande d’appâter d’abord, puis de colmater seuils, menuiseries et traversées de tuyaux ou de câbles.' },
    { q: 'Un soir ou un dimanche, pouvez-vous venir en urgence à Villecresnes ?', a: 'Oui, notre équipe tourne toute la semaine, soirées incluses. Commerces de bouche, crèches, chambres de nourrisson et lieux de soins sont prioritaires. Pour fixer l’horaire, envoyez-nous un cliché sur WhatsApp ou joignez le 07 68 07 72 19.' },
    { q: 'Quelles communes limitrophes de Villecresnes desservez-vous ?', a: 'Toutes : au nord, [Limeil-Brévannes](/fourmis/limeil-brevannes) et [Boissy-Saint-Léger](/fourmis/boissy-saint-leger) ; à l’est, [Marolles-en-Brie](/fourmis/marolles-en-brie) et [Santeny](/fourmis/santeny) ; au sud, [Mandres-les-Roses](/fourmis/mandres-les-roses) ; à l’ouest, Brunoy et Yerres.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_VC,
    WIKI_VC,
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
      titre: 'Se débarrasser des fourmis à Villecresnes (94440) : le résumé',
      points: [
        '**Budget** : à partir de 120 € TTC en appartement ; maison, jardin ou commerce sur estimation gratuite ([prix détaillés](/tarifs/fourmis)).',
        '**Suspects** : la fourmi noire dans les jardins et sur les terrasses, la charpentière dans les bois humides, la pharaon dans les immeubles chauffés, Tetramorium sous les dalles.',
        '**Démarche** : remonter la piste jusqu’à l’accès avant toute pose de gel.',
        '**Cible** : la reine, atteinte par un appât rapporté au nid ; seule l’élimination de la colonie arrête les passages.',
        '**À éviter** : sprays et fumigènes avant notre venue.',
        '**Suivi** : douze mois de garantie, et une attestation à présenter à votre bailleur, à votre syndic ou lors d’une inspection.',
        '**Créneaux** : tous les jours, y compris le soir ; départ depuis notre base de Saint-Maurice.',
      ],
    },
    barometre: 'Mesures des ouvrières, durée de vie des reines, délai d’efficacité des appâts : nos chiffres sont tirés de travaux universitaires et d’une encyclopédie, cités en bas de page. Pour découvrir le fonctionnement d’une fourmilière, de l’essaimage à la répartition des tâches, consultez [notre dossier consacré au mode de vie des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Un doute sur l’identité de l’intrus ? Notre page [identifier un nuisible](/identifier-nuisible) vous aide, [nos fiches espèces](/fourmis) décrivent chaque fourmi, et [notre service fourmis](/services/fourmis) présente la méthode complète.',
    methodes: {
      titre: 'Villecresnes : comment se compose notre traitement contre les fourmis',
      intro: 'Pavillon de la rue de la Roseraie, maison ancienne du centre, logement neuf du Bois d’Auteuil, cuisine professionnelle : le traitement s’adapte au terrain.',
      items: [
        { t: 'Un appât à la carte', x: 'Sucre ou protéines : la préférence d’une colonie varie selon l’espèce et la saison. Nous posons celui qu’elle acceptera, en touches discrètes le long de son chemin.' },
        { t: 'Le nid traité sur place', x: 'Sous une dalle de terrasse, dans un massif ou dans un poteau rongé, notre technicien **Certibiocide** applique un traitement ciblé qui complète le gel.' },
        { t: 'Le calfeutrage', x: 'Seuils, joints de dallage, passages de câbles et de tuyaux sont refermés après le départ de la file, comme le préconise l’université du Kentucky.' },
        { t: 'Les logements collectifs pris en bloc', x: 'En présence d’une espèce des immeubles chauffés, nous proposons au gestionnaire un calendrier commun à tous les logements touchés et aux parties communes.' },
        { t: 'Pas de produit concurrent', x: 'Ni bombe ni fumigène pendant l’action du gel : sinon, les porteuses meurent avant d’avoir nourri la reine.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Villecresnes : pourquoi passer par une société de désinsectisation',
      items: [
        { t: 'Un coût clair', x: 'Appartement dès 120 € TTC, devis gratuit et écrit pour une maison.' },
        { t: 'Une espèce nommée', x: 'Le gel n’agit que s’il plaît à la fourmi concernée.' },
        { t: 'Toute la colonie', x: 'Les fourmis visibles ne représentent qu’un détachement ; c’est la reine qu’il faut atteindre.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, produits professionnels autorisés, doses infimes et hors de portée.' },
        { t: 'Un dossier pour le bailleur', x: 'Un rapport écrit qui appuie votre demande d’un traitement commun à l’immeuble.' },
        { t: 'Un engagement dans la durée', x: 'Contrôle et retour sous garantie, de Cerçay au Bois d’Auteuil.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Villecresnes : les bons et les mauvais réflexes avant notre visite',
      faire: [
        'Mettre **sucre, miel et gâteaux** en boîtes hermétiques.',
        'Ranger les **croquettes** du garage dans un bac fermé.',
        'Repérer l’**origine** de la file, dedans comme dehors.',
        'Prendre une **photo** rapprochée d’une fourmi.',
        'Avertir le **syndic** si des voisins sont touchés.',
      ],
      eviter: [
        'Pulvériser un **aérosol** sur la piste.',
        'Déclencher une **bombe fumigène**.',
        'Laver le trajet au **vinaigre**.',
        'Semer des **pièges du commerce** dans toute la maison.',
        'Mastiquer le **passage** avant notre venue.',
      ],
      note: 'Des fourmis sur le plan de travail ? Notre article [comment chasser les fourmis du plan de travail](/blog/fourmis-dans-la-cuisine-se-debarrasser) donne des gestes simples en attendant notre venue.',
    },
    tarifsIntro: 'Le coût d’un traitement anti-fourmis à Villecresnes se calcule d’après la fourmi identifiée, l’étendue du logement et la part de jardin ou de terrasse à couvrir. Deux ou trois clichés nous permettent de vous répondre.',
    garantie: {
      titre: 'Villecresnes : et si les fourmis réapparaissent dans l’année ?',
      paras: [
        'Plusieurs explications sont possibles : une colonie du jardin voisin ou d’une plate-bande trouve un accès neuf ; une boiserie jamais asséchée accueille une nouvelle charpentière ; ou un spray utilisé dès les premiers jours a éliminé les ouvrières qui devaient nourrir la reine.',
        'Durant la garantie d’un an, appelez-nous : nous revenons, vérifions l’espèce et l’emplacement, puis reprenons le traitement. Si le foyer se trouve chez un voisin ou dans des parties communes, notre rapport vous aide à le faire traiter.',
      ],
    },
    pros: {
      titre: 'Commerces, établissements et copropriétés de Villecresnes : la lutte professionnelle contre les fourmis',
      intro: 'Restaurants et commerces, écoles, établissements de soins, copropriétés : chaque visite professionnelle se termine par un écrit.',
      items: [
        { t: 'Copropriétés et bailleurs', x: 'Logements signalés, caves, locaux techniques et halls : une cage d’escalier négligée suffit à relancer une colonie d’intérieur.' },
        { t: 'Restaurants et commerces de bouche', x: 'Passage hors ouverture, gel loin des denrées, attestation conforme aux attentes du règlement (CE) 852/2004.' },
        { t: 'Entreprises', x: 'L’exterminateur nomme l’espèce et dépose l’appât loin des bureaux et des réserves, hors des heures d’activité.' },
        { t: 'Écoles et lieux de soins', x: 'Horaires convenus avec la direction, aucune pulvérisation, gel hors de portée, bilan écrit.' },
      ],
    },
    prevention: {
      titre: 'Villecresnes : garder les fourmis dehors une fois le traitement terminé',
      items: [
        { t: 'Jointer', x: 'Seuils, joints de dallage, plinthes et gaines : un cordon de mastic ferme la voie.' },
        { t: 'Éloigner la végétation', x: 'Haies, paillis et jardinières à distance des façades, conseille l’université de Californie.' },
        { t: 'Assainir les bois', x: 'Poteaux pourris remplacés, bois de chauffage surélevé, gouttières vérifiées.' },
        { t: 'Ne rien laisser à manger', x: 'Miettes ramassées, croquettes rangées, poubelle fermée.' },
        { t: 'Inspecter au printemps', x: 'Aux premiers beaux jours, regardez seuils, baies et pied de véranda.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Villecresnes (94440) : notre société de désinsectisation intervient tous les jours',
      paras: [
        'Visite d’hygiène annoncée dans une cuisine professionnelle, établissement de soins ou crèche envahi, lit de bébé cerné, essaim jailli d’un mur : ces **urgences** passent en priorité, soirées et dimanches compris.',
        'Un cliché transmis par WhatsApp, ou un coup de téléphone au **07 68 07 72 19** : nous vous indiquons aussitôt le tarif et l’heure de passage. Notre **exterminateur** part de Saint-Maurice avec des appâts pour les quatre fourmis présentées sur cette page, et peut se présenter dans un véhicule banalisé à votre demande.',
      ],
    },
    mairieNote: 'À Villecresnes, si des fourmis surgissent du sous-sol, des conduits ou des circulations communes d’une résidence, c’est d’abord au syndic ou au bailleur d’agir : écrivez-lui. Faute de réaction, et si la salubrité se dégrade, signalez la situation à la mairie.',
  },
}

export default fiche
