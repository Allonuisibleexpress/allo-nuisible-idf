// Fourmis à Suresnes (92150) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : le tour de la façade, tout ce qui touche le mur (treille, haie, abri, bois empilé, paillage, câble).
// Faits sur la ville : geo.api.gouv.fr (92073) ; Insee RP 2023 ; extrait Wikipédia du dossier derat-blocs/dossiers/suresnes.txt
// (rive gauche, bas de Suresnes et plateaux, voies ferrées sur les coteaux, six quartiers et leur bâti, Village anglais de 1923,
// cité-jardins en brique rouge, vignobles anciens, T2 et gare de Suresnes-Mont-Valérien, communes voisines).
// Écartés : 38 % de logements sociaux (date absente), étymologie, forteresse, personnes nommées. Page département absente : non liée.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92073', 'Suresnes')
const WIKI_SU = wiki('Suresnes', 'rive gauche de la Seine, mont Valérien, bas de Suresnes et plateaux, six quartiers, Village anglais, cité-jardins, anciens vignobles, voies ferrées, communes voisines')
const INSEE_SU = { label: 'Insee, dossier complet, Suresnes (92073) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92073' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un rosier contre la brique, une treille au-dessus de la porte, un tas de bûches au pied du pignon : à Suresnes, ville d’anciens coteaux à vigne, le mur extérieur en dit long sur les fourmis de la cuisine. Nous commençons par en faire le tour, nous relevons ce qui le touche, puis nous posons un appât choisi pour l’espèce, celui que les ouvrières rapportent jusqu’à la reine.',
  societe: {
    titre: 'Société de désinsectisation à Suresnes (92150) : faire le tour du mur avant d’entrer dans la cuisine',
    paras: [
      'Suresnes tient tout entière sur la rive gauche de la Seine, au pied et sur les pentes du mont Valérien. La base geo.api.gouv.fr y compte **48 956 habitants** sur **3,80 km²**. Wikipédia distingue le **bas de Suresnes**, le long du fleuve, et les **plateaux**, en hauteur, séparés par les voies ferrées posées sur les coteaux. Les vignobles qui couvraient ces pentes ont cédé la place à des villas, à des logements ouvriers, puis à des résidences. Il en reste une ville où la plante et la maçonnerie se côtoient de près, et c’est par là que nous abordons un problème de fourmis.',
      'Notre **société de désinsectisation** suit une idée simple : une façade n’est jamais nue. Une haie s’y appuie, un paillage la borde, une gouttière la descend, un câble la traverse. Chacun de ces contacts peut servir de passerelle à une colonne d’ouvrières, ou garder humide un morceau de bois. L’université de Californie recommande justement d’éloigner la végétation et le paillage des murs. Le tour du bâtiment, quand il est possible, nous aide donc à choisir où poser l’appât et quel passage reboucher ensuite.',
      'Notre base est à **Saint-Maurice**, de l’autre côté de Paris, et l’équipe travaille sept jours sur sept, le soir et le week-end également. À Suresnes, elle traite aussi les [punaises de lit](/punaises-de-lit/suresnes), les [rats et les souris](/deratisation/suresnes) et les [nids de guêpes](/destruction-nid-guepes/suresnes), que l’on découvre parfois en inspectant le même mur. Pour un jardin où tournent de gros insectes rayés, voyez plutôt la page [nid de frelons à Suresnes](/destruction-nid-frelon/suresnes).',
    ],
  },
  chiffres: [
    { valeur: '2 689 maisons', texte: 'à Suresnes au recensement de 2023, soit 10,9 % des logements. Une maison offre quatre côtés, ou deux quand elle est mitoyenne : ce sont ces murs-là que nous longeons en premier lorsqu’une file apparaît au rez-de-chaussée.', source: INSEE_SU },
    { valeur: '3 653 logements', texte: 'occupés à titre de résidence principale datent des années 1919 à 1945, soit 16,8 % des résidences principales construites avant 2021. C’est l’époque du Village anglais et de la cité-jardins, deux ensembles où la brique domine.', source: INSEE_SU },
    { valeur: '5 à 10 jours', texte: 'c’est le délai au bout duquel un appât bien accepté fait nettement baisser le nombre de fourmis, selon l’université de Californie. Éteindre toute la colonie prend parfois quelques semaines de plus.', source: UC_IPM_FOURMIS },
    { valeur: '7 à 15 mm', texte: 'voilà la taille d’une ouvrière de fourmi charpentière. Si un insecte de ce gabarit sort d’un tas de bûches ou d’un volet abîmé, il faut regarder le bois avant de regarder le sucrier.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Suresnes : cinq murs à longer, du quai Gallieni au mont Valérien',
    intro: 'La commune s’organise en six quartiers : Centre-ville, Écluse-Belvédère, République, Liberté, Mont-Valérien et Cité-jardins. Wikipédia décrit des lotissements en bas, des maisons avec jardin à mesure que l’on monte, puis des tours et des immeubles de brique sur les plateaux. Le mot « façade » y change donc de sens d’une rue à l’autre.',
    zones: [
      {
        nom: 'Village anglais : la rangée de brique',
        texte: 'Entre la rue Diderot, la rue du Bac et le quai Gallieni, ces maisons mitoyennes de **1923** s’alignent comme dans une ville d’outre-Manche, note Wikipédia. Une rangée mitoyenne n’a que deux faces libres, la rue et l’arrière. Nous les suivons toutes les deux : seuil de la porte, bas de la porte de garage quand il y en a une, descente de gouttière, joints de brique creusés. Le petit auvent, le massif planté contre la marche ou le rosier palissé comptent dans l’enquête au même titre que le carrelage de la cuisine, puisqu’une ouvrière peut les emprunter pour atteindre une fenêtre.',
        photo: photoVille('suresnes', 'village-anglais-pignons.jpg', 'Les maisons mitoyennes à pignons pointus et tuiles brun-rouge du Village anglais de Suresnes, sous un ciel bleu', 'Le **Village anglais** et ses façades de brique : deux côtés libres par maison, donc deux murs à suivre du seuil à la gouttière.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Village_anglais_in_Suresnes_002.jpg'),
      },
      {
        nom: 'La Cité-jardins, entre potagers et immeubles',
        texte: 'Au sud des plateaux, la cité-jardins forme un ensemble homogène d’immeubles en **brique rouge**, avec des jardins familiaux au pied de certains bâtiments. Tant que les fourmis restent dans les planches de légumes, nous n’y touchons pas : elles aèrent la terre et recyclent les débris. Nous regardons en revanche ce qui relie le jardin au bâtiment, par exemple une haie collée au soubassement, ou un abri de bois posé sur un sol mouillé. Dans les étages, la recherche change : elle porte sur les tuyaux, les plinthes et les pièces d’eau.',
        photo: photoVille('suresnes', 'cite-jardins-jardins-familiaux.jpg', 'Jardins familiaux et immeubles de brique de la cité-jardins de Suresnes', 'Les **jardins familiaux de la cité-jardins** : l’abri de bois et la clôture se contrôlent, les fourmis du potager se laissent tranquilles.', 'Remi Jouan', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Suresnes_-_Jardins_familiaux_(2).JPG'),
      },
      {
        nom: 'Les coteaux, au-dessus des voies ferrées',
        texte: 'Les lignes de chemin de fer séparent le bas de la ville des plateaux, et des maisons dominent le talus. Lierre, arbustes, branches basses : près d’une pente boisée, la végétation finit par rejoindre les clôtures et parfois les façades. Le talus lui-même ne nous concerne pas, son entretien revient à son gestionnaire. Chez vous, nous cherchons l’endroit précis où une tige touche le mur, un volet ou une rambarde. Couper ce contact, une fois l’appât consommé, coûte un quart d’heure de sécateur et ferme une route.',
        photo: photoVille('suresnes', 'talus-voie-ferree-coteaux.jpg', 'Un talus couvert de lierre au-dessus des voies ferrées, des maisons à balcons au sommet du coteau', 'Sur les **coteaux**, le lierre grimpe vite : nous vérifions s’il a rejoint un volet, une clôture ou un appui de fenêtre.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Coteaux_et_train_Suresnes.jpg'),
      },
      {
        nom: 'Le bas de Suresnes et Écluse-Belvédère',
        texte: 'Là où se trouvaient autrefois des usines, le quartier Écluse-Belvédère a vu pousser des résidences, à côté d’immeubles plus anciens, et le tramway T2 s’arrête au Belvédère. Près des quais, le « tour du mur » se fait en rez-de-chaussée et en sous-sol : grilles d’aération, porte du local à vélos, joint entre le trottoir et la façade, jardinières de l’entrée. Si la file se promène dans le hall, la bonne personne à prévenir est le syndic ou le bailleur, car le point d’entrée se trouve alors hors de votre appartement.',
        photo: photoVille('suresnes', 'quai-bas-barrage.jpg', 'Le quai bas de Suresnes planté d’arbres au bord de la Seine, le barrage au loin', 'Le **quai bas** et ses arbres : au bord du fleuve, la fourmi a toute sa place ; dans un hall d’immeuble voisin, c’est une autre affaire.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quais_de_Suresnes_51.jpg'),
      },
      {
        nom: 'Mont-Valérien et Liberté, sur les plateaux',
        texte: 'Deux quartiers voisins, deux façades types. Le quartier **Liberté** est surtout pavillonnaire, avec des maisons et leur jardin ; le quartier **Mont-Valérien** réunit davantage d’immeubles et de tours. Pour un pavillon, nous faisons le tour complet : terrasse, bas de baie, tas de bois, cabanon, compteur. Pour une tour, la façade compte peu au-delà des premiers niveaux, et nous passons à l’intérieur, vers les gaines et les canalisations. Une terrasse soutenue par des rondins ou des traverses mérite un regard de plus : le bois en contact avec la terre reste mouillé longtemps.',
        photo: photoVille('suresnes', 'parc-mont-valerien-chemin.jpg', 'Un chemin ombragé avec deux bancs de bois et un talus herbeux dans le parc du Mont-Valérien à Suresnes', 'Un chemin du **parc du Mont-Valérien** : chez vous, un talus retenu par du bois demande le même coup d’œil qu’une boiserie de façade.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_du_Mont-Val%C3%A9rien_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis à Suresnes : laquelle longe le mur, laquelle vit dedans ?',
    intro: 'L’endroit où vous croisez l’insecte oriente déjà l’enquête. Trois de ces espèces ont un lien avec l’extérieur, la quatrième se passe très bien de jardin. Une photo nette, avec une règle ou une pièce de monnaie dans le cadre, permet en général de trancher.',
    items: [
      {
        nom: 'Fourmi noire des jardins (Lasius niger)',
        texte: 'Elle mesure de **3 à 5 mm** et vit dans une colonie de **5 000 à 15 000** individus selon la saison. C’est la candidate la plus logique quand une file suit le soubassement, passe sous une baie et vise un pot de miel. Sa reine vit environ vingt ans, et l’une d’elles a tenu 28 ans et 8 mois en laboratoire : supprimer les promeneuses du plan de travail ne suffit donc pas, puisque la ponte continue. L’appât, lui, voyage avec les ouvrières jusqu’au nid, sous une dalle, au pied d’un muret ou dans un massif.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : sur un mur suresnois, elle peut longer un joint, un tuyau ou une tige de rosier.' },
      },
      {
        nom: 'Fourmi pharaon (Monomorium pharaonis)',
        texte: 'Avec **1,5 à 2,5 mm** de long et une teinte jaune pâle, elle n’a que faire de votre haie. Elle passe toute l’année dans les **bâtiments chauffés** : immeubles, hôpitaux, résidences. Si vous la voyez en janvier autour d’un lavabo, au cinquième étage, inutile de tailler les arbustes du rez-de-chaussée. Il faut identifier l’insecte avec certitude, garder les aérosols au placard et raisonner à l’échelle des logements voisins, car la colonie peut occuper des parties du bâtiment que votre porte ne limite pas.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : à Suresnes, on la soupçonne dans un immeuble chauffé, jamais au pied d’un rang de vigne.' },
      },
      {
        nom: 'Fourmi charpentière (Camponotus ligniperda)',
        texte: 'Difficile de la confondre avec les autres : une ouvrière mesure **7 à 15 mm** et la reine approche **19 mm**. Ses galeries se trouvent dans un bois **humide ou abîmé**, et le signe à chercher est une fine sciure au pied d’une boiserie. Sur une façade, nous contrôlons les volets, le bas des portes de garage, la lisse d’une clôture, l’appui d’une fenêtre et les bûches empilées contre le mur. Sa présence signale un bois à réparer : traiter la colonie sans supprimer l’eau, c’est laisser la place libre à la suivante.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : volet qui s’effrite, porte de garage gonflée, bûches mouillées, voilà ce qu’elle nous fait vérifier.' },
      },
      {
        nom: 'Petite fourmi des gazons (Tetramorium)',
        texte: 'D’un brun sombre et peu visible, elle habite les **pelouses**, les **dalles** et les **pavés**. Devant une maison des plateaux, on la remarque entre deux pavés de l’allée ou au bord d’une terrasse. Tant qu’elle y reste, aucun traitement ne se justifie. Elle ne devient un sujet que si le joint du seuil est ouvert et qu’elle s’en sert : nous intervenons alors à cet endroit précis, puis nous rebouchons.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : chez elle dans l’allée, chez vous si le bas de porte laisse passer le jour.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui touche le mur à Suresnes : quatre contacts que nous cherchons',
    paras: [
      '**La plante grimpante.** Suresnes a longtemps vécu de ses vignobles, et des rangs de vigne y sont encore cultivés sur le coteau. Dans les jardins privés, treille, glycine ou lierre habillent une façade avec bonheur, mais offrent aux ouvrières une montée directe vers l’étage. Nul besoin d’arracher : il suffit de dégager le tour des fenêtres, des grilles d’aération et des coffres de volet. Nous vous montrons les points de contact, et vous choisissez ce que vous taillez.',
      '**Le paillage et la terre.** Un massif rechargé chaque année finit par monter plus haut que le seuil, et la terre se retrouve contre l’enduit, parfois contre un bas de porte en bois. L’université de Californie conseille d’éloigner le paillage des murs. Une bande dégagée au pied de la façade, même étroite, rend une file visible au premier coup d’œil et laisse sécher le mur après la pluie. C’est le geste le moins cher de cette page.',
      '**Le bois posé là.** Bûches, palettes, vieux volets, planches gardées « au cas où » : contre un mur orienté à l’ombre, ils restent humides. L’université du Kentucky rappelle que la fourmi charpentière recherche un bois mouillé ou abîmé. Rangez vos bûches à distance de la maison et surélevez-les ; si de la sciure apparaît sous la pile, photographiez-la avant de tout déplacer.',
      '**Le percement oublié.** Box internet, climatisation, éclairage de terrasse, arrosage : une façade se fait percer au fil des ans, et le joint autour du câble ne suit pas toujours. Les entomologistes du Kentucky conseillent de trouver l’orifice en suivant les ouvrières, et de le calfeutrer comme les seuils, les fenêtres et les traversées de tuyaux. L’ordre compte : l’appât d’abord, le mastic ensuite. Reboucher trop tôt, c’est perdre le fil qui mène à la colonie.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Suresnes (92150) : dehors, dedans, puis dehors encore',
    etapes: [
      { t: 'Avant la visite, trois images', x: 'Envoyez-nous sur WhatsApp l’insecte en gros plan, l’endroit où vous le voyez, et le mur extérieur correspondant si vous y avez accès. Cette troisième image est celle à laquelle personne ne pense, alors qu’elle montre la haie, la gouttière ou la dalle fendue. Le devis est gratuit. Un traitement en appartement démarre **dès 120 € TTC** ; maison, jardin et local professionnel sont chiffrés au cas par cas ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Le tour du bâtiment', x: 'Sur place, le technicien identifie l’espèce, suit la file et cherche son point d’entrée des deux côtés du mur. Dans un pavillon, il longe la façade, soulève un pot, examine le dessous d’un volet. Dans un immeuble, il se concentre sur les pièces d’eau, les plinthes et les passages de tuyaux, et vous indique ce qui relève des parties communes.' },
      { t: 'L’appât sur la route des ouvrières', x: 'Il dépose un **gel appât professionnel adapté à l’espèce**, par petites touches, à proximité de la piste. Les ouvrières le rapportent au nid et la reine finit par être atteinte : c’est ainsi que l’on vise l’élimination de la colonie. Si le technicien peut atteindre le nid, dans un volet ou sous un pavé, il y ajoute un traitement localisé. Tous nos techniciens sont titulaires du **Certibiocide**.' },
      { t: 'Le mur refermé', x: 'Les entrées sont colmatées et nous vous disons quelle branche couper, quel tas déplacer. Le résultat est en général visible sous **48 h**, même si la colonie entière peut demander plusieurs semaines. Un contrôle est possible, avec un second passage si besoin. Le traitement est garanti **un an** dans les zones concernées, et vous recevez une attestation utile face à un propriétaire, à un syndic ou à un inspecteur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Suresnes (92150) : cinq situations types au pied d’une façade',
    cas: [
      { t: 'Le rosier qui mène à la chambre', x: 'Situation type d’une maison de rangée : rien dans la cuisine, mais une file au premier étage, près de la fenêtre. Un rosier palissé touche l’appui. Nous plaçons l’appât là où la file entre, puis conseillons de rabattre les tiges autour de l’ouverture. Chercher dans la chambre seule n’aurait rien donné, la route passait dehors.' },
      { t: 'Les bûches contre le garage', x: 'De grandes fourmis sombres circulent le soir près d’une réserve de bois, et le bas de la porte s’effrite. On pense à la charpentière. Nous examinons la porte et la pile, traitons les galeries accessibles et recommandons de remplacer la partie pourrie. Les bûches, elles, déménagent sur un support, loin du mur.' },
      { t: 'La cloison d’une salle de bains en étage', x: 'Dans une résidence des plateaux, de toutes petites fourmis claires sortent autour d’un tuyau, été comme hiver. Aucun contact avec l’extérieur : le profil est celui de la pharaon. Nous confirmons l’espèce, posons un gel qu’elle accepte et invitons l’occupant à prévenir le gestionnaire, car d’autres logements peuvent être concernés.' },
      { t: 'La terrasse plus haute que le salon', x: 'Une terrasse refaite arrive au ras de la baie vitrée, et des fourmis noires apparaissent au printemps sous le rail. Le nid se trouve dessous ou juste à côté. Le gel est posé au bord du rail et, si une dalle peut être soulevée, le nid est traité directement. Le joint vient ensuite, une fois la file éteinte.' },
      { t: 'La boutique et son bac à fleurs', x: 'Devant un commerce de bouche du centre, un bac planté touche la vitrine et une file passe sous la porte. Nous intervenons en dehors de l’accueil des clients, à l’écart des denrées, puis conseillons d’éloigner le bac et de reprendre le bas de porte. L’attestation peut être présentée lors d’un contrôle d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Suresnes : le mur est à qui ? Locataire, bailleur et copropriété',
    paras: [
      'L’Insee compte **61,6 % de locataires** parmi les ménages suresnois en 2023. Leur bailleur leur doit un logement décent (loi du 6 juillet 1989, article 6), et un logement où les nuisibles sont installés ne répond pas à cette exigence, précise service-public.fr. Si les fourmis étaient là à votre arrivée, ou si elles entrent par un défaut du bâtiment (volet pourri, joint de façade ouvert), écrivez au propriétaire avec des photos datées et demandez-lui une réponse écrite.',
      'Quand la cause tient à l’usage du logement, une réserve de nourriture mal fermée par exemple, la dépense peut revenir à l’occupant. Entre les deux, la discussion est permise : l’ADIL, qui conseille gratuitement les locataires et les propriétaires, ou un conciliateur de justice peuvent aider à trouver un accord. Évitez d’engager une dépense au nom du bailleur sans son accord écrit.',
      'En immeuble, la façade, le hall et les gaines sont en principe des parties communes : prévenez le syndic ou le bailleur social. Le coût de ce traitement collectif peut ensuite être récupéré dans les charges. Notre article [nuisibles en location et en copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) détaille les cas, et notre attestation précise l’espèce et les zones traitées.',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement contre les fourmis à Suresnes ?', a: 'En appartement, le prix part de **120 € TTC**. Un pavillon des plateaux, une maison de rangée ou une boutique reçoivent un devis gratuit, établi d’après vos photos ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Ma treille est-elle responsable des fourmis de mon étage ?', a: 'Elle peut leur servir d’escalier, sans être la cause du nid. Regardez si une tige touche l’appui de fenêtre ou le coffre du volet. Si une file y passe, laissez-la en place jusqu’à la pose de l’appât, puis dégagez l’ouverture : la plante reste, le pont disparaît.' },
    { q: 'J’habite une maison du Village anglais : la mitoyenneté complique-t-elle le traitement ?', a: 'Un peu, car deux des quatre murs sont partagés. Nous travaillons sur la façade côté rue, sur l’arrière et sur les pièces concernées. Si la piste s’enfonce dans le mur commun, mieux vaut en parler avec la maison d’à côté pour traiter les deux logements au même moment.' },
    { q: 'Faut-il traiter les fourmis des jardins familiaux de la cité-jardins ?', a: 'Non, pas pour leur seule présence. Dans un potager, elles remuent la terre et font disparaître des débris, souligne l’université du Kentucky. On intervient si elles entrent dans un logement ou abîment une construction. Pour un cabanon sur une parcelle attribuée, demandez d’abord l’accord du gestionnaire des jardins.' },
    { q: 'Je loge au-dessus du talus de la voie ferrée : qui doit couper le lierre ?', a: 'Cela dépend de la limite du terrain. Ce qui pousse chez vous est à votre charge, ce qui vient du talus se signale par écrit à son gestionnaire. Dans les deux cas, nous pouvons traiter tout de suite la file qui entre chez vous, sans attendre la taille.' },
    { q: 'Au Belvédère, je vois des fourmis dans le hall de la résidence : qui appeler ?', a: 'Le syndic, ou le bailleur si l’immeuble lui appartient en entier. Le hall est une partie commune, et c’est au gestionnaire de commander le traitement. Donnez-lui une photo et l’emplacement exact, afin que le traitement vise le bon endroit. Si votre propre logement est touché, nous pouvons établir un devis séparé.' },
    { q: 'Dans une tour du quartier Mont-Valérien, le pied d’immeuble compte-t-il encore ?', a: 'Assez peu dans les étages élevés. À cette hauteur, une petite fourmi jaune pâle visible toute l’année fait d’abord penser à la pharaon, logée dans le bâtiment chauffé. Nous cherchons alors autour des tuyaux, des plinthes et des gaines, et moins du côté des pelouses.' },
    { q: 'Mon pavillon du quartier Liberté a un cabanon en bois : que surveiller ?', a: 'La base, là où le bois touche la terre. Appuyez avec un tournevis : s’il s’enfonce, la pièce est abîmée. Cherchez aussi une fine sciure au sol. Ces deux signes réunis justifient un diagnostic, car la fourmi charpentière s’installe dans un bois mouillé ou dégradé.' },
    { q: 'La brique des façades suresnoises abrite-t-elle des fourmis ?', a: 'La brique elle-même, non ; un joint creusé ou une fissure, oui, c’est possible. Nous suivons la file jusqu’au trou réel et nous vous le montrons. La réparation d’un joint de façade se décide avec le propriétaire ou la copropriété, une fois la colonie traitée.' },
    { q: 'Puis-je tailler mes haies avant votre passage ?', a: 'Attendez plutôt notre visite pour la partie qui touche la maison. Une taille complète la veille fait disparaître la route que nous voulions suivre. Vous pouvez en revanche tondre, tailler le reste du jardin et dégager l’accès au pied du mur.' },
    { q: 'Que mettre au pied d’un mur à la place du paillage ?', a: 'Une simple bande propre, sans végétation, suffit. Gravier, dalles jointoyées ou terre nue, le but est de voir le bas de l’enduit et de le laisser sécher. L’université de Californie conseille surtout d’écarter plantes et paillis de la façade.' },
    { q: 'La vapeur ou l’eau bouillante sur le nid, est-ce une bonne idée ?', a: 'Ce n’est pas ce que nous conseillons. Vous risquez de vous brûler, d’abîmer les joints, et rien ne prouve que la reine sera touchée. Notez l’emplacement du nid, prenez une photo, et laissez-le tel quel : un nid accessible se traite de façon ciblée.' },
    { q: 'Le gel appât résiste-t-il à la pluie s’il est posé dehors ?', a: 'Nous évitons de le laisser à découvert. Il est déposé dans des endroits abrités, sous un rail, dans une fente, derrière un élément, ou à l’intérieur tout près de l’entrée. Si le temps est très humide, le technicien choisit de préférence des points d’application intérieurs.' },
    { q: 'Un chien ou un chat peut-il atteindre l’appât ?', a: 'Tout est fait pour que non. Le gel est placé par petites touches dans des interstices hors de portée des animaux et des enfants. Signalez-nous vos animaux lors de la prise de rendez-vous, montrez-nous où ils mangent, et nous adaptons les emplacements.' },
    { q: 'Des fourmis volantes sortent du coffre de volet : est-ce inquiétant ?', a: 'Oui, assez pour demander un diagnostic. Un coffre peut cacher un nid ou un bois humide. Gardez un spécimen dans un bocal, prenez une photo, évitez la bombe, puis lisez [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) avant de nous l’envoyer.' },
    { q: 'Pourquoi ne pas simplement pulvériser tout le tour de la maison ?', a: 'Parce que le traitement par pulvérisation supprime ce que l’on voit et laisse le nid intact, comme le rappelle l’université de Californie. Il disperse aussi du produit au jardin pour un effet de courte durée. L’appât demande plus de patience, mais il part avec les ouvrières là où se trouve la reine.' },
    { q: 'Que couvre la garantie d’un an ?', a: 'Elle porte sur les zones que nous avons traitées. Si l’espèce visée y réapparaît dans l’année, vous nous appelez et nous revenons examiner le problème. Un autre mur, une autre pièce ou une autre espèce fait l’objet d’un nouveau diagnostic.' },
    { q: 'Traitez-vous aussi Puteaux, Nanterre et Rueil-Malmaison ?', a: 'Oui, ce sont les voisines de Suresnes et chacune a sa page : [fourmis à Puteaux](/fourmis/puteaux), [fourmis à Nanterre](/fourmis/nanterre) et [fourmis à Rueil-Malmaison](/fourmis/rueil-malmaison). Nous nous déplaçons également à Saint-Cloud.' },
    { q: 'Peut-on vous joindre un dimanche pour une urgence ?', a: 'Oui, le dimanche comme le mardi soir. Composez le **07 68 07 72 19**, ou écrivez sur WhatsApp en joignant une image. Le créneau dépend du planning du moment, et nous vous l’annonçons franchement.' },
    { q: 'Comment savoir si ce sont bien des fourmis ?', a: 'Une photo de près suffit en général. Prenez l’insecte de profil, avec une pièce de monnaie à côté. Vous pouvez aussi passer par notre outil [identifier un nuisible](/identifier-nuisible) ou comparer avec notre page sur les [espèces de fourmis](/fourmis).' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_SU,
    WIKI_SU,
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
      titre: 'Se débarrasser des fourmis à Suresnes (92150) : le tour du mur en 7 points',
      points: [
        '**Regardez dehors** : la file de la cuisine a peut-être son départ dans un massif, sous une dalle ou le long d’une treille.',
        '**Cherchez les contacts** : plante, paillage, bûches, câble. Chacun peut relier le sol à une fenêtre.',
        '**Ne coupez rien tout de suite** : la route des ouvrières guide la pose de l’appât.',
        '**Visez la reine** : un gel adapté à l’espèce, rapporté au nid par les ouvrières, plutôt qu’une bombe.',
        '**Surveillez le bois** : de la sciure au pied d’un volet ou d’une porte évoque la charpentière.',
        '**Prix annoncé avant la visite** : l’appartement commence à 120 € TTC, la maison et la boutique font l’objet d’un devis offert ([tarifs](/tarifs/fourmis)).',
        '**Traitement garanti un an** là où nous sommes intervenus, attestation comprise pour votre propriétaire ou votre copropriété.',
      ],
    },
    barometre: 'Les tailles, les durées de vie et les délais cités ici viennent de Wikipédia et de deux universités américaines, celles de Californie et du Kentucky. Les chiffres de logement viennent de l’Insee : ils comptent des maisons et des appartements, pas des fourmilières. Toutes les références figurent en bas de page.',
    interventionNote: 'La méthode complète, pour toutes les espèces et tous les logements, se trouve sur la page [traitement des fourmis en Île-de-France](/services/fourmis). Celle-ci s’en tient à ce que l’on rencontre sur un mur suresnois.',
    methodes: {
      titre: 'Traitement anti-fourmis à Suresnes : cinq outils, de la façade à la plinthe',
      intro: 'Aucun de ces outils ne suffit seul. Le technicien les combine selon l’espèce, l’accès au nid et ce qui entoure le bâtiment.',
      items: [
        { t: 'La lampe et la patience', x: 'Suivre une file demande quelques minutes d’observation, à hauteur de plinthe puis au ras du mur extérieur. C’est la partie la moins spectaculaire de la visite, et celle qui évite de poser du gel au hasard.' },
        { t: 'Le gel appât', x: 'De petites touches d’un produit professionnel, choisies pour l’espèce reconnue, à l’abri de la pluie et des mains. Les ouvrières s’en chargent et le partagent dans le nid. Il faut leur laisser le champ libre pendant ce temps.' },
        { t: 'Le traitement ciblé du nid', x: 'Quand la colonie se trouve sous une dalle mobile, dans un muret ou dans une boiserie accessible, nous agissons directement à cet endroit. Le jardin autour n’est pas arrosé de produit.' },
        { t: 'Le mastic', x: 'Seuil, cadre de fenêtre, tour de tuyau, passage de câble : une fois la file éteinte, l’ouverture est refermée. Une reprise de maçonnerie ou de menuiserie reste l’affaire de l’artisan concerné.' },
        { t: 'Le sécateur et la brouette', x: 'Ces deux-là vous appartiennent. Dégager le tour des ouvertures, reculer le paillage, déplacer les bûches : trois gestes d’une matinée, que nous vous indiquons sur place et qui prolongent l’effet du traitement.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Suresnes : ce que change une équipe qui sort aussi regarder la façade',
      items: [
        { t: 'La recherche des deux côtés', x: 'Dedans, on voit où la file arrive. Dehors, on comprend d’où elle vient. Nous regardons les deux dès que l’accès le permet.' },
        { t: 'Une espèce nommée', x: 'Vous savez à quelle fourmi vous avez affaire, et pourquoi tel gel a été choisi plutôt qu’un autre.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’usage professionnel des produits. Les nôtres en sont titulaires.' },
        { t: 'Un devis lisible', x: 'Gratuit, donné sur photo ou au téléphone, avant tout déplacement.' },
        { t: 'Le jardin respecté', x: 'Une fourmilière au fond du potager n’est pas une raison d’intervenir, et nous vous le dirons.' },
        { t: 'La discrétion', x: 'Un véhicule banalisé peut être demandé, utile dans une rue de maisons serrées où tout se remarque.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Suresnes : ce que l’on touche, ce que l’on laisse au pied du mur',
      faire: [
        'Photographier la file **dedans et dehors**, avec un repère de taille.',
        'Enfermer **sucre, miel et croquettes** dans des boîtes hermétiques.',
        'Libérer l’accès au **soubassement** : vélos, pots vides, poubelles.',
        'Garder un peu de **sciure** ou un insecte ailé dans un bocal.',
        'Prévenir le **gardien ou le syndic** si la file traverse une partie commune.',
      ],
      eviter: [
        'Pulvériser un **insecticide** sur la file ou sur l’appât.',
        'Arracher la **plante grimpante** la veille du rendez-vous.',
        'Boucher le **trou d’entrée** avant que nous l’ayons vu.',
        'Déclencher un **fumigène** : il n’atteint pas les insectes cachés.',
        'Verser de l’**eau bouillante** ou du vinaigre dans un joint de terrasse.',
      ],
      note: 'Les fourmis occupent déjà le plan de travail ? L’article [fourmis dans la cuisine, comment s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser) donne les bons gestes pour tenir jusqu’au rendez-vous.',
    },
    tarifsIntro: 'À Suresnes, le prix du traitement tient à l’espèce, aux pièces touchées et à ce qu’il faut examiner autour du bâtiment : une rangée mitoyenne, un pavillon avec cabanon et un studio en étage ne demandent pas le même travail. Le montant est annoncé avant la visite.',
    garantie: {
      titre: 'Un an de garantie contre les fourmis à Suresnes : quel mur, quelle pièce ?',
      paras: [
        'La garantie dure un an et s’applique aux zones traitées. Nous les nommons clairement : cuisine et bas de la baie, par exemple, ou salle de bains et gaine voisine. Si la même espèce s’y montre à nouveau, appelez-nous avec une photo, sans pulvériser entre-temps. Le technicien revient, cherche ce qui a changé et complète le traitement si besoin.',
        'Un mur vit. Une plante repousse, une dalle bouge, un nouveau câble traverse l’enduit. Gardez donc nos conseils sous la main et refaites votre tour de façade au printemps. Si le retour vient d’une partie commune ou d’un terrain voisin, l’attestation remise après l’intervention aide à expliquer la situation au syndic, au bailleur ou au propriétaire d’à côté.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels et résidences de Suresnes : la vitrine, l’entrée, le quai de livraison',
      intro: 'L’Insee recense sept hôtels et 573 chambres à Suresnes, dans une ville qui accueille aussi des sièges d’entreprises. Pour un professionnel, le tour du mur commence là où passent les clients et les marchandises.',
      items: [
        { t: 'Hôtels', x: 'Entrée, salle du petit déjeuner, chambres du rez-de-chaussée : nous ciblons les pièces où une file a été vue, dans un créneau convenu avec la réception, avec un véhicule banalisé si vous le souhaitez.' },
        { t: 'Restaurants et métiers de bouche', x: 'Le règlement (CE) 852/2004 impose de lutter contre les nuisibles dans les locaux alimentaires. Nous plaçons l’appât à l’écart des denrées et remettons une attestation à classer avec vos documents d’hygiène.' },
        { t: 'Bureaux', x: 'Coin café, corbeilles, plantes vertes du hall : trois endroits à examiner avant de traiter un plateau entier. L’intervention se cale en dehors des heures de présence si vous le préférez.' },
        { t: 'Syndics et bailleurs', x: 'Pour une fourmi pharaon, un seul appartement traité risque de ne pas suffire. Nous proposons un devis qui prend en compte les logements signalés et les parties communes.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Suresnes : le tour de façade du printemps, en cinq haltes',
      items: [
        { t: 'Le seuil', x: 'Fermez la porte en plein jour et regardez en bas : si la lumière passe, une fourmi passe aussi. Un joint ou un bas de porte règle la question.' },
        { t: 'Les fenêtres', x: 'Aucune tige ne doit toucher l’appui, le volet ou la grille d’aération. Reprenez la taille chaque printemps, la vigne et le lierre ne vous attendent pas.' },
        { t: 'Le pied du mur', x: 'Gardez le bas de l’enduit visible, sans terre ni paillage accumulés. Profitez-en pour vérifier que la gouttière n’arrose pas la façade.' },
        { t: 'Le bois', x: 'Sondez les volets, les poteaux et la porte de garage. Un bois sec et sain intéresse peu la charpentière ; une pièce molle se remplace.' },
        { t: 'Les percements', x: 'Après chaque installation, demandez que le passage du câble ou du tuyau soit rebouché. Vérifiez aussi les anciens trous, devenus inutiles.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Suresnes (92150) : quand le mur peut attendre et quand il ne peut plus',
      paras: [
        'Une fourmilière dans le gazon n’est pas une **urgence**. Une file dans la chambre d’un nourrisson, des ailées qui sortent d’une boiserie, de la sciure fraîche sous un volet où circulent de grosses fourmis ou une réserve de commerce envahie, si. Dans ces cas, appelez sans chercher à régler le problème seul : une bombe vidée dans la panique complique la suite.',
        'Un **exterminateur** de notre équipe vous répond au **07 68 07 72 19** tous les jours, y compris en soirée, ou sur WhatsApp. Décrivez la pièce, la taille de l’insecte et ce qui se trouve de l’autre côté du mur. Vous recevez un prix, puis un créneau, avant que quiconque ne prenne la route.',
      ],
    },
    mairieNote: 'La ville entretient ses parcs, ses squares et ses rues, mais une fourmilière dans un logement ou un jardin privé relève de l’occupant, du propriétaire ou de la copropriété. Si une plante du domaine public touche votre façade à Suresnes, signalez-le par écrit aux services municipaux en joignant une photo.',
  },
}

export default fiche
