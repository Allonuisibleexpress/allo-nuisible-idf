// Chenilles processionnaires à Corbeil-Essonnes : refonte des pages chenilles par ville (23/12/2026).
// Faits sur la ville : geo.api.gouv.fr (91100 : 54 471 habitants, 11,02 km², 4 941 hab/km²), Insee RP 2023 (dossier complet 91174),
// dossier maquettes/outils/derat-blocs/dossiers/corbeil-essonnes.txt (extrait Wikipédia : fusion de Corbeil et d’Essonnes en 1951,
// confluent de la Seine et de l’Essonne, 6,8 km de fleuve, deux ponts, six îles, seize ponts sur la rivière, crête et pente abrupte au
// sud, dix-neuf quartiers, Tarterêts et Coquibus au nord de la voie ferrée, Montconseil, l’Ermitage, Pressoir-Prompt, Bas-Coudray,
// Chantemerle, la Nacelle, Robinson, Moulin-Galant, bois classés de la rive droite, gares, communes limitrophes), OpenStreetMap via la
// fiche (parc Aimé-Césaire, parc Chantemerle, squares Dalimier, Aristide-Briand et Saint-Léonard), IGN BD Forêt V2 (0 ha), photos (bras de
// l’Essonne à Chantemerle, parc Robinson, tours des Tarterêts, voie verte de la Seine, gare de Moulin-Galant).
// Écartés : entreprises et usines nommées, hôpital, rang démographique, essences des parcs et des bois (absentes du dossier), nombre de
// logements sociaux de 2009 (chiffre manquant dans l’extrait), emplacement des squares nommés par OpenStreetMap.
// Commune limitrophe avec page chenilles : Évry-Courcouronnes.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('91174', 'Corbeil-Essonnes')
const WIKI_CORBEIL = wiki('Corbeil-Essonnes', 'hydrographie, relief, quartiers, gares')
const INSEE_CORBEIL = { label: 'Insee, dossier complet, Corbeil-Essonnes (91174) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91174' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Deux rivières, six îles, une crête, dix-neuf quartiers : Corbeil-Essonnes se découvre en changeant sans cesse de rive et de niveau. Les chenilles processionnaires, elles, ne connaissent que deux adresses, le pin et le chêne. Qu’il pousse dans une cour d’immeuble, un jardin de Moulin-Galant ou au bord de l’eau, nous retirons les nids de votre arbre et préparons la saison suivante.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Corbeil-Essonnes (91100), sur les deux rives de la Seine',
    paras: [
      'Il a fallu attendre **1951** pour que Corbeil, la ville du fleuve, et Essonnes, la ville de la rivière, ne fassent plus qu’une. **54 471 habitants** (Insee) y vivent aujourd’hui sur 11,02 km². Wikipédia y compte **dix-neuf quartiers**, découpés par l’eau, les voies ferrées et la nationale 7. Pour nous, cette géographie a une conséquence très concrète : d’un secteur à l’autre, on passe d’une cour d’immeuble à un parc de rivière, puis d’une tour à un pavillon adossé au talus.',
      'Les arbres suivent cette mosaïque. Selon l’IGN, dont la BD Forêt ne recense pas de forêt de pins à Corbeil-Essonnes, les pins ne forment ici aucun massif. Ceux que l’on y trouve sont dispersés, et le Département de la santé des forêts explique que l’espèce du pin s’installe justement sur ces sujets détachés du reste. Les **bois classés** de la rive droite, mentionnés par Wikipédia, posent une autre question : si des chênes s’y trouvent, l’espèce du chêne peut y vivre. Notre documentation ne le précise pas, nous ne l’affirmons donc pas.',
      'Depuis **Saint-Maurice** (94), notre **société de lutte contre les chenilles processionnaires** rejoint Corbeil-Essonnes chaque jour de la semaine, y compris en soirée et le week-end. Un nid que l’on peut atteindre du sol se traite dès **89 € TTC**. Le détail de nos interventions se trouve dans la rubrique [traitement des chenilles processionnaires](/services/chenilles-processionnaires). Un gros insecte à l’abdomen rayé patrouille dans le même arbre ? La page [frelons à Corbeil-Essonnes](/destruction-nid-frelon/corbeil-essonnes) vous sera plus utile.',
    ],
  },
  chiffres: [
    { valeur: '60,7 %', texte: 'des ménages de Corbeil-Essonnes sont locataires (Insee, 2023). Pour eux, la première démarche face à un nid n’est pas de choisir une entreprise, mais de prévenir la bonne personne, par écrit et avec une photo.', source: INSEE_CORBEIL },
    { valeur: '3 147', texte: 'ménages sont installés depuis moins de deux ans dans leur logement, soit 14,2 % (Insee, 2023). Quand on arrive au printemps, on ignore ce que les arbres de la cour portaient en hiver : posez la question au gardien.', source: INSEE_CORBEIL },
    { valeur: '6,8 km', texte: 'le parcours de la Seine dans la commune, avec deux ponts seulement (Wikipédia). Un papillon n’a pas besoin de pont : la femelle de l’espèce du pin couvre quelques kilomètres pour trouver où pondre.', source: WIKI_CORBEIL },
    { valeur: '30 à 45 jours', texte: 'entre la ponte et la naissance des chenilles du pin, d’après Wikipédia. Le nid que l’on remarque à Noël s’est donc préparé en silence depuis la fin de l’été.', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'Rivière, fleuve, tours et pavillons : cinq promenades à Corbeil-Essonnes sous l’angle des chenilles processionnaires',
    intro: 'Le meilleur outil de repérage reste une promenade, au bon mois. En voici cinq, choisies pour leurs décors opposés. Elles indiquent ce qui se vérifie sur place ; elles n’annoncent la présence d’aucun nid dans ces lieux.',
    zones: [
      {
        nom: 'Chantemerle, un bras d’Essonne sous les arbres',
        texte: 'Entre deux murets de pierre, un bras secondaire de l’**Essonne** glisse à l’ombre du parc de **Chantemerle**. Le lieu est frais, serré, très planté : la lumière n’y entre que par endroits. La processionnaire du pin préfère les cimes ensoleillées ; un conifère en bordure de clairière est donc plus exposé qu’un autre pris dans la masse. Pour les feuillus, approchez-vous assez pour reconnaître la feuille, pas davantage. En cas de chêne couvert de soie, reculez et prévenez la mairie, qui décide du traitement.',
        photo: photoVille('corbeil-essonnes', 'bras-chantemerle.jpg', 'Bras secondaire de l’Essonne entre deux murets de pierre, sous de grands arbres, dans le parc de Chantemerle à Corbeil-Essonnes', 'Le **bras de l’Essonne à Chantemerle** : sous un couvert aussi dense, c’est la lisière du parc, plus claire, qu’il faut observer en premier.', 'Poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_-_2020-08-26_-_IMG_1066.jpg'),
      },
      {
        nom: 'Robinson et la Nacelle, le quartier des îles',
        texte: 'Dans la plaine d’**Essonnes**, la rivière se dédouble plusieurs fois et dessine des îles, dont trois dans le seul secteur de **Robinson**. Le parc du même nom aligne allées et pelouses bordées d’arbres, près du stade. Terrain plat, sol meuble, soleil : si une procession devait descendre d’un pin voisin, elle trouverait vite où s’enterrer. Après une descente, laissez la zone tranquille, ballon et râteau compris : les poils persistent là où les chenilles se sont enfouies. Dans les jardins de la **Nacelle**, la même prudence vaut pour les plates-bandes.',
        photo: photoVille('corbeil-essonnes', 'robinson.jpg', 'Une allée et des pelouses bordées d’arbres dans le parc Robinson à Corbeil-Essonnes', 'Le **parc Robinson**, son allée claire et ses arbres espacés : un décor où une file de chenilles se repère de loin, si l’on regarde le sol.', 'Poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_-_2015-07-18_-_IMG_0068.jpg'),
      },
      {
        nom: 'Les Tarterêts et les Coquibus, au nord des voies',
        texte: 'Au-delà de la voie ferrée se dressent les grands ensembles construits après la guerre, les **Tarterêts** à gauche de la nationale 7, puis les **Coquibus**, mi-habitations mi-activités. Ici, un même arbre est vu par cent fenêtres et appartient à un seul gestionnaire. Le danger, c’est que chacun pense que le voisin a déjà prévenu. Un message court au bailleur, avec le nom de l’allée et une image, vaut mieux que cinquante conversations au pied de la tour. Le traitement peut ensuite couvrir tous les arbres concernés.',
        photo: photoVille('corbeil-essonnes', 'tarterets.jpg', 'Les tours du quartier des Tarterêts à Corbeil-Essonnes', 'Les **tours des Tarterêts** au bord d’un terrain de sport : un signalement par bâtiment suffit, à condition que quelqu’un l’envoie.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_Les_Tarter%C3%AAts.JPG'),
      },
      {
        nom: 'La voie verte, du centre au Bas-Coudray',
        texte: 'En amont du pont de l’Armée-Patton, une **voie verte** suit la rive gauche de la Seine sous une voûte de feuillage. Plus au sud, le **Bas-Coudray** épouse une boucle du fleuve. On y croise des coureurs, des poussettes, des chiens. Au printemps, une règle de partage s’impose : l’arbre colonisé se contourne, la soie ne se touche pas, et la laisse se raccourcit. Le vent peut porter les poils au-delà du chemin ; si les yeux piquent, ne les frottez pas, rincez vos mains et rentrez.',
        photo: photoVille('corbeil-essonnes', 'voie-verte.jpg', 'La voie verte sous les arbres au bord de la Seine à Corbeil-Essonnes', 'La **voie verte de la Seine** : large, sans talus, elle laisse la place de s’écarter d’un tronc couvert de soie sans rebrousser chemin.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_verte_en_bord_de_Seine_%C3%A0_Corbeil_rive_gauche_en_amont_du_pont_Patton.jpg'),
      },
      {
        nom: 'Moulin-Galant, Montconseil et la crête',
        texte: 'Au sud, la petite **gare de Moulin-Galant** ouvre sur un secteur proche de Villabé, au bord de l’Essonne. De l’autre côté de la nationale 7, **Montconseil**, l’**Ermitage** et le **Pressoir-Prompt** occupent la hauteur ; Wikipédia signale une pente de quarante mètres de dénivelé sur deux cents mètres de long. Un arbre planté dans un tel talus présente deux hauteurs : modeste vue d’en haut, imposante vue d’en bas. Envoyez-nous les deux photos. Le choix entre perche et nacelle, donc le prix, en dépend.',
        photo: photoVille('corbeil-essonnes', 'gare-moulin-galant.jpg', 'Le bâtiment de la gare de Moulin-Galant à Corbeil-Essonnes', 'La **gare de Moulin-Galant** sur son talus : dans un terrain en pente, le pied de l’arbre peut se trouver bien plus bas que votre terrasse.', 'Poudou99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Moulin-Galant_-_20131111_134705.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles du pin, chenilles du chêne : le guide en images pour les habitants de Corbeil-Essonnes',
    intro: 'Vous venez d’emménager et vous ne connaissez pas encore vos arbres ? Commencez par les feuilles, puis cherchez la soie. Ces quatre photos couvrent les scènes que l’on peut rencontrer dans l’année. En cas d’hésitation avec un autre insecte, passez par [notre guide d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'La colonne qui quitte le pin',
        texte: 'Fin d’hiver, début de printemps : une chenille ouvre la marche, les autres la suivent, tête contre queue. Leur corps brun porte des taches rougeâtres. L’ARS d’Auvergne-Rhône-Alpes recommande de ne pas balayer, tondre ni déplacer cette colonne. Le spectacle fascine les enfants, qui s’accroupissent pour mieux voir : c’est justement ce qu’il faut empêcher. Filmez debout, de loin, puis envoyez-nous la séquence avec une vue de l’arbre.',
        photo: { ...PH_PROCESSION, legende: 'Une **colonne de chenilles du pin** : dans une cour de Corbeil-Essonnes, on ferme le passage et l’on attend, sans balai ni seau.' },
      },
      {
        nom: 'La lanterne de soie du pin',
        texte: 'Elle brille au soleil bas de janvier, tout au bout d’une branche. À l’intérieur, les chenilles passent la saison froide serrées les unes contre les autres et y accumulent la chaleur. Le ministère de l’Agriculture parle d’un « véritable radiateur solaire ». Depuis le troisième de leurs cinq stades, elles portent déjà des poils urticants. Un nid d’hiver n’est donc pas une réserve endormie que l’on pourrait décrocher en gants de jardinage.',
        photo: { ...PH_NID_PIN, legende: 'Une **lanterne de soie sur un pin** : à Corbeil-Essonnes, le mois de janvier est le bon moment pour lever la tête dans les cours d’immeuble.' },
      },
      {
        nom: 'Le manchon du chêne',
        texte: 'Sur un chêne, la soie entoure le bois au lieu de pendre dans le vide. Les chenilles y vivent, puis y tissent leurs cocons. L’œuf pondu en juillet passe l’hiver sur l’arbre et n’éclot qu’au printemps suivant, d’après Wikipédia : inutile de chercher un nid du chêne en décembre, sauf un ancien. Celui-là mérite pourtant un signalement, puisque ses poils restent irritants plusieurs années (ARS Île-de-France).',
        photo: { ...PH_CHENE_NID, legende: 'Un **nid du chêne en pleine activité** : dans un jardin au bord de l’Essonne, on l’observe entre avril et juillet, jamais à main nue.' },
      },
      {
        nom: 'Le cortège qui reste sur l’arbre',
        texte: 'Même famille, autre comportement : les chenilles du chêne ne vont pas au sol pour s’enterrer (ARS d’Auvergne-Rhône-Alpes). Leur cortège longe l’écorce, parfois à hauteur de poussette. La Ville de Paris juge ces processions rares au sol : pour elle, le risque vient surtout du vent et des nids. Pour connaître cette espèce en détail : [la processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_TRONC, legende: 'Un **cortège de chenilles du chêne** : sur la rive boisée d’une rivière, un tronc ainsi couvert impose de faire un détour.' },
      },
    ],
  },
  local: {
    titre: 'Vivre entre Seine et Essonne avec les chenilles processionnaires : ce qui change à Corbeil-Essonnes',
    paras: [
      'Première particularité, l’**eau partout**. Elle ne nourrit pas les chenilles, mais elle crée des berges dégagées, des ponts, des îles, donc des arbres bien en vue. Wikipédia recense seize ponts sur l’Essonne dans la commune : chacun est un bon poste d’observation, à hauteur de branches. Traversez-en un en décembre, jumelles ou téléphone en main. Vous verrez dans les jardins de rive ce que leurs occupants, trop près du tronc, ne distinguent pas.',
      'Deuxième particularité, une ville qui **bouge**. Un ménage sur sept occupe son logement depuis moins de deux ans, d’après l’Insee, et **39,1 %** des ménages sont composés d’une seule personne. Le savoir transmis entre voisins (« attention, ce pin-là en a tous les ans ») se perd facilement. Une note dans le hall, une ligne dans le livret d’accueil d’une résidence, un mot lors d’un état des lieux de jardin : ces petites informations évitent la mauvaise surprise de mars.',
      'Troisième particularité, le **relief**. Entre la vallée et la crête, un nid peut se trouver à hauteur de fenêtre pour l’un et à quinze mètres pour l’autre. Sur un terrain en pente, les chenilles descendues d’un arbre peuvent finir chez le voisin du dessous. Celui qui trouve la procession n’est pas forcément celui qui possède l’arbre. Avant toute dispute, remontez ensemble la file jusqu’au tronc, sans la toucher : la réponse est au bout.',
      'Enfin, les **animaux**. Chien de la voie verte, chat du jardin, cheval de passage : l’ARS Île-de-France cite les trois. Une langue qui gonfle après une promenade sous les pins conduit droit chez le vétérinaire. Portez des gants pour manipuler l’animal, comme le demande l’ARS. Si le cabinet est fermé, le 02 40 68 77 40 et le 04 78 87 10 40, centres antipoison vétérinaires, prennent les appels toute la semaine entre 8 h 30 et minuit.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Corbeil-Essonnes (91100) : les étapes, côté client et côté technicien',
    etapes: [
      { t: 'Côté client : décrire', x: 'Envoyez deux images et une phrase : « pin de six mètres, trois nids, cour intérieure, accès par un portail étroit ». Nous répondons avec l’espèce probable, la méthode et le prix. Point de départ : **89 € TTC** si le nid est accessible, **149 € TTC** avec la perche télescopique. Tout le reste passe par un devis gratuit.' },
      { t: 'Côté client : autoriser', x: 'Le traitement d’un arbre commun suppose l’accord de celui qui le gère. Si vous êtes locataire, transmettez notre réponse à votre bailleur : il a tout pour décider. Si vous êtes propriétaire, votre validation suffit et nous fixons un créneau.' },
      { t: 'Côté technicien : neutraliser', x: 'Combinaison fermée, gants, masque, lunettes. Les nids sont retirés l’un après l’autre, puis détruits de manière sécurisée. Sur un pin dont une partie reste trop haute, un **écopiège** est placé autour du tronc avant la descente. Sur un chêne, la soie est décollée de l’écorce.' },
      { t: 'Côté technicien : transmettre', x: 'Vous apprenez quels secteurs laisser au repos, quand poser un piège à phéromones, où fixer un **nichoir à mésanges**. Une garantie d’**un an** accompagne le traitement, et les gestionnaires d’immeuble reçoivent leur attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Corbeil-Essonnes (91100) : situations types et réponses',
    cas: [
      { t: 'Vous louez un rez-de-jardin et le pin est à vous de vue seulement', x: 'Situation type : l’arbre est dans la partie privative, mais la résidence l’entretient. On vérifie d’abord le bail et le règlement. Le locataire envoie la photo, le gestionnaire commande, nous retirons le nid. Pendant ce temps, la porte-fenêtre reste fermée et le salon de jardin est rentré.' },
      { t: 'Vous trouvez des chenilles sur la berge derrière chez vous', x: 'Situation type d’une maison de rivière : la procession sort du jardin et longe l’eau. On ne la pousse pas dans l’Essonne. On cherche l’arbre de départ, on retire les nids encore en place, on ferme le portillon côté chemin pour éviter qu’un promeneur ne s’approche.' },
      { t: 'Vous gérez un immeuble récent avec des pins en bac', x: 'Situation type d’une cour-jardin : le conifère est petit, le nid à hauteur de main, la crèche au rez-de-chaussée. Le traitement est simple mais le lieu est sensible. Nous venons quand la cour est vide et nous indiquons au gestionnaire les surfaces à condamner.' },
      { t: 'Vous avez coupé la branche vous-même', x: 'Situation type d’un samedi de février : la branche est au sol, le nid s’est ouvert, les avant-bras brûlent. Rentrez, douchez-vous, lavez les vêtements, surveillez votre respiration. Ne touchez plus à rien. L’exterminateur prend la suite, en tenue, pour ce qui reste au sol et dans l’arbre.' },
      { t: 'Vous dominez un chêne depuis la crête', x: 'Situation type des hauteurs : la cime arrive au niveau du balcon et la soie se voit de près. Le retrait se prépare depuis le bas du talus, avec un devis sur photo. Jusqu’au traitement, on ferme de ce côté quand le vent souffle vers la façade.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, bailleur, syndic, commune : qui prend en charge un nid de chenilles processionnaires à Corbeil-Essonnes ?',
    paras: [
      'Avec **13 453 ménages locataires** contre 8 315 propriétaires occupants (Insee, 2023), la question revient à chaque nid. Commencez par situer l’arbre. Pelouse, parking ou cour de la résidence : il dépend du bailleur ou de la copropriété, à qui revient la commande du traitement. Jardin loué avec la maison : le bail et l’état des lieux donnent des indices sur l’entretien prévu, sans toujours trancher.',
      'Dans le doute, écrivez. Un courriel ou une lettre datée, trois photos, une description du risque (passage d’enfants, chambre toute proche) : cela suffit pour poser le problème. Attendez la réponse avant de commander un traitement. Si elle ne vient pas ou ne vous convient pas, l’**ADIL** peut vous orienter, puis un **conciliateur de justice** peut réunir les parties. Entre voisins de jardin, la même méthode évite bien des fâcheries : montrer, proposer une date, partager le contact d’une entreprise spécialisée.',
      'La **commune** garde la main sur ses rues, ses squares, ses parcs et ses écoles. Elle peut nommer un référent, comme l’intercommunalité, selon l’ARS Île-de-France. Le cadre national vient du décret n° 2022-686, pris en avril 2022 : l’espèce du pin et celle du chêne sont reconnues comme nuisibles à la santé humaine lorsqu’elles prolifèrent, et le préfet arrête les mesures utiles. Une question sur les règles en vigueur à Corbeil-Essonnes ? La mairie est l’interlocuteur qui peut y répondre.',
    ],
  },
  faq: [
    { q: 'Je viens d’emménager à Corbeil-Essonnes : comment savoir si mes arbres sont à risque ?', a: 'Cherchez d’abord si vous avez un pin, un cèdre ou un chêne ; les autres arbres ne sont pas concernés. Demandez ensuite au précédent occupant ou au gardien s’il y a déjà eu des nids. Enfin, contrôlez les branches en décembre et les troncs de chêne en avril.' },
    { q: 'Mon bailleur ne répond pas : puis-je faire venir une entreprise moi-même ?', a: 'Pas sur un arbre qui ne vous appartient pas, sauf accord écrit de votre bailleur. Relancez par lettre datée avec les photos, et demandez conseil à l’ADIL. En attendant, fermez les fenêtres proches et gardez enfants et animaux à distance de l’arbre.' },
    { q: 'Les îles de l’Essonne sont-elles plus exposées que le centre-ville ?', a: 'Rien ne permet de l’affirmer : aucune donnée publique ne compare les quartiers. Ce qui compte, c’est l’arbre. Un pin isolé au centre d’une cour risque davantage d’être choisi qu’un saule au bord de l’eau, qui n’intéresse pas les processionnaires.' },
    { q: 'Une crue peut-elle éliminer les chenilles enterrées au bord de la Seine ?', a: 'Nous n’avons pas de source qui le démontre, et il vaut mieux ne pas compter dessus. Les chenilles cherchent un sol chaud et meuble, à quelques centimètres de profondeur. Le traitement utile reste le retrait des nids en hiver, avant qu’elles ne quittent l’arbre.' },
    { q: 'Que risque un jeune enfant qui a touché une chenille au parc ?', a: 'Il risque surtout une éruption qui démange, en une à douze heures d’après l’ARS d’Auvergne-Rhône-Alpes. Lavez-lui les mains, empêchez-le de se frotter les yeux, changez ses vêtements, douchez-le. Gêne respiratoire ou gonflement du visage : appelez le **15** ou le **112**.' },
    { q: 'Quel est le prix d’un traitement contre les chenilles à Corbeil-Essonnes ?', a: 'Il commence à **89 € TTC** pour un nid accessible. Comptez **149 € TTC** pour un nid en hauteur retiré à la perche télescopique. Grand arbre, nacelle ou plusieurs immeubles : nous chiffrons gratuitement. Tout est expliqué dans la page [prix chenilles processionnaires](/tarifs/chenilles-processionnaires).' },
    { q: 'Les arbres des Tarterêts dépendent-ils de la mairie ou du bailleur ?', a: 'Cela dépend de la parcelle : pelouse d’immeuble pour le bailleur, rue ou square pour la commune. Si vous ne savez pas, envoyez le même message aux deux, avec l’adresse la plus proche et la photo. Les gestionnaires connaissent les limites de leur terrain.' },
    { q: 'Mon jardin de Moulin-Galant touche celui du voisin, qui a un pin infesté : que faire ?', a: 'Montrez-lui le nid, il ne l’a peut-être jamais vu sous cet angle. Proposez une intervention commune si vous avez aussi un conifère. Sans réaction, écrivez-lui, puis sollicitez un conciliateur. Vous pouvez aussi signaler la situation à la mairie si des personnes sont exposées.' },
    { q: 'Faut-il éviter la voie verte au mois de mai ?', a: 'Non, mais ouvrez l’œil. En mai, la période des pins s’achève et celle des chênes bat son plein. Marchez au centre, tenez le chien en laisse, ne vous asseyez pas contre un tronc. Si vous sentez des picotements, éloignez-vous de l’arbre et rincez-vous au retour.' },
    { q: 'Mes fenêtres donnent sur un pin de la cour : le nid peut-il me gêner sans que je sorte ?', a: 'Oui, c’est possible : Santé.fr rappelle que les poils sont portés par le vent et peuvent agir sans contact direct. Aérez côté rue plutôt que côté cour, faites sécher le linge à l’intérieur, et transmettez une photo au gestionnaire de l’immeuble.' },
    { q: 'À quelle date poser un collier sur mon pin ?', a: 'Avant février, car l’ARS d’Auvergne-Rhône-Alpes voit les premières chenilles au sol dès ce mois-là. Janvier est donc une bonne échéance. Le collier doit entourer un tronc dégagé, sans branche basse qui touche le sol et offrirait une autre sortie.' },
    { q: 'Les processionnaires s’attaquent-elles aux thuyas et aux sapins de jardin ?', a: 'Nos sources citent surtout les pins, puis les cèdres et, en dernier choix, d’autres conifères. Un thuya n’est pas une cible habituelle. Si vous voyez une boule blanche dans un arbre à aiguilles, peu importe son nom : photographiez-la et demandez-nous un avis.' },
    { q: 'J’ai jeté un nid dans un sac : que dois-je en faire maintenant ?', a: 'Fermez le sac, ne le comprimez pas et laissez-le dehors, hors d’atteinte des enfants et des animaux. Lavez-vous, changez de tenue, puis contactez-nous avec une photo. Ne le videz pas au compost et ne le brûlez pas.' },
    { q: 'Une réaction aux yeux doit-elle inquiéter ?', a: 'Oui, elle justifie un avis médical rapide. Une conjonctivite peut survenir entre une et quatre heures après le contact, selon Santé.fr, et l’ARS Île-de-France évoque des lésions graves si un poil se loge dans l’œil. Ne frottez pas. Le centre antipoison répond au **01 40 05 48 48**.' },
    { q: 'Retirez-vous aussi les nids déjà vides ?', a: 'Oui, avec la même tenue et les mêmes gestes. Un nid abandonné n’abrite plus de chenilles, mais il conserve leurs poils, parfois plusieurs années. Dans une cour ou au-dessus d’un stationnement, le retirer supprime une source d’irritation que le vent réveillerait à chaque bourrasque.' },
    { q: 'Les chenilles du chêne peuvent-elles abîmer mon arbre ?', a: 'Elles en mangent les feuilles, et des pullulations peuvent durer quatre ou cinq ans selon Wikipédia. Aucune de nos sources ne dit qu’elles tuent l’arbre. Le motif principal du traitement reste votre santé et celle de vos proches, avant l’état du feuillage.' },
    { q: 'Est-il possible de regrouper plusieurs immeubles dans un même devis ?', a: 'Oui, et c’est la bonne façon de procéder. Un syndic ou un bailleur nous envoie la liste des adresses avec une photo par arbre. Le devis distingue les nids accessibles, ceux qui demandent la perche et les arbres à traiter en nacelle.' },
    { q: 'Les mésanges et les chauves-souris suffisent-elles à protéger un jardin ?', a: 'Non, elles limitent, elles ne suppriment pas. La mésange mange des chenilles, la chauve-souris attrape des papillons. Avec un nichoir et un gîte, vous mettez les chances de votre côté pour les années à venir, mais un nid déjà formé doit être retiré.' },
    { q: 'Quelles communes voisines de Corbeil-Essonnes desservez-vous ?', a: 'Toutes celles qui l’entourent. Au nord-ouest, voyez la page [chenilles à Évry-Courcouronnes](/chenilles-processionnaires/evry-courcouronnes). Nous allons aussi à Lisses, Villabé, Ormoy et au Coudray-Montceaux, ainsi que sur l’autre rive à Étiolles, Saint-Germain-lès-Corbeil, Saint-Pierre-du-Perray et Saintry-sur-Seine.' },
    { q: 'Une procession descend dans la cour un samedi soir : venez-vous ?', a: 'Oui, un traitement peut aussi se faire le samedi soir. Faites rentrer tout le monde, coupez l’accès à la cour, puis joignez le 07 68 07 72 19 ou WhatsApp en précisant « **urgence** ». Si la cour appartient à un bailleur, prévenez aussi son numéro d’astreinte s’il en existe un.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_CORBEIL,
    WIKI_CORBEIL,
    IGN_BDFORET,
    ARS_IDF,
    ARS_IDF_DEPLIANT,
    SANTE_FR,
    ARS_ARA,
    DSF_PIN,
    WIKI_PIN,
    WIKI_CHENE,
    PARIS_CHENILLES,
    SENAT_DECRET,
  ],
  blocs: {
    essentiel: {
      titre: 'Corbeil-Essonnes (91100) : les chenilles processionnaires résumées en sept lignes',
      points: [
        '**Un arbre à identifier** avant tout : pin, cèdre ou chêne.',
        '**Une photo à envoyer** à la bonne personne : bailleur, syndic, mairie ou nous.',
        '**Deux périodes de vigilance** selon l’ARS : janvier à mai sous les pins, avril à juillet sous les chênes.',
        '**Un seuil de prix** : 89 € TTC au plus bas, 149 € TTC à la perche, devis gratuit ensuite.',
        '**Une méthode sans insecticide** : retrait des nids, écopiège, phéromones.',
        '**Des animaux à protéger** : la langue d’un chien peut être gravement atteinte.',
        '**Un an de garantie** sur l’arbre traité, 7j/7 pour nous joindre.',
      ],
    },
    barometre: 'Nous avons écarté tout chiffre sans origine publique, et nous disons quand une information manque, par exemple sur les essences des bois de la rive droite. Les références sont listées après la dernière question. Pour situer votre observation dans l’année : [stades, poils et dangers des processionnaires](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Le geste se comprend mieux en vidéo : à Versailles, un de nos techniciens manie la perche télescopique dans un pin puis dans des cèdres, les pieds au sol. Vos arbres en terrain plat, à Robinson ou en cour d’immeuble, se prêtent à la même technique quand la hauteur le permet.',
    methodes: {
      titre: 'Perche, collier, piège, nichoir : quel traitement pour quel arbre à Corbeil-Essonnes ?',
      intro: 'Le bon outil dépend de trois informations que vous pouvez relever vous-même : l’espèce de l’arbre, la hauteur du premier nid, le mois de l’année.',
      items: [
        { t: 'Pin bas, en hiver', x: 'Retrait à la main par un technicien protégé, destruction du nid dans la foulée. C’est la configuration la plus rapide et la moins chère, idéale pour une cour ou un petit jardin.' },
        { t: 'Pin haut, en hiver', x: 'Échenillage à la perche télescopique, ou en nacelle si la cime l’exige. Les branches portant un nid sont descendues avec précaution, jamais jetées.' },
        { t: 'Pin inaccessible, avant février', x: 'Écopiège autour du tronc. Les chenilles descendent, rencontrent la gouttière et finissent dans le sac. On ne le touche pas ensuite : les chenilles qu’il contient restent urticantes.' },
        { t: 'Pin déjà touché, en été', x: 'Pièges à phéromones pour capturer les papillons mâles, puis contrôle au retour du froid. Ce traitement prépare l’année suivante, il ne soigne pas l’année en cours.' },
        { t: 'Chêne, d’avril à juillet', x: 'Élimination des nids sur l’écorce, en tenue intégrale. Nous réservons les colliers et les pièges à phéromones au pin. Le Bacillus thuringiensis, qui existe contre les jeunes chenilles, ne figure pas dans nos prestations.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de lutte contre les chenilles processionnaires change pour les habitants de Corbeil-Essonnes',
      items: [
        { t: 'Un dossier prêt pour le bailleur', x: 'Espèce, hauteur, méthode, prix : le locataire peut transmettre notre réponse telle quelle.' },
        { t: 'Un tarif lisible', x: 'Deux prix affichés pour les cas simples, un devis gratuit pour les autres.' },
        { t: 'Une réponse adaptée à la pente', x: 'Talus, crête ou berge : nous demandons les photos utiles avant de charger le matériel.' },
        { t: 'Des nids qui ne restent pas sur place', x: 'Retirés, enfermés, détruits. Rien n’est abandonné sur l’herbe.' },
        { t: 'Des conseils en français simple', x: 'Où ne pas marcher, quoi laver, quand regarder à nouveau.' },
        { t: 'Des horaires larges', x: 'Soirs et week-ends compris, pour les actifs comme pour les gestionnaires.' },
      ],
    },
    attente: {
      titre: 'Dans l’intervalle : protéger son foyer des chenilles processionnaires à Corbeil-Essonnes',
      faire: [
        'Afficher un mot dans le **hall** ou l’ascenseur.',
        'Garer la **voiture** ailleurs que sous l’arbre.',
        'Laver les **mains** des enfants au retour du parc.',
        'Couvrir le **bac à sable** et rentrer les jouets.',
        'Préparer l’**accès** : code, clé du portail, place pour le matériel.',
      ],
      eviter: [
        'Installer une **échelle** contre le tronc.',
        'Tirer sur le nid avec une **canne** ou un râteau.',
        'Allumer un **feu** sous l’arbre.',
        'Laisser le chat **grimper** ou se rouler au pied.',
        'Vaporiser un **insecticide** du commerce sur la soie.',
      ],
      note: 'Mois par mois, les gestes utiles : [traiter et prévenir les chenilles processionnaires](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'Un pin en bac dans une cour récente, un arbre de talus à Montconseil, une rangée au pied d’une tour : trois chantiers, trois prix. Nous partons de 89 € TTC et n’ajoutons que ce qui demande du matériel ou du temps, à savoir la hauteur, le nombre de nids et l’accès. Vous recevez le total avant d’accepter.',
    garantie: {
      titre: 'Garantie chenilles processionnaires à Corbeil-Essonnes : douze mois, arbre par arbre',
      paras: [
        'Chaque arbre traité est décrit sur le devis. Pendant un an, un nouveau nid sur cet arbre vous donne droit à un nouveau passage. Si vous déménagez entre-temps, laissez le document au suivant ou au gestionnaire : il saura quel arbre a été traité et à quelle date.',
        'La garantie ne porte pas sur les arbres d’à côté ni sur ceux de l’autre rive. Les papillons volent, et personne ne peut promettre un ciel vide au-dessus de la Seine. Nous préférons vous donner les dates de contrôle et rester joignables.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics, hôtels, bureaux : un plan contre les chenilles processionnaires à Corbeil-Essonnes',
      intro: 'L’Insee compte **19 186 appartements** à Corbeil-Essonnes, soit 77,0 % des logements. Là où des arbres accompagnent les immeubles, c’est un gestionnaire qui tient l’agenda. Voici comment nous travaillons avec eux.',
      items: [
        { t: 'Bailleurs et gardiens', x: 'Un point de contact, une liste d’arbres, un passage groupé. Vous affichez le jour du traitement et les fenêtres à fermer, nous vous remettons l’attestation.' },
        { t: 'Syndics d’immeubles récents', x: '**25,4 %** des résidences principales ont été achevées entre 2006 et 2020 (Insee, logements d’avant 2021). Si la cour de votre immeuble a été plantée récemment, relevez les pins dès maintenant, tant qu’ils sont à hauteur d’homme.' },
        { t: 'Hôtels et restaurants', x: 'Deux hôtels, 127 chambres selon l’Insee : pour un établissement avec terrasse ou parking planté, nous intervenons avant l’arrivée des clients.' },
        { t: 'Bureaux et zones d’activités', x: 'De l’Apport de Paris aux Coquibus, un arbre près d’une entrée du personnel se traite tôt le matin ou en fin de journée, avec balisage.' },
      ],
    },
    prevention: {
      titre: 'L’année d’après à Corbeil-Essonnes : cinq habitudes contre le retour des chenilles processionnaires',
      items: [
        { t: 'Transmettre l’information', x: 'Ajoutez l’arbre au dossier de la copropriété ou à l’état des lieux, avec la date du traitement.' },
        { t: 'Choisir son point de vue', x: 'Un pont, un étage, le haut du talus : repérez l’endroit d’où l’on voit la cime, et retournez-y chaque décembre.' },
        { t: 'Garder le tronc accessible', x: 'Sans lierre ni objets contre l’écorce, un écopiège s’installe mieux et un nid du chêne se découvre plus tôt.' },
        { t: 'Laisser la terre au repos', x: 'Pas de bêchage à main nue là où une file s’est enterrée ; signalez la zone au jardinier de la résidence.' },
        { t: 'Diversifier les plantations', x: 'Un pin près d’un banc attire les ennuis. Pour un arbre neuf, demandez-nous quelles essences éviter à cet endroit.' },
      ],
    },
    urgence: {
      titre: 'Chenilles processionnaires et urgence à Corbeil-Essonnes (91100) : trier, protéger, appeler',
      paras: [
        'Tout nid n’est pas une **urgence**. En décembre, une boule blanche à dix mètres dans un jardin fermé se traite sur rendez-vous. En revanche, une file dans une cour, un nid tombé près d’une entrée ou des poils qui atteignent déjà des occupants demandent une réaction immédiate : on isole, on ferme, on appelle le **07 68 07 72 19**.',
        'Quand quelqu’un respire mal ou perd connaissance, le seul numéro à composer est le **15** ou le **112**. Pour l’arbre, un **exterminateur de chenilles processionnaires** prend votre appel en charge, demande une photo, annonce le montant, puis se met en route vers Corbeil-Essonnes aussi vite que le planning du jour le permet.',
      ],
    },
    mairieNote: 'Berge, square, rue plantée ou école publique de Corbeil-Essonnes : pour ces arbres, adressez-vous à la mairie, photo et adresse à l’appui. Pour une pelouse d’immeuble, le bailleur ou le syndic est le bon interlocuteur. L’ARS Île-de-France mentionne aussi un dispositif national de signalement des chenilles.',
  },
}
export default fiche
