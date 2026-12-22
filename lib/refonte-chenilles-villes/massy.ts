// Chenilles processionnaires à Massy : refonte des pages chenilles par ville (22/12/2026).
// Faits sur la ville : geo.api.gouv.fr (91300 : 51 729 habitants, 9,40 km², 5 504 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/massy.txt (extrait Wikipédia : extrême nord de l’Essonne, Hurepoix, partie est de Paris-Saclay,
// chef-lieu de canton ; 943 hectares, territoire en trapèze ; au sud de la Bièvre, limite nord-nord-ouest avec Verrières-le-Buisson ;
// Antony au nord-est (RN 20, avenue du Maréchal-Leclerc), Wissous à l’est, Chilly-Mazarin au sud-est, Champlan au sud, Palaiseau au
// sud-ouest, Igny à l’ouest ; extrémité nord du plateau de Saclay ; Pileu au sud-sud-ouest ; vieux Massy dans une cuvette au pied du
// mont Gaudon ; quartiers pavillonnaires sur deux monticules vers Palaiseau et Igny ; grands ensembles communs avec Antony sur le
// plateau nord ; sous-sol de sable de Fontainebleau, meulière, marne, gypse, calcaire ; Bièvre à deux bras, bras d’origine à travers
// le parc de Vilgénis (méandres restitués en 2017), bras surélevé le long de la D 60 ; nouveau Villaine et quartier de la Poterne ;
// square de la Bièvre, avenue des Bleuets ; ru des Gains, sources au sud du parc Georges-Brassens, bassin de retenue, bassin du bois
// de Briis (parc de la Tuilerie) transformé à l’été 2023 en espace planté, bassin des Goachères derrière l’hôtel de ville, centre
// sportif de la Poterne ; étang de la Blanchette près de la RD 188 et du parc des Sports ; gares de Massy - Palaiseau (1883, RER B et
// C), Massy TGV (1991), Massy - Verrières, tram-train T12 vers Évry-Courcouronnes ; navette du Pileu au Petit Massy par les Graviers,
// Villaine, le Centre et l’Opéra), OpenStreetMap via infos.py (parc Georges-Brassens, parc Saint-Marc, parc Ampère, parc Guyot,
// centre de loisirs Mermoz), IGN BD Forêt V2 (0 ha), photos (Bièvre au parc de Vilgénis, sentier du Dessous-de-Villaine, bassin des
// Goachères, bassin du parc Georges-Brassens, square du Pileu).
// Écartés : palmarès (« premier pôle économique », rang ferroviaire, « seule commune » avec un opéra, rang démographique, point
// culminant), personnalités et entreprises, établissements d’enseignement nommés, bombardements et bidonvilles, festival, altitudes
// (absentes de l’extrait), chiffres et quartiers tirés du texte de notre page dératisation (Atlantis, la Paix), emplacement des parcs
// nommés par OpenStreetMap. Aucune donnée de logement dans l’extrait. Commune limitrophe avec page chenilles : Palaiseau. Page
// département de l’Essonne absente. Aucun arrêté essonnien cité (aucune source).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('91377', 'Massy')
const WIKI_MASSY = wiki('Massy', 'localisation, relief, Bièvre, ru des Gains, plans d’eau, gares')

