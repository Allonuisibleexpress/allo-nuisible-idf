// Chenilles processionnaires aux Mureaux : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (78130 : 34 632 habitants, 12,37 km², 2 799 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/les-mureaux.txt (extrait Wikipédia : rive gauche de la Seine face à Meulan-en-Yvelines
// et Hardricourt, nord des Yvelines, trente kilomètres environ au nord-ouest de Versailles, neuf kilomètres à l’est de
// Mantes-la-Jolie ; communes limitrophes Flins-sur-Seine, Bouafle, Ecquevilly, Verneuil-sur-Seine, Chapet, et Mézy-sur-Seine,
// Meulan-en-Yvelines, Vaux-sur-Seine de l’autre côté de la Seine ; basse plaine alluviale en pente légère vers le nord ; Seine
// longée sur cinq kilomètres environ, îlot artificiel de l’ancienne écluse ; ru d’Orgeval (seize kilomètres, enterré dans les
// années 1950-1960, de nouveau visible depuis 2016 dans l’écoquartier Molière) ; île de loisirs du Val-de-Seine et étang du
// Rouillard, ancienne sablière à cheval sur Verneuil-sur-Seine ; zone inondable du PPRI le long de la RD 43 ; plus de 83 % du
// parc bâti entre 1949 et 1989, 29,9 % de maisons, 70,1 % d’appartements, 44 % de propriétaires et 54,7 % de locataires,
// 42 % de HLM en 2014 ; Vigne Blanche et Musiciens ; tour Molière remplacée par le Pôle Molière (2 écoles, 1 crèche, une
// ludothèque, une salle de sport) ; A13 au sud, RD 43, pont Rhin et Danube de 1957 ; gare de la ligne J ; aérodrome à piste en
// herbe ; voie verte Robert Arnaud et véloroute La Seine à vélo ; toponymie « les petits remparts » ; château de Bècheville
// construit entre 1850 et 1860 ; gare inaugurée en 1843 ; épreuves de voile des Jeux olympiques de 1924), OpenStreetMap via
// infos.py (parcs des Marronniers, de l’Oseraie, de Bècheville, du Moulin de Sautour, base de loisirs du Val-de-Seine),
// IGN BD Forêt V2 (0 ha), arrêté préfectoral des Yvelines n° 2026-044 (exemple départemental), photos (clocher de l’église,
// parc Molière, parc de Bècheville, voie verte le long du parc de l’Oseraie, voie verte vers la base de loisirs).
// Écartés : noms d’entreprises (usine automobile de Flins, site aérospatial, gestionnaire du port, société des eaux),
// personnes nommées (propriétaires de Bècheville, écrivains, peintres, aviateurs), Seconde Guerre mondiale, difficultés
// sociales des quartiers, prolongement du RER E (projet), chiffres et distances tirés du texte de notre page dératisation
// (dont 40,7 % de propriétaires et 34 km de Paris), emplacement des parcs des Marronniers et du Moulin de Sautour (non donné),
// bois Saint-Vincent (seulement dans un nom de fichier photo). Aucune commune limitrophe n’a de page chenilles ; page
// département des Yvelines absente : aucun lien département.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('78440', 'Les Mureaux')
const WIKI_MUREAUX = wiki('Les Mureaux', 'Seine, ru d’Orgeval, île de loisirs, logement, quartiers, transports')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Cinq kilomètres de rive le long de la Seine, un ruisseau rendu au grand jour au milieu des immeubles, le parc d’un château, une île de loisirs autour d’un ancien plan d’eau de sablière : aux Mureaux, chaque arbre qui se détache sur le ciel peut recevoir la ponte d’une processionnaire. Nous regardons d’abord si l’hôte est un résineux ou un chêne ; viennent ensuite le décrochage des nids, leur destruction et la pose de colliers, un traitement sans insecticide.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires aux Mureaux (78130) : une ville posée au bord du fleuve',
    paras: [
      'Les Mureaux réunissent **34 632 habitants** sur **12,37 km²**, ce qui donne **2 799 habitants au km²** (Insee). Wikipédia situe la commune dans le nord des Yvelines, sur la **rive gauche de la Seine**, face à Meulan-en-Yvelines et à Hardricourt, à trente kilomètres environ de Versailles et à neuf kilomètres de Mantes-la-Jolie. Le territoire descend en pente douce, depuis l’autoroute A13 au sud jusqu’au fleuve au nord, sur une basse plaine d’alluvions. Le nom lui-même viendrait du latin murus et voudrait dire « les petits remparts ».',
      'Pourquoi ce décor intéresse-t-il un spécialiste des chenilles ? Les forestiers du ministère de l’Agriculture (Département de la santé des forêts) ont constaté que la femelle de la processionnaire du pin vise les arbres dont la silhouette ressort sur un fond clair : bords de chemins, orées, sujets plantés seuls. Berges, pelouses de parc et abords de l’étang du Rouillard offrent ce profil. La **processionnaire du chêne**, elle, ne mange que du chêne et plaque ses colonies sur les troncs. Quant aux pinèdes, l’inventaire forestier de l’IGN n’en signale aucune ici : il faut chercher les nids dans les cours, les jardins privés et les pelouses d’immeubles.',
      'Basée à **Saint-Maurice** (Val-de-Marne), notre **société de lutte contre les chenilles processionnaires** se rend aux Mureaux du lundi au dimanche. Avant tout chiffrage du traitement, on regarde l’arbre : résineux ou feuillu ? Cela fixe la saison, la technique et le prix, à partir de **89 € TTC** pour un nid que l’on décroche facilement ([notre page service](/services/chenilles-processionnaires)). Haies et arbres de jardin abritent parfois d’autres locataires : nous décrochons aussi les [nids de frelons aux Mureaux](/destruction-nid-frelon/les-mureaux) et les [nids de guêpes](/destruction-nid-guepes/les-mureaux).',
    ],
  },
  chiffres: [
    { valeur: '0 ha', texte: 'de pinède recensée ici par l’inventaire forestier de l’IGN (BD Forêt). La chenille du pin vit donc sur des sujets plantés isolément, dans une cour, au bord d’un parking ou au fond d’un jardin.', source: IGN_BDFORET },
    { valeur: '5 km', texte: 'de rive de Seine environ bordent la commune, d’après Wikipédia. Une file d’arbres le long de l’eau forme une lisière continue, du pont Rhin et Danube jusqu’à l’île de loisirs.', source: WIKI_MUREAUX },
    { valeur: '70,1 %', texte: 'des logements muriautins étaient des appartements lors du recensement cité par Wikipédia. Pour les arbres de ces résidences, le traitement se décide chez le bailleur ou le syndic, pas chez le locataire.', source: WIKI_MUREAUX },
    { valeur: 'Des centaines de mètres', texte: 'peuvent séparer un nid de chêne de l’endroit où retombent ses poils, transportés par l’air, selon Wikipédia. Sur une promenade ventée au bord du fleuve, la gêne dépasse largement l’arbre touché.', source: WIKI_CHENE },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires aux Mureaux : du clocher Saint-Pierre-Saint-Paul à l’étang du Rouillard, cinq secteurs observés',
    intro: 'La ville mêle un vieux centre, des quartiers d’immeubles reconstruits autour d’un ruisseau, le domaine d’un château, une longue berge et une île de loisirs. Ces secteurs n’ont ni les mêmes arbres, ni le même gestionnaire : avant de décider d’un traitement, il faut savoir à qui appartient l’arbre et ce qui se trouve dessous.',
    zones: [
      {
        nom: 'Le centre ancien et l’église Saint-Pierre-Saint-Paul',
        texte: 'Le clocher néogothique de l’**église Saint-Pierre-Saint-Paul** ferme la perspective d’une rue du centre ; la ville garde aussi son ancienne mairie de pierre coiffée d’un petit campanile, et l’hôtel de ville donne sur une place pavée. La gare, ouverte en 1843 sur la ligne de Paris à Rouen, est aujourd’hui desservie par la ligne J. Ici, les arbres poussent derrière les murs : cours, jardinets de maisons de ville, arbres de place. Un conifère isolé, bien exposé, qui dépasse d’un toit, voilà l’arbre à regarder chaque hiver.',
        photo: photoVille('les-mureaux', 'eglise-clocher.jpg', 'Le clocher néogothique de l’église Saint-Pierre-Saint-Paul des Mureaux au bout d’une rue du centre', 'Le **clocher de Saint-Pierre-Saint-Paul** au bout d’une rue du centre : derrière ces façades, un résineux de cour peut porter un nid de soie tout l’hiver sans que la rue le voie.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Les_Mureaux_-_%C3%89glise01.jpg'),
      },
      {
        nom: 'La Vigne Blanche, les Musiciens et l’écoquartier Molière',
        texte: 'Les grands ensembles des années 1950 à 1970 ont transformé la ville, rappelle Wikipédia. Labellisé en 2014, l’**écoquartier Molière** a remplacé la tour du même nom, à la Vigne Blanche, par un pôle qui réunit deux écoles, une crèche, une ludothèque et une salle de sport. Enterré pendant des décennies, le **ru d’Orgeval** a retrouvé le grand jour en 2016 au cœur du quartier. Pelouses de résidence, bords de ruisseau, cours d’école : ce sont des lieux de passage d’enfants, où un nid ne peut pas attendre.',
        photo: photoVille('les-mureaux', 'parc-moliere.jpg', 'Le ru d’Orgeval à ciel ouvert dans le parc Molière des Mureaux, bordé de salicaires et de plantes aquatiques', 'Le **ru d’Orgeval** dans le parc Molière : sur ces rives où se promènent les familles, on lève les yeux vers les arbres voisins dès les premiers beaux jours.', 'Mureaux', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Les_Mureaux_-_Parc_Moli%C3%A8re.jpg'),
      },
      {
        nom: 'Bècheville : un château, une grille et une grande pelouse',
        texte: 'Le **château de Bècheville**, dans sa forme actuelle, a été bâti entre 1850 et 1860, d’après Wikipédia. Son parc, recensé sur OpenStreetMap, se présente comme une vaste pelouse encadrée de grands arbres, derrière une grille de fonte. Une prairie bordée d’une rangée d’arbres, c’est exactement le contraste ciel clair, silhouette sombre qui guide le papillon du pin en été. Pour les feuillus, un regard sur l’écorce au printemps suffit à repérer les plaques soyeuses du chêne.',
        photo: photoVille('les-mureaux', 'parc-becheville.jpg', 'La vaste pelouse du parc de Bècheville bordée de grands arbres, vue derrière une grille en fonte', 'La **pelouse du parc de Bècheville**, cernée de grands arbres : une lisière franche entre herbe et feuillage, que les papillons repèrent de loin.', 'PHILDIC', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Becheville_-_3_%28Les_Mureaux%29.JPG'),
      },
      {
        nom: 'Les berges, la voie verte et le parc de l’Oseraie',
        texte: 'La **voie verte Robert Arnaud**, empruntée par la véloroute La Seine à vélo, suit le fleuve et longe le mur du **parc de l’Oseraie**, avec sa maison de brique et de meulière. Sur le fleuve, l’ancienne écluse occupe un îlot artificiel, seul morceau de Seine rattaché aux Mureaux ; les autres îles appartiennent aux communes d’en face. Les quartiers riverains, le long de la RD 43, sont en zone inondable. L’été, promeneurs et cyclistes y croisent surtout un risque aérien : les poils de chêne que le vent arrache aux nids.',
        photo: photoVille('les-mureaux', 'voie-verte-oseraie.jpg', 'Le chemin de bord de Seine qui longe le mur du parc de l’Oseraie, avec la maison du parc derrière les arbres', 'La **voie verte au pied du parc de l’Oseraie** : le long de ce chemin, une colonie installée sur un tronc peut semer ses poils jusque sur la piste cyclable.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Voie_verte_Robert_Arnaud_en_aval_du_pont_et_Maison_du_parc_de_l%27Oseraie.jpg'),
      },
      {
        nom: 'L’île de loisirs du Val-de-Seine et l’étang du Rouillard',
        texte: 'À la limite de Verneuil-sur-Seine, l’**île de loisirs du Val-de-Seine** entoure l’**étang du Rouillard**, né d’une ancienne exploitation de sablière et partagé entre les deux communes. La ville a reçu en 1924 des épreuves de voile des Jeux olympiques ; sur la voie verte qui conduit à l’île, des voiliers bâchés attendent aujourd’hui derrière une clôture de bois. Pique-niques, chiens, enfants pieds nus : une procession de fin d’hiver s’y signale sans délai au gestionnaire.',
        photo: photoVille('les-mureaux', 'cloture-berge.jpg', 'Clôture en bois le long d’un trottoir, devant une pelouse et des voiliers bâchés, aux Mureaux', 'Une **pelouse près des voiliers**, sur la voie verte qui mène à l’île de loisirs : en mars, une file de chenilles peut traverser l’herbe où l’on s’assoit.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_verte_Robert_Arnaud_vers_la_base_de_loisirs.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre photos pour distinguer les deux chenilles processionnaires des Mureaux',
    intro: 'Pour savoir quel traitement appliquer, le bon réflexe consiste à regarder l’arbre avant l’insecte : un résineux à aiguilles oriente vers la processionnaire du pin, un feuillu vers celle du chêne. La forme du nid et la teinte des chenilles confirment ensuite. Un doute ? Comparez avec notre page [identifier un nuisible](/identifier-nuisible), puis envoyez-nous une photo.',
    items: [
      {
        nom: 'Le cortège du pin en quête de terre légère',
        texte: 'Brune avec des marques rougeâtres, très poilue, elle atteint **40 mm** au maximum selon l’ARS Île-de-France. Son développement achevé, la colonie quitte le pin tête contre queue et rejoint un sol meuble et chaud, où elle s’enfouit de quelques centimètres, au printemps (mars-avril, d’après le ministère de l’Agriculture). Laissez passer la file : la toucher, la balayer ou la tondre libère des poils.',
        photo: { ...PH_PROCESSION, legende: 'Un **cortège de chenilles du pin** : aux Mureaux, il peut surgir à la sortie de l’hiver sur une allée de jardin, une pelouse de résidence ou le bord d’une piste cyclable.' },
      },
      {
        nom: 'La bourse de soie qui passe l’hiver au soleil',
        texte: 'Le nid du pin se tisse à l’extrémité des rameaux bien éclairés (ARS), dès les premiers froids de novembre (Wikipédia). Orienté vers le soleil, il chauffe la colonie comme un capteur, image retenue par le ministère de l’Agriculture. L’ARS cite le pin noir, le sylvestre, le maritime et parfois le cèdre parmi ses arbres. Même abandonnée au printemps, la bourse garde des soies irritantes pendant plusieurs années.',
        photo: { ...PH_NID_PIN, legende: 'Une **bourse de soie hivernale** au bout d’une branche : dans un jardin muriautin, on la distingue sans peine quand les feuillus voisins ont perdu leurs feuilles.' },
      },
      {
        nom: 'La colonie du chêne serrée contre l’écorce',
        texte: 'Jaunâtre, rayée de sombre sur le dos, elle peut mesurer **50 mm**, indique l’ARS. Cette chenille ne consomme que les feuilles du chêne. Ses colonies, qui comptent des centaines d’individus selon Wikipédia, s’abritent sous des toiles plaquées contre le tronc ou les branches maîtresses, et c’est dans ce nid qu’elle se transforme en juin. Notre article [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene) suit son année.',
        photo: { ...PH_CHENE_NID, legende: 'Une **colonie de chenilles du chêne** sur sa toile : d’avril à juillet, un feuillu de parc ou de résidence aux Mureaux se contrôle tronc compris.' },
      },
      {
        nom: 'La file du chêne qui monte le long du fût',
        texte: 'Les files du chêne parcourent l’écorce ; elles ne gagnent pas le sol pour s’enterrer, précise l’ARS Auvergne-Rhône-Alpes. Le danger tient aux soies, minuscules, groupées en touffes : elles se détachent des nids et des chenilles, puis voyagent avec l’air. Une colonie haut perchée sur un arbre de berge peut ainsi gêner des promeneurs qui ne l’ont jamais vue.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **file du chêne grimpant le long d’un fût** : près de la Seine, ses soies s’envolent vers les bancs et la voie verte.' },
      },
    ],
  },
  local: {
    titre: 'Les chenilles processionnaires d’une saison à l’autre aux Mureaux : berges, écoles, chiens et promeneurs',
    paras: [
      'L’ARS Île-de-France découpe l’année en deux alertes : les résineux de **janvier à mai**, les chênes d’**avril à juillet**. Les papillons du pin volent, eux, de **fin juin à la mi-août** (ministère de l’Agriculture) et pondent par paquets de 150 à 220 œufs (Wikipédia). Notre traitement suit ce fil : nids du pin décrochés l’hiver, colliers avant les descentes, toiles du chêne enlevées au printemps et en été, phéromones pendant les vols.',
      'Au Pôle Molière, deux écoles, une crèche et une ludothèque reçoivent des enfants chaque jour. Le ministère de la Santé, répondant à un sénateur, donne justement la cour d’école en exemple d’endroit où la destruction des nids peut être imposée. École publique : la commune agit. Crèche privée ou accueil associatif : son gestionnaire appelle une entreprise spécialisée. Aux petits, on répète qu’on ne ramasse jamais une chenille, même immobile.',
      'Sur le chemin de halage comme sur l’île de loisirs, les chiens courent. Qu’un museau touche une procession, et la langue peut se nécroser, avertit l’ARS. Laisse obligatoire près des arbres colonisés, conseille la préfecture des Yvelines, qui cite parmi les signes d’alerte la bave, l’enflure et le souffle court. Gants, pas de frottement, vétérinaire. En renfort, les centres antipoison vétérinaires (**04 78 87 10 40** ou **02 40 68 77 40**) décrochent de 8 h 30 à minuit, week-end compris.',
      'Il y a des années creuses et des années pleines : chez le pin, une à trois saisons chargées, puis cinq à huit plus calmes (ministère de l’Agriculture) ; chez le chêne, jusqu’à quatre ou cinq années d’affilée (Wikipédia). Fin mai 2026, un arrêté préfectoral a fermé aux promeneurs, jusqu’au 1er juin, une portion du massif de Rambouillet envahie de chenilles du chêne. Rien de tel aux Mureaux, mais l’exemple montre que l’État peut aller jusque-là.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires aux Mureaux (78130) : du cliché envoyé au suivi de l’hiver suivant',
    etapes: [
      { t: 'Le cliché, puis le chiffrage', x: 'Restez à distance, photographiez l’arbre en pied puis le nid au zoom, et adressez les images par WhatsApp. On y lit l’espèce, le compte des nids, la hauteur, l’accès. Vous connaissez la somme avant notre départ : à partir de **89 € TTC** si le nid s’attrape sans peine, **149 € TTC** si la perche télescopique entre en jeu, devis gratuit pour une nacelle, un alignement ou une copropriété.' },
      { t: 'Décrocher et détruire', x: 'Protégé de la tête aux pieds (combinaison, gants, masque, lunettes), le technicien tranche chaque nid, puis le détruit de façon sécurisée, pour qu’aucun poil ne s’envole. Résineux : l’hiver, colonie encore abritée. Chêne : à la belle saison.' },
      { t: 'Colliers et leurres', x: 'Pour un nid trop haut, un **écopiège** cerclé autour du fût avant la descente bloque les colonnes. Au cœur de l’été, des **pièges à phéromones** attirent les mâles et réduisent les pontes.' },
      { t: 'Le suivi', x: 'Vous gardez un calendrier pour l’hiver d’après et nos recommandations (**nichoirs à mésanges**, essences à planter) : le traitement se prolonge en prévention. Il est garanti **douze mois**, attestation à l’appui pour le syndic ou le bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires aux Mureaux (78130) : cinq scènes entre la Seine et l’A13',
    cas: [
      { t: 'Deux nids blancs dans le pin d’une cour du centre', x: 'Décembre : on les voit de la cuisine, et la colonie y dort encore, d’où l’intérêt d’agir vite. Perche télescopique, destruction des deux nids, puis collier autour du tronc avant février pour la branche hors d’atteinte. Tarif : **149 € TTC** pour un nid perché, devis détaillé dès le deuxième.' },
      { t: 'Une procession sur la voie verte, un dimanche de mars', x: 'La file traverse le chemin vers une bande d’herbe. Tenez le chien court, n’y touchez pas, photographiez-la et prévenez la mairie : si l’arbre d’origine est communal, son traitement revient à la commune. Si la file sort d’un jardin riverain, son propriétaire nous envoie la photo de l’arbre.' },
      { t: 'Une toile soyeuse sur un chêne d’une résidence de la Vigne Blanche', x: 'Fin mai, au-dessus d’une aire de jeux, l’écorce se couvre de plaques claires. Le locataire alerte le bailleur par écrit ; à ce dernier de commander l’**élimination des nids**, notre attestation suivra. Un chêne très haut demande une nacelle, chiffrée à part.' },
      { t: 'Un chien qui bave après une balade à l’île de loisirs', x: 'Priorité au vétérinaire, c’est une **urgence** : gants, aucun frottement, consultation immédiate. Les chenilles vues sur l’île se signalent ensuite à son gestionnaire et à la mairie ; si elles venaient de votre jardin, nous nous occupons de l’arbre.' },
      { t: 'Un vieux nid sec oublié dans un conifère de pavillon', x: 'Accroché depuis l’an passé, il paraît mort. Pour la peau, il reste actif : selon l’ARS, ses poils restent irritants plusieurs années après le départ des chenilles. Notre exterminateur le décroche équipé comme pour un nid occupé, puis inspecte l’arbre entier.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires aux Mureaux : préfet, commune, bailleur ou propriétaire, à qui revient la lutte ?',
    paras: [
      'Le décret n° 2022-686 (25 avril 2022) a fait entrer les deux processionnaires dans l’article D. 1338-1 du code de la santé publique, parmi les espèces nuisibles à la santé humaine. Ensuite, chaque **préfet** concerné prend un arrêté de lutte (R. 1338-4), et le **maire** veille à son respect dans sa commune (R. 1338-8), au besoin avec des référents. Le but, selon l’ARS : réduire le risque sanitaire, non supprimer une espèce indigène.',
      'Aux Mureaux, rues, cours des écoles publiques et parcs municipaux sont du ressort des agents communaux. Un arbre privé appelle, selon l’ARS, une entreprise spécialisée ou un professionnel qualifié. Wikipédia compte 44 % de propriétaires pour 54,7 % de locataires, et 42 % de logements HLM en 2014 : une part importante des logements, et avec eux leurs espaces plantés, dépend d’un bailleur ou d’une copropriété.',
      'Côté portefeuille, les pelouses d’une résidence sociale sont à la charge du **bailleur**, les espaces communs d’une copropriété à celle du **syndic**, l’arbre d’un pavillon à celle de son propriétaire, qui commande lui-même le traitement. Le locataire, lui, prévient par écrit. Une règle propre aux Mureaux ? Nous n’en connaissons pas : la mairie sait si un arrêté municipal existe.',
    ],
  },
  faq: [
    { q: 'Aux Mureaux, quel budget pour décrocher un nid de processionnaires ?', a: 'Prévoyez **89 € TTC** au minimum si le nid se décroche du sol, **149 € TTC** pour un nid perché qui réclame la perche. Plusieurs arbres, une nacelle, une résidence : devis gratuit sur photos ([tous les tarifs chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'Mon jardin longe la voie verte Robert Arnaud : est-il plus exposé ?', a: 'Probablement, car un jardin de berge dessine une bordure nette, celle que les papillons du pin recherchent pour pondre. Inspection des résineux en décembre, des chênes dès avril. Côté voie verte, les arbres sont publics : en cas de nid, prévenez la mairie.' },
    { q: 'Un nid dans le parc de l’Oseraie ou à Bècheville : vers qui se tourner ?', a: 'Si l’arbre se trouve dans un parc public, la mairie est l’interlocuteur : photo, emplacement, date. Ne pique-niquez pas dessous en attendant, et méfiez-vous d’un chêne au printemps, quand ses toiles libèrent des soies.' },
    { q: 'Des chenilles au bord de l’étang du Rouillard : qui alerter ?', a: 'Le gestionnaire de l’île de loisirs du Val-de-Seine et la mairie. L’étang se partage avec Verneuil-sur-Seine : indiquez la rive et l’arbre. Gardez enfants et chiens à l’écart de la file.' },
    { q: 'Locataire à la Vigne Blanche, je vois des toiles sur un chêne de la résidence : que faire ?', a: 'Un courrier au bailleur, avec photo et date : les arbres collectifs sont à sa charge, le **retrait des nids** aussi. Sans réponse, informez la mairie, garante des règles sanitaires dans la commune.' },
    { q: 'Le ru d’Orgeval et le parc Molière attirent-ils les chenilles ?', a: 'Le ruisseau n’y est pour rien ; ce sont les arbres de ses rives qui comptent. Un chêne isolé en bord d’eau ou un pin planté près d’un banc peut accueillir une colonie. Tout nid repéré dans le parc Molière se signale en mairie.' },
    { q: 'Les quartiers inondables le long de la RD 43 changent-ils quelque chose ?', a: 'Pas pour le nid, qui reste dans l’arbre, crue ou pas. Au printemps, les chenilles du pin descendent chercher une terre tiède et légère où s’enterrer ; dans un jardin riverain, la plate-bande où une file a disparu garde ensuite des poils : évitez de la bêcher pendant un bon moment.' },
    { q: 'Un pin pousse près d’une école du Pôle Molière : qui doit agir ?', a: 'S’il s’agit d’une école publique, la commune. L’État cite d’ailleurs la cour d’école comme un cas où la destruction peut être exigée. Prévenez la direction, puis la mairie, photo jointe.' },
    { q: 'Je fais du vélo sur la véloroute La Seine à vélo : quelles précautions prendre ?', a: 'De janvier à juillet, roulez bras couverts si possible, évitez les haltes sous un arbre tapissé de soie et n’appuyez pas votre vélo contre un tronc colonisé. En rentrant, une douche et des vêtements lavés limitent la gêne si des poils vous ont atteint.' },
    { q: 'Meulan est juste en face : les processionnaires traversent-elles la Seine ?', a: 'Les papillons, sans difficulté. Un trajet de quelques kilomètres n’arrête pas une femelle du pin en quête d’arbre, selon le ministère de l’Agriculture, et Wikipédia évoque une dispersion pouvant atteindre 5 ou 6 km en terrain dégagé. Le fleuve ne met donc pas un jardin à l’abri des pontes venues de la rive droite.' },
    { q: 'Sans pinède aux Mureaux, d’où viennent les nids de mon pin ?', a: 'L’IGN n’inscrit aucune pinède sur la commune, mais la chenille du pin se passe très bien de forêt : l’ARS cite pins noirs, sylvestres, maritimes, parfois cèdres, et le ministère de l’Agriculture observe que les sujets isolés et les lisières concentrent les colonies.' },
    { q: 'Une procession est arrivée sur ma terrasse : je peux la jeter à la pelle ?', a: 'Surtout pas. Balai, tondeuse, pelle : selon l’ARS Auvergne-Rhône-Alpes, tout ce qui bouscule la file disperse ses poils. Laissez-la filer, photographiez-la à distance, et vos vêtements iront en machine à plus de 60 °C.' },
    { q: 'Un écopiège seul suffit-il ?', a: 'Non : il intercepte les colonnes qui descendent, alors que les nids encore accrochés dans les branches continuent de libérer des poils. Sur un pin aux nids accessibles, échenillage d’hiver et collier de fin d’hiver vont ensemble.' },
    { q: 'Pourquoi pas de traitement par pulvérisation ?', a: 'Contre les très jeunes chenilles, on emploie parfois le Bacillus thuringiensis, avant les processions ; ce produit phytosanitaire ne fait pas partie de nos prestations. Nous travaillons de façon mécanique : nids décrochés, colliers, leurres à phéromones et mésanges.' },
    { q: 'Les mésanges valent-elles la peine d’un nichoir aux Mureaux ?', a: 'En appoint, oui : jusqu’à **500 chenilles** dévorées chaque jour par un seul oiseau, d’après la Ville de Paris. En Belgique, rapporte Wikipédia, on a testé un nichoir tous les 30 mètres. Ces auxiliaires n’évitent pas le décrochage des nids.' },
    { q: 'Mon potager est sous un chêne colonisé : mes salades sont-elles concernées ?', a: 'Par précaution, oui. L’ARS Île-de-France recommande, à côté d’un arbre infesté, de rincer tout ce que l’on cueille et de renoncer à étendre son linge dehors. Ces soies, trop fines pour être vues, gardent longtemps leur pouvoir irritant.' },
    { q: 'Faut-il couper un pin envahi pour être tranquille ?', a: 'Rarement utile. Un pin dépouillé de toutes ses aiguilles survit, d’après le ministère de l’Agriculture ; et la colonie suivante peut arriver d’ailleurs, portée par une femelle venue de loin. Un contrôle chaque hiver protège mieux qu’une tronçonneuse.' },
    { q: 'Une journée dédiée aux processionnaires existe-t-elle ?', a: 'Oui, le 18 mai (Wikipédia) : une date commode pour inspecter les chênes de son jardin.' },
    { q: 'Intervenez-vous dans les communes autour des Mureaux ?', a: 'Oui. Les communes limitrophes sont Flins-sur-Seine, Bouafle, Ecquevilly, Verneuil-sur-Seine et Chapet, puis, rive droite, Meulan-en-Yvelines, Mézy-sur-Seine et Vaux-sur-Seine : nous nous y déplaçons sur demande. Plus loin dans la vallée, nous avons aussi une page pour [Mantes-la-Jolie](/chenilles-processionnaires/mantes-la-jolie), à neuf kilomètres selon Wikipédia, et pour [Poissy](/chenilles-processionnaires/poissy), reliée aux Mureaux par le réseau de bus.' },
    { q: 'Un dimanche soir, aux Mureaux, venez-vous en urgence ?', a: 'Oui : notre planning couvre toute la semaine, soirées comprises. Colonie au-dessus d’une aire de jeux, file devant un portail d’école : c’est une **urgence**. Le 07 68 07 72 19 répond, WhatsApp aussi, et le tarif est fixé avant le trajet.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_MUREAUX,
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
    PREF78_RAMBOUILLET,
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires aux Mureaux (78130) : sept repères pour agir',
      points: [
        '**Deux chenilles urticantes** : pour l’ARS, l’alerte court de janvier à mai sous les résineux et d’avril à juillet sous les chênes.',
        '**Pas de pinède** dans les relevés de l’IGN : les nids se cherchent sur les arbres isolés des cours, jardins et résidences.',
        '**Secteurs à l’œil** : voie verte, parc de l’Oseraie, Bècheville, ru d’Orgeval, île de loisirs du Val-de-Seine.',
        '**Tarifs** : **89 € TTC** minimum, **149 € TTC** pour un nid perché, devis pour le reste ([prix détaillés](/tarifs/chenilles-processionnaires)).',
        '**Traitement mécanique** : échenillage, écopièges posés avant la descente, phéromones en été, nichoirs.',
        '**Qui paie ?** La commune pour ses arbres, chaque propriétaire privé (ou son syndic, son bailleur) pour les siens.',
        '**Douze mois de garantie**, attestation sur demande, passage rapide 7j/7 au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Rien ici n’est approximatif : tailles, périodes, durée de nuisance des poils et numéros d’urgence viennent des sources officielles listées plus bas (agences de santé, ministère, IGN, Wikipédia). Pour comprendre le cycle complet, voyez [chenilles processionnaires : cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'À Versailles, dans les Yvelines, nous avons filmé un chantier : un pin puis plusieurs cèdres débarrassés de leurs nids, perche télescopique en main, sans monter en nacelle. Les gestes de saison sont décrits dans [chenilles processionnaires : traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    methodes: {
      titre: 'Retrait des nids, écopièges, phéromones : comment nous luttons contre les chenilles processionnaires aux Mureaux',
      intro: 'Résineux de cour, feuillu qui domine une aire de jeux, arbre de berge exposé au vent : à chacun son traitement, selon l’espèce, la saison et la hauteur.',
      items: [
        { t: 'L’échenillage', x: 'Chaque nid est sectionné, à la main ou à la perche, puis détruit sans libérer ses poils. Le pin se traite l’hiver, idéalement après une nuit fraîche, colonie regroupée ; le chêne vers la fin du printemps ([décrocher un nid de chêne](/blog/nid-processionnaire-du-chene-retrait-manuel)).' },
        { t: 'Le collier d’interception', x: 'Fixé sur le fût à la fin de l’hiver, il arrête les colonnes en route vers le sol. Utile quand une partie des nids d’un pin échappe à la perche.' },
        { t: 'Les leurres à phéromones', x: 'Suspendus en été près des arbres touchés, ils capturent des papillons mâles et freinent la reproduction.' },
        { t: 'Mésanges et chauves-souris', x: 'Les nichoirs accueillent des oiseaux friands de grosses chenilles, les gîtes des chauves-souris qui chassent les papillons. Ils accompagnent l’échenillage sans le remplacer.' },
        { t: 'Hors de notre offre', x: 'Le Bacillus thuringiensis, produit phytosanitaire, n’entre pas dans nos interventions. Et aucun nid décroché ne reste au sol.' },
      ],
    },
    pourquoi: {
      titre: 'Six arguments muriautins en faveur de notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Le prix avant le déplacement', x: '89 € TTC minimum, 149 € TTC en hauteur, et sinon un devis gratuit établi d’après vos images.' },
        { t: 'L’espèce identifiée d’emblée', x: 'Résineux ou chêne : la réponse fixe la période et la technique, et vous l’avez avant notre arrivée.' },
        { t: 'Rien ne reste dans votre jardin', x: 'Chaque nid décroché est détruit de manière sécurisée, sans dispersion de soies.' },
        { t: 'Une protection complète', x: 'Aucun technicien ne monte à l’arbre sans sa tenue intégrale, masque et lunettes compris.' },
        { t: 'Un suivi au long cours', x: 'Le calendrier remis après le chantier vise déjà l’hiver prochain.' },
        { t: 'Une équipe disponible', x: 'Partis de Saint-Maurice, nous venons aux Mureaux tous les jours, y compris le week-end.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée aux Mureaux : quoi faire, quoi éviter',
      faire: [
        'Photographier **de loin**, l’arbre en entier dans le cadre.',
        'Écarter **petits et animaux** du pied de l’arbre.',
        'Rentrer aussitôt le **linge** qui sèche à côté.',
        'Rincer soigneusement **ce que l’on cueille** au potager.',
        'Mettre en machine, au-dessus de 60 °C, tout **vêtement** passé sous l’arbre.',
      ],
      eviter: [
        '**Pousser la file** au balai ou la ramasser à l’aspirateur.',
        'Asperger le nid au **jet** ou le cogner avec un manche.',
        'Manipuler chenilles, nids ou cocons, **vivants ou morts**.',
        'Se toucher **les yeux** au retour du jardin.',
        'Laisser le chien **fouiller** au pied de l’arbre.',
      ],
      note: 'L’espèce des résineux a sa fiche : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    },
    tarifsIntro: 'Aux Mureaux, l’espèce, le compte des nids et surtout leur hauteur font varier le traitement : un nid à hauteur d’épaule dans un jardinet ne réclame pas le matériel d’une colonie perchée au sommet d’un grand arbre de berge. Le chiffre arrive sur photo.',
    garantie: {
      titre: 'Un nid revient aux Mureaux ? Ce que prévoit notre garantie chenilles',
      paras: [
        'Un nid de retour n’est pas forcément l’échec du traitement : une femelle du pin parcourt au besoin quelques kilomètres, et la vallée aligne des arbres tout le long du fleuve. Notre premier réflexe consiste donc à localiser l’origine de la nouvelle colonie.',
        'Pendant **un an**, si des nids réapparaissent sur les arbres traités, nous repassons, constatons et intervenons, selon les conditions inscrites au devis.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics, écoles : un plan annuel contre les chenilles processionnaires aux Mureaux',
      intro: 'D’après Wikipédia, plus de 83 % des logements datent de 1949 à 1989, en raison notamment des constructions de logements sociaux : résidences et espaces verts collectifs dessinent une part du paysage. Leurs gestionnaires peuvent compter sur un programme étalé sur douze mois.',
      items: [
        { t: 'Bailleurs sociaux', x: 'Relevé des arbres atteints par résidence, passages groupés, attestation envoyée au bailleur.' },
        { t: 'Syndics', x: 'Chiffrage arbre par arbre, décrochage des nids dans les espaces communs, compte rendu utile en assemblée générale.' },
        { t: 'Crèches, écoles privées, accueils de loisirs', x: 'Passage calé en amont de la saison à risque, portes fermées, cours et jeux en tête de liste.' },
        { t: 'Entreprises', x: 'Parkings plantés, abords de locaux : un traitement programmé saison après saison.' },
      ],
    },
    prevention: {
      titre: 'Chenilles processionnaires aux Mureaux : garder ses arbres sous contrôle d’une année sur l’autre',
      items: [
        { t: 'Le contrôle de décembre', x: 'Arbres dénudés, poches de soie bien visibles : c’est le mois pour les compter et nous écrire.' },
        { t: 'Le collier de fin d’hiver', x: 'Fixé avant les descentes, il retient ce qui a échappé à la perche.' },
        { t: 'Les leurres de l’été', x: 'Moins de mâles libres, moins d’œufs pondus en juillet et en août.' },
        { t: 'Les nichoirs d’automne', x: 'Installés avant le printemps, ils offrent un abri aux mésanges, mangeuses de chenilles âgées.' },
        { t: 'Un avis avant de planter', x: 'Vous voulez planter un arbre au bord d’une terrasse ? Demandez-nous conseil sur l’essence et l’emplacement.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires aux Mureaux (78130) : une intervention rapide, sept jours sur sept',
      paras: [
        'Une file qui longe la grille d’une école, une colonie qui surplombe un toboggan, un chien qui a flairé une procession : voilà des **urgences**. Pour une personne qui étouffe ou fait une forte allergie, **15** ou **112** (et **114** pour qui est sourd ou malentendant) ; pour une plaque rouge ou un œil qui pique, médecin ou antipoison (**01 40 05 48 48**).',
        'Pour l’arbre, le **07 68 07 72 19** ou WhatsApp. Notre **exterminateur de chenilles processionnaires** charge sa perche et sa combinaison à Saint-Maurice ; auparavant, notre **société de lutte contre les chenilles processionnaires** vous a communiqué le prix du traitement.',
      ],
    },
    mairieNote: 'Arbre de rue, de cour d’école publique ou de parc municipal : aux Mureaux, c’est à la **mairie** qu’on signale le nid, chargée de faire respecter la réglementation sanitaire localement. Sur l’île de loisirs, avertissez en plus le gestionnaire du site. Par ailleurs, il existe un dispositif national de signalement, rappelle l’ARS Île-de-France.',
  },
}
export default fiche
