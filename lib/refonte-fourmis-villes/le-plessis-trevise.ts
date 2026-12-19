// Fourmis au Plessis-Trévise (94420) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94059 : 21 112 habitants, 4,32 km², 4 888 hab/km²) ; extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/le-plessis-trevise.txt (commune créée en 1899, urbanisée surtout à partir des années 1950,
// carrefour de trois départements et six communes voisines, part du Bois Saint-Martin, climat, logements 2018 : 98,2 % de résidences
// principales, 32 % de maisons, 67,7 % d’appartements, 56,8 % de propriétaires ; A4, N4, N104, lignes de bus 206, 207, 208b, 209 vers les
// RER A et E ; toponymie de « plessis » ; domaines du Plessis-Saint-Antoine et du Plessis La Lande réunis en 1776 ; territoire presque
// entièrement boisé au milieu du XIXe siècle ; lotissements à partir de 1857, villas, fermes, auberges ; église Saint-Jean-Baptiste ;
// cité d’urgence après l’hiver 1954 (48 petites maisons, centre de 250 logements) ; écoles ; médiathèque de 1999 face à la place du
// marché ; mairie des années 1930 rénovée en 2008 ; château des Tourelles racheté en 1989 ; château de La Lande démoli en 1943, grille).
// Voisines : rubrique « Localisation » de l’extrait (Pontault-Combault, Noisy-le-Grand, Champigny-sur-Marne, Chennevières-sur-Marne,
// La Queue-en-Brie, Villiers-sur-Marne) ; Noisy-le-Grand sans page fourmis, citée sans lien.
// Photos : place du marché avenue Ardouin, ferme Saint-Antoine et grille de La Lande (une fois chacune sur la page puces), château des
// Tourelles (une fois sur cafards), jardin de l’Abbé-Pierre (jamais utilisée). Aucune photo nouvelle ne couvre ces secteurs.
// Écartés par prudence : « plus jeune commune du Val-de-Marne » (superlatif), personnes nommées (maréchal, prince, héritiers, lotisseur,
// médecin, architecte, fondateur de la cité d’urgence, personnalités, noms des écoles et de la médiathèque), société HLM et association,
// château d’Emmaüs (nom d’association), nombre de maisons construites et populations de 1857 et 1899 (vides dans l’extrait), centre
// commercial cité pour l’accès par la N4, institut hydrothérapique.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94059', 'Le Plessis-Trévise')
const WIKI_PT = wiki('Le Plessis-Trévise', 'création de la commune, situation et communes voisines, Bois Saint-Martin, climat, logement, routes et bus, toponymie, anciens domaines, lotissements, cité d’urgence, écoles, médiathèque, mairie, châteaux des Tourelles et de La Lande')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Au milieu du XIXe siècle, selon Wikipédia, le futur Plessis-Trévise restait boisé presque d’un bout à l’autre ; il a été loti, bâti de villas, puis densément urbanisé à partir des années 1950. Deux logements sur trois y sont aujourd’hui des appartements. Notre premier réflexe consiste donc à situer l’origine de votre fourmi : d’un jardin hérité des anciens domaines, ou de l’intérieur même d’une résidence chauffée.',
  societe: {
    titre: 'Fourmis au Plessis-Trévise (94420) : une ancienne forêt lotie, vue par notre société de désinsectisation',
    paras: [
      'La base geo.api.gouv.fr recense **21 112 Plesséens** sur à peine **4,32 km²**, une densité de **4 888 hab./km²**. Commune depuis **1899** seulement, la ville s’est surtout construite après 1950, rappelle Wikipédia. Trois départements s’y rejoignent : la Seine-et-Marne par Pontault-Combault, la Seine-Saint-Denis par Noisy-le-Grand, le Val-de-Marne par Villiers, Champigny, Chennevières et La Queue-en-Brie. Le **Bois Saint-Martin** déborde en partie sur la commune.',
      'Les chiffres de 2018 repris par Wikipédia donnent **67,7 %** de logements en immeuble contre **32 %** de pavillons, et **56,8 %** d’habitants propriétaires. Pour une **société de désinsectisation**, cette répartition dessine deux terrains. Dans les résidences, il faut penser à la pharaon, minuscule fourmi des bâtiments chauffés qui circule par les gaines. Autour des pavillons et des anciennes villas, ce sont les espèces du sol, et parfois la charpentière quand un bois reste humide.',
      'Nous partons de **Saint-Maurice** et rejoignons Le Plessis-Trévise chaque jour, week-end et soirées compris. Dans la commune, nos techniciens interviennent aussi contre les [souris](/souris/le-plessis-trevise), les [puces](/puces/le-plessis-trevise), les [anthrènes](/anthrenes/le-plessis-trevise) et les [frelons](/destruction-nid-frelon/le-plessis-trevise), et désencombrent les [logements touchés par le syndrome de Diogène](/nettoyage-diogene/le-plessis-trevise). Pour les rats, la page [dératisation au Plessis-Trévise](/deratisation/le-plessis-trevise) présente notre méthode.',
    ],
  },
  chiffres: [
    { valeur: '4 888 hab/km²', texte: 'selon geo.api.gouv.fr : une commune compacte où les immeubles se touchent presque, et où une colonie de fourmis d’intérieur peut passer d’un logement au suivant par une gaine ou une cloison.', source: GEO },
    { valeur: '67,7 %', texte: 'des logements sont des appartements (Wikipédia, 2018). Dans une résidence chauffée, une file de fourmis jaune pâle au troisième étage ne vient pas de la pelouse : elle impose de penser l’immeuble comme un tout.', source: WIKI_PT },
    { valeur: '1,5 à 2,5 mm', texte: 'mesure une ouvrière pharaon, blonde au point de disparaître sur un carrelage clair. Cette espèce passe l’année dans les bâtiments chauffés, à l’abri des cloisons et près des points d’eau.', source: WIKI_PHARAON },
    { valeur: '5 à 10 jours', texte: 'après la pose d’un appât, les fourmis se raréfient nettement, observe l’université de Californie ; il faut en revanche des semaines avant que le traitement ait raison de tout le nid.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis au Plessis-Trévise : du marché aux anciens domaines, cinq secteurs à inspecter',
    intro: 'D’après Wikipédia, deux propriétés distinctes, le **Plessis-Saint-Antoine** et le **Plessis La Lande**, furent réunies en 1776, avant d’être découpées en parcelles à bâtir dès 1857. Cette histoire se lit encore dans le paysage, et elle influence l’endroit où les fourmis s’installent. Voici cinq secteurs qui demandent chacun une approche propre.',
    zones: [
      {
        nom: 'Le cœur commerçant : place du marché et avenue Ardouin',
        texte: 'Face à la **place du marché**, près de l’avenue Ardouin, se dresse la médiathèque inaugurée en 1999 ; l’hôtel de ville, édifié dans les années 1930, a été modernisé et étendu en 2008. Commerces de bouche, étals, réserves, résidences au-dessus des boutiques : un local alimentaire attire les fourmis du dehors par une porte de livraison, tandis qu’un immeuble chauffé peut abriter la pharaon dans ses gaines. Les deux cas n’appellent pas le même traitement, et le commerçant repart avec une attestation.',
        photo: photoVille('le-plessis-trevise', 'place-du-marche-avenue-ardouin.jpg', 'Bâtiments et esplanade de la place du marché sur l’avenue Ardouin', 'Sur l’avenue Ardouin, la **place du marché** : autour des commerces de bouche, une porte de réserve mal jointe suffit à ouvrir la route aux fourmis.', 'Eunostos', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_du_march%C3%A9,_avenue_Ardouin,_Le_Plessis-Tr%C3%A9vise.jpg'),
      },
      {
        nom: 'Saint-Antoine, mémoire d’un domaine agricole',
        texte: 'Le nom de la **ferme Saint-Antoine** rappelle l’un des deux domaines d’origine. Wikipédia rapporte qu’après le lotissement, artisanat, petit commerce et plusieurs fermes se sont implantés dans la commune. Champ, granges, toits de tuiles : autour de ces bâtiments anciens, les colonies du sol vivent sans gêner personne. Le risque concerne surtout les maisons proches dont une boiserie basse reste humide, ou dont le seuil fissuré laisse passer une file depuis le jardin.',
        photo: photoVille('le-plessis-trevise', 'ferme-saint-antoine.jpg', 'Champ cultivé et corps de ferme couverts de tuiles, ferme Saint-Antoine', 'Champ et granges de la **ferme Saint-Antoine** : un sol vivant où les fourmis travaillent la terre, loin des cuisines tant qu’aucun seuil ne cède.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_Saint_Antoine_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
      {
        nom: 'Les terres de La Lande et leurs villas',
        texte: 'Ravagé pendant la guerre de 1870, démantelé en 1942, rasé l’année suivante, le **château de La Lande** n’a laissé que son portail de fer forgé, avenue Jean-Claude-Delubac. Le lotissement d’une partie de ses terres a attiré, d’après Wikipédia, une population parisienne qui y a fait bâtir des villas spacieuses. Vérandas, planchers, appuis de fenêtres, abris de jardin : dans ces maisons d’une autre époque, un bois qui prend l’eau attire la charpentière, et les haies qui touchent la façade servent de pont aux fourmis des pelouses. Un traitement ciblé du bois s’impose alors, suivi des réparations.',
        photo: photoVille('le-plessis-trevise', 'grille-chateau-lande.jpg', 'Portail ouvragé du château disparu de La Lande, coincé entre des habitations', 'Le **portail de La Lande** survit entre des pavillons : sur les terres loties de l’ancien domaine, villas et jardins à surveiller au printemps.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Grille_Ch%C3%A2teau_Lande_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
      {
        nom: 'Les Tourelles, maison bourgeoise et parc',
        texte: 'Le **château des Tourelles** est une maison bourgeoise de style néogothique, dont les deux tourelles coiffées en poivrière expliquent le nom ; propriété communale depuis **1989**, elle accueille expositions et ateliers d’artistes. Bâtiments anciens à charpente, pelouses, massifs : un lieu recevant du public qui demande un traitement discret, au gel, hors des heures d’ouverture. Autour, les pavillons reçoivent les visiteuses habituelles des jardins, Lasius niger et Tetramorium.',
        photo: photoVille('le-plessis-trevise', 'chateau-des-tourelles.jpg', 'Façade néogothique du château des Tourelles et ses toits pointus', 'Aux **Tourelles** : dans un bâtiment ancien ouvert au public, un traitement au gel, sans pulvérisation, se fait en dehors des visites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Tourelles_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_2.jpg'),
      },
      {
        nom: 'Résidences d’appartements et jardins publics',
        texte: 'Avec deux tiers d’appartements, la ville compte des résidences de toutes époques : Wikipédia rappelle qu’après l’hiver rigoureux de 1954, une cité d’urgence y vit le jour, faite de 48 petites maisons puis d’un centre de 250 logements. Dans un immeuble chauffé, des fourmis claires et minuscules qui apparaissent chez plusieurs voisins relèvent d’un traitement collectif, commandé par le bailleur ou le syndic. Massifs taillés et haies basses des jardins publics, eux, abritent les espèces du dehors.',
        photo: photoVille('le-plessis-trevise', 'jardin-abbe-pierre.jpg', 'Une allée entre des haies basses et des massifs taillés au jardin de l’Abbé-Pierre au Plessis-Trévise', 'Le **jardin de l’Abbé-Pierre**, ses haies basses et ses massifs : un décor de fourmis du sol, qui n’ont rien à voir avec celles nées dans un immeuble chauffé.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Abb%C3%A9_Pierre_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis au Plessis-Trévise : les reconnaître pour bien choisir le traitement',
    intro: 'Une fourmi des pelouses et une fourmi d’immeuble ne mangent pas la même chose et ne nichent pas au même endroit ; un gel apprécié par la première est boudé par la seconde. Faites une image bien nette, un objet de taille connue à côté, et mettez-la en regard des quatre descriptions ci-dessous.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Sombre, presque noire, elle ne dépasse pas **3 à 5 mm**. Au fil des mois, sa colonie oscille entre **5 000 et 15 000** fourmis, autour d’une reine qui peut atteindre **vingt ans** (28 ans et 8 mois au record, en élevage). Elle installe son nid sous une dalle, au pied d’une haie ou dans une jardinière, puis organise des files vers le sucre. On la trouve dans les pavillons et les rez-de-jardin de toute la ville.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : celle des pavillons de La Lande et des rez-de-jardin, qui file vers le sucrier dès le printemps.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Couleur paille, **1,5 à 2,5 mm** : sur un sol clair, elle passe inaperçue. Le dehors ne lui sert à rien, car elle habite toute l’année les **bâtiments chauffés** (immeubles, hôpitaux, résidences), dissimulée derrière les plinthes, dans les conduits et autour des tuyaux. Une bombe la fait essaimer en plusieurs foyers ; un appât qu’elle accepte, ramené jusqu’à la reine, la fait disparaître.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans une résidence chauffée du centre, elle est née dans l’immeuble, pas dans le jardin public voisin.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Avec ses ouvrières de **7 à 15 mm** et sa reine voisine de **19 mm**, elle se repère de loin. Elle évide le bois pour s’y abriter, sans s’en nourrir, et ne choisit que des pièces **mouillées ou déjà fragilisées**. Ses sexués quittent le nid principalement en **mai-juin**, quelques-uns jusqu’en août. Indice clé : une pincée de sciure qui se reforme sous une boiserie.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans une villa ancienne ou une véranda, elle indique qu’un bois prend l’humidité.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Minuscule et **chocolat foncé**, Tetramorium vit sous les **gazons**, les **dallages** et les **pavés**. Ses galeries rejettent un sable très fin qui forme de petits cratères entre les joints. Elle ne pénètre chez vous que par une fente de seuil, côté véranda ou rez-de-jardin.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, **fourmi des gazons** : ses cratères de sable signalent sa présence sous les allées plesséennes.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis au Plessis-Trévise au fil de l’année : bois d’hier, villas, hivers froids',
    paras: [
      'Le mot « plessis » désignait autrefois des branchages entrecroisés qui protégeaient un domaine, explique Wikipédia. Les haies n’ont pas disparu des jardins plesséens, et elles méritent l’attention : une haie, un massif ou un paillis collés à la façade offrent aux ouvrières un raccourci vers les fenêtres. Garder le pied des murs dégagé, recommande l’université de Californie, ne coûte rien et limite les intrusions.',
      'Le territoire était presque entièrement boisé vers le milieu du XIXe siècle, et le Bois Saint-Martin en conserve une partie. Les lotissements ont remplacé les bois par des jardins, mais le sol reste riche en vie : les colonies de fourmis y aèrent la terre et recyclent les débris, ce qui justifie, selon l’université du Kentucky, de ne traiter que lorsqu’elles entrent dans un bâtiment ou causent des dégâts.',
      'Côté météo, la commune relève du type **océanique altéré** selon Météo-France : hiver froid, printemps sec. Au jardin, les colonies s’engourdissent pendant la mauvaise saison et se réveillent avec la tiédeur ; d’avril à août s’envolent les ailés, princesses et mâles partis fonder ailleurs. Des ailés qui jaillissent d’une plinthe à l’intérieur signalent un nid dans la maison ([des fourmis volantes chez vous : que faire](/blog/fourmis-volantes-maison)).',
      'Dans une résidence chauffée, l’hiver n’arrête rien : une file active en janvier au deuxième étage oriente vers une colonie logée dans le bâtiment, comme celle de la pharaon. Comme deux logements sur trois sont des appartements, ce scénario nous vient à l’esprit dès le premier appel : nous demandons l’étage, la saison et si des voisins se plaignent aussi, avant de proposer le moindre traitement.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis au Plessis-Trévise (94420) : de la photo à la reine, quatre étapes',
    etapes: [
      { t: 'Reconnaître sur image', x: 'Un smartphone, une pièce de monnaie posée près de l’insecte, et le cliché part sur WhatsApp. Gabarit, teinte et lieu de la découverte suffisent en règle générale pour savoir si l’on a affaire à Lasius, à la pharaon, à Camponotus ou à Tetramorium. Vous obtenez le prix avant notre venue : un appartement revient à **120 € TTC** au minimum ; maisons, jardins et commerces font l’objet d’un devis ([barème fourmis](/tarifs/fourmis)).' },
      { t: 'Suivre la colonne', x: 'Le technicien piste les ouvrières jusqu’au trou qui leur sert d’entrée : plinthe disjointe, carrelage fendu, gaine de prise, conduite d’évacuation, rail de baie. Dans un pavillon, la poursuite continue au jardin, sous les pavés, au pied de la haie, dans un abri ou une véranda, jusqu’à la fourmilière.' },
      { t: 'Nourrir la colonie de l’appât', x: 'Vient alors le **gel appât professionnel**, sélectionné d’après l’espèce et déposé en minuscules points le long du trajet. Chargées, les ouvrières rentrent et le transmettent à leurs sœurs, aux larves et à la pondeuse. Si la fourmilière se laisse atteindre, dans la terre ou dans un bois, un traitement localisé la complète. Nos équipes détiennent le **Certibiocide**.' },
      { t: 'Boucher, revenir, garantir', x: 'Chaque passage repéré est obturé, ou signalé quand il dépend du syndic. Le résultat devient en général perceptible sous **48 h**, alors que l’extinction de toute la colonie réclame parfois des semaines. Nous repassons contrôler, et un second passage a lieu si besoin. La **garantie dure un an**, et un justificatif peut être remis à votre gestionnaire ou au service d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis au Plessis-Trévise (94420) : cinq demandes et nos réponses',
    cas: [
      { t: 'Une villa des anciens domaines et sa haie contre le mur', x: 'Maison d’époque, jardin clos de haies, et chaque après-midi une procession de fourmis noires qui traverse la cuisine. La colonie vit sous la terrasse, et la haie, plaquée contre la façade, lui fait une échelle jusqu’à la fenêtre. Gel déposé sur le trajet, seuil jointoyé, et un conseil : rabattre la haie afin qu’un vide la sépare du mur.' },
      { t: 'Deuxième étage, des fourmis blondes autour du radiateur', x: 'Dans une résidence chauffée, des fourmis presque invisibles sortent derrière un radiateur et autour d’une prise, indifférentes aux aérosols. Profil de la pharaon. Seul le gel est utilisé, et nous rédigeons une note pour le syndic au cas où l’étage du dessus serait touché aussi.' },
      { t: 'Une véranda qui perd sa poussière de bois', x: 'Un chéneau qui déborde sur un poteau de véranda, de la sciure fine sur le carrelage, de grosses fourmis noires qui vont et viennent : une colonie de charpentières a creusé le bois mouillé. Nous traitons ses galeries, puis désignons le chéneau à reprendre et la pièce de bois à changer.' },
      { t: 'Avant un contrôle, la réserve d’un commerce du centre', x: 'Quelques jours avant une visite des services d’hygiène, des fourmis circulent dans la réserve d’un commerce alimentaire. Passage après la fermeture, gel placé loin des marchandises, et attestation rédigée selon les exigences du règlement (CE) 852/2004.' },
      { t: 'Une allée pavée semée de cônes de sable', x: 'Devant un pavillon, de petits tas de sable fin s’alignent entre les pavés : Tetramorium s’est installée dessous. Tant qu’elle reste dehors, aucun traitement ne s’impose. Le jour où elle franchit la porte-fenêtre, l’appât se dépose au seuil et les joints sont refaits.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis au Plessis-Trévise : bailleur, locataire, copropriété, qui règle la note ?',
    paras: [
      'Fournir un logement **décent** fait partie des obligations du bailleur (loi du 6 juillet 1989, article 6), et service-public.fr compte parmi ces critères le fait qu’aucun nuisible ni parasite n’y vive. Une colonie déjà présente au moment d’emménager, ou installée à la faveur d’un défaut du bâtiment (bois pourri, joint ouvert, gaine non bouchée), incombe en principe au **propriétaire**. Signalez-la-lui par écrit, clichés datés en pièce jointe.',
      'Si l’infestation démarre une fois le bail en cours et ne déborde pas de votre logement, elle reste d’ordinaire à vos frais, comme l’entretien courant. Quand les fourmis voyagent entre plusieurs logements d’une résidence, c’est au **syndic** ou au **bailleur** de prendre l’initiative d’un traitement global de l’immeuble ; ce qui concerne les parties communes peut être répercuté dans les charges récupérables.',
      'Propriétaire de votre pavillon, vous assumez seul la dépense ; un commerce alimentaire doit, de son côté, démontrer qu’il maîtrise la question. Notre document désigne l’espèce, énumère les pièces visitées et localise les passages obturés. Pour les situations particulières, consultez notre article [location, copropriété : qui paie contre les nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir au Plessis-Trévise pour chasser les fourmis d’un appartement ?', a: 'Prévoyez **120 € TTC** au minimum en appartement. Maisons avec jardin, terrasses, copropriétés et commerces reçoivent un devis gratuit, établi d’après vos images et sans visite préalable ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Je vis en résidence dans le centre et des fourmis jaunes surgissent au troisième étage : d’où sortent-elles ?', a: 'Jaunes et minuscules, elles ont toutes les chances d’habiter l’immeuble lui-même : la pharaon loge dans les doublages et les colonnes techniques des bâtiments chauffés. Informez le syndic ou le bailleur par écrit, puis transmettez-nous une photo pour confirmation.' },
    { q: 'Ma maison borde le Bois Saint-Martin : les fourmis arrivent-elles de la forêt ?', a: 'Une partie peut venir de la lisière, une autre de votre gazon. D’où qu’elles viennent, c’est leur accès à la maison qui nous intéresse : nous le trouvons, y appliquons le gel et vous montrons quelles fentes refermer.' },
    { q: 'Notre villa ancienne possède une véranda en bois : à quoi reconnaître la charpentière ?', a: 'À un dépôt de sciure fine sous un poteau ou un appui, et à de grosses fourmis noires mesurant de 7 à 15 mm. Elle ne colonise que le bois humide ou dégradé : inspectez chéneaux, descentes et joints de vitrage qui laissent passer l’eau.' },
    { q: 'Les haies de notre jardin touchent la façade : est-ce gênant face aux fourmis ?', a: 'Oui, car une haie plaquée au mur offre un chemin jusqu’aux fenêtres. Écarter feuillages et paillis des façades fait partie des recommandations de l’université de Californie. Rabattre la haie pour laisser un espace libre entre le feuillage et le mur réduit nettement les passages.' },
    { q: 'Mon commerce est proche de la place du marché : intervenez-vous avant une inspection ?', a: 'Oui. Tout exploitant alimentaire doit maîtriser les nuisibles, impose le règlement (CE) 852/2004. Nous passons une fois la boutique fermée, dans un véhicule neutre si vous préférez, et vous laissons une attestation pour l’inspecteur.' },
    { q: 'Le château des Tourelles ou un autre équipement municipal peut-il faire appel à vous ?', a: 'Oui. Dans un bâtiment ouvert au public, nous travaillons au gel uniquement, sans aucune pulvérisation, sur un créneau fixé avec le gestionnaire, et nous rendons un compte rendu écrit.' },
    { q: 'Les écoles de la ville peuvent-elles vous solliciter ?', a: 'Oui. Le Plessis-Trévise compte cinq écoles élémentaires, cinq maternelles et un collège : nous intervenons en l’absence des élèves, avec un gel placé hors de leur portée, et laissons un bilan à la direction.' },
    { q: 'Des fourmis vivent sous les dalles de ma terrasse : faut-il agir ?', a: 'Non, tant qu’elles demeurent dehors : l’université du Kentucky leur reconnaît un rôle d’aération du sol. Si elles se faufilent sous la baie vitrée, nous déposons l’appât devant le rail et faisons reprendre les joints.' },
    { q: 'Je loge près de l’ancienne grille de La Lande, dans une maison du XIXe siècle : faut-il craindre les fourmis dans les planchers ?', a: 'Un plancher ancien ne pose problème que s’il est humide ou abîmé, condition que recherche la charpentière. Vérifiez les zones basses, l’entrée de cave et les pièces d’eau ; de la sciure ou de grosses fourmis sombres doivent vous faire appeler.' },
    { q: 'Le soir ou le week-end, pouvez-vous intervenir en urgence au Plessis-Trévise ?', a: 'Oui, notre planning couvre les sept jours de la semaine, soirées incluses. Une chambre d’enfant envahie ou une boutique alimentaire à la veille d’une inspection passent en premier. Composez le **07 68 07 72 19**, ou écrivez-nous sur WhatsApp en joignant une photo.' },
    { q: 'J’ai tout essayé, bombe et diffuseur : pourquoi les fourmis sont-elles toujours là ?', a: 'Le spray atteint seulement les ouvrières sur lesquelles il tombe, jamais le nid (université de Californie). Les diffuseurs automatiques, eux, manquent les insectes tapis dans les recoins, note l’université du Kentucky. La reine, intacte, reprend la ponte, et le produit laissé sur la piste rend ensuite le gel répulsif.' },
    { q: 'Combien de temps avant de retrouver une cuisine sans fourmis ?', a: 'La diminution se voit en général sous **48 h**. Pour un recul franc, l’université de Californie parle de 5 à 10 jours avec un appât, et parfois des semaines pour éteindre toute la colonie. Les voir se presser autour du gel les premiers jours prouve qu’elles l’emportent.' },
    { q: 'Quelles règles respecter pendant que l’appât agit ?', a: 'Laissez la piste intacte : ni nettoyage, ni spray, ni déplacement du gel. Rangez en revanche sucre, confiture, fruits et croquettes dans des contenants fermés, afin qu’il ne leur reste que le gel à manger.' },
    { q: 'Un bébé ou un chien à la maison : le gel pose-t-il problème ?', a: 'Nous le plaçons en points minuscules au fond des fentes, derrière l’électroménager ou dans des stations closes, là où ni main ni museau n’arrive. Prévenez-nous dès le premier contact qu’un tout-petit ou un animal vit chez vous : nous en tenons compte et vous faisons le tour des emplacements en partant.' },
    { q: 'Comment distinguer la pharaon de la fourmi des gazons ?', a: 'La pharaon est jaune pâle, minuscule, et ne quitte pas les bâtiments chauffés. La fourmi des gazons est brun foncé et niche sous les dalles et les pavés, à l’extérieur. Notre page [espèces de fourmis](/fourmis) montre leurs différences en images.' },
    { q: 'Des fourmis ailées s’échappent d’une plinthe : faut-il s’inquiéter ?', a: 'Oui, car des ailés qui sortent à l’intérieur trahissent un nid dans le logement. Enfermez-en deux ou trois dans un pot, photographiez-les, et servez-vous de notre [outil d’identification](/identifier-nuisible) pour écarter d’autres insectes.' },
    { q: 'Que couvre votre garantie après le traitement ?', a: 'Pendant **un an**, si la même espèce reparaît dans les pièces traitées, notre technicien repasse pour vérifier et compléter. Seules conditions : n’avoir pas pulvérisé d’insecticide sur l’appât et nous avoir prévenus dès les premières ouvrières.' },
    { q: 'Quelles communes autour du Plessis-Trévise couvrez-vous ?', a: 'Toutes celles qui la bordent. Côté Val-de-Marne, [La Queue-en-Brie](/fourmis/la-queue-en-brie), [Chennevières-sur-Marne](/fourmis/chennevieres-sur-marne), [Villiers-sur-Marne](/fourmis/villiers-sur-marne) et [Champigny-sur-Marne](/fourmis/champigny-sur-marne) ; côté Seine-et-Marne, [Pontault-Combault](/fourmis/pontault-combault) ; côté Seine-Saint-Denis, Noisy-le-Grand.' },
    { q: 'Comment recevoir un devis pour des fourmis au Plessis-Trévise ?', a: 'Deux options : une photo de la fourmi et de son passage envoyée sur WhatsApp, ou un appel au **07 68 07 72 19**. Une fois l’espèce reconnue et la colonie jaugée, vous recevez un prix par écrit, gratuit, que vous restez libre de refuser.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_PT,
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
      titre: 'Se débarrasser des fourmis au Plessis-Trévise (94420) : 7 choses à savoir',
      points: [
        '**Budget** : un appartement dès 120 € TTC ; un pavillon, un jardin ou un commerce sur devis offert ([tarifs](/tarifs/fourmis)).',
        '**Quatre profils** : la noire des jardins, la pharaon des résidences chauffées, la charpentière des bois humides, la fourmi des gazons sous les pavés.',
        '**Remonter la piste** : aucun traitement avant d’avoir trouvé l’accès emprunté par les ouvrières.',
        '**Atteindre la reine** : un gel professionnel accordé à l’espèce, distribué par les ouvrières dans tout le nid.',
        '**Ni spray ni fumigène** d’ici notre arrivée : ils épargnent la colonie et ruinent l’appât.',
        '**Douze mois de garantie**, plus un justificatif écrit utile face au bailleur, au syndic ou à un inspecteur.',
        '**Sept jours sur sept**, soirées incluses, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Dimensions des ouvrières, âge des reines, temps de réaction d’une colonie à l’appât : toutes nos données sont puisées dans des publications universitaires ou encyclopédiques listées en fin de page. Pour mieux connaître la vie d’une fourmilière, découvrez [fourmis : mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Fourmi ou autre petite bête ? Notre [aide à la reconnaissance des nuisibles](/identifier-nuisible) vous aide à trancher, et la page [traitement des fourmis](/services/fourmis) détaille chaque étape de notre protocole.',
    methodes: {
      titre: 'Gel, nid, joints, abords : comment nous traitons les fourmis au Plessis-Trévise',
      intro: 'File de Lasius dans une villa de La Lande, pharaon logée dans une résidence du centre, charpentières dans une véranda : chaque cas reçoit sa propre réponse.',
      items: [
        { t: 'Un appât accordé à l’espèce', x: 'Douceurs, protéines ou matières grasses : chaque fourmi a ses préférences, qui évoluent avec les mois. Le gel retenu est appliqué en points discrets sur le trajet ; la colonie le fait circuler jusqu’aux larves et à leur mère.' },
        { t: 'Le nid traité sur place', x: 'Si la fourmilière se trouve à portée, contre une haie, sous un pavé ou dans un poteau de véranda, notre technicien **Certibiocide** lui applique un traitement localisé qui épaule le gel. Face à la charpentière, ce sont ses couloirs forés dans le bois qu’il vise.' },
        { t: 'Les orifices fermés', x: 'Seuils, bas de fenêtres, traversées de conduites et de câbles : l’université du Kentucky préconise de les sceller une fois la colonne suivie jusqu’au bout. Nous les notons pour vous.' },
        { t: 'Les haies et l’humidité', x: 'Une haie écartée du mur coupe une route, un bois sec n’intéresse plus la charpentière. Nous pointons fuites, chéneaux, paillis et feuillages à éloigner des façades, comme le suggère l’université de Californie.' },
        { t: 'Ce qui n’a pas sa place chez vous', x: 'Un spray sur les files pendant que le gel fait son œuvre, ou un fumigène qui ne touche aucun nid : le répit dure deux jours, puis les fourmis passent ailleurs.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis au Plessis-Trévise : six atouts de notre société de désinsectisation',
      items: [
        { t: 'Un tarif transparent', x: 'Appartement dès 120 € TTC ; pour un pavillon ou une boutique, chiffrage écrit sans frais.' },
        { t: 'Le bon diagnostic', x: 'Pas d’appât efficace sans nom d’espèce : nous identifions avant d’agir.' },
        { t: 'Un objectif clair', x: 'Viser la reine pour obtenir l’élimination de la colonie, plutôt qu’un sol net le temps d’une semaine.' },
        { t: 'Des gestes de professionnels', x: 'Techniciens Certibiocide, produits autorisés, petites doses placées hors d’atteinte.' },
        { t: 'Un œil sur la maison', x: 'Haies, joints, bois humide : vous saurez comment la colonie est entrée.' },
        { t: 'Un suivi de proximité', x: 'De Saint-Maurice, revenir contrôler, du marché aux terres de La Lande, prend peu de temps.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée au Plessis-Trévise : bons gestes et faux pas',
      faire: [
        'Enfermer **sucre, miel, biscuits** et céréales dans des contenants fermés.',
        'Ne pas laisser traîner la **gamelle** du chien ou du chat.',
        'Repérer la **colonne** et le trou où elle disparaît.',
        'Prendre en photo une ouvrière à côté d’une **pièce**.',
        'Mentionner toute **sciure** ou tout insecte ailé.',
      ],
      eviter: [
        'Vaporiser un **insecticide** sur la piste.',
        'Lancer une **bombe fumigène**.',
        'Nettoyer le trajet à la **javel** juste avant notre visite.',
        'Répandre des **pièges du commerce** dans tout le logement.',
        'Colmater le **passage** avant que nous l’ayons repéré.',
      ],
      note: 'Cuisine envahie ? Notre article [fourmis dans la cuisine : s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser) propose des gestes simples d’ici notre visite.',
    },
    tarifsIntro: 'Au Plessis-Trévise, nous calculons le prix d’un traitement anti-fourmis d’après l’espèce, la surface à traiter et la part extérieure (jardin, terrasse, véranda). Quelques photos nous suffisent pour vous répondre.',
    garantie: {
      titre: 'Fourmis revenues au Plessis-Trévise : comment joue notre garantie',
      paras: [
        'Trois explications reviennent : une colonie du jardin voisin a trouvé un nouvel accès, un bois resté humide a accueilli une jeune reine charpentière, ou un aérosol utilisé trop tôt a supprimé les porteuses avant qu’elles aient livré le gel.',
        'Pendant **douze mois**, toute réapparition de la même espèce dans les pièces traitées nous fait revenir pour reprendre le traitement. Si la colonie loge dans une cave commune ou chez le voisin, notre compte rendu donne du poids à votre demande auprès du bailleur ou du syndic.',
      ],
    },
    pros: {
      titre: 'Commerces, résidences et équipements du Plessis-Trévise : un plan anti-fourmis adapté',
      intro: 'Boutiques du centre, résidences d’appartements, écoles, lieux d’exposition : chaque traitement chez un professionnel se termine par un document écrit.',
      items: [
        { t: 'Commerces alimentaires', x: 'Passage rideau baissé, gel tenu éloigné des marchandises, justificatif répondant au règlement (CE) 852/2004.' },
        { t: 'Syndics et bailleurs', x: 'Chaque logement signalé puis les parties communes, faute de quoi la pharaon se déplace chez le voisin ; compte rendu par appartement.' },
        { t: 'Lieux recevant du public', x: 'Écoles, salles municipales, espaces d’exposition : créneaux convenus, gel inaccessible, aucune pulvérisation.' },
        { t: 'Bureaux et artisans', x: 'Notre exterminateur identifie l’espèce, travaille hors des heures d’activité et vient en véhicule banalisé sur demande.' },
      ],
    },
    prevention: {
      titre: 'Le Plessis-Trévise : empêcher les fourmis de revenir',
      items: [
        { t: 'Sceller', x: 'Seuils, plinthes, traversées de tuyaux : un joint souple neuf barre le chemin des éclaireuses.' },
        { t: 'Tailler', x: 'Haies, massifs et paillis à distance des murs, pour supprimer les passerelles vers les fenêtres.' },
        { t: 'Assécher', x: 'Chéneaux et descentes réparés, vérandas et abris ventilés, bois abîmé remplacé.' },
        { t: 'Ranger', x: 'Miettes, fruits mûrs et poubelle ouverte attirent les ouvrières : ne laissez rien traîner.' },
        { t: 'Inspecter', x: 'Aux premiers beaux jours, un tour des seuils, de la terrasse et de la véranda suffit à détecter une nouvelle piste.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis au Plessis-Trévise (94420) : intervention de notre société de désinsectisation 7j/7',
      paras: [
        'Boutique alimentaire envahie avant un contrôle, fourmis autour d’un lit d’enfant, sortie d’ailés par une fissure : ces **urgences** passent avant le reste du planning, dimanche et soir compris.',
        'Envoyez une photo sur WhatsApp ou téléphonez au **07 68 07 72 19** : prix et horaire vous sont communiqués tout de suite. Notre **exterminateur** quitte Saint-Maurice équipé contre les quatre fourmis présentées plus haut, en véhicule banalisé si vous le désirez.',
      ],
    },
    mairieNote: 'Au Plessis-Trévise, des fourmis qui proviennent des caves, des gaines ou des halls d’une résidence concernent en premier lieu le syndic ou le bailleur : écrivez-lui. S’il ne donne pas suite et que la salubrité de l’immeuble se détériore, vous pouvez vous tourner vers la mairie.',
  },
}

export default fiche