const fiche: RefontePun = {
  maj: '2026-12-22',
  accroche: 'Une rivière à deux bras qui borde le nord, un ruisseau caché sous la ville, des bassins creusés lors de la reconstruction, un parc de château traversé de méandres retrouvés : à Massy, les berges et les parcs dessinent des lisières en série pour les processionnaires du pin et du chêne. Nous identifions l’espèce sur vos photos, décrochons et neutralisons les nids, équipons les troncs, et réglons la suite sans insecticide.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Massy (91300) : entre la Bièvre et le plateau de Saclay',
    paras: [
      'À l’extrême nord de l’Essonne, Massy loge **51 729 habitants** sur **9,40 km²**, à raison de **5 504 habitants au km²** (Insee). Wikipédia décrit un territoire en forme de trapèze, posé au bout du plateau de Saclay et bordé au nord par la **Bièvre**, qui le sépare de Verrières-le-Buisson. Le vieux bourg occupait une cuvette au pied du **mont Gaudon** ; les quartiers pavillonnaires récents ont grimpé sur deux buttes vers Palaiseau et Igny, et des grands ensembles, partagés avec Antony, couvrent le plateau nord.',
      'Côté arbres, la commune aligne le parc de **Vilgénis**, où serpente un bras de la Bièvre, le parc **Georges-Brassens** et son bassin de retenue, le parc de la **Tuilerie**, les squares du Pileu et de la Bièvre, sans oublier les parcs Saint-Marc, Ampère et Guyot que liste OpenStreetMap. La BD Forêt de l’IGN, elle, n’attribue à Massy aucune forêt de pins : les résineux y vivent à l’unité, dans des jardins ou des résidences. Exactement ce que guette la femelle du pin, qui pond, selon le ministère de l’Agriculture, sur les arbres isolés et les orées. L’espèce du chêne, elle, ne quitte jamais son arbre nourricier.',
      'Notre **société de lutte contre les chenilles processionnaires** a son siège à **Saint-Maurice** (94) et rayonne jusqu’à Massy sept jours sur sept. Tout commence par l’arbre : résineux ou chêne ? La saison, la technique et le coût du traitement en dépendent, premier prix : **89 € TTC**, lorsque le nid se détache à hauteur d’homme ([le service chenilles](/services/chenilles-processionnaires)). Les jardins massicois logent parfois d’autres hôtes dans leurs branches : guêpes et frelons, dont nous détruisons aussi les nids ([guêpes à Massy](/destruction-nid-guepes/massy), [frelons](/destruction-nid-frelon/massy)).',
    ],
  },
  chiffres: [
    { valeur: '943 ha', texte: 'de superficie selon Wikipédia, sur un territoire de cinq kilomètres de long. Sur une si petite surface, un arbre colonisé dans un parc n’est jamais loin d’une fenêtre ou d’une cour d’école.', source: WIKI_MASSY },
    { valeur: '0 ha', texte: 'de pinède recensée par la BD Forêt de l’IGN. Les pins massicois sont des sujets d’agrément, plantés seuls : le profil d’arbre vers lequel se dirige la femelle en juillet.', source: IGN_BDFORET },
    { valeur: '5 504 hab/km²', texte: 'à Massy (Insee). En ville dense, le nid d’un arbre de résidence concerne tout un immeuble : la décision revient au syndic ou au bailleur.', source: GEO },
    { valeur: '1 à 3 ans', texte: 'la durée des pics de processionnaire du pin, séparés de cinq à huit années calmes, d’après le ministère de l’Agriculture. Une saison sans nid n’annonce donc pas la fin des chenilles.', source: DSF_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Massy : de Vilgénis au Pileu, cinq secteurs passés au crible',
    intro: 'Wikipédia et la navette communale nomment les quartiers : le Pileu, les Graviers, Villaine, le Centre, l’Opéra, le Petit Massy, la Poterne. Nous avons choisi cinq décors très différents, du parc de château au square de quartier, pour montrer où porter le regard et à qui revient la décision de traitement.',
    zones: [
      {
        nom: 'Le parc de Vilgénis et le bras retrouvé de la Bièvre',
        texte: 'Entrée à Massy par l’ouest, à la limite de Verrières, la **Bièvre** se divise en deux bras. Le bras d’origine traverse le **parc de Vilgénis**, où des travaux menés en 2017 par le syndicat intercommunal d’assainissement de la vallée ont rendu à la rivière ses anciens méandres. Berges boisées, prairies en pente, zone humide : de vraies lisières. Pour un promeneur, la consigne est simple au printemps : pas d’arrêt sous un chêne dont l’écorce se couvre de soie, chien tenu court.',
        photo: photoVille('massy', 'bievre-vilgenis.jpg', 'La Bièvre serpentant entre des berges boisées dans le parc de Vilgénis à Massy', 'La **Bièvre dans le parc de Vilgénis**, entre deux berges boisées : sur ces sentiers, un tronc tapissé de soie se contourne largement.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bi%C3%A8vre_dans_le_parc_de_Vilg%C3%A9nis_2.jpg'),
      },
      {
        nom: 'Villaine, ses sentiers entre murs et le bras surélevé',
        texte: 'Le second bras de la Bièvre, surélevé, actionnait autrefois des moulins ; il longe la D 60 et sert de limite avec Verrières, avant de retrouver l’autre bras rue de Villaine. Wikipédia rappelle que les immeubles du nouveau **Villaine** et le quartier de la Poterne ont été construits dans une ancienne zone inondable. Plus haut, le **sentier du Dessous-de-Villaine** court entre deux hauts murs moussus : derrière ces murs, des jardins dont les arbres ne se voient que de l’intérieur.',
        photo: photoVille('massy', 'sentier-dessous-villaine.jpg', 'Chemin de terre entre deux hauts murs de pierre moussus, portillon de bois et lierre, sentier du Dessous-de-Villaine à Massy', 'Le **sentier du Dessous-de-Villaine**, entre ses murs de pierre : les jardins qu’il longe se contrôlent depuis leur propre portillon, en décembre.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_du_dessous_de_Villaine.jpg'),
      },
      {
        nom: 'Le centre, l’hôtel de ville et le bassin des Goachères',
        texte: 'Trois grands bassins ont été creusés lors de la reconstruction de la ville, dit Wikipédia : le premier, le **bassin des Goachères**, s’étend derrière l’hôtel de ville et l’espace Liberté, alimenté par le ru des Gains ; un deuxième, celui de la Tuilerie, a laissé place à l’été 2023 à un espace planté où le ruisseau réapparaît. Jets d’eau, roseaux, bosquets : un décor de promenade en famille. Les arbres de ces espaces publics relèvent de la commune ; à vous de signaler.',
        photo: photoVille('massy', 'goacheres-2.jpg', 'Le bassin des Goachères à Massy sous un ciel gris, avec ses fontaines et ses bosquets', 'Le **bassin des Goachères**, fontaines et bosquets : derrière l’hôtel de ville, un nid repéré sur un arbre public se signale à la mairie.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Bassin_des_Goach%C3%A8res_%C3%A0_Massy_en_Essonne_le_3_ao%C3%BBt_2015_-_29.jpg'),
      },
      {
        nom: 'Le parc Georges-Brassens et les sources du ru des Gains',
        texte: 'Affluent de la Bièvre, le **ru des Gains** naît au sud du **parc Georges-Brassens** et se jette d’abord dans le bassin de retenue des eaux du parc, troisième des grands bassins de la reconstruction. Il file ensuite sous terre, sous la zone d’activités de la Bonde puis sous la ligne du RER C, jusqu’au square de la Bièvre. Pelouses, rives plantées, chemins : au printemps, les poils d’un nid de chêne peuvent être soufflés sur plusieurs dizaines à centaines de mètres, selon Wikipédia.',
        photo: photoVille('massy', 'parc-georges-brassens.jpg', 'Le bassin de retenue des eaux du parc Georges-Brassens à Massy', 'Le **bassin de retenue du parc Georges-Brassens** : par vent de mai, les soies d’un chêne colonisé peuvent franchir le plan d’eau.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Parc_Georges_Brassens_%C3%A0_Massy_en_Essonne_le_12_ao%C3%BBt_2015_-_50.jpg'),
      },
      {
        nom: 'Le Pileu et son square',
        texte: 'Au sud-sud-ouest de la commune, d’après Wikipédia, se trouve le **Pileu** ; la navette gratuite part de son rond-point pour rejoindre le Petit Massy. Son **square** descend par un escalier entre des massifs vers une esplanade sablée cernée d’arbres. Un square, c’est des bancs, des enfants, des chiens : si un nid y apparaît, on prévient la mairie sans tenter quoi que ce soit, et l’on garde les petits loin du tronc.',
        photo: photoVille('massy', 'square-pileu-escalier.jpg', 'Escalier à rampe métallique descendant entre des massifs vers une esplanade sablée entourée d’arbres, square du Pileu à Massy', 'Le **square du Pileu**, son escalier et son esplanade arborée : un lieu d’enfants, où le moindre nid doit être signalé vite.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Le_Pileu_square_vu_d%27en_haut.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les chenilles processionnaires à Massy : pin ou chêne, quatre indices en images',
    intro: 'Les deux processionnaires d’Île-de-France n’occupent ni les mêmes arbres ni les mêmes mois, et leur traitement diffère. Repérez l’arbre (aiguilles ou feuilles lobées), puis la place du nid : pointe des rameaux ou écorce du tronc ? Pour comparer avec d’autres insectes, ouvrez notre page [identifier un nuisible](/identifier-nuisible).',
    items: [
      {
        nom: 'Une procession brune venue du pin, à ras de pelouse',
        texte: 'Couleur brune, taches rougeâtres, poils serrés : l’ARS Île-de-France fixe sa taille maximale à **40 mm**. À la fin de leur développement, explique le ministère de l’Agriculture, les chenilles quittent l’arbre à la queue leu leu pour un sol chaud et meuble où elles s’enfoncent à faible profondeur. Si la file traverse votre pelouse, ne la touchez pas, et notez l’endroit où elle disparaît.',
        photo: { ...PH_PROCESSION, legende: 'Une **procession de chenilles du pin** à ras de terre : à Massy, elle peut traverser un jardin pavillonnaire ou une pelouse de résidence entre février et avril.' },
      },
      {
        nom: 'La boule de soie hivernale d’un pin au soleil',
        texte: 'Aux premiers froids, la colonie tisse au bout d’une branche exposée un abri que le ministère de l’Agriculture compare à un radiateur solaire. Les œufs avaient été pondus en paquets de 150 à 220 (Wikipédia) et ont éclos cinq à six semaines plus tard (ARS d’Auvergne-Rhône-Alpes). Hôtes cités par l’ARS : pins noirs, sylvestres, maritimes, parfois cèdres. Une boule ancienne et vide reste piquante plusieurs années.',
        photo: { ...PH_NID_PIN, legende: 'Une **boule de soie d’hiver** sur un pin : dans un jardin massicois, elle se compte depuis la fenêtre dès décembre.' },
      },
      {
        nom: 'Le feutrage du chêne et ses chenilles serrées',
        texte: 'La chenille du chêne, jaunâtre à ligne foncée, mesure jusqu’à **50 mm** (ARS) et se nourrit uniquement de son arbre. Ses nids, des plaques de soie plaquées sur les grosses branches, abritent des centaines de chenilles d’après Wikipédia, qui y situe aussi la nymphose, en juin, avant l’envol du papillon le mois suivant. Pour tout savoir : [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_NID, legende: 'Un **nid feutré du chêne** et ses occupantes : d’avril à juillet, un chêne de parc à Vilgénis ou près de la Bièvre se regarde de près, sans le toucher.' },
      },
      {
        nom: 'Une file jaunâtre en route sur le fût d’un chêne',
        texte: 'L’espèce du chêne circule sur le tronc et ne s’enterre pas, précise l’ARS d’Auvergne-Rhône-Alpes. Selon la Ville de Paris, ses premières processions apparaissent de mai à la mi-juillet et restent rares au sol : le danger tient surtout aux nids et à l’air. Ses poils, d’environ 200 microns pour Wikipédia, se groupent en touffes que le moindre coup de vent disperse.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **file de chenilles du chêne** sur l’écorce : près d’un bassin ou d’un square, les promeneurs sous le vent sont les plus exposés.' },
      },
    ],
  },
  local: {
    titre: 'Bièvre, squares, écoles et chiens : vivre avec les chenilles processionnaires à Massy',
    paras: [
      'Sept mois sur douze, de janvier à juillet, l’ARS Île-de-France demande de la vigilance : les cinq premiers concernent les résineux, les quatre derniers, à partir d’avril, les chênes. Entre-temps, l’insecte prépare sa revanche : papillons du pin en vol de fin juin à mi-août, naissance des jeunes colonies jusqu’à fin septembre, tissage de l’abri d’hiver en novembre. Calé sur ce rythme, notre traitement décroche les boules du pin l’hiver, cercle les troncs avant les descentes, ôte les toiles du chêne entre printemps et été et suspend des leurres pendant les vols.',
      'Wikipédia note le sous-sol de Massy : sable de Fontainebleau, meulière, marne et calcaire. Les chenilles du pin, elles, cherchent pour s’enfouir une terre chaude et meuble, rappelle le ministère de l’Agriculture : massif, potager, bordure sablée au pied d’un mur exposé. Après une procession, évitez de bêcher ou de jouer à cet endroit, car les poils persistent aussi dans les sites d’enfouissement, d’après l’ARS Île-de-France.',
      'Écoles, crèches, centres de loisirs, dont celui que recense OpenStreetMap sous le nom de Mermoz : la question des arbres de cour se pose partout. Le ministère de la Santé, en réponse à un sénateur, juge que la destruction des nids peut être rendue obligatoire en cas d’impact sanitaire manifeste, avec la cour d’école pour exemple. Établissement public : la commune intervient. Établissement privé : une entreprise spécialisée. Et chaque printemps, on rappelle aux enfants de ne jamais toucher une chenille velue.',
      'Promenade du chien le long de la Bièvre ou dans le parc Georges-Brassens ? Chien, chat, cheval : pour l’ARS Île-de-France, tous risquent une langue lésée, jusqu’à la nécrose. Bave en nappe, langue qui double de volume, halètement : gants, aucun frottement, vétérinaire sans délai. Un avis ? Composez le 02 40 68 77 40, ou sinon le 04 78 87 10 40 : ces antipoison vétérinaires répondent dès 8 h 30, et jusqu’à minuit.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Massy (91300) : déroulé en quatre étapes',
    etapes: [
      { t: 'L’évaluation à distance', x: 'Cliché large de l’arbre, cliché serré du nid, tous deux pris hors de son aplomb : par WhatsApp, ils suffisent à déterminer l’espèce, combien de nids pendent, à quelle hauteur, et par où passer. Le coût s’annonce d’avance : **89 € TTC** pour commencer quand le nid se cueille du sol, **149 € TTC** s’il faut lever la perche télescopique, devis sans frais pour une nacelle, une série d’arbres ou une résidence.' },
      { t: 'Le décrochage sous protection', x: 'Combinaison, gants, masque et lunettes : chaque nid est coupé ou décroché, puis détruit de façon sécurisée, soies comprises. Côté pin, on intervient en hiver, colonie au nid ; côté chêne, au printemps et en été.' },
      { t: 'Les pièges sur le tronc et dans l’air', x: 'Nid inaccessible ? Un **écopiège** encercle le fût et stoppe la colonne avant qu’elle ne gagne la terre. Aux beaux jours, les **pièges à phéromones** attrapent les mâles et raréfient les pontes.' },
      { t: 'Le suivi et la garantie', x: 'Avant de repartir, nous dressons avec vous l’agenda de la saison prochaine, indiquons où accrocher des **nichoirs à mésanges** et discutons des futures plantations. **Un an** de garantie couvre le **traitement** ; syndics et bailleurs peuvent obtenir une attestation écrite.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Massy (91300) : cinq interventions types',
    cas: [
      { t: 'Trois nids dans le pin d’un pavillon des hauteurs vers Igny', x: 'Décembre. Deux nids à portée de perche, un troisième tout en haut. Les deux premiers sont décrochés et neutralisés ; un écopiège posé en fin d’hiver arrêtera la colonie du dernier. Un nid en hauteur seul : **149 € TTC** ; ici, un devis global est envoyé sur photo.' },
      { t: 'Une file dans un jardin de l’avenue des Bleuets', x: 'Mars. La procession cherche une bordure meuble. Enfants et animaux dedans, photo depuis la fenêtre, pas de balai. Si l’arbre d’origine pousse chez vous, notre traitement s’en occupe : nids restants retirés, tronc équipé pour l’an prochain.' },
      { t: 'Des toiles sur un chêne de résidence près de la Poterne', x: 'Juin, au-dessus d’un local à vélos. Alerté par un courrier illustré d’un habitant, le bailleur ordonne l’**élimination des nids** ; notre attestation de traitement rejoint ensuite son dossier. Chêne trop grand pour la perche : nacelle, sur devis.' },
      { t: 'Un chien rentré du parc de Vilgénis la langue enflée', x: 'Première chose : c’est une **urgence** vétérinaire. Gants, pas de frottement, consultation immédiate. Les arbres du parc se signalent ensuite à la mairie ; ceux de votre jardin, à notre exterminateur.' },
      { t: 'Un nid sec oublié dans la cour d’une école privée', x: 'La colonie a quitté le nid, qui pend encore à une branche. Ses soies, avertit l’ARS Île-de-France, gardent leur pouvoir des années après le départ des chenilles. Intervention hors temps scolaire, même tenue que pour un nid habité, attestation pour la direction.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Massy : préfet, maire, syndic ou propriétaire, qui s’en charge ?',
    paras: [
      'La règle nationale tient dans un décret signé le 25 avril 2022 (**n° 2022-686**) : pin et chêne processionnaires ont rejoint la liste sanitaire de l’article D. 1338-1. Pour l’appliquer, l’État compte sur le **préfet**, auteur des arrêtés départementaux (R. 1338-4), et sur le **maire**, chargé de les faire vivre sur sa commune (R. 1338-8) ; commune et intercommunalité peuvent même nommer des référents. Rien d’une campagne d’extermination, souligne l’ARS : ces chenilles d’ici, on cherche seulement à en tenir les habitants à l’écart.',
      'À Massy, la voirie, les squares, les écoles publiques et les parcs municipaux relèvent de la commune ; pour un arbre privé, l’ARS conseille une entreprise spécialisée. Un pavillon des hauteurs du sud-ouest ? Son propriétaire commande et règle le traitement. Une résidence de l’Opéra ou du nouveau Villaine ? Le syndic ou le bailleur, pour les arbres communs.',
      'Le locataire, lui, signale par écrit, photo datée à l’appui, et relance si rien ne bouge. Des communes ont choisi d’écrire leurs propres règles : en Val-de-Marne, l’arrêté fresnois n° 2026-206 (30 juin 2026) astreint tout propriétaire, syndic ou bailleur à guetter ses arbres et, face à une colonie dangereuse, à mandater des professionnels. Rien de tel à Massy ? Seule la mairie peut le confirmer.',
    ],
  },
  faq: [
    { q: 'Quel tarif pour enlever un nid de chenilles processionnaires à Massy ?', a: '**89 € TTC** au minimum pour un nid accessible, **149 € TTC** pour un nid perché qu’il faut atteindre à la perche télescopique. Nacelle, plusieurs arbres ou résidence : devis gratuit sur photo ([le détail des prix](/tarifs/chenilles-processionnaires)).' },
    { q: 'Je longe la Bièvre à Vilgénis avec mon chien : quels gestes adopter ?', a: 'De janvier à juillet, laisse courte et sentiers. Ne le laissez ni flairer une file ni fouiller au pied d’un tronc. Au retour, regardez sa gueule : bave, langue enflée, souffle court, et c’est une **urgence**, direction le vétérinaire, gants aux mains.' },
    { q: 'Les méandres rendus à la Bièvre en 2017 attirent-ils les chenilles ?', a: 'L’eau n’attire pas les chenilles. Ce qui compte, ce sont les arbres de la berge : un pin bien exposé ou un chêne en bordure. Les berges boisées forment des lisières, que privilégie la processionnaire du pin selon le ministère de l’Agriculture.' },
    { q: 'Mon jardin donne sur le sentier du Dessous-de-Villaine : que surveiller ?', a: 'Vos propres arbres, depuis l’intérieur du jardin : boules blanches au bout des rameaux de vos résineux en décembre, plaques de soie sur le tronc de vos chênes à partir d’avril. Les murs cachent ces nids aux passants ; vous seul pouvez les voir.' },
    { q: 'Qui traite un arbre colonisé autour du bassin des Goachères ?', a: 'Ce bassin, derrière l’hôtel de ville, est un espace public : la commune décide du traitement. Signalez le nid à la mairie, avec une photo et un repère précis, et ne laissez pas les enfants jouer sous l’arbre.' },
    { q: 'Le parc Georges-Brassens est-il exposé au printemps ?', a: 'Comme tout parc planté de chênes ou de résineux. Au printemps, regardez les troncs avant de vous installer, et évitez de pique-niquer sous un arbre tapissé de soie. Wikipédia l’indique : portés par l’air, les poils du chêne franchissent plusieurs dizaines à centaines de mètres.' },
    { q: 'J’habite une résidence de l’Opéra : qui paie si un pin de la pelouse a des nids ?', a: 'Une pelouse de résidence est une partie commune : la facture du traitement revient au syndicat des copropriétaires, ou au bailleur s’il s’agit de logement social. Envoyez-leur un courrier illustré et daté. Après devis par arbre, nous réalisons le **retrait des nids** et transmettons l’attestation.' },
    { q: 'Ma maison est sur les hauteurs vers Palaiseau : un pin isolé est-il à risque ?', a: 'Oui : un pin seul et bien éclairé est la cible type d’une femelle en été. Inspectez-le en décembre, quand les nids d’hiver sont formés. Si vous en voyez un, envoyez une photo avant février, pour décrocher avant la descente.' },
    { q: 'Le sous-sol sableux de Massy favorise-t-il l’enfouissement des chenilles ?', a: 'Les chenilles du pin cherchent une terre chaude et meuble, selon le ministère de l’Agriculture ; une bordure sablée au soleil peut convenir. Évitez de bêcher ou de laisser jouer les enfants là où une procession s’est enterrée : les poils y persistent.' },
    { q: 'Le square du Pileu ou celui de la Bièvre ont un nid : qui prévenir ?', a: 'La mairie, qui gère ces squares publics. Joignez une photo et l’emplacement exact (banc, allée, entrée). En attendant, éloignez enfants et chiens de l’arbre et ne tentez pas de décrocher quoi que ce soit.' },
    { q: 'Pourquoi l’IGN ne compte-t-il aucune forêt de pins à Massy ?', a: 'Parce que sa BD Forêt cartographie des boisements, pas des arbres isolés. Les pins de Massy sont plantés un par un, en jardin ou en résidence, et ce sont justement ces sujets isolés que repèrent les femelles du pin.' },
    { q: 'Faut-il craindre une procession du chêne dans son potager ?', a: 'Peu : cette espèce ne quitte guère son tronc et achève sa métamorphose au nid (ARS d’Auvergne-Rhône-Alpes, Wikipédia). En revanche, ses soies, emportées par l’air, retombent parfois sur une terrasse, un bac à sable ou des salades.' },
    { q: 'J’ai été en contact avec des poils : que faire tout de suite ?', a: 'Déshabillez-vous, lancez une machine au-delà de 60 °C (consigne de l’ARS d’Auvergne-Rhône-Alpes), passez sous la douche sans oublier les cheveux (Santé.fr), puis tamponnez la peau avec un adhésif pour arracher les poils. Mains loin des yeux.' },
    { q: 'Quels numéros composer après une réaction aux chenilles ?', a: 'Si la respiration se bloque ou que le visage gonfle, **112** ou **15** (le **114** pour qui est sourd ou malentendant). Plaques rouges, grattage, œil qui pleure : un médecin, ou bien l’antipoison, **01 40 05 48 48**.' },
    { q: 'Un nid tombé au sol est-il encore dangereux ?', a: 'Oui. Même desséché et déserté, un nid garde des soies actives pendant des années, prévient l’ARS Île-de-France. Ne le ramassez pas : faites-le retirer en tenue de protection.' },
    { q: 'Utilisez-vous un insecticide contre les chenilles ?', a: 'Non. Le Bacillus thuringiensis, pulvérisé contre les jeunes chenilles, existe, mais c’est un produit phytosanitaire que nous ne proposons pas. Notre traitement est mécanique : retrait des nids, écopièges, phéromones, nichoirs.' },
    { q: 'Des nichoirs à mésanges peuvent-ils suffire ?', a: 'Ils épaulent, sans plus. Jusqu’à **500 chenilles** englouties en une journée par une seule mésange, avance la Ville de Paris ; en Belgique, raconte Wikipédia, on a testé un nichoir tous les 30 mètres. Les nids, eux, doivent toujours être décrochés.' },
    { q: 'Un pin colonisé tous les ans doit-il être abattu ?', a: 'Pas forcément. Les forestiers de l’État l’affirment : un pin entièrement dénudé repart. Et abattre ne protège pas du voisin, une femelle volant au besoin sur quelques kilomètres. Mieux vaut un plan sur plusieurs hivers, colliers et leurres compris.' },
    { q: 'Intervenez-vous dans les communes voisines de Massy ?', a: 'Oui. Parmi les communes limitrophes, [Palaiseau](/chenilles-processionnaires/palaiseau) borde Massy au sud-ouest, avec ses quartiers résidentiels et sa zone industrielle. Verrières-le-Buisson au-delà de la Bièvre, Antony au nord-est, Wissous à l’est, Chilly-Mazarin au sud-est, Champlan au sud et Igny à l’ouest complètent le voisinage.' },
    { q: 'Pouvez-vous intervenir en urgence à Massy le week-end ?', a: 'Samedi, dimanche, tard le soir : nos équipes restent mobilisables. Des chenilles en file devant l’entrée d’une crèche ou une colonie surplombant un bac à sable, cela s’appelle une **urgence**. Écrivez-nous (WhatsApp) ou téléphonez au 07 68 07 72 19 : le coût est fixé avant que nous démarrions.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_MASSY,
    IGN_BDFORET,
    ARS_IDF,
    ARS_IDF_DEPLIANT,
    DSF_PIN,
    WIKI_PIN,
    WIKI_CHENE,
    SANTE_FR,
    ARS_ARA,
    PARIS_CHENILLES,
    SENAT_DECRET,
    FRESNES_ARRETE,
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Massy (91300) : 7 points pour s’y retrouver',
      points: [
        '**Calendrier de l’ARS** : pins de janvier à mai, chênes d’avril à juillet.',
        '**Pas de pinède** selon l’IGN : les nids du pin se forment sur des résineux isolés de jardin ou de résidence.',
        '**Lisières massicoises** : Bièvre et parc de Vilgénis, bassins, parc Georges-Brassens, squares.',
        '**Prix** : 89 € TTC au minimum, 149 € TTC à la perche, devis gratuit au-delà ([les tarifs](/tarifs/chenilles-processionnaires)).',
        '**Sans insecticide** : nids décrochés, écopièges, phéromones, nichoirs.',
        '**Arbre public** : la commune ; **arbre privé** : propriétaire, syndic ou bailleur.',
        '**Garantie 1 an**, attestation, intervention rapide 7j/7.',
      ],
    },
    barometre: 'Aucune donnée chiffrée de cette page n’est de notre invention : longueurs, mois, délais des symptômes et numéros d’appel sortent de publications d’organismes publics, listées sous la FAQ. Pour suivre le cycle des deux espèces : [cycle et dangers des chenilles processionnaires](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Notre vidéo de terrain vient de Versailles : on y voit un technicien, sans nacelle, ôter avec sa perche télescopique les nids d’un pin, puis ceux de cèdres. Spécificités du feuillu : [comment s’enlève une toile du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    methodes: {
      titre: 'Échenillage, écopièges, leurres : nos méthodes contre les chenilles processionnaires à Massy',
      intro: 'Le pin d’un pavillon des hauteurs, le chêne d’une résidence près de la Poterne et l’arbre d’un square n’appellent pas le même traitement : espèce, saison et hauteur dictent la méthode.',
      items: [
        { t: 'Le retrait et l’élimination des nids', x: 'Main gantée ou perche dressée, chaque nid part en un seul morceau, puis il est détruit sans que les soies s’envolent. Le pin s’échenille l’hiver, idéalement au sortir d’une nuit froide ; le chêne, quand mai cède la place à juin. Le cycle complet du résineux : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).' },
        { t: 'Les écopièges', x: 'Cerclés autour du tronc à la fin de l’hiver, ils interceptent les chenilles du pin qui descendent. Utiles quand une partie des nids reste hors d’atteinte.' },
        { t: 'Les leurres à phéromones', x: 'Accrochés l’été près des arbres touchés, ils capturent les papillons mâles et réduisent les pontes.' },
        { t: 'Nichoirs et gîtes', x: 'Mésanges et chauves-souris prennent le relais, contre les chenilles âgées et les papillons. Un complément à l’échenillage, pas un remplacement.' },
        { t: 'Ce que nous n’utilisons pas', x: 'Pas de Bacillus thuringiensis, produit phytosanitaire hors de notre offre, et jamais de nid laissé sur l’herbe.' },
      ],
    },
    pourquoi: {
      titre: 'Massy : les atouts de notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Le prix avant le trajet', x: 'Premier prix 89 € TTC, perche à 149 € TTC, devis offert ailleurs.' },
        { t: 'L’espèce identifiée', x: 'Pin ou chêne, sur photo : le calendrier et le geste en découlent.' },
        { t: 'Des nids vraiment détruits', x: 'Décrochés entiers et neutralisés, sans soies semées dans votre jardin.' },
        { t: 'Des techniciens équipés', x: 'Combinaison, gants, masque et lunettes à chaque passage.' },
        { t: 'Une prévention suivie', x: 'Écopièges, phéromones, nichoirs, calendrier pour l’année suivante.' },
        { t: 'Une équipe disponible', x: 'Depuis Saint-Maurice, nous rejoignons Massy chaque jour, week-end compris.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Massy : les réflexes à adopter face aux chenilles',
      faire: [
        'Photographier l’arbre **à distance**, puis le nid.',
        'Garder **enfants et animaux** loin du tronc.',
        'Faire sécher le **linge** à l’intérieur.',
        'Laver **fruits et légumes** du jardin.',
        'Laver au-dessus de 60 °C les **vêtements** exposés.',
      ],
      eviter: [
        '**Balayer ou tondre** sur le passage d’une procession.',
        'Arroser ou **brûler** le nid.',
        'Toucher chenilles, nids ou cocons, **même morts**.',
        'Se frotter **les yeux**.',
        'Laisser le chien **renifler** le pied de l’arbre.',
      ],
      note: 'Tous nos conseils de saison : [chenilles processionnaires, traitement et prévention au fil de l’année](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'Combien coûtera le traitement à Massy ? Trois paramètres le fixent : l’espèce, la quantité de nids, l’altitude. Le nid bas d’un pin de pavillon se décroche à la main ; la colonie logée en tête d’un grand chêne de parc réclame perche ou nacelle. Vos photos suffisent pour chiffrer.',
    garantie: {
      titre: 'Garantie chenilles à Massy : ce que couvre notre année de suivi',
      paras: [
        'Une colonie revenue sur un arbre déjà nettoyé ? Ce n’est pas obligatoirement notre travail qui est en cause : la femelle du pin voyage sur quelques kilomètres, et la Bièvre, les parcs et les jardins alentour multiplient les orées. Nous enquêtons d’abord sur sa provenance.',
        'Douze mois durant, chaque nouveau nid sur un arbre que nous avons traité justifie un retour, pour constat puis intervention, dans le cadre prévu au devis.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, écoles : programmer le traitement des chenilles processionnaires à Massy',
      intro: 'Grands ensembles du plateau nord, résidences du centre, zones d’activités : à Massy, une large part des arbres appartient à des gestionnaires. Nous leur proposons un programme annuel.',
      items: [
        { t: 'Syndics de copropriété', x: 'Inventaire des arbres touchés, devis arbre par arbre, décrochage en parties communes, attestation.' },
        { t: 'Bailleurs sociaux', x: 'Interventions groupées sur les résidences, compte rendu et attestation au gestionnaire.' },
        { t: 'Écoles privées, crèches, centres de loisirs', x: 'Passage avant la saison à risque, hors des heures d’accueil, cours et aires de jeux d’abord.' },
        { t: 'Entreprises et zones d’activités', x: 'Abords de bureaux, parkings plantés : écopièges, phéromones et calendrier annuel.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : protéger ses arbres des chenilles processionnaires à Massy',
      items: [
        { t: 'Un tour des arbres en décembre', x: 'Nids d’hiver formés, feuillus nus : le moment de compter et de photographier.' },
        { t: 'L’écopiège avant février', x: 'Il arrête les chenilles des nids restés trop hauts.' },
        { t: 'Les phéromones en été', x: 'Ils capturent les mâles pendant les vols et limitent les pontes.' },
        { t: 'Des nichoirs à l’automne', x: 'Ils accueillent les mésanges, mangeuses de chenilles âgées, dès le printemps.' },
        { t: 'Un conseil avant de planter', x: 'Un arbre près d’une terrasse ou d’un bac à sable ? Parlons du choix de l’essence.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Massy (91300) : une intervention rapide, 7j/7',
      paras: [
        'Chenilles massées au pied du portail d’une maternelle, toile suspendue à l’aplomb d’un toboggan, chiot qui a mâchonné une file : voilà nos **urgences**. Si quelqu’un étouffe ou enfle, le **15** ou le **112** passe avant tout ; si c’est la bête, son vétérinaire.',
        'Reste l’arbre. Envoyez-en le portrait sur WhatsApp ou décrivez-le au **07 68 07 72 19** : notre **société de lutte contre les chenilles processionnaires** établit le coût, et, devis accepté, un **exterminateur de chenilles processionnaires** rallie Massy, combinaison et perche à bord.',
      ],
    },
    mairieNote: 'Square, rue, cour d’une école communale, parc de la ville : à Massy, ces arbres-là sont communaux, et leur nid se déclare à la **mairie**, qui veille sur place aux règles sanitaires. L’ARS Île-de-France évoque en complément un système de signalement à l’échelon national.',
  },
}
export default fiche
