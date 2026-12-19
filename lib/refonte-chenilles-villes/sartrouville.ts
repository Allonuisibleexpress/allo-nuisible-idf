// Chenilles processionnaires à Sartrouville : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (78500 : 52 763 habitants, 8,47 km², 6 229 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/sartrouville.txt (extrait Wikipédia : nord-est des Yvelines, limite du Val-d’Oise ; rive
// droite de la Seine longée sur trois kilomètres, nord de la boucle de Montesson ; communes limitrophes Cormeilles-en-Parisis,
// Argenteuil, Bezons, Houilles, Carrières-sur-Seine, Montesson, et Maisons-Laffitte de l’autre côté de la Seine, reliée par le
// pont ; levée consolidée depuis 2007, arbres arrachés, palplanches, merlon surélevé ; zones du PPRI, zone verte non construite
// au nord-ouest ; espace urbain sur plus de 92 % du territoire, cultures de la plaine de Montesson au sud, bois au nord, espaces
// verts surtout au nord, parc Youri-Gagarine ; RER A et ligne L ; ensemble pavillonnaire des Dix-Arpents, de la Plaine, de la
// Vaudoire, du Vieux-Pays, de la Croix Blanche, des Richebourgs et de l’Union ; centre historique autour de l’église
// Saint-Martin, déplacé vers la place des Fusillés devant la gare ; Plateau (Indes, Marinière, Champs-Thiboux, Quatre-Chemins,
// Trembleaux), pavillons et immeubles, rénovation urbaine avec espaces verts et jeux à la place de trois tours ; château de la
// Vaudoire devenu mairie ; vigne cultivée jusqu’au début du XXe siècle), OpenStreetMap via infos.py (parc Youri-Gagarine, parc du
// Dispensaire, square Dijou, parc du 18-Juin-1940, parc Guériot), IGN BD Forêt V2 (0 ha), arrêté préfectoral des Yvelines
// n° 2026-044 (forêt de Rambouillet, exemple départemental), photos (quai de Seine, église Saint-Martin et ses cyprès, haie de
// pavillons, voie verte, contre-allée de l’avenue Roger-Salengro).
// Écartés : « deuxième commune des Yvelines », « plus important ensemble pavillonnaire des Yvelines », classement des villes où il
// fait bon vivre (palmarès), part de propriétaires et nombre de logements (texte de notre page dératisation, absents de
// l’extrait), surfaces sans unité de l’extrait (espaces verts, bois, parc), population de la Cité des Indes en 1970, faits de la
// Seconde Guerre mondiale et personnes nommées, projets de tramway. Communes limitrophes avec page chenilles : Houilles,
// Maisons-Laffitte. Page département des Yvelines absente : aucun lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'
const GEO = geo('78586', 'Sartrouville')
const WIKI_SARTROUVILLE = wiki('Sartrouville', 'Seine, levée, occupation du sol, quartiers pavillonnaires, Plateau, vigne')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Trois kilomètres de quais plantés le long de la Seine, des cyprès autour de l’église Saint-Martin, des haies et des jardins à perte de vue dans les quartiers pavillonnaires, des parcs et des bois au nord : à Sartrouville, la chenille processionnaire a l’embarras du choix. Votre photo nous dit s’il s’agit du pin ou du chêne ; nous détruisons ensuite les nids sans semer leurs poils, et cerclons les troncs sans le moindre insecticide.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Sartrouville (78500) : une ville de jardins au bord de la Seine',
    paras: [
      'Sartrouville réunit **52 763 habitants** sur **8,47 km²**, soit **6 229 habitants au km²** (Insee). D’après Wikipédia, la commune occupe le nord-est des Yvelines, à la limite du Val-d’Oise, sur la **rive droite de la Seine**, dans la partie nord de la boucle de Montesson. Plus de 92 % de son territoire est urbanisé, et l’habitat individuel y domine : les quartiers des Dix-Arpents, de la Plaine, de la Vaudoire, du Vieux-Pays, de la Croix Blanche, des Richebourgs et de l’Union forment un **vaste tissu pavillonnaire** qui se prolonge vers Montesson, Houilles et Maisons-Laffitte.',
      'Un tel décor fait le bonheur de la processionnaire du pin. Les forestiers du ministère de l’Agriculture ont noté son goût pour les arbres dont le profil se découpe sur la clarté du ciel ; dans un lotissement, le conifère planté seul au milieu d’une pelouse remplit parfaitement la condition. Viennent ensuite les arbres alignés du quai, les cyprès du vieux bourg, les feuillus des parcs du nord. La **processionnaire du chêne**, elle, ne quitte jamais son arbre nourricier : bois, parcs et grandes propriétés sont son domaine.',
      'Depuis **Saint-Maurice**, dans le Val-de-Marne, notre **société de lutte contre les chenilles processionnaires** traverse l’ouest francilien jusqu’à vos jardins. Tout commence par votre cliché : à partir de l’espèce, de la hauteur et du nombre de colonies, nous fixons la date et le prix du traitement, **89 € TTC** pour un premier nid accessible ([découvrir le service](/services/chenilles-processionnaires)). Si votre haie ou votre cerisier héberge autre chose, voyez nos pages [nid de guêpes à Sartrouville](/destruction-nid-guepes/sartrouville) et [nid de frelons à Sartrouville](/destruction-nid-frelon/sartrouville).',
    ],
  },
  chiffres: [
    { valeur: '3 km', texte: 'de rive de Seine bordent Sartrouville, d’après Wikipédia. Sur les quais plantés, un nid de chêne lâche ses poils au-dessus des cyclistes et des promeneurs.', source: WIKI_SARTROUVILLE },
    { valeur: 'Plus de 92 %', texte: 'du territoire communal est urbanisé (Wikipédia), en grande partie en maisons individuelles. Les nids s’installent donc d’abord dans des arbres de jardin, de rue ou de résidence.', source: WIKI_SARTROUVILLE },
    { valeur: '0 ha', texte: 'de pinède recensée à Sartrouville par l’inventaire forestier de l’IGN. Le pin, le cyprès ou le cèdre planté isolément reste la seule cible possible pour les pontes.', source: IGN_BDFORET },
    { valeur: '29 mai 2026', texte: 'jour où le préfet des Yvelines a interdit au public un secteur de la forêt de Rambouillet, jusqu’au 1er juin, à cause d’une pullulation hors norme de chenilles du chêne. Un précédent départemental qui montre ce que permet la loi.', source: PREF78_RAMBOUILLET },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Sartrouville : des quais au Plateau, cinq secteurs passés en revue',
    intro: 'Entre la Seine à l’ouest et au sud, le Plateau au nord et la plaine de Montesson au sud, Sartrouville mêle quais, vieux bourg, pavillons, immeubles et parcs. Chaque secteur a ses arbres, donc ses risques et son traitement. Voici comment nous les abordons.',
    zones: [
      {
        nom: 'Les quais de Seine et la levée',
        texte: 'Sartrouville longe le fleuve sur environ trois kilomètres. Wikipédia rappelle que, depuis 2007, la **levée** qui protège la zone inondable a été consolidée : arbres arrachés, rideau de palplanches, merlon repris et parfois surélevé. Le long du **quai de Seine**, une allée sablée, des bancs et des arbres en alignement accompagnent la piste cyclable. C’est sur ces silhouettes dégagées qu’apparaissent, selon la saison, les toiles plaquées d’un chêne ou les boules blanches d’un conifère.',
        photo: photoVille('sartrouville', 'quai-rue-seine.jpg', 'Le quai de Seine à Sartrouville à l’angle de la rue de Seine, allée sablée, banc et arbres en alignement', 'Le **quai de Seine** à l’angle de la rue de Seine : une allée sablée sous des arbres alignés, à parcourir les yeux levés d’avril à juillet.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Quai_de_Seine_%C3%A0_Sartrouville_%C3%A0_l%27angle_de_la_rue_de_Seine_vers_Parisii_%C3%A0_Cormeilles.jpg'),
      },
      {
        nom: 'Le Vieux-Pays, l’église Saint-Martin et le souvenir de la vigne',
        texte: 'Avant que la gare n’attire le centre-ville, le bourg vivait au **Vieux-Pays**, entre la place Nationale et l’**église Saint-Martin**. La commune a longtemps vécu de la vigne, jusqu’au phylloxéra de 1902 ; la rue des Morillons et la rue Gamay en gardent la mémoire. Sur le flanc de l’édifice se dressent des **cyprès**. Pour la processionnaire du pin, ces conifères ne sont qu’un choix de repli, après les pins et les cèdres ; un regard en décembre suffit à vérifier qu’aucune boule n’y pend.',
        photo: photoVille('sartrouville', 'martin-6.jpg', 'Le flanc de l’église Saint-Martin de Sartrouville, son long toit de tuiles, ses cyprès et son muret de pierre', 'Les **cyprès de l’église Saint-Martin** : des conifères en plein soleil, que l’on regarde en hiver pour s’assurer qu’aucun nid ne s’y est accroché.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Martin_-_Sartrouville_%28FR78%29_-_2025-07-14_-_6.jpg'),
      },
      {
        nom: 'Les quartiers pavillonnaires : Dix-Arpents, Richebourgs, Croix Blanche, Union',
        texte: 'Des **Dix-Arpents** aux **Richebourgs**, de la **Croix Blanche** à l’**Union** en passant par la **Plaine** et la **Vaudoire**, les rues de pavillons se succèdent, haies débordant sur les trottoirs, murets et grilles. Le scénario se répète d’un jardin à l’autre : ponte estivale sur le conifère du fond de parcelle, cocon soyeux en novembre, puis, vers mars, une colonne qui gagne le potager ou le massif pour s’enterrer dans une terre tiède.',
        photo: photoVille('sartrouville', 'haie-pavillons.jpg', 'Rue de pavillons blancs bordée d’une haie épaisse débordant sur le trottoir, à Sartrouville', 'Une **rue de pavillons et sa haie** : derrière la clôture, un pin planté seul attire les femelles dès juillet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Colonel_Fabien_-_Sartrouville_(FR78)_-_2025-07-14_-_2.jpg'),
      },
      {
        nom: 'Le Plateau, les parcs et les bois du nord',
        texte: 'Au nord, le **Plateau** regroupe les quartiers des **Indes**, de la **Marinière**, des **Champs-Thiboux**, des **Quatre-Chemins** et des **Trembleaux** : des pavillons et des groupes d’immeubles, HLM et résidences privées. Après la démolition de trois tours des Indes, la rénovation urbaine prévoit à leur place des espaces verts et des jeux pour enfants. Toujours d’après Wikipédia, les bois de la commune et l’essentiel de ses espaces verts se trouvent dans le nord. Une **voie verte** file aussi vers Cormeilles-en-Parisis, entre clôtures et arbustes.',
        photo: photoVille('sartrouville', 'voie-verte.jpg', 'La voie verte de Sartrouville, chemin bitumé entre deux clôtures de châtaignier bordées d’arbustes', 'La **voie verte** de Sartrouville : au printemps, on y promène son chien en laisse et on évite le pied des arbres porteurs de nids.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Voie_verte_entre_Sartrouville_et_Seine_parisii.jpg'),
      },
      {
        nom: 'La gare, la place des Fusillés et les avenues plantées',
        texte: 'Avec l’arrivée du chemin de fer, le centre s’est déplacé vers la **place des Fusillés**, devant la gare du RER A et de la ligne L ; sa rénovation s’est achevée en 2007. L’avenue Maurice-Berteaux a été réaménagée avec des contre-allées ; ailleurs, comme sur l’avenue **Roger-Salengro**, de grands arbres ombragent des contre-allées gravillonnées. Un nid de chêne logé dans un tel alignement arrose de poils piétons et terrasses ; une boule du pin au bout d’une branche menace d’abord les jardins mitoyens.',
        photo: photoVille('sartrouville', 'avenue-salengro-tilleuls.jpg', 'Contre-allée gravillonnée sous de grands arbres, devant un immeuble ancien à volets jaunes, à Sartrouville', 'Une **contre-allée de l’avenue Roger-Salengro** sous de grands arbres : un alignement où l’on repère tôt les nids, avant que les colonies ne bougent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Roger_Salengro_-_Sartrouville_(FR78)_-_2025-07-14_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires du pin ou du chêne à Sartrouville : 4 clichés pour faire la différence',
    intro: 'Deux processionnaires urticantes partagent la région, chacune fidèle à son arbre et à son calendrier. Avant toute comparaison, levez la tête : rameaux à aiguilles ou feuillage caduc ? Ensuite seulement, servez-vous de notre [outil d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'La file indienne des chenilles du pin',
        texte: 'Brun noirâtre semé de taches rougeâtres, poilue à l’extrême, longue de **40 mm** au plus : Wikipédia la décrit ainsi à ses deux derniers stades. Son développement achevé, la colonie descend en cortège et gagne une terre légère et chaude, qu’elle creuse de quelques centimètres ; la fiche ministérielle situe ce départ en mars ou avril. Gardez vos distances : une file dérangée libère ses poils.',
        photo: { ...PH_PROCESSION, legende: 'La **file indienne des chenilles du pin** : vers mars, elle peut traverser une allée de jardin des Richebourgs ou un trottoir de l’Union.' },
      },
      {
        nom: 'Le cocon d’hiver accroché à un rameau de pin',
        texte: 'Tissé dès les premiers froids de **novembre**, ce cocon de soie se place à l’extrémité des rameaux les plus ensoleillés, explique l’ARS Île-de-France. Il sert d’abri pendant toute la mauvaise saison. Le pin noir a la préférence, mais pins sylvestre ou maritime, et à l’occasion cèdres, en portent aussi. Vide au printemps suivant, il reste piquant : jamais de main nue.',
        photo: { ...PH_NID_PIN, legende: 'Un **cocon d’hiver accroché à un rameau de pin** : dans un jardin sartrouvillois, il se repère depuis la rue entre décembre et février.' },
      },
      {
        nom: 'Une colonie du chêne serrée sur sa toile',
        texte: 'Plus longue (**50 mm**), jaunâtre avec un liseré sombre sur le dos d’après l’ARS, cette espèce mange exclusivement du chêne. Ses colonies tapissent le fût et les branches maîtresses de toiles épaisses, chacune peuplée de **centaines** d’individus. La ponte a lieu en juillet ; les œufs n’éclosent qu’au printemps d’après. Le cycle complet figure dans [notre article sur la processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_NID, legende: 'Une **colonie du chêne serrée sur sa toile** : d’avril à juillet, c’est l’image à chercher sur les chênes des parcs et des bois du nord de Sartrouville.' },
      },
      {
        nom: 'Des chenilles du chêne en rang sur l’écorce',
        texte: 'Celle-ci ne s’enterre jamais, souligne l’ARS Auvergne-Rhône-Alpes : les cortèges circulent sur l’écorce, et la chrysalide se forme à l’abri de la toile au mois de juin. Le danger vient des soies, réunies en touffes d’environ 200 microns, que le vent emporte sur des dizaines, parfois des centaines de mètres selon Wikipédia.',
        photo: { ...PH_CHENE_TRONC, legende: 'Des **chenilles du chêne en rang sur l’écorce** : le long d’un quai ou d’une voie verte, mieux vaut passer à distance de l’arbre.' },
      },
    ],
  },
  local: {
    titre: 'Jardins, écoles, quais et chiens : les chenilles processionnaires dans la vie sartrouvilloise',
    paras: [
      'Sartrouville suit l’agenda régional publié par l’ARS : alerte sur les pins de janvier jusqu’en mai, sur les chênes d’avril jusqu’en juillet. Les papillons du pin sortent à la fin juin et volent jusqu’à la mi-août ; chaque ponte réunit 150 à 220 œufs, dont les chenilles émergent 30 à 45 jours après, selon Wikipédia. Novembre voit s’achever les cocons d’hiver. Notre traitement s’aligne sur ce calendrier : échenillage du pin de décembre à février, écopièges juste avant la descente, toiles du chêne d’avril à juillet, phéromones pendant le vol.',
      'Une ville de jardins est aussi une ville d’écoles, de crèches et d’aires de jeux, comme celles prévues aux Indes à la place des tours démolies. Interrogé par un sénateur, le ministère de la Santé a répondu que l’enlèvement des nids pouvait être rendu obligatoire en présence d’un impact sanitaire manifeste, et a pris pour exemples une cour d’école et un parc municipal. L’école publique compte sur la commune ; l’établissement privé, sur un professionnel. Côté enfants, le message tient en une phrase : on observe, on ne touche pas, même une chenille sans vie.',
      'Pour les propriétaires de chiens, la préfecture des Yvelines recommande la laisse aux abords des zones touchées et énumère les symptômes qui doivent alerter : bave abondante, enflure, souffle difficile, langue ou yeux atteints. L’ARS ajoute que la langue peut se nécroser. On saisit l’animal avec des gants, on s’abstient de frotter, on fonce chez le vétérinaire ; pour un avis, deux lignes antipoison vétérinaires, **04 78 87 10 40** et **02 40 68 77 40**, répondent chaque jour entre 8 h 30 et minuit.',
      'D’une année à l’autre, la pression varie. Côté pin, la fiche ministérielle évoque des poussées d’un à trois ans suivies de cinq à huit ans de répit ; côté chêne, Wikipédia mentionne des pullulations capables de se répéter quatre ou cinq ans de rang. La forêt de Rambouillet, en partie fermée par arrêté préfectoral en mai 2026, en a fait l’expérience. À Sartrouville, la consigne ne change pas : un tour des arbres chaque hiver et chaque printemps, et une intervention dès le premier nid.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Sartrouville (78500) : quatre étapes, du diagnostic au suivi',
    etapes: [
      { t: 'Votre photo, notre diagnostic', x: 'Un cliché pris à bonne distance, envoyé par WhatsApp, et nous connaissons l’espèce en cause, le compte des nids, leur hauteur et l’accès au jardin. Le montant vous parvient avant que nous prenions la route : **89 € TTC** pour un nid que l’on atteint aisément, **149 € TTC** s’il faut la perche télescopique, **devis** pour une nacelle, une copropriété ou un ensemble d’espaces verts.' },
      { t: 'L’échenillage, en tenue intégrale', x: 'Nos techniciens enfilent combinaison, gants, masque et lunettes, puis sectionnent les nids et les détruisent aussitôt, sans laisser une seule soie se poser sur la pelouse ou le potager. L’hiver convient au pin, pendant que la colonie dort dans sa soie ; le printemps et l’été, au chêne.' },
      { t: 'Colliers et pièges à phéromones', x: 'Quand un nid se trouve hors de portée, nous cerclons le tronc d’un **écopiège** qui arrête la colonne à la descente. En juillet-août, des **pièges à phéromones** capturent les mâles, si bien que les femelles pondent moins et que l’hiver suivant compte moins de cocons.' },
      { t: 'Un calendrier, une attestation, une garantie', x: 'Nous vous confions un agenda de surveillance, avec quelques recommandations sur l’accueil des mésanges (**nichoirs**) et sur les essences. Chaque traitement bénéficie d’une garantie d’**1 an** ; à la demande d’un syndic ou d’un bailleur, nous établissons une attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Sartrouville (78500) : cinq situations courantes',
    cas: [
      { t: 'Un pin couvert de cocons blancs dans un jardin des Dix-Arpents', x: 'Janvier : quatre boules soyeuses au sommet, côté sud. Notre exterminateur les décroche à la perche pendant qu’elles sont habitées, puis cercle le tronc pour la fin de l’hiver. Tarif d’un nid perché : **149 € TTC**, avec devis global quand ils sont plusieurs.' },
      { t: 'Une procession sur la terrasse d’un pavillon de la Vaudoire', x: 'Mars, une file traverse le carrelage vers le potager. Enfants et chien rentrent, le balai reste au placard, la photo se prend de loin. Nous traitons ensuite l’arbre d’origine, car c’est lui qui produira les colonies suivantes ; la terre où la file s’est enfouie garde ses poils, mieux vaut ne pas la remuer.' },
      { t: 'Des toiles sur un chêne d’une résidence du Plateau', x: 'Juin, au-dessus d’un toboggan. Un habitant prévient son bailleur ou son syndic, cliché à l’appui ; celui-ci commande l’**élimination des nids** et conserve notre attestation. Un arbre trop haut pour la perche se traite à la nacelle, chiffrée à part.' },
      { t: 'Le chien qui a flairé des chenilles sur le quai', x: 'Le vétérinaire d’abord : il y a **urgence** pour l’animal, que l’on tient avec des gants et sans frotter. Nous entrons en scène plus tard, uniquement pour un arbre privé ; sur la voie publique, prévenez la mairie.' },
      { t: 'Une boule grise oubliée dans le cèdre d’une maison ancienne', x: 'Sèche et désertée, elle reste dangereuse, car ses poils gardent leur pouvoir urticant pendant plusieurs années selon l’ARS. Le cèdre n’est pas l’hôte favori de la processionnaire du pin, mais il lui sert parfois. Nous l’ôtons en tenue complète, comme un nid peuplé, et c’est ce traitement soigné qui protège le jardin.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Sartrouville : préfet des Yvelines, maire, propriétaire, syndic, qui agit ?',
    paras: [
      'Depuis le printemps 2022 (**décret n° 2022-686 du 25 avril**), pin et chêne ont leurs processionnaires inscrites parmi les espèces nuisibles à la santé de l’article D. 1338-1 du code de la santé publique. Prévention et lutte relèvent alors d’un arrêté du **préfet** dans chaque département touché (article R. 1338-4) ; la fermeture partielle de la forêt de Rambouillet, en mai 2026, montre ce pouvoir à l’œuvre dans les Yvelines. Localement, le **maire** veille au respect de ces règles (article R. 1338-8).',
      'À Sartrouville, arbres de rue, arbres d’écoles publiques et arbres de parcs municipaux, comme le parc Youri-Gagarine, le parc Guériot ou le square Dijou, sont entretenus par la commune. Sur une parcelle privée, l’ARS Île-de-France recommande un intervenant spécialisé : dans un quartier pavillonnaire, le propriétaire du jardin commande et paie donc le traitement. L’agence rappelle aussi que ces espèces sont indigènes : on cherche à limiter le risque, pas à les rayer de la carte.',
      'Dans une copropriété, la charge des arbres communs incombe au **syndic** ; dans les ensembles locatifs du Plateau, au bailleur. Un locataire avertit son gestionnaire par écrit, cliché à l’appui. Nous ne citons ici aucun arrêté municipal faute de source : la mairie saura dire si un texte sartrouvillois existe.',
    ],
  },
  faq: [
    { q: 'Chenilles processionnaires à Sartrouville : quel prix pour un nid ?', a: 'Le traitement d’un nid bas coûte **89 € TTC** ; celui d’un nid qu’il faut aller chercher avec la perche télescopique, **149 € TTC**. Au-delà (nids multiples, arbre à la nacelle, espaces verts entiers), nous chiffrons gratuitement **sur devis**, avant de venir ([prix détaillés](/tarifs/chenilles-processionnaires)).' },
    { q: 'Mon pavillon des Richebourgs a un seul pin au milieu de la pelouse : pourquoi est-il plein de nids ?', a: 'Sa solitude le rend visible. Selon le ministère de l’Agriculture, la femelle prête à pondre repère de loin l’arbre qui tranche sur un fond clair ; les colonies se regroupent ainsi en lisière et sur les sujets isolés. Échenillage en hiver, collier avant mars : la parade est connue.' },
    { q: 'Je fais du vélo sur les quais de Seine : quand faut-il être prudent ?', a: 'Surtout d’avril à juillet, saison des chênes pour l’ARS : leurs soies s’envolent et retombent parfois loin de l’arbre. Ne faites pas de pause à l’ombre d’un arbre couvert de toiles, et passez sous la douche en rentrant si vous avez roulé dessous.' },
    { q: 'Les cyprès de l’église Saint-Martin peuvent-ils porter des chenilles processionnaires ?', a: 'C’est possible, mais rare dans l’ordre des préférences : la femelle vise d’abord le pin noir, puis les autres pins (maritime, sylvestre, d’Alep), avant de se rabattre sur cèdres et autres conifères. Une boule de soie sur l’un de ces arbres se signale à la mairie.' },
    { q: 'Qui retire les nids au parc Youri-Gagarine, au parc Guériot ou au square Dijou ?', a: 'La commune, puisqu’il s’agit d’espaces publics. Informez la mairie de Sartrouville en précisant l’emplacement et en joignant une photo, sans approcher de l’arbre. L’ARS évoque aussi un dispositif national pour déclarer ces chenilles.' },
    { q: 'Un nid dans un arbre au pied de ma résidence des Indes : qui prévenir ?', a: 'Au bailleur ou au syndic, selon le statut de la résidence. Une photo datée suffit à lancer la démarche ; la commande du traitement des espaces communs revient au gestionnaire, qui reçoit ensuite notre attestation.' },
    { q: 'Je promène mon chien sur la voie verte : quelles précautions de janvier à juillet ?', a: 'Gardez-le en laisse près des arbres touchés, comme le recommande la préfecture des Yvelines. Écartez-le du pied des troncs et des cortèges. Si la bave coule, si la langue enfle ou si la respiration devient difficile : gants, aucun frottement, consultation vétérinaire immédiate.' },
    { q: 'Une forêt peut-elle vraiment être fermée à cause des chenilles dans les Yvelines ?', a: 'Oui. Un secteur de la forêt de Rambouillet a été fermé aux promeneurs du 29 mai au 1er juin 2026 inclus, sur décision du préfet, en raison d’une pullulation exceptionnelle de chenilles du chêne. La réglementation sanitaire prévoit de telles fermetures temporaires.' },
    { q: 'Un texte municipal encadre-t-il les chenilles à Sartrouville ?', a: 'Aucune source publiée ne nous permet de l’affirmer. Le cadre est fixé par la préfecture des Yvelines, sous l’œil du maire pour l’application. Seule la mairie peut vous dire si une règle locale s’y ajoute.' },
    { q: 'Un pin domine la cour d’une école publique du Plateau : que peut faire la mairie ?', a: 'Si l’école est publique, l’arbre appartient à la commune, qui fait retirer les nids. Pour le ministère de la Santé, une cour d’école fait partie des endroits où l’on peut imposer ce retrait si la santé des enfants est manifestement en jeu. Alertez la direction et la mairie, photo jointe.' },
    { q: 'Mon jardin est en bord de Seine, en zone inondable : les chenilles s’y enterrent-elles quand même ?', a: 'Au printemps, la chenille du pin cherche une terre chaude et meuble pour s’enfouir à faible profondeur ; un jardin de bord de Seine peut convenir comme un autre. Les poils restent dans le sol plusieurs années : ne bêchez pas l’endroit où une file a disparu.' },
    { q: 'Mes tomates poussent à deux mètres d’un pin infesté, à la Croix Blanche : sont-elles consommables ?', a: 'L’ARS conseille un lavage soigneux de toute récolte faite près d’arbres envahis, et de ne pas y faire sécher son linge. Le plus sûr reste de supprimer la source : faites retirer les nids.' },
    { q: 'Un cocon abandonné pique-t-il encore ?', a: 'Oui, et longtemps : des années selon l’ARS francilienne, nids vides et cocons compris ; l’ARS d’Auvergne-Rhône-Alpes compte au minimum plusieurs mois après le départ des chenilles. Même équipement, donc, pour un nid sec.' },
    { q: 'Suffit-il de poser un collier sur le tronc ?', a: 'Pas à lui seul : il retient les chenilles qui descendent, mais chaque nid resté dans la ramure continue de diffuser ses soies. Là où l’accès le permet, nous associons échenillage hivernal et collier de fin d’hiver.' },
    { q: 'Pourquoi ne pas pulvériser un produit sur l’arbre ?', a: 'Le Bacillus thuringiensis, efficace sur les jeunes chenilles, est un produit phytosanitaire : nous ne l’utilisons pas. Notre traitement repose sur des gestes mécaniques, sans insecticide : échenillage, colliers, pièges à phéromones, nichoirs.' },
    { q: 'Des gîtes à chauves-souris dans mon jardin, est-ce utile ?', a: 'En appoint. Les chauves-souris se nourrissent des papillons nocturnes de l’espèce (Wikipédia) ; de jour, une mésange peut engloutir **500 chenilles**, estime la Ville de Paris. L’échenillage reste indispensable.' },
    { q: 'Quels numéros appeler si un enfant de la maison réagit aux poils ?', a: 'Si l’enfant suffoque ou gonfle : **15** ou **112** (le **114** pour les personnes sourdes ou malentendantes). S’il se gratte ou a l’œil rouge : médecin, ou appel au centre antipoison, **01 40 05 48 48**. Un ruban adhésif retire les poils de la peau ; douche et linge lavé à plus de 60 °C ensuite.' },
    { q: 'Faut-il abattre un pin infesté ?', a: 'Rarement nécessaire : la fiche du ministère de l’Agriculture précise qu’une défoliation complète ne fait pas mourir l’arbre. Le retrait des nids et les écopièges visent à réduire le risque autour de la maison, sans toucher à l’arbre.' },
    { q: 'Intervenez-vous dans les communes voisines de Sartrouville ?', a: 'Oui : à [Houilles](/chenilles-processionnaires/houilles), commune limitrophe au sud-est, et à [Maisons-Laffitte](/chenilles-processionnaires/maisons-laffitte), de l’autre côté de la Seine, reliée par le pont. Nous intervenons aussi à Montesson, Carrières-sur-Seine, Cormeilles-en-Parisis, Argenteuil et Bezons.' },
    { q: 'Pouvez-vous intervenir en urgence à Sartrouville le soir ou le week-end ?', a: 'Nous restons joignables sept jours sur sept, jusque tard le soir. Des chenilles qui défilent dans une cour d’école, un nid qui surplombe un bac à sable : voilà une **urgence**. Envoyez-nous la photo sur WhatsApp ou appelez le 07 68 07 72 19 : le montant est fixé avant que nous partions.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_SARTROUVILLE,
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
      titre: 'Chenilles processionnaires à Sartrouville (78500) : 7 points essentiels',
      points: [
        '**Une saison longue** : de janvier à juillet selon l’ARS, les pins en premier, les chênes ensuite.',
        '**Jardins pavillonnaires en première ligne** : pins isolés des Dix-Arpents, des Richebourgs, de l’Union ou de la Vaudoire.',
        '**Coût** : nid à portée 89 € TTC, nid perché 149 € TTC, devis au-delà ([grille complète](/tarifs/chenilles-processionnaires)).',
        '**Zéro insecticide** : échenillage, colliers sur le tronc, phéromones, mésanges.',
        '**Techniciens en combinaison**, gants, masque et lunettes.',
        '**Qui paie ?** Parcs et écoles publiques, la ville ; jardins, leur propriétaire ; résidences, syndic ou bailleur.',
        '**Traitement garanti un an**, attestation fournie, joignable 7j/7.',
      ],
    },
    barometre: 'Mensurations des chenilles, calendrier, durée de vie des soies, numéros utiles : chaque donnée provient des ARS, du ministère de l’Agriculture, de la Ville de Paris, de la préfecture des Yvelines ou de l’IGN (liste complète en fin de page). Pour le cycle de vie, lisez [chenilles processionnaires : cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Le chantier que nous avons filmé se situe lui aussi dans les Yvelines, à Versailles : un pin, puis des cèdres, débarrassés de leurs nids avec une simple perche télescopique. Pour la biologie de l’espèce, voyez [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    methodes: {
      titre: 'Chenilles processionnaires à Sartrouville : perche, colliers, phéromones et nichoirs',
      intro: 'Un pin isolé dans un jardin de la Plaine, un chêne de résidence sur le Plateau, un alignement du quai : à Sartrouville, chaque arbre appelle son propre traitement, selon l’espèce, le mois et la hauteur à atteindre.',
      items: [
        { t: 'La coupe des nids', x: 'Au bout de la perche télescopique, une lame tranche le rameau porteur ; le nid est détruit dans la foulée, sans nuage de soies. Pour le pin, on choisit l’hiver, et si possible le lendemain d’une nuit fraîche ; le chêne, quand le printemps s’achève ([retrait manuel d’un nid de chêne](/blog/nid-processionnaire-du-chene-retrait-manuel)).' },
        { t: 'Le collier sur le tronc', x: 'Mis en place avant mars, cet écopiège arrête la colonne qui descend s’enterrer. Il équipe les pins dont un nid reste trop haut pour l’outil.' },
        { t: 'Les leurres à phéromones', x: 'Suspendus près des arbres pendant l’été, ils piègent les papillons mâles. Les femelles fécondées se raréfient, les cocons de novembre aussi.' },
        { t: 'Oiseaux et chauves-souris', x: 'Nichoirs à mésanges pour les chenilles âgées, gîtes à chauves-souris pour les papillons de nuit : un appoint au retrait des nids.' },
        { t: 'Ce que nous refusons', x: 'Nous laissons de côté le Bacillus thuringiensis, qui est un produit phytosanitaire ; aucun nid ne reste au sol après notre passage.' },
      ],
    },
    pourquoi: {
      titre: 'Sartrouville : six bonnes raisons de choisir notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Pas de surprise sur la facture', x: 'Montant communiqué sur photo : 89 € TTC ou 149 € TTC selon la hauteur, devis gratuit si le chantier est plus lourd.' },
        { t: 'Le bon geste au bon moment', x: 'Pin ou chêne, la saison d’intervention change : nous tranchons dès la photo.' },
        { t: 'Un jardin rendu propre', x: 'Pas une soie oubliée sur la pelouse ou dans le potager.' },
        { t: 'Des techniciens équipés', x: 'Masque, lunettes, gants et combinaison à chaque intervention.' },
        { t: 'Un suivi sur douze mois', x: 'Écopièges, phéromones, nichoirs, dates de contrôle.' },
        { t: 'Une ligne ouverte 7j/7', x: 'Y compris le samedi, le dimanche et en soirée.' },
      ],
    },
    attente: {
      titre: 'En attendant notre passage à Sartrouville : les bons réflexes face aux chenilles',
      faire: [
        'Cadrer l’arbre en photo **depuis la maison**.',
        'Tenir **enfants et chien** hors de la zone sous les branches.',
        'Décrocher le **linge** de l’étendoir voisin.',
        'Rincer abondamment **fruits et légumes** du jardin.',
        'Laver à haute température les **vêtements** portés dehors.',
      ],
      eviter: [
        'Passer le **balai ou la tondeuse** sur un cortège.',
        'Viser le nid au **jet d’eau**.',
        'Toucher une chenille ou un cocon, **vivant ou non**.',
        'Se frotter les **paupières** après le jardinage.',
        'Laisser le chien **flairer** les chenilles.',
      ],
      note: 'Le programme de prévention mois par mois se trouve dans [chenilles processionnaires : traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Sartrouville, le prix du traitement varie selon trois critères : quelle espèce, combien de nids, à quelle hauteur. Décrocher une boule basse dans un jardin de l’Union ne mobilise pas l’équipement nécessaire pour la cime d’un grand arbre de parc. Le chiffre est donné sur photo.',
    garantie: {
      titre: 'Des nids revenus à Sartrouville ? Ce que couvre notre garantie',
      paras: [
        'Revoir un cocon dans un arbre traité ne signe pas un travail bâclé : une femelle du pin parcourt parfois plusieurs kilomètres avant de pondre. Avant tout, nous cherchons la provenance de la colonie.',
        'Un an durant, la réapparition d’un nid dans un arbre traité déclenche notre retour, selon les modalités du devis.',
      ],
    },
    pros: {
      titre: 'Copropriétés, bailleurs, entreprises : notre traitement des chenilles processionnaires sur les espaces verts collectifs de Sartrouville',
      intro: 'Résidences du Plateau, copropriétés du centre, établissements scolaires : nous planifions la saison avec les gestionnaires.',
      items: [
        { t: 'Syndics de copropriété', x: 'Recensement des arbres communs, chiffrage individuel, échenillage, attestation pour le conseil syndical.' },
        { t: 'Bailleurs sociaux', x: 'Passages programmés sur les espaces verts des ensembles, attestation transmise au bailleur.' },
        { t: 'Établissements accueillant des enfants', x: 'Écoles privées, crèches, accueils de loisirs : passage calé avant janvier pour le pin, avant avril pour le chêne, locaux vides.' },
        { t: 'Entreprises des zones d’activités', x: 'Arbres des parkings et des abords, au Prunay, aux Perriers ou aux Trembleaux : planning annuel, colliers et leurres à phéromones.' },
      ],
    },
    prevention: {
      titre: 'Sartrouville : tenir les chenilles processionnaires à l’écart une fois le traitement terminé',
      items: [
        { t: 'Un contrôle en décembre', x: 'Les cocons du pin sont formés et visibles : on les compte, puis on nous appelle.' },
        { t: 'Un écopiège avant mars', x: 'Il arrête ce que la perche n’a pas pu décrocher.' },
        { t: 'Des leurres en juillet', x: 'Chaque mâle capturé, c’est une ponte en moins.' },
        { t: 'Des nichoirs dès octobre', x: 'Les mésanges s’y installent avant la saison des nids.' },
        { t: 'Des plantations réfléchies', x: 'Pins et parfois cèdres pour l’une, chênes uniquement pour l’autre : ce rappel de l’ARS sert de repère au moment de choisir un arbre près d’une terrasse.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Sartrouville (78500) : intervention rapide, 7j/7',
      paras: [
        'Un cortège qui traverse un préau, une toile qui pend au-dessus des balançoires, un chien qui rentre du quai la gueule écumante : il y a **urgence**. Soigner d’abord : 15, 112 ou clinique vétérinaire.',
        'L’arbre vient après : WhatsApp ou **07 68 07 72 19**. Le coût du traitement annoncé, notre **exterminateur de chenilles processionnaires** quitte Saint-Maurice avec perche et tenue : c’est l’engagement de notre **société de lutte contre les chenilles processionnaires**.',
      ],
    },
    mairieNote: 'Arbres de voirie, de parcs municipaux ou d’écoles publiques : à Sartrouville, un nid sur l’un d’eux se signale en **mairie**, puisque le maire fait appliquer les règles sanitaires dans la commune. Un dispositif de signalement existe aussi au niveau national, rappelle l’ARS.',
  },
}
export default fiche
