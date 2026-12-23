// Chenilles processionnaires à Saint-Cloud : refonte des pages chenilles par ville (23/12/2026).
// Faits sur la ville : geo.api.gouv.fr (92210, 29 855 habitants, 7,51 km²), Insee RP 2023 (logements, propriétaires), dossier
// maquettes/outils/derat-blocs/dossiers/saint-cloud.txt (Wikipédia : colline de 28 à 164 m, 329 ha d’espaces verts urbains soit 43,8 %
// du sol en 2018, vingt-trois squares et jardins, 166 m² par habitant, cinq quartiers, escaliers, GR1, T2, communes limitrophes),
// Ville de Paris (processionnaires au bois de Boulogne), OpenStreetMap via infos.py (jardins de l’Avre et des Tourneroches),
// IGN BD Forêt V2 (0 ha). Commune limitrophe avec page chenilles : Rueil-Malmaison. Page département absente.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('92064', 'Saint-Cloud')
const WIKI_SC = wiki('Saint-Cloud', 'relief, occupation des sols, parcs et jardins, quartiers, communes limitrophes')
const INSEE_SC = { label: 'Insee, dossier complet, Saint-Cloud (92064) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92064' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un grand domaine boisé à l’ouest, le bois de Boulogne de l’autre côté de la Seine, vingt-trois squares et jardins entre les deux : Saint-Cloud vit entourée d’arbres. La Ville de Paris signale les processionnaires du pin et du chêne dans son bois, juste en face. Côté clodoaldien, nous examinons vos pins, vos cèdres et vos chênes sur photo, puis nous retirons les nids à la main ou à la perche.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Saint-Cloud (92210) : une colline entre deux massifs d’arbres',
    paras: [
      'Saint-Cloud est une commune très verte pour sa distance à Paris, Wikipédia le souligne. Les données européennes d’occupation des sols, reprises par l’encyclopédie, lui attribuent **329 hectares d’espaces verts urbains**, soit 43,8 % de son territoire en 2018. L’article avance aussi le chiffre de 166 mètres carrés par Clodoaldien. Le Domaine national en est la partie la plus connue ; vingt-trois squares et jardins publics complètent l’ensemble, entre les immeubles, les villas et les escaliers d’une colline qui monte de 28 à 164 mètres.',
      'Un voisinage mérite d’être connu. La Ville de Paris indique que la processionnaire du pin est présente dans le **bois de Boulogne**, et que celle du chêne ne se rencontre, dans la capitale, que dans ses deux grands bois. La Seine sépare Saint-Cloud du premier. Une rivière n’arrête pas un papillon capable de voler quelques kilomètres pour pondre. Cela ne prouve rien sur votre jardin, mais cela justifie un coup d’œil annuel. L’IGN, de son côté, ne recense pas de forêt de pins dans la commune.',
      'Notre **société de lutte contre les chenilles processionnaires** vient de Saint-Maurice, à l’est de Paris, tous les jours de la semaine. Elle traite les arbres des copropriétés, des maisons, des hôtels et des bureaux. Le **traitement** consiste à enlever les nids et à empêcher les chenilles de descendre ou les papillons de se reproduire, sans insecticide. Notre page [service chenilles processionnaires](/services/chenilles-processionnaires) en présente toutes les étapes.',
    ],
  },
  chiffres: [
    { valeur: '43,8 %', texte: 'du sol clodoaldien était classé en espaces verts urbains en 2018 (Corine Land Cover, cité par Wikipédia). Un repère pour comprendre le cadre, sans rien dire du nombre de nids.', source: WIKI_SC },
    { valeur: '85,5 %', texte: 'des logements sont des appartements (Insee, 2023). Quand un arbre d’immeuble est touché, la décision passe donc par un syndic ou un bailleur.', source: INSEE_SC },
    { valeur: '57,3 %', texte: 'des ménages possèdent leur logement (Insee, 2023). Copropriétaires, ils peuvent demander que l’entretien des arbres soit inscrit à l’ordre du jour.', source: INSEE_SC },
    { valeur: '500', texte: 'chenilles avalées en une journée par une mésange, au maximum, selon la Ville de Paris. Des nichoirs ont été installés au Pré Catelan et à Bagatelle, dans le bois de Boulogne.', source: PARIS_CHENILLES },
  ],
  quartiers: {
    titre: 'Parc, villas, potagers, talus : les chenilles processionnaires à Saint-Cloud, un décor après l’autre',
    intro: 'La commune compte cinq quartiers : Coteaux et Bords-de-Seine, Fouilleuse et Val d’Or, Montretout et Coutureau, Pasteur et Magenta, le Centre. De l’un à l’autre, l’arbre change de cadre et de responsable. Voici cinq décors clodoaldiens et la bonne façon de les observer, sans préjuger de la présence de l’insecte.',
    zones: [
      {
        nom: 'Le Domaine national et ses hauteurs',
        texte: 'Depuis la Lanterne, on voit Paris par-dessus une mer de feuillages. Le GR1 traverse la commune et rejoint Marnes-la-Coquette. Dans un espace aussi vaste, le promeneur ne contrôle pas les arbres, il choisit où il passe. Au printemps, gardez de la distance avec les troncs de chêne garnis de soie et tenez le chien en laisse. Un nid repéré se signale au gestionnaire du domaine, avec le nom de l’allée ou de la grille la plus proche.',
        photo: photoVille('saint-cloud', 'lanterne.jpg', 'Panorama sur les immeubles de Paris depuis les arbres des hauteurs du parc de Saint-Cloud', 'La vue depuis la **Lanterne**, au-dessus des cimes : le bois de Boulogne se trouve de ce côté, sur l’autre rive de la Seine.', '²°¹°°', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Parc_de_Saint_Cloud_la_Lanterne.jpg'),
      },
      {
        nom: 'Le jardin des Avelines et les squares publics',
        texte: 'Une gloriette blanche, un banc, de grands arbres : on s’y arrête, et c’est ce qui rendrait un nid gênant. Les jardins de l’Avre et des Tourneroches, relevés par OpenStreetMap, appellent la même attention. L’usager n’a pas à intervenir. Il recule, éloigne la poussette, photographie et prévient la mairie. S’il y a un agent sur place, parlez-lui d’abord : un passage se ferme plus vite de vive voix que par courrier.',
        photo: photoVille('saint-cloud', 'gloriette-jardin-des-avelines.jpg', 'Une gloriette blanche à colonnes et coupole dans le jardin des Avelines à Saint-Cloud, devant un grand arbre et une villa', 'La **gloriette du jardin des Avelines** : dans un jardin public, le bon réflexe est de signaler, jamais de décrocher soi-même.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Cloud_Jardin_des_Avelines_001.JPG'),
      },
      {
        nom: 'Les jardins familiaux au-dessus de la voie ferrée',
        texte: 'Des cabanes, des fruitiers, des carrés de légumes en pente : on y passe des heures accroupi, les mains dans la terre. Les fruitiers n’intéressent ni l’une ni l’autre des deux espèces. En revanche, des poils peuvent arriver d’un chêne voisin ou d’un pin planté plus haut. Lavez vos récoltes, gardez vos gants loin du visage et, si une file entre dans une parcelle, prévenez les autres jardiniers avant de reprendre la bêche.',
        photo: photoVille('saint-cloud', 'jardins-familiaux-voie-ferree.jpg', 'Des jardins familiaux en pente à Saint-Cloud, avec cabanes et arbres fruitiers, au-dessus d’une voie ferrée et de toits de tuiles', 'Les **jardins familiaux** en pente : la terre travaillée est meuble, il faut donc observer où finit une procession avant de bêcher.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Allotments_in_Saint-Cloud_001.JPG'),
      },
      {
        nom: 'Montretout, ses grilles et ses villas',
        texte: 'Derrière les piliers et les haies, des jardins privés où un arbre d’ornement peut être plus vieux que ses propriétaires. Le nid y reste invisible de la rue. Dans une maison habitée par intermittence, personne ne regarde la cime en février, au moment précis où il faudrait agir. Confiez cette vérification à celui qui passe chaque semaine, jardinier ou gardien, et demandez-lui une photo plutôt qu’un avis.',
        photo: photoVille('saint-cloud', 'entree-parc-de-montretout.jpg', 'Photo en noir et blanc d’une grille entre deux piliers de pierre, de haies et d’une villa à l’entrée du parc de Montretout à Saint-Cloud', 'L’**entrée du parc de Montretout** : derrière les haies, seul l’occupant ou son jardinier peut voir un nid se former.', 'Bickel', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Parc_Montretout_5.jpg'),
      },
      {
        nom: 'Les Coteaux, le tramway et les bords de Seine',
        texte: 'La ligne T2 longe le bas de la colline, entre des talus boisés, des haies et des immeubles. Trois responsables peuvent se succéder en quelques mètres : le gestionnaire du réseau, la commune, la copropriété. Avant de demander un devis, vérifiez de quel côté de la clôture se trouve le tronc. Pour l’arbre d’une résidence, le syndic nous mandate. Pour un talus de tramway, n’y pénétrez pas : signalez l’arbre au gestionnaire de la ligne.',
        photo: photoVille('saint-cloud', 'tramway-station-les-coteaux.jpg', 'Les voies du tramway T2 en tranchée à la station Les Coteaux de Saint-Cloud, entre un talus boisé et des haies', 'La **station Les Coteaux** du T2 : du quai, on observe facilement le talus d’en face, mais on n’y descend jamais.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Station_Coteaux_Tramway_IdF_Ligne_2_-_Saint-Cloud_(FR92)_-_2024-06-23_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître une chenille processionnaire à Saint-Cloud : quatre images à comparer avec votre arbre',
    intro: 'Un jardin clodoaldien peut réunir un pin, un cèdre et un chêne à quelques mètres d’intervalle. Partez toujours du support. Ces images vous guident ; pour tout autre insecte, la page [identifier un nuisible](/identifier-nuisible) prend le relais.',
    items: [
      {
        nom: 'Sur l’allée : le défilé de la chenille du pin',
        texte: 'Corps brun et très poilu, taches rousses, quatre centimètres au grand maximum. La colonne quitte l’arbre à la fin de l’hiver et au début du printemps. À Paris, la municipalité observe ces défilés jusqu’à la fin avril ou au début mai. La colonie s’enterre ensuite à faible profondeur : retenez l’endroit, car les poils y persistent aussi.',
        photo: { ...PH_PROCESSION, legende: 'Un **défilé de chenilles du pin** : sur une allée ou au pied d’un escalier clodoaldien, on attend à l’écart et on repère l’arbre d’origine.' },
      },
      {
        nom: 'Au bout du rameau : l’abri d’hiver',
        texte: 'Il ressemble à de la barbe à papa tassée, coincée dans les aiguilles. Les chenilles y passent les mois froids et profitent du soleil qui le réchauffe. Le pin noir a la préférence des pondeuses, le cèdre arrive en fin de liste selon le ministère de l’Agriculture. Si votre copropriété possède un vieux cèdre, il entre donc dans la tournée d’inspection.',
        photo: { ...PH_NID_PIN, legende: 'L’**abri d’hiver** de la processionnaire du pin : dans une copropriété, les étages élevés le voient avant le gardien.' },
      },
      {
        nom: 'Contre l’écorce : la toile du chêne',
        texte: 'Grisâtre, plate, sans forme nette, elle passe pour une vieille toile d’araignée. Regardez mieux : des chenilles s’y pressent, argentées, longues de 25 à 35 millimètres au dernier stade d’après Wikipédia, l’ARS Île-de-France allant jusqu’à 50. Leurs poils mesurent environ 200 microns. On ne les voit pas tomber, on les sent ensuite.',
        photo: { ...PH_CHENE_NID, legende: 'Une **toile du chêne et ses occupantes** : sur un arbre d’allée, elle se confond avec l’écorce jusqu’à ce que l’on s’approche trop.' },
      },
      {
        nom: 'Le long du tronc : la troupe du chêne en marche',
        texte: 'Ces chenilles restent dans leur arbre et s’y transforment en papillon. Une troupe sur le tronc se rencontre du mois de mai à la mi-juillet. Wikipédia mentionne des pullulations pendant quatre ou cinq années de suite. Un chêne atteint cette saison figure donc sur la liste des arbres à revoir au printemps prochain.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **troupe de chenilles du chêne** : si le tronc jouxte un banc, on condamne le banc avant de s’occuper de l’arbre.' },
      },
    ],
  },
  local: {
    titre: 'Terrasses, escaliers et promenades : cohabiter avec les chenilles processionnaires à Saint-Cloud',
    paras: [
      '**Une ville en étages.** Les immeubles et les maisons se superposent sur la pente, si bien que la cime d’un arbre arrive parfois à la hauteur d’un balcon situé plus haut. C’est précieux pour repérer un nid, moins agréable pour y vivre. Les poils n’ont pas besoin de contact direct pour irriter, selon Santé.fr. Si la toile ou la boule fait face à vos fenêtres, fermez-les de ce côté, rentrez les coussins et suspendez les déjeuners dehors jusqu’au retrait.',
      '**Des escaliers partagés.** Saint-Cloud est sillonnée de marches et de passages étroits. Une procession qui emprunte un palier oblige les piétons à la contourner ou à la piétiner, ce qu’il faut éviter à tout prix : les poils se détachent et se dispersent. Un mot affiché en haut et en bas, un détour par la rue voisine et un appel à la mairie si le passage est public règlent l’essentiel en attendant.',
      '**Le dimanche au parc.** Le Domaine national invite à marcher longtemps, avec un enfant, un vélo ou un chien. L’ARS Île-de-France recommande d’éviter de se promener sous les pins de janvier à mai et sous les chênes d’avril à juillet, et de porter des vêtements longs. Une aire dégagée convient mieux au pique-nique que le pied d’un chêne. En rentrant, un lavage des mains et du visage fait partie de la sortie.',
      '**Animaux : ne pas attendre de voir.** Chien ou chat, l’animal s’expose par la gueule. Une salivation abondante, des difficultés à respirer, une langue gonflée ou marquée imposent une consultation immédiate. Protégez vos mains avant de le toucher et ne lui frottez pas le museau, ce geste aggrave la lésion. Les centres antipoison vétérinaires (**04 78 87 10 40**, **02 40 68 77 40**) conseillent tous les jours, de 8 h 30 jusqu’à minuit.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Saint-Cloud (92210) : notre façon de procéder',
    etapes: [
      { t: 'Un premier avis sans déplacement', x: 'Vous envoyez vos photos, nous nommons l’espèce et la difficulté. Le prix suit : **dès 89 € TTC** pour un nid accessible, **149 € TTC** pour un nid en hauteur à la perche télescopique. Un grand arbre, plusieurs nids ou une copropriété donnent lieu à un devis gratuit.' },
      { t: 'Un accès réglé à l’avance', x: 'Portail, code, marches, passage étroit, terrasse en surplomb : nous demandons ces détails pour apporter le bon matériel. En immeuble, le gardien ou le syndic prévient les occupants dont les fenêtres donnent sur l’arbre.' },
      { t: 'Le retrait en tenue complète', x: 'Combinaison fermée, gants, masque, lunettes. Le nid est détaché sans être déchiré, mis à l’abri de l’air puis détruit de façon sécurisée. Le calendrier va de l’hiver pour les pins et les cèdres au printemps et à l’été pour les chênes.' },
      { t: 'La suite, écrite', x: 'Nous indiquons les troncs à équiper d’un écopiège, la période des pièges à phéromones et l’emplacement possible d’un nichoir. Une attestation peut être remise au syndic. Le traitement est garanti un an.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Saint-Cloud (92210) : cinq cas types d’une ville-jardin',
    cas: [
      { t: 'Cas type : le cèdre de la copropriété', x: 'Au cinquième étage, une résidente aperçoit deux masses blanches dans la cime. Elle les photographie et écrit au conseil syndical. Le syndic demande un devis, qui précise la hauteur, l’accès et le nombre de nids. Le **retrait des nids** a lieu en hiver, avec une affiche dans le hall et les fenêtres closes côté jardin.' },
      { t: 'Cas type : la villa fermée jusqu’à Pâques', x: 'Les propriétaires reviennent en avril et trouvent une file sur la terrasse. Trop tard pour un traitement d’hiver, pas pour agir : on isole la zone, on retire le nid encore chargé de poils, puis on programme un collier et un contrôle pour l’hiver suivant. Le jardinier devient le guetteur officiel.' },
      { t: 'Cas type : le chêne au-dessus du portique', x: 'Une toile est visible à portée de main d’un adulte, juste derrière la balançoire. Les parents ferment ce coin du jardin et résistent à l’envie de gratter avec une raclette. Un **exterminateur** équipé la décolle et la détruit : nid accessible, **dès 89 € TTC**.' },
      { t: 'Cas type : la terrasse d’un hôtel avant la saison', x: 'Le directeur prépare les tables et découvre une boule sèche dans le pin qui borde la terrasse. Même abandonnée, elle reste irritante. On déplace les chaises, on retire le nid avant l’arrivée des premiers clients et l’attestation rejoint le classeur de l’établissement.' },
      { t: 'Cas type : la branche qui passe la clôture', x: 'Le pin est chez le voisin du dessus, la branche surplombe votre patio. En terrain étagé, le cas se présente vite. L’arbre reste le sien : proposez-lui les photos et un devis à son nom. Une réponse écrite évite les malentendus, et le conciliateur de justice peut aider si le dialogue se bloque.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Saint-Cloud : copropriété, villa, jardin public ou domaine, à chacun son rôle',
    paras: [
      '**En copropriété**, situation d’une large part des Clodoaldiens, le jardin est commun et sa dépense aussi. Un copropriétaire ne commande pas seul le traitement d’un arbre qui appartient à tous : il saisit le syndic, photos en main. Le mieux reste d’en parler avant l’hiver, lors de l’assemblée, avec un devis déjà établi. Un syndic prévenu en mars travaille dans l’urgence, un syndic prévenu en octobre choisit sa date.',
      '**Dans une maison**, le propriétaire du terrain s’occupe de ses arbres. L’ARS Île-de-France recommande de confier un arbre privé à une entreprise spécialisée. Vous louez ? Prévenez le bailleur par écrit, datez votre envoi et demandez-lui qui commande. L’ADIL des Hauts-de-Seine peut vous renseigner sur la répartition des frais si le bail n’est pas clair.',
      '**Dans l’espace public**, la commune gère ses squares, et le Domaine national a son propre gestionnaire. Le décret du **25 avril 2022** (n° 2022-686) a inscrit les deux processionnaires sur la liste des espèces dont la prolifération nuit à la santé humaine. Il ouvre la voie à des mesures fixées par le préfet, que le maire fait appliquer. L’ARS insiste sur le but recherché : diminuer le risque pour les habitants, pas faire disparaître des insectes indigènes.',
    ],
  },
  faq: [
    { q: 'Les chenilles du bois de Boulogne peuvent-elles gagner Saint-Cloud ?', a: 'Les chenilles, non ; les papillons, c’est envisageable. Une femelle de l’espèce du pin peut couvrir quelques kilomètres selon le ministère de l’Agriculture. La Seine n’est donc pas une barrière. Rien ne permet cependant de dire d’où vient le nid de votre jardin.' },
    { q: 'Que faire si je vois un nid dans le Domaine national de Saint-Cloud ?', a: 'Éloignez-vous, notez l’allée ou la grille la plus proche et signalez-le au personnel ou au gestionnaire du domaine. Nous n’intervenons sur un site public qu’à la demande de celui qui le gère. N’utilisez ni bâton ni appareil tenu à bout de bras sous la branche.' },
    { q: 'Quel est le prix pour un cèdre ou un pin de copropriété ?', a: 'Un nid en hauteur retiré à la perche coûte **149 € TTC**. En copropriété, le nombre d’arbres et de nids conduit à un devis gratuit, plus juste qu’un forfait. Le détail des critères se lit sur la page [prix chenilles processionnaires](/tarifs/chenilles-processionnaires).' },
    { q: 'Comment faire voter un traitement en assemblée générale ?', a: 'Envoyez au syndic une demande d’inscription à l’ordre du jour avec les photos et un devis par arbre. Proposez un budget de contrôle annuel plutôt qu’une dépense isolée. En cas de danger immédiat, demandez-lui par écrit ce qu’il peut décider sans attendre l’assemblée.' },
    { q: 'J’ai une parcelle aux jardins familiaux : mes légumes sont-ils consommables ?', a: 'Le dépliant de l’ARS conseille de laver fruits et légumes quand des arbres infestés se trouvent à proximité. Lavez-les à grande eau, avec des gants si vous avez vu des chenilles sur la parcelle. En cas de symptôme après un repas, appelez le centre antipoison au **01 40 05 48 48**.' },
    { q: 'Une file descend un escalier public : qui doit agir ?', a: 'La mairie, puisque le passage est public. Indiquez les deux rues reliées par l’escalier et l’heure de votre photo. En attendant, changez d’itinéraire, surtout avec un animal ou une poussette, et ne tentez pas de pousser les chenilles vers un massif.' },
    { q: 'Votre matériel passe-t-il dans un jardin accessible par des marches ?', a: 'La perche est télescopique : elle ne demande pas de faire entrer un véhicule dans le jardin. Décrivez-nous la largeur du passage et le nombre de marches. Si une nacelle est nécessaire, sa faisabilité est étudiée dans le devis.' },
    { q: 'À quelle date faut-il inspecter un pin à Saint-Cloud ?', a: 'Un jour lumineux entre décembre et janvier. Les nids définitifs sont formés depuis les premiers froids et les chenilles s’y trouvent encore. Faites le tour complet, puis montez d’un étage si vous le pouvez : une cime se lit mieux d’en haut.' },
    { q: 'Un ballon blanc dans un tilleul ou un platane, est-ce une processionnaire ?', a: 'Pas l’une des deux espèces traitées ici : la première vit sur les pins et parfois les cèdres, la seconde sur les chênes. Envoyez-nous l’image. Il peut s’agir d’un nid de frelons, sujet de notre page [frelons à Saint-Cloud](/destruction-nid-frelon/saint-cloud).' },
    { q: 'Ma maison reste inoccupée l’hiver : comment surveiller les arbres ?', a: 'Demandez deux photos à une personne de confiance, l’une en décembre, l’autre en février, prises toujours du même endroit. Si une masse blanche apparaît, nous établissons le prix à distance. Le traitement peut avoir lieu en votre absence, avec votre accord écrit et un accès au jardin.' },
    { q: 'Le poil urticant traverse-t-il les vêtements ?', a: 'Un vêtement long limite l’exposition, l’ARS le recommande près des arbres touchés. Il se charge toutefois de poils : enlevez-le sans le secouer et lavez-le aussitôt. Notre équipe porte une combinaison dédiée, pas une simple veste de jardin.' },
    { q: 'Combien de temps durent les démangeaisons ?', a: 'De dix à dix-huit jours pour les symptômes cutanés, d’après l’ARS d’Auvergne-Rhône-Alpes. Un médecin ou un pharmacien vous conseillera pour les soulager. Une gêne respiratoire ou un gonflement du visage ne se surveille pas à la maison : composez le **15** ou le **112**.' },
    { q: 'Mon œil pique après un passage sous un chêne, est-ce lié ?', a: 'C’est possible, et cela demande un avis médical. L’ARS Île-de-France mentionne des conjonctivites et des lésions graves lorsqu’un poil se loge dans l’œil. Ne frottez pas, lavez-vous les mains et consultez sans tarder en précisant l’heure et le lieu de l’exposition.' },
    { q: 'Peut-on tailler soi-même la branche qui porte le nid ?', a: 'Nous le déconseillons. La chute ouvre le nid et disperse les poils sur celui qui tient l’outil. Une branche haute ajoute le risque de tomber. L’**échenillage** se fait avec une protection complète, et le rameau coupé part avec le nid.' },
    { q: 'Faut-il traiter aussi les arbres voisins sans nid ?', a: 'Non, on les surveille. Un retrait n’a de sens que s’il y a un nid. En revanche, un piège à phéromones posé l’été aide à limiter les pontes, et un nichoir profite à tous les arbres du jardin. Nous vous indiquons ceux qu’il faudra recontrôler.' },
    { q: 'Quelle différence entre un écopiège et un piège à phéromones ?', a: 'Le premier entoure le tronc et arrête les chenilles du pin au moment où elles descendent. Le second attire les papillons mâles en été. L’un protège votre pelouse cette année, l’autre vise la génération suivante. Un traitement complet peut associer les deux, avec le décrochage en première étape. Aucun des deux ne remplace le retrait des nids.' },
    { q: 'Intervenez-vous pour un foyer, un Ehpad ou un bureau de Saint-Cloud ?', a: 'Oui, sur demande du gestionnaire et après échange sur les lieux à protéger. Nous adaptons l’heure à la vie du site : visites, sorties au jardin, livraisons, pauses. Un périmètre est fermé pendant le traitement et l’attestation précise les arbres concernés.' },
    { q: 'Une école peut-elle vous demander un contrôle de ses arbres ?', a: 'La demande doit venir du gestionnaire du site : la commune ou l’autorité compétente pour un établissement public, la direction pour un établissement privé. Le ministère de la Santé cite d’ailleurs la cour d’école parmi les lieux où une destruction peut être imposée.' },
    { q: 'Et si j’habite Garches, Suresnes, Sèvres ou Rueil ?', a: 'Nous y venons aussi. Ces communes bordent Saint-Cloud, avec Marnes-la-Coquette, Ville-d’Avray et, sur l’autre rive, Boulogne-Billancourt. Pour la voisine du nord-ouest, consultez [chenilles processionnaires à Rueil-Malmaison](/chenilles-processionnaires/rueil-malmaison).' },
    { q: 'Qui vous joindre un jour férié pour une urgence ?', a: 'Le même numéro que d’habitude : 07 68 07 72 19, ou WhatsApp pour les photos. Nous travaillons sept jours sur sept. Dites en premier s’il y a des enfants, un animal ou un passage fermé, puis donnez l’adresse et la hauteur estimée du nid.' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_SC, INSEE_SC, PARIS_CHENILLES, IGN_BDFORET, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, WIKI_PIN, WIKI_CHENE, SENAT_DECRET],
  blocs: {
    essentiel: {
      titre: 'Saint-Cloud et les chenilles processionnaires : sept repères avant d’agir',
      points: [
        '**Le voisinage** : les deux espèces sont signalées au bois de Boulogne par la Ville de Paris.',
        '**Les arbres concernés** : pins, parfois cèdres, et chênes ; pas les tilleuls ni les fruitiers.',
        '**La saison des pins** : contrôle en décembre, retrait avant la descente de fin d’hiver.',
        '**La saison des chênes** : vigilance d’avril à juillet, retrait tant que les chenilles sont au nid.',
        '**Les prix** : dès 89 € TTC, 149 € TTC à la perche, devis gratuit en copropriété.',
        '**Le décideur** : syndic, propriétaire, mairie ou gestionnaire du domaine, selon le terrain.',
        '**La garantie** : un an sur les arbres traités.',
      ],
    },
    barometre: 'Aucune de nos sources ne compte les nids clodoaldiens, et nous n’en inventons pas le nombre. Les surfaces vertes viennent de Wikipédia, les logements de l’Insee, la situation du bois de Boulogne de la Ville de Paris. Les particularités de l’espèce des parcs et des bois sont décrites dans [la processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
    interventionNote: 'Un exemple réel, filmé à Versailles : un pin et des cèdres débarrassés de leurs nids à la perche télescopique, sans engin sur la pelouse. Un jardin de résidence en pente, à Saint-Cloud, se prête bien à ce travail depuis le sol.',
    methodes: {
      titre: 'Nos méthodes contre les chenilles processionnaires à Saint-Cloud, du patio au grand cèdre',
      intro: 'La même colline réunit des patios minuscules et des arbres de parc. Le traitement se compose avec l’espace disponible, la saison et l’espèce.',
      items: [
        { t: 'Décrocher les nids', x: 'À la main quand ils sont bas, à la perche quand ils sont hauts. C’est le cœur du traitement et le seul moyen de faire disparaître la réserve de poils.' },
        { t: 'Décoller les toiles', x: 'Sur le chêne, la soie adhère à l’écorce. Le technicien la retire avec les chenilles, comme l’explique [l’article sur le retrait manuel](/blog/nid-processionnaire-du-chene-retrait-manuel).' },
        { t: 'Intercepter la descente', x: 'Un écopiège ceinture le pin ou le cèdre avant la fin de l’hiver. Il se justifie quand la cime est trop haute pour être nettoyée entièrement.' },
        { t: 'Troubler la reproduction', x: 'Des capsules de phéromones attirent les mâles dans un piège pendant l’été. Moins d’accouplements, moins de pontes sur vos arbres.' },
        { t: 'Inviter les prédateurs', x: 'Mésanges le jour, chauves-souris la nuit : un nichoir et un gîte trouvent facilement leur place dans un jardin de copropriété.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi les Clodoaldiens peuvent nous confier leurs arbres envahis de chenilles processionnaires',
      items: [
        { t: 'Un diagnostic honnête', x: 'Si l’arbre n’est ni un pin, ni un cèdre, ni un chêne, nous vous le disons dès la photo reçue.' },
        { t: 'Un devis utilisable en assemblée', x: 'Arbre par arbre, avec la hauteur et le nombre de nids : chacun comprend ce qu’il vote.' },
        { t: 'Un équipement qui passe partout', x: 'La perche franchit un escalier ou un couloir, là où un engin resterait dans la rue.' },
        { t: 'Le respect du jardin', x: 'Retrait mécanique, massifs contournés, nids détruits et non laissés au sol.' },
        { t: 'Des tarifs publics', x: '89 € TTC et 149 € TTC pour les deux cas courants, annoncés avant l’intervention.' },
        { t: 'Une équipe joignable', x: 'Au téléphone comme sur WhatsApp, tous les jours, y compris le week-end.' },
      ],
    },
    attente: {
      titre: 'Nid repéré à Saint-Cloud : les précautions à prendre avant notre venue',
      faire: [
        'Prévenir **le gardien et les voisins** du dessus et du dessous.',
        'Déplacer **la table et les fauteuils** placés sous l’arbre.',
        'Fermer **les fenêtres** exposées, surtout les chambres.',
        'Porter **des manches longues** pour récupérer un objet indispensable.',
        'Préparer **le code et le plan d’accès** au jardin.',
      ],
      eviter: [
        'Couper **la branche** depuis un balcon.',
        'Utiliser **un nettoyeur à pression** sur le tronc.',
        'Écraser **une procession** dans un escalier.',
        'Laisser **des vêtements ou des draps** sécher à côté.',
        'Jeter un nid ancien **avec les déchets verts**.',
      ],
      note: 'Pour préparer l’année suivante, notre article sur [le traitement et la prévention](/blog/chenilles-processionnaires-traitement-prevention) suit les mois un par un.',
    },
    tarifsIntro: 'Le prix d’un traitement à Saint-Cloud se décide sur trois éléments visibles en photo : la hauteur du nid, le nombre de nids et l’espèce. L’accès au jardin, par des marches ou un passage étroit, est examiné en même temps. Vous connaissez le montant avant notre déplacement.',
    garantie: {
      titre: 'Ce que garantit notre traitement des chenilles à Saint-Cloud pendant un an',
      paras: [
        'Un arbre traité est couvert pendant un an. Un nid y est de nouveau visible ? Transmettez la photo et la date, nous revenons vers vous et appliquons les conditions du devis. En copropriété, gardez l’attestation avec les documents de l’immeuble, pour que le prochain conseil syndical la retrouve.',
        'La proximité de grands espaces boisés oblige à rester modeste : personne ne peut empêcher un papillon de traverser la Seine ou le parc. La garantie porte sur notre travail, la vigilance de décembre porte sur le reste, et les deux se complètent.',
      ],
    },
    pros: {
      titre: 'Syndics, hôtels, bureaux et établissements de Saint-Cloud : anticiper la saison des chenilles',
      intro: 'L’Insee recense quatre hôtels dans la commune et une forte part d’appartements. Pour ces sites, le jardin est un argument, à condition de pouvoir s’y asseoir.',
      items: [
        { t: 'Syndics et conseils syndicaux', x: 'Demandez le devis en octobre, votez, puis placez le traitement en hiver, une fois les nids formés. Le calendrier de l’insecte devient celui de la résidence.' },
        { t: 'Hôtels et restaurants', x: 'La terrasse se contrôle avant l’ouverture de saison, avec un second regard sur les chênes en mai. Un client gêné par des démangeaisons ne fait pas la différence avec une piqûre.' },
        { t: 'Sièges et bureaux', x: 'Un parking planté ou un patio entre deux bâtiments : nous planifions en dehors des heures d’affluence. Voir [nos services aux professionnels](/professionnels).' },
        { t: 'Ehpad et foyers', x: 'Les résidents profitent du jardin aux premiers beaux jours, au moment où les chenilles descendent. Le contrôle se fait donc avant, en plein hiver.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les chenilles processionnaires dans un jardin ou une résidence de Saint-Cloud',
      items: [
        { t: 'Nommer un guetteur', x: 'Gardien, jardinier ou voisin du dernier étage : une personne regarde les cimes en décembre et envoie ses photos.' },
        { t: 'Recenser les arbres concernés', x: 'Pins et cèdres d’un côté, chênes de l’autre. La liste tient sur une feuille et sert chaque année.' },
        { t: 'Réserver l’hiver', x: 'Un traitement programmé tôt évite de courir après les chenilles en mars.' },
        { t: 'Surveiller les vieux nids', x: 'Leurs poils restent actifs plusieurs années. Mieux vaut les faire enlever que les laisser se défaire au vent.' },
        { t: 'Penser aux oiseaux', x: 'Des nichoirs à mésanges, à l’image de ceux du bois de Boulogne, complètent le dispositif.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Saint-Cloud (92210) : protéger d’abord, traiter ensuite',
      paras: [
        'Quelqu’un respire mal ou son visage gonfle : **15**, **112**, ou **114** pour une personne sourde ou malentendante. Votre animal salive et sa langue change d’aspect : vétérinaire, tout de suite. Personne n’est touché : fermez le passage, prenez une photo, et vous avez déjà fait le plus utile.',
        'Appelez ensuite le **07 68 07 72 19**. Notre **société de lutte contre les chenilles processionnaires** évalue l’**urgence**, vous donne les consignes et le prix, puis convient d’un passage. Un **exterminateur** équipé vient pour l’arbre, jamais à la place d’un médecin.',
      ],
    },
    mairieNote: 'Un square, un escalier public ou un arbre de rue relève de la mairie de Saint-Cloud ; le parc relève du gestionnaire du Domaine national. Donnez un repère précis et une photo. L’ARS Île-de-France rappelle qu’un dispositif national de signalement existe également.',
  },
}
export default fiche
